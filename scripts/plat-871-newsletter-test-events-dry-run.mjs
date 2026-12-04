#!/usr/bin/env node
/**
 * Dry run for db/plat-871-rcg-newsletter-test-events.sql (PLAT-871). Local servers only; never commits.
 *
 *   node scripts/plat-871-newsletter-test-events-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: sets up what production already has if the local server lacks it (role
 * rcg_staff, schema rcg, the five newsletter tables from db/plat-871-rcg-newsletter.sql), puts one
 * sequence, one subscriber and one sent event in, applies the file twice, then checks AS rcg_staff:
 * a test_sent row with no subscriber is accepted; any other event with no subscriber is refused;
 * the row that was there is unchanged; update, delete, truncate and alter are still refused.
 * Then ROLLS BACK. For production, show Rob the file and its SQL.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const TEST_EVENTS_SQL_PATH = join(here, '..', 'db', 'plat-871-rcg-newsletter-test-events.sql')
const BASE_SQL_PATH = join(here, '..', 'db', 'plat-871-rcg-newsletter.sql')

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

export async function dryRun(url, sql = readFileSync(TEST_EVENTS_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the SQL for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  const relations = async () => (await client.query(`select count(*)::int as n from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'rcg' and c.relkind in ('r', 'v')`)).rows[0].n
  const nullable = async () => (await client.query(`select is_nullable from information_schema.columns where table_schema = 'rcg' and table_name = 'newsletter_email_events' and column_name = 'subscriber_id'`)).rows[0]?.is_nullable
  const rights = async () => (await client.query(`select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete','truncate','references','trigger']) p where has_table_privilege('rcg_staff', 'rcg.newsletter_email_events', p)`)).rows[0].rights
  try {
    await client.query('begin')
    if (!(await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)).rowCount) await client.query('create role rcg_staff nologin')
    await client.query('create schema if not exists rcg')
    await client.query('grant usage on schema rcg to rcg_staff')
    if (!(await client.query(`select to_regclass('rcg.newsletter_email_events') as t`)).rows[0].t) await client.query(readFileSync(BASE_SQL_PATH, 'utf8').replace(/^\s*--.*$/gm, ''))
    await client.query(`insert into rcg.newsletter_campaigns (id, name) values ('dry_run_seq', 'Dry run') on conflict do nothing`)
    const sub = (await client.query(`insert into rcg.newsletter_optins (email, source, lead_magnet, consent_at) values ('dry-run@example.com', 'dry_run', 'dry_run_seq', now()) returning id`)).rows[0].id
    const kept = (await client.query(`insert into rcg.newsletter_email_events (subscriber_id, campaign_id, step_index, drip_email_id, event_type) values ($1, 'dry_run_seq', 0, 'dry_run_seq:0', 'sent') returning id, subscriber_id, event_type`, [sub])).rows[0]
    const before = { relations: await relations(), nullable: await nullable(), rights: await rights(), rows: (await client.query(`select count(*)::int as n from rcg.newsletter_email_events`)).rows[0].n }
    const statements = sql.replace(/^\s*--.*$/gm, '')
    await client.query(statements)
    await client.query(statements)
    const after = { relations: await relations(), nullable: await nullable(), rights: await rights(), rows: (await client.query(`select count(*)::int as n from rcg.newsletter_email_events`)).rows[0].n }
    const checks = (await client.query(`select count(*)::int as n from pg_constraint where conname = 'newsletter_email_events_subscriber_or_test'`)).rows[0].n
    await client.query('set local role rcg_staff')
    const insert = `insert into rcg.newsletter_email_events (subscriber_id, campaign_id, step_index, drip_email_id, event_type) values ($1, 'dry_run_seq', 0, 'dry_run_seq:0', $2)`
    const testNoSubscriber = await refused(client, insert, [null, 'test_sent'])
    const sentNoSubscriber = await refused(client, insert, [null, 'sent'])
    const openedNoSubscriber = await refused(client, insert, [null, 'opened'])
    const sentWithSubscriber = await refused(client, insert, [sub, 'opened'])
    const keptAfter = (await client.query(`select id, subscriber_id, event_type from rcg.newsletter_email_events where id = $1`, [kept.id])).rows[0]
    const updateRefused = await refused(client, `update rcg.newsletter_email_events set event_type = 'sent'`)
    const deleteRefused = await refused(client, `delete from rcg.newsletter_email_events`)
    const truncateRefused = await refused(client, `truncate rcg.newsletter_email_events`)
    const ddlRefused = await refused(client, `alter table rcg.newsletter_email_events add column x int`)
    await client.query('reset role')
    return {
      before,
      after,
      checks,
      testNoSubscriber,
      sentNoSubscriber,
      openedNoSubscriber,
      sentWithSubscriber,
      keptUnchanged: JSON.stringify(kept) === JSON.stringify(keptAfter),
      updateRefused,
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
  return (
    r.before.nullable === 'NO' && r.after.nullable === 'YES' && r.after.relations === r.before.relations && r.after.rows === r.before.rows && r.after.rights === r.before.rights &&
    r.checks === 1 && r.testNoSubscriber === null && r.sentNoSubscriber === '23514' && r.openedNoSubscriber === '23514' && r.sentWithSubscriber === null && r.keptUnchanged &&
    r.updateRefused === '42501' && r.deleteRefused === '42501' && r.truncateRefused === '42501' && r.ddlRefused === '42501'
  )
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const url = process.argv[2]
  if (!url) {
    console.error('Usage: node scripts/plat-871-newsletter-test-events-dry-run.mjs postgres://localhost/...')
    process.exit(2)
  }
  const r = await dryRun(url)
  console.log(`subscriber_id may be empty before: ${r.before.nullable === 'YES' ? 'yes' : 'no'}; after: ${r.after.nullable === 'YES' ? 'yes' : 'no'}`)
  console.log(`New tables or views in rcg: ${r.after.relations - r.before.relations}`)
  console.log(`Event rows before and after: ${r.before.rows} and ${r.after.rows}`)
  console.log(`rcg_staff rights on events before: ${r.before.rights}; after: ${r.after.rights}`)
  console.log(`The new check exists once after two runs: ${r.checks === 1 ? 'yes' : 'no'}`)
  console.log(`test_sent with no subscriber accepted: ${r.testNoSubscriber === null ? 'yes' : `no (${r.testNoSubscriber})`}`)
  console.log(`sent with no subscriber refused: ${r.sentNoSubscriber} (want 23514)`)
  console.log(`opened with no subscriber refused: ${r.openedNoSubscriber} (want 23514)`)
  console.log(`An event with a subscriber still accepted: ${r.sentWithSubscriber === null ? 'yes' : `no (${r.sentWithSubscriber})`}`)
  console.log(`The row that was there is unchanged: ${r.keptUnchanged ? 'yes' : 'no'}`)
  console.log(`UPDATE refused: ${r.updateRefused} (want 42501)`)
  console.log(`DELETE refused: ${r.deleteRefused} (want 42501)`)
  console.log(`TRUNCATE refused: ${r.truncateRefused} (want 42501)`)
  console.log(`ALTER TABLE refused: ${r.ddlRefused} (want 42501)`)
  console.log(`\n${passed(r) ? 'PASS' : 'FAIL'}`)
  process.exit(passed(r) ? 0 : 1)
}
