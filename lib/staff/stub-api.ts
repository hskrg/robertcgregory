/**
 * Desk APIs (PLAT-577 R1/R2): owners only (401/403 first).
 * - No database (RCG_DATABASE_URL unset): 503 "Connecting soon" for a known desk.
 * - Database: GET on Social, Brand kit, Pool and Referral email returns RCG rows (workspace
 *   rob-referrals); writes answer 503 read-only until that desk's step. Other desks stay 503.
 * Unknown paths are 404. Never returns made-up rows.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { staffApiGate } from './access'
import { connectingSoonMessage, DESK_STEPS, readOnlyMessage } from './connecting'
import { listBrandKits } from './data/brand-kits'
import { listPool } from './data/pool'
import { listReferralEmail } from './data/referral-email'
import { loadSocial } from './data/social'
import type { Query } from './data/query'

type Env = Record<string, string | undefined>

const NO_STORE = { 'Cache-Control': 'no-store' }

const READS: Readonly<Record<string, (q: Query) => Promise<unknown>>> = {
  social: loadSocial,
  brand: async (q) => ({ kits: await listBrandKits(q) }),
  pool: listPool,
  'referral-email': async (q) => ({ queue: await listReferralEmail(q) }),
}

export async function stubDeskApi(
  req: NextRequest,
  segments: readonly string[],
  env: Env = process.env,
  query: Query | null = null,
): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const id = segments[0] || ''
  const desk = DESK_STEPS[id]
  if (!desk) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  const read = READS[id]
  if (!query || !desk.reads || !read) {
    return NextResponse.json({ error: connectingSoonMessage(desk.label), connected: false }, { status: 503, headers: { ...NO_STORE, 'Retry-After': '86400' } })
  }
  if (req.method !== 'GET' || segments.length > 1) {
    return NextResponse.json({ error: readOnlyMessage(desk.label, desk.step), connected: true, readOnly: true }, { status: 503, headers: NO_STORE })
  }
  try {
    return NextResponse.json({ connected: true, readOnly: true, ...((await read(query)) as object) }, { headers: NO_STORE })
  } catch (err) {
    const code = (err as { code?: string }).code || ''
    return NextResponse.json({ error: `Could not read RCG data${code ? ` (${code})` : ''}.`, connected: true }, { status: 502, headers: NO_STORE })
  }
}
