/**
 * The prospects on the RCG Outbound desk (PLAT-871): every Pool row with its outreach angle, and
 * whether an email can be written to it yet. The Pool already holds them (staff_referral_prospects,
 * sourced on hskrg.com); the desk used to show only the email queue, so with no drafts it showed
 * nothing at all.
 *
 * "Ready" uses the rules that already exist, never a second copy: the program's own link
 * (programLink) and the cold email rules the sending job enforces (coldEmailDecision: a verified
 * address only, never a suppressed or guessed one, the country list). Read only.
 */
import { ROB_REFERRALS_WARMUP_DAYS, coldEmailDecision, programForProspect, programLink, withReferralDisclosure, type PoolProspect, type RobJobLink, type RobProgram } from '@hskrg/rcg'
import { RCG_WORKSPACE, str, type Query } from './data/query'
import { listPool } from './data/pool'
import { listReferralEmail, type ReferralEmailRow } from './data/referral-email'

export type ProspectState = 'ready' | 'drafted' | 'sent' | 'not_ready'

export type OutboundProspect = {
  id: string
  /** The person when the Pool has one, else the company. */
  name: string
  company: string
  title: string
  program: string
  programId: string
  email: string
  /** Pool email status in plain words. */
  emailState: string
  verified: boolean
  angle: string
  state: ProspectState
  /** Why it is not ready (one line, plain words), or what happened to it. */
  reason: string
  /** A short key for the reason, so the desk can count rows per reason. */
  reasonKey: string
  steps: number
}

export type OutboundProspectCounts = { sourced: number; ready: number; drafted: number; sent: number; notReady: number; reasons: { key: string; label: string; n: number }[] }

const EMAIL_STATE: Record<string, string> = {
  none: 'No address',
  public_source: 'Found on a public page, not checked',
  mx_ok: 'Mail server answers, not verified',
  verified: 'Verified',
  deduced: 'Guessed address',
  invalid: 'Invalid address',
}

const REASON_LABEL: Record<string, string> = {
  no_email: 'No email address yet',
  not_verified: 'Address not verified',
  guessed: 'Guessed address',
  suppressed: 'Suppressed',
  country: 'Country rule',
  no_country: 'No country on the Pool row',
  program: 'Program has no link',
  unknown_program: 'Unknown program',
}

/** A compliant stand-in email, so coldEmailDecision answers only for the person and the country. */
const PROBE = { subject: 'A short note', postalAddress: '1 Probe St', body: `${withReferralDisclosure('A note.')}\nunsubscribe\n1 Probe St` }

export type ReadinessContext = {
  /** Lowercased addresses on the suppression list or with a reply, bounce or opt-out on the log. */
  suppressed: ReadonlySet<string>
  /** Queue steps that are not cancelled, by lowercased address. */
  stepsByEmail: ReadonlyMap<string, readonly Pick<ReferralEmailRow, 'status'>[]>
  jobLinks: readonly RobJobLink[]
}

/** The active per-job link a per-job program would use (the newest one saved), or null. */
export function jobLinkFor(program: RobProgram, jobLinks: readonly RobJobLink[]): RobJobLink | null {
  return program.linkMode === 'per_job' ? jobLinks.find((j) => j.program === program.id && j.active) || null : null
}

/** Can an email be written to this Pool row, and if not, why. Pure. */
export function prospectReadiness(p: PoolProspect, ctx: ReadinessContext): Pick<OutboundProspect, 'state' | 'reason' | 'reasonKey' | 'steps'> {
  const email = String(p.email || '').trim().toLowerCase()
  const steps = email ? ctx.stepsByEmail.get(email) || [] : []
  const not = (reasonKey: string, reason: string) => ({ state: 'not_ready' as const, reason, reasonKey, steps: steps.length })
  if (steps.some((s) => s.status === 'sent')) return { state: 'sent', reason: 'At least one email has gone out to this address.', reasonKey: 'sent', steps: steps.length }
  if (p.status === 'suppressed' || (email && ctx.suppressed.has(email))) return not('suppressed', 'Suppressed (unsubscribed, bounced or replied). I never email this address.')
  if (steps.length) return { state: 'drafted', reason: `${steps.length} ${steps.length === 1 ? 'step is' : 'steps are'} already written for this address (Sequences).`, reasonKey: 'drafted', steps: steps.length }
  if (!email) return not('no_email', 'No email address yet. I add the contact and its public source in Pool, Add contacts.')
  const program = programForProspect(p)
  if (!program) return not('unknown_program', `The Pool row's program (${p.program || 'empty'}) is not one of my programs.`)
  const link = programLink(program, { jobLink: jobLinkFor(program, ctx.jobLinks) })
  if (!link.url) return not('program', link.problem || `${program.label} has no referral link to use.`)
  if (!String(p.country || '').trim()) return not('no_country', 'The Pool row has no country, and the sending rules need one (US, IE, IN, CA, AU, GB, FR or SG).')
  const decision = coldEmailDecision({
    country: p.country,
    soleTrader: p.soleTrader,
    // France allows work-related B2B mail only; every Pool row is a work contact by the sourcing rules.
    b2bWorkRelated: true,
    subject: PROBE.subject,
    body: PROBE.body,
    postalAddress: PROBE.postalAddress,
    conspicuousPublicationSource: p.conspicuousPublicationSource,
    emailVerificationStatus: p.emailVerificationStatus,
    deducedAddress: p.emailVerificationStatus === 'deduced',
    suppressed: false,
    // The warmup cap and the last switch decide when it sends, not whether it may be written.
    warmupDay: ROB_REFERRALS_WARMUP_DAYS,
    sendsToday: 0,
    authorized: true,
  })
  if (!decision.ok) {
    const key = /guessed|deduced/i.test(decision.reason) ? 'guessed' : /not verified/i.test(decision.reason) ? 'not_verified' : 'country'
    return not(key, decision.reason.replace(/\bRob\b/g, 'I'))
  }
  return { state: 'ready', reason: 'Verified address, not suppressed, no steps yet.', reasonKey: 'ready', steps: 0 }
}

