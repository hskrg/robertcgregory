/**
 * PLAT-862 + PLAT-802: the RCG SEO desk (robertcgregory.com). Runs with no database and no network:
 * the table is an in-memory stand-in that only understands the statements the store sends, and
 * every outside call goes through a fake fetch that records the method and URL.
 */
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { seoPageChecklist, seoPageFixGaps, seoSiteChecklist } from '@hskrg/seo/checklist'
import type { Query } from './data/query'
import { seoGet, seoGoogleCallback, seoPost } from './seo-api'
import { rcgSeoWorkspaceApi, toEngine, toTechnical } from './seo-adapter'
import { pageSignals } from './seo/crawl'
import { SEO_BR_NO_TOKEN, brSeoFetch, brSeoOperation, signBrSeoToken } from './seo/br-google'
import { seoSourceButton } from '../../components/staff/desks/seo-desk'
import { openSeoToken, sealSeoToken } from './seo/crypto'
import { rcgSettingsChecks, rcgTableChecks, seoGoogleCheck } from '../site/health'
import { healthNotifications } from './notifications'
import { SEO_GOOGLE_SCOPES, newSeoState, readSeoState, seoConnectMissing } from './seo/google'
import { samplePageSpeed } from './seo/psi'
import { SESSION_COOKIE, signSession } from './session'

const root = join(import.meta.dirname, '..', '..')
const OWNER = 'rob@example.com'
// PLAT-1067: SEO production on (the desk's pulls run only when SEO_PRODUCTION_ENABLED is exactly "true").
const baseEnv = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: OWNER, SEO_PRODUCTION_ENABLED: 'true' }
const env = { ...baseEnv, RCG_SEO_GOOGLE_CLIENT_ID: 'seo-client', RCG_SEO_GOOGLE_CLIENT_SECRET: 'seo-secret', RCG_SEO_TOKEN_KEY: 'k'.repeat(40) }
const SECRET_TOKEN = 'refresh-token-PLAINTEXT-123'

