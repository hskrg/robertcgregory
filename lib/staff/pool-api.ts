/**
 * RCG Pool desk API (PLAT-577 R3): GET /api/staff/pool, POST /api/staff/pool (add contacts),
 * POST /api/staff/pool/verify, and (PLAT-538) POST /api/staff/pool/assign, POST and PATCH
 * /api/staff/pool/job-links. Owners only (401/403 first). No database: 503 "Connecting soon".
 */
import { NextResponse, type NextRequest } from 'next/server'
import type { PoolFilters } from '@hskrg/rcg'
import { staffApiGate } from './access'
import { connectingSoonMessage } from './connecting'
import { addContacts, addJobLink, assignProgram, contactsFromBody, poolView, setJobLink, verifyContacts } from './data/pool-actions'
import type { Query } from './data/query'

type Env = Record<string, string | undefined>
type HasMx = (email: string) => Promise<boolean>
const NO_STORE = { 'Cache-Control': 'no-store' }

function guard(req: NextRequest, env: Env, q: Query | null): { email: string; q: Query } | { response: NextResponse } {
  const g = staffApiGate(req, env)
  if ('response' in g) return g
  if (!q) return { response: NextResponse.json({ error: connectingSoonMessage('Pool'), connected: false }, { status: 503, headers: NO_STORE }) }
  return { email: g.email, q }
}

const failed = (err: unknown) =>
  NextResponse.json({ error: `Could not update the pool${(err as { code?: string }).code ? ` (${(err as { code?: string }).code})` : ''}.` }, { status: 500, headers: NO_STORE })

export async function poolGet(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const s = req.nextUrl.searchParams
  const filters: PoolFilters = {
    poolType: (s.get('poolType') as PoolFilters['poolType']) || '',
    program: s.get('program') || '',
    skillCluster: s.get('skillCluster') || '',
    payoutTier: s.get('payoutTier') || '',
    status: s.get('status') || '',
    verification: s.get('verification') || '',
    source: s.get('source') || '',
    country: s.get('country') || '',
  }
  try {
    return NextResponse.json(await poolView(g.q, filters, s.get('export') === '1'), { headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

export async function poolAdd(req: NextRequest, env: Env, q: Query | null, hasMx: HasMx) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const parsed = contactsFromBody((await req.json().catch(() => ({}))) as { csv?: unknown; rows?: unknown })
  if (!parsed) return NextResponse.json({ error: 'Send csv text or rows.' }, { status: 400 })
  try {
    return NextResponse.json(await addContacts(g.q, g.email, parsed.entries, parsed.errors, hasMx), { headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

export async function poolVerify(req: NextRequest, env: Env, q: Query | null, hasMx: HasMx) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as { ids?: unknown; persist?: unknown }
  try {
    return NextResponse.json(await verifyContacts(g.q, g.email, body.ids, body.persist === true, hasMx), { headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

/** PLAT-538: POST /api/staff/pool/assign { ids, poolType, program }. Never sends mail. */
export async function poolAssign(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as { ids?: unknown; poolType?: unknown; program?: unknown }
  try {
    const out = await assignProgram(g.q, g.email, body)
    return NextResponse.json(out, { status: out.ok ? 200 : 400, headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

/** PLAT-538: POST /api/staff/pool/job-links { program, jobTitle, url, note } saves a per-job link as pasted. */
export async function poolJobLinkSave(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as { program?: unknown; jobTitle?: unknown; url?: unknown; note?: unknown }
  try {
    const out = await addJobLink(g.q, g.email, body)
    return NextResponse.json(out, { status: out.ok ? 200 : 400, headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

/** PLAT-538: PATCH /api/staff/pool/job-links { id, active } retires or restores a per-job link. */
export async function poolJobLinkActive(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as { id?: unknown; active?: unknown }
  try {
    const out = await setJobLink(g.q, g.email, body)
    return NextResponse.json(out, { status: out.ok ? 200 : 400, headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}
