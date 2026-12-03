#!/usr/bin/env node
/**
 * Dry run for db/plat-862-rcg-seo.sql (PLAT-862). Local servers only; never commits.
 *
 *   node scripts/plat-862-seo-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: sets up what production already has if the local server lacks it (role
 * rcg_staff, schema rcg and its usage grant), applies the file twice (it must be safe to re-run),
 * then checks, AS rcg_staff:
 *   - the table has exactly the columns the desk reads and writes;
 *   - rcg_staff can select, insert and update, and cannot delete or truncate;
 *   - a row for workspace rob-referrals saves, updates and reads back; any other workspace is refused;
 *   - Disconnect (an UPDATE that clears the Google columns) works, and DELETE is refused.
 * Then ROLLS BACK. For production, show Rob the file and its SQL.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const SEO_SQL_PATH = join(here, '..', 'db', 'plat-862-rcg-seo.sql')
export const SEO_COLUMNS = ['workspace_id', 'google_email', 'creds_enc', 'site_url', 'sites', 'ga4_property_id', 'connected_by', 'connected_at', 'snapshot', 'health', 'audit_overview', 'audit_report', 'engine', 'psi', 'desk', 'created_at', 'updated_at']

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

export async function dryRun(url, sql = readFileSync(SEO_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the SQL for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  const statements = sql.replace(/^\s*--.*$/gm, '')
  try {
    await client.query('begin')
    const role = await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)
    if (!role.rowCount) await client.query('create role rcg_staff nologin')
    await client.query('create schema if not exists rcg')
    await client.query('grant usage on schema rcg to rcg_staff')
    const existedBefore = Boolean((await client.query(`select to_regclass('rcg.seo_workspace') as t`)).rows[0].t)
    const relationsBefore = (await client.query(`select count(*)::int as n from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'rcg' and c.relkind in ('r', 'v')`)).rows[0].n
    await client.query(statements)
    await client.query(statements)
    const relationsAfter = (await client.query(`select count(*)::int as n from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'rcg' and c.relkind in ('r', 'v')`)).rows[0].n
    const columns = (await client.query(`select column_name from information_schema.columns where table_schema = 'rcg' and table_name = 'seo_workspace' order by ordinal_position`)).rows.map((r) => r.column_name)
    const rights = (await client.query(`select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete','truncate','references','trigger']) p where has_table_privilege('rcg_staff', 'rcg.seo_workspace', p)`)).rows[0].rights

    await client.query('set local role rcg_staff')
    await client.query(`insert into rcg.seo_workspace (workspace_id, audit_report) values ('rob-referrals', '{"counts":{"pagesCrawled":6}}'::jsonb) on conflict (workspace_id) do update set audit_report = excluded.audit_report, updated_at = now()`)
    await client.query(`insert into rcg.seo_workspace (workspace_id, google_email, creds_enc, site_url, sites, connected_by, connected_at, snapshot) values ('rob-referrals', 'rob@example.com', 'v1.sealed.token.value', 'sc-domain:robertcgregory.com', '["sc-domain:robertcgregory.com"]'::jsonb, 'rob@example.com', now(), null)
      on conflict (workspace_id) do update set google_email = excluded.google_email, creds_enc = excluded.creds_enc, site_url = excluded.site_url, sites = excluded.sites, connected_by = excluded.connected_by, connected_at = now(), snapshot = null, updated_at = now()`)
    const picked = (await client.query(`update rcg.seo_workspace set site_url = $2, snapshot = null, updated_at = now() where workspace_id = $1 and sites ? $2 returning workspace_id`, ['rob-referrals', 'sc-domain:robertcgregory.com'])).rowCount
    const connected = (await client.query(`select (creds_enc is not null) as connected, site_url, audit_report, desk from rcg.seo_workspace where workspace_id = 'rob-referrals'`)).rows[0]
    await client.query(`update rcg.seo_workspace set google_email = null, creds_enc = null, site_url = null, sites = '[]'::jsonb, ga4_property_id = null, connected_by = null, connected_at = null, snapshot = null, health = null, updated_at = now() where workspace_id = 'rob-referrals'`)
    const after = (await client.query(`select (creds_enc is not null) as connected, audit_report from rcg.seo_workspace where workspace_id = 'rob-referrals'`)).rows[0]
    const otherWorkspace = await refused(client, `insert into rcg.seo_workspace (workspace_id) values ('hskrg')`)
    const deleteRefused = await refused(client, `delete from rcg.seo_workspace`)
    const truncateRefused = await refused(client, `truncate rcg.seo_workspace`)
    const ddlRefused = await refused(client, `alter table rcg.seo_workspace add column x int`)
    await client.query('reset role')
    return {
      existedBefore,
      newRelations: relationsAfter - relationsBefore,
      columns,
      columnsOk: JSON.stringify(columns) === JSON.stringify(SEO_COLUMNS),
      rights,
      savedAsStaff: connected.connected === true && connected.site_url === 'sc-domain:robertcgregory.com' && connected.audit_report?.counts?.pagesCrawled === 6 && picked === 1,
      deskDefault: JSON.stringify(connected.desk),
      disconnectKeepsCrawl: after.connected === false && after.audit_report?.counts?.pagesCrawled === 6,
      otherWorkspace,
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
  return r.columnsOk && r.rights === 'select, insert, update' && r.savedAsStaff && r.disconnectKeepsCrawl && r.otherWorkspace === '23514' && r.deleteRefused === '42501' && r.truncateRefused === '42501' && r.ddlRefused === '42501' && r.newRelations === (r.existedBefore ? 0 : 1)
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-862-seo-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  const bad = (ok) => (ok ? '' : ' (bad)')
  console.log('Dry run of db/plat-862-rcg-seo.sql (applied twice, rolled back, nothing kept).\n')
  console.log(`rcg.seo_workspace existed before: ${r.existedBefore ? 'yes' : 'no'}`)
  console.log(`New tables or views in rcg: ${r.newRelations}${bad(r.newRelations === (r.existedBefore ? 0 : 1))}`)
  console.log(`Columns: ${r.columns.join(', ')}${bad(r.columnsOk)}`)
  console.log(`rcg_staff rights: ${r.rights}${bad(r.rights === 'select, insert, update')}`)
  console.log(`Saved, updated and read back as rcg_staff: ${r.savedAsStaff ? 'yes' : 'NO (bad)'}`)
  console.log(`desk default: ${r.deskDefault}`)
  console.log(`Disconnect clears Google and keeps the crawl: ${r.disconnectKeepsCrawl ? 'yes' : 'NO (bad)'}`)
  console.log(`Another workspace refused: ${r.otherWorkspace || 'NO (bad)'} (want 23514)`)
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
