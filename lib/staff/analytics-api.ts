/**
 * RCG Staff Analytics (PLAT-871 line 5; platform side is PLAT-577 H2). Owners only.
 *
 * The numbers already exist: the platform's daily fleet job stores RCG's brand-level facts (posts
 * published, referral emails sent, replies) as brand 'rcg'. This is the read path the other
 * brands use (Business Rocket: lib/analytics/scope.ts): the signed-in owner's request is forwarded
 * to HSKRG GET /api/analytics/{query|export} with a short-lived brand token signed with
 * HSKRG_RCG_KEY. HSKRG stays the one source of truth; RCG never reads the rollups itself.
 *
 *   GET /api/staff/analytics/query    ?metric&from&to&grain&groupBy&compare
 *   GET /api/staff/analytics/export   same params, CSV
 *
 * RCG is brand-level only (no clients): brandId must be rcg and clientId is refused here, and
 * again by HSKRG. Safe before the key exists: 503 with ready:false and what is missing.
 * GET only; no request body is read; nothing is written anywhere.
 */
import { createHmac } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import { staffApiGate } from './access'

type Env = Record<string, string | undefined>

export const RCG_ANALYTICS_BRAND = 'rcg'
export const RCG_ANALYTICS_KEY_ENV = 'HSKRG_RCG_KEY'
const NO_STORE = { 'Cache-Control': 'private, no-store' }
const MIN_KEY = 16
const TTL_SEC = 60

/** What this deploy still needs before Analytics can read. Names only, never a value. */
export function analyticsMissing(env: Env = process.env): string[] {
  const key = env[RCG_ANALYTICS_KEY_ENV]?.trim() || ''
  if (key.length >= MIN_KEY) return []
  return [
    key
      ? `${RCG_ANALYTICS_KEY_ENV} is too short (it needs 16 or more characters).`
      : `${RCG_ANALYTICS_KEY_ENV} is not set on this deploy. It is the key HSKRG checks before it shows RCG's numbers; the same value goes on the hskrg.com project.`,
  ]
}

export function hskrgAnalyticsOrigin(env: Env = process.env): string {
  return (env.HSKRG_PLATFORM_URL?.trim() || 'https://platform.hskrg.com').replace(/\/$/, '')
}

const b64url = (buf: Buffer) => buf.toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_')

/**
 * The brand token HSKRG verifies (@hskrg/analytics signBrandToken, format hat1): brand-level,
 * brand rcg, good for a minute. Signed with a key derived from HSKRG_RCG_KEY, so the key itself is
 * never sent. Kept byte-for-byte equal to the platform signer by a fixed vector in the tests.
 */
export function signRcgAnalyticsToken(key: string, sub: string, nowSec = Math.floor(Date.now() / 1000)): string {
  if (key.trim().length < MIN_KEY) throw new Error('The analytics key is missing or too short.')
  const claims = { aud: 'hskrg-analytics', brand: RCG_ANALYTICS_BRAND, level: 'brand', sub: sub.trim().toLowerCase().slice(0, 200) || 'unknown', iat: nowSec, exp: nowSec + TTL_SEC }
  const body = b64url(Buffer.from(JSON.stringify(claims), 'utf8'))
  const derived = createHmac('sha256', key.trim()).update('hskrg-analytics-brand-token/v1').digest()
  return `hat1.${body}.${b64url(createHmac('sha256', derived).update(`hat1.${body}`).digest())}`
}

/** Search params forwarded to HSKRG. Everything else is dropped. */
export const FORWARDED_PARAMS = ['metric', 'from', 'to', 'grain', 'groupBy', 'brandId', 'compare'] as const

/** The query string HSKRG receives, or a 403 when a filter asks outside RCG. */
export function forwardedQuery(sp: URLSearchParams): { ok: true; query: string } | { ok: false; status: 403; error: string } {
  const brand = sp.get('brandId')?.trim().toLowerCase()
  if (brand && brand !== RCG_ANALYTICS_BRAND) return { ok: false, status: 403, error: 'RCG Staff sees RCG only.' }
  if (sp.get('clientId')?.trim()) return { ok: false, status: 403, error: 'That filter does not apply here. My numbers are for RCG as a whole.' }
  if (sp.get('groupBy') === 'client') return { ok: false, status: 403, error: 'That filter does not apply here. My numbers are for RCG as a whole.' }
  const out = new URLSearchParams()
  for (const k of FORWARDED_PARAMS) {
    const v = sp.get(k)
    if (v !== null && v !== '') out.set(k, v)
  }
  return { ok: true, query: out.toString() }
}

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

/** GET {HSKRG}/api/analytics/{query|export} as RCG, for a signed-in owner. */
export async function rcgAnalyticsProxy(req: NextRequest, kind: 'query' | 'export', env: Env = process.env, fetchImpl: typeof fetch = fetch, nowSec?: number): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const fwd = forwardedQuery(req.nextUrl.searchParams)
  if (!fwd.ok) return json({ ok: false, error: fwd.error }, fwd.status)
  const missing = analyticsMissing(env)
  if (missing.length) return json({ ok: false, ready: false, missing, error: `Analytics is not set up yet. ${missing.join(' ')}` }, 503)
  const token = signRcgAnalyticsToken(env[RCG_ANALYTICS_KEY_ENV]!, g.email, nowSec)
  let res: Response
  try {
    res = await fetchImpl(`${hskrgAnalyticsOrigin(env)}/api/analytics/${kind}?${fwd.query}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}`, Accept: kind === 'export' ? 'text/csv' : 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(20_000),
    })
  } catch (err) {
    const timedOut = err instanceof Error && err.name === 'TimeoutError'
    return json({ ok: false, error: timedOut ? 'HSKRG analytics timed out.' : 'HSKRG analytics is unavailable.' }, timedOut ? 504 : 502)
  }
  const type = res.headers.get('content-type') || ''
  if (kind === 'export' && res.ok && type.startsWith('text/csv')) {
    return new NextResponse(await res.text(), {
      status: 200,
      headers: { ...NO_STORE, 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': res.headers.get('content-disposition') || 'attachment; filename="rcg-analytics.csv"', 'X-Content-Type-Options': 'nosniff' },
    })
  }
  let body: unknown
  try {
    body = await res.json()
  } catch {
    body = { ok: false, error: 'HSKRG analytics answered with an unreadable response.' }
  }
  // A 401 from HSKRG means the token was refused: the key here and the key there differ.
  if (res.status === 401) return json({ ok: false, ready: false, missing: [`HSKRG refused this deploy's analytics key. ${RCG_ANALYTICS_KEY_ENV} must be the same value here and on the hskrg.com project.`], error: `HSKRG refused this deploy's analytics key.` }, 503)
  return json(body, res.status)
}
