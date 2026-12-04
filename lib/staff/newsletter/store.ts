/**
 * RCG nurture sequences store (PLAT-871 line 8): Business Rocket's web/lib/newsletter-campaigns.ts
 * on RCG's database, as the rcg_staff role. Same shapes (@hskrg/newsletter), same queries.
 *
 * Differences from Business Rocket, both because of the rcg_staff role:
 *   - the tables are never created by the app. They come with db/plat-871-rcg-newsletter.sql; until
 *     then newsletterReadiness says what is missing and nothing is read or written.
 *   - rcg_staff has no DELETE. Saving a sequence upserts its steps and stamps the ones taken out
 *     (removed_at); "Delete" on a subscriber stamps deleted_at and stops their drip. The row stays,
 *     so an unsubscribe is never lost and a re-import cannot put a suppressed address back.
 */
import {
  buildSubscriberDripProgress,
  dripEmailId,
  emptyStepStats,
  enrichLinkClicks,
  enrollmentStatus,
  finalizeStepStats,
  formatNextAction,
  formatStepLabel,
  mapCsvRows,
  parseCsv,
  rate,
  serializeCsv,
  type CampaignMetrics,
  type NewsletterEmailEvent,
  type NewsletterSubscriber,
  type OverviewMetrics,
  type StepStats,
  type SubscriberDripProgress,
  type SubscriberStatus,
} from '@hskrg/newsletter'
import { RCG_WORKSPACE, str, type Query } from '../data/query'

export const NEWSLETTER_MIGRATION_FILE = 'db/plat-871-rcg-newsletter.sql'
export const T = {
  campaigns: 'rcg.newsletter_campaigns',
  steps: 'rcg.newsletter_drip_steps',
  optins: 'rcg.newsletter_optins',
  events: 'rcg.newsletter_email_events',
  runs: 'rcg.newsletter_cron_runs',
} as const

/** What rcg_staff needs on each table. Events are append-only. */
export const NEWSLETTER_RIGHTS: Readonly<Record<string, readonly string[]>> = {
  [T.campaigns]: ['select', 'insert', 'update'],
  [T.steps]: ['select', 'insert', 'update'],
  [T.optins]: ['select', 'insert', 'update'],
  [T.events]: ['select', 'insert'],
  [T.runs]: ['select', 'insert', 'update'],
}

export type CampaignStatus = 'active' | 'draft'
export type DripStep = { stepIndex: number; waitDays: number; subject: string; body: string; isActive?: boolean }
export type RcgCampaign = {
  id: string
  name: string
  status: CampaignStatus
  downloadPath: string
  subscriberCount: number
  steps: DripStep[]
  stepStats?: StepStats[]
  fromEmail?: string
}
export type Readiness = { ready: boolean; missing: string[] }

const num = (v: unknown) => Number(v) || 0
const text = (v: unknown) => (v == null ? null : String(v))

/** Are the five tables there, and can this role use them? Never throws. The answer says what to do. */
export async function newsletterReadiness(q: Query | null): Promise<Readiness> {
  if (!q) return { ready: false, missing: ['RCG_DATABASE_URL is not set on this deploy, so RCG Staff has no database.'] }
  try {
    const names = Object.keys(NEWSLETTER_RIGHTS)
    const r = await q(
      `select t.name, to_regclass(t.name) is not null as present,
              case when to_regclass(t.name) is null then '' else
                (select coalesce(string_agg(p, ','), '') from unnest(array['select','insert','update']) p where has_table_privilege(t.name, p)) end as rights
         from unnest($1::text[]) as t(name)`,
      [names],
    )
    const absent: string[] = []
    const lacking: string[] = []
    for (const name of names) {
      const row = r.rows.find((x) => x.name === name)
      if (!row || row.present !== true) {
        absent.push(name)
        continue
      }
      const have = new Set(str(row.rights).split(',').filter(Boolean))
      const need = NEWSLETTER_RIGHTS[name]!.filter((p) => !have.has(p))
      if (need.length) lacking.push(`${need.join(', ')} on ${name}`)
    }
    const missing: string[] = []
    if (absent.length) missing.push(`${absent.length === 1 ? 'The table' : 'The tables'} ${absent.join(', ')} ${absent.length === 1 ? 'does' : 'do'} not exist yet. ${absent.length === 1 ? 'It comes' : 'They come'} with the migration ${NEWSLETTER_MIGRATION_FILE}.`)
    if (lacking.length) missing.push(`rcg_staff cannot ${lacking.join('; ')}. The grants are in ${NEWSLETTER_MIGRATION_FILE}.`)
    return { ready: missing.length === 0, missing }
  } catch {
    return { ready: false, missing: ['The RCG database did not answer. Try again in a minute.'] }
  }
}

