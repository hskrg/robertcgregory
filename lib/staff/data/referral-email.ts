/** Referral email queue reads for RCG Staff (R2). Sending stays on the platform cron. */
import { iso, RCG_WORKSPACE, str, type Query } from './query'

export type ReferralEmailRow = {
  id: string
  toEmail: string
  prospectId: string
  stepIndex: number
  subject: string
  status: string
  approvedBy: string
  approvedAt: string | null
  sentAt: string | null
  lastError: string
  createdAt: string
}

export async function listReferralEmail(q: Query, limit = 200): Promise<ReferralEmailRow[]> {
  const r = await q(
    `select id, to_email, prospect_id, step_index, subject, status, approved_by, approved_at, sent_at, last_error, created_at
       from staff_referral_email_queue where workspace_id = $1
      order by created_at desc limit $2`,
    [RCG_WORKSPACE, Math.max(1, Math.min(limit, 500))],
  )
  return r.rows.map((x) => ({
    id: str(x.id),
    toEmail: str(x.to_email),
    prospectId: str(x.prospect_id),
    stepIndex: Number(x.step_index ?? 0),
    subject: str(x.subject),
    status: str(x.status),
    approvedBy: str(x.approved_by),
    approvedAt: iso(x.approved_at),
    sentAt: iso(x.sent_at),
    lastError: str(x.last_error),
    createdAt: iso(x.created_at) || '',
  }))
}