const req = (path: string, opts: { method?: string; who?: string | null; body?: unknown } = {}) => {
  const who = opts.who === undefined ? OWNER : opts.who
  return new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method: opts.method || (opts.body ? 'POST' : 'GET'),
    headers: { ...(who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), baseEnv)}` } : {}), 'content-type': 'application/json' },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  })
}
const post = (body: unknown, q: Query | null, extra = {}, e: Record<string, string | undefined> = env) => seoPost(req('/api/staff/seo', { body }), e, q, extra)
const get = (query: string, q: Query | null, extra = {}, e: Record<string, string | undefined> = env) => seoGet(req(`/api/staff/seo${query}`), e, q, extra)

/** rcg.seo_workspace as one row. `exists: false` is the database before the migration. */
function fakeDb(opts: { exists?: boolean; canWrite?: boolean } = {}) {
  const db = { exists: opts.exists !== false, canWrite: opts.canWrite !== false, row: null as Record<string, unknown> | null, sql: [] as string[] }
  const blank = () => ({ google_email: null, creds_enc: null, site_url: null, sites: [], ga4_property_id: null, connected_by: null, connected_at: null, snapshot: null, health: null, audit_overview: null, audit_report: null, engine: null, psi: null, desk: {} })
  const q: Query = async (text: string, params: unknown[] = []) => {
    db.sql.push(text)
    const t = text.replace(/\s+/g, ' ').trim()
    if (t.startsWith('select to_regclass')) return { rows: [{ present: db.exists }] }
    if (t.startsWith('select has_table_privilege')) return { rows: [{ s: true, i: db.canWrite, u: db.canWrite }] }
    if (!db.exists) throw Object.assign(new Error('relation "rcg.seo_workspace" does not exist'), { code: '42P01' })
    if (t.startsWith('select creds_enc')) return { rows: db.row ? [{ creds_enc: db.row.creds_enc }] : [] }
    if (t.startsWith('select google_email')) return { rows: db.row ? [{ ...db.row, creds_enc: undefined, connected: db.row.creds_enc != null, linked: db.row.connected_at != null }] : [] }
    const one = t.match(/^insert into rcg\.seo_workspace \(workspace_id, (\w+)\) values \(\$1, \$2::jsonb\)/)
    if (one) {
      db.row = { ...(db.row || blank()), [one[1]]: params[1] == null ? null : JSON.parse(String(params[1])) }
      return { rows: [] }
    }
    if (t.startsWith('insert into rcg.seo_workspace (workspace_id, google_email, creds_enc')) {
      db.row = { ...(db.row || blank()), google_email: params[1], creds_enc: params[2], site_url: params[3], sites: JSON.parse(String(params[4])), ga4_property_id: params[5], connected_by: params[6], connected_at: new Date().toISOString(), snapshot: null }
      return { rows: [] }
    }
    if (t.startsWith('insert into rcg.seo_workspace (workspace_id, google_email, site_url')) {
      // The link only: creds_enc is not in this statement.
      assert.ok(!/creds_enc/.test(t))
      db.row = { ...(db.row || blank()), google_email: params[1], site_url: params[2], sites: JSON.parse(String(params[3])), ga4_property_id: params[4], connected_by: params[5], connected_at: new Date().toISOString(), snapshot: null }
      return { rows: [] }
    }
    if (t.startsWith('update rcg.seo_workspace set site_url = $2')) {
      if (!db.row || !(db.row.sites as string[]).includes(String(params[1]))) return { rows: [] }
      db.row = { ...db.row, site_url: params[1], snapshot: null }
      return { rows: [{ workspace_id: 'rob-referrals' }] }
    }
    if (t.startsWith('update rcg.seo_workspace set google_email = null')) {
      if (db.row) db.row = { ...db.row, google_email: null, creds_enc: null, site_url: null, sites: [], ga4_property_id: null, connected_by: null, connected_at: null, snapshot: null, health: null }
      return { rows: [] }
    }
    throw new Error(`The test table does not know this statement: ${t.slice(0, 80)}`)
  }
  return { db, q }
}

const page = (o: { title: string; description?: string; h1?: string; canonical?: string; body?: string; extraHead?: string }) =>
  `<!doctype html><html><head><title>${o.title}</title>${o.description ? `<meta name="description" content="${o.description}">` : ''}${o.canonical ? `<link rel="canonical" href="${o.canonical}">` : ''}<meta property="og:title" content="${o.title}"><meta name="twitter:card" content="summary_large_image">${o.extraHead || ''}<script>var hidden = "these words are never counted"</script></head><body>${o.h1 ? `<h1>${o.h1}</h1>` : ''}${o.body || ''}</body></html>`

const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(' ')

/** The public site and Google, as far as this desk reads them. Records every call. */
function fakeWeb(opts: { ga4?: boolean } = {}) {
  const calls: { method: string; url: string; body: string }[] = []
  const html: Record<string, string> = {
    '/': page({ title: 'Rob Gregory: AI training and UGC work', description: 'I find paid AI training and UGC projects and write up what each platform pays, with the links I use myself.', h1: 'Paid AI training work', canonical: 'https://robertcgregory.com/', body: `<p>${words(420)}</p><img src="/photos/rob.jpg" alt="Rob" width="800"><img src="/mark-512.png" width="32"><a href="/about">About</a><a href="/ai-training">AI training</a><a href="https://example.org/source">a source</a><a href="/staff/seo">staff</a>` }),
    '/about': page({ title: 'About', h1: 'About me', body: `<p>${words(60)}</p><a href="/">Home</a>` }),
    '/ai-training': page({ title: 'What is AI training work?', description: 'A short page.', h1: 'What is AI training work?', canonical: 'https://robertcgregory.com/ai-training', body: `<p>${words(120)}</p>` }),
  }
  const res = (status: number, body: string, type = 'text/html; charset=utf-8', headers: Record<string, string> = {}) => new Response(status === 204 ? null : body, { status, headers: { 'content-type': type, ...headers } })
  const j = (body: unknown, status = 200) => res(status, JSON.stringify(body), 'application/json')
  const fetchImpl = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input)
    calls.push({ method: (init?.method || 'GET').toUpperCase(), url, body: typeof init?.body === 'string' ? init.body : '' })
    const u = new URL(url)
    if (u.hostname === 'robertcgregory.com') {
      if (u.pathname === '/robots.txt') return res(200, 'User-agent: *\nAllow: /\nSitemap: https://robertcgregory.com/sitemap.xml\n', 'text/plain')
      if (u.pathname === '/sitemap.xml') return res(200, '<urlset><url><loc>https://robertcgregory.com/</loc></url><url><loc>https://robertcgregory.com/about</loc></url><url><loc>https://robertcgregory.com/ai-training</loc></url></urlset>', 'application/xml')
      if (u.pathname === '/llms.txt' || u.pathname === '/llms-full.txt') return res(200, '# Rob Gregory\n', 'text/plain')
      if (u.pathname === '/ugc-work') return res(308, '', 'text/plain', { location: '/ai-training' })
      return html[u.pathname] ? res(200, html[u.pathname]) : res(404, 'not found', 'text/plain')
    }
    if (url === 'https://oauth2.googleapis.com/token') return j({ access_token: 'access-1', refresh_token: /grant_type=authorization_code/.test(String(init?.body)) ? SECRET_TOKEN : undefined })
    if (url === 'https://openidconnect.googleapis.com/v1/userinfo') return j({ email: 'Rob@Example.com' })
    if (/webmasters\/v3\/sites$/.test(url)) return j({ siteEntry: [{ siteUrl: 'sc-domain:robertcgregory.com', permissionLevel: 'siteOwner' }, { siteUrl: 'https://other.example/', permissionLevel: 'siteOwner' }] })
    if (/searchAnalytics\/query$/.test(url)) {
      const dims = (JSON.parse(String(init?.body || '{}')).dimensions || []).join(',')
      if (dims === 'query') return j({ rows: [{ keys: ['ai training jobs'], clicks: 12, impressions: 300, ctr: 0.04, position: 9.4 }, { keys: ['rob gregory'], clicks: 30, impressions: 40, ctr: 0.75, position: 1.2 }] })
      return j({ rows: [] })
    }
    if (u.hostname.endsWith('googleapis.com')) return opts.ga4 ? j({}) : j({ error: { message: 'not enabled' } }, 403)
    throw new Error(`The desk called a host it must never call: ${url}`)
  }) as typeof fetch
  return { calls, fetchImpl }
}

test('owners only: signed out is 401, a non-owner is 403, on GET, POST and the Google return', async () => {
  const { q } = fakeDb()
  assert.equal((await seoGet(req('/api/staff/seo', { who: null }), env, q)).status, 401)
  assert.equal((await seoGet(req('/api/staff/seo?view=geo', { who: 'someone@example.com' }), env, q)).status, 403)
  assert.equal((await seoPost(req('/api/staff/seo', { who: 'someone@example.com', body: { action: 'runFreeCrawl' } }), env, q)).status, 403)
  const out = await seoGoogleCallback(req('/api/staff/seo/google/callback?code=x&state=y', { who: null }), env, q)
  assert.equal(out.status, 303)
  assert.match(out.headers.get('location') || '', /\/staff\/sign-in\?returnTo=%2Fstaff%2Fseo/)
})

test('before the table exists: every view answers 200 with ready:false and what is missing; actions answer 503; nothing is written', async () => {
  for (const { q, db } of [fakeDb({ exists: false }), { q: null, db: null }]) {
    for (const view of ['', '?view=workspace', '?view=rankings', '?view=ga4', '?view=audit']) {
      const r = await get(view, q)
      assert.equal(r.status, 200, view)
      const body = await r.json()
      assert.equal(body.ready, false)
      assert.match(body.missing.join(' '), q ? /rcg\.seo_workspace does not exist yet.*db\/plat-862-rcg-seo\.sql/ : /RCG_DATABASE_URL is not set/)
    }
    const ws = await (await get('?view=workspace', q)).json()
    assert.equal(ws.bundle.config.domain, 'robertcgregory.com')
    assert.equal(ws.bundle.metrics, null)
    assert.equal(ws.bundle.config.connection.liveGoogle, false)
    assert.deepEqual((await (await get('?view=rankings', q)).json()).rows, [])
    const state = await (await get('', q)).json()
    assert.equal(state.connected, false)
    assert.equal(state.snapshot, null)
    for (const action of ['runFreeCrawl', 'connect', 'pull', 'save_settings', 'runEngine']) {
      const r = await post({ action }, q)
      assert.equal(r.status, 503, action)
      const body = await r.json()
      assert.equal(body.ready, false)
      assert.match(body.error, /not set up yet/)
    }
    if (db) assert.equal(db.sql.some((s) => /insert|update|delete/i.test(s)), false)
  }
  const noGrant = await (await get('', fakeDb({ canWrite: false }).q)).json()
  assert.equal(noGrant.ready, false)
  assert.match(noGrant.missing[0], /rcg_staff cannot insert, update on rcg\.seo_workspace/)
})

test('?view=geo works with no table: read-only GETs of the public site, and the site checklist rows come out of it', async () => {
  const web = fakeWeb()
  const body = await (await get('?view=geo', null, { fetchImpl: web.fetchImpl })).json()
  assert.equal(body.ready, false)
  assert.equal(body.geo.facts.origin, 'https://robertcgregory.com')
  assert.equal(body.geo.facts.llmsTxt.status, 200)
  assert.equal(body.geo.facts.mdMirror.status, 404)
  assert.equal(body.geo.facts.sitemap.urls, 3)
  assert.deepEqual(body.geo.facts.robots.aiSearchBotsBlocked, [])
  assert.equal(body.geo.local, false)
  assert.deepEqual(body.geo.searchConsole, { connected: false, lastPulledAt: null })
  assert.deepEqual([...new Set(web.calls.map((c) => c.method))], ['GET'])
  assert.deepEqual(web.calls.map((c) => new URL(c.url).pathname).sort(), ['/', '/index.md', '/llms-full.txt', '/llms.txt', '/robots.txt', '/sitemap.xml'])
  const rows = await seoSiteChecklist(body.geo)
  const state = (id: string) => rows.find((r) => r.id === id)?.state
  assert.equal(state('geo.llms-txt'), 'pass')
  assert.equal(state('geo.md-mirror'), 'fail')
  assert.equal(state('geo.sitemap'), 'pass')
})

test('the crawl reads only robertcgregory.com with GET, skips Staff, and feeds the key-page checklist and the Google AI search checks', async () => {
  const { q, db } = fakeDb()
  const web = fakeWeb()
  const r = await post({ action: 'runFreeCrawl', maxPages: 20 }, q, { fetchImpl: web.fetchImpl })
  assert.equal(r.status, 200)
  assert.ok(web.calls.length > 5)
  for (const c of web.calls) {
    assert.equal(c.method, 'GET', c.url)
    assert.equal(new URL(c.url).hostname, 'robertcgregory.com', c.url)
    assert.doesNotMatch(new URL(c.url).pathname, /^\/(staff|api)\b/, c.url)
  }
  const tech = toTechnical(await r.json())
  assert.ok(tech.overview && tech.overview.pagesCrawled! >= 3)
  assert.ok(tech.overview!.issues.some((i) => i.id === 'meta_description_missing' && i.urls.includes('https://robertcgregory.com/about')))
  assert.equal(tech.reportSummary!.internal3xx, 1)

  const audit = await (await get('?view=audit', q)).json()
  const pages = audit.report.sitemapOrCrawled as { url: string; status: number; onPage?: Parameters<typeof seoPageChecklist>[0]['page']; wordCount: number | null; mediaCount: number | null }[]
  const home = pages.find((p) => p.url === 'https://robertcgregory.com/')!
  assert.equal(home.onPage!.h1Count, 1)
  assert.equal(home.onPage!.canonical, 'https://robertcgregory.com/')
  assert.equal(home.onPage!.twitterCard, 'summary_large_image')
  assert.ok(home.wordCount! >= 420 && home.wordCount! < 440, 'script text is not counted')
  assert.equal(home.mediaCount, 1, 'the 32px mark is an icon, not media')
  assert.equal(pages.find((p) => p.url.endsWith('/ugc-work'))!.status, 308)
  // Key pages come from the workspace view; every crawled page here is one of them.
  const ws = await (await get('?view=workspace', q)).json()
  assert.deepEqual(ws.bundle.config.moneyUrls, ['/', '/ai-training', '/ugc-work', '/find-projects', '/platforms', '/about', '/blog'])

  // The visible checklist on a key page: the same registry rows the shared desk shows.
  const about = pages.find((p) => p.url.endsWith('/about'))!
  const rows = await seoPageChecklist({ page: about.onPage!, isMoneyUrl: true })
  const failing = rows.filter((x) => x.state === 'fail').map((x) => x.id)
  assert.ok(failing.includes('seo.meta') || failing.some((id) => /meta/.test(id)), failing.join(','))
  assert.ok(rows.every((x) => x.title && x.howToPass))
  // "Fix the gaps for me" only suggests text. It has no way to reach the site.
  const before = web.calls.length
  const fix = await seoPageFixGaps({ page: about.onPage!, isMoneyUrl: true }, failing)
  assert.ok(fix && typeof fix === 'object')
  assert.equal(web.calls.length, before)
  assert.equal(db.sql.some((s) => /\bdelete\b/i.test(s)), false)
})

test('pageSignals: title, description, canonical, robots, one h1, share cards, words, media, outbound source links', () => {
  const s = pageSignals(page({ title: 'T &amp; T', description: 'D', h1: 'One', canonical: '/x', extraHead: '<meta name="robots" content="noindex, follow">', body: '<h1>Two</h1><p>alpha beta</p><video src="/a.mp4"></video><img src="/p.jpg"><a href="https://example.org/a">x</a><a href="mailto:a@b.c">m</a><a href="/go/x">go</a>' }), 'https://robertcgregory.com/p')
  assert.equal(s.onPage.title, 'T & T')
  assert.equal(s.onPage.h1Count, 2)
  assert.equal(s.noindex, true)
  assert.equal(s.nofollow, false)
  assert.equal(s.mediaCount, 2)
  assert.equal(s.missingAlt, true)
  assert.equal(s.sourceLinks, 1)
  assert.deepEqual(s.links, ['https://robertcgregory.com/go/x'])
})

test('connect: says what the deploy still needs; asks Google for read-only scopes; the state is signed for this owner for 10 minutes', async () => {
  const { q } = fakeDb()
  const bare = await post({ action: 'connect' }, q, {}, baseEnv)
  assert.equal(bare.status, 503)
  const missing = (await bare.json()).connectMissing as string[]
  assert.equal(missing.length, 2)
  assert.match(missing.join(' '), /Google sign-in client.*RCG_SEO_TOKEN_KEY/)
  assert.deepEqual(seoConnectMissing(env), [])

  const out = await (await post({ action: 'connect', returnPath: '/staff/seo?tab=settings' }, q)).json()
  const u = new URL(out.url)
  assert.equal(out.authUrl, out.url)
  assert.equal(u.origin + u.pathname, 'https://accounts.google.com/o/oauth2/v2/auth')
  assert.equal(u.searchParams.get('client_id'), 'seo-client')
  assert.equal(u.searchParams.get('redirect_uri'), 'https://robertcgregory.com/api/staff/seo/google/callback')
  assert.equal(u.searchParams.get('access_type'), 'offline')
  const scopes = u.searchParams.get('scope')!.split(' ')
  assert.deepEqual(scopes, [...SEO_GOOGLE_SCOPES])
  assert.ok(scopes.includes('https://www.googleapis.com/auth/webmasters.readonly'))
  assert.equal(scopes.some((s) => /auth\/(webmasters|analytics|analytics\.edit|indexing)$/.test(s)), false, 'no write scope')
  const state = u.searchParams.get('state')!
  assert.deepEqual(readSeoState(state, OWNER, env), { returnPath: '/staff/seo?tab=settings' })
  assert.equal(readSeoState(state, 'other@example.com', env), null)
  assert.equal(readSeoState(state, OWNER, env, Date.now() + 11 * 60_000), null)
  assert.equal(readSeoState(state.replace(/.$/, (c) => (c === 'A' ? 'B' : 'A')) + 'x', OWNER, env), null)
  assert.equal(readSeoState(state, OWNER, { ...env, ACCOUNT_SESSION_SECRET: 'another-secret-0123456789' }), null)
  assert.deepEqual(readSeoState(newSeoState(OWNER, 'https://evil.example/x', env), OWNER, env), { returnPath: '/staff/seo' })
})

test('the Google return seals the token, picks the robertcgregory.com property, pulls once; then Rankings has rows and Disconnect is an UPDATE', async () => {
  const { q, db } = fakeDb()
  const web = fakeWeb()
  const deps = { fetchImpl: web.fetchImpl }
  const cb = (query: string) => seoGoogleCallback(req(`/api/staff/seo/google/callback${query}`), env, q, deps)
  const loc = async (query: string) => new URL((await cb(query)).headers.get('location')!)

  assert.match((await loc('?code=abc&state=forged.sig')).searchParams.get('seo_error')!, /expired or was not started from this desk/)
  const state = encodeURIComponent(newSeoState(OWNER, '/staff/seo', env))
  assert.match((await loc(`?error=access_denied&state=${state}`)).searchParams.get('seo_error')!, /cancelled/)
  assert.equal(db.row, null)

  const done = await loc(`?code=abc&state=${state}`)
  assert.equal(done.pathname, '/staff/seo')
  assert.equal(done.searchParams.get('seo_connected'), 'pulled')
  assert.match(done.searchParams.get('seo_note')!, /Analytics did not connect/)
  // Sealed at rest, and it opens only with this deploy's key.
  const sealed = String(db.row!.creds_enc)
  assert.doesNotMatch(sealed, /PLAINTEXT/)
  assert.equal(openSeoToken(sealed, env), SECRET_TOKEN)
  assert.equal(openSeoToken(sealed, { RCG_SEO_TOKEN_KEY: 'z'.repeat(40) }), null)
  assert.equal(db.row!.site_url, 'sc-domain:robertcgregory.com')
  assert.equal(db.row!.connected_by, OWNER)

  // The token never reaches the browser, in any view.
  for (const view of ['', '?view=workspace', '?view=rankings', '?view=ga4', '?view=audit', '?view=geo']) {
    const text = await (await get(view, q, deps)).text()
    assert.doesNotMatch(text, /PLAINTEXT|creds_enc|refresh[-_ ]?token/i, view)
    assert.equal(text.includes(sealed), false, view)
  }
  const overview = await (await get('', q)).json()
  assert.equal(overview.ready, true)
  assert.equal(overview.connected, true)
  assert.equal(overview.email, 'rob@example.com')
  assert.equal(overview.snapshot.rows.length, 2)
  const rankings = await (await get('?view=rankings', q)).json()
  assert.equal(rankings.source, 'gsc_api')
  assert.deepEqual(rankings.totals, { queries: 2, clicks: 42, impressions: 340 })
  const ws = await (await get('?view=workspace', q)).json()
  assert.equal(ws.connection.gscSiteUrl, 'sc-domain:robertcgregory.com')
  assert.equal(ws.bundle.config.connection.integrations[0].status, 'connected')
  const geo = await (await get('?view=geo', q, deps)).json()
  assert.equal(geo.geo.searchConsole.connected, true)
  assert.ok(geo.geo.searchConsole.lastPulledAt)

  // Every Google call was a read: token exchange and Search Analytics queries are the only POSTs.
  for (const c of web.calls.filter((x) => x.method !== 'GET')) assert.match(c.url, /oauth2\.googleapis\.com\/token$|searchAnalytics\/query$|urlInspection\/index:inspect$|:runReport$|:batchRunReports$/, c.url)

  assert.equal((await post({ action: 'setProperty', siteUrl: 'https://not-listed.example/' }, q, deps)).status, 400)
  // PLAT-1068: a Google 403 now stops the run, so this pull uses a web where the extra Google reads answer 200.
  assert.equal((await post({ action: 'pull' }, q, { fetchImpl: fakeWeb({ ga4: true }).fetchImpl })).status, 200)

  const off = await (await post({ action: 'disconnect' }, q, deps)).json()
  assert.equal(off.connected, false)
  assert.equal(off.snapshot, null)
  assert.equal(db.row!.creds_enc, null)
  assert.equal(db.sql.some((s) => /\bdelete\b/i.test(s)), false, 'rcg_staff has no DELETE')
  assert.match((await (await post({ action: 'pull' }, q, deps)).json()).error, /Pick a Search Console property first/)
})

test('tickets and settings: drafts from the crawl, status is my own note, key pages stay on this site, paid lookups are off', async () => {
  const { q } = fakeDb()
  const web = fakeWeb()
  const deps = { fetchImpl: web.fetchImpl }
  assert.deepEqual(await (await post({ action: 'loadEngine' }, q)).json(), { engine: null, hasGsc: false, hasAudit: false, hasQueryPages: false })
  await post({ action: 'runFreeCrawl' }, q, deps)
  const engine = toEngine((await (await post({ action: 'runEngine' }, q, deps)).json()).engine)!
  assert.ok(engine.fixTickets.length > 0)
  assert.ok(engine.fixTickets.every((t) => t.status === 'open' && t.applyKind === 'seo_only' && t.url.startsWith('https://robertcgregory.com')))
  const calls = web.calls.length
  const set = await (await post({ action: 'setFixStatus', id: engine.fixTickets[0].id, status: 'applied' }, q, deps)).json()
  assert.equal(toEngine(set.engine)!.fixTickets.find((t) => t.id === engine.fixTickets[0].id)!.status, 'applied')
  assert.match(set.notice, /Nothing on the site was changed/)
  assert.equal(web.calls.length, calls, 'marking a ticket never calls the site')
  assert.equal((await post({ action: 'setFixStatus', id: 'nope', status: 'applied' }, q)).status, 502)
  assert.equal((await post({ action: 'setFixStatus', id: engine.fixTickets[0].id, status: 'published' }, q)).status, 502)

  const saved = await (await post({ action: 'save_settings', payload: { moneyUrls: ['/about', 'https://robertcgregory.com/platforms', 'https://evil.example/x', 'blog'], queryExclusions: [' spam '] } }, q)).json()
  assert.deepEqual(saved.config.moneyUrls, ['/about', '/platforms', '/blog'])
  assert.deepEqual(saved.config.queryExclusions, ['spam'])
  assert.equal((await (await post({ action: 'add_competitor', payload: { domain: 'https://www.Example.com/page' } }, q)).json()).competitor.domain, 'example.com')
  assert.equal((await post({ action: 'add_competitor', payload: { domain: 'example.com' } }, q)).status, 400)
  assert.deepEqual(await (await post({ action: 'seed_competitors_from_poll' }, q)).json(), { ok: true, added: 0, shareOfVoice: [] })
  for (const action of ['refresh_backlinks', 'buyer_questions_run', 'snapshot_competitors']) {
    const r = await post({ action }, q, deps)
    assert.equal(r.status, 400, action)
    assert.match((await r.json()).error, /paid service|only reads robertcgregory\.com/)
  }
  assert.equal(web.calls.length, calls, 'no paid or outside call was made')
  assert.equal((await post({ action: 'drop_everything' }, q)).status, 400)
  assert.equal((await get('?view=nope', q)).status, 400)
  assert.deepEqual((await (await get('?view=ai-visibility', q)).json()).workspaceId, 'rob-referrals')
})

test('the workspace adapter: a bare workspaceUrl() is the workspace view, and Connect on the strip uses the same consent', () => {
  const api = rcgSeoWorkspaceApi()
  assert.equal(api.workspaceUrl(), '/api/staff/seo?view=workspace')
  assert.equal(api.workspaceUrl('?view=geo'), '/api/staff/seo?view=geo')
  assert.equal(api.workspaceUrl('view=rankings&geo=all'), '/api/staff/seo?view=rankings&geo=all')
  assert.equal(api.workspaceKind, 'brand')
  assert.equal(api.integrationsUrl, undefined)
  assert.equal(typeof api.integrationsPost, 'function')
})

test('token sealing: round trip, a changed value or missing key opens nothing; PageSpeed never calls Google without a token or key', async () => {
  const sealed = sealSeoToken('abc', env)
  assert.equal(openSeoToken(sealed, env), 'abc')
  assert.notEqual(sealSeoToken('abc', env), sealed)
  assert.equal(openSeoToken(sealed.slice(0, -2) + 'AA', env), null)
  assert.equal(openSeoToken(sealed, {}), null)
  assert.throws(() => sealSeoToken('abc', { RCG_SEO_TOKEN_KEY: 'short' }))
  let called = 0
  const out = await samplePageSpeed({ url: 'https://robertcgregory.com/', state: { lastPsi: null, quotaBlockedUntil: null }, accessToken: null, env: { SEO_PRODUCTION_ENABLED: 'true' }, fetchImpl: (async () => (called++, new Response('{}'))) as typeof fetch })
  assert.equal(called, 0)
  assert.equal(out.skippedCall, true)
  assert.match(out.lastPsi!.error, /Connect Google on this desk/)
})

test('the migration only adds: one table in rcg, select/insert/update for rcg_staff, and every column the store reads', () => {
  const sql = readFileSync(join(root, 'db', 'plat-862-rcg-seo.sql'), 'utf8').replace(/^\s*--.*$/gm, '')
  assert.doesNotMatch(sql, /\b(drop|delete|truncate|alter|revoke|update\s+\w|insert\s+into|create\s+(role|schema|extension))\b/i)
  assert.deepEqual(sql.match(/create table if not exists (\S+)/g), ['create table if not exists rcg.seo_workspace'])
  assert.deepEqual(sql.match(/grant [^;]+;/g), ['grant select, insert, update on rcg.seo_workspace to rcg_staff;'])
  for (const col of ['workspace_id', 'google_email', 'creds_enc', 'site_url', 'sites', 'ga4_property_id', 'connected_by', 'connected_at', 'snapshot', 'health', 'audit_overview', 'audit_report', 'engine', 'psi', 'desk', 'updated_at']) assert.match(sql, new RegExp(`\\n\\s+${col} `), col)
})

test('copy is first person: no "we" or "our" anywhere in the RCG SEO desk', () => {
  const files = [
    'components/staff/desks/seo-desk.tsx', 'app/staff/(desk)/seo/page.tsx', 'lib/staff/seo-api.ts', 'lib/staff/seo-adapter.ts',
    ...readdirSync(join(root, 'lib', 'staff', 'seo')).filter((f) => !/\.test\./.test(f)).map((f) => `lib/staff/seo/${f}`),
  ]
  for (const f of files) {
    const hit = readFileSync(join(root, f), 'utf8').match(/\b(we|we're|we'll|we've|our|ours|us)\b[^\n]*/i)
    assert.equal(hit, null, `${f}: ${hit?.[0]}`)
  }
  assert.match(readFileSync(join(root, 'components/staff/desks/seo-desk.tsx'), 'utf8'), /How my site shows up/)
})

// ---- PLAT-871: Search Console and Analytics through Business Rocket ----

const BR_KEY = 'test-key-0123456789abcdef'
const brEnv = { ...baseEnv, BR_RCG_SEO_KEY: BR_KEY }
const BR_URL = 'https://businessrocket.ai/api/internal/seo/google-proxy'
const BR_ACCOUNT = 'robert@businessrocket.ai'
const BR_FIX = `Business Rocket's Google account cannot see robertcgregory.com in Search Console. In Search Console open robertcgregory.com, then Settings, Users and permissions, Add user, and add ${BR_ACCOUNT} as a user (Restricted is enough).`

