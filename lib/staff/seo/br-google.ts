/**
 * Search Console and Analytics through Business Rocket (PLAT-871), the desk's second Google
 * source next to my own Google sign-in. It is offered when BR_RCG_SEO_KEY is set, and used only
 * after I choose it on the desk. In this source every Google read goes to Business Rocket's
 * read-only endpoint (POST {BR}/api/internal/seo/google-proxy), which answers with the Google
 * connection Business Rocket already has. I never hold a Google token here.
 *
 *   - each call carries a one-minute token signed with a key derived from BR_RCG_SEO_KEY (the key
 *     itself is never sent); the same value is set on the Business Rocket project;
 *   - Business Rocket only serves robertcgregory.com and only reads (no sitemap submit);
 *   - brSeoFetch stands in for fetch: it turns the Google calls @hskrg/seo makes into the named
 *     operations of that endpoint and refuses any other Google call. Calls to my own site pass through.
 */
import { createHmac } from 'node:crypto'
import { isSeoVendorStopError, type SeoRunGuard } from './production'

type Env = Record<string, string | undefined>
/** guard (PLAT-1068): the run's first-error stop; Google's status forwarded by Business Rocket is reported to it. */
export type BrSeoDeps = { env: Env; fetchImpl?: typeof fetch; now?: () => Date; guard?: SeoRunGuard }

export const SEO_BR_KEY_ENV = 'BR_RCG_SEO_KEY'
export const SEO_BR_URL_ENV = 'BR_SEO_PROXY_URL'
export const SEO_BR_PATH = '/api/internal/seo/google-proxy'
/** Passed where the shared code wants a Google access token. Business Rocket uses its own; this is never sent. */
export const SEO_BR_NO_TOKEN = 'through-business-rocket'
const MIN_KEY = 16
const TTL_SEC = 60

/** True when this deploy can ask Business Rocket (the key is set and long enough). */
export function seoBrAvailable(env: Env): boolean {
  return seoBrMissing(env).length === 0
}

/** What this deploy still needs before it can ask Business Rocket. Names only, never a value. */
export function seoBrMissing(env: Env): string[] {
  const key = env[SEO_BR_KEY_ENV]?.trim() || ''
  if (key.length >= MIN_KEY) return []
  return [
    key
      ? `${SEO_BR_KEY_ENV} is too short (it needs ${MIN_KEY} or more characters).`
      : `${SEO_BR_KEY_ENV} is not set on this deploy. It is the key Business Rocket checks before it reads Search Console for me; the same value goes on the Business Rocket project.`,
  ]
}

export function brSeoOrigin(env: Env): string {
  return (env[SEO_BR_URL_ENV]?.trim() || 'https://businessrocket.ai').replace(/\/$/, '')
}

/** The token Business Rocket verifies (format bgp1). Kept byte-for-byte equal to its signer by a fixed vector in the tests. */
export function signBrSeoToken(key: string, nowSec = Math.floor(Date.now() / 1000)): string {
  if (key.trim().length < MIN_KEY) throw new Error('The Business Rocket SEO key is missing or too short.')
  const body = Buffer.from(JSON.stringify({ aud: 'br-seo-google-proxy', brand: 'rcg', iat: nowSec, exp: nowSec + TTL_SEC }), 'utf8').toString('base64url')
  const derived = createHmac('sha256', key.trim()).update('br-rcg-seo-google-proxy/v1').digest()
  return `bgp1.${body}.${createHmac('sha256', derived).update(`bgp1.${body}`).digest('base64url')}`
}

export type BrSeoStatus = {
  account: string | null
  gsc: { reachable: boolean; sites: string[]; visibleProperties: number }
  ga4: { properties: { propertyId: string; displayName: string; uris: string[] }[]; error: string | null }
  fix: string | null
}
type ProxyAnswer = { ok?: boolean; error?: string; missing?: string[]; fix?: string | null; google?: { status: number; body: unknown } } & Partial<BrSeoStatus>

/** One named read on Business Rocket. Throws a line I can act on; never includes the key or a token. */
export async function brSeoCall(op: string, params: Record<string, unknown>, deps: BrSeoDeps): Promise<ProxyAnswer> {
  const missing = seoBrMissing(deps.env)
  if (missing.length) throw new Error(`Search Console through Business Rocket is not set up. ${missing.join(' ')}`)
  const nowSec = Math.floor((deps.now?.() || new Date()).getTime() / 1000)
  let res: Response
  try {
    res = await (deps.fetchImpl || fetch)(`${brSeoOrigin(deps.env)}${SEO_BR_PATH}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${signBrSeoToken(deps.env[SEO_BR_KEY_ENV]!, nowSec)}`, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ op, ...params }),
      cache: 'no-store',
      // The signed header must never follow a redirect to another host.
      redirect: 'error',
      signal: AbortSignal.timeout(45_000),
    })
  } catch (err) {
    // PLAT-1068: a stop (Business Rocket answered 401/403/429, or the run already stopped) is not a network error.
    if (isSeoVendorStopError(err)) throw err
    throw new Error(err instanceof Error && err.name === 'TimeoutError' ? 'Business Rocket timed out. I can try again in a minute.' : 'Business Rocket did not answer. I can try again in a minute.')
  }
  const json = ((await res.json().catch(() => null)) || {}) as ProxyAnswer
  if (res.status === 401) throw new Error(`Business Rocket refused this deploy's key. ${SEO_BR_KEY_ENV} must be the same value here and on the Business Rocket project.`)
  if (res.status === 404) throw new Error('Business Rocket does not have the SEO Google endpoint yet. It arrives with the Business Rocket deploy for PLAT-871.')
  if (!res.ok || json.ok !== true) throw new Error(json.error ? `Business Rocket answered: ${String(json.error).slice(0, 400)}` : `Business Rocket answered ${res.status}.`)
  return json
}

