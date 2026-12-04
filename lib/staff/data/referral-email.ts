/**
 * Referral email desk data for RCG Staff (PLAT-577 R4), through the rcg_staff role.
 * The SQL is the platform's rob-outbound-store (PLAT-523), moved here with the injected query.
 * The desk reads the queue and writes drafts, approvals and cancels. Sending, the IMAP reply
 * check and suppression writes stay with the platform cron's email tick; nothing here sends.
 */
import { randomUUID } from 'node:crypto'
import { iso, RCG_WORKSPACE, str, type Query, type Row } from './query'

const WS = RCG_WORKSPACE

export type ReferralEmailRow = {
  id: string
  toEmail: string
  prospectId: string
  stepIndex: number
  delayDays: number
  subject: string
  body: string
  status: string
  approvedBy: string
  approvedAt: string | null
  reviewNote: string
  sentAt: string | null
  lastError: string
  createdAt: string
}

function mapQueue(x: Row): ReferralEmailRow {
  return {
    id: str(x.id),
    toEmail: str(x.to_email),
    prospectId: str(x.prospect_id),
    stepIndex: Number(x.step_index ?? 0),
    delayDays: Number(x.delay_days ?? 0),
    subject: str(x.subject),
    body: str(x.body),
    status: str(x.status),
    approvedBy: str(x.approved_by),
    approvedAt: iso(x.approved_at),
    reviewNote: str(x.review_note),
    sentAt: iso(x.sent_at),
    lastError: str(x.last_error),
    createdAt: iso(x.created_at) || '',
  }
}

/** Same order as the hskrg.com desk: by address, then step, newest first. */
export async function listReferralEmail(q: Query, limit = 200): Promise<ReferralEmailRow[]> {
  const r = await q(
    `select * from staff_referral_email_queue where workspace_id = $1
      order by lower(to_email), step_index, created_at desc limit $2`,
    [WS, Math.max(1, Math.min(limit, 500))],
  )
  return r.rows.map(mapQueue)
}

export async function getReferralEmail(q: Query, id: string): Promise<ReferralEmailRow | null> {
  const r = await q(`select * from staff_referral_email_queue where workspace_id = $1 and id = $2`, [WS, id])
  return r.rows[0] ? mapQueue(r.rows[0]) : null
}

export async function findPoolProspectByEmail(q: Query, email: string): Promise<{ id: string; status: string } | null> {
  const r = await q(
    `select id, status from staff_referral_prospects where workspace_id = $1 and lower(email) = lower($2) limit 1`,
    [WS, email.trim()],
  )
  return r.rows[0] ? { id: str(r.rows[0].id), status: str(r.rows[0].status) } : null
}

/** Suppression list, a suppressed pool row, or a reply / bounce / opt-out in the outbound log. */
export async function isSuppressed(q: Query, email: string): Promise<boolean> {
  const r = await q(
    `select (
       (select count(*) from staff_referral_suppressions where workspace_id = $1 and email = lower($2))
     + (select count(*) from staff_referral_prospects where workspace_id = $1 and lower(email) = lower($2) and status = 'suppressed')
     + (select count(*) from staff_referral_outbound where workspace_id = $1 and lower(email) = lower($2)
          and kind in ('reply', 'bounce', 'opt_out'))
     )::int as n`,
    [WS, email.trim()],
  )
  return Number(r.rows[0]?.n ?? 0) > 0
}

/** Next step for the address: after the last step that is not cancelled. */
export async function saveReferralEmailDraft(
  q: Query,
  input: { toEmail: string; prospectId: string; subject: string; body: string; delayDays: number; createdBy: string },
): Promise<ReferralEmailRow> {
  const email = input.toEmail.trim().toLowerCase()
  const r = await q(
    `insert into staff_referral_email_queue
       (id, workspace_id, prospect_id, to_email, step_index, delay_days, subject, body, created_by)
     values ($1, $2, $3, $4,
       coalesce((select max(step_index) + 1 from staff_referral_email_queue
                  where workspace_id = $2 and lower(to_email) = $4 and status <> 'cancelled'), 0),
       $5, $6, $7, $8)
     returning *`,
    [`req_${randomUUID()}`, WS, input.prospectId, email, Math.max(0, Math.floor(input.delayDays)), input.subject, input.body, input.createdBy],
  )
  return mapQueue(r.rows[0]!)
}

export async function updateReferralEmailDraft(q: Query, id: string, patch: { subject: string; body: string; delayDays: number }): Promise<boolean> {
  const r = await q(
    `update staff_referral_email_queue set subject = $3, body = $4, delay_days = $5, updated_at = now()
      where workspace_id = $1 and id = $2 and status = 'draft' returning id`,
    [WS, id, patch.subject, patch.body, Math.max(0, Math.floor(patch.delayDays))],
  )
  return r.rows.length > 0
}