/** Business Rocket's endpoint and my own site. Any other host fails the test. */
function fakeBr(opts: { reachable?: boolean; status?: number; ga4?: boolean } = {}) {
  const calls: { url: string; method: string; op?: string; body?: Record<string, any>; auth?: string }[] = []
  const g = (body: unknown, status = 200) => ({ ok: true, google: { status, body } })
  const fetchImpl = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input)
    const method = (init?.method || 'GET').toUpperCase()
    if (url.startsWith('https://robertcgregory.com/')) {
      calls.push({ url, method })
      return new Response('<html></html>', { status: 200 })
    }
    if (url !== BR_URL) throw new Error(`The desk called a host it must not call: ${method} ${url}`)
    const body = JSON.parse(String(init?.body)) as Record<string, any>
    calls.push({ url, method, op: body.op, body, auth: String((init?.headers as Record<string, string>).Authorization) })
    const send = (j: unknown, status = 200) => new Response(JSON.stringify(j), { status, headers: { 'content-type': 'application/json' } })
    if (opts.status) return send({ ok: false, error: 'That request is not signed for this endpoint.' }, opts.status)
    const reachable = opts.reachable !== false
    switch (body.op) {
      case 'status':
        return send({
          ok: true, op: 'status', account: BR_ACCOUNT,
          gsc: { reachable, sites: reachable ? ['sc-domain:robertcgregory.com'] : [], visibleProperties: 3 },
          ga4: opts.ga4 === false ? { properties: [], error: 'No Analytics property for robertcgregory.com.' } : { properties: [{ propertyId: '222', displayName: 'Rob Gregory', uris: ['https://robertcgregory.com'] }], error: null },
          fix: reachable ? null : BR_FIX,
        })
      case 'gsc_search_analytics': {
        if (!reachable) return send({ ...g({ error: { message: 'User does not have sufficient permission' } }, 403), fix: BR_FIX })
        const dims = (body.body.dimensions || []) as string[]
        const keys = dims.map((d) => (d === 'query' ? 'rob gregory ugc' : d === 'page' ? 'https://robertcgregory.com/ugc-work' : '2026-11-20'))
        return send(g({ rows: [{ keys, clicks: 4, impressions: 50, ctr: 0.08, position: 3.2 }] }))
      }
      case 'gsc_sitemaps':
        return send(g({ sitemap: [{ path: 'https://robertcgregory.com/sitemap.xml', errors: '0', warnings: '0', lastDownloaded: '2026-12-01T00:00:00Z' }] }))
      case 'gsc_inspect':
        return send(g({ inspectionResult: { indexStatusResult: { verdict: 'PASS', coverageState: 'Submitted and indexed' } } }))
      case 'ga4_batch_run_reports':
        return send(g({ reports: [
          { rows: [{ metricValues: [{ value: '120' }, { value: '90' }, { value: '3' }, { value: '0.6' }] }] },
          { rows: [{ metricValues: [{ value: '100' }, { value: '80' }, { value: '2' }, { value: '0.5' }] }] },
          { dimensionHeaders: [{ name: 'sessionSource' }, { name: 'sessionDefaultChannelGroup' }, { name: 'dateRange' }], rows: [] },
          { rows: [{ dimensionValues: [{ value: '/ugc-work' }], metricValues: [{ value: '70' }, { value: '2' }] }] },
          { rows: [] },
        ] }))
      default:
        return send({ ok: false, error: 'That operation is not on the list. This endpoint only reads.' }, 400)
    }
  }) as typeof fetch
  return { calls, fetchImpl, ops: () => calls.filter((c) => c.op).map((c) => c.op) }
}

