/**
 * The writer on the RCG Outbound desk (PLAT-871). It turns a ready Pool prospect into DRAFT steps
 * in the referral email queue. It never approves and never sends: every step it writes waits for
 * my Approve with a review note, like a step I typed.
 *
 * It is not a new writer:
 *   - the steps, their days, the referral link and the disclosure come from the program's own
 *     starter sequence in @hskrg/rcg (renderProgramSequence), the copy written for HSKRG Staff;
 *   - "Write the email" personalises the FIRST email from the prospect's outreach angle with the
 *     shared outbound writer (@hskrg/outbound generateOutboundFill, the one Business Rocket's Fill
 *     uses), seeded with that starter email. Follow-ups stay the starter text;
 *   - then the copy checklist's code repairs run with my rules (first person), and the referral
 *     rules (robDraftProblems, programCopyProblems) decide: a model draft that breaks one, or that
 *     lost the referral link, is dropped and the starter email is kept, with the reason.
 * Without OPENAI_API_KEY "Use my starter sequence" writes the same drafts with no model.
 */
import { greetingFor, programCopyProblems, programForProspect, programLink, renderProgramSequence, type PoolProspect, type RenderedTouch, type RobProgram } from '@hskrg/rcg'
import { robDraftProblems } from '@hskrg/rcg/server'
import { generateOutboundFill, type OutboundKitSlice } from '@hskrg/outbound'
import { outboundBrandRules, outboundFixGaps } from '@hskrg/outbound/checklist'
import { activeBrandKit } from './data/brand-kits'
import type { Query } from './data/query'
import { saveReferralEmailDraft, type ReferralEmailRow } from './data/referral-email'
import { jobLinkFor, loadOutboundProspects, prospectReadiness, type ReadinessContext } from './outbound-prospects'
import { fillSenderName, mergeTagProblem } from './outbound-referral-rows'
import { senderSettings } from './referral-email-status'

type Env = Record<string, string | undefined>

/** The most prospects one "Write emails for me" press writes for. */
export const OUTBOUND_WRITER_BATCH_MAX = 10
/** Model calls running at once in a batch. */
const BATCH_PARALLEL = 3

export type WriterMode = 'model' | 'starter'
export const OUTBOUND_WRITER_NO_KEY = 'OPENAI_API_KEY is not set on this deploy, so the writer cannot personalise the first email. "Use my starter sequence" still writes the drafts, and I can write any step by hand.'

export function writerStatus(env: Env): { openai: boolean; missing: string; batchMax: number } {
  const openai = Boolean(String(env.OPENAI_API_KEY || '').trim())
  return { openai, missing: openai ? '' : OUTBOUND_WRITER_NO_KEY, batchMax: OUTBOUND_WRITER_BATCH_MAX }
}

/** My rules for the shared writer, on top of its house style. The link and the angle are per prospect. */
export function rcgWriterBrandBlock(input: { link: string; angle: string; program: RobProgram }): string {
  return [
    'This email is from Rob Gregory personally. Write in the first person singular: "I", "my". Never "we", "our" or "us".',
    'Rob is an independent referral partner, not an employee of the platform. Never pose as the platform, and never promise income, a job, a rate or an outcome.',
    `Program: ${input.program.label}. Keep what the seed email says about it; do not add facts about the program that are not in the seed.`,
    `The body must keep this exact referral link once, unchanged: ${input.link}`,
    input.angle ? `Why Rob is writing to this person (public evidence; use it to open the email in one honest sentence, do not quote it word for word, do not add anything that is not in it): ${input.angle}` : '',
    'Keep the seed email\'s opt-out sentence and its sign-off. Do not add a disclosure line, a postal address or an unsubscribe link: they are added when it sends.',
    'No em or en dashes.',
  ]
    .filter(Boolean)
    .join(' ')
}

export type ModelFill = typeof generateOutboundFill
export type WriterDeps = { fill?: ModelFill; fetch?: typeof fetch }

export type WrittenStep = { stepIndex: number; delayDays: number; subject: string; body: string }
export type SequenceDraft = { steps: WrittenStep[]; personalised: boolean; note: string }

