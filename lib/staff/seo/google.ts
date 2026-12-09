/**
 * Search Console for the RCG SEO desk (PLAT-862).
 *
 * PLAT-871: two sources, and I choose which one is active on the desk:
 *   - my own Google sign-in (below), or
 *   - through Business Rocket's Google connection (br-google.ts), offered when BR_RCG_SEO_KEY is set.
 * Choosing Business Rocket never touches the sealed token of my own sign-in.
 *
 * My own sign-in: its own Google consent, separate from Staff
 * sign-in (lib/staff/google.ts asks for openid and email only):
 *   - scopes: Search Console read-only and Analytics read-only, plus openid and email for "Connected as".
 *     Read-only means this desk can never submit, change or remove anything in Search Console.
 *   - client: RCG_SEO_GOOGLE_CLIENT_ID / _SECRET, else the Staff sign-in client. The callback URL
 *     https://robertcgregory.com/api/staff/seo/google/callback must be on that client.
 *   - the refresh token is sealed (crypto.ts) before it is stored and never sent to the browser.
 * The state value is signed with the session secret, names the owner who started, and lasts 10 minutes.
 */
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { safeReturnTo } from '@hskrg/contracts'
import {
  checkSeoHealth, fetchGoogleEmail, fetchGscIndexSample, fetchGscQueries, fetchGscQueryPages, filterGscQueryRows, gscSnapshot,
  listGa4Properties, listGscSitemaps, listGscSites, liveInspectionUrls, pickGa4Property, pickGscProperty, type SeoFetch,
} from '@hskrg/seo'
import type { Query } from '../data/query'
import { sessionSecret } from '../session'
import { SEO_BR_NO_TOKEN, brSeoFetch, brSeoStatus } from './br-google'
import { openSeoToken, sealSeoToken, seoTokenKey } from './crypto'
import { SEO_DOMAIN, SEO_KEY_PATHS, SEO_ORIGIN, SEO_WORKSPACE } from './site'
import { getSeoRow, getSeoSealedToken, saveSeoConnection, saveSeoJson, saveSeoLink } from './store'
import { createSeoRunGuard, fileSeoStopCard, seoReconnectStep, seoStopCard, seoStopCardDeps, type SeoCardFiler, type SeoRunGuard, type SeoVendorStop } from './production'

type Env = Record<string, string | undefined>
/**
 * guard (PLAT-1068): the run's first-error stop. withSeoRunGuard puts it in, and its fetch in fetchImpl, so
 * every outside call of the run (Google, PageSpeed, Business Rocket) goes through it.
 */
export type SeoDeps = { env: Env; fetchImpl?: typeof fetch; now?: () => Date; guard?: SeoRunGuard; fileCard?: SeoCardFiler }

/** One run's deps: a fresh guard, and a fetch that goes through it. */
export function withSeoRunGuard(deps: SeoDeps): SeoDeps & { guard: SeoRunGuard } {
  const guard = createSeoRunGuard(deps.env)
  return { ...deps, guard, fetchImpl: guard.fetch(deps.fetchImpl || fetch) }
}

/** Thrown before any Google call while Google must be connected again (desk.googleReconnect is set). */
export class SeoNeedsReconnectError extends Error {
  readonly code = 'seo_needs_reconnect'
  constructor(step: string) {
    super(`Google is not called until it is connected again. ${step}`)
    this.name = 'SeoNeedsReconnectError'
  }
}

export function isSeoNeedsReconnectError(err: unknown): err is SeoNeedsReconnectError {
  return Boolean(err && typeof err === 'object' && (err as { code?: unknown }).code === 'seo_needs_reconnect')
}

/**
 * After a run: when it stopped on a vendor 401/403/429, file ONE card. A Google 401 or invalid_grant also
 * sets desk.googleReconnect; its NEEDS_HUMAN card is filed only when the flag is first set (one per
 * workspace), so later runs, which make no Google call, file nothing. Returns the stop, or null.
 */
