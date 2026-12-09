/**
 * RCG Staff SEO desk API (PLAT-862 + PLAT-802), one workspace: robertcgregory.com.
 * Owners only (401/403 first).
 *
 * GET  /api/staff/seo                       the Overview state (SeoStaffState)
 * GET  /api/staff/seo?view=workspace|rankings|ga4|audit|geo|ai-visibility|source
 * POST /api/staff/seo                       { action, payload? } (connect, pull, crawl, tickets, settings...)
 * GET  /api/staff/seo/google/callback       the Search Console consent return
 *
 * Works before the table exists: every GET answers 200 with ready:false, the list of what is
 * missing and empty desk shapes; every POST that needs the table answers 503 with the same list.
 * ?view=geo needs no table (read-only GETs of the public site).
 * Nothing here writes to the site. The only hosts called are robertcgregory.com and Business Rocket
 * and Google.
 * PLAT-1067: while SEO_PRODUCTION_ENABLED is not exactly "true", the actions that pull from Google or
 * PageSpeed (SEO_PRODUCTION_ACTIONS) answer 423 with the banner before anything is read, written or sent.
 * Connect, settings, notes, the free crawl of my own site and the tickets stay available.
 * PLAT-1068: each POST is one run behind one guard: the first 401/403/429 stops it and files one card; a
 * Google 401 or invalid_grant sets the reconnect flag (answered 409 with the step until I connect again).
 * PLAT-871: Search Console and Analytics come from the source I choose on the desk, my
 * own Google sign-in or Business Rocket's Google connection (then the host called is Business Rocket).
 */
import { NextResponse, type NextRequest } from 'next/server'
import { staffApiGate, signInHref } from './access'
import type { Query } from './data/query'
import {
  SEO_WORKSPACE_ACTIONS, engineView, runSeoEngine, runTechnicalCrawl, sampleSeoPsi, seoState, seoWorkspaceAction, setSeoFixStatus, technicalView,
  viewAiVisibility, viewAudit, viewGa4, viewGeo, viewRankings, viewWorkspace,
} from './seo/desk'
import { brSeoStatus, seoBrMissing } from './seo/br-google'
import {
  SEO_DESK_PATH, completeSeoConnect, connectSeoThroughBr, finishSeoRun, isSeoNeedsReconnectError, pullSeoSnapshot, refreshSeoDirect, readSeoState, runSeoHealth,
  seoConnectMissing, seoConnectUrl, withSeoRunGuard, type SeoDeps,
} from './seo/google'
import { isSeoVendorStopError, seoPausedResponse, seoProductionOff } from './seo/production'
import { clearSeoConnection, emptySeoRow, getSeoRow, saveSeoJson, seoReadiness, setSeoProperty, type SeoRow } from './seo/store'
import { seoProductionStatus } from '@hskrg/seo'

/** PLAT-1067: the actions that pull from Google or PageSpeed. 423 with the banner while SEO production is off. */
export const SEO_PRODUCTION_ACTIONS: readonly string[] = ['pull', 'checkHealth', 'setProperty', 'samplePsi', 'pull_gsc', 'pull_ga4', 'check_health']

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

/** A readable line for the desk. Database errors never show their text (it can name tables and hosts). */
function message(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err && /^[0-9A-Z]{5}$/.test(String((err as { code: unknown }).code))) return `The RCG database refused that (${String((err as { code: unknown }).code)}).`
  return err instanceof Error && err.message ? err.message : 'The SEO action failed.'
}

const SEARCH_CONSOLE_STEP = (account: string | null) =>
  `In Search Console open robertcgregory.com, then Settings, Users and permissions, Add user, and add ${account || 'that account'} (Restricted is enough). If robertcgregory.com is not in Search Console at all yet, add it as a property while signed in as ${account || 'that account'}.`

export type SeoSourceState = 'off' | 'ready' | 'connected' | 'no-property' | 'error'
type SourceCard = { state: SeoSourceState; active: boolean; account: string | null; headline: string; sees: string | null; fix: string | null; missing: string[]; note: string | null }

/**
 * The two Google sources and which one is active (?view=source), for the desk's card.
 *   google          my own Google sign-in (the saved row; nothing is called)
 *   businessRocket  Business Rocket's connection, checked live when BR_RCG_SEO_KEY is set
 * A connected account that cannot see robertcgregory.com is its own state ("no-property"): the
 * card names the account, what it does see, and the one step. It never falls back to a bare Connect.
 */