const RULES = outboundBrandRules({ voice: 'i' })

/** Code repairs only (dashes, first person): what code cannot fix stays red on the step's checklist. */
async function repaired(copy: { subject: string; body: string }, senderName: string): Promise<{ subject: string; body: string }> {
  const fixed = await outboundFixGaps(copy, { brand: RULES }).catch(() => null)
  // The shared sign-off repair adds "Best, {{sender_name}}". Nothing fills that tag on RCG, so it becomes my name here.
  return { subject: fillSenderName(fixed?.changes.subject ?? copy.subject, senderName), body: fillSenderName(fixed?.changes.body ?? copy.body, senderName) }
}

/** The program's disclosure is the last paragraph of every starter touch; the writer never rewrites it. */
function withoutDisclosure(body: string, disclosure: string): string {
  const at = body.lastIndexOf(disclosure)
  return (at >= 0 ? body.slice(0, at) : body).trimEnd()
}

/**
 * The steps for one prospect, not saved. `starter` is the program's sequence as written. `model`
 * personalises the first email; if the result breaks a referral rule or loses the link, the
 * starter email is kept and the note says why.
 */
export async function draftSequence(p: PoolProspect, ctx: Pick<ReadinessContext, 'jobLinks'>, mode: WriterMode, opts: { env: Env; kit?: OutboundKitSlice | null } & WriterDeps): Promise<SequenceDraft> {
  const program = programForProspect(p)
  if (!program) throw new Error(`The Pool row's program (${p.program || 'empty'}) is not one of my programs.`)
  const job = jobLinkFor(program, ctx.jobLinks)
  const link = programLink(program, { jobLink: job })
  if (!link.url) throw new Error(link.problem || `${program.label} has no referral link to use.`)
  const touches: RenderedTouch[] = renderProgramSequence(program, { contactName: p.contactName, companyName: p.companyName, jobTitle: job?.jobTitle, link: link.url })
  const steps: WrittenStep[] = touches.map((t) => ({ stepIndex: t.stepIndex, delayDays: t.delayDays, subject: t.subject, body: t.body }))
  if (mode === 'starter') return { steps, personalised: false, note: 'Written from my starter sequence, as it is.' }

  const key = String(opts.env.OPENAI_API_KEY || '').trim()
  if (!key) throw new Error(OUTBOUND_WRITER_NO_KEY)
  const first = steps[0]
  const seedBody = withoutDisclosure(first.body, program.disclosure)
  const out = await (opts.fill || generateOutboundFill)({
    openaiKey: key,
    kit: opts.kit || { brandName: 'Rob Gregory' },
    prospect: {
      email: String(p.email || ''),
      firstName: greetingFor(p.contactName) === 'Hi,' ? null : p.contactName.trim().split(/\s+/)[0],
      company: p.companyName || null,
      title: p.contactTitle || null,
      fields: { program: program.label, ...(p.skillCluster ? { field: p.skillCluster.replace(/_/g, ' ') } : {}) },
    },
    valueProp: '',
    intent: `a first note about ${program.label}, opened with why I am writing to this person`,
    brandBlock: rcgWriterBrandBlock({ link: link.url, angle: p.outreachAngle.trim(), program }),
    stepIndex: 0,
    seedSubject: first.subject,
    seedBody,
    ...(opts.fetch ? { fetch: opts.fetch } : {}),
  })
  if (!out.ok) return { steps, personalised: false, note: `The writer did not answer (${out.error}), so the first email is my starter text.` }
  const fixed = await repaired({ subject: out.subject, body: out.body }, senderSettings(opts.env).senderName)
  const body = `${withoutDisclosure(fixed.body, program.disclosure)}\n\n${program.disclosure}`
  const problems = [
    ...(body.includes(link.url) ? [] : ['it dropped or changed my referral link']),
    ...robDraftProblems({ subject: fixed.subject, body, stepIndex: 0 }),
    ...programCopyProblems(`${fixed.subject}\n${body}`),
    ...[mergeTagProblem({ subject: fixed.subject, body })].filter((x): x is string => Boolean(x)),
  ]
  if (problems.length) return { steps, personalised: false, note: `I kept my starter text for the first email: the writer's version broke a rule (${problems[0].replace(/\.$/, '')}).` }
  return { steps: [{ ...first, subject: fixed.subject, body }, ...steps.slice(1)], personalised: true, note: 'First email personalised from the outreach angle; follow-ups are my starter text.' }
}

