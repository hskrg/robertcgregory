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
import { openSeoToken, sealSeoToken } from './seo/crypto'
import { SEO_GOOGLE_SCOPES, newSeoState, readSeoState, seoConnectMissing } from './seo/google'
import { samplePageSpeed } from './seo/psi'
import { SESSION_COOKIE, signSession } from './session'

const root = join(import.meta.dirname, '..', '..')
const OWNER = 'rob@example.com'
const baseEnv = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: OWNER }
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
    if (t.startsWith('select google_email')) return { rows: db.row ? [{ ...db.row, creds_enc: undefined, connected: db.row.creds_enc != null }] : [] }
    const one = t.match(/^insert into rcg\.seo_workspace \(workspace_id, (\w+)\) values \(\$1, \$2::jsonb\)/)
    if (one) {
      db.row = { ...(db.row || blank()), [one[1]]: params[1] == null ? null : JSON.parse(String(params[1])) }
      return { rows: [] }
    }
    if (t.startsWith('insert into rcg.seo_workspace (workspace_id, google_email, creds_enc')) {
      db.row = { ...(db.row || blank()), google_email: params[1], creds_enc: params[2], site_url: params[3], sites: JSON.parse(String(params[4])), ga4_property_id: params[5], connected_by: params[6], connected_at: new Date().toISOString(), snapshot: null }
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
  assert.equal((await post({ action: 'pull' }, q, deps)).status, 200)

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
  const out = await samplePageSpeed({ url: 'https://robertcgregory.com/', state: { lastPsi: null, quotaBlockedUntil: null }, accessToken: null, env: {}, fetchImpl: (async () => (called++, new Response('{}'))) as typeof fetch })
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