export async function seoSourceView(row: SeoRow, deps: SeoDeps): Promise<{ active: SeoRow['via']; siteUrl: string | null; google: SourceCard & { hasToken: boolean; sites: string[] }; businessRocket: SourceCard & { visibleProperties: number | null } }> {
  const viaBr = row.via === 'business-rocket'
  const viaGoogle = row.via === 'google'
  const blank = { account: null, sees: null, fix: null, missing: [] as string[], note: null }

  // My own Google sign-in. When Business Rocket is active the row describes Business Rocket, so only the saved token is known.
  const directMissing = seoConnectMissing(deps.env)
  let google: SourceCard & { hasToken: boolean; sites: string[] }
  if (viaGoogle && !row.siteUrl) {
    const who = row.email || 'a Google account'
    google = {
      ...blank, state: 'no-property', active: true, hasToken: true, account: row.email, sites: row.sites,
      headline: `Connected as ${who}, but that account can't see robertcgregory.com in Search Console`,
      sees: row.sites.length ? `It sees ${row.sites.length === 1 ? 'one other property' : `${row.sites.length} other properties`}: ${row.sites.slice(0, 20).join(', ')}.` : 'It sees no Search Console properties at all.',
      fix: SEARCH_CONSOLE_STEP(row.email),
    }
  } else if (viaGoogle) {
    google = { ...blank, state: 'connected', active: true, hasToken: true, account: row.email, sites: row.sites, headline: `Connected as ${row.email || 'my Google account'}`, note: row.ga4PropertyId ? null : 'Traffic is empty: that account has no Analytics property for robertcgregory.com.' }
  } else if (row.hasDirectToken) {
    google = { ...blank, state: 'ready', active: false, hasToken: true, sites: [], headline: 'My own Google sign-in is saved, not in use' }
  } else if (directMissing.length) {
    google = { ...blank, state: 'off', active: false, hasToken: false, sites: [], headline: 'My own Google sign-in is not set up on this deploy', missing: directMissing }
  } else {
    google = { ...blank, state: 'ready', active: false, hasToken: false, sites: [], headline: 'I can sign in with the Google account that has robertcgregory.com in Search Console' }
  }

  // Business Rocket's connection, asked live.
  let businessRocket: SourceCard & { visibleProperties: number | null }
  const brMissing = seoBrMissing(deps.env)
  if (brMissing.length) {
    businessRocket = { ...blank, state: 'off', active: viaBr, visibleProperties: null, account: viaBr ? row.email : null, headline: 'Through Business Rocket is not set up on this deploy', missing: brMissing }
  } else {
    try {
      const status = await brSeoStatus(deps)
      const who = status.account || 'its Google account'
      const n = status.gsc.visibleProperties
      if (!status.gsc.reachable) {
        businessRocket = {
          ...blank, state: 'no-property', active: viaBr, visibleProperties: n, account: status.account,
          headline: `Connected as ${who}, but that account can't see robertcgregory.com in Search Console`,
          sees: n ? `It sees ${n === 1 ? 'one other property' : `${n} other properties`} (Business Rocket's own and its clients').` : 'It sees no Search Console properties at all.',
          fix: SEARCH_CONSOLE_STEP(status.account),
        }
      } else {
        businessRocket = {
          ...blank, state: viaBr ? 'connected' : 'ready', active: viaBr, visibleProperties: n, account: status.account,
          headline: viaBr ? `Connected through Business Rocket (${who})` : `Business Rocket (${who}) can read robertcgregory.com`,
          note: status.ga4.properties.length ? null : `Traffic is empty: ${status.ga4.error || 'that account sees no Analytics property for robertcgregory.com.'}`,
        }
      }
    } catch (err) {
      businessRocket = { ...blank, state: 'error', active: viaBr, visibleProperties: null, account: viaBr ? row.email : null, headline: 'Business Rocket did not answer the check', missing: [message(err)] }
    }
  }
  return { active: row.via, siteUrl: row.siteUrl, google, businessRocket }
}

export async function seoGet(req: NextRequest, env: Env, q: Query | null, extra: Partial<SeoDeps> = {}): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const deps: SeoDeps = { env, ...extra }
  const view = req.nextUrl.searchParams.get('view') || ''
  if (view === 'ai-visibility') return json(viewAiVisibility())
  try {
    const state = await seoReadiness(q)
    const row = state.ready && q ? await getSeoRow(q) : emptySeoRow()
    const ready = { ready: state.ready, missing: state.missing }
    if (view === 'geo') return json({ ...ready, ...(await viewGeo(row, deps)) })
    if (view === 'workspace') return json({ ...ready, ...viewWorkspace(row) })
    if (view === 'rankings') return json({ ...ready, ...viewRankings(row, req.nextUrl.searchParams.get('geo') || 'all') })
    if (view === 'ga4') return json({ ...ready, ...viewGa4(row) })
    if (view === 'source') return json({ ...ready, ...(await seoSourceView(row, deps)) })
    if (view === 'audit') return json({ ...ready, ...viewAudit(row) })
    if (view) return json({ error: 'Unknown view.' }, 400)
    return json({ ...ready, connectMissing: seoConnectMissing(env), ...seoState(row, env), production: seoProductionStatus(env), googleReconnect: row.desk.googleReconnect })
  } catch (err) {
    return json({ error: message(err) }, 502)
  }
}

