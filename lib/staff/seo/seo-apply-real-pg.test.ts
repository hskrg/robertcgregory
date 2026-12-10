/**
 * PLAT-1097: RCG's SEO change loop through the REAL cron routes (app/api/cron/seo-apply and app/api/cron/seo-pr-lane,
 * Bearer CRON_SECRET) on a real throwaway Postgres: db/plat-862-rcg-seo.sql, db/rcg_blog_posts.sql and
 * db/plat-1097-rcg-seo-changes.sql applied to a fresh database, the routes' own pool connecting as rcg_staff.
 *
 * Faked (no real call leaves the test): the live site (global fetch), Gemini (the generateContent answer: final QA,
 * proposer and PR QA), GitHub (api.github.com over a fixture tree holding the REAL lib/site/pages.ts and vercel.json,
 * with branches, pulls, statuses, comments, GET /user and a sha-pinned merge), the screenshots (a recorder) and the
 * board (a recorder). The live blog page head is the REAL app/blog/[slug]/page.tsx generateMetadata and its body the
 * REAL BlogPostView, both reading the post from the database; a hub page renders the title and description of the
 * lib/site/pages.ts in the deployed commit. The clock is node:test's Date mock.
 *
 * On main these fail by assertion: there is no seo-apply or seo-pr-lane route and no rcg.seo_changes migration.
 * Runs only when TEST_DATABASE_URL is a local superuser URL (lib/test/safe-test-db). Creates its own database.
 */
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test, { after, afterEach, before, beforeEach, mock } from 'node:test'
import '../../../test/react-global'
import { NextRequest } from 'next/server'
import pg from 'pg'
import { skipUnlessSafeTestDb, testDatabaseUrl } from '@/lib/test/safe-test-db'

const safe = skipUnlessSafeTestDb()
const admin = safe ? '' : testDatabaseUrl()
const isLocal = (u: string) => {
  try {
    return ['127.0.0.1', 'localhost'].includes(new URL(u).hostname)
  } catch {
    return false
  }
}
const skip = safe || (!isLocal(admin) ? 'refusing non-local database' : false)
const DB = `rcg_seo1097_${process.pid}`
const ROOT = join(import.meta.dirname, '..', '..', '..')
const withDb = (u: string, db: string, role?: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  if (role) x.searchParams.set('options', `-c role=${role}`)
  return x.toString()
}
const CRON = 'cron-secret-1097'
const ORIGIN = 'https://robertcgregory.com'
const TOUCHED = ['CRON_SECRET', 'RCG_DATABASE_URL', 'SEO_PRODUCTION_ENABLED', 'SEO_SITE_WRITES_PAUSED', 'GEMINI_API_KEY', 'SEO_PR_GITHUB_TOKEN', 'HSKRG_AGENT_API_KEY']
const saved: Record<string, string | undefined> = Object.fromEntries(TOUCHED.map((k) => [k, process.env[k]]))
const realFetch = globalThis.fetch

let owner: pg.Client

// ---------------------------------------------------------------------------------------------- fake GitHub
const REPO = 'hskrg/robertcgregory'
const PAGES = 'lib/site/pages.ts'
type Pull = { number: number; html_url: string; state: 'open' | 'closed'; merged: boolean; merge_commit_sha: string | null; head: { ref: string; sha: string }; base: { ref: string; sha?: string }; title: string; body: string }
const gh = {
  snapshots: new Map<string, Record<string, string>>(),
  branches: new Map<string, string>(),
  pulls: [] as Pull[],
  writes: [] as Array<{ branch: string; path: string; content: string }>,
  deploys: new Map<string, string>(),
  statuses: new Map<string, Array<{ context: string; state: string }>>(),
  comments: new Map<number, Array<{ user: { login: string }; body: string }>>(),
  merges: [] as Array<{ number: number; sha: string; method: string }>,
  calls: [] as string[],
  seq: 0,
  deployed: '',
  reset(files: Record<string, string>) {
    this.snapshots.clear()
    this.branches.clear()
    this.pulls = []
    this.writes = []
    this.deploys.clear()
    this.statuses.clear()
    this.comments.clear()
    this.merges = []
    this.calls = []
    const sha = this.nextSha()
    this.snapshots.set(sha, { ...files })
    this.branches.set('main', sha)
    this.deployed = sha
  },
  nextSha() {
    this.seq += 1
    return `beef${String(this.seq).padStart(36, '0')}`
  },
  merge(n: number) {
    const p = this.pulls.find((x) => x.number === n)!
    const sha = this.nextSha()
    this.snapshots.set(sha, { ...this.snapshots.get(this.branches.get(p.head.ref)!)! })
    this.branches.set('main', sha)
    p.state = 'closed'
    p.merged = true
    p.merge_commit_sha = sha
    return sha
  },
}
const j = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

