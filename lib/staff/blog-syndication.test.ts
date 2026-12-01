import assert from 'node:assert/strict'
import test from 'node:test'
import {
  SyndicationError,
  applySyndicationOp,
  defaultSyndication,
  liveUrlProblem,
  readSyndication,
  syndicationQueue,
} from './blog-syndication'

const DISCLOSURE = "I'm an independent micro1/Mercor referral partner and may earn a referral bonus."

test('PLAT-551: default labels follow Rob (Medium and Quora Grok, Reddit profile Rob, LinkedIn Grok by hand, Substack skipped)', () => {
  assert.deepEqual(
    defaultSyndication().map((e) => [e.target, e.who, e.state]),
    [
      ['medium', 'grok', 'open'],
      ['quora', 'grok', 'open'],
      ['reddit-profile', 'rob', 'open'],
      ['linkedin-article', 'grok', 'open'],
      ['substack', 'rob', 'skipped'],
    ],
  )
})

test('PLAT-551: a target is never published without its live URL', () => {
  const stored = readSyndication([{ target: 'medium', who: 'grok', state: 'published' }])
  assert.equal(stored[0].state, 'open', 'published with no URL reads back as open')
  const list = defaultSyndication()
  assert.throws(
    () => applySyndicationOp(list, 'medium', { op: 'publish', liveUrl: '' }, { canonicalLive: true, actor: 'rob@example.com' }),
    (e) => e instanceof SyndicationError && /live URL/.test(e.message),
  )
  assert.throws(
    () => applySyndicationOp(list, 'medium', { op: 'publish', liveUrl: 'https://medium.com/@rob/post-1' }, { canonicalLive: false, actor: 'x' }),
    /robertcgregory.com first/,
  )
  assert.throws(
    () => applySyndicationOp(list, 'substack', { op: 'publish', liveUrl: 'https://rob.substack.com/p/x' }, { canonicalLive: true, actor: 'x' }),
    /skipped/,
  )
  const done = applySyndicationOp(list, 'medium', { op: 'publish', liveUrl: ' https://medium.com/@rob/post-1 ' }, { canonicalLive: true, actor: 'rob@example.com', now: new Date('2026-12-01T15:00:00Z') })
  assert.deepEqual(done[0], { target: 'medium', who: 'grok', state: 'published', liveUrl: 'https://medium.com/@rob/post-1', at: '2026-12-01T15:00:00.000Z', by: 'rob@example.com' })
  assert.deepEqual(done.slice(1), list.slice(1), 'other targets untouched')
})

test('PLAT-551: the live URL must be https on the target site, not its home page', () => {
  assert.match(String(liveUrlProblem('medium', 'http://medium.com/@rob/x')), /https/)
  assert.match(String(liveUrlProblem('quora', 'https://medium.com/@rob/x')), /quora.com/)
  assert.match(String(liveUrlProblem('reddit-profile', 'https://www.reddit.com/')), /itself/)
  assert.match(String(liveUrlProblem('linkedin-article', 'not a url')), /full URL/)
  assert.equal(liveUrlProblem('medium', 'https://rob.medium.com/post-1'), null)
  assert.equal(liveUrlProblem('reddit-profile', 'https://www.reddit.com/user/rob/comments/abc/x/'), null)
  assert.equal(liveUrlProblem('linkedin-article', 'https://www.linkedin.com/pulse/x-rob'), null)
})

test('PLAT-551: who publishes can change per post; skip and reopen', () => {
  let list = defaultSyndication()
  list = applySyndicationOp(list, 'quora', { op: 'who', who: 'rob' }, { canonicalLive: false, actor: 'x' })
  assert.equal(list[1].who, 'rob')
  list = applySyndicationOp(list, 'quora', { op: 'skip' }, { canonicalLive: false, actor: 'x' })
  assert.equal(list[1].state, 'skipped')
  list = applySyndicationOp(list, 'quora', { op: 'reopen' }, { canonicalLive: false, actor: 'x' })
  assert.equal(list[1].state, 'open')
  assert.throws(() => applySyndicationOp(list, 'quora', { op: 'who', who: 'bot' as 'rob' }, { canonicalLive: false, actor: 'x' }), /Rob publishes or Grok publishes/)
})

test('PLAT-551: queue groups by target, waits for the canonical post, and copy never carries a referral URL', () => {
  const post = (id: string, live: boolean) => ({
    id,
    slug: `post-${id}`,
    title: `Post ${id}`,
    excerpt: 'What AI data-training project work is and what to expect.',
    seoDescription: 'A plain guide.',
    live,
    syndication: defaultSyndication(),
    disclosure: DISCLOSURE,
  })
  const groups = syndicationQueue([post('a', true), post('b', false)])
  assert.deepEqual(groups.map((g) => g.label), ['Medium', 'Quora answer', 'Reddit profile pinned post', 'LinkedIn article', 'Substack'])
  const medium = groups[0].rows
  assert.deepEqual(medium.map((r) => [r.postId, r.status, r.whoLabel]), [
    ['a', 'ready', 'Grok publishes'],
    ['b', 'waiting', 'Grok publishes'],
  ])
  assert.equal(groups[2].rows[0].whoLabel, 'Rob publishes')
  assert.equal(groups[4].rows[0].status, 'skipped')
  for (const g of groups) {
    for (const r of g.rows) {
      assert.match(r.copy, /https:\/\/robertcgregory\.com\/blog\/post-/)
      assert.ok(r.copy.includes(DISCLOSURE), `${g.target} copy carries the disclosure`)
      const links = r.copy.match(/https?:\/\/\S+/g) || []
      assert.ok(links.every((l) => l.startsWith('https://robertcgregory.com/blog/')), `${g.target} links only to the canonical post`)
    }
  }
  assert.match(medium[0].copy, /^Import this URL: https:\/\/robertcgregory\.com\/blog\/post-a/)
})
