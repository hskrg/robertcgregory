/**
 * RCG Social extras API (PLAT-871 line 10). Owners only (401/403 first).
 *
 * GET    /api/staff/social/competitors          { ready, missing, competitors }
 * POST   /api/staff/social/competitors          { platform, handle, notes } adds or updates one
 * DELETE /api/staff/social/competitors?id=...   takes one off the list (an UPDATE: rcg_staff has no DELETE)
 * GET    /api/staff/social/inbox                the shared Inbox shape; empty, with why
 *
 * Works before the table exists: GET answers 200 with ready:false and what is missing; POST and
 * DELETE answer 503 "not set up" with the same list.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { staffApiGate } from '../access'
import type { Query } from '../data/query'
import { competitorsReadiness, listCompetitors, parseCompetitor, removeCompetitor, saveCompetitor, type CompetitorsReadiness } from './competitors'
import { rcgInbox } from './inbox'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'private, no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

export const COMPETITORS_NOT_SET_UP = 'The watchlist is not set up yet.'
const notSetUp = (r: CompetitorsReadiness) => json({ error: `${COMPETITORS_NOT_SET_UP} ${r.missing.join(' ')}`, ready: false, missing: r.missing }, 503)
/** Database errors never show their text (it can name tables and hosts). */
const refused = (err: unknown) => {
  const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : ''
  return json({ error: `The RCG database refused that${/^[0-9A-Z]{5}$/.test(code) ? ` (${code})` : ''}.` }, 503)
}

export async function competitorsGet(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const r = await competitorsReadiness(q)
  if (!r.ready || !q) return json({ ready: false, missing: r.missing, competitors: [] })
  try {
    return json({ ready: true, missing: [], competitors: await listCompetitors(q) })
  } catch (e) {
    return refused(e)
  }
}

export async function competitorsPost(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const input = parseCompetitor((await req.json().catch(() => ({}))) as Record<string, unknown>)
  if ('error' in input) return json({ error: input.error }, 400)
  const r = await competitorsReadiness(q)
  if (!r.ready || !q) return notSetUp(r)
  try {
    return json({ ok: true, competitor: await saveCompetitor(q, input, g.email) })
  } catch (e) {
    return refused(e)
  }
}

export async function competitorsDelete(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const id = req.nextUrl.searchParams.get('id')?.trim()
  if (!id) return json({ error: 'id is required' }, 400)
  const r = await competitorsReadiness(q)
  if (!r.ready || !q) return notSetUp(r)
  try {
    return json({ ok: true, removed: await removeCompetitor(q, id, g.email) })
  } catch (e) {
    return refused(e)
  }
}

/** The Inbox: no reads at all today, so no database is needed to answer. */
export function inboxGet(req: NextRequest, env: Env): NextResponse {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  return json(rcgInbox())
}