export function campaignIdFromName(name: string): string | null {
  const id = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48)
  return /^[a-z0-9_]{2,48}$/.test(id) ? id : null
}

export function normalizeSteps(input: unknown): DripStep[] | null {
  if (!Array.isArray(input) || input.length < 1 || input.length > 12) return null
  const steps: DripStep[] = []
  for (let i = 0; i < input.length; i += 1) {
    const raw = input[i]
    if (!raw || typeof raw !== 'object') return null
    const subject = String((raw as { subject?: unknown }).subject ?? '').trim()
    const body = String((raw as { body?: unknown }).body ?? '').trim()
    const waitDays = Number((raw as { waitDays?: unknown }).waitDays)
    const isActive = (raw as { isActive?: unknown }).isActive !== false
    if (!subject || subject.length > 180) return null
    if (!body || body.length > 12000) return null
    if (!Number.isInteger(waitDays) || waitDays < 0 || waitDays > 90) return null
    if (i === 0 && waitDays !== 0) return null
    steps.push({ stepIndex: i, waitDays, subject, body, isActive })
  }
  return steps
}

async function loadStepStats(q: Query, campaignId?: string): Promise<Map<string, StepStats[]>> {
  const out = new Map<string, StepStats[]>()
  const params: unknown[] = campaignId ? [campaignId] : []
  const filter = campaignId ? 'where campaign_id = $1' : ''
  const and = filter ? `${filter} and` : 'where'
  const counts = await q(`select campaign_id, step_index, event_type, count(*)::text as n from ${T.events} ${filter} group by campaign_id, step_index, event_type`, params)
  const uniqueClicks = await q(`select campaign_id, step_index, count(distinct subscriber_id)::text as n from ${T.events} ${and} event_type = 'clicked' group by campaign_id, step_index`, params)
  const links = await q(
    `select campaign_id, step_index, coalesce(metadata->>'url', '') as url, count(distinct subscriber_id)::text as n
       from ${T.events} ${and} event_type = 'clicked' and coalesce(metadata->>'url', '') <> ''
      group by campaign_id, step_index, url`,
    params,
  )
  const bucket = new Map<string, Map<number, StepStats>>()
  const at = (cid: string, i: number) => {
    if (!bucket.has(cid)) bucket.set(cid, new Map())
    const steps = bucket.get(cid)!
    if (!steps.has(i)) steps.set(i, emptyStepStats())
    return steps.get(i)!
  }
  for (const row of counts.rows) {
    const s = at(str(row.campaign_id), num(row.step_index))
    const n = num(row.n)
    if (row.event_type === 'sent') s.sent = n
    if (row.event_type === 'opened') s.opened = n
    if (row.event_type === 'clicked') s.clicked = n
    if (row.event_type === 'unsubscribed') s.unsubscribed = n
    if (row.event_type === 'bounced') s.bounced = n
  }
  for (const row of uniqueClicks.rows) at(str(row.campaign_id), num(row.step_index)).uniqueClicks = num(row.n)
  for (const row of links.rows) at(str(row.campaign_id), num(row.step_index)).linkClicks.push({ url: str(row.url), count: num(row.n), uniqueCtr: 0 })
  for (const [cid, steps] of bucket) {
    const max = Math.max(0, ...steps.keys())
    const arr: StepStats[] = []
    for (let i = 0; i <= max; i += 1) {
      const s = steps.get(i) || emptyStepStats()
      s.linkClicks = enrichLinkClicks(
        s.linkClicks.map((l) => ({ url: l.url, count: l.count })),
        s.sent,
      )
      arr.push(finalizeStepStats(s, dripEmailId(cid, i)))
    }
    out.set(cid, arr)
  }
  return out
}

const stepOf = (row: Record<string, unknown>): DripStep => ({
  stepIndex: num(row.step_index),
  waitDays: num(row.wait_days),
  subject: str(row.subject),
  body: str(row.body),
  isActive: row.is_active !== false,
})

