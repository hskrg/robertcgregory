/**
 * PLAT-576 (Rob's 12/1 sync decision): robots.txt, rate limits, the run cap, the changed-only page
 * cache, backoff and no cookies. No network and no database: fetch, the clock and the table are
 * fakes, and every request is recorded with the fake time it was sent.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import type { ReferralRole } from './catalog'
import { parseRobotsGroups, PoliteFetcher, ROLE_SYNC_MAX_PAGES, robotsAllows, robotsCrawlDelayMs, type Clock } from './crawl'
import { allowedSource, parseSitemap, SYNC_USER_AGENT } from './sources'
import { factsHash, pageReadDecision, runRoleSync, syncPlatform } from './sync'
import { role } from './test-fixtures'

// Fakes.

function fakeClock(): Clock & { t: number } {
  const c = { t: 1_000_000, now: () => c.t, sleep: async (ms: number) => void (c.t += ms) }
  return c
}

type Sent = { url: string; init: RequestInit; at: number }

function fakeWeb(clock: { now: () => number }, routes: Record<string, (init: RequestInit) => Response | { body: string; status?: number; headers?: Record<string, string> }>) {
  const sent: Sent[] = []
  const fetch = async (url: string, init: RequestInit = {}) => {
    sent.push({ url, init, at: clock.now() })
    const h = routes[url]
    if (!h) return new Response('', { status: 404 })
    const r = h(init)
    if (r instanceof Response) return r
    return new Response(r.status === 304 ? null : r.body, { status: r.status ?? 200, headers: { 'set-cookie': 'track=1', ...(r.headers || {}) } })
  }
  return { fetch, sent, urls: () => sent.map((s) => s.url) }
}

const toRow = (r: ReferralRole, cache: Record<string, unknown> = {}) => ({
  id: r.id,
  type: r.type,
  platform: r.platform,
  external_id: r.externalId,
  title: r.title,
  domain: r.domain,
  status: r.status,
  archived_reason: r.archivedReason,
  link_kind: r.linkKind,
  link_ref: r.linkRef,
  summary: r.summary,
  source_description: r.sourceDescription,
  source_changed: r.sourceChanged,
  candidate_pay: r.candidatePay,
  highlights: r.highlights.join('\n'),
  approved_at: r.approvedAt,
  approved_by: r.approvedBy,
  ...cache,
})

/** A tiny in-memory staff_referral_roles for the sync's own SQL. `cacheColumns` = migration ran. */
function fakeTable(rows: Record<string, unknown>[], cacheColumns: boolean) {
  const writes: { sql: string; params: unknown[] }[] = []
  const q = async (sql: string, params: unknown[] = []) => {
    if (/information_schema/.test(sql)) {
      return { rows: cacheColumns ? (params[0] as string[]).map((c) => ({ column_name: c })) : [] }
    }
    if (/^\s*select \* from staff_referral_roles/i.test(sql)) return { rows: rows.filter((r) => r.platform === params[1]).map((r) => ({ ...r })) }
    writes.push({ sql, params })
    if (/^\s*insert/i.test(sql)) {
      const cols = sql.match(/\(([^)]*)\) values/)![1].split(',').map((s) => s.trim())
      const row = Object.fromEntries(cols.map((c, i) => [c, params[i]]))
      if (!cacheColumns && cols.some((c) => c.startsWith('source_') && !['source_url', 'source_description'].includes(c))) throw Object.assign(new Error('column does not exist'), { code: '42703' })
      rows.push(row)
      return { rows: [row] }
    }
    const touch = sql.match(/set last_seen_at = \$3 .* any\(\$4/)
    if (touch) return { rows: [] }
    const m = sql.match(/set (.*), updated_at = now\(\) where workspace_id = \$1 and id = \$2/)
    if (m) {
      const row = rows.find((r) => r.id === params[1])
      if (!row) return { rows: [] }
      for (const part of m[1].split(', ')) {
        const [col, ph] = part.split(' = ')
        if (!cacheColumns && /^source_(lastmod|etag|last_modified|hash|fetched_at)$/.test(col)) throw Object.assign(new Error('column does not exist'), { code: '42703' })
        row[col] = params[Number(ph.slice(1)) - 1]
      }
      return { rows: [{ ...row }] }
    }
    throw new Error(`unexpected SQL in fake: ${sql}`)
  }
  return { q, rows, writes, get: (id: string) => rows.find((r) => r.id === id) as Record<string, unknown> }
}