async function githubApi(u: URL, init?: RequestInit): Promise<Response> {
  const method = (init?.method || 'GET').toUpperCase()
  const path = decodeURIComponent(u.pathname)
  gh.calls.push(`${method} ${path}`)
  if (String((init?.headers as Record<string, string> | undefined)?.Authorization || '') !== `Bearer ${process.env.SEO_PR_GITHUB_TOKEN}`) return j({ message: 'Bad credentials' }, 401)
  if (path === '/user') return j({ login: 'hskrg-seo-bot' })
  const pre = `/repos/${REPO}`
  if (!path.startsWith(pre)) return j({}, 404)
  const p = path.slice(pre.length)
  const body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {}
  let m: RegExpExecArray | null
  if ((m = /^\/pulls\/(\d+)\/merge$/.exec(p))) {
    const n = Number(m[1])
    gh.merges.push({ number: n, sha: String(body.sha), method: String(body.merge_method) })
    const x = gh.pulls.find((y) => y.number === n)
    if (!x || x.state !== 'open' || gh.branches.get(x.head.ref) !== body.sha) return j({ message: 'Head branch was modified.' }, 409)
    return j({ merged: true, sha: gh.merge(n) })
  }
  if ((m = /^\/git\/ref\/heads\/(.+)$/.exec(p))) {
    const sha = gh.branches.get(m[1])
    return sha ? j({ object: { sha } }) : j({}, 404)
  }
  if (method === 'POST' && p === '/git/refs') {
    gh.branches.set(String(body.ref).replace('refs/heads/', ''), String(body.sha))
    return j({}, 201)
  }
  if ((m = /^\/contents\/(.+)$/.exec(p))) {
    const file = m[1]
    if (method === 'GET') {
      const ref = u.searchParams.get('ref') || 'main'
      const snap = gh.snapshots.get(gh.branches.get(ref) ?? ref)
      if (!snap || !(file in snap)) return j({}, 404)
      return j({ type: 'file', encoding: 'base64', content: Buffer.from(snap[file], 'utf8').toString('base64'), sha: `blob-${file}` })
    }
    const branch = String(body.branch)
    const sha = gh.nextSha()
    const content = Buffer.from(String(body.content), 'base64').toString('utf8')
    gh.snapshots.set(sha, { ...gh.snapshots.get(gh.branches.get(branch)!)!, [file]: content })
    gh.branches.set(branch, sha)
    gh.writes.push({ branch, path: file, content })
    return j({ commit: { sha } })
  }
  const view = (x: Pull) => ({ ...x, head: { ...x.head, sha: gh.branches.get(x.head.ref) ?? x.head.sha } })
  if (p === '/pulls' && method === 'POST') {
    const n = gh.pulls.length + 1
    const pull: Pull = { number: n, html_url: `https://github.com/${REPO}/pull/${n}`, state: 'open', merged: false, merge_commit_sha: null, head: { ref: String(body.head), sha: gh.branches.get(String(body.head))! }, base: { ref: String(body.base), sha: gh.branches.get(String(body.base)) }, title: String(body.title), body: String(body.body) }
    gh.pulls.push(pull)
    return j(view(pull), 201)
  }
  if (p === '/pulls' && method === 'GET') return j(gh.pulls.filter((x) => x.head.ref === String(u.searchParams.get('head') || '').split(':')[1]).map(view))
  if ((m = /^\/pulls\/(\d+)$/.exec(p))) {
    const x = gh.pulls.find((y) => y.number === Number(m![1]))
    return x ? j(view(x)) : j({}, 404)
  }
  if ((m = /^\/pulls\/(\d+)\/files$/.exec(p))) {
    const x = gh.pulls.find((y) => y.number === Number(m![1]))
    return j(x ? [...new Set(gh.writes.filter((w) => w.branch === x.head.ref).map((w) => w.path))].map((filename) => ({ filename })) : [])
  }
  if ((m = /^\/issues\/(\d+)\/comments$/.exec(p))) {
    const n = Number(m[1])
    if (method === 'POST') {
      gh.comments.set(n, [...(gh.comments.get(n) ?? []), { user: { login: 'hskrg-seo-bot' }, body: String(body.body) }])
      return j({}, 201)
    }
    return j(gh.comments.get(n) ?? [])
  }
  if (/\/check-runs$/.test(p)) return j({ message: 'Resource not accessible' }, 403)
  if ((m = /^\/commits\/([^/]+)\/status$/.exec(p))) {
    const list = gh.statuses.get(m[1]) ?? []
    return j({ state: !list.length ? 'pending' : list.every((x) => x.state === 'success') ? 'success' : 'failure', statuses: list })
  }
  if (p === '/deployments') {
    const sha = String(u.searchParams.get('sha'))
    return j(gh.deploys.has(sha) ? [{ id: 1 }] : [])
  }
  if (/^\/deployments\/1\/statuses$/.test(p)) return j([{ state: [...gh.deploys.values()].at(-1) }])
  return j({}, 404)
}