/** Sequences on the desk (removed ones are hidden). `fromEmail` is the sender shown on each. */
export async function listCampaigns(q: Query, fromEmail = ''): Promise<RcgCampaign[]> {
  const campaigns = await q(
    `select c.id, c.name, c.status, c.download_path,
            (select count(*)::text from ${T.optins} o where o.lead_magnet = c.id and o.deleted_at is null) as subscribers
       from ${T.campaigns} c
      where c.workspace_id = $1 and c.deleted_at is null
      order by c.created_at`,
    [RCG_WORKSPACE],
  )
  const steps = await q(`select campaign_id, step_index, wait_days, subject, body, is_active from ${T.steps} where removed_at is null order by campaign_id, step_index`)
  const stats = await loadStepStats(q)
  return campaigns.rows.map((row) => {
    const own = steps.rows.filter((s) => s.campaign_id === row.id).map(stepOf)
    return {
      id: str(row.id),
      name: str(row.name),
      status: row.status === 'active' ? 'active' : 'draft',
      downloadPath: str(row.download_path),
      subscriberCount: num(row.subscribers),
      steps: own,
      stepStats: stats.get(str(row.id)) || own.map(() => emptyStepStats()),
      ...(fromEmail ? { fromEmail } : {}),
    }
  })
}

export async function loadCampaignSteps(q: Query, campaignId: string): Promise<DripStep[]> {
  const r = await q(`select step_index, wait_days, subject, body, is_active from ${T.steps} where campaign_id = $1 and removed_at is null order by step_index`, [campaignId])
  return r.rows.map(stepOf)
}

export async function getCampaignMetrics(q: Query, campaignId: string): Promise<CampaignMetrics> {
  const steps = await loadCampaignSteps(q, campaignId)
  const stats = (await loadStepStats(q, campaignId)).get(campaignId) || []
  return { campaignId, steps: steps.map((step, i) => finalizeStepStats(stats[i] || emptyStepStats(), dripEmailId(campaignId, step.stepIndex))) }
}

/** Is the sequence started (active), and its download path. A removed or unknown sequence is not active. */
export async function campaignSendState(q: Query, campaignId: string): Promise<{ active: boolean; downloadPath: string }> {
  const row = (await q(`select status, download_path from ${T.campaigns} where id = $1 and workspace_id = $2 and deleted_at is null`, [campaignId, RCG_WORKSPACE])).rows[0]
  return { active: row?.status === 'active', downloadPath: str(row?.download_path) }
}

/** The first email of a new sequence, in my voice. A draft: it is checked before it can go active. */
export const NEW_CAMPAIGN_STEP = { subject: 'Thanks for signing up', body: 'Hi {{first_name|there}},\n\nThanks for signing up. I will keep these short and useful.\n\nRob' } as const

export async function createCampaign(q: Query, name: string): Promise<{ id: string } | { error: string }> {
  const id = campaignIdFromName(name)
  if (!id) return { error: 'Use a short name with letters or numbers.' }
  const taken = await q(`select id from ${T.campaigns} where id = $1`, [id])
  if (taken.rows.length) return { error: 'A sequence with that name already exists.' }
  // One statement, so a sequence never exists without its first email.
  await q(
    `with c as (insert into ${T.campaigns} (id, workspace_id, name, status, download_path) values ($1, $2, $3, 'draft', '') returning id)
     insert into ${T.steps} (campaign_id, step_index, wait_days, subject, body) select id, 0, 0, $4, $5 from c`,
    [id, RCG_WORKSPACE, name.trim().slice(0, 120), NEW_CAMPAIGN_STEP.subject, NEW_CAMPAIGN_STEP.body],
  )
  return { id }
}

/**
 * Save a sequence and its steps in one statement (all or nothing). Steps are upserted by position;
 * positions past the new length are stamped removed_at. Going active stamps who started it.
 */
export async function saveCampaign(q: Query, input: { id: string; name: string; status: CampaignStatus; downloadPath: string; steps: DripStep[]; by?: string }): Promise<{ ok: true } | { error: string }> {
  if (!/^[a-z0-9_]{2,48}$/.test(input.id)) return { error: 'Unknown sequence.' }
  const name = input.name.trim().slice(0, 120)
  if (!name) return { error: 'Name is required.' }
  const downloadPath = input.downloadPath.trim().slice(0, 200)
  if (downloadPath && !downloadPath.startsWith('/') && !downloadPath.startsWith('https://')) return { error: 'Download path must start with / or https.' }
  const steps = input.steps.map((s) => ({ step_index: s.stepIndex, wait_days: s.waitDays, subject: s.subject, body: s.body, is_active: s.isActive !== false }))
  const r = await q(
    `with c as (
       update ${T.campaigns}
          set name = $3, status = $4, download_path = $5, updated_at = now(),
              started_at = case when $4 = 'active' and status <> 'active' then now() else started_at end,
              started_by = case when $4 = 'active' and status <> 'active' then $8 else started_by end
        where id = $1 and workspace_id = $2 and deleted_at is null
        returning id
     ), up as (
       insert into ${T.steps} (campaign_id, step_index, wait_days, subject, body, is_active)
       select c.id, x.step_index, x.wait_days, x.subject, x.body, x.is_active
         from c, jsonb_to_recordset($6::jsonb) as x(step_index int, wait_days int, subject text, body text, is_active boolean)
       on conflict (campaign_id, step_index) do update
         set wait_days = excluded.wait_days, subject = excluded.subject, body = excluded.body,
             is_active = excluded.is_active, removed_at = null, updated_at = now()
       returning step_index
     ), gone as (
       update ${T.steps} s set removed_at = now(), updated_at = now()
         from c where s.campaign_id = c.id and s.step_index >= $7 and s.removed_at is null
       returning s.step_index
     )
     select (select count(*) from c)::int as found, (select count(*) from up)::int as saved, (select count(*) from gone)::int as removed`,
    [input.id, RCG_WORKSPACE, name, input.status, downloadPath, JSON.stringify(steps), steps.length, input.by || null],
  )
  if (!num(r.rows[0]?.found)) return { error: 'Sequence not found.' }
  return { ok: true }
}

