/** PLAT-871 line 7: my gallery (stills on RCG posts), the 90-day label per channel, and the hand pick on Write. */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextRequest } from 'next/server'
import { robMediaName } from '@hskrg/rcg'
import { robMediaPublicUrl } from './media-store'
import { GALLERY_RECYCLE_DAYS, rcgGalleryItems, rcgGalleryPick, rcgStillIdentity } from './gallery'
import type { Query, Row } from './query'
import { socialGallery, socialGet } from '../social-api'
import { SESSION_COOKIE, signSession } from '../session'
import { GalleryGrid } from '../../../components/staff/social/gallery-picker'

const root = join(import.meta.dirname, '..', '..', '..')
const NOW = Date.parse('2026-12-03T15:00:00Z')
const file = (id: string, w = 1080, h = 1080) => robMediaPublicUrl(robMediaName(id.padEnd(32, '0'), { kind: 'image', mime: 'image/jpeg', width: w, height: h, durationMs: 0, bytes: 1000 }), {})
const SQUARE_A = file('aaa111')
const SQUARE_B = file('bbb222')
const TALL = file('ccc333', 1080, 1350)
const UNSPLASH = JSON.stringify({ source: 'unsplash', photoId: 'abcDEF123', photographer: 'Ada Lens', profileUrl: 'https://unsplash.com/@ada', photoUrl: 'https://unsplash.com/photos/abcDEF123' })
const post = (o: Partial<Row> & { id: string }): Row => ({ network: 'linkedin', format: 'image', status: 'published', caption: 'A post', title: '', media_urls: [], image_credit: '', created_at: '2026-01-01T00:00:00Z', ...o })

const ROWS: Row[] = [
  post({ id: 'sp_1', caption: 'Hiring signals\nmore', media_urls: [SQUARE_A], published_at: '2026-11-20T14:00:00Z', scheduled_at: '2026-11-20T14:00:00Z' }),
  post({ id: 'sp_2', caption: 'Old still', media_urls: [SQUARE_B], image_credit: UNSPLASH, published_at: '2026-06-01T14:00:00Z', scheduled_at: '2026-06-01T14:00:00Z' }),
  // The same Unsplash photo, re-stored as another file for Instagram: one gallery item, two uses.
  post({ id: 'sp_3', network: 'instagram', caption: 'Old still on IG', media_urls: [TALL], image_credit: UNSPLASH, published_at: '2026-07-01T14:00:00Z', scheduled_at: '2026-07-01T14:00:00Z' }),
  post({ id: 'sp_4', status: 'cancelled', media_urls: [file('ddd444')], scheduled_at: '2026-11-01T14:00:00Z' }),
  post({ id: 'sp_5', network: 'youtube', format: 'short', media_urls: ['https://media.example/v.mp4'], cover_url: file('eee555'), scheduled_at: '2026-11-02T14:00:00Z' }),
]

test('identity: the Unsplash photo, else the recycled original, else the file (the platform pool rule)', () => {
  assert.equal(rcgStillIdentity({ mediaUrls: [SQUARE_B], imageCredit: UNSPLASH }), 'https://unsplash.com/photos/abcDEF123')
  assert.equal(rcgStillIdentity({ mediaUrls: [SQUARE_B], imageCredit: JSON.stringify({ source: 'recycled', recycledFrom: SQUARE_A, postId: 'sp_1' }) }), SQUARE_A)
  assert.equal(rcgStillIdentity({ mediaUrls: [SQUARE_A], imageCredit: 'not json' }), SQUARE_A)
  assert.equal(GALLERY_RECYCLE_DAYS, 90)
})