const posting = (title: string, description = 'Review answers in your field.', extra: object = {}) =>
  `<html><script type="application/ld+json">${JSON.stringify({ '@type': 'JobPosting', title, description, ...extra })}</script></html>`

const sitemap = (entries: { id: string; lastmod?: string }[]) =>
  `<urlset>${entries.map((e) => `<url><loc>https://jobs.micro1.ai/post/${e.id}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('')}</urlset>`

const ROBOTS = 'https://jobs.micro1.ai/robots.txt'
const SITEMAP = 'https://jobs.micro1.ai/sitemap.xml'
const page = (id: string) => `https://jobs.micro1.ai/post/${id}`
const HASH_A = factsHash({ title: 'Python Engineer for AI Training', description: 'Review answers in your field.', pay: '', oneTimePayment: false })

// robots.txt

test('PLAT-576 sync: robots.txt parsing honors our token AND *, longest match, Allow ties, * and $', () => {
  const policy = {
    kind: 'rules' as const,
    groups: parseRobotsGroups(`# comment
User-agent: *
Disallow: /post/secret
Allow: /post/secret/ok$
Crawl-delay: 2

User-agent: RobGregoryRoles
User-agent: other
Disallow: /post/*blocked
Crawl-delay: 5`),
  }
  assert.equal(robotsAllows(policy, '/post/abc'), true)
  assert.equal(robotsAllows(policy, '/post/secret'), false, '* group Disallow')
  assert.equal(robotsAllows(policy, '/post/secret/ok'), true, 'longer Allow wins')
  assert.equal(robotsAllows(policy, '/post/secret/ok2'), false, '$ anchors')
  assert.equal(robotsAllows(policy, '/post/x-blocked'), false, 'our group Disallow with *')
  assert.equal(robotsAllows(policy, '/post/x-blocked', 'SomeoneElse'), true, 'other bots only get *')
  assert.equal(robotsCrawlDelayMs(policy), 5000, 'the larger Crawl-delay of our group and *')
  assert.equal(robotsAllows({ kind: 'rules', groups: parseRobotsGroups('User-agent: *\nDisallow: /') }, '/sitemap.xml'), false)
  assert.equal(robotsAllows({ kind: 'rules', groups: parseRobotsGroups('User-agent: *\nDisallow:') }, '/post/a'), true, 'empty Disallow allows')
})

test('PLAT-576 sync: a robots-disallowed job page is never requested; it is skipped and recorded', async () => {
  const clock = fakeClock()
  const web = fakeWeb(clock, {
    [ROBOTS]: () => ({ body: 'User-agent: *\nDisallow: /post/secret\n\nUser-agent: RobGregoryRoles\nDisallow: /post/blocked' }),
    [SITEMAP]: () => ({ body: sitemap([{ id: 'ok' }, { id: 'secret' }, { id: 'blocked' }]) }),
    [page('ok')]: () => ({ body: posting('Data Scientist') }),
    [page('secret')]: () => ({ body: posting('Never') }),
    [page('blocked')]: () => ({ body: posting('Never') }),
  })
  const db = fakeTable([], true)
  const out = await runRoleSync({ q: db.q, fetch: web.fetch, clock, robotsCache: new Map(), platforms: ['micro1'] })
  assert.deepEqual(web.urls(), [ROBOTS, SITEMAP, page('ok')])
  assert.equal(out.platforms[0].disallowed, 2)
  assert.equal(out.platforms[0].added, 1)
  assert.deepEqual(out.disallowed.map((d) => d.url).sort(), [page('blocked'), page('secret')])
  assert.ok(out.disallowed.every((d) => /robots\.txt disallows/.test(d.reason)))
})

