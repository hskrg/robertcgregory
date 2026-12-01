/**
 * PLAT-631: RCG Fill wrote drafts with no video, no image and "Voice fail: missing", and showed no
 * message. Fill now writes no draft it cannot complete, flags each slot by name, and says so.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fillDrafts } from './data/social-actions'
import { rcgFillNote } from './social-adapter'
import type { Query } from './data/query'

function fakeDb() {
  const sql: string[] = []
  const q = (async (text: string) => {
    sql.push(text)
    if (/from rcg\.social_accounts/.test(text)) return { rows: [{ provider: 'linkedin', account_key: 'linkedin' }, { provider: 'youtube', account_key: 'youtube' }] }
    return { rows: [] }
  }) as unknown as Query
  return { q, sql }
}

test('Fill writes no draft without media and flags each slot with what is missing', async () => {
  const db = fakeDb()
  const out = await fillDrafts(db.q, 'rob@example.com', { mode: 'mix', weeks: 2 })
  assert.equal(out.drafted, 0)
  assert.ok(out.flagged.length > 0)
  assert.ok(!db.sql.some((s) => /insert into rcg\.social_posts/i.test(s)), 'no social post row was written')
  assert.ok(out.flagged.some((f) => /youtube long video: Missing video/.test(f)))
  assert.ok(out.flagged.some((f) => /linkedin image: Missing image/.test(f)))
  // Every flag reaches the desk log as a skipped Fill step.
  assert.ok(db.sql.filter((s) => /insert into rcg\.desk_events/.test(s)).length >= out.flagged.length)
})

test('the Fill message names flagged slots instead of a silent count', () => {
  const note = rcgFillNote({ drafted: 0, skipped: 2, flagged: ['2026-12-05 youtube long video: Missing video (x).', '2026-12-11 linkedin image: Missing image (y).'] })
  assert.match(note, /^Fill wrote no drafts\./)
  assert.match(note, /Flagged 2 slots \(no draft written\):/)
  assert.match(note, /- 2026-12-05 youtube long video: Missing video/)
  assert.doesNotMatch(note, /Skipped/)
  assert.match(rcgFillNote({ drafted: 3, skipped: 1 }), /^Fill wrote 3 complete drafts\.[\s\S]*Skipped 1 other slot/)
})
