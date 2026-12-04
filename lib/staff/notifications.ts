/**
 * RCG Staff notifications (PLAT-871 line 6), the Business Rocket Notifications desk
 * (web/lib/staff/notifications.ts) on RCG's own sources. One list, built from live state, so an
 * item clears when the problem is fixed. Read only: nothing here writes.
 *
 * Sources (there is no RCG alerts feed on the platform; these are the places RCG's failures land):
 *   1. Health: a failing table check or a missing required setting (optional rows never alert).
 *   2. The desk log, rcg.desk_events: open failed / skipped / not-live / mismatch lines (14 days),
 *      with the shared rules (openDeskDiscrepancies + deskDiscrepancyNotifications).
 *   3. Referral email steps the sending job gave up on (failed) or skipped (30 days).
 *   4. Social posts that failed to publish (30 days).
 *   5. Open SEO health alerts from the last health run on the SEO desk.
 * A step or post that already has an open desk log line is listed once (the desk log line).
 * RCG has no desk log page with Resolve, so a failed or skipped desk log line also clears when its
 * post is published or cancelled, or its email step is sent or cancelled (`settled`).
 */
import { openDeskDiscrepancies, type DeskLogEvent } from '@hskrg/social'
import { deskDiscrepancyNotifications, seoAlertNotifications, sortStaffNotifications, type StaffNotification } from '@hskrg/staff-app'
import { rcgHealth, rcgSettingsChecks, rcgTableChecks, type HealthCheck, type RcgHealth } from '@/lib/site/health'
import { RCG_WORKSPACE, iso, str, type Query, type Row } from './data/query'
import { getSeoRow, seoReadiness } from './seo/store'
import { rcgDripHealthFindings, type DripHealthFinding } from './newsletter/health'

type Env = Record<string, string | undefined>

/** PLAT-561: the label Staff see. */
export const RCG_ALERT_BRAND = 'RCG'
export const NOTIFICATIONS_PATH = '/staff/notifications'
const HEALTH_PATH = '/staff/health'
const DESK_LOG_DAYS = 14
const ROW_DAYS = 30

const DESK_HREF: Readonly<Record<string, string>> = {
  social: '/staff/social',
  outbound: '/staff/outbound-sequences',
  blog: '/staff/blog',
  seo: '/staff/seo',
  brand: '/staff/brand',
}

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s)

const PROBE_LABEL: Readonly<Record<'socialDesk' | 'blog' | 'roles', string>> = {
  socialDesk: 'Social desk (rcg.social_posts)',
  blog: 'Blog (staff_referral_blog_posts)',
  roles: 'Roles (staff_referral_roles)',
}

/** Failing Health rows. Source "fleet" is the shared list's setup group ("Fleet setup" in the banner). */
export function healthNotifications(h: Pick<RcgHealth, 'socialDesk' | 'blog' | 'roles'> | null, checks: readonly HealthCheck[]): StaffNotification[] {
  const out: StaffNotification[] = []
  const item = (id: string, severity: 'error' | 'warning', title: string): StaffNotification => ({
    id: `health:${id}`, source: 'fleet', brand: RCG_ALERT_BRAND, severity, title: clip(title, 220), href: HEALTH_PATH, firstSeen: null, resolved: false,
  })
  if (h) {
    for (const k of ['socialDesk', 'blog', 'roles'] as const) {
      if (h[k] === 'error') out.push(item(`probe:${k}`, 'error', `Health: ${PROBE_LABEL[k]} is failing. I cannot read that table.`))
    }
  }
  // "Referral email sends" is one line of the Outbound sending gate; when the gate row is failing it says so already.
  const gateFailing = checks.some((c) => c.id === 'outbound-gate' && !c.ok)
  for (const c of checks) {
    if (c.ok || c.optional || (c.id === 'sends' && gateFailing)) continue
    out.push(item(c.id, 'warning', `Health: ${c.label}. ${c.detail}`))
  }
  return out
}

