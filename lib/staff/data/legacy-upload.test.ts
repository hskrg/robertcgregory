/**
 * Rob 12/6 (5:58 PM): "if they are already uploaded leave them and we will do better moving fwd."
 * An RCG video uploaded before SOCIAL_SPEC_CUTOFF is "Not applicable: legacy upload" for the three AF
 * render-stamp checks (a scoped check, never a skip: a skip counts as a fail). An upload from the cutoff
 * on runs them in full. The scope is the shared registry's, not an RCG special case.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { RobSocialPostRow } from '@hskrg/rcg'
import { SOCIAL_SPEC_CUTOFF, socialPreflightRegistry } from '@hskrg/social'
import { rcgPreflight, rcgPreflightPost } from './preflight'
import { LEGACY_UPLOAD_CREATED_AT, measuredRcgOpts } from './preflight-testing'
import { mapRow } from './social'

const AF_STAMP_CHECKS = ['video.af-captions-safe', 'video.af-features', 'video.af-crop-upscale']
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

test('legacy upload: the three AF stamp checks are "Not applicable: legacy upload", scoped (not skipped) and not failing', async () => {
  for (const id of AF_STAMP_CHECKS) {
    const r = runCheck(id, row())
    assert.equal(r.pass, true, id)
    assert.equal(r.notApplicable, true, id)
    assert.notEqual(r.skipped, true, `${id} must not be a skip (a skip counts as a fail)`)
    assert.match(r.reason, /^Not applicable: legacy upload/, id)
  }
  const rec = await rcgPreflight(row(), [], { ...measuredRcgOpts(row()), now: () => NOW })
  assert.equal(rec.status, 'passed', JSON.stringify(rec.review))
  for (const id of AF_STAMP_CHECKS) assert.ok(rec.requiredPassed?.includes(id), `${id} is listed as passed (not applicable)`)
})

test('new upload after the cutoff: the three AF stamp checks run in full and hold the post (nothing stamped = not measured = fail)', async () => {
  const p = row({ createdAt: NEW_UPLOAD_CREATED_AT })
  for (const id of AF_STAMP_CHECKS) assert.notEqual(runCheck(id, p).notApplicable, true, id)
  const rec = await rcgPreflight(p, [], { ...measuredRcgOpts(p), now: () => NOW })
  assert.equal(rec.status, 'needs_review')
  for (const id of AF_STAMP_CHECKS) assert.ok(rec.review.some((r) => r.checkId === id), `${id} holds a new upload`)
})

test('a post with no created-at is treated as new (never silently legacy)', () => {
  const r = runCheck('video.af-captions-safe', row({ createdAt: undefined }))
  assert.notEqual(r.notApplicable, true)
})