export async function finishSeoRun(q: Query, deps: SeoDeps): Promise<SeoVendorStop | null> {
  const stop = deps.guard?.stop || null
  if (!stop) return null
  const file = deps.fileCard || seoStopCardDeps.file
  if (stop.needsReconnect) {
    const desk = (await getSeoRow(q)).desk
    if (desk.googleReconnect) return stop
    const at = (deps.now?.() || new Date()).toISOString()
    await saveSeoJson(q, 'desk', { ...desk, googleReconnect: { at, status: stop.status, viaBusinessRocket: stop.viaBusinessRocket, step: seoReconnectStep(stop.viaBusinessRocket) } })
  }
  await fileSeoStopCard(seoStopCard(stop, SEO_WORKSPACE), file)
  return stop
}

/** A successful connect or re-check clears the reconnect flag. */
async function clearSeoReconnect(q: Query): Promise<void> {
  const desk = (await getSeoRow(q)).desk
  if (desk.googleReconnect) await saveSeoJson(q, 'desk', { ...desk, googleReconnect: null })
}

export const SEO_GOOGLE_SCOPES: readonly string[] = [
  'https://www.googleapis.com/auth/webmasters.readonly',
  'https://www.googleapis.com/auth/analytics.readonly',
  'openid',
  'email',
]
export const SEO_CALLBACK_PATH = '/api/staff/seo/google/callback'
export const SEO_STATE_SECONDS = 600
export const SEO_DESK_PATH = '/staff/seo'
const SNAPSHOT_DAYS = 28
const TOKEN_URL = 'https://oauth2.googleapis.com/token'

export function seoGoogleApp(env: Env): { clientId: string; clientSecret: string } | null {
  const clientId = env.RCG_SEO_GOOGLE_CLIENT_ID?.trim() || env.GOOGLE_CLIENT_ID?.trim() || ''
  const clientSecret = env.RCG_SEO_GOOGLE_CLIENT_SECRET?.trim() || env.GOOGLE_CLIENT_SECRET?.trim() || ''
  return clientId && clientSecret ? { clientId, clientSecret } : null
}

/** What this deploy still needs before Connect can work. Empty = ready to connect. */
export function seoConnectMissing(env: Env): string[] {
  const out: string[] = []
  if (!seoGoogleApp(env)) out.push('A Google sign-in client (RCG_SEO_GOOGLE_CLIENT_ID and RCG_SEO_GOOGLE_CLIENT_SECRET, or the Staff sign-in client).')
  if (!seoTokenKey(env)) out.push('RCG_SEO_TOKEN_KEY (32 or more characters), which seals the Search Console token before it is stored.')
  if (!sessionSecret(env)) out.push('ACCOUNT_SESSION_SECRET, which signs the connect request.')
  return out
}

const sign = (body: string, secret: string) => createHmac('sha256', `seo-oauth:${secret}`).update(body).digest('base64url')

export function newSeoState(email: string, returnPath: string | null | undefined, env: Env, now = Date.now()): string {
  const secret = sessionSecret(env)
  if (!secret) throw new Error('ACCOUNT_SESSION_SECRET is not set.')
  const body = Buffer.from(JSON.stringify({ e: email.trim().toLowerCase(), x: now + SEO_STATE_SECONDS * 1000, r: safeReturnTo(returnPath, SEO_DESK_PATH), n: randomBytes(9).toString('base64url') })).toString('base64url')
  return `${body}.${sign(body, secret)}`
}

/** The state's owner and return page, or null when it is forged, expired, or for another owner. */
export function readSeoState(state: string | null | undefined, email: string, env: Env, now = Date.now()): { returnPath: string } | null {
  const secret = sessionSecret(env)
  const [body, sig] = String(state || '').split('.')
  if (!secret || !body || !sig) return null
  const a = Buffer.from(sig)
  const b = Buffer.from(sign(body, secret))
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as { e?: string; x?: number; r?: string }
    if (p.e !== email.trim().toLowerCase() || typeof p.x !== 'number' || p.x < now) return null
    const r = safeReturnTo(p.r, SEO_DESK_PATH)
    return { returnPath: r.startsWith('/staff') ? r : SEO_DESK_PATH }
  } catch {
    return null
  }
}