export function toOutboundProspect(p: PoolProspect, ctx: ReadinessContext): OutboundProspect {
  const program = programForProspect(p)
  return {
    id: p.id,
    name: p.contactName.trim() || p.companyName.trim() || 'No name on the Pool row',
    company: p.contactName.trim() ? p.companyName.trim() : '',
    title: p.contactTitle.trim(),
    program: program?.label || p.program || 'Unknown program',
    programId: program?.id || '',
    email: String(p.email || '').trim(),
    emailState: EMAIL_STATE[p.emailVerificationStatus] || p.emailVerificationStatus || 'No address',
    verified: p.emailVerificationStatus === 'verified',
    angle: p.outreachAngle.trim(),
    ...prospectReadiness(p, ctx),
  }
}

const ORDER: Record<ProspectState, number> = { ready: 0, drafted: 1, sent: 2, not_ready: 3 }

export function countProspects(rows: readonly OutboundProspect[]): OutboundProspectCounts {
  const by = new Map<string, number>()
  for (const r of rows) if (r.state === 'not_ready') by.set(r.reasonKey, (by.get(r.reasonKey) || 0) + 1)
  const n = (s: ProspectState) => rows.filter((r) => r.state === s).length
  return {
    sourced: rows.length,
    ready: n('ready'),
    drafted: n('drafted'),
    sent: n('sent'),
    notReady: n('not_ready'),
    reasons: [...by.entries()].map(([key, count]) => ({ key, label: REASON_LABEL[key] || key, n: count })).sort((a, b) => b.n - a.n),
  }
}

export type OutboundProspectsData = { pool: PoolProspect[]; ctx: ReadinessContext; rows: OutboundProspect[]; counts: OutboundProspectCounts }

/** Active per-job links, newest first. Never throws: a deploy without the grant reads as "none". */
export async function activeJobLinks(q: Query): Promise<RobJobLink[]> {
  try {
    const r = await q(`select id, program, job_title, url, note, active, created_by, created_at from staff_referral_job_links where workspace_id = $1 and active = true order by created_at desc limit 200`, [RCG_WORKSPACE])
    return r.rows.map((x) => ({ id: str(x.id), program: str(x.program), jobTitle: str(x.job_title), url: str(x.url), note: str(x.note), active: true, createdBy: str(x.created_by), createdAt: x.created_at ? new Date(str(x.created_at)).toISOString() : '' }))
  } catch {
    return []
  }
}

/** Everything the Prospects tab shows: three reads (Pool + suppressions, the queue, the outbound log) and the job links. */
export async function loadOutboundProspects(q: Query, queue?: readonly ReferralEmailRow[]): Promise<OutboundProspectsData> {
  const [pool, steps, events, jobLinks] = await Promise.all([
    listPool(q),
    queue ? Promise.resolve(queue) : listReferralEmail(q, 500),
    q(`select distinct lower(email) as email from staff_referral_outbound where workspace_id = $1 and kind in ('reply', 'bounce', 'opt_out') and email is not null`, [RCG_WORKSPACE]),
    activeJobLinks(q),
  ])
  const suppressed = new Set<string>([...pool.suppressed, ...events.rows.map((r) => str(r.email))].filter(Boolean))
  const stepsByEmail = new Map<string, Pick<ReferralEmailRow, 'status'>[]>()
  for (const s of steps) {
    if (s.status === 'cancelled') continue
    const key = s.toEmail.toLowerCase()
    stepsByEmail.set(key, [...(stepsByEmail.get(key) || []), { status: s.status }])
  }
  const ctx: ReadinessContext = { suppressed, stepsByEmail, jobLinks }
  const rows = pool.prospects.map((p) => toOutboundProspect(p, ctx)).sort((a, b) => ORDER[a.state] - ORDER[b.state])
  return { pool: pool.prospects, ctx, rows, counts: countProspects(rows) }
}
