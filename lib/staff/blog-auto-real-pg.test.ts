/**
 * PLAT-1102 B5: RCG's automatic Blog desk through the REAL cron routes (app/api/cron/blog-write and
 * app/api/cron/blog-release, Bearer CRON_SECRET) on a real throwaway Postgres: db/plat-862-rcg-seo.sql,
 * db/rcg_blog_posts.sql and db/plat-1102-rcg-blog-pings.sql applied to a fresh database, the routes' own pool connecting
 * as rcg_staff.
 *
 * Faked at the HTTP layer (no real call leaves the test): the writer (api.openai.com chat completions, the shared
 * @hskrg/social/ai writeBlogPost), Gemini (generateContent: the blog final QA), IndexNow (api.indexnow.org) and the live
 * site (robertcgregory.com renders a post from the database only once it is live; the outside sources answer 200).
 * Board cards go to a recorder (rcgBlogAutoDeps.fileCard). The clock is node:test's Date mock.
 *
 * On main these fail by assertion: there is no blog-write or blog-release route (RCG has no writer and releases on read).
 * Runs only when TEST_DATABASE_URL is a local superuser URL (lib/test/safe-test-db). Creates its own database.
 */
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test, { after, afterEach, before, beforeEach, mock } from 'node:test'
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
const DB = `rcg_blog1102_${process.pid}`
const ROOT = join(import.meta.dirname, '..', '..')
const withDb = (u: string, db: string, role?: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  if (role) x.searchParams.set('options', `-c role=${role}`)
  return x.toString()
}
const CRON = 'cron-secret-1102'
const ORIGIN = 'https://robertcgregory.com'
const TOUCHED = ['CRON_SECRET', 'RCG_DATABASE_URL', 'BLOG_PRODUCTION_ENABLED', 'BLOG_PUBLISH_PAUSED', 'SEO_PRODUCTION_ENABLED', 'SEO_SITE_WRITES_PAUSED', 'SOCIAL_PRODUCTION_ENABLED', 'GEMINI_API_KEY', 'OPENAI_API_KEY', 'INDEXNOW_KEY', 'HSKRG_AGENT_API_KEY', 'RCG_BLOG_APPROVAL_MODE']
const saved: Record<string, string | undefined> = Object.fromEntries(TOUCHED.map((k) => [k, process.env[k]]))
const realFetch = globalThis.fetch
let owner: pg.Client

// ------------------------------------------------------------------------------------------- the writer's draft

const DIS = "I'm an independent micro1/Mercor referral partner and may earn a referral bonus."
const para = (t: string) =>
  `Project work in ${t} runs for weeks or months, and hours change as projects open and close. Read each listing, finish the assessment carefully, and keep notes on what reviewers ask for. People who do well treat every task like a small client job, ask clear questions, and track their own quality scores. Expect quiet weeks between projects and plan around them instead of counting on steady hours.`
const sec = (h: string, t: string, extra = '') => ({ heading: h, body: [para(t), para(`${t} reviews`), para(`${t} onboarding`), extra].filter(Boolean).join('\n\n') })
const TOPIC = 'how i started ai training work'
const DRAFT = {
  title: 'How I Started AI Training Work From Zero',
  seoDescription: 'How I started AI training work from zero: the assessment, my first project, and what to expect from the hours, step by step for new applicants.',
  excerpt: 'How I started AI training work from zero, step by step.',
  category: 'AI training',
  pillar: '',
  targetQuery: TOPIC,
  secondaryKeywords: 'assessment, project work',
  answer: `How I started AI training work: I applied to one platform, passed the assessment, and treated the first project as a trial. ${DIS}`,
  sections: [
    sec('Understand What AI Training Work Involves', 'AI training', '> Treat each project as temporary, and you will plan better.'),
    sec('Compare the Main Platforms Side by Side', 'platform comparison', '| Platform | Work type | Screening |\n| --- | --- | --- |\n| micro1 | Expert projects | AI interview |\n| Mercor | Expert projects | Interview and tests |'),
    sec('Prepare for the Assessment Step by Step', 'assessment prep'),
    sec('Succeed Once You Join a Project', 'project success', 'See the official help pages at [micro1 help](https://www.micro1.ai/faq) and [Mercor help](https://www.mercor.com/faq).'),
    sec('Set Clear Expectations for Hours and Length', 'expectations', 'More in [the blog](https://robertcgregory.com/blog), [my home page](https://robertcgregory.com/), [find projects](https://robertcgregory.com/find-projects) and [UGC work](https://robertcgregory.com/ugc-work).'),
    sec('Conclusion and next steps', 'next steps'),
  ],
  faq: [
    { question: 'How long do projects last?', answer: 'Most run for weeks or months, and some end early.' },
    { question: 'Are hours steady?', answer: 'No. Hours vary and work starts and stops.' },
    { question: 'Is there an assessment?', answer: 'Yes. Most platforms screen with tests or an AI interview.' },
    { question: 'Do I need a degree?', answer: 'Some expert projects ask for one. Check each listing.' },
  ],
  cta: { text: 'Read the AI training work guide', url: 'https://robertcgregory.com/ai-training' },
}

