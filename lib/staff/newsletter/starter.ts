/**
 * My welcome sequence, from an empty desk (PLAT-871). One id for everything that signs people up
 * on robertcgregory.com: `updates`, shown as "Welcome".
 *
 * Two things make it:
 *   - "Start my welcome sequence" on the Nurture desk (my press): three starter emails, written by
 *     the shared writer when OPENAI_API_KEY is set, otherwise the built-in copy below;
 *   - the first sign-up on the public form, when I have not started one yet: the built-in copy,
 *     so the person has a sequence to wait in.
 * Either way it is a DRAFT. The statement that makes it writes status 'draft' and nothing else,
 * and it never touches a sequence that already exists. Nothing sends until I press Save as active.
 */
import { NextResponse } from 'next/server'
import type { DripCopyStepInput } from '@hskrg/newsletter'
import { RCG_WORKSPACE, str, type Query } from '../data/query'
import type { NewsletterExtraAction } from '../newsletter-api'
import { fillRcgDrip } from './drip-fill'
import { T, normalizeSteps, type DripStep } from './store'

type Env = Record<string, string | undefined>

export const UPDATES_SEQUENCE_ID = 'updates'
export const UPDATES_SEQUENCE_NAME = 'Welcome'

/** Three emails: who I am, what I send, where to start. */
export const WELCOME_PLAN: DripCopyStepInput[] = [
  { stepIndex: 0, role: 'immediate_value', waitDays: 0 },
  { stepIndex: 1, role: 'value_reframe', waitDays: 3 },
  { stepIndex: 2, role: 'tactical_how', waitDays: 4 },
]

type Starter = { waitDays: number; subject: string; body: string }

/** Built-in starter copy, in my voice. Drafts for me to edit; the desk's checklist still runs on each. */
export const WELCOME_STARTER_STEPS: readonly Starter[] = [
  {
    waitDays: 0,
    subject: 'Thanks for signing up, {{first_name|friend}}',
    body: [
      'Hi {{first_name|there}},',
      '',
      'Thanks for signing up. I am Rob Gregory. I founded HSKRG and Business Rocket, and before that I ran customer support at GoDaddy and Media Temple.',
      '',
      'These days I do AI training project work myself, and I am documenting my own start in paid UGC work. I write down what I learn so you can skip the guessing: which platforms are real, how the screening works, and what the work is like once you are in.',
      '',
      'I will keep these emails short. If you want to look around first, my list of platforms is the best place to start: https://robertcgregory.com/platforms',
      '',
      'Rob',
    ].join('\n'),
  },
  {
    waitDays: 3,
    subject: 'What I share, and how often',
    body: [
      'Hi {{first_name|there}},',
      '',
      'Here is what I send, so you know what to expect from me.',
      '',
      'When I publish a new guide, I email it. When I find a platform worth your time, or one I would avoid, I say so and I say why. When I learn something the hard way on a project, I write it up in plain words.',
      '',
      'I do not send every day. I only write when I have something useful, and every email has a link to unsubscribe.',
      '',
      'My guides are here: https://robertcgregory.com/blog',
      '',
      'Rob',
    ].join('\n'),
  },
  {
    waitDays: 4,
    subject: 'Where I would start this week',
    body: [
      'Hi {{first_name|there}},',
      '',
      'If you are looking for project work right now, this is the order I would go in.',
      '',
      'First, pick one kind of work, AI training or UGC, and read my page on it so you know how the pay and the screening work. Second, apply to two or three platforms, not twenty, and finish each screening with care. Third, keep a simple note of what you applied to and when, because replies can take a while.',
      '',
      'I keep a board of open projects here: https://robertcgregory.com/find-projects',
      '',
      'If you have a question, reply to this email. It comes to me.',
      '',
      'Rob',
    ].join('\n'),
  },
]

const starterSteps = (): DripStep[] => WELCOME_STARTER_STEPS.map((s, i) => ({ stepIndex: i, waitDays: s.waitDays, subject: s.subject, body: s.body, isActive: true }))

