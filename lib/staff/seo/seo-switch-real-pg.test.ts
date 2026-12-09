/**
 * PLAT-1067 / PLAT-1068 on RCG, through the REAL cron route (app/api/cron/seo-weekly/route.ts GET) on a
 * real throwaway Postgres: db/plat-862-rcg-seo.sql applied to a fresh database, the route's own pool
 * connecting as rcg_staff. Only the outside world is faked (global fetch: Google, PageSpeed and the public
 * site) and the board card filer is counted. A trigger on rcg.seo_workspace counts every row written.
 *
 *   - SEO_PRODUCTION_ENABLED unset, "TRUE" or " true": 0 outside calls, 0 rows written, no database session.
 *   - "true": the run goes (Google is called, the row is written).
 *   - A 429 on Google call 1: exactly 1 call, the whole run stops (no other step, no site fetch), 1 card,
 *     and nothing else on the row changes.
 *   - A Google 401 (invalid_grant): needsReconnect is set on the row, 1 NEEDS_HUMAN card; the next run makes
 *     0 Google calls and files no second card.
 *
 * The modules new in this change are loaded with a guarded dynamic import, so on main each test fails on an
 * assertion that names what is missing (or on the call counts), not on load.
 * Runs only when TEST_DATABASE_URL is a local superuser URL (lib/test/safe-test-db). Creates its own
 * database (rcg_seo1067_<pid>) and drops it at the end.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test, { after, before } from 'node:test'
import { NextRequest } from 'next/server'
import pg from 'pg'
import { skipUnlessSafeTestDb, testDatabaseUrl } from '@/lib/test/safe-test-db'
import { sealSeoToken } from './crypto'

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
const DB = `rcg_seo1067_${process.pid}`
const SQL = readFileSync(join(import.meta.dirname, '..', '..', '..', 'db', 'plat-862-rcg-seo.sql'), 'utf8')
const withDb = (u: string, db: string, role?: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  if (role) x.searchParams.set('options', `-c role=${role}`)
  return x.toString()
}

const CRON = 'cron-secret-1067'
const KEY = 'k'.repeat(40)
const BASE_ENV: Record<string, string> = {
  CRON_SECRET: CRON,
  RCG_SEO_GOOGLE_CLIENT_ID: 'seo-client',
  RCG_SEO_GOOGLE_CLIENT_SECRET: 'seo-secret',
  RCG_SEO_TOKEN_KEY: KEY,
}
const TOUCHED = ['CRON_SECRET', 'RCG_SEO_GOOGLE_CLIENT_ID', 'RCG_SEO_GOOGLE_CLIENT_SECRET', 'RCG_SEO_TOKEN_KEY', 'RCG_DATABASE_URL', 'SEO_PRODUCTION_ENABLED', 'SEO_SITE_WRITES_PAUSED', 'PAGESPEED_API_KEY', 'BR_RCG_SEO_KEY']
const saved: Record<string, string | undefined> = Object.fromEntries(TOUCHED.map((k) => [k, process.env[k]]))
const realFetch = globalThis.fetch

let owner: pg.Client
type Card = { id: string; title: string; needsHuman: boolean }

type ProductionModule = { seoStopCardDeps: { file: (card: Card) => Promise<unknown> } }
async function loadProduction(): Promise<ProductionModule> {
  let mod: ProductionModule | null = null
  try {
    mod = (await import('./production')) as unknown as ProductionModule
  } catch {
    mod = null
  }
  assert.ok(mod && mod.seoStopCardDeps && typeof mod.seoStopCardDeps.file === 'function', 'lib/staff/seo/production.ts is missing: no first-error stop and no SEO board card filer')
  return mod
}

/** The outside world. `google` answers every Google call (call number n, from 1). Records everything. */
function fakeWorld(google: (url: string, n: number, init?: RequestInit) => Response) {
  const calls = { google: [] as string[], site: [] as string[], other: [] as string[] }
  const j = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
    const u = new URL(url)
    if (/(^|\.)(googleapis|google)\.com$/.test(u.hostname)) {
      calls.google.push(`${u.host}${u.pathname}`)
      return google(url, calls.google.length, init)
    }
    if (u.hostname === 'robertcgregory.com' || u.hostname === 'www.robertcgregory.com') {
      calls.site.push(u.pathname)
      if (u.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\n', { status: 200, headers: { 'content-type': 'text/plain' } })
      if (u.pathname === '/sitemap.xml') return new Response('<urlset><url><loc>https://robertcgregory.com/</loc></url></urlset>', { status: 200, headers: { 'content-type': 'application/xml' } })
      if (u.pathname === '/') return new Response('<!doctype html><html><head><title>Rob Gregory</title></head><body><h1>Hi</h1><p>words</p></body></html>', { status: 200, headers: { 'content-type': 'text/html' } })
      return new Response('not found', { status: 404, headers: { 'content-type': 'text/plain' } })
    }
    calls.other.push(url)
    return j({ error: 'not in this test' }, 404)
  }) as typeof fetch
  return { calls, j }
}