test('PLAT-576 sync: a disallowed or unreachable sitemap reads nothing and archives nothing; robots.txt is cached ~24h', async () => {
  const clock = fakeClock()
  const existing = [toRow(role({ id: 'a', externalId: 'a1', status: 'pending_approval' }))]
  const blocked = fakeWeb(clock, { [ROBOTS]: () => ({ body: 'User-agent: RobGregoryRoles\nDisallow: /' }), [SITEMAP]: () => ({ body: sitemap([]) }) })
  const db = fakeTable(existing, true)
  const cache = new Map()
  const rep = await syncPlatform({ q: db.q, fetch: blocked.fetch, clock, robotsCache: cache }, 'micro1')
  assert.deepEqual(blocked.urls(), [ROBOTS])
  assert.match(rep.error, /robots\.txt disallows/)
  assert.equal(db.writes.length, 0)

  await syncPlatform({ q: db.q, fetch: blocked.fetch, clock, robotsCache: cache }, 'micro1')
  assert.deepEqual(blocked.urls(), [ROBOTS], 'robots.txt read once while cached')
  clock.t += 25 * 60 * 60 * 1000
  await syncPlatform({ q: db.q, fetch: blocked.fetch, clock, robotsCache: cache }, 'micro1')
  assert.deepEqual(blocked.urls(), [ROBOTS, ROBOTS], 'read again after 24 hours')

  const down = fakeWeb(clock, { [ROBOTS]: () => ({ body: '', status: 503 }), [SITEMAP]: () => ({ body: sitemap([{ id: 'x' }]) }) })
  const rep2 = await syncPlatform({ q: db.q, fetch: down.fetch, clock, robotsCache: new Map(), maxWaitMs: 0 }, 'micro1')
  assert.ok(!down.urls().includes(SITEMAP), 'robots.txt 5xx means nothing on the host is read')
  assert.match(rep2.error, /503/)
  assert.equal(db.writes.length, 0)
})

// Rate limits.

test('PLAT-576 sync: at most 1 request per second per host, and a larger Crawl-delay is honored (fake clock)', async () => {
  for (const [robots, gap] of [['User-agent: *\nAllow: /', 1000], ['User-agent: *\nCrawl-delay: 3', 3000]] as const) {
    const clock = fakeClock()
    const web = fakeWeb(clock, {
      [ROBOTS]: () => ({ body: robots }),
      [SITEMAP]: () => ({ body: sitemap([{ id: 'n1' }, { id: 'n2' }, { id: 'n3' }]) }),
      [page('n1')]: () => ({ body: posting('One') }),
      [page('n2')]: () => ({ body: posting('Two') }),
      [page('n3')]: () => ({ body: posting('Three') }),
    })
    const db = fakeTable([], true)
    await syncPlatform({ q: db.q, fetch: web.fetch, clock, robotsCache: new Map() }, 'micro1')
    assert.equal(web.sent.length, 5)
    for (let i = 1; i < web.sent.length; i++) {
      const d = web.sent[i].at - web.sent[i - 1].at
      // robots.txt -> sitemap is spaced by the 1s floor (the Crawl-delay is known only after robots.txt).
      assert.ok(d >= (i === 1 ? 1000 : gap), `request ${i} came ${d}ms after the one before (want >= ${i === 1 ? 1000 : gap})`)
    }
  }
})

test('PLAT-576 sync: a Crawl-delay longer than the run allows defers pages instead of ignoring it', async () => {
  const clock = fakeClock()
  const web = fakeWeb(clock, {
    [ROBOTS]: () => ({ body: 'User-agent: *\nCrawl-delay: 120' }),
    [SITEMAP]: () => ({ body: sitemap([{ id: 'n1' }, { id: 'n2' }, { id: 'n3' }]) }),
    [page('n1')]: () => ({ body: posting('One') }),
    [page('n2')]: () => ({ body: posting('Two') }),
    [page('n3')]: () => ({ body: posting('Three') }),
  })
  const rep = await syncPlatform({ q: fakeTable([], true).q, fetch: web.fetch, clock, robotsCache: new Map(), maxWaitMs: 250_000 }, 'micro1')
  assert.equal(rep.added + rep.deferred, 3)
  assert.ok(rep.deferred >= 1)
  for (let i = 2; i < web.sent.length; i++) assert.ok(web.sent[i].at - web.sent[i - 1].at >= 120_000)
})

