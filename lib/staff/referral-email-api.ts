/**
 * RCG Outbound desk API (PLAT-577 R4, PLAT-871 line 4): the Rob Referrals email outbound, moved
 * from the hskrg.com Referrals desk Outbound tab (platform /api/staff/social-schedule actions
 * check-email, save-email-draft, approve-email, cancel-email; PLAT-523). Same rules. Owners only
 * (401/403 first). No database: 503 with ready:false and what is missing. The desk only reads and
 * updates the queue; the platform cron's tick sends. Never sends.
 *
 * PLAT-871: GET also carries the suppression list, the sending gate and the writing rules for the
 * step checklist (first person). Approve refuses a step that fails that same checklist.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { ROB_REFERRALS_WARMUP_DAILY_CAP, coldEmailDecision } from '@hskrg/rcg'
import { ROB_OUTBOUND_DEFAULT_ORIGIN, ROB_OUTBOUND_UNSUBSCRIBE_PATH, buildRobOutboundEmail, robDraftProblems } from '@hskrg/rcg/server'
import { outboundBrandRules, outboundCopyChecklist } from '@hskrg/outbound/checklist'
import { staffApiGate } from './access'
import type { Query } from './data/query'
import {
  approveReferralEmail,
  cancelReferralEmail,
  clickView,
  findPoolProspectByEmail,
  getReferralEmail,
  isSuppressed,
  listReferralEmail,
  listSuppressions,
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
  if (!q) return { response: NextResponse.json({ error: `Outbound is not set up yet. ${OUTBOUND_NO_DATABASE}`, connected: false, ready: false, missing: [OUTBOUND_NO_DATABASE] }, { status: 503, headers: NO_STORE }) }
  return { email: g.email, q }
}

export const OUTBOUND_NO_DATABASE = 'RCG_DATABASE_URL is not set on this deploy, so RCG Staff has no database.'

/** RCG's writing rules for outbound copy: first person singular (robertcgregory.com is Rob personally). */
export const RCG_OUTBOUND_PREFLIGHT_BRAND = { voice: 'i' } as const

/** The step checklist's failing rows, as the desk shows them. Empty when the copy passes. */
export async function outboundCopyProblems(copy: { subject: string; body: string }): Promise<string[]> {
  const rows = await outboundCopyChecklist(copy, outboundBrandRules({ voice: RCG_OUTBOUND_PREFLIGHT_BRAND.voice }))
  return rows.filter((r) => r.state === 'fail').map((r) => `${r.title}: ${r.reason || 'Failed.'} How to pass: ${r.howToPass}`)
}

export async function referralEmailGet(req: NextRequest, env: Env, q: Query | null, now = new Date()) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const [queue, sent, clicks, today, suppressions] = await Promise.all([listReferralEmail(g.q), sentView(g.q), clickView(g.q), sendsToday(g.q), listSuppressions(g.q)])
  return NextResponse.json(
    { connected: true, ready: true, status: referralEmailStatus(env, now, today, sent.lastSentAt), queue, sent, clicks, suppressions, preflightBrand: RCG_OUTBOUND_PREFLIGHT_BRAND },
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
    // PLAT-871: the checklist on the step is a gate, not a hint. Fix the gaps, save, then approve.
    const preflight = await outboundCopyProblems({ subject: draft.subject, body: draft.body })
    if (preflight.length) return NextResponse.json({ error: `The checklist blocks this step until it passes. ${preflight[0]}`, problems: preflight }, { status: 400, headers: NO_STORE })
    if (!(await approveReferralEmail(g.q, draft.id, g.email, note))) return bad('That draft changed while you were approving it. Reload and try again.', 409)
    return NextResponse.json({ ok: true }, { headers: NO_STORE })
  }

  if (body.action === 'cancel-email') {
    if (!body.draftId) return bad('Missing draft.')
    return NextResponse.json({ ok: true, cancelled: await cancelReferralEmail(g.q, String(body.draftId)) }, { headers: NO_STORE })
  }

  return bad('Unknown action.')
}