test('gallery for LinkedIn: one item per still, UNIQUE / RECYCLED / WAIT, videos, covers and cancelled posts left out', () => {
  const items = rcgGalleryItems(ROWS, { network: 'linkedin', format: 'image' }, NOW)
  assert.deepEqual(items.map((i) => [i.postId, i.label, i.pickable]), [['sp_2', 'RECYCLED', true], ['sp_1', 'WAIT', false]])
  const [old, recent] = items
  assert.equal(old.source, 'unsplash')
  assert.equal(old.credit, 'Photo by Ada Lens on Unsplash')
  assert.equal(old.url, SQUARE_B, 'the copy sized for LinkedIn, not the Instagram one')
  assert.deepEqual(old.usedOn.map((u) => u.network).sort(), ['instagram', 'linkedin'])
  assert.match(old.note, /Last on LinkedIn 2026-06-01/)
  assert.match(recent.whyNot, /On LinkedIn 2026-11-20\. I can use it there again from 2027-02-18\./)
  assert.equal(recent.name, 'Hiring signals')

  // Facebook: neither still has run there, both are 1:1, so both are UNIQUE and pickable.
  const fb = rcgGalleryItems(ROWS, { network: 'facebook', format: 'image' }, NOW)
  assert.deepEqual(fb.map((i) => [i.label, i.pickable]), [['UNIQUE', true], ['UNIQUE', true]])
  // Instagram: the Unsplash still ran there 5 months ago (RECYCLED, its 4:5 copy); the other has no 4:5 copy.
  const ig = rcgGalleryItems(ROWS, { network: 'instagram', format: 'image' }, NOW)
  assert.deepEqual(ig.map((i) => [i.postId, i.label, i.pickable]), [['sp_3', 'RECYCLED', true], ['sp_1', 'UNIQUE', false]])
  assert.match(ig[1].whyNot, /No copy of this picture is sized for a Instagram image post/)
  // A post dated after the 90 days frees the recent still; editing the post that holds it does not count its own use.
  assert.equal(rcgGalleryItems(ROWS, { network: 'linkedin', date: '2027-03-01T12:00:00Z' }, NOW).find((i) => i.postId === 'sp_1')!.label, 'RECYCLED')
  assert.equal(rcgGalleryItems(ROWS, { network: 'linkedin', excludePostId: 'sp_1' }, NOW).find((i) => i.postId === 'sp_1')!.label, 'UNIQUE')
  assert.deepEqual(rcgGalleryItems([], { network: 'linkedin' }, NOW), [])
})