test('PLAT-576 sync: 429 and 5xx back off (Retry-After honored), then the host is left alone for the run', async () => {
  const clock = fakeClock()
  let n = 0
  const web = fakeWeb(clock, {
    [ROBOTS]: () => ({ body: '' }),
    [SITEMAP]: () => ({ body: sitemap([{ id: 'n1' }, { id: 'n2' }]) }),
    [page('n1')]: () => (++n === 1 ? { body: '', status: 429, headers: { 'retry-after': '7' } } : { body: '', status: 503 }),
    [page('n2')]: () => ({ body: posting('Two') }),
  })
  const rep = await syncPlatform({ q: fakeTable([], true).q, fetch: web.fetch, clock, robotsCache: new Map() }, 'micro1')
  const n1 = web.sent.filter((s) => s.url === page('n1'))
  assert.equal(n1.length, 3, 'one try and two retries')
  assert.ok(n1[1].at - n1[0].at >= 7000, 'Retry-After: 7 waited')
  assert.ok(n1[2].at - n1[1].at >= 4000, 'then exponential backoff')
  assert.ok(!web.urls().includes(page('n2')), 'host left alone after repeated 5xx')
  assert.equal(rep.deferred, 2)
})

// The run cap.

test('PLAT-576 sync: at most ROLE_SYNC_MAX_PAGES (25) job pages per run, shared by every platform; the rest wait', async () => {
  assert.equal(ROLE_SYNC_MAX_PAGES, 25)
  const clock = fakeClock()
  const ids = Array.from({ length: 30 }, (_, i) => ({ id: `n${i}` }))
  const routes: Parameters<typeof fakeWeb>[1] = { [ROBOTS]: () => ({ body: '' }), [SITEMAP]: () => ({ body: sitemap(ids) }) }
  for (const { id } of ids) routes[page(id)] = () => ({ body: posting(`Role ${id}`) })
  routes['https://work.mercor.com/robots.txt'] = () => ({ body: '' })
  routes['https://work.mercor.com/sitemap.xml'] = () => ({ body: '<urlset><url><loc>https://work.mercor.com/jobs/list_m1</loc></url></urlset>' })
  routes['https://work.mercor.com/jobs/list_m1'] = () => ({ body: posting('Mercor role') })
  const web = fakeWeb(clock, routes)
  const out = await runRoleSync({ q: fakeTable([], true).q, fetch: web.fetch, clock, robotsCache: new Map(), platforms: ['micro1', 'mercor'] })
  const jobPages = web.urls().filter((u) => allowedSource(u).ok && (allowedSource(u) as { kind: string }).kind === 'job_page')
  assert.equal(jobPages.length, 25)
  assert.equal(out.platforms[0].added, 25)
  assert.equal(out.platforms[0].deferred, 5)
  assert.equal(out.platforms[1].deferred, 1, 'the cap is per run, not per platform')

  const web2 = fakeWeb(clock, routes)
  await runRoleSync({ q: fakeTable([], true).q, fetch: web2.fetch, clock, robotsCache: new Map(), platforms: ['micro1'], maxPageReads: 3 })
  assert.equal(web2.urls().filter((u) => u.includes('/post/')).length, 3, 'the cap is configurable')
})

// The changed-only cache.

test('PLAT-576 sync: pageReadDecision reads only new or changed pages', () => {
  const now = Date.parse('2026-12-01T12:00:00Z')
  const c = { lastmod: '2026-11-30', etag: '"v1"', lastModified: '', hash: HASH_A, fetchedAt: '2026-11-30T00:00:00.000Z' }
  assert.equal(pageReadDecision(c, '2026-11-30', now).read, false)
  assert.equal(pageReadDecision(c, '2026-12-01', now).read, true)
  assert.deepEqual(pageReadDecision(c, '', now), { read: true, validators: { etag: '"v1"', lastModified: undefined }, why: 'conditional check' })
  assert.equal(pageReadDecision({ ...c, etag: '' }, '', now).read, false, 'no lastmod and no validators: read recently, skip')
  assert.equal(pageReadDecision({ ...c, etag: '', fetchedAt: '2026-11-01T00:00:00.000Z' }, '', now).read, true, 'stale after 7 days')
  assert.equal(pageReadDecision({ ...c, hash: '' }, '2026-11-30', now).read, true, 'never read')
  assert.equal(pageReadDecision(null, '2026-11-30', now).read, true, 'no cache columns: fall back to reading')
})

