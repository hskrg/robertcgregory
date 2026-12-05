/**
 * PLAT-862, real Postgres: db/plat-862-rcg-seo.sql applied to a throwaway database, then the SEO
 * desk store run as rcg_staff. Proves the store's statements work with only select, insert and
 * update, that readiness says what is missing before the migration, and that the dry-run script passes.
 *
 * Runs only when TEST_DATABASE_URL is a local superuser URL. Creates database rcg_seo_it and
 * (if missing) role rcg_staff, and drops the database at the end.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { skipUnlessSafeTestDb, testDatabaseUrl } from '@/lib/test/safe-test-db'
import pg from 'pg'
import type { Query } from '../data/query'
import { clearSeoConnection, getSeoRow, getSeoSealedToken, saveSeoConnection, saveSeoJson, seoReadiness, setSeoProperty } from './store'
// @ts-expect-error plain ESM script without types
import { dryRun, passed } from '../../../scripts/plat-862-seo-dry-run.mjs'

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
const DB = 'rcg_seo_it'
const SQL = readFileSync(join(import.meta.dirname, '..', '..', '..', 'db', 'plat-862-rcg-seo.sql'), 'utf8')
const withDb = (u: string, db: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  return x.toString()
}

test('PLAT-862: the SEO store works as rcg_staff on the real table, before and after the migration', { skip }, async () => {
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

    const before = await seoReadiness(q)
    assert.equal(before.ready, false)
    assert.match(before.missing[0], /rcg\.seo_workspace does not exist yet/)

    await db.query('reset role')
    await db.query(SQL.replace(/^\s*--.*$/gm, ''))
    await db.query('set role rcg_staff')
    assert.deepEqual(await seoReadiness(q), { ready: true, missing: [] })

    assert.equal((await getSeoRow(q)).connected, false)
    await saveSeoJson(q, 'audit_report', { counts: { pagesCrawled: 6 } })
    await saveSeoJson(q, 'desk', { moneyUrls: ['/about'], queryExclusions: ['spam'] })
    await saveSeoConnection(q, { email: 'rob@example.com', sealedToken: 'v1.a.b.c', siteUrl: null, sites: ['sc-domain:robertcgregory.com'], ga4PropertyId: null, connectedBy: 'rob@example.com' })
    assert.equal(await setSeoProperty(q, 'https://not-listed.example/'), false)
    assert.equal(await setSeoProperty(q, 'sc-domain:robertcgregory.com'), true)
    await saveSeoJson(q, 'snapshot', { rows: [], importedAt: '2026-12-03T00:00:00Z' })
    const row = await getSeoRow(q)
    assert.equal(row.connected, true)
    assert.equal(row.siteUrl, 'sc-domain:robertcgregory.com')
    assert.equal(row.auditReport?.counts.pagesCrawled, 6)
    assert.deepEqual(row.desk.moneyUrls, ['/about'])
    assert.equal('creds_enc' in (row as Record<string, unknown>), false)
    assert.equal(await getSeoSealedToken(q), 'v1.a.b.c')

    await clearSeoConnection(q)
    const off = await getSeoRow(q)
    assert.equal(off.connected, false)
    assert.equal(off.snapshot, null)
    assert.equal(off.auditReport?.counts.pagesCrawled, 6)
    assert.equal(await getSeoSealedToken(q), null)
    await assert.rejects(db.query('delete from rcg.seo_workspace'), { code: '42501' })
  } finally {
    await db.end()
    await owner.query(`drop database if exists ${DB}`)
    await owner.end()
  }
})