// ------------------------------------------------------------------------------------------------- fake world
const QA_PASS = { verdict: 'PASS', summary: 'Reads well and states only the kit facts.', must_fix: [] }
const world = {
  openai: 0,
  gemini: 0,
  qa: [QA_PASS] as Array<Record<string, unknown> | number>,
  indexnow: [] as string[][],
  site: [] as string[],
  gone: new Set<string>(),
}
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const j = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

/** robertcgregory.com/blog/<slug>: the post's title, only once it is live (the real public read, livePost). */
async function renderBlog(slug: string): Promise<string | null> {
  const { livePost } = await import('@/lib/blog/public')
  const post = await livePost(slug)
  if (!post) return null
  return `<!doctype html><html><head><title>${esc(post.seo?.title || `${post.title} · Rob Gregory`)}</title></head><body><h1>${esc(post.title)}</h1></body></html>`
}

function fakeWorld() {
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
    const u = new URL(url)
    if (!/^https?:$/.test(u.protocol) || u.hostname === 'localhost' || u.hostname === '127.0.0.1') return realFetch(input as RequestInfo, init)
    if (u.hostname === 'api.openai.com') {
      world.openai += 1
      return j({ choices: [{ message: { content: JSON.stringify(DRAFT) } }] })
    }
    if (u.hostname === 'generativelanguage.googleapis.com') {
      world.gemini += 1
      const a = world.qa[Math.min(world.gemini - 1, world.qa.length - 1)]
      if (typeof a === 'number') return j({ error: { message: 'quota' } }, a)
      return j({ candidates: [{ content: { parts: [{ text: JSON.stringify(a) }] } }] })
    }
    if (u.hostname === 'api.indexnow.org') {
      world.indexnow.push((JSON.parse(String(init?.body || '{}')) as { urlList?: string[] }).urlList || [])
      return new Response('', { status: 200 })
    }
    if (u.hostname === 'robertcgregory.com') {
      world.site.push(`${u.pathname}${u.search}`)
      const b = /^\/blog\/([a-z0-9-]+)\/?$/.exec(u.pathname)
      if (b) {
        const html = await renderBlog(b[1])
        return html ? new Response(html, { status: 200, headers: { 'content-type': 'text/html' } }) : new Response('not found', { status: 404 })
      }
      return new Response('<html><head><title>Rob Gregory</title></head><body><h1>Rob Gregory</h1></body></html>', { status: 200, headers: { 'content-type': 'text/html' } })
    }
    if (world.gone.has(`${u.origin}${u.pathname}`)) return new Response('gone', { status: 404 })
    return new Response('<html><body>ok</body></html>', { status: 200, headers: { 'content-type': 'text/html' } })
  }) as typeof fetch
}

// ----------------------------------------------------------------------------------------------------- helpers
type Route = { GET: (r: NextRequest) => Promise<Response> }
type Mods = { write: Route; release: Route; auto: { rcgBlogAutoDeps: { fileCard: (c: { marker: string; title: string }) => Promise<unknown> } } }
async function load(): Promise<Mods> {
  const imp = async (p: string) => {
    try {
      return await import(p)
    } catch {
      return null
    }
  }
  const write = await imp('../../app/api/cron/blog-write/route')
  const release = await imp('../../app/api/cron/blog-release/route')
  const auto = await imp('./blog-auto')
  assert.ok(write && release && auto, 'the RCG blog-write and blog-release cron routes exist (PLAT-1102 B5)')
  assert.ok(existsSync(join(ROOT, 'db', 'plat-1102-rcg-blog-pings.sql')), 'the IndexNow ledger migration exists (db/plat-1102-rcg-blog-pings.sql)')
  return { write, release, auto } as Mods
}