export function seoConnectUrl(input: { email: string; origin: string; returnPath?: string | null }, deps: SeoDeps): string {
  const app = seoGoogleApp(deps.env)
  if (!app) throw new Error('Google sign-in is not set up for the SEO desk on this deploy.')
  const u = new URL('https://accounts.google.com/o/oauth2/v2/auth')
  u.searchParams.set('client_id', app.clientId)
  u.searchParams.set('redirect_uri', `${input.origin}${SEO_CALLBACK_PATH}`)
  u.searchParams.set('response_type', 'code')
  u.searchParams.set('scope', SEO_GOOGLE_SCOPES.join(' '))
  u.searchParams.set('access_type', 'offline')
  u.searchParams.set('prompt', 'consent select_account')
  u.searchParams.set('state', newSeoState(input.email, input.returnPath, deps.env, (deps.now?.() || new Date()).getTime()))
  return u.toString()
}

async function tokenCall(params: Record<string, string>, deps: SeoDeps): Promise<{ accessToken: string; refreshToken: string | null }> {
  const res = await (deps.fetchImpl || fetch)(TOKEN_URL, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(params).toString() })
  const json = (await res.json().catch(() => ({}))) as { access_token?: string; refresh_token?: string; error?: string; error_description?: string }
  if (!res.ok || !json.access_token) {
    const err = new Error(json.error === 'invalid_grant' ? 'Google no longer accepts the saved Search Console sign-in. Connect again.' : `Google did not accept the request (${json.error || res.status}).`)
    ;(err as { needsReconnect?: boolean }).needsReconnect = json.error === 'invalid_grant'
    throw err
  }
  return { accessToken: json.access_token, refreshToken: json.refresh_token || null }
}

/** A short-lived access token from the sealed refresh token. */
export async function seoAccessToken(q: Query, deps: SeoDeps): Promise<string> {
  // PLAT-1068: a dead sign-in stops every later Google call for this workspace until Google is connected again.
  const row = await getSeoRow(q)
  if (row.desk.googleReconnect) throw new SeoNeedsReconnectError(row.desk.googleReconnect.step)
  // Through Business Rocket, it holds the Google token. This placeholder only fills the shared code's argument; brSeoFetch drops it.
  if (row.via === 'business-rocket') return SEO_BR_NO_TOKEN
  return seoDirectAccessToken(q, deps)
}

/** An access token from my own Google sign-in, whichever source is active. */
export async function seoDirectAccessToken(q: Query, deps: SeoDeps): Promise<string> {
  const app = seoGoogleApp(deps.env)
  if (!app) throw new Error('Google sign-in is not set up for the SEO desk on this deploy.')
  const refresh = openSeoToken(await getSeoSealedToken(q), deps.env)
  if (!refresh) throw new Error('Connect Google Search Console first.')
  return (await tokenCall({ client_id: app.clientId, client_secret: app.clientSecret, refresh_token: refresh, grant_type: 'refresh_token' }, deps)).accessToken
}

/** The fetch for one source: the placeholder token means "through Business Rocket". */
const seoFetch = (deps: SeoDeps, accessToken?: string) => (accessToken === SEO_BR_NO_TOKEN ? brSeoFetch(deps) : deps.fetchImpl || fetch) as unknown as SeoFetch

async function setSeoSource(q: Query, source: 'business-rocket' | null): Promise<void> {
  const desk = (await getSeoRow(q)).desk
  if (desk.googleSource === source) return
  await saveSeoJson(q, 'desk', { ...desk, googleSource: source })
}

/**
 * Re-read what my own Google sign-in can see, with the saved token (no new consent): the account,
 * its Search Console properties, my property and my Analytics property. Makes it the active source.
 */