export function mapDeskEvent(r: Row): DeskLogEvent {
  const meta = r.meta && typeof r.meta === 'object' ? (r.meta as Record<string, unknown>) : {}
  return {
    id: str(r.id),
    at: iso(r.at) || '',
    actor: str(r.actor),
    brand: RCG_ALERT_BRAND,
    workspaceId: str(r.workspace_id) || RCG_WORKSPACE,
    desk: str(r.desk) as DeskLogEvent['desk'],
    action: str(r.action) as DeskLogEvent['action'],
    outcome: str(r.outcome) as DeskLogEvent['outcome'],
    objectId: str(r.object_id),
    channel: str(r.channel),
    request: str(r.request),
    responseCode: r.response_code == null ? null : Number(r.response_code),
    platformPostId: str(r.platform_post_id),
    platformUrl: str(r.platform_url),
    error: str(r.error),
    meta,
    refEventId: str(r.ref_event_id),
  }
}

export type EmailStepRow = { id: string; toEmail: string; stepIndex: number; status: string; lastError: string; at: string | null }
export type FailedPostRow = { id: string; network: string; lastError: string; at: string | null }
export type SeoHealthAlerts = { checkedAt: string | null; alerts: { key: string; title: string; severity?: string }[] }

export type RcgNotificationSources = {
  health: Pick<RcgHealth, 'socialDesk' | 'blog' | 'roles'> | null
  checks: readonly HealthCheck[]
  deskEvents: readonly DeskLogEvent[]
  emailSteps: readonly EmailStepRow[]
  failedPosts: readonly FailedPostRow[]
  seo: SeoHealthAlerts | null
  /** PLAT-871 line 8: nurture drip health findings (overdue, blocked, job stopped, repeat send). */
  nurture?: readonly DripHealthFinding[]
  /** Object ids (post or email step) whose row has since been published, sent or cancelled. */
  settled?: ReadonlySet<string>
}

/** The list from already-read sources. Pure: no database, no env. */
export function buildRcgNotifications(s: RcgNotificationSources): StaffNotification[] {
  const out: StaffNotification[] = [...healthNotifications(s.health, s.checks)]
  const open = openDeskDiscrepancies(s.deskEvents).filter((d) => !((d.kind === 'failed' || d.kind === 'skipped') && s.settled?.has(d.event.objectId)))
  const deskOf = new Map(open.map((d) => [d.event.id, d.event.desk as string]))
  out.push(...deskDiscrepancyNotifications({ items: open, hrefFor: (id) => DESK_HREF[deskOf.get(id) || ''] || NOTIFICATIONS_PATH }))
  const logged = new Set(open.map((d) => d.event.objectId))
  for (const e of s.emailSteps) {
    if (logged.has(e.id)) continue
    const failed = e.status === 'failed'
    out.push({
      id: `outbound:${RCG_WORKSPACE}:${e.id}:${failed ? 'failed' : 'skipped'}`,
      source: 'desk',
      brand: RCG_ALERT_BRAND,
      severity: failed ? 'error' : 'warning',
      title: clip(`Referral email step ${e.stepIndex + 1} to ${e.toEmail} ${failed ? 'failed' : 'was skipped'}${e.lastError ? `: ${e.lastError}` : ''}`, 220),
      href: DESK_HREF.outbound,
      firstSeen: e.at,
      resolved: false,
    })
  }
  for (const p of s.failedPosts) {
    if (logged.has(p.id)) continue
    out.push({
      id: `social:${RCG_WORKSPACE}:post:${p.id}`,
      source: 'social',
      brand: RCG_ALERT_BRAND,
      severity: 'error',
      title: clip(`Social ${p.network} post failed to publish${p.lastError ? `: ${p.lastError}` : ''}`, 220),
      href: DESK_HREF.social,
      firstSeen: p.at,
      resolved: false,
    })
  }
  if (s.seo?.alerts.length) {
    out.push(...seoAlertNotifications({ workspaceId: RCG_WORKSPACE, brand: RCG_ALERT_BRAND, href: DESK_HREF.seo, checkedAt: s.seo.checkedAt, alerts: s.seo.alerts }))
  }
  for (const f of s.nurture || []) {
    out.push({ id: `nurture:${RCG_WORKSPACE}:${f.kind}`, source: 'desk', brand: RCG_ALERT_BRAND, severity: f.kind === 'duplicate-send' || f.kind === 'cron-stale' ? 'error' : 'warning', title: clip(`${f.title}. ${f.detail.split('\n')[0]}`, 220), href: '/staff/nurture-sequences', firstSeen: null, resolved: false })
  }
  // PLAT-561: the desk log's own brand text ("Rob Referrals") never shows; Staff see RCG.
  return sortStaffNotifications(out.map((n) => ({ ...n, brand: RCG_ALERT_BRAND })))
}

