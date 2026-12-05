/**
 * PLAT-871 line 6, real Postgres: db/plat-871-rcg-notification-mutes.sql applied to a throwaway
 * database, then the mutes store run as rcg_staff. Proves the store's statements work with only
 * select, insert and update, that readiness says what is missing before the migration, and that
 * the dry-run script passes.
 *
 * Runs only when TEST_DATABASE_URL is a local superuser URL. Creates database rcg_mutes_it and
 * (if missing) role rcg_staff, and drops the database at the end.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { skipUnlessSafeTestDb, testDatabaseUrl } from '@/lib/test/safe-test-db'
import pg from 'pg'
import type { StaffNotification } from '@hskrg/staff-app'
import { createStaffNotificationMute } from '@hskrg/staff-app'
import type { Query } from './data/query'
import { listMutes, mutesReadiness, saveMute, splitByMutes, unmute } from './notification-mutes'
// @ts-expect-error plain ESM script without types
import { dryRun, passed } from '../../scripts/plat-871-notification-mutes-dry-run.mjs'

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
const DB = 'rcg_mutes_it'
const SQL = readFileSync(join(import.meta.dirname, '..', '..', 'db', 'plat-871-rcg-notification-mutes.sql'), 'utf8')
const withDb = (u: string, db: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  return x.toString()
}

test('PLAT-871: the mutes store works as rcg_staff on the real table, before and after the migration', { skip }, async () => {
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

    const before = await mutesReadiness(q)
    assert.equal(before.ready, false)
    assert.match(before.missing[0], /rcg\.notification_mutes does not exist yet/)
    const item: StaffNotification = { id: 'health:cron', source: 'fleet', brand: 'RCG', severity: 'warning', title: 'Health: Cron secret. CRON_SECRET is missing.', href: '/staff/health', firstSeen: null, resolved: false }
    assert.equal((await splitByMutes(q, [item])).open.length, 1)

    await db.query('reset role')
    await db.query(SQL.replace(/^\s*--.*$/gm, ''))
    await db.query('set role rcg_staff')
    assert.deepEqual(await mutesReadiness(q), { ready: true, missing: [] })

    const mute = createStaffNotificationMute({ item, note: 'Known: waiting on the cron secret', mutedBy: 'rob@example.com', until: null })
    await saveMute(q, mute)
    const listed = await listMutes(q)
    assert.deepEqual(listed.map((m) => [m.id, m.fingerprint, m.note, m.mutedBy, m.until]), [['health:cron', mute.fingerprint, mute.note, 'rob@example.com', null]])
    let split = await splitByMutes(q, [item])
    assert.deepEqual([split.open.length, split.muted.length], [0, 1])

    // Unmute is an UPDATE; the row stays, the mute is gone; muting again brings it back.
    assert.equal(await unmute(q, 'health:cron', 'rob@example.com'), 1)
    assert.equal(await unmute(q, 'health:cron', 'rob@example.com'), 0)
    assert.deepEqual(await listMutes(q), [])
    assert.equal((await q(`select count(*)::int as n from rcg.notification_mutes`)).rows[0].n, 1)
    await saveMute(q, { ...mute, note: 'Muted again', until: '2027-01-01T00:00:00.000Z' })
    assert.deepEqual((await listMutes(q)).map((m) => [m.note, m.until]), [['Muted again', '2027-01-01T00:00:00.000Z']])

    // Auto-unmute: the alert changed, so the mute is lifted and the alert is open.
    split = await splitByMutes(q, [{ ...item, title: 'Health: Cron secret. CRON_SECRET is too short.' }])
    assert.deepEqual([split.open.length, split.muted.length], [1, 0])
    assert.deepEqual(await listMutes(q), [])
    assert.equal((await q(`select unmuted_by from rcg.notification_mutes where id = 'health:cron'`)).rows[0].unmuted_by, 'system:auto-unmute')
    await assert.rejects(db.query('delete from rcg.notification_mutes'), { code: '42501' })
  } finally {
    await db.end()
    await owner.query(`drop database if exists ${DB}`)
    await owner.end()
  }
})