test('PLAT-576 sync: an unchanged sitemap lastmod means the job page is not fetched', async () => {
  const clock = fakeClock()
  const db = fakeTable(
    [
      toRow(role({ id: 'a', externalId: 'a1', status: 'approved', sourceDescription: 'Review answers in your field.' }), { source_lastmod: '2026-11-30', source_hash: HASH_A, source_etag: '', source_last_modified: '', source_fetched_at: null }),
      toRow(role({ id: 'b', externalId: 'b1', status: 'pending_approval' }), { source_lastmod: '2026-11-30', source_hash: HASH_A }),
    ],
    true,
  )
  const web = fakeWeb(clock, {
    [ROBOTS]: () => ({ body: '' }),
    [SITEMAP]: () => ({ body: sitemap([{ id: 'a1', lastmod: '2026-11-30' }, { id: 'b1', lastmod: '2026-11-30' }]) }),
    [page('a1')]: () => ({ body: posting('Python Engineer for AI Training') }),
  })
  const rep = await syncPlatform({ q: db.q, fetch: web.fetch, clock, robotsCache: new Map() }, 'micro1')
  assert.deepEqual(web.urls(), [ROBOTS, SITEMAP])
  assert.equal(rep.unchanged, 2)
  assert.equal(db.get('a').status, 'approved')
})

test('PLAT-576 sync: no lastmod sends the stored ETag / Last-Modified, and a 304 means unchanged', async () => {
  const clock = fakeClock()
  const db = fakeTable(
    [
      toRow(role({ id: 'a', externalId: 'a1', status: 'approved' }), {
        source_lastmod: '',
        source_hash: HASH_A,
        source_etag: '"v1"',
        source_last_modified: 'Mon, 30 Nov 2026 10:00:00 GMT',
        source_fetched_at: '2026-11-30T10:00:00Z',
      }),
    ],
    true,
  )
  const web = fakeWeb(clock, {
    [ROBOTS]: () => ({ body: '' }),
    [SITEMAP]: () => ({ body: sitemap([{ id: 'a1' }]) }),
    [page('a1')]: () => ({ body: '', status: 304 }),
  })
  const now = new Date('2026-12-01T12:00:00Z')
  const rep = await syncPlatform({ q: db.q, fetch: web.fetch, clock, robotsCache: new Map(), now }, 'micro1')
  const req = web.sent.find((s) => s.url === page('a1'))!
  const h = req.init.headers as Record<string, string>
  assert.equal(h['if-none-match'], '"v1"')
  assert.equal(h['if-modified-since'], 'Mon, 30 Nov 2026 10:00:00 GMT')
  assert.equal(rep.unchanged, 1)
  assert.equal(rep.changed, 0)
  const row = db.get('a')
  assert.equal(row.status, 'approved', '304 leaves an approved role live')
  assert.equal(row.source_hash, HASH_A)
  assert.equal(row.source_fetched_at, now)
})

