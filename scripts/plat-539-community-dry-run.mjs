#!/usr/bin/env node
/**
 * Dry run for db/plat-539-community-queue.sql (PLAT-539). Local servers only; never commits.
 *
 *   node scripts/plat-539-community-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: creates the rcg_staff role if the local server has none, applies the file,
 * lists the new tables' columns, checks and rcg_staff's rights, tries a few rows the checks must
 * refuse, and ROLLS BACK. For production, show Rob the file and the static grant preview:
 *   node scripts/rcg-staff-role-preview.mjs db/plat-539-community-queue.sql
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const COMMUNITY_SQL_PATH = join(here, '..', 'db', 'plat-539-community-queue.sql')
const TABLES = ['staff_referral_communities', 'staff_referral_community_drafts']

function isLocal(u) {
  try {
    const url = new URL(u)
    const h = url.hostname
    return h === 'localhost' || h === '127.0.0.1' || h === '' || (url.searchParams.get('host') || '').startsWith('/')
  } catch {
    return false
  }
}

const C = `insert into staff_referral_communities (id, kind, name, url)`
const D = `insert into staff_referral_community_drafts (id, community_id`
const MUST_FAIL = [
  ['Discord community', `${C} values ('c1', 'forum', 'X', 'https://discord.gg/abc')`],
  ['discord as a kind', `${C} values ('c2', 'discord', 'X', 'https://example.com/x')`],
  ['http community link', `${C} values ('c3', 'forum', 'X', 'http://example.com/x')`],
  ['another workspace', `insert into staff_referral_communities (id, workspace_id, kind, name, url) values ('c4', 'hskrg', 'forum', 'X', 'https://example.com/y')`],
  ['weekly cap over 7', `insert into staff_referral_communities (id, kind, name, url, weekly_cap) values ('c5', 'forum', 'X', 'https://example.com/z', 8)`],
  ['typed URL as a link kind', `${D}, link_kind, link_ref) values ('d1', 'ok1', 'url', 'https://x')`],
  ['link ref with no kind', `${D}, link_ref) values ('d2', 'ok1', 'micro1')`],
  ['posted with no live link', `${D}, status) values ('d3', 'ok1', 'posted')`],
  ['http posted link', `${D}, posted_url) values ('d4', 'ok1', 'http://www.reddit.com/r/x/comments/1')`],
  ['unknown community', `${D}) values ('d5', 'nope')`],
]


export async function dryRun(url, sql = readFileSync(COMMUNITY_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the static preview for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  try {
    await client.query('begin')
    const role = await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)
    if (!role.rowCount) await client.query('create role rcg_staff nologin')
    await client.query(sql.replace(/^\s*begin;\s*$/gm, '').replace(/^\s*commit;\s*$/gm, ''))
    const tables = []
    for (const table of TABLES) {
      const cols = await client.query(
        `select column_name, data_type, is_nullable, column_default from information_schema.columns
          where table_schema = 'public' and table_name = $1 order by ordinal_position`,
        [table],
      )
      const checks = await client.query(`select conname from pg_constraint where conrelid = ('public.' || $1)::regclass order by conname`, [table])
      const rights = await client.query(
        `select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete','truncate']) p
          where has_table_privilege('rcg_staff', 'public.' || $1, p)`,
        [table],
      )
      tables.push({ table, columns: cols.rows, checks: checks.rows.map((r) => r.conname), rights: rights.rows[0].rights })
    }
    await client.query(`insert into staff_referral_communities (id, kind, name, url) values ('ok1', 'reddit', 'r/test', 'https://www.reddit.com/r/test/')`)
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
      `insert into staff_referral_community_drafts (id, community_id, body, link_kind, link_ref, status, posted_url, posted_at)
       values ('okd', 'ok1', 'Own words.', 'go', 'micro1', 'posted', 'https://www.reddit.com/r/test/comments/abc/x/', now())`,
    )
    let dupRefused = false
    try {
      await client.query(`insert into staff_referral_communities (id, kind, name, url) values ('ok2', 'reddit', 'Dup', 'https://WWW.reddit.com/r/test/')`)
    } catch {
      dupRefused = true
    }
    await client.query('rollback to savepoint ok')
    return { tables, refused, dupRefused }
  } finally {
    await client.query('rollback').catch(() => {})
    await client.end()
  }
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-539-community-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  console.log('Dry run of db/plat-539-community-queue.sql (rolled back, nothing kept).\n')
  for (const t of r.tables) {
    console.log(`${t.table}: ${t.columns.length} columns`)
    for (const c of t.columns) console.log(`  ${c.column_name} ${c.data_type}${c.is_nullable === 'NO' ? ' not null' : ''}${c.column_default ? ` default ${c.column_default}` : ''}`)
    console.log(`  constraints: ${t.checks.length}; rcg_staff rights: ${t.rights}\n`)
  }
  console.log('Rows the checks must refuse:')
  for (const x of r.refused) console.log(`  ${x.refused ? 'refused' : 'ACCEPTED (bad)'}  ${x.label}${x.code ? ` (${x.code})` : ''}`)
  console.log(`  ${r.dupRefused ? 'refused' : 'ACCEPTED (bad)'}  duplicate community link`)
  if (r.refused.some((x) => !x.refused) || !r.dupRefused) process.exit(2)
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