// ------------------------------------------------------------------------------------------ the site and Gemini
const QA_PASS = { matchesIntent: true, readsNaturally: true, noInventedClaims: true, correctBrand: true, noWrongBranding: true, renders: true, snippetFit: true, reasons: {} }
const live = { proposal: '', staleTitle: new Map<string, string>() }
const gemini: string[] = []
const siteFetches: string[] = []
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** /blog/<slug> exactly as RCG renders it: generateMetadata for the head (layout template), BlogPostView for the body. */
async function renderBlog(slug: string): Promise<string | null> {
  const page = (await import('../../../app/blog/[slug]/page')) as { generateMetadata: (p: { params: Promise<{ slug: string }> }) => Promise<{ title?: unknown; description?: string | null; alternates?: { canonical?: unknown } | null }> }
  const { livePost } = await import('@/lib/blog/public')
  const post = await livePost(slug)
  if (!post) return null
  const meta = await page.generateMetadata({ params: Promise.resolve({ slug }) })
  const t = meta.title
  const title = typeof t === 'string' ? `${t} · Rob Gregory` : String((t as { absolute?: string } | undefined)?.absolute ?? '')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { createElement } = await import('react')
  const { BlogPostView } = await import('@/components/site/views/blog-post-view')
  const body = renderToStaticMarkup(createElement(BlogPostView, { post }))
  return `<!doctype html><html><head><title>${esc(live.staleTitle.get(slug) ?? title)}</title><meta name="description" content="${esc(String(meta.description || ''))}"><link rel="canonical" href="${esc(String(meta.alternates?.canonical || ''))}"></head><body>${body}</body></html>`
}

/** A hub page from the lib/site/pages.ts of the deployed commit (hubMetadata: title through the layout template). */
function renderHub(path: string): string | null {
  const key = ({ '/platforms': 'stack', '/ai-training': 'aiTraining', '/ugc-work': 'ugc', '/about': 'about' } as Record<string, string>)[path]
  if (!key) return null
  const src = gh.snapshots.get(gh.deployed)![PAGES]
  const block = src.slice(src.indexOf(`  ${key}: {`), src.indexOf('\n  },', src.indexOf(`  ${key}: {`)))
  const lit = (prop: string) => /^'(.*)'$/.exec((new RegExp(`\\n\\s+${prop}:\\s*('(?:[^'\\\\]|\\\\.)*')`).exec(block) || [])[1] || '')?.[1] ?? ''
  return `<!doctype html><html><head><title>${esc(`${lit('title')} · Rob Gregory`)}</title><meta name="description" content="${esc(lit('description'))}"><link rel="canonical" href="${ORIGIN}${path}"></head><body><h1>${esc(lit('h1'))}</h1><p>Words about the page.</p></body></html>`
}