const EMPTY_OVERVIEW: OverviewMetrics = { totalSubscribers: 0, activeDrips: 0, openRate: 0, clickRate: 0, unsubscribeRate: 0, bounceRate: 0, daily: [] }
export const emptyOverview = (): OverviewMetrics => ({ ...EMPTY_OVERVIEW, daily: [] })

export async function getOverview(q: Query): Promise<OverviewMetrics> {
  const t = (
    await q(
      `select count(*)::text as total,
              count(*) filter (where status = 'unsubscribed' or unsubscribed_at is not null)::text as unsub,
              count(*) filter (where status = 'bounced')::text as bounce
         from ${T.optins} where workspace_id = $1 and deleted_at is null`,
      [RCG_WORKSPACE],
    )
  ).rows[0]
  const e = (
    await q(
      `select count(*) filter (where event_type = 'sent')::text as sent,
              count(*) filter (where event_type = 'opened')::text as opened,
              count(*) filter (where event_type = 'clicked')::text as clicked
         from ${T.events}`,
    )
  ).rows[0]
  const drips = await q(`select count(*)::text as n from ${T.campaigns} where workspace_id = $1 and status = 'active' and deleted_at is null`, [RCG_WORKSPACE])
  const daily = await q(
    `with days as (select generate_series(current_date - 13, current_date, '1 day'::interval)::date as day)
     select d.day::text as day,
            (select count(*) from ${T.optins} o where o.created_at::date = d.day and o.deleted_at is null)::text as opt_ins,
            (select count(*) from ${T.events} e where e.event_type = 'opened' and e.created_at::date = d.day)::text as opens,
            (select count(*) from ${T.events} e where e.event_type = 'clicked' and e.created_at::date = d.day)::text as clicks
       from days d order by d.day`,
  )
  const total = num(t?.total)
  const sent = num(e?.sent)
  return {
    totalSubscribers: total,
    activeDrips: num(drips.rows[0]?.n),
    openRate: rate(num(e?.opened), sent),
    clickRate: rate(num(e?.clicked), sent),
    unsubscribeRate: rate(num(t?.unsub), total),
    bounceRate: rate(num(t?.bounce), total),
    daily: daily.rows.map((row) => ({ date: str(row.day).slice(0, 10), optIns: num(row.opt_ins), opens: num(row.opens), clicks: num(row.clicks) })),
  }
}

/** Sequences made this month and drips started this month: the two meter lines on the desk. */
export async function monthUsage(q: Query): Promise<{ newsletters: number; drips: number }> {
  const r = (
    await q(
      `select count(*) filter (where created_at >= date_trunc('month', now()))::text as made,
              count(*) filter (where started_at >= date_trunc('month', now()))::text as started
         from ${T.campaigns} where workspace_id = $1`,
      [RCG_WORKSPACE],
    )
  ).rows[0]
  return { newsletters: num(r?.made), drips: num(r?.started) }
}