export async function seoPost(req: NextRequest, env: Env, q: Query | null, extra: Partial<SeoDeps> = {}): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const body = ((await req.json().catch(() => null)) || {}) as Record<string, any>
  const action = typeof body.action === 'string' ? body.action : ''
  const payload: Record<string, any> = body.payload && typeof body.payload === 'object' ? body.payload : body
  if (!action) return json({ error: 'Pick an action.' }, 400)
  // PLAT-1067: the kill switch, before any read, write or call.
  if (SEO_PRODUCTION_ACTIONS.includes(action)) {
    const off = seoProductionOff(`rcg seo ${action}`, env)
    if (off) return off
  }
  const state = await seoReadiness(q)
  if (!state.ready || !q) return json({ ready: false, missing: state.missing, error: `The SEO desk is not set up yet. ${state.missing.join(' ')}` }, 503)
  // PLAT-1068: this action is one run behind one guard.
  const deps = withSeoRunGuard({ env, ...extra })
  const res = await seoPostAction(req, env, q, deps, g.email, action, body, payload)
  const stop = await finishSeoRun(q, deps).catch(() => deps.guard.stop)
  if (stop && res.status < 400) return json({ error: `${stop.vendor} answered ${stop.status}; this action stopped there and nothing else was sent.`, stopped: { vendor: stop.vendor, status: stop.status, needsReconnect: stop.needsReconnect } }, 502)
  return res
}

async function seoPostAction(req: NextRequest, env: Env, q: Query, deps: SeoDeps, email: string, action: string, body: Record<string, any>, payload: Record<string, any>): Promise<NextResponse> {
  const g = { email }
  const overview = async () => json({ ready: true, missing: [], connectMissing: seoConnectMissing(env), ...seoState(await getSeoRow(q), env), production: seoProductionStatus(env) })
  try {
    switch (action) {
      case 'connect': {
        // The source is my choice. With none named (the shared card's button) the active source is kept,
        // else my own sign-in when this deploy has it, else Business Rocket.
        const direct = seoConnectMissing(env)
        const br = seoBrMissing(env)
        const named = payload.source === 'business-rocket' || payload.source === 'google' ? (payload.source as 'business-rocket' | 'google') : null
        const source = named || (await getSeoRow(q)).via || (!direct.length ? 'google' : !br.length ? 'business-rocket' : 'google')
        const missing = source === 'business-rocket' ? br : direct
        if (missing.length) return json({ error: `Search Console cannot connect yet. This deploy still needs: ${missing.join(' ')}`, connectMissing: missing }, 503)
        if (source === 'business-rocket') {
          // No Google consent: Business Rocket already has the connection. The desk reloads with the result.
          const out = await connectSeoThroughBr(q, { email: g.email }, deps)
          const back = typeof payload.returnPath === 'string' && /^\/staff(\/[\w\-/]*)?(\?[\w=&\-]*)?$/.test(payload.returnPath) ? payload.returnPath : SEO_DESK_PATH
          const u = new URL(back, 'https://robertcgregory.com')
          u.searchParams.set('seo_connected', out.siteUrl ? 'pulled_br' : 'pick')
          if (out.ga4Error) u.searchParams.set('seo_note', out.ga4Error)
          const url = `${u.pathname}${u.search}`
          return json({ url, authUrl: url, via: 'business-rocket' })
        }
        const url = seoConnectUrl({ email: g.email, origin: req.nextUrl.origin, returnPath: typeof payload.returnPath === 'string' ? payload.returnPath : null }, deps)
        return json({ url, authUrl: url, via: 'google' })
      }
      // Use my own Google sign-in again (the saved token, no new consent), or re-check what the active source sees.
      case 'useDirect':
      case 'recheck': {
        const row = await getSeoRow(q)
        if (action === 'recheck' && row.via === 'business-rocket') await connectSeoThroughBr(q, { email: g.email }, deps)
        else if (row.hasDirectToken) await refreshSeoDirect(q, { email: g.email }, deps)
        else return json({ error: 'There is no saved Google sign-in on this desk. I connect Google first.' }, 400)
        return overview()
      }
      case 'setProperty': {
        const siteUrl = typeof body.siteUrl === 'string' ? body.siteUrl.trim() : ''
        if (!siteUrl || !(await setSeoProperty(q, siteUrl))) return json({ error: 'Pick one of the listed properties.' }, 400)
        await pullSeoSnapshot(q, deps)
        return overview()
      }
      case 'pull':
        await pullSeoSnapshot(q, deps)
        return overview()
      case 'checkHealth':
        await runSeoHealth(q, deps)
        return overview()
      case 'disconnect': {
        // Both sources go: the link, the saved sign-in and the choice of Business Rocket.
        const desk = (await getSeoRow(q)).desk
        if (desk.googleSource || desk.googleReconnect) await saveSeoJson(q, 'desk', { ...desk, googleSource: null, googleReconnect: null })
        await clearSeoConnection(q)
        return overview()
      }
      case 'loadTechnical':
        return json(technicalView(await getSeoRow(q)))
      case 'runFreeCrawl':
        return json(await runTechnicalCrawl(q, deps, typeof body.maxPages === 'number' ? body.maxPages : undefined))
      case 'samplePsi':
        return json(await sampleSeoPsi(q, deps, body.url))
      case 'loadEngine':
        return json(engineView(await getSeoRow(q)))
      case 'runEngine':
        return json({ engine: await runSeoEngine(q, deps) })
      case 'setFixStatus': {
        const id = typeof body.id === 'string' ? body.id.trim() : ''
        const status = typeof body.status === 'string' ? body.status.trim() : ''
        if (!id || !status) return json({ error: 'Pick a fix ticket and a status.' }, 400)
        // Approved or Applied is my own note. This desk never changes the site.
        return json({ engine: await setSeoFixStatus(q, id, status), notice: status === 'approved' || status === 'applied' ? 'Saved. Nothing on the site was changed: I make the change on the site myself.' : undefined })
      }
      default: {
        if (!(SEO_WORKSPACE_ACTIONS as readonly string[]).includes(action)) return json({ error: 'Unknown action.' }, 400)
        const out = await seoWorkspaceAction(q, deps, action, payload)
        return typeof out.error === 'string' ? json(out, out.error.includes('not found') ? 404 : 400) : json(out)
      }
    }
  } catch (err) {
    const paused = seoPausedResponse(err)
    if (paused) return paused
    if (isSeoNeedsReconnectError(err)) return json({ error: err.message, needsReconnect: true }, 409)
    if (isSeoVendorStopError(err)) return json({ error: err.message, stopped: { vendor: err.stop.vendor, status: err.stop.status, needsReconnect: err.stop.needsReconnect } }, 502)
    return json({ error: message(err) }, 502)
  }
}