function fakeWorld() {
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
    const u = new URL(url)
    if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return realFetch(input as string, init)
    if (u.hostname === 'api.github.com') return githubApi(u, init)
    if (u.hostname === 'generativelanguage.googleapis.com') {
      const prompt = String(init?.body || '')
      if (prompt.includes('seo-propose/v1')) {
        gemini.push('propose')
        return j({ candidates: [{ content: { parts: [{ text: JSON.stringify({ value: live.proposal }) }] } }] })
      }
      if (prompt.includes('seo-pr-qa/v1')) {
        gemini.push('pr-qa')
        return j({ candidates: [{ content: { parts: [{ text: JSON.stringify({ verdict: 'PASS', summary: 'exactly the approved field', must_fix: [] }) }] } }] })
      }
      gemini.push('final-qa')
      return j({ candidates: [{ content: { parts: [{ text: JSON.stringify(QA_PASS) }] } }] })
    }
    if (u.hostname === 'robertcgregory.com') {
      siteFetches.push(`${u.pathname}${u.search}`)
      if (u.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\n', { status: 200 })
      if (u.pathname === '/sitemap.xml') return new Response(`<urlset><url><loc>${ORIGIN}/</loc></url><url><loc>${ORIGIN}/platforms</loc></url></urlset>`, { status: 200 })
      const b = /^\/blog\/([a-z0-9-]+)\/?$/.exec(u.pathname)
      const html = b ? await renderBlog(b[1]) : renderHub(u.pathname.replace(/\/+$/, '') || '/')
      return html ? new Response(html, { status: 200, headers: { 'content-type': 'text/html' } }) : new Response('not found', { status: 404 })
    }
    return j({ error: 'not in this test' }, 404)
  }) as typeof fetch
}

// ------------------------------------------------------------------------------------------------------- helpers
type Mods = {
  applyRoute: { GET: (r: NextRequest) => Promise<Response> }
  prRoute: { GET: (r: NextRequest) => Promise<Response> }
  cron: { seoApplyRuntime: { screenshotter: () => Promise<unknown> } }
  cards: { seoChangeCardDeps: { file: (c: { id: string; title: string }) => Promise<unknown> } }
}
async function load(): Promise<Mods> {
  const imp = async (p: string) => {
    try {
      return await import(p)
    } catch {
      return null
    }
  }
  const applyRoute = await imp('../../../app/api/cron/seo-apply/route')
  const prRoute = await imp('../../../app/api/cron/seo-pr-lane/route')
  const cron = await imp('./apply-cron')
  const cards = await imp('./cards')
  assert.ok(applyRoute && prRoute && cron && cards, 'the RCG seo-apply and seo-pr-lane cron routes exist (PLAT-1097)')
  assert.ok(existsSync(join(ROOT, 'db', 'plat-1097-rcg-seo-changes.sql')), 'the rcg.seo_changes migration exists (db/plat-1097-rcg-seo-changes.sql)')
  return { applyRoute, prRoute, cron, cards } as Mods
}

const cards: Array<{ id: string; title: string }> = []
const shots: string[] = []
async function wire(m: Mods) {
  m.cards.seoChangeCardDeps.file = async (c) => void cards.push({ id: c.id, title: c.title })
  m.cron.seoApplyRuntime.screenshotter = async () => ({
    async capture(target: { kind: string; url?: string; baseUrl?: string }, viewports: ReadonlyArray<{ name: string }>) {
      shots.push(target.kind)
      return viewports.map((v) => ({ viewport: v.name, mimeType: 'image/png', base64: Buffer.from(`${target.kind}:${v.name}`).toString('base64') }))
    },
  })
}