export async function refreshSeoDirect(q: Query, input: { email: string }, deps: SeoDeps): Promise<{ siteUrl: string | null; sites: string[] }> {
  const accessToken = await seoDirectAccessToken(q, deps)
  const fetchOpt = { fetch: seoFetch(deps) }
  const sites = await listGscSites(accessToken, fetchOpt)
  const siteUrl = pickGscProperty(sites, SEO_DOMAIN)
  const ga4PropertyId = await listGa4Properties(accessToken, fetchOpt).then((p) => pickGa4Property(p, SEO_DOMAIN)).catch(() => null)
  const email = (await fetchGoogleEmail(accessToken, fetchOpt).catch(() => null)) || (await getSeoRow(q)).email
  await setSeoSource(q, null)
  await saveSeoLink(q, { email, siteUrl, sites, ga4PropertyId, connectedBy: input.email })
  await clearSeoReconnect(q)
  if (siteUrl) await pullSeoSnapshot(q, deps, accessToken).catch(() => {})
  return { siteUrl, sites }
}

/**
 * Connect through Business Rocket (PLAT-871): ask whether its Google account can see
 * robertcgregory.com, keep the property and my Analytics property, pull once. No token is stored,
 * and nothing is saved when it cannot see my property.
 */
export async function connectSeoThroughBr(q: Query, input: { email: string }, deps: SeoDeps): Promise<{ siteUrl: string | null; sites: string[]; ga4Error: string | null }> {
  const status = await brSeoStatus(deps)
  if (!status.gsc.reachable) throw new Error(status.fix || `Business Rocket's Google account cannot see ${SEO_DOMAIN} in Search Console yet.`)
  const sites = status.gsc.sites
  const siteUrl = pickGscProperty(sites, SEO_DOMAIN)
  const props = status.ga4.properties
  const ga4PropertyId = pickGa4Property(props.map((p) => ({ propertyId: p.propertyId, displayName: p.displayName, account: '', uris: p.uris })), SEO_DOMAIN) || props[0]?.propertyId || null
  const ga4Error = ga4PropertyId ? null : `Search Console is connected through Business Rocket. Traffic stays empty: ${status.ga4.error || `Business Rocket's Google account sees no Analytics property for ${SEO_DOMAIN}.`}`
  // The link only: the sealed token of my own sign-in (if any) stays where it is.
  await saveSeoLink(q, { email: status.account, siteUrl, sites, ga4PropertyId, connectedBy: input.email })
  await setSeoSource(q, 'business-rocket')
  await clearSeoReconnect(q)
  if (siteUrl) await pullSeoSnapshot(q, deps, SEO_BR_NO_TOKEN).catch(() => {})
  return { siteUrl, sites, ga4Error }
}

/** Finish the consent: keep the sealed token, pick the robertcgregory.com property, pull once. */
export async function completeSeoConnect(q: Query, input: { code: string; origin: string; email: string }, deps: SeoDeps): Promise<{ siteUrl: string | null; sites: string[]; ga4Error: string | null }> {
  const app = seoGoogleApp(deps.env)
  if (!app) throw new Error('Google sign-in is not set up for the SEO desk on this deploy.')
  const tokens = await tokenCall({ code: input.code, client_id: app.clientId, client_secret: app.clientSecret, redirect_uri: `${input.origin}${SEO_CALLBACK_PATH}`, grant_type: 'authorization_code' }, deps)
  if (!tokens.refreshToken) throw new Error('Google did not return a refresh token. Remove this app at myaccount.google.com/permissions, then connect again.')
  const fetchOpt = { fetch: seoFetch(deps) }
  const sites = await listGscSites(tokens.accessToken, fetchOpt)
  const siteUrl = pickGscProperty(sites, SEO_DOMAIN)
  let ga4PropertyId: string | null = null
  let ga4Error: string | null = null
  try {
    ga4PropertyId = pickGa4Property(await listGa4Properties(tokens.accessToken, fetchOpt), SEO_DOMAIN)
    if (!ga4PropertyId) ga4Error = 'Search Console is connected. I found no Analytics property for robertcgregory.com on that Google account, so Traffic stays empty.'
  } catch (err) {
    ga4Error = `Search Console is connected. Analytics did not connect: ${err instanceof Error ? err.message : String(err)}`
  }
  await saveSeoConnection(q, {
    email: await fetchGoogleEmail(tokens.accessToken, fetchOpt).catch(() => null),
    sealedToken: sealSeoToken(tokens.refreshToken, deps.env),
    siteUrl,
    sites,
    ga4PropertyId,
    connectedBy: input.email,
  })
  await setSeoSource(q, null)
  await clearSeoReconnect(q)
  if (siteUrl) await pullSeoSnapshot(q, deps, tokens.accessToken).catch(() => {})
  return { siteUrl, sites, ga4Error }
}

