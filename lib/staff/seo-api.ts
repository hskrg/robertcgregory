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
 * (PLAT-871: Search Console and Analytics are read through Business Rocket's Google connection), or
 * Google itself when RCG_SEO_GOOGLE_DIRECT=1.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { staffApiGate, signInHref } from './access'
import type { Query } from './data/query'
import {
  SEO_WORKSPACE_ACTIONS, engineView, runSeoEngine, runTechnicalCrawl, sampleSeoPsi, seoState, seoWorkspaceAction, setSeoFixStatus, technicalView,
  viewAiVisibility, viewAudit, viewGa4, viewGeo, viewRankings, viewWorkspace,
} from './seo/desk'
import { brSeoStatus, seoBrMissing, seoThroughBr } from './seo/br-google'
import { SEO_DESK_PATH, completeSeoConnect, connectSeoThroughBr, pullSeoSnapshot, readSeoState, runSeoHealth, seoConnectMissing, seoConnectUrl, type SeoDeps } from './seo/google'
import { clearSeoConnection, emptySeoRow, getSeoRow, seoReadiness, setSeoProperty, type SeoRow } from './seo/store'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

/** A readable line for the desk. Database errors never show their text (it can name tables and hosts). */
function message(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err && /^[0-9A-Z]{5}$/.test(String((err as { code: unknown }).code))) return `The RCG database refused that (${String((err as { code: unknown }).code)}).`
  return err instanceof Error && err.message ? err.message : 'The SEO action failed.'
}

/**
 * Where the desk's Google numbers come from, checked live (?view=source). Through Business Rocket:
 * is the key set, can its Google account see robertcgregory.com, and the one step when it cannot.
 */
export async function seoSourceView(row: SeoRow, deps: SeoDeps) {
  if (!seoThroughBr(deps.env)) return { via: 'google' as const, ok: row.connected, connected: row.connected, account: row.email, siteUrl: row.siteUrl, ga4PropertyId: row.ga4PropertyId, missing: [] as string[], ga4Note: null as string | null }
  const base = { via: 'business-rocket' as const, connected: row.connected, account: row.email, siteUrl: row.siteUrl, ga4PropertyId: row.ga4PropertyId, ga4Note: null as string | null }
  const missing = seoBrMissing(deps.env)
  if (missing.length) return { ...base, ok: false, missing }
  try {
    const status = await brSeoStatus(deps)
    return {
      ...base,
      ok: status.gsc.reachable,
      account: status.account || row.email,
      missing: status.gsc.reachable ? [] : [status.fix || `Business Rocket's Google account cannot see robertcgregory.com in Search Console yet.`],
      ga4Note: status.ga4.properties.length ? null : status.ga4.error,
    }
  } catch (err) {
    return { ...base, ok: false, missing: [message(err)] }
  }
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
    if (view === 'ga4') return json({ ...ready, ...viewGa4(row, env) })
    if (view === 'source') return json({ ...ready, ...(await seoSourceView(row, deps)) })
    if (view === 'audit') return json({ ...ready, ...viewAudit(row) })
    if (view) return json({ error: 'Unknown view.' }, 400)
    return json({ ...ready, connectMissing: seoConnectMissing(env), ...seoState(row, env) })
  } catch (err) {
    return json({ error: message(err) }, 502)
  }
}

export async function seoPost(req: NextRequest, env: Env, q: Query | null, extra: Partial<SeoDeps> = {}): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const deps: SeoDeps = { env, ...extra }
  const body = ((await req.json().catch(() => null)) || {}) as Record<string, any>
  const action = typeof body.action === 'string' ? body.action : ''
  const payload: Record<string, any> = body.payload && typeof body.payload === 'object' ? body.payload : body
  if (!action) return json({ error: 'Pick an action.' }, 400)
  const state = await seoReadiness(q)
  if (!state.ready || !q) return json({ ready: false, missing: state.missing, error: `The SEO desk is not set up yet. ${state.missing.join(' ')}` }, 503)
  const overview = async () => json({ ready: true, missing: [], connectMissing: seoConnectMissing(env), ...seoState(await getSeoRow(q), env) })
  try {
    switch (action) {
      case 'connect': {
        const missing = seoConnectMissing(env)
        if (missing.length) return json({ error: `Search Console cannot connect yet. This deploy still needs: ${missing.join(' ')}`, connectMissing: missing }, 503)
        if (seoThroughBr(env)) {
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
        return json({ url, authUrl: url })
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
      case 'disconnect':
        await clearSeoConnection(q)
        return overview()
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
    return json({ error: message(err) }, 502)
  }
}

/** Google sends the owner back here after consent. Always ends on the SEO desk with a plain result. */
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
  if (seoThroughBr(env)) return back(SEO_DESK_PATH, { seo_error: 'This desk reads Google through Business Rocket now. There is no Google sign-in to finish.' })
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