async function call(route: { GET: (r: NextRequest) => Promise<Response> }, name: string) {
  const res = await route.GET(new NextRequest(`${ORIGIN}/api/cron/${name}`, { headers: { authorization: `Bearer ${CRON}` } }))
  return { status: res.status, body: (await res.json()) as Record<string, any> }
}

async function sql<T = Record<string, any>>(text: string, params: unknown[] = []): Promise<T[]> {
  const db = new pg.Client({ connectionString: withDb(admin, DB) })
  await db.connect()
  try {
    return (await db.query(text, params)).rows as T[]
  } finally {
    await db.end()
  }
}
const change = async (ticket: string) => (await sql(`select * from rcg.seo_changes where ticket_id = $1`, [ticket]))[0]
const postRow = async (slug: string) => (await sql(`select * from public.staff_referral_blog_posts where slug = $1`, [slug]))[0]

const SLUG = 'how-i-started-ai-training-work'
const BLOG_URL = `${ORIGIN}/blog/${SLUG}`
const NEW_TITLE = 'How I Started AI Training Work From Zero'
const NEW_DESC = 'How I started AI training work from zero. What screening looked like, how my first project ran, and what to expect from the hours.'
const HUB_TITLE = 'AI and UGC Platforms I Use · Rob Gregory'

/** The engine's tickets, the crawl's titles, Search Console rows and one live post. */
async function seed(tickets: Array<Record<string, unknown>>, body = 'I started with one AI training platform. See [my platforms](/stack) for the list.') {
  await sql('delete from rcg.seo_changes')
  await sql('delete from public.staff_referral_blog_posts')
  await sql('delete from rcg.seo_workspace')
  const queryPages = [
    { query: 'how i started ai training work', page: BLOG_URL, clicks: 4, impressions: 140, position: 8 },
    { query: 'ai and ugc platforms i use', page: `${ORIGIN}/platforms`, clicks: 3, impressions: 90, position: 9 },
    { query: 'my platforms', page: `${ORIGIN}/platforms`, clicks: 1, impressions: 30, position: 12 },
  ]
  const pages = [
    { url: `${ORIGIN}/`, title: 'Rob Gregory: AI training and UGC creator work' },
    { url: BLOG_URL, title: 'How I started AI training work · Rob Gregory' },
    { url: `${ORIGIN}/platforms`, title: 'Platforms I Use · Rob Gregory' },
  ]
  await sql(
    `insert into rcg.seo_workspace (workspace_id, snapshot, audit_report, engine, desk) values ('rob-referrals', $1::jsonb, $2::jsonb, $3::jsonb, '{}'::jsonb)`,
    [JSON.stringify({ queryPages, rows: [] }), JSON.stringify({ sitemapOrCrawled: pages }), JSON.stringify({ fixTickets: tickets })],
  )
  await sql(
    `insert into public.staff_referral_blog_posts (id, slug, title, post_date, category, excerpt, body_markdown, active, published_at, meta)
     values ('post-1', $1, 'How I started AI training work', '2026-12-01', 'AI training', 'How I started AI training work, step by step.', $2, true, now(), '{}'::jsonb)`,
    [SLUG, body],
  )
}

const ticket = (id: string, issueId: string, url: string, extra: Record<string, unknown> = {}) => ({ id, issueId, url, title: 'Fix', proposedFix: 'Fix it', status: 'open', createdAt: '2026-12-01T00:00:00.000Z', ...extra })

function setClock(at: Date) {
  mock.timers.reset()
  mock.timers.enable({ apis: ['Date'], now: at })
}
// Tuesday 2026-12-08 15:30 UTC = 10:30 New York: inside the change window.
const T0 = new Date(Date.UTC(2026, 11, 8, 15, 30))
const MIN = 60_000

