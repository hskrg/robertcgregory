/** PLAT-618: RCG preflight on what the native publisher would send. */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { RobSocialPostRow } from '@hskrg/rcg'
import { rcgPreflight, rcgPreflightRefusal } from './preflight'

const row = (over: Partial<RobSocialPostRow> = {}): RobSocialPostRow =>
  ({
    id: 'sp_1',
    network: 'linkedin',
    format: 'image',
    caption: 'A post.',
    linkUrl: 'https://robertcgregory.com',
    mediaUrls: [],
    coverUrl: '',
    scheduledAt: '2026-12-02T15:00:00.000Z',
    status: 'held',
    ...over,
  }) as RobSocialPostRow

test('one post per channel per day: a second LinkedIn post that day needs review with how to pass', async () => {
  const other = row({ id: 'sp_2', status: 'scheduled', scheduledAt: '2026-12-02T20:00:00.000Z' })
  const rec = await rcgPreflight(row(), [row(), other])
  assert.equal(rec.status, 'needs_review')
  assert.deepEqual(rec.review.map((r) => r.checkId), ['schedule.one-per-channel-per-day'])
  const text = rcgPreflightRefusal(rec, row())
  assert.match(text, /1\. Why it failed:/)
  assert.match(text, /2\. Why it can't pass automatically:/)
  assert.match(text, /3\. What it takes to pass:/)
  assert.equal((await rcgPreflight(row(), [row()])).status, 'passed')
})

test('a YouTube title over 70 characters (first caption line) fails', async () => {
  const long = `${'A very long YouTube title that keeps going '.repeat(3)}\nBody`
  const rec = await rcgPreflight(row({ network: 'youtube', format: 'short', caption: long, mediaUrls: ['https://x/v.mp4'] }), [])
  assert.ok(rec.review.some((r) => r.checkId === 'text.youtube-title-length'))
})