async function readDeskEvents(q: Query): Promise<DeskLogEvent[]> {
  const r = await q(
    `select id, at, actor, workspace_id, desk, action, outcome, object_id, channel, request, response_code,
            platform_post_id, platform_url, error, meta, ref_event_id
       from rcg.desk_events where at >= now() - make_interval(days => $1::int) order by at desc limit 1000`,
    [DESK_LOG_DAYS],
  )
  return r.rows.map(mapDeskEvent)
}

/** Which of these desk log objects are done with: a published or cancelled post, a sent or cancelled email step. */
async function readSettled(q: Query, events: readonly DeskLogEvent[]): Promise<Set<string>> {
  const ids = [...new Set(openDeskDiscrepancies(events).map((d) => d.event.objectId).filter(Boolean))]
  if (!ids.length) return new Set()
  const [posts, steps] = await Promise.all([
    q(`select id from rcg.social_posts where id = any($1::text[]) and status in ('published', 'cancelled')`, [ids]).catch(() => ({ rows: [] as Row[] })),
    q(`select id from staff_referral_email_queue where workspace_id = $1 and id = any($2::text[]) and status in ('sent', 'cancelled')`, [RCG_WORKSPACE, ids]).catch(() => ({ rows: [] as Row[] })),
  ])
  return new Set([...posts.rows, ...steps.rows].map((x) => str(x.id)))
}

async function readEmailSteps(q: Query): Promise<EmailStepRow[]> {
  const r = await q(
    `select id, to_email, step_index, status, last_error, updated_at from staff_referral_email_queue
      where workspace_id = $1 and status in ('failed', 'skipped') and updated_at >= now() - make_interval(days => $2::int)
      order by updated_at desc limit 50`,
    [RCG_WORKSPACE, ROW_DAYS],
  )
  return r.rows.map((x) => ({ id: str(x.id), toEmail: str(x.to_email), stepIndex: Number(x.step_index ?? 0), status: str(x.status), lastError: str(x.last_error), at: iso(x.updated_at) }))
}

async function readFailedPosts(q: Query): Promise<FailedPostRow[]> {
  const r = await q(
    `select id, network, last_error, updated_at from rcg.social_posts
      where status = 'failed' and updated_at >= now() - make_interval(days => $1::int) order by updated_at desc limit 50`,
    [ROW_DAYS],
  )
  return r.rows.map((x) => ({ id: str(x.id), network: str(x.network), lastError: str(x.last_error), at: iso(x.updated_at) }))
}

async function readSeoAlerts(q: Query): Promise<SeoHealthAlerts | null> {
  if (!(await seoReadiness(q)).ready) return null
  const health = (await getSeoRow(q)).health as { checkedAt?: string; alerts?: SeoHealthAlerts['alerts'] } | null
  return health && Array.isArray(health.alerts) ? { checkedAt: health.checkedAt || null, alerts: health.alerts } : null
}

/**
 * Every open alert, read live. Never throws: a source that cannot be read adds nothing of its own
 * (its table check on Health is what turns red and lists here).
 */
export async function listRcgNotifications(q: Query | null, env: Env = process.env, now: Date = new Date()): Promise<StaffNotification[]> {
  const [health, tables, deskEvents, emailSteps, failedPosts, seo, nurture] = await Promise.all([
    rcgHealth(q).catch(() => null),
    rcgTableChecks(q, env).catch(() => [] as HealthCheck[]),
    q ? readDeskEvents(q).catch(() => []) : [],
    q ? readEmailSteps(q).catch(() => []) : [],
    q ? readFailedPosts(q).catch(() => []) : [],
    q ? readSeoAlerts(q).catch(() => null) : null,
    rcgDripHealthFindings(q, now),
  ])
  const settled = q && deskEvents.length ? await readSettled(q, deskEvents).catch(() => new Set<string>()) : new Set<string>()
  return buildRcgNotifications({ health, checks: [...tables, ...rcgSettingsChecks(env, now)], deskEvents, emailSteps, failedPosts, seo, nurture, settled })
}