before(async () => {
  if (skip) return
  owner = new pg.Client({ connectionString: admin })
  await owner.connect()
  await owner.query(`drop database if exists ${DB} with (force)`)
  await owner.query(`create database ${DB}`)
  const db = new pg.Client({ connectionString: withDb(admin, DB) })
  await db.connect()
  try {
    if (!(await db.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)).rowCount) await db.query('create role rcg_staff nologin')
    await db.query('create schema rcg; grant usage on schema rcg to rcg_staff; grant usage on schema public to rcg_staff')
    for (const f of ['plat-862-rcg-seo.sql', 'rcg_blog_posts.sql', 'plat-1097-rcg-seo-changes.sql']) {
      const p = join(ROOT, 'db', f)
      if (existsSync(p)) await db.query(readFileSync(p, 'utf8').replace(/^\s*--.*$/gm, ''))
    }
    // The approved brand kit (rcg.brand_kits view on prod): its proof is the only fact a change may state.
    await db.query(`create table rcg.brand_kits (id text, workspace_id text, status text, title text, inputs jsonb, followups jsonb, output_md text, output_json jsonb,
      yaml_tokens text, model text, created_by text, created_at timestamptz default now(), updated_at timestamptz default now(), approved_at timestamptz)`)
    await db.query(`insert into rcg.brand_kits (id, workspace_id, status, title, output_json, approved_at) values ('kit1', 'rob-referrals', 'approved', 'RCG', $1::jsonb, now())`, [
      JSON.stringify({ generation: { proof: ['Rob Gregory documents his own AI training and UGC creator work.'], offers: [] } }),
    ])
    await db.query('grant select on rcg.brand_kits to rcg_staff')
  } finally {
    await db.end()
  }
})

after(async () => {
  globalThis.fetch = realFetch
  mock.timers.reset()
  for (const k of TOUCHED) {
    if (saved[k] === undefined) delete process.env[k]
    else process.env[k] = saved[k]
  }
  if (skip) return
  const mod = (await import('../data/db')) as { endRcgPool?: () => Promise<void> }
  await mod.endRcgPool?.()
  await owner.query(`drop database if exists ${DB} with (force)`)
  await owner.end()
})

beforeEach(async () => {
  process.env.CRON_SECRET = CRON
  process.env.RCG_DATABASE_URL = withDb(admin, DB, 'rcg_staff')
  process.env.SEO_PRODUCTION_ENABLED = 'true'
  process.env.SEO_SITE_WRITES_PAUSED = 'false'
  process.env.GEMINI_API_KEY = 'fake-gemini-1097'
  process.env.SEO_PR_GITHUB_TOKEN = 'fake-github-1097'
  delete process.env.HSKRG_AGENT_API_KEY
  cards.length = 0
  shots.length = 0
  gemini.length = 0
  siteFetches.length = 0
  live.proposal = ''
  live.staleTitle.clear()
  gh.reset({ [PAGES]: readFileSync(join(ROOT, PAGES), 'utf8'), 'vercel.json': readFileSync(join(ROOT, 'vercel.json'), 'utf8') })
  // Guarded: on main the vendored @hskrg/seo has no ./final-qa (the tests then fail on load()'s assertion).
  const fq = (await import('@hskrg/seo/final-qa').catch(() => null)) as { clearSeoFinalQaCache?: () => void } | null
  fq?.clearSeoFinalQaCache?.()
  fakeWorld()
  setClock(T0)
})

afterEach(() => {
  mock.timers.reset()
  globalThis.fetch = realFetch
})

// --------------------------------------------------------------------------------------------------------- tests

