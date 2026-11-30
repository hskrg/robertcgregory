/**
 * RCG referral email desk API (PLAT-577 R4), moved from the hskrg.com Referrals desk Outbound tab
 * (platform /api/staff/social-schedule actions check-email, save-email-draft, approve-email,
 * cancel-email; PLAT-523). Same rules. Owners only (401/403 first). No database: 503 "Connecting
 * soon". The desk only reads and updates the queue; the platform cron's tick sends. Never sends.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { ROB_REFERRALS_WARMUP_DAILY_CAP, coldEmailDecision } from '@hskrg/rcg'
import { ROB_OUTBOUND_DEFAULT_ORIGIN, ROB_OUTBOUND_UNSUBSCRIBE_PATH, buildRobOutboundEmail, robDraftProblems } from '@hskrg/rcg/server'
import { staffApiGate } from './access'
import { connectingSoonMessage } from './connecting'
import type { Query } from './data/query'
import {
  approveReferralEmail,
  cancelReferralEmail,
  clickView,
  findPoolProspectByEmail,
  getReferralEmail,
  isSuppressed,
  listReferralEmail,
  saveReferralEmailDraft,
  sendsToday,
  sentView,
  updateReferralEmailDraft,
} from './data/referral-email'
import { referralEmailStatus, senderSettings } from './referral-email-status'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: NO_STORE })

function guard(req: NextRequest, env: Env, q: Query | null): { email: string; q: Query } | { response: NextResponse } {
  const g = staffApiGate(req, env)
  if ('response' in g) return g
  if (!q) return { response: NextResponse.json({ error: connectingSoonMessage('Referral email'), connected: false }, { status: 503, headers: NO_STORE }) }
  return { email: g.email, q }
}

export async function referralEmailGet(req: NextRequest, env: Env, q: Query | null, now = new Date()) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const [queue, sent, clicks, today] = await Promise.all([listReferralEmail(g.q), sentView(g.q), clickView(g.q), sendsToday(g.q)])
  return NextResponse.json(
    { connected: true, status: referralEmailStatus(env, now, today, sent.lastSentAt), queue, sent, clicks },
    { headers: NO_STORE },
  )
}

type Body = {
  action?: string
  toEmail?: unknown
  subject?: unknown
  emailBody?: unknown
  delayDays?: unknown
  draftId?: unknown
  note?: unknown
  country?: unknown
  soleTrader?: unknown
  b2bWorkRelated?: unknown
  bulk?: unknown
  conspicuousPublicationSource?: unknown
  scrapedAddress?: unknown
  emailVerificationStatus?: unknown
  suppressed?: unknown
  deducedAddress?: unknown
}

export async function referralEmailPost(req: NextRequest, env: Env, q: Query | null, now = new Date()) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as Body
  const { postalAddress, senderName } = senderSettings(env)

  if (body.action === 'check-email') {
    // Checked exactly as it would send: draft, disclosure, then the footer with the postal address
    // and an unsubscribe link (the real link is signed by the sending job on hskrg.com).
    const status = referralEmailStatus(env, now, await sendsToday(g.q), null)
    const decision = coldEmailDecision({
      country: String(body.country || ''),
      soleTrader: Boolean(body.soleTrader),
      b2bWorkRelated: Boolean(body.b2bWorkRelated),
      bulk: Boolean(body.bulk),
      subject: String(body.subject || ''),
      body: buildRobOutboundEmail({
        subject: String(body.subject || ''),
        body: String(body.emailBody || ''),
        stepIndex: 0,
        unsubscribeUrl: `${ROB_OUTBOUND_DEFAULT_ORIGIN}${ROB_OUTBOUND_UNSUBSCRIBE_PATH}`,
        postalAddress,
        senderName,
      }).text,
      conspicuousPublicationSource: body.conspicuousPublicationSource ? String(body.conspicuousPublicationSource) : undefined,
      scrapedAddress: Boolean(body.scrapedAddress),
      emailVerificationStatus: body.emailVerificationStatus ? String(body.emailVerificationStatus) : null,
      suppressed: Boolean(body.suppressed),
      deducedAddress: Boolean(body.deducedAddress),
      warmupDay: status.warmupDay,
      sendsToday: status.sendsToday ?? ROB_REFERRALS_WARMUP_DAILY_CAP,
      authorized: status.authorized,
      postalAddress,
    })
    return NextResponse.json(decision, { headers: NO_STORE })
  }

  if (body.action === 'save-email-draft') {
    const toEmail = String(body.toEmail || '').trim().toLowerCase()
    if (!EMAIL_RE.test(toEmail)) return bad('Enter the prospect email address.')
    const prospect = await findPoolProspectByEmail(g.q, toEmail)
    if (!prospect) return bad('That address is not in the RCG pool. Add it to the Pool first.')
    if (await isSuppressed(g.q, toEmail)) return bad('That address is suppressed (opt-out, reply, or bounce).')
    const subject = String(body.subject || '').trim()
    const emailBody = String(body.emailBody || '')
    if (!emailBody.trim()) return bad('Write the email body.')
    const delayDays = Number.isFinite(Number(body.delayDays)) ? Math.max(0, Math.min(60, Number(body.delayDays))) : 3
    if (body.draftId) {
      if (!(await updateReferralEmailDraft(g.q, String(body.draftId), { subject, body: emailBody, delayDays }))) return bad('Only a draft can be edited.')
      return NextResponse.json({ ok: true }, { headers: NO_STORE })
    }
    const row = await saveReferralEmailDraft(g.q, { toEmail, prospectId: prospect.id, subject, body: emailBody, delayDays, createdBy: g.email })
    const problems = robDraftProblems({ subject, body: emailBody, stepIndex: row.stepIndex })
    return NextResponse.json({ ok: true, draft: row, ...(problems.length ? { warning: `Fix before approving: ${problems[0]}` } : {}) }, { headers: NO_STORE })
  }

  if (body.action === 'approve-email') {
    const draft = body.draftId ? await getReferralEmail(g.q, String(body.draftId)) : null
    if (!draft || draft.status !== 'draft') return bad('Only a draft can be approved.')
    const note = String(body.note || '').trim()
    if (!note) return bad('Add a review note before approving.')
    const problems = robDraftProblems(draft)
    if (problems.length) return bad(problems[0])
    if (!(await approveReferralEmail(g.q, draft.id, g.email, note))) return bad('That draft changed while you were approving it. Reload and try again.', 409)
    return NextResponse.json({ ok: true }, { headers: NO_STORE })
  }

  if (body.action === 'cancel-email') {
    if (!body.draftId) return bad('Missing draft.')
    return NextResponse.json({ ok: true, cancelled: await cancelReferralEmail(g.q, String(body.draftId)) }, { headers: NO_STORE })
  }

  return bad('Unknown action.')
}
