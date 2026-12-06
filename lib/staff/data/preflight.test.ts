/** PLAT-618: RCG preflight on what the native publisher would send. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { RobSocialPostRow } from '@hskrg/rcg'
import { rcgPreflight, rcgPreflightRefusal } from './preflight'
import { LEGACY_UPLOAD_CREATED_AT, measuredRcgOpts } from './preflight-testing'

const row = (over: Partial<RobSocialPostRow> = {}): RobSocialPostRow =>
  ({
    id: 'sp_1',
    network: 'linkedin',
    format: 'image',
    caption: 'A post on referrals. #AI #Careers #RemoteWork',
    linkUrl: 'https://robertcgregory.com',
    mediaUrls: [],
    coverUrl: '',
    scheduledAt: '2026-12-02T15:00:00.000Z',
    createdAt: LEGACY_UPLOAD_CREATED_AT,
    status: 'held',
    ...over,
  }) as RobSocialPostRow

test('one post per channel per day: a second LinkedIn post that day needs review with how to pass', async () => {
  // PLAT-833 (vendored with @hskrg/social 1.5.58): a LinkedIn feed post must carry an image, so
  // this post has one and only the one-per-day rule is in play.
  const pic = { mediaUrls: ['https://robertcgregory.com/media/rob-office.jpg'] }
  const other = row({ ...pic, id: 'sp_2', status: 'scheduled', scheduledAt: '2026-12-02T20:00:00.000Z' })
  const mine = row(pic)
  const rec = await rcgPreflight(mine, [mine, other], measuredRcgOpts(mine))
  assert.equal(rec.status, 'needs_review')
  assert.deepEqual(rec.review.map((r) => r.checkId), ['schedule.one-per-channel-per-day'])
  const text = rcgPreflightRefusal(rec, mine)
  assert.match(text, /1\. Why it failed:/)
  assert.match(text, /2\. Why it can't pass automatically:/)
  assert.match(text, /3\. What it takes to pass:/)
  assert.equal((await rcgPreflight(mine, [mine], measuredRcgOpts(mine))).status, 'passed')
})

test('a YouTube title over 70 characters (first caption line) fails', async () => {
  const long = `${'A very long YouTube title that keeps going '.repeat(3)}\nBody`
  const rec = await rcgPreflight(row({ network: 'youtube', format: 'short', caption: long, mediaUrls: ['https://x/v.mp4'] }), [])
  assert.ok(rec.review.some((r) => r.checkId === 'text.youtube-title-length'))
})
