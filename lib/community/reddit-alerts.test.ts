/**
 * PLAT-658: read-only Reddit keyword alerts. Feeds are mocked and the clock is fake: no network,
 * no database, nothing posts.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resetAlertCooldown, runAlertCheck, saveAlertMatch } from '@/lib/staff/data/community-alerts'
import type { Query } from '@/lib/staff/data/query'
import {
  ALERT_USER_AGENT,
  backoffMs,
  checkRedditFeeds,
  cleanKeywords,
  cleanSubreddits,
  feedUrl,
  matchKeywords,
  parseAtom,
  PoliteFetcher,
  robotsAllows,
  SeenCache,
  type CheckDeps,
  type Clock,
  type FetchInit,
  type FetchLike,
  type RobotsCache,
} from './reddit-alerts'

const T0 = Date.parse('2026-12-01T15:00:00Z')

function fakeClock(start = T0) {
  const sleeps: number[] = []
  const c = { t: start, sleeps } as { t: number; sleeps: number[] } & Clock
  c.now = () => c.t
  c.sleep = async (ms: number) => {
    sleeps.push(ms)
    c.t += ms
  }
  return c
}

const entry = (id: string, sub: string, title: string, published: string, content = '') => `
  <entry>
    <author><name>/u/someone</name><uri>https://www.reddit.com/user/someone</uri></author>
    <category term="${sub}" label="r/${sub}"/>
    <content type="html">${content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</content>
    <id>${id}</id>
    <link href="https://www.reddit.com/r/${sub}/comments/${id.slice(3)}/some_slug/" />
    <updated>${published}</updated>
    <published>${published}</published>
    <title>${title.replace(/&/g, '&amp;')}</title>
  </entry>`
const feed = (...entries: string[]) => `<?xml version="1.0" encoding="UTF-8"?><feed xmlns="http://www.w3.org/2005/Atom"><title>search</title>${entries.join('')}</feed>`

const ROBOTS_OK = 'User-agent: *\nDisallow: /login\nDisallow: /api/\n'

type Call = { url: string; init: FetchInit; at: number }
function fakeFetch(clock: { now(): number }, routes: (url: string, n: number) => { status: number; body?: string; retryAfter?: string }) {
  const calls: Call[] = []
  const f: FetchLike = async (url, init) => {
    calls.push({ url, init, at: clock.now() })
    const r = routes(url, calls.length)
    return { status: r.status, headers: { get: (n: string) => (n.toLowerCase() === 'retry-after' ? (r.retryAfter ?? null) : null) }, text: async () => r.body ?? '' }
  }
  return { f, calls }
}

function deps(clock: ReturnType<typeof fakeClock>, f: FetchLike, opts?: ConstructorParameters<typeof PoliteFetcher>[2]): CheckDeps {
  let robots: RobotsCache = null
  return {
    fetcher: new PoliteFetcher(f, clock, opts),
    clock,
    seen: new SeenCache(),
    robots: { get: () => robots, set: (r) => (robots = r) },
  }
}

const iso = (msAgo: number) => new Date(T0 - msAgo).toISOString()
const MIN = 60_000

// ---------------------------------------------------------------------------------------------
// Keyword matching
// ---------------------------------------------------------------------------------------------

test('keyword matching: whole words, any case, phrases across spaces or hyphens', () => {
  const kw = ['Mercor', 'micro1', 'AI training jobs', 'side hustle', 'UGC platforms']
  assert.deepEqual(matchKeywords('Anyone tried MERCOR for contract work?', kw), ['Mercor'])
  assert.deepEqual(matchKeywords('Looking for a side-hustle that is remote', kw), ['side hustle'])
  assert.deepEqual(matchKeywords('Best AI  training jobs right now, and micro1?', kw), ['micro1', 'AI training jobs'])
  assert.deepEqual(matchKeywords('Mercorp is a different company; micro10 too', kw), [])
  assert.deepEqual(matchKeywords('Which UGC platforms pay creators?', kw), ['UGC platforms'])
  assert.deepEqual(matchKeywords('nothing to see', kw), [])
})

test('keywords and subreddits are cleaned and capped', () => {
  assert.deepEqual(cleanKeywords('Mercor\nmercor\n side   hustle ,micro1'), { ok: true, keywords: ['Mercor', 'side hustle', 'micro1'] })
  assert.equal(cleanKeywords(['<script>']).ok, false)
  assert.equal(cleanKeywords(Array.from({ length: 21 }, (_, i) => `k${i}`)).ok, false)
  assert.deepEqual(cleanSubreddits(['r/beermoney', '/r/WorkOnline/', 'beermoney']), { ok: true, subreddits: ['beermoney', 'WorkOnline'] })
  assert.equal(cleanSubreddits(['bad name!']).ok, false)
  assert.equal(cleanSubreddits(Array.from({ length: 11 }, (_, i) => `sub${i}`)).ok, false)
})

test('the feed URL is the public search RSS on www.reddit.com, restricted to the subreddit, newest first', () => {
  const u = new URL(feedUrl('beermoney', ['Mercor', 'side hustle']))
  assert.equal(u.origin, 'https://www.reddit.com')
  assert.equal(u.pathname, '/r/beermoney/search.rss')
  assert.equal(u.searchParams.get('q'), 'Mercor OR "side hustle"')
  assert.equal(u.searchParams.get('restrict_sr'), 'on')
  assert.equal(u.searchParams.get('sort'), 'new')
  assert.doesNotMatch(u.pathname, /\.json/)
  assert.throws(() => feedUrl('../api', ['x']))
})

test('Atom parsing keeps posts with a real link in their subreddit and decodes text', () => {
  const xml = feed(
    entry('t3_abc123', 'beermoney', 'Is Mercor legit? & how fast', iso(10 * MIN), '<p>I saw micro1 too</p>'),
    entry('t1_comment', 'beermoney', 'a comment', iso(MIN)),
    entry('t3_zzz', 'bad name', 'bad sub', iso(MIN)),
  )
  const e = parseAtom(xml)
  assert.equal(e.length, 1)
  assert.equal(e[0].id, 't3_abc123')
  assert.equal(e[0].title, 'Is Mercor legit? & how fast')
  assert.equal(e[0].url, 'https://www.reddit.com/r/beermoney/comments/abc123/some_slug/')
  assert.match(e[0].text, /I saw micro1 too/)
})

test('robots.txt: longest rule wins; a full Disallow blocks; our own group overrides *', () => {
  assert.equal(robotsAllows(ROBOTS_OK, 'x', '/r/beermoney/search.rss?q=a'), true)
  assert.equal(robotsAllows('User-agent: *\nDisallow: /\n', 'x', '/r/beermoney/search.rss'), false)
  assert.equal(robotsAllows('User-agent: *\nDisallow: /r/*/search\nAllow: /r/*/search.rss\n', 'x', '/r/a/search.rss?q=1'), true)
  assert.equal(robotsAllows('User-agent: *\nDisallow: /\n\nUser-agent: com.robertcgregory.staff.keyword-alerts\nAllow: /\n', 'com.robertcgregory.staff.keyword-alerts', '/r/a/search.rss'), true)
})

// ---------------------------------------------------------------------------------------------
// Rate limit, backoff, cookies
// ---------------------------------------------------------------------------------------------

test('rate limit: at least 4 seconds between requests, in order, even when called together', async () => {
  const clock = fakeClock()
  const { f, calls } = fakeFetch(clock, () => ({ status: 200, body: '' }))
  const p = new PoliteFetcher(f, clock)
  await Promise.all([p.get('https://www.reddit.com/a'), p.get('https://www.reddit.com/b'), p.get('https://www.reddit.com/c')])
  assert.deepEqual(calls.map((c) => new URL(c.url).pathname), ['/a', '/b', '/c'])
  for (let i = 1; i < calls.length; i++) assert.ok(calls[i].at - calls[i - 1].at >= 4000, `gap ${calls[i].at - calls[i - 1].at}`)
})

test('backoff on 429: waits Retry-After, then exponential, then stops after 2 retries', async () => {
  const clock = fakeClock()
  const { f, calls } = fakeFetch(clock, (_u, n) => (n === 1 ? { status: 429, retryAfter: '20' } : n === 2 ? { status: 429 } : { status: 200, body: 'ok' }))
  const p = new PoliteFetcher(f, clock)
  const r = await p.get('https://www.reddit.com/robots.txt')
  assert.equal(r.status, 200)
  assert.equal(calls.length, 3)
  assert.ok(calls[1].at - calls[0].at >= 20_000)
  assert.ok(calls[2].at - calls[1].at >= 30_000) // 15s * 2^1
  assert.equal(backoffMs(null, 0), 15_000)
  assert.equal(backoffMs('9999', 0), 30_000) // capped

  const always = fakeFetch(clock, () => ({ status: 429 }))
  const p2 = new PoliteFetcher(always.f, clock)
  await assert.rejects(p2.get('https://www.reddit.com/x'), /slow down/)
  assert.equal(always.calls.length, 3)
})

test('no cookies, no sign-in: GET with only User-Agent and Accept, credentials omitted, redirects not followed', async () => {
  const clock = fakeClock()
  const { f, calls } = fakeFetch(clock, (u) => (u.endsWith('robots.txt') ? { status: 200, body: ROBOTS_OK } : { status: 200, body: feed() }))
  await checkRedditFeeds({ keywords: ['Mercor'], subreddits: ['beermoney', 'WorkOnline'] }, deps(clock, f))
  assert.equal(calls.length, 3)
  for (const c of calls) {
    assert.equal(c.init.method, 'GET')
    assert.equal(c.init.credentials, 'omit')
    assert.equal(c.init.redirect, 'manual')
    assert.deepEqual(Object.keys(c.init.headers).sort(), ['Accept', 'User-Agent'])
    assert.equal(c.init.headers['User-Agent'], ALERT_USER_AGENT)
    assert.ok(!Object.keys(c.init.headers).some((h) => /cookie|authorization/i.test(h)))
    assert.equal(new URL(c.url).origin, 'https://www.reddit.com')
    assert.doesNotMatch(c.url, /\.json|\/api\/|oauth|login/)
  }
  const p = new PoliteFetcher(f, clock)
  await assert.rejects(p.get('https://oauth.reddit.com/api/v1/me'), /Only https:\/\/www\.reddit\.com/)
})

test('robots.txt that blocks the feed path stops the run before any feed is fetched', async () => {
  const clock = fakeClock()
  const { f, calls } = fakeFetch(clock, () => ({ status: 200, body: 'User-agent: *\nDisallow: /\n' }))
  const r = await checkRedditFeeds({ keywords: ['Mercor'], subreddits: ['beermoney'] }, deps(clock, f))
  assert.equal(r.status, 'blocked')
  assert.deepEqual(calls.map((c) => new URL(c.url).pathname), ['/robots.txt'])
  // robots.txt that errors is treated as not allowed.
  const e = fakeFetch(clock, () => ({ status: 503 }))
  assert.equal((await checkRedditFeeds({ keywords: ['Mercor'], subreddits: ['beermoney'] }, deps(clock, e.f))).status, 'blocked')
})

// ---------------------------------------------------------------------------------------------
// Matching, cache, freshness
// ---------------------------------------------------------------------------------------------

test('a check returns matches with title, subreddit, link and time; fresh means under an hour; non-matches drop', async () => {
  const clock = fakeClock()
  const { f } = fakeFetch(clock, (u) => {
    if (u.endsWith('robots.txt')) return { status: 200, body: ROBOTS_OK }
    if (u.includes('/r/beermoney/')) return { status: 200, body: feed(entry('t3_a1', 'beermoney', 'Mercor payouts?', iso(20 * MIN)), entry('t3_a2', 'beermoney', 'Unrelated', iso(5 * MIN))) }
    return { status: 200, body: feed(entry('t3_b1', 'WorkOnline', 'Is a side hustle in AI training jobs real?', iso(3 * 60 * MIN)), entry('t3_old', 'WorkOnline', 'Mercor', iso(9 * 24 * 60 * MIN))) }
  })
  const r = await checkRedditFeeds({ keywords: ['Mercor', 'side hustle', 'AI training jobs'], subreddits: ['beermoney', 'WorkOnline'] }, deps(clock, f))
  assert.equal(r.status, 'ok')
  assert.equal(r.requests, 3)
  assert.deepEqual(
    r.matches.map((m) => [m.id, m.subreddit, m.fresh, m.keywords]),
    [
      ['t3_a1', 'beermoney', true, ['Mercor']],
      ['t3_b1', 'WorkOnline', false, ['side hustle', 'AI training jobs']],
    ],
  )
  assert.equal(r.matches[0].url, 'https://www.reddit.com/r/beermoney/comments/a1/some_slug/')
  assert.equal(r.matches[0].title, 'Mercor payouts?')
})

test('cache dedupes by item id: across feeds in one run and across runs; robots.txt is read once a day', async () => {
  const clock = fakeClock()
  const same = feed(entry('t3_dup', 'beermoney', 'Mercor question', iso(MIN)))
  const { f, calls } = fakeFetch(clock, (u) => (u.endsWith('robots.txt') ? { status: 200, body: ROBOTS_OK } : { status: 200, body: same }))
  const d = deps(clock, f)
  const r1 = await checkRedditFeeds({ keywords: ['Mercor'], subreddits: ['beermoney', 'BeerMoney'] }, d)
  assert.equal(r1.matches.length, 1)
  const r2 = await checkRedditFeeds({ keywords: ['Mercor'], subreddits: ['beermoney'] }, d)
  assert.equal(r2.matches.length, 0)
  assert.equal(calls.filter((c) => c.url.endsWith('robots.txt')).length, 1)
})

test('a 429 that will not clear stops the run with a note and keeps what it found', async () => {
  const clock = fakeClock()
  const { f, calls } = fakeFetch(clock, (u) => {
    if (u.endsWith('robots.txt')) return { status: 200, body: ROBOTS_OK }
    if (u.includes('/r/beermoney/')) return { status: 200, body: feed(entry('t3_k1', 'beermoney', 'Mercor', iso(MIN))) }
    return { status: 429 }
  })
  const r = await checkRedditFeeds({ keywords: ['Mercor'], subreddits: ['beermoney', 'WorkOnline', 'sidehustle'] }, deps(clock, f))
  assert.equal(r.status, 'rate_limited')
  assert.equal(r.matches.length, 1)
  assert.ok(!calls.some((c) => c.url.includes('/r/sidehustle/')), 'no request after giving up')
})

// ---------------------------------------------------------------------------------------------
// Desk actions: nothing posts; drafts go through PLAT-539
// ---------------------------------------------------------------------------------------------

function fakeDb(opts: { tables: boolean; communities?: Record<string, unknown>[] }) {
  const sql: { text: string; params: unknown[] }[] = []
  const matches = new Map<string, Record<string, unknown>>()
  const drafts: Record<string, unknown>[] = []
  let settings: Record<string, unknown> | null = null
  const missing = () => Object.assign(new Error('relation "staff_referral_community_alerts" does not exist'), { code: '42P01' })
  const q: Query = async (text, params = []) => {
    sql.push({ text, params })
    if (/insert into rcg\.desk_events/.test(text)) return { rows: [] }
    if (/staff_referral_community_alert/.test(text) && !opts.tables) throw missing()
    if (/from staff_referral_community_alerts/.test(text)) return { rows: settings ? [settings] : [] }
    if (/^insert into staff_referral_community_alerts/.test(text.trim())) {
      settings = settings
        ? { ...settings, last_checked_at: params[4], last_note: params[5] }
        : { keywords: params[2], subreddits: params[3], last_checked_at: params[4], last_note: params[5] }
      return { rows: [settings] }
    }
    if (/^insert into staff_referral_community_alert_matches/.test(text.trim())) {
      const id = String(params[1])
      if (matches.has(id)) return { rows: [] }
      matches.set(id, { item_id: id, subreddit: params[2], title: params[3], url: params[4], published_at: params[5], keywords: params[6], status: 'new', draft_id: '' })
      return { rows: [{ item_id: id }] }
    }
    if (/from staff_referral_community_alert_matches/.test(text)) return { rows: matches.has(String(params[1])) ? [matches.get(String(params[1]))!] : [] }
    if (/^update staff_referral_community_alert_matches/.test(text.trim())) {
      const m = matches.get(String(params[1]))!
      if (/status = 'drafted'/.test(text)) Object.assign(m, { status: 'drafted', draft_id: params[2] })
      else m.status = params[2]
      return { rows: [m] }
    }
    if (/from staff_referral_communities/.test(text)) return { rows: opts.communities || [] }
    if (/^insert into staff_referral_community_drafts/.test(text.trim())) {
      drafts.push({ text, params })
      return { rows: [] }
    }
    throw new Error(`unexpected SQL: ${text}`)
  }
  return { q, sql, matches, drafts }
}

function feedDeps(clock: ReturnType<typeof fakeClock>) {
  const { f, calls } = fakeFetch(clock, (u) =>
    u.endsWith('robots.txt') ? { status: 200, body: ROBOTS_OK } : { status: 200, body: feed(entry('t3_m1', 'beermoney', 'Mercor anyone?', iso(5 * MIN))) },
  )
  return { d: deps(clock, f), calls }
}

test('Check now stores new matches by id, then a second check stores nothing new; no posting SQL or request', async () => {
  resetAlertCooldown()
  const clock = fakeClock()
  const db = fakeDb({ tables: true })
  const { d, calls } = feedDeps(clock)
  const r1 = await runAlertCheck(db.q, 'rob@x', { keywords: ['Mercor'], subreddits: ['beermoney'] }, d)
  assert.ok(r1.ok && r1.saved)
  assert.equal(r1.ok && r1.matches.length, 1)
  // Cooldown: a second click within a minute is refused without any request.
  const before = calls.length
  const again = await runAlertCheck(db.q, 'rob@x', {}, d)
  assert.equal(again.ok, false)
  assert.equal(calls.length, before)
  clock.t += 2 * MIN
  d.seen = new SeenCache() // a new server instance: only the table dedupes now
  const r2 = await runAlertCheck(db.q, 'rob@x', {}, d)
  assert.ok(r2.ok)
  assert.equal(r2.ok && r2.matches.length, 0)
  assert.equal(db.matches.size, 1)
  for (const c of calls) assert.equal(c.init.method, 'GET')
  for (const s of db.sql) assert.doesNotMatch(s.text, /staff_referral_community_drafts|posted_url|status = 'posted'|delete /i)
})

test('without the PLAT-658 tables: Check now still works on typed keywords, saves nothing, and says the database step is needed', async () => {
  resetAlertCooldown()
  const clock = fakeClock()
  const db = fakeDb({ tables: false })
  const { d } = feedDeps(clock)
  const r = await runAlertCheck(db.q, 'rob@x', { keywords: 'Mercor', subreddits: 'beermoney' }, d)
  assert.ok(r.ok)
  assert.equal(r.ok && r.saved, false)
  assert.match(r.ok ? r.note : '', /database step/)
  assert.equal(r.ok && r.matches.length, 1)
  const m = await saveAlertMatch(db.q, 'rob@x', { id: 't3_m1', action: 'draft' })
  assert.equal(m.ok, false)
  assert.match(m.ok ? '' : m.error, /database step/)
})

test('Make a draft: a comment draft with no link, status draft, in the matching community; nothing posts', async () => {
  resetAlertCooldown()
  const clock = fakeClock()
  const community = { id: 'rcm_b', kind: 'reddit', name: 'r/beermoney', url: 'https://www.reddit.com/r/beermoney/', status: 'active' }
  const db = fakeDb({ tables: true, communities: [community] })
  await runAlertCheck(db.q, 'rob@x', { keywords: ['Mercor'], subreddits: ['beermoney'] }, feedDeps(clock).d)
  const r = await saveAlertMatch(db.q, 'rob@x', { id: 't3_m1', action: 'draft' })
  assert.ok(r.ok)
  assert.equal(r.ok && r.match.status, 'drafted')
  assert.equal(db.drafts.length, 1)
  const ins = db.drafts[0] as { text: string; params: unknown[] }
  assert.match(ins.text, /values \(\$1, \$2, \$3, \$4, 'comment', '', '', '', ''\)/)
  assert.equal(ins.params[2], 'rcm_b')
  assert.doesNotMatch(ins.text, /approved|posted/)
  // Twice is refused.
  assert.equal((await saveAlertMatch(db.q, 'rob@x', { id: 't3_m1', action: 'draft' })).ok, false)
})

test('Make a draft needs the subreddit on the Communities tab first (rules copied)', async () => {
  resetAlertCooldown()
  const clock = fakeClock()
  const db = fakeDb({ tables: true, communities: [] })
  await runAlertCheck(db.q, 'rob@x', { keywords: ['Mercor'], subreddits: ['beermoney'] }, feedDeps(clock).d)
  const r = await saveAlertMatch(db.q, 'rob@x', { id: 't3_m1', action: 'draft' })
  assert.equal(r.ok, false)
  assert.match(r.ok ? '' : r.error, /Add r\/beermoney on the Communities tab first/)
  assert.equal(db.drafts.length, 0)
})

test('nothing posts: the alert code has no write call to Reddit and no POST, PUT or DELETE', () => {
  for (const file of ['lib/community/reddit-alerts.ts', 'lib/staff/data/community-alerts.ts']) {
    const src = readFileSync(file, 'utf8')
    assert.doesNotMatch(src, /method:\s*'(POST|PUT|PATCH|DELETE)'/)
    assert.doesNotMatch(src, /oauth\.reddit\.com|\/api\/(submit|comment|vote)|access_token|document\.cookie|Cookie'/i)
  }
})

test('voice: desk copy is first person singular, never we, our or us, and has no em dashes', () => {
  for (const file of ['components/staff/community/reddit-alerts-panel.tsx', 'lib/staff/data/community-alerts.ts', 'lib/community/reddit-alerts.ts']) {
    const strings = [...readFileSync(file, 'utf8').matchAll(/(["'`])((?:(?!\1)[^\\\n]|\\.){12,})\1/g)].map((m) => m[2])
    for (const s of strings) {
      assert.doesNotMatch(s, /\b(we|our|us)\b/i, `${file}: ${s}`)
      assert.doesNotMatch(s, /—/, `${file}: ${s}`)
    }
    assert.doesNotMatch(readFileSync(file, 'utf8'), /—/)
  }
})