export async function approveReferralEmail(q: Query, id: string, approver: string, note: string): Promise<boolean> {
  const r = await q(
    `update staff_referral_email_queue
        set status = 'approved', approved_by = $3, approved_at = now(), review_note = $4, updated_at = now()
      where workspace_id = $1 and id = $2 and status = 'draft' returning id`,
    [WS, id, approver, note],
  )
  return r.rows.length > 0
}

/** Cancels this step and every later unsent step for the same address. */
export async function cancelReferralEmail(q: Query, id: string): Promise<number> {
  const r = await q(
    `update staff_referral_email_queue c set status = 'cancelled', updated_at = now()
       from staff_referral_email_queue t
      where t.workspace_id = $1 and t.id = $2
        and c.workspace_id = t.workspace_id and lower(c.to_email) = lower(t.to_email)
        and c.step_index >= t.step_index and c.status in ('draft', 'approved')
      returning c.id`,
    [WS, id],
  )
  return r.rows.length
}

/** Sends today, Eastern day, from the outbound log (the same count the warmup cap uses). */
export async function sendsToday(q: Query): Promise<number> {
  const r = await q(
    `select count(*)::int as n from staff_referral_outbound
      where workspace_id = $1 and kind = 'sent'
        and created_at >= (date_trunc('day', now() at time zone 'America/New_York') at time zone 'America/New_York')`,
    [WS],
  )
  return Number(r.rows[0]?.n ?? 0)
}

export type SentView = {
  last7: Record<'sent' | 'reply' | 'bounce' | 'opt_out', number>
  last30: Record<'sent' | 'reply' | 'bounce' | 'opt_out', number>
  lastSentAt: string | null
  recent: { kind: string; email: string; at: string }[]
}

export async function sentView(q: Query): Promise<SentView> {
  const counts = await q(
    `select kind,
            count(*) filter (where created_at >= now() - interval '7 days')::int as d7,
            count(*) filter (where created_at >= now() - interval '30 days')::int as d30
       from staff_referral_outbound where workspace_id = $1 group by kind`,
    [WS],
  )
  const empty = () => ({ sent: 0, reply: 0, bounce: 0, opt_out: 0 })
  const last7 = empty()
  const last30 = empty()
  for (const c of counts.rows) {
    const k = str(c.kind) as keyof typeof last7
    if (k in last7) {
      last7[k] = Number(c.d7)
      last30[k] = Number(c.d30)
    }
  }
  const recent = await q(
    `select kind, coalesce(email, '') as email, created_at from staff_referral_outbound
      where workspace_id = $1 order by created_at desc limit 25`,
    [WS],
  )
  const last = await q(`select max(created_at) as t from staff_referral_outbound where workspace_id = $1 and kind = 'sent'`, [WS])
  return {
    last7,
    last30,
    lastSentAt: iso(last.rows[0]?.t),
    recent: recent.rows.map((x) => ({ kind: str(x.kind), email: str(x.email), at: iso(x.created_at) || '' })),
  }
}

/** Referral link clicks (the /r/rob redirect on hskrg.com logs these) by asset and channel, last 30 days. */
export async function clickView(q: Query): Promise<{ total30: number; rows: { asset: string; channel: string; n7: number; n30: number }[] }> {
  const r = await q(
    `select asset, channel,
            count(*) filter (where created_at >= now() - interval '7 days')::int as n7,
            count(*)::int as n30
       from staff_referral_clicks
      where workspace_id = $1 and created_at >= now() - interval '30 days'
      group by asset, channel order by n30 desc, asset, channel`,
    [WS],
  )
  const rows = r.rows.map((x) => ({ asset: str(x.asset), channel: str(x.channel), n7: Number(x.n7), n30: Number(x.n30) }))
  return { total30: rows.reduce((a, x) => a + x.n30, 0), rows }
}

export type SuppressionView = { total: number; rows: { email: string; reason: string; at: string }[] }

const SUPPRESSION_REASONS: Record<string, string> = { opt_out: 'Unsubscribed', bounce: 'Bounced', reply: 'Replied' }

/**
 * PLAT-871 line 4: the addresses the sending job never emails (unsubscribed, bounced, replied, or
 * added by hand), newest first. Read only: rcg_staff has select on the list and nothing else.
 */
export async function listSuppressions(q: Query, limit = 200): Promise<SuppressionView> {
  const r = await q(
    `select email, reason, created_at, count(*) over ()::int as total from staff_referral_suppressions
      where workspace_id = $1 order by created_at desc, email limit $2`,
    [WS, Math.max(1, Math.min(limit, 500))],
  )
  return {
    total: Number(r.rows[0]?.total ?? 0),
    rows: r.rows.map((x) => ({ email: str(x.email), reason: SUPPRESSION_REASONS[str(x.reason)] || str(x.reason) || 'Suppressed', at: iso(x.created_at) || '' })),
  }
}