test('a hand pick is checked on the server and gets the credit that keeps its identity', () => {
  const ok = rcgGalleryPick(ROWS, { galleryPostId: 'sp_2', mediaUrl: SQUARE_B, network: 'linkedin', format: 'image' }, NOW)
  assert.equal(ok.ok, true)
  if (ok.ok) {
    assert.equal(ok.label, 'RECYCLED')
    assert.equal(JSON.parse(ok.imageCredit).photoId, 'abcDEF123')
    assert.equal(ok.unsplash?.photographer, 'Ada Lens')
  }
  const mine = rcgGalleryPick(ROWS, { galleryPostId: 'sp_1', mediaUrl: SQUARE_A, network: 'facebook', format: 'image' }, NOW)
  assert.equal(mine.ok, true)
  if (mine.ok) assert.deepEqual(JSON.parse(mine.imageCredit), { source: 'recycled', recycledFrom: SQUARE_A, postId: 'sp_1' })
  const soon = rcgGalleryPick(ROWS, { galleryPostId: 'sp_1', mediaUrl: SQUARE_A, network: 'linkedin', format: 'image' }, NOW)
  assert.deepEqual(soon.ok ? '' : soon.error, 'On LinkedIn 2026-11-20. I can use it there again from 2027-02-18. Pick another picture or move the post.')
  // A file that is not on that RCG post, a cancelled post and a cover are not in the gallery.
  for (const bad of [{ galleryPostId: 'sp_1', mediaUrl: SQUARE_B }, { galleryPostId: 'sp_4', mediaUrl: file('ddd444') }, { galleryPostId: 'sp_5', mediaUrl: file('eee555') }, { galleryPostId: 'nope', mediaUrl: SQUARE_A }]) {
    const r = rcgGalleryPick(ROWS, { ...bad, network: 'facebook', format: 'image' }, NOW)
    assert.equal(r.ok ? '' : r.error, 'That picture is not in my gallery any more. Pick it again.')
  }
})

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (path: string, who?: string) => new NextRequest(new URL(path, 'https://robertcgregory.com'), { headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}` } : {} })

test('GET /api/staff/social/gallery: owners only, read only, says what is missing without the database', async () => {
  assert.equal((await socialGallery(req('/api/staff/social/gallery'), env, null)).status, 401)
  assert.equal((await socialGallery(req('/api/staff/social/gallery', 'someone@example.com'), env, null)).status, 403)
  const off = await socialGallery(req('/api/staff/social/gallery?network=linkedin', 'rob@example.com'), env, null)
  assert.equal(off.status, 503)
  const offBody = (await off.json()) as { ready: boolean; missing: string[]; error: string; items: unknown[] }
  assert.equal(offBody.ready, false)
  assert.match(offBody.missing[0], /RCG_DATABASE_URL is not set/)
  assert.doesNotMatch(offBody.error, /Connecting soon/)
  const seen: string[] = []
  const q: Query = async (text) => {
    seen.push(text)
    return { rows: ROWS }
  }
  const on = await socialGallery(req('/api/staff/social/gallery?network=facebook&format=image&date=2026-12-10', 'rob@example.com'), env, q)
  assert.equal(on.status, 200)
  const body = (await on.json()) as { ready: boolean; items: { label: string }[]; rules: string[]; sources: { posts: { count: number } } }
  assert.equal(body.ready, true)
  assert.deepEqual(body.items.map((i) => i.label), ['UNIQUE', 'UNIQUE'])
  assert.equal(body.sources.posts.count, 2)
  assert.match(body.rules[0], /after 90 days/)
  assert.equal(seen.every((s) => /^\s*select/i.test(s)), true, 'read only')
  // The same list through the desk API (?view=gallery).
  const viaDesk = await socialGet(req('/api/staff/social?view=gallery&network=linkedin', 'rob@example.com'), env, q)
  assert.deepEqual(((await viaDesk.json()) as { items: { label: string }[] }).items.map((i) => i.label), ['RECYCLED', 'WAIT'])
  const broken: Query = async () => {
    throw Object.assign(new Error('relation "rcg.social_posts" does not exist on db.internal'), { code: '42P01' })
  }
  const bad = await socialGallery(req('/api/staff/social/gallery', 'rob@example.com'), env, broken)
  assert.equal(bad.status, 502)
  assert.doesNotMatch(JSON.stringify(await bad.json()), /db\.internal/)
})

test('the picker: labels and reasons show, a WAIT picture cannot be used, the empty state is honest, first person', () => {
  const items = rcgGalleryItems(ROWS, { network: 'linkedin', format: 'image' }, NOW)
  const html = renderToStaticMarkup(createElement(GalleryGrid, { items, picked: SQUARE_B, onPick: () => {} }))
  assert.match(html, /data-gallery-item="RECYCLED"/)
  assert.match(html, /data-gallery-item="WAIT"/)
  assert.match(html, /Photo by Ada Lens on Unsplash/)
  assert.match(html, /disabled=""[^>]*>Use this picture/)
  assert.match(html, />Picked</)
  assert.match(renderToStaticMarkup(createElement(GalleryGrid, { items: [], picked: '', onPick: () => {} })), /My gallery is empty/)
  for (const f of ['components/staff/social/gallery-picker.tsx', 'lib/staff/data/gallery.ts']) {
    const src = readFileSync(join(root, f), 'utf8')
    assert.doesNotMatch(src, /Connecting soon/)
    assert.doesNotMatch(src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ''), /\b(we|our|us)\b/i, f)
    assert.doesNotMatch(src, /\b(insert into|update rcg|delete from)\b/i, f)
  }
})