/**
 * Google sends the owner back here after consent. Always ends on the SEO desk with a plain result.
 * This is the reconnect itself, so it runs without the first-error guard (an authorization-code error here
 * is not a dead saved sign-in); its one pull is still behind the kill switch in @hskrg/seo and never fails the connect.
 */
export async function seoGoogleCallback(req: NextRequest, env: Env, q: Query | null, extra: Partial<SeoDeps> = {}): Promise<NextResponse> {
  const back = (path: string, params: Record<string, string>) => {
    const u = new URL(path, req.nextUrl.origin)
    for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v)
    return NextResponse.redirect(u, 303)
  }
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response.status === 401 ? NextResponse.redirect(new URL(signInHref(SEO_DESK_PATH), req.nextUrl.origin), 303) : g.response
  const p = req.nextUrl.searchParams
  const st = readSeoState(p.get('state'), g.email, env, (extra.now?.() || new Date()).getTime())
  if (!st) return back(SEO_DESK_PATH, { seo_error: 'That connect link expired or was not started from this desk. Click Connect again.' })
  if (p.get('error')) return back(st.returnPath, { seo_error: p.get('error') === 'access_denied' ? 'Google sign-in was cancelled. Nothing was connected.' : `Google answered: ${String(p.get('error')).slice(0, 80)}` })
  const code = p.get('code')
  if (!code) return back(st.returnPath, { seo_error: 'No authorization code came back. Click Connect again.' })
  const state = await seoReadiness(q)
  if (!state.ready || !q) return back(st.returnPath, { seo_error: `The SEO desk is not set up yet. ${state.missing.join(' ')}` })
  try {
    const out = await completeSeoConnect(q, { code, origin: req.nextUrl.origin, email: g.email }, { env, ...extra })
    return back(st.returnPath, { seo_connected: out.siteUrl ? 'pulled' : out.sites.length ? 'pick' : 'none', ...(out.ga4Error ? { seo_note: out.ga4Error } : {}) })
  } catch (err) {
    return back(st.returnPath, { seo_error: message(err) })
  }
}