/** Can Business Rocket's Google account see robertcgregory.com, and which Analytics property is mine? */
export async function brSeoStatus(deps: BrSeoDeps): Promise<BrSeoStatus> {
  const j = await brSeoCall('status', {}, deps)
  return {
    account: typeof j.account === 'string' ? j.account : null,
    gsc: { reachable: Boolean(j.gsc?.reachable), sites: Array.isArray(j.gsc?.sites) ? j.gsc!.sites.map(String) : [], visibleProperties: Number(j.gsc?.visibleProperties) || 0 },
    ga4: { properties: Array.isArray(j.ga4?.properties) ? j.ga4!.properties : [], error: typeof j.ga4?.error === 'string' ? j.ga4.error : null },
    fix: typeof j.fix === 'string' ? j.fix : null,
  }
}

const GSC_SITE = /^https:\/\/www\.googleapis\.com\/webmasters\/v3\/sites\/([^/]+)\/(searchAnalytics\/query|sitemaps)$/
const GA4_BATCH = /^https:\/\/analyticsdata\.googleapis\.com\/v1beta\/properties\/(\d+):batchRunReports$/
const INSPECT = 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect'
const isGoogle = (url: string) => /^https:\/\/([a-z0-9-]+\.)*(googleapis|google)\.com\//i.test(url)

/** The operation for one Google call, or null when it is not one Business Rocket serves. */
export function brSeoOperation(url: string, method: string, body: unknown): { op: string; params: Record<string, unknown> } | null {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  const site = GSC_SITE.exec(url)
  if (site) {
    const siteUrl = decodeURIComponent(site[1])
    if (site[2] === 'sitemaps') return method === 'GET' ? { op: 'gsc_sitemaps', params: { siteUrl } } : null
    return method === 'POST' ? { op: 'gsc_search_analytics', params: { siteUrl, body: b } } : null
  }
  if (url === INSPECT) return method === 'POST' ? { op: 'gsc_inspect', params: { siteUrl: b.siteUrl, inspectionUrl: b.inspectionUrl } } : null
  const ga4 = GA4_BATCH.exec(url)
  if (ga4) return method === 'POST' ? { op: 'ga4_batch_run_reports', params: { propertyId: ga4[1], body: b } } : null
  return null
}

/**
 * fetch for the shared SEO code in Business Rocket mode. A Google read becomes the named
 * operation; Google's own status and JSON come back unchanged. Any other Google call is refused
 * here (nothing is sent). Everything else (my own site) goes to the real fetch.
 */
export function brSeoFetch(deps: BrSeoDeps): typeof fetch {
  const real = deps.fetchImpl || fetch
  return (async (input: string | URL | Request, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
    if (!isGoogle(url)) return real(input, init)
    const method = (init?.method || 'GET').toUpperCase()
    let body: unknown = null
    try {
      body = init?.body ? JSON.parse(String(init.body)) : null
    } catch {
      body = null
    }
    const hit = brSeoOperation(url, method, body)
    const answer = (status: number, json: unknown) => new Response(JSON.stringify(json), { status, headers: { 'content-type': 'application/json' } })
    if (!hit) return answer(403, { error: { message: 'That Google call is not available through Business Rocket. This desk only reads.' } })
    // PLAT-1068: after the run's first stop nothing else goes to Business Rocket either.
    deps.guard?.assertRunning()
    let g: { status: number; body: unknown }
    let fix: string | null | undefined
    try {
      const j = await brSeoCall(hit.op, hit.params, deps)
      g = j.google || { status: 502, body: {} }
      fix = j.fix
    } catch (err) {
      if (isSeoVendorStopError(err)) throw err
      return answer(502, { error: { message: err instanceof Error ? err.message : 'Business Rocket did not answer.' } })
    }
    // PLAT-1068: Google's own 401/403/429, forwarded by Business Rocket, stops the run like a direct one.
    deps.guard?.observe({ vendor: 'google', status: g.status, url, viaBusinessRocket: true })
    // When Business Rocket's account is not on my property, say the one step instead of Google's line.
    if (g.status >= 400 && fix) return answer(g.status, { error: { message: fix } })
    return answer(g.status, g.body)
  }) as typeof fetch
}
