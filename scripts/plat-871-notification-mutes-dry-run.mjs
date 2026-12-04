#!/usr/bin/env node
/**
 * Dry run for db/plat-871-rcg-notification-mutes.sql (PLAT-871 line 6). Local servers only; never commits.
 *
 *   node scripts/plat-871-notification-mutes-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: sets up what production already has if the local server lacks it (role
 * rcg_staff, schema rcg and its usage grant), applies the file twice (it must be safe to re-run),
 * then checks, AS rcg_staff:
 *   - the table has exactly the columns the desk reads and writes;
 *   - rcg_staff can select, insert and update, and cannot delete or truncate;
 *   - a mute saves and reads back; Unmute (an UPDATE) hides it; muting again brings it back;
 *   - another workspace and a too-short note are refused, and DELETE is refused.
 * Then ROLLS BACK. For production, show Rob the file and its SQL.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const MUTES_SQL_PATH = join(here, '..', 'db', 'plat-871-rcg-notification-mutes.sql')
export const MUTES_COLUMNS = ['id', 'workspace_id', 'fingerprint', 'note', 'muted_by', 'muted_at', 'until', 'unmuted_at', 'unmuted_by']

function isLocal(u) {
  try {
    const url = new URL(u)
    const h = url.hostname
    return h === 'localhost' || h === '127.0.0.1' || h === '' || (url.searchParams.get('host') || '').startsWith('/')
  } catch {
    return false
  }
}

/** Runs a statement that must be refused; returns the SQLSTATE, or null when it went through. */
async function refused(client, sql, params = []) {
  await client.query('savepoint must_fail')
  try {
    await client.query(sql, params)
    await client.query('release savepoint must_fail')
    return null
  } catch (e) {
    await client.query('rollback to savepoint must_fail')
    return e.code || 'error'
  }
}

const UPSERT = `insert into rcg.notification_mutes (id, workspace_id, fingerprint, note, muted_by, muted_at, until)
  values ($1, 'rob-referrals', $2, $3, 'rob@example.com', now(), null)
  on conflict (id) do update set fingerprint = excluded.fingerprint, note = excluded.note, muted_by = excluded.muted_by,
    muted_at = excluded.muted_at, until = excluded.until, unmuted_at = null, unmuted_by = null`
const ACTIVE = `select count(*)::int as n from rcg.notification_mutes where workspace_id = 'rob-referrals' and unmuted_at is null`

