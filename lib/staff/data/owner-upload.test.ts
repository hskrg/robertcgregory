/**
 * PLAT-946 (Rob 12/6, 8:26 PM): an RCG video is the owner's finished upload, its own source type in
 * the shared registry ('owner-upload'). The render-mark checks (AF captions-safe, features,
 * crop-upscale, render-version) are "Not applicable: owner upload" (scoped, never a skip: a skip
 * counts as a fail), before or after the spec cutoff. Every file-measurable check runs in full.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { RobSocialPostRow } from '@hskrg/rcg'
import { SOCIAL_SPEC_CUTOFF, socialPreflightRegistry } from '@hskrg/social'
import { rcgPreflight, rcgPreflightPost } from './preflight'
import { LEGACY_UPLOAD_CREATED_AT, measuredRcgOpts } from './preflight-testing'
import { mapRow, robAutoFixCount, updateRobDraft } from './social'
import type { Query } from './query'

const RENDER_MARK_CHECKS = ['video.af-captions-safe', 'video.af-features', 'video.af-crop-upscale', 'video.render-version']
const NEW_UPLOAD_CREATED_AT = '2026-12-08T15:00:00.000Z'
const NOW = new Date('2026-12-09T12:00:00.000Z')

const row = (over: Partial<RobSocialPostRow> = {}): RobSocialPostRow =>
  ({
    id: 'sp_up',
    network: 'youtube',
    format: 'short',
    caption: 'How referrals work\nA short on referrals. #Shorts #Referrals #AI',
    title: 'How referrals work',
    linkUrl: 'https://robertcgregory.com',
    mediaUrls: ['https://platform.hskrg.com/api/rob-media/v.mp4'],
    coverUrl: '',
    scheduledAt: '2026-12-10T15:00:00.000Z',
    createdAt: LEGACY_UPLOAD_CREATED_AT,
    status: 'held',
    ...over,
  }) as RobSocialPostRow

const runCheck = (id: string, p: RobSocialPostRow) =>
  socialPreflightRegistry().get(id)!.run({ post: rcgPreflightPost(p), stage: 'approve', facts: {}, env: {} }) as { pass: boolean; skipped?: boolean; notApplicable?: boolean; reason: string }

test('the cutoff is documented: Dec 6 2026 8:00 PM ET', () => {
  assert.equal(SOCIAL_SPEC_CUTOFF, '2026-12-07T01:00:00.000Z')
})

test('an RCG video row is an upload, carries its created-at, and the db mapper reads created_at', () => {
  const post = rcgPreflightPost(row())
  assert.equal(post.aiMeta?.videoOrigin, 'upload')
  assert.equal(post.createdAt, LEGACY_UPLOAD_CREATED_AT)
  assert.equal(rcgPreflightPost(row({ network: 'linkedin', format: 'image', mediaUrls: ['https://x.example/a.jpg'] })).aiMeta?.videoOrigin, undefined)
  const mapped = mapRow({ id: 'sp_up', network: 'youtube', created_at: new Date('2026-12-01T15:00:00.000Z') } as never)
  assert.equal(mapped.createdAt, '2026-12-01T15:00:00.000Z')
})

for (const [label, createdAt] of [['before the cutoff', LEGACY_UPLOAD_CREATED_AT], ['after the cutoff', NEW_UPLOAD_CREATED_AT], ['no created-at', undefined]] as const) {
  test(`owner upload ${label}: the render-mark checks are "Not applicable: owner upload", scoped (not skipped) and not failing`, async () => {
    const p = row({ createdAt })
    for (const id of RENDER_MARK_CHECKS) {
      const r = runCheck(id, p)
      assert.equal(r.pass, true, id)
      assert.equal(r.notApplicable, true, id)
      assert.notEqual(r.skipped, true, `${id} must not be a skip (a skip counts as a fail)`)
      assert.match(r.reason, /^Not applicable: owner upload/, id)
    }
    const rec = await rcgPreflight(p, [], { ...measuredRcgOpts(p), now: () => NOW })
    assert.equal(rec.status, 'passed', JSON.stringify(rec.review))
    for (const id of RENDER_MARK_CHECKS.slice(0, 3)) assert.ok(rec.requiredPassed?.includes(id), `${id} is listed as passed (not applicable)`)
  })
}

test('owner upload: the file checks still run in full (an unmeasured file holds the post)', async () => {
  const p = row({ createdAt: NEW_UPLOAD_CREATED_AT })
  const rec = await rcgPreflight(p, [], { now: () => NOW, gatherFacts: async () => ({}) })
  assert.equal(rec.status, 'needs_review')
  assert.ok(rec.review.some((r) => /^video\./.test(r.checkId)), JSON.stringify(rec.review.map((r) => r.checkId)))
})

test('a new upload resets the retries, the Gemini stamp and the measured file; the retry count is read from verify', async () => {
  const seen: Array<{ text: string; params: unknown[] }> = []
  const q = (async (text: string, params: unknown[] = []) => {
    seen.push({ text, params })
    if (/select verify from rcg\.social_posts/.test(text)) return { rows: [{ verify: { autoFix: { count: 3 } } }] }
    return { rows: [{ id: 'sp_up' }] }
  }) as unknown as Query
  await updateRobDraft(q, 'sp_up', { caption: 'c', linkUrl: '', mediaUrls: ['https://x.example/v.mp4'], coverUrl: '', scheduledAt: '2026-12-10T15:00:00.000Z', newMedia: true })
  assert.match(seen[0].text, /- 'autoFix' - 'publishGate' - 'videoMeasured'/)
  assert.equal(seen[0].params[9], true)
  await updateRobDraft(q, 'sp_up', { caption: 'c', linkUrl: '', mediaUrls: [], coverUrl: '', scheduledAt: '2026-12-10T15:00:00.000Z' })
  assert.equal(seen[1].params[9], false)
  assert.equal(await robAutoFixCount(q, 'sp_up'), 3)
  const none = (async () => ({ rows: [] })) as unknown as Query
  assert.equal(await robAutoFixCount(none, 'sp_up'), 0)
})