const cards: Array<{ marker: string; title: string }> = []
async function wire(m: Mods) {
  m.auto.rcgBlogAutoDeps.fileCard = async (c) => void cards.push({ marker: c.marker, title: c.title })
}

async function call(route: Route, name: string) {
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
const posts = () => sql(`select id, slug, title, active, scheduled_at, published_at, created_by, meta from public.staff_referral_blog_posts where removed_at is null order by created_at`)

async function seed() {
  await sql('delete from public.staff_referral_blog_posts')
  await sql('delete from public.staff_referral_blog_pings')
  await sql('delete from rcg.seo_workspace')
  const queryPages = [
    { query: TOPIC, page: `${ORIGIN}/`, clicks: 4, impressions: 140, position: 8 },
    { query: 'ai training', page: `${ORIGIN}/ai-training`, clicks: 1, impressions: 500, position: 12 },
  ]
  await sql(`insert into rcg.seo_workspace (workspace_id, snapshot, desk) values ('rob-referrals', $1::jsonb, '{}'::jsonb)`, [JSON.stringify({ queryPages, rows: [] })])
}

function setClock(at: Date) {
  mock.timers.reset()
  mock.timers.enable({ apis: ['Date'], now: at })
}
// Wednesday 2026-12-09 14:00 UTC; the next open Tuesday slot is 2026-12-15 09:30 New York (14:30 UTC).
const T0 = new Date(Date.UTC(2026, 11, 9, 14, 0))
const SLOT = Date.UTC(2026, 11, 15, 14, 30)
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
    for (const f of ['plat-862-rcg-seo.sql', 'rcg_blog_posts.sql', 'plat-1102-rcg-blog-pings.sql']) {
      const p = join(ROOT, 'db', f)
      if (existsSync(p)) await db.query(readFileSync(p, 'utf8').replace(/^\s*--.*$/gm, ''))
    }
    await db.query(`create table rcg.brand_kits (id text, workspace_id text, status text, title text, inputs jsonb, followups jsonb, output_md text, output_json jsonb,
      yaml_tokens text, model text, created_by text, created_at timestamptz default now(), updated_at timestamptz default now(), approved_at timestamptz)`)
    await db.query(`insert into rcg.brand_kits (id, workspace_id, status, title, output_json, approved_at) values ('kit1', 'rob-referrals', 'approved', 'RCG', $1::jsonb, now())`, [
      JSON.stringify({ positioning: { statement: 'Rob Gregory documents his own AI training and UGC creator work.' }, generation: { proof: ['Rob Gregory documents his own AI training and UGC creator work.'], offers: [] } }),
    ])
    await db.query('grant select on rcg.brand_kits to rcg_staff')
    // The table the ledger needs exists only when the migration ran.
    if (!existsSync(join(ROOT, 'db', 'plat-1102-rcg-blog-pings.sql'))) await db.query('create table if not exists public.staff_referral_blog_pings (kind text, url text, day date, sent boolean, primary key (kind, url, day))')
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
  const mod = (await import('./data/db')) as { endRcgPool?: () => Promise<void> }
  await mod.endRcgPool?.()
  await owner.query(`drop database if exists ${DB} with (force)`)
  await owner.end()
})

beforeEach(async () => {
  process.env.CRON_SECRET = CRON
  process.env.RCG_DATABASE_URL = withDb(admin, DB, 'rcg_staff')
  process.env.BLOG_PRODUCTION_ENABLED = 'true'
  process.env.BLOG_PUBLISH_PAUSED = 'false'
  process.env.SEO_PRODUCTION_ENABLED = 'true'
  process.env.SEO_SITE_WRITES_PAUSED = 'false'
  process.env.SOCIAL_PRODUCTION_ENABLED = 'true'
  process.env.GEMINI_API_KEY = 'fake-gemini-1102'
  process.env.OPENAI_API_KEY = 'fake-openai-1102'
  process.env.INDEXNOW_KEY = '0123456789abcdef0123456789abcdef'
  delete process.env.HSKRG_AGENT_API_KEY
  delete process.env.RCG_BLOG_APPROVAL_MODE
  cards.length = 0
  world.openai = 0
  world.gemini = 0
  world.qa = [QA_PASS]
  world.indexnow = []
  world.site = []
  world.gone.clear()
  fakeWorld()
  setClock(T0)
})