test('through Business Rocket: the token is the one Business Rocket verifies (fixed vector), signed for one minute', () => {
  assert.equal(
    signBrSeoToken(BR_KEY, 1_800_000_000),
    'bgp1.eyJhdWQiOiJici1zZW8tZ29vZ2xlLXByb3h5IiwiYnJhbmQiOiJyY2ciLCJpYXQiOjE4MDAwMDAwMDAsImV4cCI6MTgwMDAwMDA2MH0.1mZ2SIuQ1SOBVBxCubVP8R23kjnuygP80kV1SvuHOXg',
  )
  assert.throws(() => signBrSeoToken('short'))
})

test('two sources: with neither set up the card says what each needs; with one, the shared card never asks for a Google client', async () => {
  const { q, db } = fakeDb()
  const br = fakeBr()
  const none = await (await get('?view=source', q, { fetchImpl: br.fetchImpl }, baseEnv)).json()
  assert.deepEqual([none.active, none.google.state, none.businessRocket.state], [null, 'off', 'off'])
  assert.match(none.google.missing.join(' '), /Google sign-in client.*RCG_SEO_TOKEN_KEY/)
  assert.match(none.businessRocket.missing[0], /BR_RCG_SEO_KEY is not set/)
  assert.match((await (await get('?view=source', q, {}, { ...baseEnv, BR_RCG_SEO_KEY: 'short' })).json()).businessRocket.missing[0], /too short/)
  assert.equal((await (await get('', q, {}, baseEnv)).json()).configured, false)
  assert.equal((await post({ action: 'connect', source: 'business-rocket' }, q, { fetchImpl: br.fetchImpl }, baseEnv)).status, 503)
  assert.equal(br.calls.length, 0)

  // Only Business Rocket set up: it is offered, my own sign-in says what it needs, and the shared button goes through Business Rocket.
  const only = await (await get('?view=source', q, { fetchImpl: br.fetchImpl }, brEnv)).json()
  assert.deepEqual([only.active, only.google.state, only.businessRocket.state, only.businessRocket.account], [null, 'off', 'ready', BR_ACCOUNT])
  assert.equal((await (await get('', q, {}, brEnv)).json()).configured, true)
  assert.deepEqual(seoSourceButton('business-rocket', only.businessRocket, only.google), { label: 'Connect through Business Rocket', do: 'connect' })
  assert.equal(seoSourceButton('google', only.google, only.businessRocket), null)

  // Both set up, nothing connected: I choose. No source named keeps to my own sign-in (Google consent), never a silent switch.
  const both = { ...env, BR_RCG_SEO_KEY: BR_KEY }
  const two = await (await get('?view=source', q, { fetchImpl: br.fetchImpl }, both)).json()
  assert.deepEqual([two.active, two.google.state, two.businessRocket.state], [null, 'ready', 'ready'])
  assert.deepEqual(seoSourceButton('google', two.google, two.businessRocket), { label: 'Connect Google directly', do: 'connect' })
  const plain = await (await post({ action: 'connect' }, q, { fetchImpl: br.fetchImpl }, both)).json()
  assert.equal(plain.via, 'google')
  assert.match(plain.url, /^https:\/\/accounts\.google\.com\//)
  assert.equal(db.row, null)
})

test('through Business Rocket: Connect needs no Google sign-in, stores no token, pulls once; health and Traffic read through it too', async () => {
  const { q, db } = fakeDb()
  const br = fakeBr()
  const deps = { fetchImpl: br.fetchImpl }

  const res = await post({ action: 'connect', source: 'business-rocket', returnPath: '/staff/seo' }, q, deps, brEnv)
  assert.equal(res.status, 200)
  const out = await res.json()
  assert.equal(out.url, '/staff/seo?seo_connected=pulled_br')
  assert.equal(out.authUrl, out.url)
  // No token at rest, and the account is Business Rocket's.
  assert.equal(db.row!.creds_enc, null)
  assert.equal(db.row!.google_email, BR_ACCOUNT)
  assert.equal(db.row!.site_url, 'sc-domain:robertcgregory.com')
  assert.equal(db.row!.ga4_property_id, '222')
  assert.equal(db.row!.connected_by, OWNER)
  assert.equal((db.row!.desk as { googleSource: string }).googleSource, 'business-rocket')
  assert.equal((db.row!.snapshot as { rows: { query: string }[] }).rows[0].query, 'rob gregory ugc')

  const state = await (await get('', q, deps, brEnv)).json()
  assert.deepEqual([state.connected, state.email, state.siteUrl, state.via], [true, BR_ACCOUNT, 'sc-domain:robertcgregory.com', 'business-rocket'])
  const after = await (await get('?view=source', q, deps, brEnv)).json()
  assert.deepEqual([after.active, after.businessRocket.state, after.businessRocket.active, after.google.active], ['business-rocket', 'connected', true, false])
  assert.equal(after.businessRocket.headline, `Connected through Business Rocket (${BR_ACCOUNT})`)
  assert.equal(seoSourceButton('business-rocket', after.businessRocket, after.google), null)
  // The shared card's button keeps the active source.
  assert.equal((await (await post({ action: 'connect' }, q, deps, brEnv)).json()).via, 'business-rocket')

  assert.equal((await post({ action: 'checkHealth' }, q, deps, brEnv)).status, 200)
  const ga4 = await (await post({ action: 'pull_ga4' }, q, deps, brEnv)).json()
  assert.equal(ga4.ga4Metrics.rows[0].path, '/ugc-work')
  for (const op of ['status', 'gsc_search_analytics', 'gsc_sitemaps', 'gsc_inspect', 'ga4_batch_run_reports']) assert.ok(br.ops().includes(op), op)

  // Every Google read went to Business Rocket as a signed POST; the placeholder token and the key never left.
  const sent = br.calls.filter((c) => c.op)
  assert.ok(sent.every((c) => c.url === BR_URL && c.method === 'POST' && /^Bearer bgp1\.[\w-]+\.[\w-]+$/.test(c.auth!)))
  assert.ok(sent.every((c) => !JSON.stringify(c.body).includes(SEO_BR_NO_TOKEN) && !JSON.stringify(c.body).includes(BR_KEY) && !c.auth!.includes(BR_KEY)))
  assert.ok(sent.filter((c) => c.body!.siteUrl).every((c) => c.body!.siteUrl === 'sc-domain:robertcgregory.com'))
  assert.ok(sent.filter((c) => c.op === 'ga4_batch_run_reports').every((c) => c.body!.propertyId === '222' && c.body!.body.requests.length === 5))

  // PageSpeed never borrows a Google token in this source: PAGESPEED_API_KEY only.
  const before = br.calls.length
  const psi = await (await post({ action: 'samplePsi' }, q, deps, brEnv)).json()
  assert.match(psi.lastPsi.error, /PAGESPEED_API_KEY/)
  assert.equal(br.calls.length, before)

  await post({ action: 'disconnect' }, q, deps, brEnv)
  assert.equal((await (await get('?view=source', q, deps, brEnv)).json()).active, null)
  assert.ok(db.sql.every((t) => !/^\s*delete/i.test(t)))
})

test('no-property state, my own sign-in: the card names the account, what it sees and the one step; Check again uses the saved token; switching never overwrites it', async () => {
  const { q, db } = fakeDb()
  const both = { ...env, BR_RCG_SEO_KEY: BR_KEY }
  // What Rob hit: a Google account connected directly that has no robertcgregory.com property.
  const sealed = sealSeoToken(SECRET_TOKEN, env)
  db.row = { google_email: 'rob@robertcgregory.com', creds_enc: sealed, site_url: null, sites: [], ga4_property_id: null, connected_by: OWNER, connected_at: new Date().toISOString(), snapshot: null, health: null, audit_overview: null, audit_report: null, engine: null, psi: null, desk: {} }
  const br = fakeBr()
  const src = await (await get('?view=source', q, { fetchImpl: br.fetchImpl }, both)).json()
  assert.deepEqual([src.active, src.google.state, src.google.active], ['google', 'no-property', true])
  assert.equal(src.google.headline, "Connected as rob@robertcgregory.com, but that account can't see robertcgregory.com in Search Console")
  assert.equal(src.google.sees, 'It sees no Search Console properties at all.')
  assert.match(src.google.fix, /Users and permissions, Add user, and add rob@robertcgregory\.com/)
  // Never a bare Connect: the active source's button is Check again, and Business Rocket is offered as a switch.
  assert.deepEqual(seoSourceButton('google', src.google, src.businessRocket), { label: 'Check again', do: 'recheck' })
  assert.deepEqual(seoSourceButton('business-rocket', src.businessRocket, src.google), { label: 'Switch to Business Rocket', do: 'connect' })
  assert.equal((await (await get('', q, {}, both)).json()).connected, true)

  // An account that sees other sites: they are listed.
  db.row = { ...db.row, sites: ['sc-domain:auraflux.co', 'https://example.org/'] }
  const other = await (await get('?view=source', q, { fetchImpl: br.fetchImpl }, both)).json()
  assert.equal(other.google.sees, 'It sees 2 other properties: sc-domain:auraflux.co, https://example.org/.')

  // Check again: the saved token lists the properties anew (no consent). Once the property is there it is picked and pulled.
  let hasSite = false
  const google = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input)
    const send = (j: unknown) => new Response(JSON.stringify(j), { status: 200, headers: { 'content-type': 'application/json' } })
    if (url === 'https://oauth2.googleapis.com/token') {
      assert.match(String(init?.body), /grant_type=refresh_token/)
      return send({ access_token: 'direct-access' })
    }
    if (url.endsWith('/webmasters/v3/sites')) return send({ siteEntry: hasSite ? [{ siteUrl: 'sc-domain:robertcgregory.com', permissionLevel: 'siteOwner' }] : [] })
    if (url.includes('/accountSummaries')) return send({ accountSummaries: [] })
    if (url.includes('userinfo')) return send({ email: 'rob@robertcgregory.com' })
    if (url.endsWith('/searchAnalytics/query')) return send({ rows: [{ keys: ['rob gregory', 'https://robertcgregory.com/'], clicks: 1, impressions: 9, ctr: 0.1, position: 4 }] })
    if (url.endsWith('/sitemaps')) return send({ sitemap: [] })
    if (url.includes('urlInspection')) return send({ inspectionResult: { indexStatusResult: {} } })
    if (url.startsWith('https://robertcgregory.com/')) return new Response('<html></html>', { status: 200 })
    throw new Error(`unexpected ${url}`)
  }) as typeof fetch
  assert.equal((await post({ action: 'recheck' }, q, { fetchImpl: google }, both)).status, 200)
  assert.equal((await (await get('?view=source', q, { fetchImpl: br.fetchImpl }, both)).json()).google.state, 'no-property')
  hasSite = true
  const fixed = await (await post({ action: 'recheck' }, q, { fetchImpl: google }, both)).json()
  assert.deepEqual([fixed.connected, fixed.siteUrl, fixed.via], [true, 'sc-domain:robertcgregory.com', 'google'])
  assert.equal(db.row!.creds_enc, sealed)

  // Switching to Business Rocket is my click, and my own sealed token stays exactly as it was.
  assert.equal((await post({ action: 'connect', source: 'business-rocket' }, q, { fetchImpl: br.fetchImpl }, both)).status, 200)
  assert.equal(db.row!.creds_enc, sealed)
  assert.equal(db.row!.google_email, BR_ACCOUNT)
  const onBr = await (await get('?view=source', q, { fetchImpl: br.fetchImpl }, both)).json()
  assert.deepEqual([onBr.active, onBr.businessRocket.state, onBr.google.state, onBr.google.hasToken], ['business-rocket', 'connected', 'ready', true])
  assert.deepEqual(seoSourceButton('google', onBr.google, onBr.businessRocket), { label: 'Use my Google sign-in', do: 'useDirect' })
  // And back, with the saved token, no consent.
  const back = await (await post({ action: 'useDirect' }, q, { fetchImpl: google }, both)).json()
  assert.deepEqual([back.via, back.email, back.siteUrl], ['google', 'rob@robertcgregory.com', 'sc-domain:robertcgregory.com'])
  assert.equal(db.row!.creds_enc, sealed)
  assert.equal((await post({ action: 'useDirect' }, fakeDb().q, {}, both)).status, 400)
})

