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
