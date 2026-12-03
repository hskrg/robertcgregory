import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { rcgLibraryAssets } from './data/social'
import { rcgStaffBrand } from './rcg-brand'
import { rcgSocialApi } from './social-adapter'
import { socialGet } from './social-api'
import { SESSION_COOKIE, signSession } from './session'

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const get = (path: string, who?: string) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), { headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}` } : {} })

const rows = [
  { id: 'sp_1', status: 'scheduled', title: '', caption: 'How I pick a referral partner\nBody', media_urls: ['https://platform.hskrg.com/api/rob-media/a.png'], cover_url: '', created_at: '2026-12-01T10:00:00Z' },
  { id: 'sp_2', status: 'held', title: 'My long video', caption: 'x', media_urls: ['https://platform.hskrg.com/api/rob-media/b.mp4'], cover_url: 'https://platform.hskrg.com/api/rob-media/b-cover.png', created_at: '2026-12-02T10:00:00Z' },
  // The same picture on another channel is one Library row; cancelled posts and non-https values are left out.
  { id: 'sp_3', status: 'scheduled', title: '', caption: 'sp_abc123', media_urls: ['https://platform.hskrg.com/api/rob-media/a.png', 'javascript:alert(1)'], cover_url: '', created_at: '2026-11-30T10:00:00Z' },
  { id: 'sp_4', status: 'cancelled', title: 'Gone', caption: '', media_urls: ['https://platform.hskrg.com/api/rob-media/c.png'], cover_url: '', created_at: '2026-12-03T10:00:00Z' },
]

test('PLAT-871 Library: one row per file, newest first, named from the post, never a raw id', () => {
  const assets = rcgLibraryAssets(rows)
  assert.deepEqual(assets.map((a) => [a.name, a.kind, a.url.split('/').pop()]), [
    ['My long video', 'video', 'b.mp4'],
    ['My long video', 'image', 'b-cover.png'],
    ['How I pick a referral partner', 'image', 'a.png'],
  ])
  assert.equal(new Set(assets.map((a) => a.id)).size, assets.length)
  assert.equal(assets[0].createdAt, '2026-12-02T10:00:00.000Z')
  assert.deepEqual(rcgLibraryAssets([{ id: 'sp_9', status: 'held', title: '', caption: 'spo_abc', media_urls: ['https://x.example/v.mp4'] }]).map((a) => a.name), ['Untitled video'])
})

test('PLAT-871 Library API: owners only, read only (one SELECT), Connecting soon with no database', async () => {
  assert.equal((await socialGet(get('/api/staff/social?view=library'), env, null)).status, 401)
  assert.equal((await socialGet(get('/api/staff/social?view=library', 'rob@example.com'), env, null)).status, 503)
  const sql: string[] = []
  const q = async (text: string) => {
    sql.push(text)
    return { rows, rowCount: rows.length }
  }
  const res = await socialGet(get('/api/staff/social?view=library', 'rob@example.com'), env, q as never)
  assert.equal(res.status, 200)
  const body = (await res.json()) as { assets: unknown[]; canUpload: boolean }
  assert.equal(body.assets.length, 3)
  assert.equal(body.canUpload, false)
  assert.equal(sql.length, 1)
  assert.match(sql[0], /^select \* from rcg\.social_posts/)
})

test('PLAT-871 adapter: the Library lists only (no upload, no add link)', async () => {
  const calls: string[] = []
  const api = rcgSocialApi(async (url) => {
    calls.push(url)
    return new Response('{"assets":[],"canUpload":false}', { status: 200 })
  })
  assert.deepEqual(await api.listLibrary!(), { assets: [], canUpload: false })
  assert.deepEqual(calls, ['/api/staff/social?view=library'])
  const more = api as unknown as Record<string, unknown>
  assert.equal(more.uploadLibraryFile, undefined)
  assert.equal(more.addLibraryUrl, undefined)
})

test('PLAT-871 Social pages: Calendar, Library and Spec are on the desk and each has a page file', () => {
  const pages = rcgStaffBrand().pages!.social
  for (const name of ['calendar', 'library', 'spec']) {
    assert.ok(pages.some((p) => p.href === `/staff/social/${name}`), name)
    assert.ok(existsSync(join(process.cwd(), 'app/staff/(desk)/social', name, 'page.tsx')), name)
  }
  // With the extras module off, only the core pages show.
  assert.deepEqual(rcgStaffBrand(['staff.social']).pages!.social.map((p) => p.label), ['Queue', 'Calendar', 'Write'])
  const spec = readFileSync(join(process.cwd(), 'content/creative-qa-spec.md'), 'utf8')
  assert.match(spec, /^# Creative QA spec/)
})
