#!/usr/bin/env node
/**
 * Dry run for db/plat-665-rcg-accounts-health.sql (PLAT-665). Local servers only; never commits.
 *
 *   node scripts/plat-665-accounts-health-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: sets up what production has if the local server lacks it (role rcg_staff,
 * schema rcg, the platform tables from test/fixtures/platform-rcg-tables.sql, the PLAT-529 health
 * columns, and the current rcg.social_accounts view from db/rcg_staff_role.sql), adds one Rob row,
 * applies the file, checks the view's columns (old ones first, in order; the three new ones last;
 * no token columns), that rcg_staff can still only SELECT it, and reads last_ok_at back AS
 * rcg_staff. Then ROLLS BACK. For production, show Rob the file and its SQL.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const HEALTH_SQL_PATH = join(here, '..', 'db', 'plat-665-rcg-accounts-health.sql')
const FIXTURE_PATH = join(here, '..', 'test', 'fixtures', 'platform-rcg-tables.sql')
const ROLE_SQL_PATH = join(here, '..', 'db', 'rcg_staff_role.sql')
const noTx = (sql) => sql.replace(/^\s*begin;\s*$/gm, '').replace(/^\s*commit;\s*$/gm, '')

export const OLD_COLUMNS = ['owner_scope', 'account_key', 'provider', 'page_id', 'page_name', 'ig_user_id', 'ig_username', 'connected_by', 'expires_at', 'updated_at']
export const NEW_COLUMNS = ['last_ok_at', 'health', 'last_error_at']
export const TOKEN_COLUMNS = ['ciphertext', 'pending_pages', 'app_key', 'last_error', 'last_error_http']

/** PLAT-529 columns as production has them (applied 11/28, PLAT-533). */
const PLAT_529 = `
alter table public.staff_social_accounts add column if not exists last_error text;
alter table public.staff_social_accounts add column if not exists last_error_at timestamptz;
alter table public.staff_social_accounts add column if not exists last_ok_at timestamptz;
alter table public.staff_social_accounts add column if not exists last_error_http int;
alter table public.staff_social_accounts add column if not exists health text not null default 'ok';`

/** The current view, exactly as db/rcg_staff_role.sql creates it. */
export function currentViewSql(roleSql = readFileSync(ROLE_SQL_PATH, 'utf8')) {
  const m = roleSql.match(/create or replace view rcg\.social_accounts[\s\S]*?;\s*grant select on rcg\.social_accounts to rcg_staff;/)
  if (!m) throw new Error('rcg.social_accounts not found in db/rcg_staff_role.sql')
  return m[0]
}

function isLocal(u) {
  try {
    const url = new URL(u)
    const h = url.hostname
    return h === 'localhost' || h === '127.0.0.1' || h === '' || (url.searchParams.get('host') || '').startsWith('/')
  } catch {
    return false
  }
}

const viewColumns = async (client) =>
  (
    await client.query(
      `select column_name from information_schema.columns where table_schema = 'rcg' and table_name = 'social_accounts' order by ordinal_position`,
    )
  ).rows.map((r) => r.column_name)

export async function dryRun(url, sql = readFileSync(HEALTH_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the SQL for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  try {
    await client.query('begin')
    const role = await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)
    if (!role.rowCount) await client.query('create role rcg_staff nologin')
    await client.query('create schema if not exists rcg')
    await client.query('grant usage on schema rcg to rcg_staff')
    await client.query('grant usage on schema public to rcg_staff')
    const table = await client.query(`select to_regclass('public.staff_social_accounts') as t`)
    if (!table.rows[0].t) await client.query(`set local search_path = public; ${noTx(readFileSync(FIXTURE_PATH, 'utf8'))}`)
    await client.query(PLAT_529)
    const view = await client.query(`select to_regclass('rcg.social_accounts') as t`)
    if (!view.rows[0].t) await client.query(currentViewSql())
    const before = await viewColumns(client)
    await client.query(
      `insert into public.staff_social_accounts (owner_scope, account_key, provider, page_name, ciphertext, connected_by, last_ok_at, health)
       values ('rob-referrals', 'linkedin', 'linkedin', 'Rob', 'sealed-token', 'rob@example.com', '2026-12-01T15:16:00Z', 'ok'),
              ('hskrg', 'linkedin', 'linkedin', 'Other', 'sealed-token', 'x@example.com', now(), 'ok')
       on conflict (owner_scope, account_key, provider) do update set last_ok_at = excluded.last_ok_at, health = excluded.health`,
    )
    await client.query(sql.replace(/^\s*--.*$/gm, ''))
    const after = await viewColumns(client)
    const rights = await client.query(
      `select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete','truncate']) p
        where has_table_privilege('rcg_staff', 'rcg.social_accounts', p)`,
    )
    const barrier = await client.query(
      `select coalesce(array_to_string(reloptions, ','), '') as opts from pg_class where oid = 'rcg.social_accounts'::regclass`,
    )
    await client.query('set local role rcg_staff')
    const asStaff = await client.query(`select provider, last_ok_at, health, last_error_at from rcg.social_accounts order by provider`)
    await client.query('reset role')
    return {
      before,
      after,
      orderKept: OLD_COLUMNS.every((c, i) => after[i] === c),
      appended: NEW_COLUMNS.every((c, i) => after[OLD_COLUMNS.length + i] === c) && after.length === OLD_COLUMNS.length + NEW_COLUMNS.length,
      tokenColumns: after.filter((c) => TOKEN_COLUMNS.includes(c)),
      rights: rights.rows[0].rights,
      securityBarrier: /security_barrier=true/.test(barrier.rows[0].opts),
      asStaff: asStaff.rows.map((r) => ({ provider: r.provider, lastOkAt: r.last_ok_at ? new Date(r.last_ok_at).toISOString() : null, health: r.health })),
    }
  } finally {
    await client.query('rollback').catch(() => {})
    await client.end()
  }
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-665-accounts-health-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  console.log('Dry run of db/plat-665-rcg-accounts-health.sql (rolled back, nothing kept).\n')
  console.log(`rcg.social_accounts before: ${r.before.join(', ')}`)
  console.log(`rcg.social_accounts after:  ${r.after.join(', ')}`)
  console.log(`Old columns in the same order: ${r.orderKept ? 'yes' : 'NO (bad)'}`)
  console.log(`New columns appended at the end: ${r.appended ? 'yes' : 'NO (bad)'}`)
  console.log(`Token columns visible: ${r.tokenColumns.length ? r.tokenColumns.join(', ') + ' (bad)' : 'none'}`)
  console.log(`security_barrier: ${r.securityBarrier ? 'on' : 'OFF (bad)'}`)
  console.log(`rcg_staff rights: ${r.rights}`)
  console.log(`Read as rcg_staff: ${JSON.stringify(r.asStaff)}`)
  if (!r.orderKept || !r.appended || r.tokenColumns.length || !r.securityBarrier || r.rights !== 'select' || r.asStaff.length !== 1) process.exit(2)
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
