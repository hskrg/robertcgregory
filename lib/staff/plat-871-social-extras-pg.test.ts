/**
 * PLAT-871 line 10, real Postgres: db/plat-871-rcg-social-competitors.sql applied to a throwaway
 * database, then the competitors store run as rcg_staff. Proves the store's statements work with
 * only select, insert and update, that readiness says what is missing before the migration, and
 * that the dry-run script passes.
 *
 * Runs only when TEST_DATABASE_URL is a local superuser URL. Creates database
 * rcg_competitors_it and (if missing) role rcg_staff, and drops the database at the end.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { skipUnlessSafeTestDb, testDatabaseUrl } from '@/lib/test/safe-test-db'
import pg from 'pg'
import type { Query } from './data/query'
import { competitorsReadiness, listCompetitors, removeCompetitor, saveCompetitor } from './social-extras/competitors'
// @ts-expect-error plain ESM script without types
import { dryRun, passed } from '../../scripts/plat-871-social-competitors-dry-run.mjs'

const safe = skipUnlessSafeTestDb()
const admin = safe ? '' : testDatabaseUrl()
const isLocal = (u: string) => {
  try {
    return ['127.0.0.1', 'localhost'].includes(new URL(u).hostname)
  } catch {
    return false
  }
}
const skip = safe || (!isLocal(admin) ? 'refusing non-local database' : false)
const DB = 'rcg_competitors_it'
const SQL = readFileSync(join(import.meta.dirname, '..', '..', 'db', 'plat-871-rcg-social-competitors.sql'), 'utf8')
const withDb = (u: string, db: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  return x.toString()
}

test('PLAT-871: the competitors store works as rcg_staff on the real table, before and after the migration', { skip }, async () => {
  const owner = new pg.Client({ connectionString: admin })
  await owner.connect()
  await owner.query(`drop database if exists ${DB}`)
  await owner.query(`create database ${DB}`)
  const db = new pg.Client({ connectionString: withDb(admin, DB) })
  await db.connect()
  try {
    if (!(await db.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)).rowCount) await db.query('create role rcg_staff nologin')
    await db.query('create schema rcg; grant usage on schema rcg to rcg_staff')
    assert.equal(passed(await dryRun(withDb(admin, DB))), true)
    await db.query('set role rcg_staff')
    const q: Query = async (text, params = []) => db.query(text, params as unknown[]) as unknown as { rows: Record<string, unknown>[] }

    const before = await competitorsReadiness(q)
    assert.equal(before.ready, false)
    assert.match(before.missing[0], /rcg\.social_competitors does not exist yet/)

    await db.query('reset role')
    await db.query(SQL.replace(/^\s*--.*$/gm, ''))
    await db.query('set role rcg_staff')
    assert.deepEqual(await competitorsReadiness(q), { ready: true, missing: [] })
    assert.deepEqual(await listCompetitors(q), [])

    const a = await saveCompetitor(q, { platform: 'linkedin', handle: '@Someone', notes: 'Posts daily' }, 'rob@example.com')
    assert.deepEqual([a.platform, a.handle, a.notes, a.addedBy], ['linkedin', '@Someone', 'Posts daily', 'rob@example.com'])
    // The same handle in another letter case is the same account: one row, new notes.
    const b = await saveCompetitor(q, { platform: 'linkedin', handle: '@someone', notes: 'Now twice a day' }, 'rob@example.com')
    assert.equal(b.id, a.id)
    // The same handle on another platform is its own account.
    const c = await saveCompetitor(q, { platform: 'youtube', handle: '@someone', notes: '' }, 'rob@example.com')
    assert.notEqual(c.id, a.id)
    assert.deepEqual((await listCompetitors(q)).map((x) => [x.platform, x.handle, x.notes]).sort(), [['linkedin', '@someone', 'Now twice a day'], ['youtube', '@someone', '']])

    // Remove is an UPDATE; the row stays, the account leaves the list; adding it again brings the same row back.
    assert.equal(await removeCompetitor(q, a.id, 'rob@example.com'), 1)
    assert.equal(await removeCompetitor(q, a.id, 'rob@example.com'), 0)
    assert.deepEqual((await listCompetitors(q)).map((x) => x.platform), ['youtube'])
    assert.equal((await q(`select count(*)::int as n from rcg.social_competitors`)).rows[0].n, 2)
    assert.equal((await q(`select removed_by from rcg.social_competitors where id = $1`, [a.id])).rows[0].removed_by, 'rob@example.com')
    const back = await saveCompetitor(q, { platform: 'linkedin', handle: '@someone', notes: 'Back' }, 'rob@example.com')
    assert.equal(back.id, a.id)
    assert.equal((await listCompetitors(q)).length, 2)
    await assert.rejects(db.query('delete from rcg.social_competitors'), { code: '42501' })
  } finally {
    await db.end()
    await owner.query(`drop database if exists ${DB}`)
    await owner.end()
  }
})
