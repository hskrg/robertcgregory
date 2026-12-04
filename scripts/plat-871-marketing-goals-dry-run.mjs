#!/usr/bin/env node
/**
 * Dry run for db/plat-871-rcg-marketing-goals.sql (PLAT-871 line 9). Local servers only; never commits.
 *
 *   node scripts/plat-871-marketing-goals-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: sets up what production already has if the local server lacks it (role
 * rcg_staff, schema rcg and its usage grant), applies the file twice, then checks AS rcg_staff:
 * the columns; select, insert and update work and delete, truncate and alter are refused; goals
 * save, change and go back to an empty list; another org, another workspace and a non-list are refused.
 * Then ROLLS BACK. For production, show Rob the file and its SQL.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const GOALS_SQL_PATH = join(here, '..', 'db', 'plat-871-rcg-marketing-goals.sql')
export const GOALS_COLUMNS = ['org_id', 'workspace_id', 'goals', 'updated_by', 'updated_at']

function isLocal(u) {
  try {
    const url = new URL(u)
    const h = url.hostname
    return h === 'localhost' || h === '127.0.0.1' || h === '' || (url.searchParams.get('host') || '').startsWith('/')
  } catch {
    return false
  }
}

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

export async function dryRun(url, sql = readFileSync(GOALS_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the SQL for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  const statements = sql.replace(/^\s*--.*$/gm, '')
  const count = async () => (await client.query(`select count(*)::int as n from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'rcg' and c.relkind in ('r', 'v')`)).rows[0].n
  try {
    await client.query('begin')
    if (!(await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)).rowCount) await client.query('create role rcg_staff nologin')
    await client.query('create schema if not exists rcg')
    await client.query('grant usage on schema rcg to rcg_staff')
    const existedBefore = Boolean((await client.query(`select to_regclass('rcg.marketing_goals') as t`)).rows[0].t)
    const before = await count()
    await client.query(statements)
    await client.query(statements)
    const after = await count()
    const columns = (await client.query(`select column_name from information_schema.columns where table_schema = 'rcg' and table_name = 'marketing_goals' order by ordinal_position`)).rows.map((r) => r.column_name)
    const rights = (await client.query(`select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete','truncate','references','trigger']) p where has_table_privilege('rcg_staff', 'rcg.marketing_goals', p)`)).rows[0].rights
    await client.query('set local role rcg_staff')
    const save = `insert into rcg.marketing_goals (org_id, goals, updated_by) values ('rcg', $1::jsonb, 'rob@example.com') on conflict (org_id) do update set goals = excluded.goals, updated_by = excluded.updated_by, updated_at = now()`
    await client.query(save, [JSON.stringify([{ kpiId: 'seo.organic_clicks', period: 'weekly', target: 200 }])])
    await client.query(save, [JSON.stringify([{ kpiId: 'seo.organic_clicks', period: 'weekly', target: 250 }])])
    const saved = (await client.query(`select goals from rcg.marketing_goals where org_id = 'rcg'`)).rows[0].goals
    await client.query(save, ['[]'])
    const cleared = (await client.query(`select goals, (select count(*)::int from rcg.marketing_goals) as n from rcg.marketing_goals where org_id = 'rcg'`)).rows[0]
    const otherOrg = await refused(client, `insert into rcg.marketing_goals (org_id) values ('businessrocket')`)
    const otherWorkspace = await refused(client, `update rcg.marketing_goals set workspace_id = 'hskrg'`)
    const notAList = await refused(client, `update rcg.marketing_goals set goals = '{}'::jsonb`)
    const deleteRefused = await refused(client, `delete from rcg.marketing_goals`)
    const truncateRefused = await refused(client, `truncate rcg.marketing_goals`)
    const ddlRefused = await refused(client, `alter table rcg.marketing_goals add column x int`)
    await client.query('reset role')
    return {
      existedBefore,
      newRelations: after - before,
      columns,
      columnsOk: JSON.stringify(columns) === JSON.stringify(GOALS_COLUMNS),
      rights,
      savedAsStaff: saved?.[0]?.target === 250,
      clearedKeepsRow: Array.isArray(cleared.goals) && cleared.goals.length === 0 && cleared.n === 1,
      otherOrg,
      otherWorkspace,
      notAList,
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
  return r.columnsOk && r.rights === 'select, insert, update' && r.savedAsStaff && r.clearedKeepsRow && r.otherOrg === '23514' && r.otherWorkspace === '23514' && r.notAList === '23514' && r.deleteRefused === '42501' && r.truncateRefused === '42501' && r.ddlRefused === '42501' && r.newRelations === (r.existedBefore ? 0 : 1)
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-871-marketing-goals-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  const bad = (ok) => (ok ? '' : ' (bad)')
  const want = (got, code) => `${got || 'NO (bad)'} (want ${code})`
  console.log('Dry run of db/plat-871-rcg-marketing-goals.sql (applied twice, rolled back, nothing kept).\n')
  console.log(`rcg.marketing_goals existed before: ${r.existedBefore ? 'yes' : 'no'}`)
  console.log(`New tables or views in rcg: ${r.newRelations}${bad(r.newRelations === (r.existedBefore ? 0 : 1))}`)
  console.log(`Columns: ${r.columns.join(', ')}${bad(r.columnsOk)}`)
  console.log(`rcg_staff rights: ${r.rights}${bad(r.rights === 'select, insert, update')}`)
  console.log(`Goals saved and changed as rcg_staff: ${r.savedAsStaff ? 'yes' : 'NO (bad)'}`)
  console.log(`Back to defaults is an empty list and keeps the row: ${r.clearedKeepsRow ? 'yes' : 'NO (bad)'}`)
  console.log(`Another org refused: ${want(r.otherOrg, '23514')}`)
  console.log(`Another workspace refused: ${want(r.otherWorkspace, '23514')}`)
  console.log(`Goals that are not a list refused: ${want(r.notAList, '23514')}`)
  console.log(`DELETE refused: ${want(r.deleteRefused, '42501')}`)
  console.log(`TRUNCATE refused: ${want(r.truncateRefused, '42501')}`)
  console.log(`ALTER TABLE refused: ${want(r.ddlRefused, '42501')}`)
  console.log(passed(r) ? '\nPASS' : '\nFAIL')
  if (!passed(r)) process.exit(2)
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]
if (isMain)
  main().catch((e) => {
    console.error(e instanceof Error ? e.message : e)
    process.exit(1)
  })