export type WriteOutcome = { prospectId: string; name: string; ok: true; steps: number; personalised: boolean; note: string } | { prospectId: string; name: string; ok: false; reason: string }

const kitSlice = async (q: Query): Promise<OutboundKitSlice | null> => {
  const kit = await activeBrandKit(q).catch(() => null)
  const o = kit?.outputJson as Partial<OutboundKitSlice> | null | undefined
  return o ? { brandName: 'Rob Gregory', positioning: o.positioning, icp: o.icp, voice: o.voice, growth: o.growth } : null
}

/**
 * Writes the sequence for these prospects as DRAFT steps (status is the table's default, 'draft';
 * this never sets another). `ids` empty means the next ready ones. At most OUTBOUND_WRITER_BATCH_MAX
 * a call. A prospect that is not ready is skipped with its reason and nothing is written for it.
 */
export async function writeForProspects(q: Query, env: Env, input: { ids?: string[]; mode: WriterMode; limit?: number; createdBy: string }, deps: WriterDeps = {}): Promise<{ outcomes: WriteOutcome[]; readyLeft: number }> {
  if (input.mode === 'model' && !writerStatus(env).openai) throw new Error(OUTBOUND_WRITER_NO_KEY)
  const data = await loadOutboundProspects(q)
  const max = Math.max(1, Math.min(OUTBOUND_WRITER_BATCH_MAX, Math.floor(Number(input.limit) || OUTBOUND_WRITER_BATCH_MAX)))
  const wanted = input.ids?.length ? input.ids.slice(0, max) : data.rows.filter((r) => r.state === 'ready').slice(0, max).map((r) => r.id)
  const kit = input.mode === 'model' ? await kitSlice(q) : null
  const outcomes: WriteOutcome[] = []
  // Two Pool rows can share an address: only the first gets the sequence.
  const taken = new Set<string>()
  const one = async (id: string): Promise<WriteOutcome> => {
    const p = data.pool.find((x) => x.id === id)
    const row = data.rows.find((x) => x.id === id)
    if (!p || !row) return { prospectId: id, name: id, ok: false, reason: 'That prospect is not in my Pool.' }
    // Checked again here, not trusted from the page.
    const ready = prospectReadiness(p, data.ctx)
    if (ready.state !== 'ready') return { prospectId: id, name: row.name, ok: false, reason: ready.reason }
    const address = String(p.email).trim().toLowerCase()
    if (taken.has(address)) return { prospectId: id, name: row.name, ok: false, reason: 'Another Pool row with the same address was written in this run.' }
    taken.add(address)
    try {
      const draft = await draftSequence(p, data.ctx, input.mode, { env, kit, ...deps })
      const saved: ReferralEmailRow[] = []
      // One at a time: each insert takes the next step number for the address.
      for (const s of draft.steps) saved.push(await saveReferralEmailDraft(q, { toEmail: String(p.email), prospectId: p.id, subject: s.subject, body: s.body, delayDays: s.delayDays, createdBy: input.createdBy }))
      return { prospectId: id, name: row.name, ok: true, steps: saved.length, personalised: draft.personalised, note: draft.note }
    } catch (e) {
      const code = e && typeof e === 'object' && 'code' in e ? String((e as { code: unknown }).code) : ''
      // Database errors never show their text (it can name tables and hosts).
      return { prospectId: id, name: row.name, ok: false, reason: /^[0-9A-Z]{5}$/.test(code) ? `The RCG database refused the draft (${code}).` : e instanceof Error ? e.message : 'The writer failed.' }
    }
  }
  for (let i = 0; i < wanted.length; i += BATCH_PARALLEL) outcomes.push(...(await Promise.all(wanted.slice(i, i + BATCH_PARALLEL).map(one))))
  const written = outcomes.filter((o) => o.ok).length
  return { outcomes, readyLeft: Math.max(0, data.counts.ready - written) }
}
