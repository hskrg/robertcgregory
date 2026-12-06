/** PLAT-609: RCG fixes an oversize YouTube thumbnail at Approve and saves it as the row's cover. */
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { test } from 'node:test'
import sharp from 'sharp'
import { ROB_MEDIA_PATH, robMediaName, type RobSocialPostRow } from '@hskrg/rcg'
import { rcgOnlyThumbnailFails, rcgPreflight, rcgThumbnailBytes } from './preflight'
import { rcgPreflightHooks } from './preflight-hooks'
import { LEGACY_UPLOAD_CREATED_AT, measuredRcgOpts } from './preflight-testing'

const BIG = Math.round(2.3 * 1024 * 1024)
const bigName = robMediaName('a'.repeat(32), { kind: 'image', mime: 'image/png', width: 1110, height: 690, durationMs: 0, bytes: BIG })
const bigUrl = `https://platform.hskrg.com${ROB_MEDIA_PATH}${bigName}`

const row = (over: Partial<RobSocialPostRow> = {}): RobSocialPostRow =>
  ({
    id: 'sp_9',
    network: 'youtube',
    format: 'short',
    caption: 'How referrals work\nA short on referrals. #Shorts #Referrals #AI',
    linkUrl: 'https://robertcgregory.com',
    mediaUrls: ['https://platform.hskrg.com/api/rob-media/v.mp4'],
    coverUrl: bigUrl,
    scheduledAt: '2026-12-09T15:00:00.000Z',
    createdAt: LEGACY_UPLOAD_CREATED_AT,
    status: 'held',
    ...over,
  }) as RobSocialPostRow

test('the thumbnail size comes from the RCG media name, with no network call', () => {
  assert.equal(rcgThumbnailBytes(bigUrl), BIG)
  assert.equal(rcgThumbnailBytes('https://example.com/x.png'), undefined)
  assert.equal(rcgThumbnailBytes(''), undefined)
})

test('a 2.3 MB thumbnail fails check-only, and Approve (hooks) brings it under 2 MB and saves the cover', async () => {
  const checked = await rcgPreflight(row(), [], measuredRcgOpts(row()))
  assert.equal(checked.status, 'needs_review')
  assert.equal(rcgOnlyThumbnailFails(checked), true, JSON.stringify(checked.review.map((r) => r.checkId)))

  const png = await sharp(randomBytes(1110 * 690 * 3), { raw: { width: 1110, height: 690, channels: 3 } }).png({ compressionLevel: 0 }).toBuffer()
  const sql: Array<{ text: string; params: unknown[] }> = []
  const q = (async (text: string, params: unknown[] = []) => {
    sql.push({ text, params })
    return { rows: [{ id: 'sp_9' }] }
  }) as never
  let storedName = ''
  let storedBytes = 0
  const hooks = {
    ...rcgPreflightHooks(q, {
      put: async (name, bytes) => {
        storedName = name
        storedBytes = bytes.byteLength
        return `https://platform.hskrg.com${ROB_MEDIA_PATH}${name}`
      },
    }),
    loadThumbnail: async () => new Uint8Array(png),
  }
  const fixed = await rcgPreflight(row(), [], { ...measuredRcgOpts(row()), hooks })
  assert.equal(fixed.status, 'passed', JSON.stringify(fixed.review))
  assert.ok(storedBytes > 0 && storedBytes <= 2 * 1024 * 1024, `stored ${storedBytes}`)
  assert.match(storedName, /\.jpg$/)
  const update = sql.find((s) => /update rcg\.social_posts set cover_url/.test(s.text))
  assert.ok(update)
  assert.deepEqual(update!.params, ['sp_9', `https://platform.hskrg.com${ROB_MEDIA_PATH}${storedName}`])
})

test('a thumbnail under 2 MB passes with no retry', async () => {
  const smallName = robMediaName('b'.repeat(32), { kind: 'image', mime: 'image/jpeg', width: 1280, height: 720, durationMs: 0, bytes: 400_000 })
  const rec = await rcgPreflight(row({ coverUrl: `https://platform.hskrg.com${ROB_MEDIA_PATH}${smallName}` }), [])
  assert.equal(rec.review.some((r) => r.checkId === 'media.youtube-thumbnail-size'), false)
})