/** Does my welcome sequence exist on the desk (not removed)? */
export async function updatesSequenceState(q: Query): Promise<{ exists: boolean; active: boolean }> {
  const row = (await q(`select status, deleted_at from ${T.campaigns} where id = $1 and workspace_id = $2`, [UPDATES_SEQUENCE_ID, RCG_WORKSPACE])).rows[0]
  return { exists: Boolean(row) && !row!.deleted_at, active: Boolean(row) && !row!.deleted_at && str(row!.status) === 'active' }
}

/**
 * Make the welcome sequence as a DRAFT when there is none, with its emails, in one statement.
 * A sequence with this id that already exists (draft, active or removed) is left exactly as it is.
 * `created` says whether this call made it.
 */
export async function ensureUpdatesSequence(q: Query, steps: DripStep[] = starterSteps()): Promise<{ created: boolean }> {
  const rows = steps.map((s, i) => ({ step_index: i, wait_days: i === 0 ? 0 : s.waitDays, subject: s.subject, body: s.body }))
  const r = await q(
    `with c as (
       insert into ${T.campaigns} (id, workspace_id, name, status, download_path)
       values ($1, $2, $3, 'draft', '')
       on conflict (id) do nothing
       returning id
     ), s as (
       insert into ${T.steps} (campaign_id, step_index, wait_days, subject, body)
       select c.id, x.step_index, x.wait_days, x.subject, x.body
         from c, jsonb_to_recordset($4::jsonb) as x(step_index int, wait_days int, subject text, body text)
       on conflict (campaign_id, step_index) do nothing
       returning step_index
     )
     select (select count(*) from c)::int as made`,
    [UPDATES_SEQUENCE_ID, RCG_WORKSPACE, UPDATES_SEQUENCE_NAME, JSON.stringify(rows)],
  )
  return { created: Number(r.rows[0]?.made) > 0 }
}

export type StartWelcomeResult = { ok: true; id: string; created: boolean; writtenBy: 'writer' | 'starter'; note: string }

/**
 * "Start my welcome sequence" (my press). Writes three draft emails with the shared writer when the
 * key is set and it answers; otherwise uses the built-in copy. Never active, never sent.
 */
export async function startWelcomeSequence(q: Query, env: Env, deps: { fetch?: typeof fetch } = {}): Promise<StartWelcomeResult> {
  const state = await updatesSequenceState(q)
  if (state.exists) return { ok: true, id: UPDATES_SEQUENCE_ID, created: false, writtenBy: 'starter', note: 'My welcome sequence is already here. I left it as it is.' }
  let steps = starterSteps()
  let writtenBy: 'writer' | 'starter' = 'starter'
  if (String(env.OPENAI_API_KEY || '').trim()) {
    const filled = await fillRcgDrip(q, env, { seedSteps: WELCOME_STARTER_STEPS.map((s) => ({ ...s })), plan: WELCOME_PLAN, ...(deps.fetch ? { fetch: deps.fetch } : {}) }).catch(() => null)
    const written = filled?.ok ? normalizeSteps(filled.steps.slice(0, WELCOME_PLAN.length).map((s, i) => ({ ...s, waitDays: i === 0 ? 0 : Math.min(Math.max(Math.round(Number(s.waitDays)) || WELCOME_PLAN[i]!.waitDays, 0), 90) }))) : null
    if (written && written.length === WELCOME_PLAN.length) {
      steps = written
      writtenBy = 'writer'
    }
  }
  const made = await ensureUpdatesSequence(q, steps)
  const how = !made.created ? 'My welcome sequence is already here. I left it as it is.' : writtenBy === 'writer' ? 'I drafted three welcome emails with the writer.' : 'I added three starter emails.'
  return { ok: true, id: UPDATES_SEQUENCE_ID, created: made.created, writtenBy: made.created ? writtenBy : 'starter', note: `${how} It is a draft: nothing sends until I press Save as active.` }
}

/** The desk's startWelcome action. */
export const startWelcomeAction: NewsletterExtraAction = async ({ q, env }) => {
  const out = await startWelcomeSequence(q, env)
  return NextResponse.json(out, { headers: { 'Cache-Control': 'private, no-store' } })
}