test('direct lane: a blog post title is approved by system:auto on its exact version, written once as a meta.seo override, and verified live at +10m', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed([ticket('t-title', 'title_too_short', BLOG_URL, { proposedValue: NEW_TITLE })])
  const r1 = await call(m.applyRoute, 'seo-apply')
  assert.equal(r1.status, 200, JSON.stringify(r1.body).slice(0, 400))
  assert.deepEqual(r1.body.approvals?.map((a: { outcome: string }) => a.outcome), ['approved'], JSON.stringify(r1.body).slice(0, 900))
  assert.deepEqual(r1.body.applies?.map((a: { outcome: string }) => a.outcome), ['written'])
  assert.deepEqual(gemini, ['final-qa'])
  assert.deepEqual(shots, ['url', 'html'], 'BEFORE = the live page, AFTER = the page with the field set')
  const row = await change('t-title')
  assert.equal(row.state, 'applied')
  assert.equal(row.before_value, 'How I started AI training work · Rob Gregory', 'before = the live rendered title')
  assert.equal(row.after_value, NEW_TITLE)
  assert.equal(row.preflight_record.status, 'passed')
  assert.equal(row.preflight_record.fingerprint, row.version_hash)
  assert.equal(row.qa_result.versionHash, row.version_hash)
  assert.deepEqual((await postRow(SLUG)).meta.seo, { title: NEW_TITLE }, 'one field written: meta.seo.title')

  setClock(new Date(T0.getTime() + 5 * MIN))
  assert.equal((await call(m.applyRoute, 'seo-apply')).body.verifies?.[0]?.outcome, 'waiting')
  setClock(new Date(T0.getTime() + 11 * MIN))
  siteFetches.length = 0
  const r2 = await call(m.applyRoute, 'seo-apply')
  assert.equal(r2.body.verifies?.[0]?.outcome, 'verified', JSON.stringify(r2.body.verifies))
  assert.equal((await change('t-title')).state, 'verified')
  assert.ok(siteFetches.some((f) => f.startsWith(`/blog/${SLUG}?_seo=`)), 'the verify fetch is cache-busted')
  assert.match((await renderBlog(SLUG)) || '', new RegExp(`<title>${NEW_TITLE}</title>`), 'the real page renders the new <title>')
  assert.equal(cards.length, 0)
})

test('direct lane: a ticket with no value gets one from the proposer (one Gemini call), then the same preflight, QA and write', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed([ticket('t-desc', 'meta_description_too_short', BLOG_URL)])
  live.proposal = NEW_DESC
  const r = await call(m.applyRoute, 'seo-apply')
  assert.deepEqual(r.body.approvals?.map((a: { outcome: string }) => a.outcome), ['approved'], JSON.stringify(r.body).slice(0, 900))
  assert.deepEqual(gemini, ['propose', 'final-qa'])
  assert.equal((await change('t-desc')).after_value, NEW_DESC)
  assert.deepEqual((await postRow(SLUG)).meta.seo, { meta_description: NEW_DESC })
})

test('direct lane: a redirecting link in a post body is swapped to its final URL, and the live post links there', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed([ticket('t-link', 'links_to_redirect', BLOG_URL, { href: '/stack', finalUrl: '/platforms' })])
  const r = await call(m.applyRoute, 'seo-apply')
  assert.deepEqual(r.body.applies?.map((a: { outcome: string }) => a.outcome), ['written'], JSON.stringify(r.body).slice(0, 900))
  assert.equal((await postRow(SLUG)).body_markdown, 'I started with one AI training platform. See [my platforms](/platforms) for the list.')
  setClock(new Date(T0.getTime() + 11 * MIN))
  const v = await call(m.applyRoute, 'seo-apply')
  assert.equal(v.body.verifies?.[0]?.outcome, 'verified', JSON.stringify(v.body.verifies))
})

test('direct lane: still not live at +10m, +1h and +6h: auto-undo from the snapshot and exactly 1 card', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed([ticket('t-stuck', 'title_too_short', BLOG_URL, { proposedValue: NEW_TITLE })])
  await call(m.applyRoute, 'seo-apply')
  assert.equal((await change('t-stuck')).state, 'applied')
  live.staleTitle.set(SLUG, 'How I started AI training work · Rob Gregory')
  for (const [min, want] of [
    [11, 'retry'],
    [61, 'retry'],
    [361, 'undone'],
  ] as const) {
    setClock(new Date(T0.getTime() + min * MIN))
    const r = await call(m.applyRoute, 'seo-apply')
    assert.equal(r.body.verifies?.[0]?.outcome, want, `+${min}m: ${JSON.stringify(r.body.verifies)}`)
  }
  assert.equal((await change('t-stuck')).state, 'undone')
  assert.deepEqual((await postRow(SLUG)).meta.seo, {}, 'the override is gone: the template title renders again')
  assert.equal(cards.length, 1)
})

