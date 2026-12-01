/**
 * PLAT-618 P3 (Rob 12/1): RCG copy is first person singular. A social caption that says we/our/us
 * is refused at Approve with how to pass; the same caption in the first person passes.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { preflightGate, preflightSocialPost, type SocialPreflightPost } from '@hskrg/social'
import { withRcgVoice } from './preflight'

const post = (caption: string): SocialPreflightPost => ({
  id: 'rcg-1',
  channel: 'linkedin',
  format: 'text',
  caption,
  imageUrls: [],
  status: 'draft',
  aiMeta: {},
})

async function check(caption: string) {
  const p = post(caption)
  const out = await preflightSocialPost({ post: p, stage: 'draft', retry: false })
  return withRcgVoice(out.record, p)
}

test('first person singular passes the RCG voice check', async () => {
  const r = await check('I found three referral programs worth a look this week. Here is my short list.')
  assert.ok(!r.review.some((x) => x.checkId === 'rcg.first-person-singular'))
  assert.ok(r.checks.includes('rcg.first-person-singular@1'))
})

test('we/our/us fails, needs review, and says how to pass', async () => {
  const r = await check('We found three referral programs. Our list is below; ask us anything.')
  assert.equal(r.status, 'needs_review')
  const item = r.review.find((x) => x.checkId === 'rcg.first-person-singular')
  assert.ok(item)
  assert.match(item!.whatItTakes.criteria, /I, my, me/)
  assert.equal(preflightGate(r, r.fingerprint).ok, false)
})

test('P3b: at Approve, retry 1 rewrites we/our/us as I/my/me in code, saves the caption, and passes', async () => {
  const p = post('We found three referral programs. Our list is below; ask us anything.')
  const out = await preflightSocialPost({ post: p, stage: 'draft', retry: false })
  const saved: Array<{ caption: string; before: string }> = []
  const r = await withRcgVoice(out.record, p, { saveCaption: async (caption, before) => (saved.push({ caption, before }), true), caption: p.caption })
  // The voice check is fixed (the fixture's other social checks are not this test's concern).
  assert.equal(r.status, out.record.status)
  assert.ok(!r.review.some((x) => x.checkId === 'rcg.first-person-singular'))
  assert.equal(saved.length, 1)
  assert.equal(saved[0].before, p.caption)
  assert.doesNotMatch(saved[0].caption, /\b(we|our|us)\b/i)
  assert.match(saved[0].caption, /\bI found\b/)
  assert.ok(r.attempts.some((a) => a.steps.some((s) => s.checkId === 'rcg.first-person-singular' && s.step === 1)))
})

test('P3b: when the row changed meanwhile the repair is not used and Approve still refuses', async () => {
  const p = post('We found three referral programs.')
  const out = await preflightSocialPost({ post: p, stage: 'draft', retry: false })
  const r = await withRcgVoice(out.record, p, { saveCaption: async () => false, caption: p.caption })
  assert.equal(r.status, 'needs_review')
  assert.ok(r.review.some((x) => x.checkId === 'rcg.first-person-singular'))
})