/** Google when everything works: a token, two query rows, empty extras. */
const googleOk = (url: string, _n: number, init?: RequestInit) => {
  const j = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
  if (url === 'https://oauth2.googleapis.com/token') return j({ access_token: 'access-1' })
  if (/searchAnalytics\/query$/.test(url)) {
    const dims = (JSON.parse(String(init?.body || '{}')).dimensions || []).join(',')
    return dims === 'query' ? j({ rows: [{ keys: ['ai training jobs'], clicks: 12, impressions: 300, ctr: 0.04, position: 9.4 }] }) : j({ rows: [] })
  }
  return j({})
}

async function writes(): Promise<number> {
  const db = new pg.Client({ connectionString: withDb(admin, DB) })
  await db.connect()
  try {
    return Number((await db.query('select count(*)::int as n from audit1067.writes')).rows[0].n)
  } finally {
    await db.end()
  }
}

async function rowNow(): Promise<Record<string, unknown> | null> {
  const db = new pg.Client({ connectionString: withDb(admin, DB) })
  await db.connect()
  try {
    return (await db.query('select * from rcg.seo_workspace')).rows[0] || null
  } finally {
    await db.end()
  }
}

async function rcgSessions(): Promise<number> {
  return Number((await owner.query(`select count(*)::int as n from pg_stat_activity where datname = $1 and application_name = 'rcg-staff'`, [DB])).rows[0].n)
}

async function endPool() {
  const mod = (await import('../data/db')) as { endRcgPool?: () => Promise<void> }
  await mod.endRcgPool?.()
}

/** A fresh, connected row (my own Google sign-in, property picked, no reconnect flag) and a zeroed write count. */
async function seed() {
  const db = new pg.Client({ connectionString: withDb(admin, DB) })
  await db.connect()
  try {
    await db.query('delete from rcg.seo_workspace')
    await db.query(
      `insert into rcg.seo_workspace (workspace_id, google_email, creds_enc, site_url, sites, connected_by, connected_at, health, audit_overview, engine, desk)
       values ('rob-referrals', 'rob@example.com', $1, 'sc-domain:robertcgregory.com', '["sc-domain:robertcgregory.com"]'::jsonb, 'rob@example.com', now(),
               '{"before":"health"}'::jsonb, '{"before":"audit"}'::jsonb, '{"before":"engine"}'::jsonb, '{}'::jsonb)`,
      [sealSeoToken('refresh-token-1067', { RCG_SEO_TOKEN_KEY: KEY })],
    )
    await db.query('truncate audit1067.writes')
  } finally {
    await db.end()
  }
}

