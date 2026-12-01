/**
 * PLAT-665 (Rob 12/1): after a passing LinkedIn/YouTube reconnect, RCG Staff Accounts shows
 * "Last verified <ET>" from last_ok_at (stamped on hskrg.com by recordRobAccountOk), not
 * "Not verified yet". Before db/plat-665-rcg-accounts-health.sql the view has no health columns and
 * Accounts still loads. The database is mocked here; the real view is checked by the dry run.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { accountVerifiedText } from '@hskrg/social-staff'
import { accountRows } from './data/social'
import type { Query } from './data/query'
import { accountsData } from './social-api'
// @ts-expect-error plain ESM script without types
import { NEW_COLUMNS, OLD_COLUMNS, TOKEN_COLUMNS, currentViewSql } from '../../scripts/plat-665-accounts-health-dry-run.mjs'

const BASE = { provider: 'linkedin', account_key: 'linkedin', page_name: 'Robert Gregory', ig_username: '', connected_by: 'rob@example.com', expires_at: null, updated_at: '2026-12-01T15:16:00Z' }

/** A view with (migrated) or without (old) the health columns. Selecting a missing column is 42703. */
function fakeDb(rows: Array<Record<string, unknown>>, migrated: boolean, seen: string[] = []) {
  return (async (text: string) => {
    seen.push(text)
    if (/from rcg\.social_accounts/.test(text)) {
      if (!migrated && /last_ok_at|health|last_error_at/.test(text)) {
        throw Object.assign(new Error('column "last_ok_at" does not exist'), { code: '42703' })
      }
      return { rows: migrated ? rows : rows.map(({ last_ok_at: _o, health: _h, last_error_at: _e, ...r }) => r) }
    }
    return { rows: [] }
  }) as unknown as Query
}

const linkedin = async (db: Query) => (await accountsData(db, {})).accounts.find((a) => a.channel === 'linkedin')

test('Accounts shows "Last verified <ET>" when last_ok_at is set', async () => {
  const row = await linkedin(fakeDb([{ ...BASE, last_ok_at: '2026-12-01T20:16:00Z', health: 'ok', last_error_at: null }], true))
  assert.equal(row?.account?.status, 'connected')
  assert.equal(row?.account?.lastOkAt, '2026-12-01T20:16:00.000Z')
  assert.equal(row?.account?.health, 'ok')
  const text = accountVerifiedText(row!.account!)
  assert.match(text, /^Last verified /)
  assert.match(text, /3:16 PM ET/)
})

test('Accounts shows "Not verified yet" when last_ok_at is null', async () => {
  const row = await linkedin(fakeDb([{ ...BASE, last_ok_at: null, health: 'ok', last_error_at: null }], true))
  assert.equal(row?.account?.lastOkAt, null)
  assert.equal(accountVerifiedText(row!.account!), 'Not verified yet')
})

test('a revoked row keeps its health and last error time (Needs reconnect on the shared desk)', async () => {
  const rows = await accountRows(fakeDb([{ ...BASE, last_ok_at: '2026-11-30T12:00:00Z', health: 'revoked', last_error_at: '2026-12-01T12:00:00Z' }], true))
  assert.equal(rows[0].health, 'revoked')
  assert.equal(rows[0].lastErrorAt, '2026-12-01T12:00:00.000Z')
  // An unknown health value is dropped, never passed to the desk.
  const odd = await accountRows(fakeDb([{ ...BASE, last_ok_at: null, health: 'weird', last_error_at: null }], true))
  assert.equal(odd[0].health, null)
})

test('Accounts still works on the old view (before the migration)', async () => {
  const seen: string[] = []
  const row = await linkedin(fakeDb([{ ...BASE, last_ok_at: '2026-12-01T20:16:00Z', health: 'ok', last_error_at: null }], false, seen))
  assert.equal(row?.account?.status, 'connected')
  assert.equal(row?.account?.label, 'Robert Gregory')
  assert.equal(row?.account?.lastOkAt, null)
  assert.equal(accountVerifiedText(row!.account!), 'Not verified yet')
  assert.equal(seen.filter((t) => /from rcg\.social_accounts/.test(t)).length, 2, 'one try with the health columns, one with the old list')
})

test('any other database error is not swallowed', async () => {
  const db = (async () => {
    throw Object.assign(new Error('permission denied'), { code: '42501' })
  }) as unknown as Query
  await assert.rejects(accountRows(db), /permission denied/)
})

test('the migration keeps the old columns in order, appends the health ones, and has no token columns', () => {
  const sql = readFileSync('db/plat-665-rcg-accounts-health.sql', 'utf8')
  const body = sql.replace(/^\s*--.*$/gm, '')
  const select = body.match(/create or replace view rcg\.social_accounts with \(security_barrier = true\) as\s+select ([\s\S]*?)\s+from public\.staff_social_accounts where owner_scope = 'rob-referrals';/)
  assert.ok(select, 'same view, security_barrier, scoped to rob-referrals')
  const cols = select![1].split(',').map((c) => c.trim())
  assert.deepEqual(cols, [...OLD_COLUMNS, ...NEW_COLUMNS])
  for (const t of TOKEN_COLUMNS) assert.equal(cols.includes(t), false, t)
  assert.doesNotMatch(body, /ciphertext|pending_pages|token|select \*/i)
  // Grant: SELECT only, the same as db/rcg_staff_role.sql.
  assert.deepEqual(body.match(/grant [^;]+;/g), ['grant select on rcg.social_accounts to rcg_staff;'])
  assert.doesNotMatch(body, /\b(alter|drop|insert|update|delete|revoke)\b/i)
  // The old view's columns are exactly OLD_COLUMNS (so "same order" is checked against the live definition).
  const old = currentViewSql().match(/select ([\s\S]*?)\s+from public\.staff_social_accounts/)![1].split(',').map((c: string) => c.trim())
  assert.deepEqual(old, OLD_COLUMNS)
})