test('no-property state, Business Rocket: the card names its account, a count only, and the one step; nothing is saved; a refused key names the key', async () => {
  const { q, db } = fakeDb()
  const no = fakeBr({ reachable: false })
  const src = await (await get('?view=source', q, { fetchImpl: no.fetchImpl }, brEnv)).json()
  assert.deepEqual([src.active, src.businessRocket.state, src.businessRocket.visibleProperties], [null, 'no-property', 3])
  assert.equal(src.businessRocket.headline, `Connected as ${BR_ACCOUNT}, but that account can't see robertcgregory.com in Search Console`)
  assert.equal(src.businessRocket.sees, "It sees 3 other properties (Business Rocket's own and its clients').")
  assert.match(src.businessRocket.fix, /Users and permissions, Add user, and add robert@businessrocket\.ai/)
  // It is not offered as a source until it can see my site.
  assert.equal(seoSourceButton('business-rocket', src.businessRocket, src.google), null)
  const res = await post({ action: 'connect', source: 'business-rocket' }, q, { fetchImpl: no.fetchImpl }, brEnv)
  assert.equal(res.status, 502)
  assert.match((await res.json()).error, /add robert@businessrocket\.ai as a user/)
  assert.equal(db.row, null)

  const refused = fakeBr({ status: 401 })
  const r401 = await (await get('?view=source', q, { fetchImpl: refused.fetchImpl }, brEnv)).json()
  assert.equal(r401.businessRocket.state, 'error')
  assert.match(r401.businessRocket.missing[0], /BR_RCG_SEO_KEY must be the same value here and on the Business Rocket project/)
  assert.ok(!JSON.stringify(r401).includes(BR_KEY))
  assert.deepEqual(seoSourceButton('business-rocket', r401.businessRocket, r401.google), { label: 'Check again', do: 'recheck' })
  const gone = fakeBr({ status: 404 })
  assert.match((await (await get('?view=source', q, { fetchImpl: gone.fetchImpl }, brEnv)).json()).businessRocket.missing[0], /does not have the SEO Google endpoint yet/)

  // Search Console alone still connects; Traffic says why it is empty.
  const noGa4 = fakeBr({ ga4: false })
  const out = await (await post({ action: 'connect', source: 'business-rocket' }, q, { fetchImpl: noGa4.fetchImpl }, brEnv)).json()
  assert.match(decodeURIComponent(out.url), /seo_note=.*Traffic\+stays\+empty/)
  assert.equal(db.row!.ga4_property_id, null)
  assert.match((await (await post({ action: 'pull_ga4' }, q, { fetchImpl: noGa4.fetchImpl }, brEnv)).json()).error, /Viewer access/)
  const card = await (await get('?view=source', q, { fetchImpl: noGa4.fetchImpl }, brEnv)).json()
  assert.match(card.businessRocket.note, /Traffic is empty/)
  assert.deepEqual(seoSourceButton('business-rocket', card.businessRocket, card.google), { label: 'Check again', do: 'recheck' })
})