afterEach(() => {
  mock.timers.reset()
  globalThis.fetch = realFetch
})

// --------------------------------------------------------------------------------------------------------- tests

test('blog-write: the writer drafts a post from RCG’s own Search Console query; preflight with the ladder; Gemini QA PASS on the exact version; approved by system:auto onto the next Tuesday slot. Not live until the release cron', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed()
  const r = await call(m.write, 'blog-write')
  assert.equal(r.status, 200, JSON.stringify(r.body).slice(0, 400))
  assert.ok(r.body.written, JSON.stringify(r.body).slice(0, 900))
  assert.equal(world.openai, 1, 'one writer call')
  assert.equal(world.gemini, 1, 'one Gemini final QA call')
  assert.deepEqual(r.body.approvals.map((a: { outcome: string }) => a.outcome.split(':')[0]), ['approved'], JSON.stringify(r.body.approvals))
  const [p] = await posts()
  assert.equal(p.created_by, 'system:auto')
  assert.equal(p.meta.targetQuery, TOPIC, 'the topic is the Search Console query')
  assert.equal(p.meta.auto.state, 'approved')
  assert.equal(p.meta.auto.by, 'system:auto')
  assert.equal(p.meta.auto.qa.status, 'passed')
  assert.equal(p.meta.preflight.status, 'passed')
  assert.equal(p.meta.auto.qa.versionHash, p.meta.preflight.fingerprint, 'QA bound to the exact preflight version')
  assert.equal(p.active, false)
  assert.equal(new Date(p.scheduled_at).getTime(), SLOT, 'the next open Tuesday 9:30 New York')
  assert.doesNotMatch(String(p.meta.featuredImage || '') + JSON.stringify(p), /\b[Ww]e\b|\bour\b/, 'first person singular')
  assert.equal(cards.length, 0)
  // Same day: no second draft, no model call.
  const again = await call(m.write, 'blog-write')
  assert.match(String(again.body.skipped), /last week/)
  assert.equal(world.openai, 1)
  // No release on read: the public read does not show the post even after its slot.
  setClock(new Date(SLOT + MIN))
  const { livePosts } = await import('@/lib/blog/public')
  assert.deepEqual(await livePosts(), [], 'a due slot is not live until the release cron re-checks it')
})

test('blog-release: at the slot the release-time re-check passes, the post goes live, IndexNow is pinged once (ledger), and the live verify at +10m confirms it', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed()
  await call(m.write, 'blog-write')
  const [p] = await posts()
  const geminiBefore = world.gemini
  setClock(new Date(SLOT - MIN))
  assert.deepEqual((await call(m.release, 'blog-release')).body.released, [], 'not before the slot')
  setClock(new Date(SLOT + MIN))
  const r = await call(m.release, 'blog-release')
  assert.deepEqual(r.body.released, [p.id], JSON.stringify(r.body).slice(0, 600))
  assert.equal(world.gemini, geminiBefore, 'the stored QA PASS on this exact version is reused, no new call')
  assert.deepEqual(world.indexnow, [[`${ORIGIN}/blog/${p.slug}`, `${ORIGIN}/blog`]])
  const [live] = await posts()
  assert.equal(live.active, true)
  assert.equal(live.meta.auto.state, 'published')
  // A second run the same day: nothing more to release, no second ping.
  await call(m.release, 'blog-release')
  assert.equal(world.indexnow.length, 1)
  setClock(new Date(SLOT + 12 * MIN))
  const v = await call(m.release, 'blog-release')
  assert.deepEqual(v.body.verifies.map((x: { action: string }) => x.action), ['verified'])
  assert.ok(world.site.some((s) => s.startsWith(`/blog/${p.slug}?_blog_verify=`)), 'the verify fetch is cache-busted')
  assert.equal((await posts())[0].meta.auto.verify.done, 'verified')
})