function mapSubscriber(row: Record<string, unknown>): NewsletterSubscriber {
  const sent = num(row.sent)
  const status = (str(row.status) || (row.unsubscribed_at ? 'unsubscribed' : 'subscribed')) as SubscriberStatus
  const totalSteps = num(row.step_count)
  const nextStepIndex = num(row.drip_step)
  const enroll = enrollmentStatus({
    subscriberStatus: status,
    campaignActive: row.campaign_active === true,
    nextStepIndex,
    totalSteps,
    nextStepDueAt: text(row.next_drip_at),
    unsubscribedAt: text(row.unsubscribed_at),
  })
  const currentStepOrder = enroll === 'COMPLETED' ? totalSteps : Math.min(nextStepIndex + 1, Math.max(totalSteps, 1))
  const label = formatStepLabel({ status: enroll, currentStepOrder, totalSteps, currentStepSubject: str(row.next_subject) || `Email ${currentStepOrder}` })
  return {
    id: str(row.id),
    email: str(row.email),
    firstName: text(row.first_name),
    status,
    optInSource: str(row.opt_in_source) || str(row.source),
    campaignId: str(row.lead_magnet),
    createdAt: str(row.created_at),
    unsubscribedAt: text(row.unsubscribed_at),
    consentAt: text(row.consent_at),
    openRate: rate(num(row.opened), sent),
    clickRate: rate(num(row.clicked), sent),
    lastActiveAt: text(row.last_active),
    dripProgress: totalSteps ? { status: enroll, label, nextAction: formatNextAction(text(row.next_drip_at), enroll), currentStepOrder, totalSteps } : null,
  }
}

export async function listSubscribers(q: Query, input?: { q?: string; status?: string; campaignId?: string; limit?: number; offset?: number }): Promise<{ items: NewsletterSubscriber[]; total: number }> {
  const limit = Math.min(Math.max(Number(input?.limit) || 50, 1), 5000)
  const offset = Math.max(Number(input?.offset) || 0, 0)
  const params: unknown[] = [RCG_WORKSPACE]
  const where: string[] = ['o.workspace_id = $1', 'o.deleted_at is null']
  if (input?.q?.trim()) {
    params.push(`%${input.q.trim().toLowerCase()}%`)
    where.push(`(lower(o.email) like $${params.length} or lower(coalesce(o.first_name, '')) like $${params.length})`)
  }
  if (input?.status && input.status !== 'all') {
    params.push(input.status)
    where.push(`o.status = $${params.length}`)
  }
  if (input?.campaignId) {
    params.push(input.campaignId)
    where.push(`o.lead_magnet = $${params.length}`)
  }
  const whereSql = where.join(' and ')
  const total = await q(`select count(*)::text as n from ${T.optins} o where ${whereSql}`, params)
  const rows = await q(
    `select o.id::text, o.email, o.first_name, o.status, o.opt_in_source, o.source, o.lead_magnet, o.created_at::text,
            o.unsubscribed_at::text, o.consent_at::text, o.drip_step, o.next_drip_at::text,
            (c.status = 'active' and c.deleted_at is null) as campaign_active,
            (select count(*)::int from ${T.steps} s where s.campaign_id = o.lead_magnet and s.removed_at is null) as step_count,
            (select s.subject from ${T.steps} s
              where s.campaign_id = o.lead_magnet and s.removed_at is null
                and s.step_index = least(o.drip_step, greatest((select max(step_index) from ${T.steps} where campaign_id = o.lead_magnet and removed_at is null), 0))
              limit 1) as next_subject,
            (select count(*)::text from ${T.events} e where e.subscriber_id = o.id and e.event_type = 'sent') as sent,
            (select count(*)::text from ${T.events} e where e.subscriber_id = o.id and e.event_type = 'opened') as opened,
            (select count(*)::text from ${T.events} e where e.subscriber_id = o.id and e.event_type = 'clicked') as clicked,
            (select max(e.created_at)::text from ${T.events} e where e.subscriber_id = o.id) as last_active
       from ${T.optins} o
       left join ${T.campaigns} c on c.id = o.lead_magnet
      where ${whereSql}
      order by o.created_at desc, o.id desc
      limit $${params.length + 1} offset $${params.length + 2}`,
    [...params, limit, offset],
  )
  return { items: rows.rows.map(mapSubscriber), total: num(total.rows[0]?.n) }
}

const idOk = (id: string) => /^\d{1,18}$/.test(id)

export async function getSubscriberEvents(q: Query, subscriberId: string): Promise<NewsletterEmailEvent[]> {
  if (!idOk(subscriberId)) return []
  const rows = await q(
    `select id::text, subscriber_id::text, campaign_id, step_index, event_type, metadata, created_at::text
       from ${T.events} where subscriber_id = $1 order by created_at desc, id desc limit 100`,
    [subscriberId],
  )
  return rows.rows.map((row) => ({
    id: str(row.id),
    subscriberId: str(row.subscriber_id),
    campaignId: str(row.campaign_id),
    stepIndex: num(row.step_index),
    eventType: str(row.event_type) as NewsletterEmailEvent['eventType'],
    metadata: (row.metadata as Record<string, unknown> | null) ?? null,
    createdAt: str(row.created_at),
  }))
}

