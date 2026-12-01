#!/usr/bin/env node
/**
 * Dry run for db/plat-576-referral-roles.sql (PLAT-576). Local servers only; never commits.
 *
 *   node scripts/plat-576-roles-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: creates the rcg_staff role if the local server has none, applies the file,
 * lists the new table's columns, checks and rcg_staff's rights, tries a few rows the checks must
 * refuse, and ROLLS BACK. For production, show Rob the file and the static grant preview:
 *   node scripts/rcg-staff-role-preview.mjs db/plat-576-referral-roles.sql
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const ROLES_SQL_PATH = join(here, '..', 'db', 'plat-576-referral-roles.sql')

function isLocal(u) {
  try {
    const url = new URL(u)
    const h = url.hostname
    return h === 'localhost' || h === '127.0.0.1' || h === '' || (url.searchParams.get('host') || '').startsWith('/')
  } catch {
    return false
  }
}

const MUST_FAIL = [
  ['approved with no summary or link', `insert into staff_referral_roles (id, type, platform, title, status) values ('t1', 'data_training', 'micro1', 'T', 'approved')`],
  ['unknown platform', `insert into staff_referral_roles (id, type, platform, title) values ('t2', 'data_training', 'scale', 'T')`],
  ['another workspace', `insert into staff_referral_roles (id, workspace_id, type, platform, title) values ('t3', 'hskrg', 'data_training', 'micro1', 'T')`],
  ['unknown link kind', `insert into staff_referral_roles (id, type, platform, title, link_kind) values ('t4', 'data_training', 'micro1', 'T', 'url')`],
  ['http pay source', `insert into staff_referral_roles (id, type, platform, title, pay_source_url) values ('t5', 'data_training', 'micro1', 'T', 'http://x')`],
]

export async function dryRun(url, sql = readFileSync(ROLES_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the static preview for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  try {
    await client.query('begin')
    const role = await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)
    if (!role.rowCount) await client.query('create role rcg_staff nologin')
    await client.query(sql.replace(/^\s*begin;\s*$/gm, '').replace(/^\s*commit;\s*$/gm, ''))
    const cols = await client.query(
      `select column_name, data_type, is_nullable, column_default from information_schema.columns
        where table_schema = 'public' and table_name = 'staff_referral_roles' order by ordinal_position`,
    )
    const checks = await client.query(
      `select conname from pg_constraint where conrelid = 'public.staff_referral_roles'::regclass order by conname`,
    )
    const rights = await client.query(
      `select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete','truncate']) p
        where has_table_privilege('rcg_staff', 'public.staff_referral_roles', p)`,
    )
    const refused = []
    for (const [label, stmt] of MUST_FAIL) {
      await client.query('savepoint t')
      try {
        await client.query(stmt)
        refused.push({ label, refused: false })
      } catch (e) {
        refused.push({ label, refused: true, code: e.code })
      }
      await client.query('rollback to savepoint t')
    }
    await client.query('savepoint ok')
    await client.query(
      `insert into staff_referral_roles (id, type, platform, external_id, title, summary, link_kind, link_ref, status)
       values ('ok1', 'data_training', 'micro1', 'abc', 'Role', 'Own words.', 'micro1_role', 'abc', 'approved')`,
    )
    let dupRefused = false
    try {
      await client.query(`insert into staff_referral_roles (id, type, platform, external_id, title) values ('ok2', 'data_training', 'micro1', 'abc', 'Dup')`)
    } catch {
      dupRefused = true
    }
    await client.query('rollback to savepoint ok')
    return { columns: cols.rows, checks: checks.rows.map((r) => r.conname), rights: rights.rows[0].rights, refused, dupRefused }
  } finally {
    await client.query('rollback').catch(() => {})
    await client.end()
  }
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-576-roles-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  console.log('Dry run of db/plat-576-referral-roles.sql (rolled back, nothing kept).\n')
  console.log(`staff_referral_roles: ${r.columns.length} columns`)
  for (const c of r.columns) console.log(`  ${c.column_name} ${c.data_type}${c.is_nullable === 'NO' ? ' not null' : ''}${c.column_default ? ` default ${c.column_default}` : ''}`)
  console.log(`\nConstraints: ${r.checks.length}`)
  console.log(`rcg_staff rights: ${r.rights}`)
  console.log('\nRows the checks must refuse:')
  for (const x of r.refused) console.log(`  ${x.refused ? 'refused' : 'ACCEPTED (bad)'}  ${x.label}${x.code ? ` (${x.code})` : ''}`)
  console.log(`  ${r.dupRefused ? 'refused' : 'ACCEPTED (bad)'}  duplicate (platform, external_id)`)
  if (r.refused.some((x) => !x.refused) || !r.dupRefused) process.exit(2)
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
