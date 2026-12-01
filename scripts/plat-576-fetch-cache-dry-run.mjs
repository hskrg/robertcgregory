#!/usr/bin/env node
/**
 * Dry run for db/plat-576-roles-fetch-cache.sql (PLAT-576 sync cache). Local servers only; never commits.
 *
 *   node scripts/plat-576-fetch-cache-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: creates rcg_staff if missing, applies db/plat-576-referral-roles.sql (as prod
 * already has it) with one existing row, applies the cache file TWICE (it must be re-runnable),
 * lists the new columns, checks the existing row kept its values with empty cache defaults, tries
 * values the checks must refuse, and ROLLS BACK.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const BASE = join(here, '..', 'db', 'plat-576-referral-roles.sql')
const CACHE = join(here, '..', 'db', 'plat-576-roles-fetch-cache.sql')
const noTx = (sql) => sql.replace(/^\s*begin;\s*$/gm, '').replace(/^\s*commit;\s*$/gm, '')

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
  ['hash that is not sha256 hex', `update staff_referral_roles set source_hash = 'nothex' where id = 'pre1'`],
  ['lastmod over 64 chars', `update staff_referral_roles set source_lastmod = repeat('x', 65) where id = 'pre1'`],
  ['null etag', `update staff_referral_roles set source_etag = null where id = 'pre1'`],
]

export async function dryRun(url) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  try {
    await client.query('begin')
    const role = await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)
    if (!role.rowCount) await client.query('create role rcg_staff nologin')
    await client.query(noTx(readFileSync(BASE, 'utf8')))
    await client.query(
      `insert into staff_referral_roles (id, type, platform, external_id, title, summary, link_kind, link_ref, status, source_description)
       values ('pre1', 'data_training', 'micro1', 'abc', 'Role', 'Own words.', 'micro1_role', 'abc', 'approved', 'Listing text')`,
    )
    const cacheSql = noTx(readFileSync(CACHE, 'utf8'))
    await client.query(cacheSql)
    await client.query(cacheSql)
    const cols = await client.query(
      `select column_name, data_type, is_nullable, column_default from information_schema.columns
        where table_schema = 'public' and table_name = 'staff_referral_roles' and column_name like 'source\\_%' order by ordinal_position`,
    )
    const row = (await client.query(`select status, source_description, source_lastmod, source_etag, source_last_modified, source_hash, source_fetched_at from staff_referral_roles where id = 'pre1'`)).rows[0]
    const rights = await client.query(
      `select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete']) p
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
    await client.query(`update staff_referral_roles set source_hash = repeat('a', 64), source_etag = '"v1"', source_fetched_at = now() where id = 'pre1'`)
    return { columns: cols.rows, row, rights: rights.rows[0].rights, refused }
  } finally {
    await client.query('rollback').catch(() => {})
    await client.end()
  }
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-576-fetch-cache-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  console.log('Dry run of db/plat-576-roles-fetch-cache.sql (applied twice, rolled back, nothing kept).\n')
  for (const c of r.columns) console.log(`  ${c.column_name} ${c.data_type}${c.is_nullable === 'NO' ? ' not null' : ''}${c.column_default ? ` default ${c.column_default}` : ''}`)
  console.log(`\nExisting row after: ${JSON.stringify(r.row)}`)
  console.log(`rcg_staff rights (unchanged): ${r.rights}`)
  console.log('\nValues the checks must refuse:')
  for (const x of r.refused) console.log(`  ${x.refused ? 'refused' : 'ACCEPTED (bad)'}  ${x.label}${x.code ? ` (${x.code})` : ''}`)
  if (r.refused.some((x) => !x.refused)) process.exit(2)
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