/**
 * Append one event. With a dedupe key the unique index decides: a second insert of the same key
 * writes nothing and answers created:false (that is what keeps a step from being sent twice).
 */
export async function recordEvent(
  q: Query,
  input: { subscriberId: string; campaignId: string; stepIndex: number; eventType: string; providerMessageId?: string | null; metadata?: Record<string, unknown> | null; dedupeKey?: string | null },
): Promise<{ id: string; created: boolean }> {
  const inserted = await q(
    `insert into ${T.events} (subscriber_id, campaign_id, step_index, drip_email_id, event_type, provider_message_id, metadata, dedupe_key)
     values ($1, $2, $3, $4, $5, $6, $7::jsonb, $8)
     on conflict (dedupe_key) where dedupe_key is not null do nothing
     returning id::text`,
    [input.subscriberId, input.campaignId, input.stepIndex, dripEmailId(input.campaignId, input.stepIndex), input.eventType, input.providerMessageId || null, JSON.stringify(input.metadata || null), input.dedupeKey || null],
  )
  if (!inserted.rows[0]) {
    const existing = await q(`select id::text from ${T.events} where dedupe_key = $1 limit 1`, [input.dedupeKey])
    return { id: str(existing.rows[0]?.id), created: false }
  }
  if (input.eventType === 'sent') await q(`update ${T.optins} set last_step_sent_at = now(), drip_status = 'IN_PROGRESS', updated_at = now() where id = $1`, [input.subscriberId])
  return { id: str(inserted.rows[0].id), created: true }
}

export const TEST_EVENTS_MIGRATION_FILE = 'db/plat-871-rcg-newsletter-test-events.sql'

/**
 * Log a "Send test to me" as test_sent with no subscriber. The events table took a subscriber on
 * every row until db/plat-871-rcg-newsletter-test-events.sql; before that migration this answers
 * false (the insert is refused, 23502) and the test itself is not affected.
 */
export async function recordTestToOwner(q: Query, input: { campaignId: string; stepIndex: number; providerMessageId?: string | null; to: string; fromForm: boolean }): Promise<boolean> {
  try {
    await q(
      `insert into ${T.events} (subscriber_id, campaign_id, step_index, drip_email_id, event_type, provider_message_id, metadata)
       values (null, $1, $2, $3, 'test_sent', $4, $5::jsonb)`,
      [input.campaignId, input.stepIndex, dripEmailId(input.campaignId, input.stepIndex), input.providerMessageId || null, JSON.stringify({ test: true, to: input.to, copy: input.fromForm ? 'form' : 'saved' })],
    )
    return true
  } catch {
    return false
  }
}

export type SignupSummary = {
  /** Subscribers on the desk, by where they signed up. */
  sources: { source: string; count: number }[]
  /** Subscribed, consent on file, never mailed: they start at my next Save as active. */
  waiting: number
  /** Of those, the ones in a sequence that is not active yet. */
  waitingForStart: number
  /** My last "Send test to me", when the events table can hold it. */
  lastTest: { campaignId: string; stepIndex: number; at: string } | null
}

/** Where sign-ups come from and how many are waiting for me to start their sequence. */
export async function signupSummary(q: Query): Promise<SignupSummary> {
  const sources = await q(
    `select coalesce(nullif(opt_in_source, ''), source) as source, count(*)::int as n
       from ${T.optins} where workspace_id = $1 and deleted_at is null
      group by 1 order by n desc, 1`,
    [RCG_WORKSPACE],
  )
  const waiting = (
    await q(
      `select count(*)::int as n, count(*) filter (where c.status <> 'active')::int as not_started
         from ${T.optins} o join ${T.campaigns} c on c.id = o.lead_magnet
        where o.workspace_id = $1 and o.deleted_at is null and c.deleted_at is null and o.status = 'subscribed' and o.unsubscribed_at is null
          and o.consent_at is not null and o.next_drip_at is null and o.drip_step = 0
          and not exists (select 1 from ${T.events} e where e.subscriber_id = o.id and e.event_type = 'sent')`,
      [RCG_WORKSPACE],
    )
  ).rows[0]
  const test = (await q(`select campaign_id, step_index, created_at::text as at from ${T.events} where event_type = 'test_sent' and subscriber_id is null order by created_at desc, id desc limit 1`)).rows[0]
  return {
    sources: sources.rows.map((r) => ({ source: str(r.source), count: num(r.n) })),
    waiting: num(waiting?.n),
    waitingForStart: num(waiting?.not_started),
    lastTest: test ? { campaignId: str(test.campaign_id), stepIndex: num(test.step_index), at: str(test.at) } : null,
  }
}