test('the switches: production off does nothing at all; publishing paused releases nothing but still verifies', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed()
  process.env.BLOG_PRODUCTION_ENABLED = 'false'
  assert.equal((await call(m.write, 'blog-write')).body.paused, true)
  assert.equal((await call(m.release, 'blog-release')).body.paused, true)
  assert.equal(world.openai + world.gemini, 0)
  assert.equal((await posts()).length, 0)
  process.env.BLOG_PRODUCTION_ENABLED = 'true'
  await call(m.write, 'blog-write')
  process.env.BLOG_PUBLISH_PAUSED = 'true'
  setClock(new Date(SLOT + MIN))
  const r = await call(m.release, 'blog-release')
  assert.deepEqual(r.body.released, [])
  assert.match(String(r.body.paused), /BLOG_PUBLISH_PAUSED/)
  assert.equal((await posts())[0].active, false)
  assert.equal(world.indexnow.length, 0)
})

test('a failed release-time re-check (a cited source went 404 after approval) takes the post off its slot, files one card and requeues it; nothing goes live', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed()
  await call(m.write, 'blog-write')
  world.gone.add('https://www.micro1.ai/faq')
  setClock(new Date(SLOT + MIN))
  const r = await call(m.release, 'blog-release')
  assert.deepEqual(r.body.released, [])
  assert.equal(r.body.held.length, 1, JSON.stringify(r.body).slice(0, 500))
  const [p] = await posts()
  assert.equal(p.active, false)
  assert.equal(p.scheduled_at, null, 'off its slot')
  assert.equal(p.meta.auto.state, 'requeued')
  assert.deepEqual(cards.map((c) => c.marker), ['blog-fix:rcg:blog.broken-links'])
  assert.equal(world.indexnow.length, 0)
})

test('Gemini QA: a FAIL gets exactly one bounded rewrite; FAIL again leaves it in review with one card and a system-fix link that requeues it once when the check’s fix ships; a 429 stops after one call', { skip }, async () => {
  const m = await load()
  await wire(m)
  await seed()
  world.qa = [
    { verdict: 'FAIL', summary: 'x', must_fix: ['Cut the claim about steady hours'] },
    { verdict: 'FAIL', summary: 'x', must_fix: ['Still a claim'] },
  ]
  const r = await call(m.write, 'blog-write')
  assert.deepEqual(r.body.approvals.map((a: { outcome: string }) => a.outcome), ['needs_review'], JSON.stringify(r.body).slice(0, 600))
  assert.equal(world.gemini, 2, 'QA, one rewrite, QA again: two calls')
  assert.equal(world.openai, 2, 'the draft and exactly one bounded rewrite')
  const [p] = await posts()
  assert.equal(p.meta.auto.state, 'needs_review')
  assert.equal(p.scheduled_at, null)
  assert.deepEqual(cards.map((c) => c.marker), ['blog-fix:rcg:qa.final'])

  // A post red on an OLD check version re-runs once when the fix ships (newer version in this registry).
  await sql(
    `update public.staff_referral_blog_posts set meta = jsonb_set(meta, '{auto,systemFix}', $2::jsonb) where id = $1`,
    [p.id, JSON.stringify({ brand: 'rcg', at: '2026-12-08T00:00:00Z', fingerprint: 'x', checks: [{ checkId: 'blog.table', version: 1, marker: 'blog-fix:rcg:blog.table' }], reruns: [] })],
  )
  const rel = await call(m.release, 'blog-release')
  assert.deepEqual(rel.body.reruns, [{ id: p.id, keys: ['blog.table@v2'] }])
  assert.equal((await posts())[0].meta.auto.state, 'requeued')
  assert.deepEqual((await call(m.release, 'blog-release')).body.reruns, [], 'once per fix')

  // A 429 from Gemini on the requeued post: exactly one call, the run stops.
  world.qa = [429]
  const g0 = world.gemini
  const stop = await call(m.write, 'blog-write')
  assert.equal(world.gemini - g0, 1, 'the first 429 stops every further model call')
  assert.match(String(stop.body.stoppedAt), /approve/)
})
