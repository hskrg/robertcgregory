import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { ROB_PROGRAMS, ROB_REFERRAL_ASSETS, programSequenceProblems } from '@hskrg/rcg'
import { GO_LINKS, goDestination } from '../site/go-links'
// @ts-expect-error plain ESM script without types
import { parseGrants } from '../../scripts/rcg-staff-role-preview.mjs'

const root = join(__dirname, '..', '..')

test('PLAT-538: each pool with a robertcgregory.com /go link points at the same saved asset', () => {
  for (const p of ROB_PROGRAMS) {
    if (!p.goSlug) continue
    const go = (GO_LINKS as Record<string, { asset: string }>)[p.goSlug]
    assert.ok(go, `${p.id}: /go/${p.goSlug} exists`)
    assert.equal(go.asset, p.asset, p.id)
    assert.ok(String(goDestination(p.goSlug)).startsWith(ROB_REFERRAL_ASSETS[p.asset!].url.split('?')[0]))
  }
  // Mercor stays off /go and pending until the new link is a saved asset (PLAT-553 follow-up).
  assert.equal(ROB_PROGRAMS.find((p) => p.id === 'mercor')?.linkMode, 'pending')
  assert.equal(goDestination('mercor'), null)
})

test('PLAT-538: starter copy is first person singular and passes the referral copy rules', () => {
  for (const p of ROB_PROGRAMS) assert.deepEqual(programSequenceProblems(p), [], p.id)
})

test('PLAT-538 SQL: the programs migration grants select, insert, update only, and never runs by itself', () => {
  const sql = readFileSync(join(root, 'db', 'rcg_referral_programs.sql'), 'utf8')
  assert.deepEqual(
    (parseGrants(sql) as { object: string; rights: string }[]).map((g) => `${g.object}: ${g.rights}`),
    ['staff_referral_job_links: select, insert, update'],
  )
  assert.match(sql, /DO NOT RUN without Rob's yes/)
  assert.doesNotMatch(sql, /grant[^;]*\b(delete|truncate)\b/i)
  assert.match(sql, /check \(pool_type in \('company', 'expert', 'creator'\)\)/)
})
