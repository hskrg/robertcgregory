import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { readyRcgPost } from '../../test/fixtures/rcg-blog-post'
import { WRITER_NOT_HERE, blogGet, blogPatch, blogPost } from './blog-api'
import type { Query, Row } from './data/query'
import { SESSION_COOKIE, signSession } from './session'
import { rcgBlogPreflightDeps } from './blog-preflight'

// PLAT-618 P2: no network in tests (the link probe), and board cards are captured, not filed.
const cards: Array<{ event: string; body: string }> = []
rcgBlogPreflightDeps.probe = async () => ({ brokenLinks: [] })
rcgBlogPreflightDeps.sink = () => (e) => void cards.push(e)

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (path: string, method = 'GET', who?: string, body?: unknown) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method,
    headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}`, 'content-type': 'application/json' } : {},
    body: body === undefined ? undefined : JSON.stringify(body),
  })
const ROB = 'rob@example.com'

/** In-memory stand-in for staff_referral_blog_posts, answering the statements data/blog.ts sends. */
function fakeDb() {
  const rows = new Map<string, Row>()
  const sql: string[] = []
  const events: unknown[][] = []
  const view = (r: Row): Row => {
    const due = r.scheduled_at != null && new Date(String(r.scheduled_at)).getTime() <= Date.now()
    return { ...r, live: r.active === true || due }
  }
  const q: Query = async (text, params = []) => {
    const p = params as unknown[]
    sql.push(text)
    if (text.includes('rcg.desk_events')) {
      events.push(p)
      return { rows: [] }
    }
    if (/^select id from staff_referral_blog_posts where slug/.test(text)) {
      return { rows: [...rows.values()].filter((r) => r.slug === p[0] && r.id !== p[1]).map((r) => ({ id: r.id })) }
    }
    if (/where id = \$1 and removed_at is null limit 1/.test(text)) {
      const r = rows.get(String(p[0]))
      return { rows: r && !r.removed_at ? [view(r)] : [] }
    }
    if (/where removed_at is null order by/.test(text)) return { rows: [...rows.values()].filter((r) => !r.removed_at).map(view) }
    if (/^update staff_referral_blog_posts set active = true/.test(text)) return { rows: [] }
    if (/^insert into staff_referral_blog_posts/.test(text)) {
      const [id, slug, title, post_date, category, excerpt, minutes, body_markdown, active, scheduled_at, meta, syndication] = p
      const prior = rows.get(String(id))
      const r: Row = {
        ...(prior || { syndication: JSON.parse(String(syndication)), published_at: null }),
        id, slug, title, post_date, category, excerpt, minutes, body_markdown, active, scheduled_at,
        meta: JSON.parse(String(meta)),
        published_at: active ? prior?.published_at || new Date().toISOString() : prior?.published_at || null,
        updated_at: new Date().toISOString(),
      }
      rows.set(String(id), r)
      return { rows: [view(r)] }
    }
    if (/^update staff_referral_blog_posts set syndication/.test(text)) {
      const r = rows.get(String(p[0]))
      if (!r) return { rows: [] }
      r.syndication = JSON.parse(String(p[1]))
      return { rows: [view(r)] }
    }
    if (/^update staff_referral_blog_posts set removed_at/.test(text)) {
      const r = rows.get(String(p[0]))
      if (r) r.removed_at = new Date().toISOString()
      return { rows: [] }
    }
    throw new Error(`unexpected SQL: ${text.slice(0, 80)}`)
  }
  return { q, rows, sql, events }
}

const json = async (r: Response) => (await r.json()) as Record<string, unknown>

test('PLAT-551: Blog API is owners only, and Connecting soon without RCG_DATABASE_URL', async () => {
  assert.equal((await blogGet(req('/api/staff/blog'), env, null)).status, 401)
  assert.equal((await blogPost(req('/api/staff/blog', 'POST', 'someone@example.com', {}), env, null)).status, 403)
  for (const r of [
    await blogGet(req('/api/staff/blog', 'GET', ROB), env, null),
    await blogPatch(req('/api/staff/blog', 'PATCH', ROB, {}), env, null),
  ]) {
    assert.equal(r.status, 503)
    assert.match(String((await json(r)).error), /Blog is not connected to RCG data yet/)
  }
})

test('PLAT-551: before the migration runs, the desk says which file to run', async () => {
  const q: Query = async () => {
    throw Object.assign(new Error('relation does not exist'), { code: '42P01' })
  }
  const r = await blogGet(req('/api/staff/blog', 'GET', ROB), env, q)
  assert.equal(r.status, 503)
  assert.match(String((await json(r)).error), /db\/rcg_blog_posts\.sql/)
})

test('PLAT-551: a draft saves with gaps; publish is refused until every check passes, with the reasons', async () => {
  const db = fakeDb()
  const draft = readyRcgPost({ bodyMarkdown: 'Short draft. You will earn $500 a week guaranteed.', active: false })
  const saved = await blogPost(req('/api/staff/blog', 'POST', ROB, draft), env, db.q)
  assert.equal(saved.status, 200)
  const post = (await json(saved)).post as { id: string; active: boolean; problems: string[]; syndication: unknown[] }
  assert.equal(post.active, false)
  assert.equal(post.syndication.length, 5, 'every draft carries a label per destination')
  assert.ok(post.problems.some((p) => /disclosure/i.test(p)), 'missing referral disclosure is a gap')
  assert.ok(post.problems.some((p) => /income/i.test(p)), 'income claim is a gap')

  const refused = await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { id: post.id, active: true }), env, db.q)
  assert.equal(refused.status, 400)
  const body = await json(refused)
  assert.match(String(body.error), /not ready to publish/)
  assert.ok(Array.isArray(body.problems) && body.problems.length > 0)
  assert.equal(db.rows.get(post.id)?.active, false)
})

test('PLAT-551: publish goes live on robertcgregory.com/blog and logs the canonical URL', async () => {
  const db = fakeDb()
  const r = await blogPost(req('/api/staff/blog', 'POST', ROB, { ...readyRcgPost(), active: true }), env, db.q)
  assert.equal(r.status, 200, JSON.stringify(await r.clone().json()))
  const post = (await json(r)).post as { id: string; active: boolean; problems: string[] }
  assert.equal(post.active, true)
  assert.deepEqual(post.problems, [])
  assert.ok(db.events.some((e) => e.includes('https://robertcgregory.com/blog/ai-data-training-work-plan')), 'desk log has the live URL')
  assert.ok(!db.sql.some((s) => /wordpress|wp-json/i.test(s)))

  const list = await json(await blogGet(req('/api/staff/blog', 'GET', ROB), env, db.q))
  assert.equal((list.posts as unknown[]).length, 1)

  // Slugs stay unique.
  const dup = await blogPost(req('/api/staff/blog', 'POST', ROB, { ...readyRcgPost(), active: false }), env, db.q)
  assert.equal(dup.status, 400)
  assert.match(String((await json(dup)).error), /already used/)

  // Live posts must be unpublished before Remove.
  const rm = await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { action: 'remove', id: post.id }), env, db.q)
  assert.equal(rm.status, 400)
  await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { id: post.id, active: false, scheduledAt: null }), env, db.q)
  assert.equal((await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { action: 'remove', id: post.id }), env, db.q)).status, 200)
  assert.ok(db.rows.get(post.id)?.removed_at, 'Remove is soft (no DELETE grant)')
})

test('PLAT-551: approving to a future Tuesday stays off the site until the slot', async () => {
  const db = fakeDb()
  const created = await json(await blogPost(req('/api/staff/blog', 'POST', ROB, { ...readyRcgPost(), active: false }), env, db.q))
  const id = (created.post as { id: string }).id
  const later = new Date(Date.now() + 9 * 86_400_000).toISOString()
  const r = await json(await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { id, active: true, scheduledAt: later }), env, db.q))
  const post = r.post as { active: boolean; scheduledAt: string | null }
  assert.equal(post.active, false)
  assert.ok(post.scheduledAt)
})

test('PLAT-551: syndication rows are marked published only with a live URL, after the original is live', async () => {
  const db = fakeDb()
  const draft = await json(await blogPost(req('/api/staff/blog', 'POST', ROB, { ...readyRcgPost(), active: false }), env, db.q))
  const id = (draft.post as { id: string }).id
  const mark = (body: Record<string, unknown>) => blogPatch(req('/api/staff/blog', 'PATCH', ROB, { action: 'syndication', id, ...body }), env, db.q)

  const early = await mark({ target: 'medium', op: 'publish', liveUrl: 'https://medium.com/@rob/x-1' })
  assert.equal(early.status, 400)
  assert.match(String((await json(early)).error), /robertcgregory.com first/)

  await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { id, active: true }), env, db.q)
  const noUrl = await mark({ target: 'medium', op: 'publish', liveUrl: '' })
  assert.equal(noUrl.status, 400)
  const ok = await mark({ target: 'medium', op: 'publish', liveUrl: 'https://medium.com/@rob/x-1' })
  assert.equal(ok.status, 200)
  assert.equal((await mark({ target: 'reddit-profile', op: 'who', who: 'grok' })).status, 200)
  assert.equal((await mark({ target: 'nope', op: 'skip' })).status, 400)

  const q = await json(await blogGet(req('/api/staff/blog?view=syndication', 'GET', ROB), env, db.q))
  const groups = q.groups as { target: string; rows: { status: string; who: string; liveUrl?: string }[] }[]
  assert.deepEqual(groups.map((g) => [g.target, g.rows[0].status, g.rows[0].who]), [
    ['medium', 'published', 'grok'],
    ['quora', 'ready', 'grok'],
    ['reddit-profile', 'ready', 'grok'],
    ['linkedin-article', 'ready', 'grok'],
    ['substack', 'skipped', 'rob'],
  ])
  assert.equal(groups[0].rows[0].liveUrl, 'https://medium.com/@rob/x-1')
})

test('PLAT-551: the brand writer actions answer plainly instead of running', async () => {
  const db = fakeDb()
  for (const action of ['writeDraft', 'fillCalendar', 'fixGaps', 'fixAllGaps', 'makeImage']) {
    const r = await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { action }), env, db.q)
    assert.equal(r.status, 400)
    assert.equal((await json(r)).error, WRITER_NOT_HERE)
  }
  assert.deepEqual(db.sql, [])
})

test('PLAT-618 P2: publishing a duplicate topic is a hard fail with measured vs limit', async () => {
  const db = fakeDb()
  const first = await blogPost(req('/api/staff/blog', 'POST', ROB, { ...readyRcgPost(), active: true }), env, db.q)
  assert.equal(first.status, 200)
  const dup = await blogPost(req('/api/staff/blog', 'POST', ROB, { ...readyRcgPost({ slug: 'ai-data-training-work-plan-2' }), active: true }), env, db.q)
  assert.equal(dup.status, 400)
  const body = await json(dup)
  assert.match(String(body.error), /^This post is not ready to publish\. Preflight blocks/)
  assert.ok((body.failing as Array<{ id: string }>).some((f) => f.id === 'blog.duplicate-topic'))
})

test('PLAT-618 P2: Run preflight repairs in code (first person, never we/our/us); copy rules go to review; there is no owner override', async () => {
  const db = fakeDb()
  // One internal link short and an unknown /go link: both are code repairs.
  const ready = readyRcgPost()
  const body = ready.bodyMarkdown
    .replace(', [my home page](https://robertcgregory.com/)', '')
    .replace('[find projects](https://robertcgregory.com/find-projects), ', '')
    .replace('## Frequently asked questions', 'Start with [the signup page](/go/not-a-real-link).\n\n## Frequently asked questions')
  const saved = await blogPost(req('/api/staff/blog', 'POST', ROB, { ...ready, bodyMarkdown: body, active: false }), env, db.q)
  const id = ((await json(saved)).post as { id: string }).id
  const run = await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { action: 'runPreflight', id }), env, db.q)
  const out = await json(run)
  const post = out.post as { preflight: { status: string }; bodyMarkdown: string }
  assert.equal(post.preflight.status, 'passed', JSON.stringify(out))
  assert.doesNotMatch(post.bodyMarkdown, /\/go\/not-a-real-link/)
  assert.match(post.bodyMarkdown, /the signup page/)
  assert.doesNotMatch(String(out.note), /\b(we|our|us)\b/i)
  assert.doesNotMatch(post.bodyMarkdown.replace(ready.bodyMarkdown, ''), /\bour\b/i)

  // An income promise is an RCG copy rule; no writer here, so it goes to review with how to pass.
  const bad = await blogPost(
    req('/api/staff/blog', 'POST', ROB, { ...readyRcgPost({ slug: 'other-post', title: 'Plan steady AI training work weekly', targetQuery: 'AI training work weekly' }), bodyMarkdown: `${ready.bodyMarkdown}\n\nYou will earn $500 a week guaranteed.`, active: false }),
    env,
    db.q,
  )
  const badId = ((await json(bad)).post as { id: string }).id
  cards.length = 0
  const red = await json(await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { action: 'runPreflight', id: badId }), env, db.q))
  const redPost = red.post as { preflight: { status: string; review: Array<{ checkId: string; whyNotAutomatic: { blocker: string } }> } }
  assert.equal(redPost.preflight.status, 'needs_review')
  const copy = redPost.preflight.review.find((r) => r.checkId === 'rcg.referral-copy')
  assert.ok(copy, JSON.stringify(redPost.preflight.review.map((r) => r.checkId)))
  assert.equal(copy!.whyNotAutomatic.blocker, 'missing-generator-option')
  assert.equal(cards.length, 1)
  assert.match(cards[0].body, /What it takes to pass/)
  // PLAT-876 (Rob 12/7): no overrides. The old preflightOverride action is refused and changes nothing.
  const overRes = await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { action: 'preflightOverride', id: badId, reason: 'Quoted from a public job ad.' }), env, db.q)
  assert.equal(overRes.status, 400)
  assert.equal(String((await json(overRes)).error), 'Unknown action.')
  assert.ok(!cards.some((c) => c.event === 'overridden'), 'no override card')
  const after = await json(await blogPatch(req('/api/staff/blog', 'PATCH', ROB, { action: 'runPreflight', id: badId }), env, db.q))
  assert.equal((after.post as { preflight: { status: string } }).preflight.status, 'needs_review', 'still in review')
})
