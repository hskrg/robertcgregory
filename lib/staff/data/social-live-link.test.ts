import assert from 'node:assert/strict'
import test from 'node:test'
import { mapRow, toStaffPost } from './social'

test('PLAT-636: an RCG published row with a platform id and no saved link shows View live (link built from the id)', () => {
  const post = toStaffPost(mapRow({ id: 'p1', network: 'youtube', format: 'short', caption: 'Hi', status: 'published', external_id: 'dQw4w9WgXcQ', external_url: '', media_urls: [] }))
  assert.equal(post.externalUrl, 'https://youtu.be/dQw4w9WgXcQ')
})

test('PLAT-636: a saved link wins; a Buffer id alone gives no link (the poll or verifier fills it)', () => {
  assert.equal(
    toStaffPost(mapRow({ id: 'p2', network: 'tiktok', status: 'published', external_id: 'buffer:b1', external_url: 'https://www.tiktok.com/@robertcgregory/video/7', media_urls: [] })).externalUrl,
    'https://www.tiktok.com/@robertcgregory/video/7',
  )
  assert.equal(toStaffPost(mapRow({ id: 'p3', network: 'tiktok', status: 'published', external_id: 'buffer:b1', external_url: '', media_urls: [] })).externalUrl, undefined)
})
