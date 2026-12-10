/**
 * PLAT-551, real Postgres: db/rcg_staff_role.sql then db/rcg_blog_posts.sql on the platform table
 * DDL fixture, then the Blog desk API and the public reads run as rcg_staff. Proves the SQL runs
 * under the role's grants (no DELETE), publish and schedule work, and the public list shows only
 * live posts.
 *
 * Runs only when TEST_DATABASE_URL is a local superuser URL (throwaway initdb cluster).
 * Creates database rcg_blog_it and role rcg_staff, and drops both at the end.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { skipUnlessSafeTestDb, testDatabaseUrl } from '@/lib/test/safe-test-db'
import { NextRequest } from 'next/server'
import pg from 'pg'
import { readyRcgPost } from '../../../test/fixtures/rcg-blog-post'
import { blogGet, blogPatch, blogPost } from '../blog-api'
import { SESSION_COOKIE, signSession } from '../session'
import { getLiveRcgBlogPost, listLiveRcgBlogPosts } from './blog'
import type { Query } from './query'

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

const DB = 'rcg_blog_it'
const root = join(__dirname, '..', '..', '..')
const ROLE_SQL = readFileSync(join(root, 'db', 'rcg_staff_role.sql'), 'utf8')
const BLOG_SQL = readFileSync(join(root, 'db', 'rcg_blog_posts.sql'), 'utf8')
const TABLES_SQL = readFileSync(join(root, 'test', 'fixtures', 'platform-rcg-tables.sql'), 'utf8')

const withDb = (u: string, db: string, user?: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  if (user) {
    x.username = user
    x.password = 'role-test-password'
  }
  return x.toString()
}

let owner: pg.Client
let staff: pg.Pool
let q: Query
const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (method: string, body?: unknown, path = '/api/staff/blog') =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method,
    headers: { cookie: `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}`, 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

test.before(async () => {
  if (skip) return
  const boot = new pg.Client({ connectionString: admin })
  await boot.connect()
  await boot.query(`drop database if exists ${DB}`)
  await boot.query(`drop role if exists rcg_staff`)
  await boot.query(`create database ${DB}`)
  await boot.end()
  owner = new pg.Client({ connectionString: withDb(admin, DB) })
  await owner.connect()
  await owner.query(TABLES_SQL)
  await owner.query(ROLE_SQL.replace(":'rcg_staff_password'", "'role-test-password'"))
  staff = new pg.Pool({ connectionString: withDb(admin, DB, 'rcg_staff'), max: 2 })
  q = async (text, params = []) => staff.query(text, params as unknown[]) as unknown as { rows: Record<string, unknown>[] }
})

test.after(async () => {
  if (skip) return
  await staff?.end().catch(() => {})
  await owner?.end().catch(() => {})
  const boot = new pg.Client({ connectionString: admin })
  await boot.connect()
  await boot.query(`drop database if exists ${DB}`)
  await boot.query(`drop role if exists rcg_staff`)
  await boot.end()
})

test('PLAT-551 pg: before the migration, the desk names the file and the public blog is empty', { skip }, async () => {
  const r = await blogGet(req('GET'), env, q)
  assert.equal(r.status, 503)
  assert.match(String(((await r.json()) as { error: string }).error), /rcg_blog_posts\.sql/)
  await assert.rejects(listLiveRcgBlogPosts(q), /not set up yet/)
})

test('PLAT-551 pg: after the migration, draft, publish, schedule, queue and remove run as rcg_staff', { skip }, async () => {
  await owner.query(BLOG_SQL)
  await owner.query(BLOG_SQL) // idempotent

  const draft = await blogPost(req('POST', { ...readyRcgPost(), active: false }), env, q)
  assert.equal(draft.status, 200, JSON.stringify(await draft.clone().json()))
  const id = ((await draft.json()) as { post: { id: string } }).post.id
  assert.deepEqual(await listLiveRcgBlogPosts(q), [], 'a draft is not on the site')

  const pub = await blogPatch(req('PATCH', { id, active: true }), env, q)
  assert.equal(pub.status, 200, JSON.stringify(await pub.clone().json()))
  const live = await getLiveRcgBlogPost(q, 'ai-data-training-work-plan')
  assert.ok(live, 'live on /blog/ai-data-training-work-plan')
  assert.ok(live.publishedAt)
  const logged = await owner.query(`select platform_url from staff_desk_events where workspace_id = 'rob-referrals' and desk = 'blog'`)
  assert.ok(logged.rows.some((r) => r.platform_url === 'https://robertcgregory.com/blog/ai-data-training-work-plan'))

  // Edit of a live post keeps it live and stamps a modified date.
  const edit = await blogPatch(req('PATCH', { ...readyRcgPost({ bodyMarkdown: `${readyRcgPost().bodyMarkdown}\n\nUpdated.` }), id, active: true }), env, q)
  assert.equal(edit.status, 200, JSON.stringify(await edit.clone().json()))
  assert.ok((await getLiveRcgBlogPost(q, 'ai-data-training-work-plan'))?.dateModified)

  // Syndication: published only with a live URL.
  const mark = await blogPatch(req('PATCH', { action: 'syndication', id, target: 'quora', op: 'publish', liveUrl: 'https://www.quora.com/What-is-AI-data-training/answer/Rob' }), env, q)
  assert.equal(mark.status, 200)
  const queue = (await (await blogGet(req('GET', undefined, '/api/staff/blog?view=syndication'), env, q)).json()) as {
    groups: { target: string; rows: { status: string }[] }[]
  }
  assert.equal(queue.groups.find((g) => g.target === 'quora')?.rows[0].status, 'published')

  // PLAT-1102 B5: a second post whose slot has passed is NOT live on read and a Staff visit does not release it:
  // only the blog-release cron does, after its release-time re-check (lib/staff/blog-auto-real-pg.test.ts).
  const second = await blogPost(req('POST', { ...readyRcgPost({ slug: 'second-post', title: 'Land UGC Creator Work With a Clear Plan' }), active: false }), env, q)
  const id2 = ((await second.json()) as { post: { id: string } }).post.id
  await owner.query(`update staff_referral_blog_posts set scheduled_at = now() - interval '1 minute' where id = $1`, [id2])
  assert.deepEqual((await listLiveRcgBlogPosts(q)).map((p) => p.slug).sort(), ['ai-data-training-work-plan'])
  await blogGet(req('GET'), env, q)
  const notReleased = await owner.query(`select active from staff_referral_blog_posts where id = $1`, [id2])
  assert.deepEqual(notReleased.rows[0], { active: false })
  await owner.query(`update staff_referral_blog_posts set active = true, scheduled_at = null where id = $1`, [id2])

  // Unpublish then remove: soft, since rcg_staff has no DELETE.
  await blogPatch(req('PATCH', { id: id2, active: false, scheduledAt: null }), env, q)
  assert.equal((await blogPatch(req('PATCH', { action: 'remove', id: id2 }), env, q)).status, 200)
  const gone = await owner.query(`select removed_at from staff_referral_blog_posts where id = $1`, [id2])
  assert.ok(gone.rows[0].removed_at)
  await assert.rejects(q(`delete from staff_referral_blog_posts where id = $1`, [id]), (e) => (e as { code?: string }).code === '42501')
})
