import assert from 'node:assert/strict'
import { test } from 'node:test'
import { loadStoredPreflights, parseStoredPreflight, storedPreflightHistory, withStoredPreflight } from './stored-preflight'

const record = {
  version: 1,
  desk: 'rcg',
  stage: 'approve',
  at: '2026-12-04T15:00:00.000Z',
  by: 'grok-bot',
  status: 'held',
  heldReason: 'The image does not match the caption: a gym, not a recorded call.',
  checks: [
    { id: 'rcg.copy-voice-disclosure', title: 'Copy in my first person, with the referral disclosure and link', pass: true, reason: 'OK' },
    { id: 'rcg.youtube-title', title: 'YouTube title', pass: true, reason: 'Does not apply to this post.', skipped: true },
    { id: 'image.matches-caption', title: "The image matches the caption's claims", pass: false, reason: 'The image does not match the caption: a gym, not a recorded call.' },
  ],
  image: { source: 'unsplash', sourceUrl: '', query: 'work already', credit: { photographer: 'Sam Shoot', photoUrl: 'https://unsplash.com/photos/Abc' } },
}

test('PLAT-903: a stored record becomes History rows: headline, each check, the image on record', () => {
  const parsed = parseStoredPreflight(JSON.stringify(record))
  assert.ok(parsed)
  const rows = storedPreflightHistory(parsed)
  assert.deepEqual(rows.map((r) => [r.action, r.result || '']), [
    ['Checks held this post', 'refused'],
    ['Check: Copy in my first person, with the referral disclosure and link', 'ok'],
    ['Check: YouTube title', ''],
    ["Check: The image matches the caption's claims", 'failed'],
    ['Image on record', ''],
  ])
  assert.equal(rows[0].detail, 'The image does not match the caption: a gym, not a recorded call.')
  assert.equal(rows[2].detail, 'Not run. Does not apply to this post.')
  assert.equal(rows[4].detail, 'unsplash, credit Sam Shoot, found by "work already", https://unsplash.com/photos/Abc')
})

test('PLAT-903: a passed record says how many checks ran; other event shapes are ignored', () => {
  const passed = parseStoredPreflight({ ...record, status: 'passed', heldReason: '', checks: record.checks.slice(0, 2), image: null })
  assert.ok(passed)
  assert.deepEqual(storedPreflightHistory(passed).map((r) => r.action), ['Checks passed (1 ran)', 'Check: Copy in my first person, with the referral disclosure and link', 'Check: YouTube title'])
  for (const junk of [null, '', 'not json', '{}', { before: {}, after: {} }, { status: 'passed', checks: 'x', at: 't' }]) assert.equal(parseStoredPreflight(junk), null)
})

test('PLAT-903: the newest record per post is read in one query and added to the post History without losing what is there', async () => {
  const seen: Array<{ text: string; params?: unknown[] }> = []
  const q = async (text: string, params?: unknown[]) => {
    seen.push({ text, params })
    return { rows: [{ post_id: 'p1', meta_json: JSON.stringify(record) }, { post_id: 'p2', meta_json: '{"before":{}}' }] }
  }
  const map = await loadStoredPreflights(q, 'rob-referrals', ['p1', 'p2', 'p3'])
  assert.equal(seen.length, 1)
  assert.match(seen[0].text, /action = 'preflight'/)
  assert.deepEqual(seen[0].params, ['rob-referrals', ['p1', 'p2', 'p3']])
  assert.deepEqual([...map.keys()], ['p1'])
  const post = withStoredPreflight({ id: 'p1', ai: { publishLog: [{ at: '2026-12-01T00:00:00Z', actor: 'rob', action: 'publish_now' }] } }, map.get('p1'))
  const log = post.ai!.publishLog as Array<{ action: string }>
  assert.equal(log.length, 6)
  assert.equal(log[0].action, 'publish_now')
  assert.equal(log.at(-1)?.action, 'Checks held this post', 'stored last, so the Queue (newest first) shows the headline first')
  const untouched: { id: string; ai?: Record<string, unknown> } = { id: 'p3' }
  assert.equal(withStoredPreflight(untouched, map.get('p3')), untouched)
  // A failed read never breaks the page.
  assert.equal((await loadStoredPreflights(async () => { throw new Error('view missing') }, 'rob-referrals', ['p1'])).size, 0)
  assert.equal((await loadStoredPreflights(q, 'rob-referrals', [])).size, 0)
})
