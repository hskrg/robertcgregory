/**
 * RCG Marketing scorecard API (PLAT-871 line 9), the Business Rocket route
 * (web/app/api/staff/marketing/scorecard/route.ts) for the one RCG org. Owners only (401/403 first).
 *
 * GET   /api/staff/marketing/scorecard   { scorecard, goals, goalsReady, missing }
 * PATCH /api/staff/marketing/scorecard   { orgId: 'rcg', goals } saves the targets I changed
 *
 * Read-only apart from the goals. Works before the goals table exists: the scorecard shows with the
 * default goals, and PATCH answers 503 "not set up" with what is missing.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { buildFleetScorecard } from '@hskrg/marketing-ops-staff'
import { staffApiGate } from './access'
import type { Query } from './data/query'
import { RCG_SCORECARD_ORG, cleanGoals, goalsReadiness, rcgScorecardActuals, resolvedGoals, saveGoalOverrides } from './marketing/scorecard'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'private, no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })
export const GOALS_NOT_SET_UP = 'Saving goals is not set up yet.'

export async function scorecardGet(req: NextRequest, env: Env, q: Query | null, now: Date = new Date()): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const ready = await goalsReadiness(q)
  const goals = await resolvedGoals(q, ready.ready)
  const scorecard = buildFleetScorecard({ orgs: [{ orgId: RCG_SCORECARD_ORG, goals, actuals: await rcgScorecardActuals(q, now) }] })
  return json({ scorecard, goals: { [RCG_SCORECARD_ORG]: goals }, goalsReady: ready.ready, missing: ready.missing })
}

export async function scorecardPatch(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => null)) as { orgId?: unknown; goals?: unknown } | null
  if (body?.orgId !== RCG_SCORECARD_ORG) return json({ error: 'This scorecard is for RCG only. I edit the other brands on their own Staff.' }, 400)
  const goals = cleanGoals(body.goals)
  if (!goals) return json({ error: 'Each goal needs a KPI and period from the scorecard and a target of 0 or more.' }, 400)
  const ready = await goalsReadiness(q)
  if (!ready.ready || !q) return json({ error: `${GOALS_NOT_SET_UP} ${ready.missing.join(' ')}`, ready: false, missing: ready.missing }, 503)
  try {
    await saveGoalOverrides(q, goals, g.email)
  } catch (e) {
    const code = e && typeof e === 'object' && 'code' in e ? String((e as { code: unknown }).code) : ''
    return json({ error: `The RCG database refused that${/^[0-9A-Z]{5}$/.test(code) ? ` (${code})` : ''}.` }, 503)
  }
  return json({ ok: true })
}