test('PLAT-576 sync: a changed hash updates the role; pending stays pending, approved goes back to the queue', async () => {
  const clock = fakeClock()
  const old = { source_lastmod: '2026-11-01', source_hash: HASH_A, source_etag: '"v1"', source_last_modified: '', source_fetched_at: null }
  const db = fakeTable(
    [
      toRow(role({ id: 'live', externalId: 'live1', status: 'approved', approvedAt: '2026-11-02T00:00:00Z', approvedBy: 'rob' }), old),
      toRow(role({ id: 'wait', externalId: 'wait1', status: 'pending_approval' }), old),
      toRow(role({ id: 'same', externalId: 'same1', status: 'approved' }), old),
    ],
    true,
  )
  const web = fakeWeb(clock, {
    [ROBOTS]: () => ({ body: '' }),
    [SITEMAP]: () => ({ body: sitemap([{ id: 'live1', lastmod: '2026-12-01' }, { id: 'wait1', lastmod: '2026-12-01' }, { id: 'same1', lastmod: '2026-12-01' }]) }),
    [page('live1')]: () => ({ body: posting('Python Engineer for AI Training', 'Now reviewing Rust too.', { baseSalary: { currency: 'USD', value: { minValue: 40, maxValue: 60, unitText: 'HOUR' } } }), headers: { etag: '"v2"' } }),
    [page('wait1')]: () => ({ body: posting('Python Engineer for AI Training', 'A new description.') }),
    [page('same1')]: () => ({ body: posting('Python Engineer for AI Training') }),
  })
  const rep = await syncPlatform({ q: db.q, fetch: web.fetch, clock, robotsCache: new Map() }, 'micro1')
  assert.equal(rep.changed, 2)
  assert.equal(rep.requeued, 1)
  assert.equal(rep.unchanged, 1)

  const live = db.get('live')
  assert.equal(live.status, 'pending_approval', 'approved role with changed content goes back to the queue')
  assert.equal(live.approved_at, null)
  assert.equal(live.approved_by, '')
  assert.equal(live.source_changed, true)
  assert.equal(live.source_description, 'Now reviewing Rust too.')
  assert.equal(live.candidate_pay, 'USD 40 to 60 per hour')
  assert.equal(live.source_etag, '"v2"')
  assert.equal(live.source_lastmod, '2026-12-01')
  assert.notEqual(live.source_hash, HASH_A)

  const wait = db.get('wait')
  assert.equal(wait.status, 'pending_approval', 'pending stays pending')
  assert.equal(wait.source_changed, true)
  assert.equal(wait.source_description, 'A new description.')

  const same = db.get('same')
  assert.equal(same.status, 'approved', 'lastmod moved but the facts hash is the same: stays live')
  assert.equal(same.source_lastmod, '2026-12-01', 'and the new lastmod is cached so it is not read again')
  for (const w of db.writes) assert.ok(!/status = \$\d+/.test(w.sql) || !w.params.includes('approved'), 'the sync never approves')
})

test('PLAT-576 sync: a removed role is archived; empty and collapsed sitemaps archive nothing', async () => {
  const rows = () => Array.from({ length: 12 }, (_, i) => toRow(role({ id: `r${i}`, externalId: `j${i}`, status: 'pending_approval' }), { source_lastmod: 'x', source_hash: HASH_A }))
  const run = async (ids: string[]) => {
    const clock = fakeClock()
    const db = fakeTable(rows(), true)
    const web = fakeWeb(clock, { [ROBOTS]: () => ({ body: '' }), [SITEMAP]: () => ({ body: sitemap(ids.map((id) => ({ id, lastmod: 'x' }))) }) })
    const rep = await syncPlatform({ q: db.q, fetch: web.fetch, clock, robotsCache: new Map() }, 'micro1')
    return { rep, db, web }
  }
  const one = await run(Array.from({ length: 11 }, (_, i) => `j${i}`))
  assert.equal(one.rep.archived, 1)
  assert.deepEqual([one.db.get('r11').status, one.db.get('r11').archived_reason], ['archived', 'left_sitemap'])
  assert.deepEqual(one.web.urls(), [ROBOTS, SITEMAP], 'unchanged lastmods: no job pages read')

  const empty = await run([])
  assert.equal(empty.rep.archived, 0)
  assert.match(empty.rep.archiveSkipped, /no jobs/)
  assert.ok(empty.db.rows.every((r) => r.status === 'pending_approval'))

  const collapsed = await run(['j0', 'j1'])
  assert.equal(collapsed.rep.archived, 0)
  assert.match(collapsed.rep.archiveSkipped, /dropped 10 of 12/)
})