test('through Business Rocket: only the listed reads become operations; a write or any other Google call is refused before anything is sent', async () => {
  const site = 'https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Arobertcgregory.com'
  assert.deepEqual(brSeoOperation(`${site}/sitemaps`, 'GET', null), { op: 'gsc_sitemaps', params: { siteUrl: 'sc-domain:robertcgregory.com' } })
  assert.equal(brSeoOperation(`${site}/sitemaps/${encodeURIComponent('https://robertcgregory.com/sitemap.xml')}`, 'PUT', null), null)
  assert.equal(brSeoOperation(`${site}/sitemaps`, 'DELETE', null), null)
  assert.equal(brSeoOperation('https://www.googleapis.com/webmasters/v3/sites', 'GET', null), null)
  assert.equal(brSeoOperation('https://indexing.googleapis.com/v3/urlNotifications:publish', 'POST', {}), null)

  const br = fakeBr()
  const f = brSeoFetch({ env: brEnv, fetchImpl: br.fetchImpl })
  const put = await f(`${site}/sitemaps/${encodeURIComponent('https://robertcgregory.com/sitemap.xml')}`, { method: 'PUT', headers: { authorization: `Bearer ${SEO_BR_NO_TOKEN}` } })
  assert.equal(put.status, 403)
  assert.equal((await f('https://oauth2.googleapis.com/token', { method: 'POST', body: 'x=1' })).status, 403)
  assert.equal((await f('https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=x')).status, 403)
  assert.equal(br.calls.length, 0)
  // My own site still goes straight out; a Google read comes back with Google's own status and body.
  assert.equal((await f('https://robertcgregory.com/about')).status, 200)
  const read = await f(`${site}/sitemaps`, { headers: { authorization: `Bearer ${SEO_BR_NO_TOKEN}` } })
  assert.equal(read.status, 200)
  assert.equal(((await read.json()) as { sitemap: unknown[] }).sitemap.length, 1)
  assert.deepEqual(br.calls.map((c) => c.op || c.url), ['https://robertcgregory.com/about', 'gsc_sitemaps'])
})

