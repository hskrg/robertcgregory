import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { robMediaPublicUrl, robMediaR2Config } from './data/media-store'
import { RCG_SITE_LINK, RCG_YOUTUBE_TITLE_MAX, composeYoutubeCaption } from './data/social-actions'
import { RCG_QUEUE_APPROVE_NOTE, rcgSocialApi } from './social-adapter'
import { socialGet, socialMedia, socialPost } from './social-api'
import { SESSION_COOKIE, signSession } from './session'

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (path: string, method = 'GET', who?: string) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method,
    headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}`, 'content-type': 'application/json' } : {},
    body: method === 'POST' ? '{"action":"write"}' : undefined,
  })

test('PLAT-577 R5: Social API is owners only, and Connecting soon without RCG_DATABASE_URL', async () => {
  assert.equal((await socialGet(req('/api/staff/social'), env, null)).status, 401)
  assert.equal((await socialPost(req('/api/staff/social', 'POST', 'someone@example.com'), env, null, null)).status, 403)
  for (const r of [
    await socialGet(req('/api/staff/social', 'GET', 'rob@example.com'), env, null),
    await socialPost(req('/api/staff/social', 'POST', 'rob@example.com'), env, null, null),
    await socialMedia(req('/api/staff/social/media', 'POST', 'rob@example.com'), env, null, null),
  ]) {
    assert.equal(r.status, 503)
    assert.match(String(((await r.json()) as { error: string }).error), /Social is not connected to RCG data yet/)
  }
})

test('PLAT-581: the YouTube title box becomes the first caption line; site link is robertcgregory.com', () => {
  assert.equal(RCG_YOUTUBE_TITLE_MAX, 70)
  assert.equal(RCG_SITE_LINK, 'https://robertcgregory.com')
  assert.equal(composeYoutubeCaption('  How   AI roles work ', '\n\nBody text'), 'How AI roles work\nBody text')
  assert.equal(composeYoutubeCaption('Title', ''), 'Title')
})

test('Media: R2 config needs keys and a bucket; URLs point at the hskrg.com media route', () => {
  assert.equal(robMediaR2Config({}), null)
  assert.ok(robMediaR2Config({ HSKRG_R2_STORAGE_ACCESS_KEY_ID: 'a', HSKRG_R2_STORAGE_SECRET_ACCESS_KEY: 'b', R2_ACCOUNT_ID: 'c', R2_BACKUP_BUCKET: 'd' }))
  assert.equal(robMediaPublicUrl('x.png', {}), 'https://platform.hskrg.com/api/rob-media/x.png')
})

test('Adapter: Queue approve sends a review note; new posts are written on Write', async () => {
  const calls: { url: string; body: Record<string, unknown> }[] = []
  const api = rcgSocialApi(async (url, init) => {
    calls.push({ url, body: init?.body ? JSON.parse(String(init.body)) : {} })
    return new Response('{"ok":true,"id":"sp_1","drafted":0,"skipped":0}', { status: 200 })
  })
  await api.approve('sp_1')
  assert.deepEqual(calls[0].body, { action: 'approve', id: 'sp_1', note: RCG_QUEUE_APPROVE_NOTE })
  await assert.rejects(api.saveDraft({ channel: 'linkedin', format: 'image', caption: 'x' } as never), /Write tab/)
})
