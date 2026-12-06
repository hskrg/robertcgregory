/**
 * PLAT-650: RCG has no generator, yet Run preflight still applies the code-only ladder steps (title
 * cut at a word boundary, LinkedIn Short to a feed post, next open day) and saves them on the held
 * draft. Media-missing posts stay in review with "Add a video in my voice".
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ROB_MEDIA_PATH, robConformTarget, robMediaName, type RobSocialPostRow } from '@hskrg/rcg'
import { rcgPreflight, type RcgPreflightFix } from './preflight'
import { LEGACY_UPLOAD_CREATED_AT, measuredRcgOpts, useMeasuredRcgContext } from './preflight-testing'
import { describeRcgFix, runPostPreflight } from './social-actions'
import type { Query } from './query'

const NOW = new Date('2026-12-01T15:00:00.000Z')
const now = () => NOW

const TITLE_237 = 'How I went from zero referrals to a steady stream of paid AI training work in one month by sharing my honest notes on every platform I tried what each one paid how long approval took and the exact steps I used to get accepted fast and'
  .padEnd(237, '.')
  .slice(0, 237)

const target = robConformTarget('linkedin', 'image', 'media')!
const image = `https://platform.hskrg.com${ROB_MEDIA_PATH}${robMediaName('b'.repeat(32), { kind: 'image', mime: 'image/jpeg', width: target.width, height: target.height, durationMs: 0, bytes: 200_000 })}`
const video = `https://platform.hskrg.com${ROB_MEDIA_PATH}${robMediaName('c'.repeat(32), { kind: 'video', mime: 'video/mp4', width: 1080, height: 1920, durationMs: 30_000, bytes: 5_000_000 })}`

const row = (over: Partial<RobSocialPostRow> = {}): RobSocialPostRow =>
  ({
    id: 'sp_1',
    network: 'linkedin',
    format: 'image',
    caption: 'I share the AI training programs I use. #AI #Training #Learning',
    linkUrl: 'https://robertcgregory.com',
    mediaUrls: [image],
    coverUrl: '',
    scheduledAt: '2026-12-03T14:00:00.000Z',
    createdAt: LEGACY_UPLOAD_CREATED_AT,
    status: 'held',
    ...over,
  }) as RobSocialPostRow

async function repair(p: RobSocialPostRow, all: RobSocialPostRow[] = [p], brand?: { brandNames: string[]; palette: string[] }) {
  const saved: RcgPreflightFix[] = []
  const record = await rcgPreflight(p, all, { ...measuredRcgOpts(p), ...(brand ? { brand } : {}), now, saveFix: async (fix) => (saved.push(fix), true) })
  return { record, fix: saved[0] }
}

test('no generator + a 237-character YouTube title line: the title field is set to 70 or fewer at a word boundary, the caption is unchanged, passes', async () => {
  assert.equal(TITLE_237.length, 237)
  const p = row({ network: 'youtube', format: 'short', caption: `${TITLE_237}\nMy notes on the programs I use. #AI #Training #Shorts`, mediaUrls: ['https://platform.hskrg.com/api/rob-media/v.mp4'] })
  const checkOnly = await rcgPreflight(p, [p], { ...measuredRcgOpts(p), now })
  assert.equal(checkOnly.status, 'needs_review')
  assert.match(checkOnly.review.find((r) => r.checkId === 'text.youtube-title-length')!.whyNotAutomatic.summary, /Run preflight again applies the code fix/)

  // The title step copies the caption's first words into the title field, so the brand word is one the title does not repeat.
  const { record, fix } = await repair(p, [p], { brandNames: ['programs'], palette: ['#1f6f50'] })
  assert.equal(record.status, 'passed', JSON.stringify(record.review))
  assert.ok(fix.title.length <= 70 && fix.title.length > 0, fix.title)
  assert.ok(TITLE_237.startsWith(fix.title))
  assert.equal(TITLE_237[fix.title.length], ' ')
  assert.equal(fix.caption, p.caption, 'PLAT-654: the caption is never changed by the title step')
  assert.equal(fix.format, 'short')
  assert.match(describeRcgFix(p, fix).join('; '), /YouTube title set to ".+" \(\d+ characters; caption unchanged\)/)
})

test('no generator + a LinkedIn Short with an image: converts to a feed post (RCG format image) and passes', async () => {
  const p = row({ format: 'short' })
  const { record, fix } = await repair(p)
  assert.equal(record.status, 'passed', JSON.stringify(record.review))
  assert.equal(fix.format, 'image')
  assert.equal(fix.caption, p.caption, 'LinkedIn hashtags stay')
})

test('a LinkedIn Short with a video is not converted onto the wrong media: it stays in review', async () => {
  const p = row({ format: 'short', mediaUrls: [video] })
  const { record, fix } = await repair(p)
  assert.equal(record.status, 'needs_review')
  assert.equal(fix, undefined)
  const item = record.review.find((r) => r.checkId === 'post.channel-policy')!
  assert.ok(item.whyNotAutomatic.retries.some((r) => /video/.test(r.stillFailed)), JSON.stringify(item.whyNotAutomatic))
})

test('a same-day LinkedIn clash moves to the next open day (shared slot rule) and passes', async () => {
  const p = row({ scheduledAt: '2026-11-29T14:00:00.000Z' })
  const all = [
    p,
    row({ id: 'sp_2', status: 'scheduled', scheduledAt: '2026-11-29T20:00:00.000Z' }),
    row({ id: 'sp_3', status: 'scheduled', scheduledAt: '2026-12-02T20:00:00.000Z' }),
  ]
  const { record, fix } = await repair(p, all)
  assert.equal(record.status, 'passed', JSON.stringify(record.review))
  assert.equal(fix.scheduledAt, '2026-12-03T14:00:00.000Z', 'past days and 12/2 (taken) are skipped')
})

test('a YouTube post with no video stays in review with "Add a video in my voice"', async () => {
  const p = row({ network: 'youtube', format: 'short', caption: 'My notes\nThe programs I use. #AI #Training #Shorts', mediaUrls: [] })
  const { record, fix } = await repair(p)
  assert.equal(record.status, 'needs_review')
  assert.equal(fix, undefined)
  const item = record.review.find((r) => /needs a video/.test(r.whyFailed))!
  assert.match(item.whatItTakes.criteria, /^Add a video in my voice/)
  assert.doesNotMatch(item.whatItTakes.criteria, /\b(we|our|us)\b/i)
  assert.equal(item.whyNotAutomatic.blocker, 'missing-asset')
})

test('Run preflight saves the fix only on the same held draft and logs it', async () => {
  const p = row({ format: 'short' })
  const sql: Array<{ text: string; params: unknown[] }> = []
  const q = (async (text: string, params: unknown[] = []) => {
    sql.push({ text, params })
    if (/from rcg\.social_posts where id/.test(text) || /select \* from rcg\.social_posts\s+where/i.test(text)) return { rows: [dbRow(p)] }
    if (/select \* from rcg\.social_posts/.test(text)) return { rows: [dbRow(p)] }
    if (/^\s*update rcg\.social_posts set caption = \$2, format = \$3/.test(text)) return { rows: [{ id: p.id }] }
    return { rows: [] }
  }) as unknown as Query
  const restore = useMeasuredRcgContext(p)
  const out = await runPostPreflight(q, 'rob@robertcgregory.com', p.id).finally(restore)
  assert.equal(out.status, 'passed')
  assert.deepEqual(out.changes, ['format short to image'])
  const update = sql.find((s) => /set caption = \$2, format = \$3/.test(s.text))!
  assert.match(update.text, /status = 'held'/)
  assert.equal(update.params[2], 'image')
  assert.ok(sql.some((s) => /social_post_events/.test(s.text) && s.params.includes('preflight_fix')))
})

function dbRow(p: RobSocialPostRow) {
  return {
    id: p.id,
    owner_scope: 'rob-referrals',
    account_key: 'linkedin',
    network: p.network,
    format: p.format,
    caption: p.caption,
    link_url: p.linkUrl,
    media_urls: p.mediaUrls,
    scheduled_at: new Date(Date.now() + 2 * 86_400_000).toISOString(),
    time_zone: 'America/New_York',
    status: p.status,
    hold_reason: '',
    external_id: '',
    last_error: '',
    attempts: 0,
    source_ref: '',
    published_at: null,
    approved_by: '',
    approved_at: null,
    review_note: '',
    cover_url: '',
    created_at: p.createdAt,
  }
}