/** Pull the last 28 days from Search Console (read-only calls) and save the snapshot. */
export async function pullSeoSnapshot(q: Query, deps: SeoDeps, token?: string): Promise<void> {
  const row = await getSeoRow(q)
  if (!row.siteUrl) throw new Error('Pick a Search Console property first.')
  const accessToken = token || (await seoAccessToken(q, deps))
  const fetchOpt = { fetch: seoFetch(deps, accessToken) }
  const now = deps.now?.() || new Date()
  const exclusions = row.desk.queryExclusions
  const rows = filterGscQueryRows(await fetchGscQueries({ accessToken, siteUrl: row.siteUrl, days: SNAPSHOT_DAYS, now, ...fetchOpt }), exclusions)
  // The rest is extra detail: a failure there must not lose the query pull.
  const urls = await liveInspectionUrls({ origin: SEO_ORIGIN, paths: [...SEO_KEY_PATHS], max: 8, ...fetchOpt }).catch(() => [SEO_ORIGIN + '/'])
  const sample = await fetchGscIndexSample({ accessToken, siteUrl: row.siteUrl, urls, days: SNAPSHOT_DAYS, pageLimit: 100, ...fetchOpt }).catch(() => null)
  const sitemaps = await listGscSitemaps(accessToken, row.siteUrl, fetchOpt).catch(() => null)
  const queryPages = await fetchGscQueryPages({ accessToken, siteUrl: row.siteUrl, days: SNAPSHOT_DAYS, now, ...fetchOpt }).then((r) => filterGscQueryRows(r, exclusions)).catch(() => null)
  // PLAT-1068: a stop on any of the extra calls stops the pull too: nothing half-pulled is saved.
  deps.guard?.assertRunning()
  // Keep one older set of positions so Rankings can show movement.
  const old = row.snapshot
  const weekOld = old?.importedAt && now.getTime() - Date.parse(old.importedAt) >= 6 * 86400_000
  const previous = weekOld ? { importedAt: old!.importedAt, rows: (old!.rows || []).map((r: { query: string; position: number }) => ({ query: r.query, position: r.position })) } : old?.previous || null
  await saveSeoJson(q, 'snapshot', {
    ...gscSnapshot(row.siteUrl, rows, SNAPSHOT_DAYS, now),
    pages: (sample as { pages?: unknown[] } | null)?.pages || old?.pages || [],
    coverageBuckets: (sample as { coverageBuckets?: unknown[] } | null)?.coverageBuckets || old?.coverageBuckets || null,
    sitemaps: sitemaps || old?.sitemaps || null,
    ...(queryPages ? { queryPages } : old?.queryPages ? { queryPages: old.queryPages } : {}),
    previous,
  })
}

/** Search Console and Analytics health for robertcgregory.com. Null when Search Console is not connected. */
export async function runSeoHealth(q: Query, deps: SeoDeps): Promise<{ alerts: number } | null> {
  const row = await getSeoRow(q)
  if (!row.connected) return null
  const accessToken = await seoAccessToken(q, deps)
  const fetchOpt = { fetch: seoFetch(deps, accessToken) }
  const { state } = await checkSeoHealth({
    domain: SEO_DOMAIN,
    gsc: row.siteUrl ? { accessToken, siteUrl: row.siteUrl } : null,
    ga4: row.ga4PropertyId ? { accessToken, propertyId: row.ga4PropertyId } : null,
    urls: row.siteUrl ? await liveInspectionUrls({ origin: SEO_ORIGIN, paths: [...SEO_KEY_PATHS], ...fetchOpt }).catch(() => [SEO_ORIGIN + '/']) : [],
    previous: (row.health as Parameters<typeof checkSeoHealth>[0]['previous']) || null,
    now: deps.now?.(),
    ...fetchOpt,
  })
  deps.guard?.assertRunning()
  await saveSeoJson(q, 'health', state)
  return { alerts: state.alerts.length }
}