export async function dryRun(url, sql = readFileSync(MUTES_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the SQL for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  const statements = sql.replace(/^\s*--.*$/gm, '')
  const relations = `select count(*)::int as n from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'rcg' and c.relkind in ('r', 'v')`
  try {
    await client.query('begin')
    const role = await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)
    if (!role.rowCount) await client.query('create role rcg_staff nologin')
    await client.query('create schema if not exists rcg')
    await client.query('grant usage on schema rcg to rcg_staff')
    const existedBefore = Boolean((await client.query(`select to_regclass('rcg.notification_mutes') as t`)).rows[0].t)
    const relationsBefore = (await client.query(relations)).rows[0].n
    await client.query(statements)
    await client.query(statements)
    const relationsAfter = (await client.query(relations)).rows[0].n
    const columns = (await client.query(`select column_name from information_schema.columns where table_schema = 'rcg' and table_name = 'notification_mutes' order by ordinal_position`)).rows.map((r) => r.column_name)
    const rights = (await client.query(`select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete','truncate','references','trigger']) p where has_table_privilege('rcg_staff', 'rcg.notification_mutes', p)`)).rows[0].rights

    await client.query('set local role rcg_staff')
    const before = (await client.query(ACTIVE)).rows[0].n
    await client.query(UPSERT, ['dry-run:health:cron', 'fp-1', 'Known: waiting on the cron secret'])
    const muted = (await client.query(ACTIVE)).rows[0].n - before
    const lifted = (await client.query(`update rcg.notification_mutes set unmuted_at = now(), unmuted_by = 'rob@example.com' where workspace_id = 'rob-referrals' and id = $1 and unmuted_at is null returning id`, ['dry-run:health:cron'])).rowCount
    const afterUnmute = (await client.query(ACTIVE)).rows[0].n - before
    await client.query(UPSERT, ['dry-run:health:cron', 'fp-2', 'Muted again with a new note'])
    const again = (await client.query(`select fingerprint, unmuted_at from rcg.notification_mutes where id = 'dry-run:health:cron'`)).rows[0]
    const otherWorkspace = await refused(client, `insert into rcg.notification_mutes (id, workspace_id, fingerprint, note, muted_by) values ('dry-run:x', 'hskrg', 'fp', 'a note', 'x')`)
    const shortNote = await refused(client, `insert into rcg.notification_mutes (id, fingerprint, note, muted_by) values ('dry-run:y', 'fp', 'no', 'x')`)
    const deleteRefused = await refused(client, `delete from rcg.notification_mutes`)
    const truncateRefused = await refused(client, `truncate rcg.notification_mutes`)
    const ddlRefused = await refused(client, `alter table rcg.notification_mutes add column x int`)
    await client.query('reset role')
    return {
      existedBefore,
      newRelations: relationsAfter - relationsBefore,
      columns,
      columnsOk: JSON.stringify(columns) === JSON.stringify(MUTES_COLUMNS),
      rights,
      mutedAsStaff: muted === 1,
      unmuteIsUpdate: lifted === 1 && afterUnmute === 0,
      muteAgain: again.fingerprint === 'fp-2' && again.unmuted_at === null,
      otherWorkspace,
      shortNote,
      deleteRefused,
      truncateRefused,
      ddlRefused,
    }
  } finally {
    await client.query('rollback').catch(() => {})
    await client.end()
  }
}

export function passed(r) {
  return r.columnsOk && r.rights === 'select, insert, update' && r.mutedAsStaff && r.unmuteIsUpdate && r.muteAgain && r.otherWorkspace === '23514' && r.shortNote === '23514' && r.deleteRefused === '42501' && r.truncateRefused === '42501' && r.ddlRefused === '42501' && r.newRelations === (r.existedBefore ? 0 : 1)
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-871-notification-mutes-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  const bad = (ok) => (ok ? '' : ' (bad)')
  console.log('Dry run of db/plat-871-rcg-notification-mutes.sql (applied twice, rolled back, nothing kept).\n')
  console.log(`rcg.notification_mutes existed before: ${r.existedBefore ? 'yes' : 'no'}`)
  console.log(`New tables or views in rcg: ${r.newRelations}${bad(r.newRelations === (r.existedBefore ? 0 : 1))}`)
  console.log(`Columns: ${r.columns.join(', ')}${bad(r.columnsOk)}`)
  console.log(`rcg_staff rights: ${r.rights}${bad(r.rights === 'select, insert, update')}`)
  console.log(`Muted and read back as rcg_staff: ${r.mutedAsStaff ? 'yes' : 'NO (bad)'}`)
  console.log(`Unmute works as an UPDATE and hides the mute: ${r.unmuteIsUpdate ? 'yes' : 'NO (bad)'}`)
  console.log(`Muting the same alert again brings it back: ${r.muteAgain ? 'yes' : 'NO (bad)'}`)
  console.log(`Another workspace refused: ${r.otherWorkspace || 'NO (bad)'} (want 23514)`)
  console.log(`A note under 3 characters refused: ${r.shortNote || 'NO (bad)'} (want 23514)`)
  console.log(`DELETE refused: ${r.deleteRefused || 'NO (bad)'} (want 42501)`)
  console.log(`TRUNCATE refused: ${r.truncateRefused || 'NO (bad)'} (want 42501)`)
  console.log(`ALTER TABLE refused: ${r.ddlRefused || 'NO (bad)'} (want 42501)`)
  console.log(passed(r) ? '\nPASS' : '\nFAIL')
  if (!passed(r)) process.exit(2)
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
