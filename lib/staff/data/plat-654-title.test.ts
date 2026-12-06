/**
 * PLAT-654 (regression from PLAT-650): on RCG the YouTube title is its own field. The title code step
 * sets or trims only that field; a one-paragraph caption keeps its whole body and its hashtags.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ROB_MEDIA_PATH, robConformTarget, robMediaName, type RobSocialPostRow } from '@hskrg/rcg'
import { applySocialDirectives, youtubeTitleFromCaption } from '@hskrg/social'
import { CARD_CAPTION, describePlan, planRestore, updateSql } from '../../../scripts/plat-654-restore-caption.mjs'
import { rcgYoutubeEditFields } from '../social-api'
import { rcgFixOf, rcgPreflight, rcgPreflightPost, type RcgPreflightFix } from './preflight'
import { LEGACY_UPLOAD_CREATED_AT, measuredRcgOpts, useMeasuredRcgContext } from './preflight-testing'
import type { Query } from './query'
import { resetRcgTitleColumnCache } from './social'
import { rcgYoutubeTitleProblem, runPostPreflight } from './social-actions'

const NOW = new Date('2026-12-01T15:00:00.000Z')
const now = () => NOW

const PARAGRAPH =
  'Interviews can make your stomach drop. Some projects start with an AI interview. Find a quiet place, follow the prompts, and answer in your own words. That is you, using your judgment. I cannot influence hiring. Notes: robertcgregory.com'
const TAGS = '#AITraining #RemoteWork #InterviewTips #Freelance #CareerTips'
const CAPTION = `${PARAGRAPH}\n\n${TAGS}\n\nI'm an independent micro1/Mercor referral partner and may earn a referral bonus.`
// A YouTube Short carries #Shorts, which counts toward its 3 to 5 hashtags (youtube.shorts-hashtags).
const SHORT_TAGS = TAGS.replace('#CareerTips', '#Shorts')
const SHORT_CAPTION = CAPTION.replace(TAGS, SHORT_TAGS)
const VIDEO = 'https://platform.hskrg.com/api/rob-media/v.mp4'

const target = robConformTarget('linkedin', 'image', 'media')!
const image = `https://platform.hskrg.com${ROB_MEDIA_PATH}${robMediaName('b'.repeat(32), { kind: 'image', mime: 'image/jpeg', width: target.width, height: target.height, durationMs: 0, bytes: 200_000 })}`

const row = (over: Partial<RobSocialPostRow> = {}): RobSocialPostRow =>
  ({
    id: 'sp_yt',
    network: 'youtube',
    format: 'short',
    caption: SHORT_CAPTION,
    title: '',
    linkUrl: 'https://robertcgregory.com',
    mediaUrls: [VIDEO],
    coverUrl: '',
    scheduledAt: '2026-12-03T14:00:00.000Z',
    createdAt: LEGACY_UPLOAD_CREATED_AT,
    status: 'held',
    ...over,
  }) as RobSocialPostRow

async function repair(p: RobSocialPostRow) {
  const saved: RcgPreflightFix[] = []
  const record = await rcgPreflight(p, [p], { ...measuredRcgOpts(p), now, saveFix: async (fix) => (saved.push(fix), true) })
  return { record, fix: saved[0] }
}

test('a one-paragraph 237-character caption keeps its full body and gets a title of 70 or fewer', async () => {
  assert.equal(PARAGRAPH.length, 237)
  assert.equal(rcgPreflightPost(row()).title, '', 'a line of sentences is body, not a title')
  const { record, fix } = await repair(row())
  assert.equal(record.status, 'passed', JSON.stringify(record.review))
  assert.equal(fix.caption, SHORT_CAPTION, 'caption byte for byte')
  assert.equal(fix.title, 'Interviews can make your stomach drop')
  assert.ok(fix.title.length <= 70)
  assert.equal(rcgYoutubeTitleProblem({ ...row(), title: fix.title }), null)
})

test('hashtags are kept on YouTube and LinkedIn', async () => {
  const yt = await repair(row())
  assert.ok(yt.fix.caption.includes(SHORT_TAGS))
  const li = row({ id: 'sp_li', network: 'linkedin', format: 'short', mediaUrls: [image], caption: `I share the AI training programs I use. ${TAGS}` })
  const out = await repair(li)
  assert.equal(out.record.status, 'passed', JSON.stringify(out.record.review))
  assert.equal(out.fix.format, 'image')
  assert.equal(out.fix.caption, li.caption, 'LinkedIn body and hashtags unchanged')
})

test('the GBP strip still works (shared step), and only there', async () => {
  const input = (channel: string) => ({ post: { ...rcgPreflightPost(row()), channel, format: 'feed', videoUrl: '' }, stage: 'approve' as const })
  const strip = [{ kind: 'text' as const, set: { stripHashtags: true, trimToChannelMax: true } }]
  const gbp = await applySocialDirectives(input('google_business'), strip)
  assert.doesNotMatch(gbp.post.caption, /#AITraining/)
  assert.match(gbp.post.caption, /^Interviews can make your stomach drop\./)
  for (const ch of ['youtube', 'linkedin']) assert.equal((await applySocialDirectives(input(ch), strip)).post.caption, SHORT_CAPTION, ch)
})

test('a fix that cut the body or dropped hashtags is never saved (post.code-fix-keeps-body)', () => {
  const p = row()
  const before = rcgPreflightPost(p)
  assert.equal(rcgFixOf(p, before, { ...before, caption: PARAGRAPH.slice(0, 70), title: 'Interviews can make your stomach drop' }), null)
  assert.equal(rcgFixOf(p, before, { ...before, caption: SHORT_CAPTION.replace(SHORT_TAGS, '') }), null)
  assert.deepEqual(rcgFixOf(p, before, { ...before, title: 'Interviews can make your stomach drop' }), {
    caption: SHORT_CAPTION,
    title: 'Interviews can make your stomach drop',
    format: 'short',
    scheduledAt: '2026-12-03T14:00:00.000Z',
  })
})

function fakeDb(p: RobSocialPostRow, opts: { titleColumn: boolean }) {
  const sql: Array<{ text: string; params: unknown[] }> = []
  const q = (async (text: string, params: unknown[] = []) => {
    sql.push({ text, params })
    if (/information_schema\.columns/.test(text)) return { rows: opts.titleColumn ? [{ '?column?': 1 }] : [] }
    if (/select \* from rcg\.social_posts/.test(text)) return { rows: [dbRow(p)] }
    if (/^\s*update rcg\.social_posts set caption = \$2/.test(text)) return { rows: [{ id: p.id }] }
    return { rows: [] }
  }) as unknown as Query
  return { q, sql }
}

test('Run preflight with the title field: saves only the title, logs the before and after', async () => {
  resetRcgTitleColumnCache()
  const p = row()
  const { q, sql } = fakeDb(p, { titleColumn: true })
  const restore = useMeasuredRcgContext(p)
  const out = await runPostPreflight(q, 'rob@robertcgregory.com', p.id).finally(restore)
  assert.equal(out.status, 'passed')
  assert.match(out.changes.join('; '), /YouTube title set to "Interviews can make your stomach drop" \(37 characters; caption unchanged\)/)
  const update = sql.find((s) => /^\s*update rcg\.social_posts set caption = \$2/.test(s.text))!
  assert.match(update.text, /title = \$8/)
  assert.equal(update.params[1], SHORT_CAPTION, 'the caption written back is the stored one')
  assert.equal(update.params[4], SHORT_CAPTION, 'and only while the stored caption is unchanged')
  assert.equal(update.params[7], 'Interviews can make your stomach drop')
  const event = sql.find((s) => /social_post_events/.test(s.text) && s.params.includes('preflight_fix'))!
  assert.match(event.text, /meta_json/)
  assert.equal(JSON.parse(String(event.params[6])).before.caption, SHORT_CAPTION)
})

test('Run preflight before the title column exists: nothing is saved, the caption stays, the title is suggested', async () => {
  resetRcgTitleColumnCache()
  const p = row()
  const { q, sql } = fakeDb(p, { titleColumn: false })
  const restore = useMeasuredRcgContext(p)
  const out = await runPostPreflight(q, 'rob@robertcgregory.com', p.id).finally(restore)
  assert.equal(out.status, 'needs_review')
  assert.deepEqual(out.changes, [])
  assert.ok(!sql.some((s) => /^\s*update rcg\.social_posts/.test(s.text)), 'no row write')
  const record = await rcgPreflight(p, [p], { ...measuredRcgOpts(p), now, saveFix: async () => false })
  const item = record.review.find((r) => r.checkId === 'text.youtube-title-length')!
  assert.match(item.whatItTakes.criteria, /Set the YouTube title to "Interviews can make your stomach drop"/)
  assert.doesNotMatch(item.whatItTakes.criteria, /\b(we|our|us)\b/i)
  resetRcgTitleColumnCache()
})

test('the Write form and Edit split a one-paragraph caption as all body (never dropped)', () => {
  assert.deepEqual(rcgYoutubeEditFields({ caption: CAPTION }, false), { title: '', body: CAPTION })
  assert.deepEqual(rcgYoutubeEditFields({ caption: 'My title\nBody.' }, false), { title: 'My title', body: 'Body.' })
  assert.deepEqual(rcgYoutubeEditFields({ caption: CAPTION, title: 'T' }, true), { title: 'T', body: CAPTION })
})

test('restore script dry run: the expected before and after', () => {
  const damaged = 'Interviews can make your stomach drop. Some projects start with an AI'
  const events = [{ action: 'preflight_fix', note: 'YouTube title cut to 69 characters at a word boundary', meta_json: '{}' }]
  assert.equal(CARD_CAPTION, CAPTION)
  const plan = planRestore({ id: 'sp_yt', caption: damaged, published_at: null, has_title: true, title: '' }, events, youtubeTitleFromCaption)
  assert.equal(plan.ok, true)
  assert.equal(plan.before.caption, damaged)
  assert.equal(plan.after.caption, CAPTION)
  assert.equal(plan.after.title, 'Interviews can make your stomach drop')
  assert.match(plan.source, /PLAT-654 card/)
  const lines = describePlan(plan).join('\n')
  assert.match(lines, /BEFORE caption \(69 chars\)/)
  assert.match(lines, /AFTER caption \(382 chars\)/)
  assert.match(lines, /Title: "" -> "Interviews can make your stomach drop" \(37 chars\)/)
  const u = updateSql(plan)
  assert.match(u.text, /^update rcg\.social_posts set caption = \$2, title = \$3/)
  assert.match(u.text, /where id = \$1 and published_at is null and caption = \$4/)
  assert.deepEqual(u.params, ['sp_yt', CAPTION, 'Interviews can make your stomach drop', damaged])

  // A PLAT-654 preflight_fix event holds the before value, which wins over the card text.
  const fromEvent = planRestore({ id: 'sp_yt', caption: damaged, published_at: null, has_title: false }, [{ note: '', meta_json: { before: { caption: `${CAPTION} ` } } }], youtubeTitleFromCaption)
  assert.equal(fromEvent.after.caption, `${CAPTION} `)
  assert.equal(fromEvent.setTitle, false)
  assert.match(describePlan(fromEvent).join('\n'), /title field is not in rcg\.social_posts yet/)
  assert.doesNotMatch(updateSql(fromEvent).text, /title/)

  assert.equal(planRestore({ id: 'x', caption: damaged, published_at: '2026-11-30T04:00:00Z' }, [], youtubeTitleFromCaption).ok, false)
  assert.equal(planRestore(null, [], youtubeTitleFromCaption).ok, false)
})

function dbRow(p: RobSocialPostRow) {
  return {
    id: p.id,
    owner_scope: 'rob-referrals',
    account_key: p.network,
    network: p.network,
    format: p.format,
    caption: p.caption,
    title: p.title || '',
    link_url: p.linkUrl,
    media_urls: p.mediaUrls,
    scheduled_at: p.scheduledAt,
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
