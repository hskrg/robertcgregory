#!/usr/bin/env node
/**
 * Dry run for db/plat-658-community-alerts.sql (PLAT-658). Local servers only; never commits.
 *
 *   node scripts/plat-658-community-alerts-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: creates the rcg_staff role if the local server has none, applies the PLAT-539
 * file first if its tables are missing (the matches table points at its drafts), applies this file,
 * lists the new tables' columns, checks and rcg_staff's rights, tries rows the checks must refuse,
 * and ROLLS BACK. For production, show Rob the file and the static grant preview:
 *   node scripts/rcg-staff-role-preview.mjs db/plat-658-community-alerts.sql
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const ALERTS_SQL_PATH = join(here, '..', 'db', 'plat-658-community-alerts.sql')
const QUEUE_SQL_PATH = join(here, '..', 'db', 'plat-539-community-queue.sql')
const TABLES = ['staff_referral_community_alerts', 'staff_referral_community_alert_matches']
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

const A = `insert into staff_referral_community_alerts (id, keywords, subreddits)`
const M = `insert into staff_referral_community_alert_matches (item_id, subreddit, url, published_at`
const MUST_FAIL = [
  ['alert id without rca_ prefix', `${A} values ('reddit', '{}', '{}')`],
  ['another source', `insert into staff_referral_community_alerts (id, source) values ('rca_x', 'reddit_json')`],
  ['another workspace', `insert into staff_referral_community_alerts (id, workspace_id) values ('rca_y', 'hskrg')`],
  ['21 keywords', `${A} values ('rca_z', array_fill('k'::text, array[21]), '{}')`],
  ['11 subreddits', `${A} values ('rca_w', '{}', array_fill('sub'::text, array[11]))`],
  ['comment id (not a post)', `${M}) values ('t1_abc', 'beermoney', 'https://www.reddit.com/r/beermoney/comments/abc/', now())`],
  ['link off www.reddit.com', `${M}) values ('t3_abd', 'beermoney', 'https://evil.example/r/beermoney/', now())`],
  ['http link', `${M}) values ('t3_abe', 'beermoney', 'http://www.reddit.com/r/beermoney/comments/abe/', now())`],
  ['bad subreddit name', `${M}) values ('t3_abf', 'r/bad name', 'https://www.reddit.com/r/x/comments/abf/', now())`],
  ['drafted with no draft', `${M}, status) values ('t3_abg', 'beermoney', 'https://www.reddit.com/r/beermoney/comments/abg/', now(), 'drafted')`],
  ['unknown draft', `${M}, status, draft_id) values ('t3_abh', 'beermoney', 'https://www.reddit.com/r/beermoney/comments/abh/', now(), 'drafted', 'nope')`],
  ['unknown status', `${M}, status) values ('t3_abi', 'beermoney', 'https://www.reddit.com/r/beermoney/comments/abi/', now(), 'posted')`],
]

export async function dryRun(url, sql = readFileSync(ALERTS_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the static preview for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  try {
    await client.query('begin')
    const role = await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)
    if (!role.rowCount) await client.query('create role rcg_staff nologin')
    const queue = await client.query(`select to_regclass('public.staff_referral_community_drafts') as t`)
    if (!queue.rows[0].t) await client.query(noTx(readFileSync(QUEUE_SQL_PATH, 'utf8')))
    await client.query(noTx(sql))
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
    // Good rows go in; the same post id twice is refused (cache by item id).
    await client.query('savepoint ok')
    await client.query(`${A} values ('rca_reddit', array['Mercor','side hustle'], array['beermoney'])`)
    await client.query(`insert into staff_referral_communities (id, kind, name, url) values ('dry_c', 'reddit', 'r/beermoney', 'https://www.reddit.com/r/beermoney/')`)
    await client.query(`insert into staff_referral_community_drafts (id, community_id, post_type) values ('dry_d', 'dry_c', 'comment')`)
    await client.query(`${M}, keywords) values ('t3_ok1', 'beermoney', 'https://www.reddit.com/r/beermoney/comments/ok1/x/', now(), array['Mercor'])`)
    await client.query(`update staff_referral_community_alert_matches set status = 'drafted', draft_id = 'dry_d' where item_id = 't3_ok1'`)
    const conflict = await client.query(
      `${M}) values ('t3_ok1', 'beermoney', 'https://www.reddit.com/r/beermoney/comments/ok1/x/', now()) on conflict (workspace_id, item_id) do nothing returning item_id`,
    )
    let dupRefused = false
    await client.query('savepoint dup')
    try {
      await client.query(`${M}) values ('t3_ok1', 'beermoney', 'https://www.reddit.com/r/beermoney/comments/ok1/x/', now())`)
    } catch {
      dupRefused = true
    }
    await client.query('rollback to savepoint dup')
    await client.query('rollback to savepoint ok')
    return { tables, refused, dupRefused, conflictSkipped: conflict.rowCount === 0 }
  } finally {
    await client.query('rollback').catch(() => {})
    await client.end()
  }
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-658-community-alerts-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  console.log('Dry run of db/plat-658-community-alerts.sql (rolled back, nothing kept).\n')
  for (const t of r.tables) {
    console.log(`${t.table}: ${t.columns.length} columns`)
    for (const c of t.columns) console.log(`  ${c.column_name} ${c.data_type}${c.is_nullable === 'NO' ? ' not null' : ''}${c.column_default ? ` default ${c.column_default}` : ''}`)
    console.log(`  constraints: ${t.checks.length}; rcg_staff rights: ${t.rights}\n`)
  }
  console.log('Rows the checks must refuse:')
  for (const x of r.refused) console.log(`  ${x.refused ? 'refused' : 'ACCEPTED (bad)'}  ${x.label}${x.code ? ` (${x.code})` : ''}`)
  console.log(`  ${r.dupRefused ? 'refused' : 'ACCEPTED (bad)'}  same post id twice`)
  console.log(`  ${r.conflictSkipped ? 'skipped' : 'INSERTED (bad)'}  same post id with on conflict do nothing`)
  if (r.refused.some((x) => !x.refused) || !r.dupRefused || !r.conflictSkipped) process.exit(2)
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain) main().catch((e) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