test('PLAT-576 sync: without the cache columns it still works: reads new and approved pages only, writes no cache columns', async () => {
  const clock = fakeClock()
  const db = fakeTable(
    [toRow(role({ id: 'live', externalId: 'live1', status: 'approved', sourceDescription: 'Review answers in your field.' })), toRow(role({ id: 'wait', externalId: 'wait1', status: 'pending_approval' }))],
    false,
  )
  const web = fakeWeb(clock, {
    [ROBOTS]: () => ({ body: '' }),
    [SITEMAP]: () => ({ body: sitemap([{ id: 'live1', lastmod: '2026-12-01' }, { id: 'wait1', lastmod: '2026-12-01' }, { id: 'new1' }]) }),
    [page('live1')]: () => ({ body: posting('Python Engineer for AI Training') }),
    [page('new1')]: () => ({ body: posting('Data Scientist') }),
  })
  const rep = await syncPlatform({ q: db.q, fetch: web.fetch, clock, robotsCache: new Map() }, 'micro1')
  assert.equal(rep.cache, false)
  assert.deepEqual(web.urls(), [ROBOTS, SITEMAP, page('live1'), page('new1')])
  assert.equal(rep.added, 1)
  assert.equal(rep.unchanged, 1)
  assert.equal(db.get('live').status, 'approved')
})

// No cookies.

test('PLAT-576 sync: no request carries cookies or credentials, set-cookie is never sent back, and the User-Agent is honest', async () => {
  const clock = fakeClock()
  const db = fakeTable([toRow(role({ id: 'a', externalId: 'a1', status: 'approved' }), { source_hash: HASH_A, source_etag: '"v1"' })], true)
  const web = fakeWeb(clock, {
    [ROBOTS]: () => ({ body: '' }),
    [SITEMAP]: () => ({ body: sitemap([{ id: 'a1' }, { id: 'n1' }]) }),
    [page('a1')]: () => ({ body: '', status: 304 }),
    [page('n1')]: () => ({ body: posting('New') }),
  })
  await syncPlatform({ q: db.q, fetch: web.fetch, clock, robotsCache: new Map() }, 'micro1')
  assert.ok(web.sent.length >= 4)
  for (const s of web.sent) {
    assert.equal(s.init.credentials, 'omit')
    assert.equal(s.init.redirect, 'manual')
    assert.equal(s.init.method, 'GET')
    const keys = Object.keys((s.init.headers as Record<string, string>) || {}).map((k) => k.toLowerCase())
    assert.ok(!keys.includes('cookie') && !keys.includes('authorization'), `${s.url} sent ${keys}`)
    for (const k of keys) assert.ok(['user-agent', 'accept', 'if-none-match', 'if-modified-since'].includes(k), `unexpected header ${k}`)
    assert.equal((s.init.headers as Record<string, string>)['user-agent'], SYNC_USER_AGENT)
  }
  assert.match(SYNC_USER_AGENT, /robertcgregory\.com/)
  assert.ok(!/@/.test(SYNC_USER_AGENT), 'no email in the User-Agent')
})

test('PLAT-576 sync: the polite fetcher refuses non-allowlisted URLs before any request, and never follows a redirect', async () => {
  const clock = fakeClock()
  const web = fakeWeb(clock, {
    [ROBOTS]: () => ({ body: '' }),
    [page('moved')]: () => new Response('', { status: 302, headers: { location: 'https://evil.example/x' } }),
  })
  const f = new PoliteFetcher({ fetch: web.fetch, clock, robotsCache: new Map() })
  await assert.rejects(f.get('https://refer.micro1.ai/referral/jobs', { jobPage: true }))
  await assert.rejects(f.get('https://jobs.micro1.ai/api/jobs', { jobPage: true }))
  assert.equal(web.sent.length, 0)
  const r = await f.get(page('moved'), { jobPage: true })
  assert.equal(r.status, 'error')
  assert.ok(!web.urls().some((u) => u.includes('evil')))
})

test('PLAT-576 sync: sitemap entries keep their <lastmod>', () => {
  const sm = parseSitemap('<urlset><url><loc>https://jobs.micro1.ai/post/a</loc><lastmod>2026-11-30</lastmod></url><url><loc>https://jobs.micro1.ai/post/b</loc></url></urlset>')
  assert.deepEqual(sm.entries, [
    { loc: 'https://jobs.micro1.ai/post/a', lastmod: '2026-11-30' },
    { loc: 'https://jobs.micro1.ai/post/b', lastmod: '' },
  ])
})