test('Health: the SEO Google row follows the saved source; one connected source is OK and never an alert', async () => {
  const site = 'sc-domain:robertcgregory.com'
  const direct = seoGoogleCheck({ via: 'google', siteUrl: site, email: 'rob@robertcgregory.com' }, {})
  assert.equal(direct.ok, true)
  assert.match(direct.detail, /^Search Console is connected through my own Google sign-in as rob@robertcgregory\.com \(sc-domain:robertcgregory\.com\)\./)
  assert.match(direct.detail, /optional backup source\. It is not set, and I do not need it\./)
  assert.doesNotMatch(direct.detail, /no Search Console|Missing/)
  assert.match(seoGoogleCheck({ via: 'google', siteUrl: site, email: null }, brEnv).detail, /Business Rocket is also set up as a backup source\./)
  const viaBr = seoGoogleCheck({ via: 'business-rocket', siteUrl: site, email: 'robert@businessrocket.ai' }, brEnv)
  assert.equal(viaBr.ok, true)
  assert.match(viaBr.detail, /^Search Console is connected through Business Rocket/)
  assert.ok(!viaBr.detail.includes(BR_KEY))
  // Not OK only when no source can serve the desk, each with its one step.
  const none = seoGoogleCheck({ via: null, siteUrl: null, email: null }, {})
  assert.equal(none.ok, false)
  assert.match(none.detail, /Neither source is connected.*One step: open SEO and press Connect Google\.$/)
  assert.match(seoGoogleCheck({ via: 'google', siteUrl: null, email: 'rob@robertcgregory.com' }, {}).detail, /no robertcgregory\.com property is picked.*One step:/)
  const brNoKey = seoGoogleCheck({ via: 'business-rocket', siteUrl: site, email: null }, { BR_RCG_SEO_KEY: 'short' })
  assert.equal(brNoKey.ok, false)
  assert.match(brNoKey.detail, /BR_RCG_SEO_KEY is not set/)
  // The settings list no longer has an env-only row that can contradict the desk.
  assert.equal(rcgSettingsChecks({}).some((c) => c.id === 'seo-google'), false)
  // Alerts: the row never raises one of its own (as before); connected through my own sign-in with no BR key is simply OK.
  assert.deepEqual(healthNotifications(null, [direct]), [])
  assert.deepEqual(healthNotifications(null, [none, brNoKey]), [])
  const unread = seoGoogleCheck(null, {})
  assert.deepEqual([unread.ok, unread.optional], [false, true])
  assert.deepEqual(healthNotifications(null, [unread]), [])
  // From the saved row: rcgTableChecks reads rcg.seo_workspace as it is now.
  const q = (async (text: string, params: unknown[] = []) => {
    if (/to_regclass\(\$1\) is not null/.test(text) || /has_table_privilege/.test(text)) return { rows: [{ present: true, s: true, i: true, u: true }] }
    if (/from rcg\.seo_workspace/.test(text)) return { rows: [{ google_email: 'rob@robertcgregory.com', connected: true, linked: true, site_url: site, sites: [site], ga4_property_id: '567247648', desk: {} }] }
    if (/unnest\(\$1::text\[\]\)/.test(text)) return { rows: (params[0] as string[]).map((name) => ({ name, present: true, rights: 'select,insert,update' })) }
    return { rows: [] }
  }) as Parameters<typeof rcgTableChecks>[0]
  const live = (await rcgTableChecks(q, {})).find((c) => c.id === 'seo-google')!
  assert.equal(live.ok, true)
  assert.match(live.detail, /through my own Google sign-in/)
})