export async function getSubscriberDripProgress(q: Query, subscriberId: string): Promise<SubscriberDripProgress | null> {
  if (!idOk(subscriberId)) return null
  const sub = (
    await q(
      `select o.id::text, o.lead_magnet, o.status, o.unsubscribed_at::text, o.drip_step, o.next_drip_at::text, o.last_step_sent_at::text,
              coalesce(c.name, o.lead_magnet) as campaign_name, (c.status = 'active' and c.deleted_at is null) as campaign_active
         from ${T.optins} o left join ${T.campaigns} c on c.id = o.lead_magnet
        where o.id = $1 and o.workspace_id = $2 limit 1`,
      [subscriberId, RCG_WORKSPACE],
    )
  ).rows[0]
  if (!sub) return null
  const steps = await loadCampaignSteps(q, str(sub.lead_magnet))
  const events = await getSubscriberEvents(q, subscriberId)
  type Outcome = 'sent' | 'opened' | 'clicked' | 'bounced' | 'unsubscribed'
  const rank: Record<Outcome, number> = { sent: 1, opened: 2, clicked: 3, bounced: 4, unsubscribed: 5 }
  const byStep = new Map<number, { status: Outcome; at: string }>()
  for (const ev of events) {
    const next = rank[ev.eventType as Outcome] || 0
    if (!next) continue
    const cur = byStep.get(ev.stepIndex)
    if (next >= (cur ? rank[cur.status] : 0)) byStep.set(ev.stepIndex, { status: ev.eventType as Outcome, at: ev.createdAt })
  }
  return buildSubscriberDripProgress({
    subscriberId: str(sub.id),
    campaignId: str(sub.lead_magnet),
    campaignName: str(sub.campaign_name),
    steps,
    nextStepIndex: num(sub.drip_step),
    nextStepDueAt: text(sub.next_drip_at),
    lastStepSentAt: text(sub.last_step_sent_at),
    subscriberStatus: str(sub.status),
    campaignActive: sub.campaign_active === true,
    unsubscribedAt: text(sub.unsubscribed_at),
    stepOutcomes: steps.map((step) => {
      const hit = byStep.get(step.stepIndex)
      if (hit) return { stepIndex: step.stepIndex, status: hit.status, at: hit.at, subject: step.subject }
      return { stepIndex: step.stepIndex, status: step.isActive === false ? ('skipped' as const) : ('pending' as const), at: null, subject: step.subject }
    }),
  })
}

export type SubscriberRow = { id: string; email: string; lead_magnet: string; first_name: string | null; status: string; consent_at: string | null; deleted_at: string | null }

/** The row for an address (in one sequence, or its newest). Removed rows are returned too: they still carry the status. */
export async function findSubscriberByEmail(q: Query, email: string, campaignId?: string): Promise<SubscriberRow | null> {
  const cols = 'id::text, email, lead_magnet, first_name, status, consent_at::text, deleted_at::text'
  const r = campaignId
    ? await q(`select ${cols} from ${T.optins} where lower(email) = lower($1) and lead_magnet = $2 and workspace_id = $3 limit 1`, [email, campaignId, RCG_WORKSPACE])
    : await q(`select ${cols} from ${T.optins} where lower(email) = lower($1) and workspace_id = $2 order by created_at desc limit 1`, [email, RCG_WORKSPACE])
  return (r.rows[0] as SubscriberRow | undefined) || null
}

const STATUS_SET = `status = $2,
       unsubscribed_at = case when $2 in ('unsubscribed', 'bounced', 'complained') then coalesce(unsubscribed_at, now()) else null end,
       next_drip_at = case when $2 = 'subscribed' then next_drip_at else null end,
       updated_at = now()`

export async function setSubscriberStatus(q: Query, subscriberId: string, status: SubscriberStatus): Promise<void> {
  await q(`update ${T.optins} set ${STATUS_SET} where id = $1`, [subscriberId, status])
}

/** Every row for an address, in every sequence: an unsubscribe is for the address, not one drip. */
export async function unsubscribeEmail(q: Query, email: string): Promise<number> {
  const r = await q(
    `update ${T.optins} set status = 'unsubscribed', unsubscribed_at = coalesce(unsubscribed_at, now()), next_drip_at = null, updated_at = now()
      where lower(email) = lower($1) and workspace_id = $2 returning id`,
    [email, RCG_WORKSPACE],
  )
  return r.rows.length
}