function setEnv(prod: string | undefined) {
  for (const [k, v] of Object.entries(BASE_ENV)) process.env[k] = v
  process.env.RCG_DATABASE_URL = withDb(admin, DB, 'rcg_staff')
  delete process.env.PAGESPEED_API_KEY
  delete process.env.BR_RCG_SEO_KEY
  if (prod === undefined) delete process.env.SEO_PRODUCTION_ENABLED
  else process.env.SEO_PRODUCTION_ENABLED = prod
  process.env.SEO_SITE_WRITES_PAUSED = 'false'
}

async function callCron(): Promise<{ status: number; body: Record<string, any> }> {
  const { GET } = await import('../../../app/api/cron/seo-weekly/route')
  const res = await GET(new NextRequest('https://robertcgregory.com/api/cron/seo-weekly', { headers: { authorization: `Bearer ${CRON}` } }))
  return { status: res.status, body: (await res.json()) as Record<string, any> }
}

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
    await db.query('create schema rcg; grant usage on schema rcg to rcg_staff')
    await db.query(SQL.replace(/^\s*--.*$/gm, ''))
    // Every row written to the SEO table, by anyone, is counted here (rcg_staff cannot see or change it).
    await db.query(`create schema audit1067;
      create table audit1067.writes (n serial primary key, op text not null);
      create function audit1067.log() returns trigger language plpgsql security definer as $$ begin insert into audit1067.writes (op) values (tg_op); return null; end $$;
      create trigger seo_writes after insert or update or delete on rcg.seo_workspace for each row execute function audit1067.log();`)
  } finally {
    await db.end()
  }
})

after(async () => {
  globalThis.fetch = realFetch
  for (const k of TOUCHED) {
    if (saved[k] === undefined) delete process.env[k]
    else process.env[k] = saved[k]
  }
  if (skip) return
  await endPool()
  await owner.query(`drop database if exists ${DB} with (force)`)
  await owner.end()
})

test('PLAT-1067: SEO_PRODUCTION_ENABLED unset, "TRUE" or " true": the real cron makes 0 outside calls, writes 0 rows and opens no database session', { skip }, async () => {
  await seed()
  const beforeRow = await rowNow()
  try {
    for (const value of [undefined, 'TRUE', ' true']) {
      setEnv(value)
      const world = fakeWorld(googleOk)
      const res = await callCron()
      const label = `SEO_PRODUCTION_ENABLED=${JSON.stringify(value)}`
      assert.equal(world.calls.google.length, 0, `${label}: Google calls while SEO production is off`)
      assert.equal(world.calls.site.length + world.calls.other.length, 0, `${label}: outside calls while SEO production is off`)
      assert.equal(await writes(), 0, `${label}: rows written while SEO production is off`)
      assert.equal(await rcgSessions(), 0, `${label}: the cron opened a database session while SEO production is off`)
      assert.equal(res.status, 200)
      assert.equal(res.body.paused, true, `${label}: the cron must answer paused`)
    }
    assert.deepEqual(await rowNow(), beforeRow)
  } finally {
    globalThis.fetch = realFetch
  }
})

test('PLAT-1067: SEO_PRODUCTION_ENABLED="true": the real cron runs (Google is called, the row is written)', { skip }, async () => {
  await seed()
  setEnv('true')
  const world = fakeWorld(googleOk)
  try {
    const res = await callCron()
    assert.equal(res.status, 200)
    assert.equal(res.body.ready, true)
    assert.ok(world.calls.google.length > 0, 'Google was not called with production on')
    assert.ok(world.calls.google.some((c) => c.endsWith('searchAnalytics/query')))
    assert.ok(world.calls.site.length > 0, 'the crawl did not run')
    assert.ok((await writes()) > 0)
    const row = await rowNow()
    assert.equal((row!.snapshot as { rows: unknown[] }).rows.length, 1)
    assert.ok((row!.desk as { pullStatus?: { weekly?: unknown } }).pullStatus?.weekly)
  } finally {
    globalThis.fetch = realFetch
    await endPool()
  }
})

