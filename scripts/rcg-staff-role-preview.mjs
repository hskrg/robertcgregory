#!/usr/bin/env node
/**
 * Preview for db/rcg_staff_role.sql (PLAT-577 R2). Never changes a database it is pointed at.
 *
 *   node scripts/rcg-staff-role-preview.mjs
 *     Static preview: every grant in the file, as a table (object, rights, rows).
 *
 *   node scripts/rcg-staff-role-preview.mjs --dry-run postgres://...local...
 *
 *   Either form takes a later grant file as the last argument (PLAT-554:
 *   db/rcg_brand_kit_versions_view.sql); it is listed or dry-run after the role file.
 *     Runs the whole file inside one transaction, lists what rcg_staff could then do on every
 *     table and view in schemas public and rcg, and ROLLS BACK. Local servers only.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const ROLE_SQL_PATH = join(here, '..', 'db', 'rcg_staff_role.sql')

/** Grants in the file: [{ object, rights, rows }]. */
export function parseGrants(sql) {
  const views = new Map()
  for (const m of sql.matchAll(/create or replace view (rcg\.\w+)[^]*?from public\.(\w+) where (\w+) = '([^']+)'/g)) {
    views.set(m[1], `${m[3]} = '${m[4]}' (view over ${m[2]})`)
  }
  const out = []
  for (const m of sql.matchAll(/^grant ([a-z, ]+) on (?!schema)([\w.]+) to rcg_staff;/gm)) {
    out.push({ object: m[2], rights: m[1].split(',').map((s) => s.trim()).join(', '), rows: views.get(m[2]) ?? 'all rows (RCG-only table)' })
  }
  for (const m of sql.matchAll(/^grant usage on schema (\w+) to rcg_staff;/gm)) out.push({ object: `schema ${m[1]}`, rights: 'usage', rows: '-' })
  return out
}

function table(rows) {
  const cols = ['object', 'rights', 'rows']
  const w = cols.map((c) => Math.max(c.length, ...rows.map((r) => String(r[c]).length)))
  const line = (r) => cols.map((c, i) => String(r[c]).padEnd(w[i])).join(' | ')
  return [line(Object.fromEntries(cols.map((c) => [c, c]))), w.map((n) => '-'.repeat(n)).join('-|-'), ...rows.map(line)].join('\n')
}

function isLocal(u) {
  try {
    const h = new URL(u).hostname
    return h === 'localhost' || h === '127.0.0.1' || h === ''
  } catch {
    return false
  }
}

/** Apply the file inside a transaction as the connected owner, list rcg_staff's rights, roll back. */
export async function dryRun(url, sql = readFileSync(ROLE_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the static preview for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  try {
    await client.query('begin')
    const body = sql
      // Every begin/commit (the role file plus any later grant file): one transaction, rolled back.
      .replace(/^\s*begin;\s*$/gm, '')
      .replace(/^\s*commit;\s*$/gm, '')
      .replace(":'rcg_staff_password'", "'dry-run-only'")
    await client.query(body)
    const r = await client.query(`
      select n.nspname || '.' || c.relname as object, c.relkind,
             array_to_string(array_remove(array[
               case when has_table_privilege('rcg_staff', c.oid, 'select') then 'select' end,
               case when has_table_privilege('rcg_staff', c.oid, 'insert') then 'insert' end,
               case when has_table_privilege('rcg_staff', c.oid, 'update') then 'update' end,
               case when has_table_privilege('rcg_staff', c.oid, 'delete') then 'delete' end,
               case when has_table_privilege('rcg_staff', c.oid, 'truncate') then 'truncate' end], null), ', ') as rights
        from pg_class c join pg_namespace n on n.oid = c.relnamespace
       where n.nspname in ('public', 'rcg') and c.relkind in ('r', 'v')
       order by 3 desc, 1`)
    const schemas = await client.query(`
      select nspname as schema, has_schema_privilege('rcg_staff', nspname, 'usage') as usage,
             has_schema_privilege('rcg_staff', nspname, 'create') as create
        from pg_namespace where nspname in ('public', 'rcg') order by 1`)
    return { objects: r.rows, schemas: schemas.rows }
  } finally {
    await client.query('rollback').catch(() => {})
    await client.end()
  }
}

async function main() {
  const sql = readFileSync(ROLE_SQL_PATH, 'utf8')
  const i = process.argv.indexOf('--dry-run')
  if (i < 0) {
    // Optional: a later grant file to list after the role file (e.g. db/rcg_brand_kit_versions_view.sql).
    const extraPath = process.argv[2]
    const extra = extraPath ? readFileSync(extraPath, 'utf8') : ''
    console.log(`rcg_staff grants in db/rcg_staff_role.sql${extraPath ? ` and ${extraPath}` : ''} (nothing runs):\n`)
    console.log(table(parseGrants(extra ? `${sql}\n${extra}` : sql)))
    console.log('\nEverything not listed: no rights. No DDL, no DELETE, no TRUNCATE, no secrets.')
    return
  }
  // Optional: a later grant file (PLAT-554 db/rcg_brand_kit_versions_view.sql), dry-run after the role file.
  const extra = process.argv[i + 2] ? readFileSync(process.argv[i + 2], 'utf8') : ''
  const res = await dryRun(process.argv[i + 1], extra ? `${sql}\n${extra}` : sql)
  const granted = res.objects.filter((o) => o.rights)
  console.log('Dry run (rolled back). rcg_staff rights after the script:\n')
  console.log(table(granted.map((o) => ({ object: o.object, rights: o.rights, rows: o.relkind === 'v' ? 'view' : 'table' }))))
  console.log(`\nTables and views with no rights: ${res.objects.length - granted.length}`)
  for (const s of res.schemas) console.log(`schema ${s.schema}: usage=${s.usage} create=${s.create}`)
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