test('switches: production off answers paused with no row written; site writes paused approves and writes nothing', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed([ticket('t-off', 'title_too_short', BLOG_URL, { proposedValue: NEW_TITLE })])
  for (const v of [undefined, 'TRUE']) {
    if (v === undefined) delete process.env.SEO_PRODUCTION_ENABLED
    else process.env.SEO_PRODUCTION_ENABLED = v
    const r = await call(m.applyRoute, 'seo-apply')
    assert.equal(r.body.paused, true)
    assert.equal((await sql('select count(*)::int as n from rcg.seo_changes'))[0].n, 0)
  }
  process.env.SEO_PRODUCTION_ENABLED = 'true'
  process.env.SEO_SITE_WRITES_PAUSED = 'true'
  const r = await call(m.applyRoute, 'seo-apply')
  assert.equal(r.body.paused, true)
  assert.deepEqual(r.body.approvals, [])
  assert.equal(gemini.length, 0)
  assert.equal((await change('t-off')).state, 'proposed')
  assert.deepEqual((await postRow(SLUG)).meta, {})
})

test('PR lane: a hub page title is approved, ONE bot PR edits only HUB_PAGES.stack.title, auto-merged at the head after Gemini PR QA, then deployed and verified', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed([ticket('t-hub', 'title_too_short', `${ORIGIN}/platforms`, { proposedValue: 'AI and UGC Platforms I Use' })])
  const r1 = await call(m.prRoute, 'seo-pr-lane')
  assert.equal(r1.status, 200, JSON.stringify(r1.body).slice(0, 400))
  assert.deepEqual(r1.body.approvals?.map((a: { outcome: string }) => a.outcome), ['approved'], JSON.stringify(r1.body).slice(0, 900))
  assert.deepEqual(r1.body.lane?.map((o: { action: string }) => o.action), ['pr_open'], JSON.stringify(r1.body.lane))
  assert.equal(gh.pulls.length, 1)
  assert.equal(gh.writes.length, 1)
  assert.equal(gh.writes[0].path, PAGES)
  const base = readFileSync(join(ROOT, PAGES), 'utf8')
  assert.equal(gh.writes[0].content, base.replace("    title: 'Platforms I Use',", "    title: 'AI and UGC Platforms I Use',"), 'exactly the stack.title literal changed')
  const row = await change('t-hub')
  assert.equal(row.state, 'pr_open')
  assert.equal(row.after_value, HUB_TITLE)
  const pr = gh.pulls[0]
  const head = gh.branches.get(pr.head.ref)!
  // Not green yet: nothing merges and Gemini PR QA is not asked.
  await call(m.prRoute, 'seo-pr-lane')
  assert.equal(gh.merges.length, 0)
  gh.statuses.set(head, [{ context: 'Vercel', state: 'success' }])
  const r2 = await call(m.prRoute, 'seo-pr-lane')
  assert.deepEqual(r2.body.lane?.map((o: { action: string }) => o.action), ['merged'], JSON.stringify(r2.body.lane))
  assert.deepEqual(gh.merges, [{ number: pr.number, sha: head, method: 'squash' }])
  assert.equal(gemini.filter((g) => g === 'pr-qa').length, 1)
  assert.ok((gh.comments.get(pr.number) ?? []).some((c) => c.user.login === 'hskrg-seo-bot' && c.body.includes(`head=${head} verdict=PASS`)))
  const merged = await change('t-hub')
  gh.deploys.set(merged.merge_sha, 'success')
  gh.deployed = merged.merge_sha
  await call(m.prRoute, 'seo-pr-lane')
  assert.equal((await change('t-hub')).state, 'deployed')
  setClock(new Date(T0.getTime() + 11 * MIN))
  await call(m.prRoute, 'seo-pr-lane')
  assert.equal((await change('t-hub')).state, 'verified')
  assert.ok(!gh.calls.some((c) => c.includes('/check-runs')), 'never the check-runs API')
})