test('PLAT-1068: a 429 on Google call 1 stops the whole run: exactly 1 call, no other step, 1 card, nothing else on the row changes', { skip }, async () => {
  const prod = await loadProduction()
  await seed()
  const beforeRow = await rowNow()
  setEnv('true')
  const cards: Card[] = []
  const file = prod.seoStopCardDeps.file
  prod.seoStopCardDeps.file = async (c) => void cards.push(c)
  const world = fakeWorld((url, n) =>
    n === 1 ? new Response(JSON.stringify({ error: { message: 'Quota exceeded' } }), { status: 429, headers: { 'content-type': 'application/json' } }) : googleOk(url, n),
  )
  try {
    const res = await callCron()
    assert.equal(world.calls.google.length, 1, `Google calls after a 429 on call 1: ${world.calls.google.join(', ')}`)
    assert.equal(world.calls.site.length, 0, 'the crawl ran after the run stopped')
    assert.equal(cards.length, 1, 'one board card for the stop')
    assert.equal(cards[0].needsHuman, false)
    assert.match(cards[0].title, /429/)
    assert.equal(res.body.ok, false)
    assert.equal(res.body.stopped?.status, 429)
    assert.deepEqual(res.body.steps.map((s: { step: string; ok: boolean }) => [s.step, s.ok]), [['search-console', false], ['health', false], ['crawl', false], ['tickets', false]])
    for (const s of res.body.steps.slice(1)) assert.match(s.note, /^Not run: this run stopped/)
    // Only the desk's run record changed: snapshot, health, crawl and tickets are as they were.
    const row = await rowNow()
    for (const col of ['snapshot', 'health', 'audit_overview', 'audit_report', 'engine', 'psi', 'creds_enc', 'site_url']) assert.deepEqual(row![col], beforeRow![col], col)
    assert.equal((row!.desk as { googleReconnect?: unknown }).googleReconnect ?? null, null, 'a 429 is not a dead sign-in')
  } finally {
    prod.seoStopCardDeps.file = file
    globalThis.fetch = realFetch
    await endPool()
  }
})

test('PLAT-1068: a Google 401 (invalid_grant) sets needsReconnect and files 1 NEEDS_HUMAN card; the next run makes 0 Google calls and files nothing', { skip }, async () => {
  const prod = await loadProduction()
  await seed()
  setEnv('true')
  const cards: Card[] = []
  const file = prod.seoStopCardDeps.file
  prod.seoStopCardDeps.file = async (c) => void cards.push(c)
  try {
    const first = fakeWorld((url, n) =>
      url === 'https://oauth2.googleapis.com/token'
        ? new Response(JSON.stringify({ error: 'invalid_grant', error_description: 'Token has been expired or revoked.' }), { status: 400, headers: { 'content-type': 'application/json' } })
        : googleOk(url, n),
    )
    await callCron()
    assert.equal(first.calls.google.length, 1, 'Google calls after invalid_grant')
    const flagged = (await rowNow())!.desk as { googleReconnect?: { step?: string } }
    assert.ok(flagged.googleReconnect, 'needsReconnect was not set on the workspace')
    assert.match(String(flagged.googleReconnect!.step), /Connect Google/)
    assert.equal(cards.length, 1)
    assert.equal(cards[0].needsHuman, true)
    assert.match(cards[0].title, /NEEDS_HUMAN/)
    assert.match(cards[0].title, /Connect Google/)

    // A Google 401 on a data call does the same (a fresh workspace).
    await seed()
    cards.length = 0
    const second = fakeWorld((url, n) => (/searchAnalytics/.test(url) ? new Response('{"error":{"message":"unauthorized"}}', { status: 401, headers: { 'content-type': 'application/json' } }) : googleOk(url, n)))
    await callCron()
    assert.equal(second.calls.google.length, 2, 'token, then the 401; nothing after')
    assert.ok(((await rowNow())!.desk as { googleReconnect?: unknown }).googleReconnect)
    assert.equal(cards.length, 1)

    // The next run: no Google call at all, no second card; the steps say the one reconnect step.
    const third = fakeWorld(googleOk)
    const res = await callCron()
    assert.equal(third.calls.google.length, 0, 'Google was called while the workspace needs reconnecting')
    assert.equal(cards.length, 1, 'a second card for the same workspace')
    assert.match(res.body.steps[0].note, /connected again/)
  } finally {
    prod.seoStopCardDeps.file = file
    globalThis.fetch = realFetch
    await endPool()
  }
})

