#!/usr/bin/env node
/**
 * Dry run for db/plat-871-rcg-social-competitors.sql (PLAT-871 line 10). Local servers only; never commits.
 *
 *   node scripts/plat-871-social-competitors-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: sets up what production already has if the local server lacks it (role
 * rcg_staff, schema rcg and its usage grant), applies the file twice (it must be safe to re-run),
 * then checks, AS rcg_staff:
 *   - the table has exactly the columns the desk reads and writes;
 *   - rcg_staff can select, insert and update, and cannot delete or truncate;
 *   - an account saves and reads back; the same handle in another letter case updates the one row;
 *     Remove (an UPDATE) hides it; adding it again brings it back;
 *   - another workspace, an unknown platform and an empty handle are refused, and DELETE is refused.
 * Then ROLLS BACK. For production, show Rob the file and its SQL.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const COMPETITORS_SQL_PATH = join(here, '..', 'db', 'plat-871-rcg-social-competitors.sql')
export const COMPETITORS_COLUMNS = ['id', 'workspace_id', 'platform', 'handle', 'notes', 'added_by', 'created_at', 'updated_at', 'removed_at', 'removed_by']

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

const T = 'rcg.social_competitors'
const UPSERT = `insert into ${T} (id, workspace_id, platform, handle, notes, added_by)
  values ($1, 'rob-referrals', $2, $3, $4, 'rob@example.com')
  on conflict (platform, lower(handle)) do update set handle = excluded.handle, notes = excluded.notes,
    updated_at = now(), removed_at = null, removed_by = null
  returning id`
const ACTIVE = `select count(*)::int as n from ${T} where workspace_id = 'rob-referrals' and removed_at is null`

export async function dryRun(url, sql = readFileSync(COMPETITORS_SQL_PATH, 'utf8')) {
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
    const existedBefore = Boolean((await client.query(`select to_regclass('${T}') as t`)).rows[0].t)
    const relationsBefore = (await client.query(relations)).rows[0].n
    await client.query(statements)
    await client.query(statements)
    const relationsAfter = (await client.query(relations)).rows[0].n
    const columns = (await client.query(`select column_name from information_schema.columns where table_schema = 'rcg' and table_name = 'social_competitors' order by ordinal_position`)).rows.map((r) => r.column_name)
    const rights = (await client.query(`select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete','truncate','references','trigger']) p where has_table_privilege('rcg_staff', '${T}', p)`)).rows[0].rights

    await client.query('set local role rcg_staff')
    const before = (await client.query(ACTIVE)).rows[0].n
    const first = (await client.query(UPSERT, ['dry-run-1', 'linkedin', '@Example', 'Posts three times a week'])).rows[0].id
    const added = (await client.query(ACTIVE)).rows[0].n - before
    const second = (await client.query(UPSERT, ['dry-run-2', 'linkedin', '@example', 'New notes'])).rows[0].id
    const afterSame = (await client.query(ACTIVE)).rows[0].n - before
    const otherPlatform = (await client.query(UPSERT, ['dry-run-3', 'youtube', '@example', ''])).rows[0].id
    const lifted = (await client.query(`update ${T} set removed_at = now(), removed_by = 'rob@example.com', updated_at = now() where workspace_id = 'rob-referrals' and id = $1 and removed_at is null returning id`, [first])).rowCount
    const afterRemove = (await client.query(ACTIVE)).rows[0].n - before
    await client.query(UPSERT, ['dry-run-4', 'linkedin', '@example', 'Back again'])
    const again = (await client.query(`select id, notes, removed_at from ${T} where platform = 'linkedin' and lower(handle) = '@example'`)).rows
    const otherWorkspace = await refused(client, `insert into ${T} (id, workspace_id, platform, handle, added_by) values ('dry-run-x', 'hskrg', 'x', '@a', 'x')`)
    const badPlatform = await refused(client, `insert into ${T} (id, platform, handle, added_by) values ('dry-run-y', 'myspace', '@a', 'x')`)
    const emptyHandle = await refused(client, `insert into ${T} (id, platform, handle, added_by) values ('dry-run-z', 'x', '', 'x')`)
    const deleteRefused = await refused(client, `delete from ${T}`)
    const truncateRefused = await refused(client, `truncate ${T}`)
    const ddlRefused = await refused(client, `alter table ${T} add column x int`)
    await client.query('reset role')
    return {
      existedBefore,
      newRelations: relationsAfter - relationsBefore,
      columns,
      columnsOk: JSON.stringify(columns) === JSON.stringify(COMPETITORS_COLUMNS),
      rights,
      addedAsStaff: added === 1,
      sameHandleOneRow: second === first && afterSame === 1,
      otherPlatformIsNew: otherPlatform !== first,
      removeIsUpdate: lifted === 1 && afterRemove === 1,
      addAgain: again.length === 1 && again[0].id === first && again[0].notes === 'Back again' && again[0].removed_at === null,
      otherWorkspace,
      badPlatform,
      emptyHandle,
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
  return r.columnsOk && r.rights === 'select, insert, update' && r.addedAsStaff && r.sameHandleOneRow && r.otherPlatformIsNew && r.removeIsUpdate && r.addAgain && r.otherWorkspace === '23514' && r.badPlatform === '23514' && r.emptyHandle === '23514' && r.deleteRefused === '42501' && r.truncateRefused === '42501' && r.ddlRefused === '42501' && r.newRelations === (r.existedBefore ? 0 : 1)
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-871-social-competitors-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  const bad = (ok) => (ok ? '' : ' (bad)')
  const yes = (ok) => (ok ? 'yes' : 'NO (bad)')
  console.log('Dry run of db/plat-871-rcg-social-competitors.sql (applied twice, rolled back, nothing kept).\n')
  console.log(`rcg.social_competitors existed before: ${r.existedBefore ? 'yes' : 'no'}`)
  console.log(`New tables or views in rcg: ${r.newRelations}${bad(r.newRelations === (r.existedBefore ? 0 : 1))}`)
  console.log(`Columns: ${r.columns.join(', ')}${bad(r.columnsOk)}`)
  console.log(`rcg_staff rights: ${r.rights}${bad(r.rights === 'select, insert, update')}`)
  console.log(`Added and read back as rcg_staff: ${yes(r.addedAsStaff)}`)
  console.log(`The same handle in another letter case updates the one row: ${yes(r.sameHandleOneRow)}`)
  console.log(`The same handle on another platform is its own row: ${yes(r.otherPlatformIsNew)}`)
  console.log(`Remove works as an UPDATE and hides the account: ${yes(r.removeIsUpdate)}`)
  console.log(`Adding a removed account again brings the same row back: ${yes(r.addAgain)}`)
  console.log(`Another workspace refused: ${r.otherWorkspace || 'NO (bad)'} (want 23514)`)
  console.log(`An unknown platform refused: ${r.badPlatform || 'NO (bad)'} (want 23514)`)
  console.log(`An empty handle refused: ${r.emptyHandle || 'NO (bad)'} (want 23514)`)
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