/**
 * Bulk unsubscribe, resubscribe or delete. Delete is a stamp (no DELETE for rcg_staff): the row
 * leaves the desk and its drip stops, and its status stays. Resubscribe never lifts a bounce or a
 * complaint.
 */
export async function bulkSubscribers(q: Query, input: { ids: string[]; action: 'unsubscribe' | 'delete' | 'resubscribe' }): Promise<{ affected: number }> {
  const ids = input.ids.map(String).filter(idOk).slice(0, 500)
  if (!ids.length) return { affected: 0 }
  const scope = `id = any($1::bigint[]) and workspace_id = $3 and deleted_at is null`
  if (input.action === 'delete') {
    const r = await q(`update ${T.optins} set deleted_at = now(), next_drip_at = null, claimed_at = null, claim_id = null, updated_at = now() where ${scope.replace('$3', '$2')} returning id`, [ids, RCG_WORKSPACE])
    return { affected: r.rows.length }
  }
  if (input.action === 'resubscribe') {
    const r = await q(`update ${T.optins} set ${STATUS_SET} where ${scope} and status in ('subscribed', 'unsubscribed') returning id`, [ids, 'subscribed', RCG_WORKSPACE])
    return { affected: r.rows.length }
  }
  if (input.action !== 'unsubscribe') return { affected: 0 }
  const r = await q(`update ${T.optins} set ${STATUS_SET} where ${scope} returning id`, [ids, 'unsubscribed', RCG_WORKSPACE])
  return { affected: r.rows.length }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const STATUSES = ['subscribed', 'unsubscribed', 'bounced', 'complained']

/**
 * Import a CSV into one sequence. Nothing is scheduled: an imported person gets mail only after I
 * start the sequence. An address already in the sequence is skipped, except one I removed earlier
 * that was still subscribed, which comes back. A suppressed address never comes back.
 */
export async function importSubscribers(q: Query, input: { campaignId: string; csv: string; by?: string }): Promise<{ imported: number; skipped: number } | { error: string }> {
  const campaign = (await q(`select id from ${T.campaigns} where id = $1 and workspace_id = $2 and deleted_at is null`, [input.campaignId, RCG_WORKSPACE])).rows[0]
  if (!campaign) return { error: 'Pick a sequence to import into.' }
  const { headers, rows } = parseCsv(input.csv)
  const mapped = mapCsvRows(headers, rows, {
    email: headers.find((h) => /email/i.test(h)) || 'email',
    firstName: headers.find((h) => /first|name/i.test(h)),
    status: headers.find((h) => /status/i.test(h)),
    optInSource: headers.find((h) => /source/i.test(h)),
  })
  let imported = 0
  let skipped = 0
  for (const row of mapped.slice(0, 5000)) {
    const email = String(row.email || '').trim()
    if (!EMAIL_RE.test(email) || email.length > 254) {
      skipped += 1
      continue
    }
    const wanted = String(row.status || '').toLowerCase()
    const status = STATUSES.includes(wanted) ? wanted : 'subscribed'
    const source = String(row.optInSource || '').trim().slice(0, 120) || 'csv_import'
    try {
      const r = await q(
        `insert into ${T.optins} (workspace_id, email, source, lead_magnet, tags, drip_step, next_drip_at, status, first_name, opt_in_source, consent_at, consent_type, consent_text, unsubscribed_at)
         values ($1, $2, $3, $4, $5, 0, null, $6, $7, $3, now(), 'import', $8, case when $6 = 'subscribed' then null else now() end)
         on conflict (lower(email), lead_magnet) do update
           set deleted_at = null, updated_at = now()
         where ${T.optins}.deleted_at is not null and ${T.optins}.status = 'subscribed' and excluded.status = 'subscribed'
         returning id`,
        [RCG_WORKSPACE, email, source, input.campaignId, ['csv_import'], status, String(row.firstName || '').trim().slice(0, 120) || null, `CSV import${input.by ? ` by ${input.by}` : ''}`],
      )
      if (r.rows.length) imported += 1
      else skipped += 1
    } catch {
      skipped += 1
    }
  }
  return { imported, skipped }
}

export async function exportSubscribersCsv(q: Query, input?: { q?: string; status?: string }): Promise<string> {
  const { items } = await listSubscribers(q, { ...input, limit: 5000, offset: 0 })
  return serializeCsv(
    ['email', 'firstName', 'status', 'optInSource', 'campaignId', 'createdAt', 'openRate', 'clickRate'],
    items.map((s) => ({ email: s.email, firstName: s.firstName || '', status: s.status, optInSource: s.optInSource, campaignId: s.campaignId, createdAt: s.createdAt, openRate: s.openRate, clickRate: s.clickRate })),
  )
}