// ------------------------------------------------------------------------------------------ Staff actions

const OWNER = 'rob@example.com'
const STAFF_ENV = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: OWNER }

async function staffPost(action: string, env: Record<string, string | undefined>) {
  const { seoPost } = await import('../seo-api')
  const { rcgQuery } = await import('../data/db')
  const { SESSION_COOKIE, signSession } = await import('../session')
  const req = new NextRequest('https://robertcgregory.com/api/staff/seo', {
    method: 'POST',
    headers: { cookie: `${SESSION_COOKIE}=${signSession(OWNER, Date.now(), STAFF_ENV)}`, 'content-type': 'application/json' },
    body: JSON.stringify({ action }),
  })
  const res = await seoPost(req, env, rcgQuery(env))
  return { status: res.status, body: (await res.json()) as Record<string, any> }
}

test('PLAT-1067: Staff pull actions answer 423 with the banner while SEO production is off: 0 outside calls, 0 rows written, no database session', { skip }, async () => {
  await seed()
  await endPool()
  const beforeRow = await rowNow()
  try {
    for (const value of [undefined, 'TRUE', ' true', 'false']) {
      setEnv(value)
      const env = { ...process.env, ...STAFF_ENV }
      for (const action of ['pull', 'checkHealth', 'setProperty', 'samplePsi', 'pull_gsc', 'pull_ga4', 'check_health']) {
        const world = fakeWorld(googleOk)
        const res = await staffPost(action, env)
        const label = `${action} with SEO_PRODUCTION_ENABLED=${JSON.stringify(value)}`
        assert.equal(world.calls.google.length + world.calls.site.length + world.calls.other.length, 0, `${label}: outside calls while off`)
        assert.equal(res.status, 423, `${label}: must answer 423`)
        assert.equal(res.body.banner, 'SEO production off', label)
        assert.equal(res.body.paused, true, label)
      }
    }
    assert.equal(await writes(), 0, 'rows written while off')
    assert.equal(await rcgSessions(), 0, 'a Staff action opened a database session while off')
    assert.deepEqual(await rowNow(), beforeRow)
  } finally {
    globalThis.fetch = realFetch
    await endPool()
  }
})

test('PLAT-1068: while the workspace needs reconnecting a Staff pull answers 409 with the step and calls no Google; Disconnect clears the flag', { skip }, async () => {
  await seed()
  const db = new pg.Client({ connectionString: withDb(admin, DB) })
  await db.connect()
  await db.query(`update rcg.seo_workspace set desk = jsonb_build_object('googleReconnect', jsonb_build_object('at', '2026-12-09T00:00:00Z', 'status', 401, 'viaBusinessRocket', false, 'step', 'On robertcgregory.com/staff/seo, Overview, click Connect Google.'))`)
  await db.end()
  setEnv('true')
  const env = { ...process.env, ...STAFF_ENV }
  const world = fakeWorld(googleOk)
  try {
    const res = await staffPost('pull', env)
    assert.equal(world.calls.google.length, 0, 'Google was called while the workspace needs reconnecting')
    assert.equal(res.status, 409)
    assert.equal(res.body.needsReconnect, true)
    assert.match(res.body.error, /Connect Google/)
    assert.equal((await staffPost('disconnect', env)).status, 200)
    assert.equal(((await rowNow())!.desk as { googleReconnect?: unknown }).googleReconnect ?? null, null)
  } finally {
    globalThis.fetch = realFetch
    await endPool()
  }
})
