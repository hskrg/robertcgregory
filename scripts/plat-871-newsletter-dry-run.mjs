#!/usr/bin/env node
/**
 * Dry run for db/plat-871-rcg-newsletter.sql (PLAT-871 line 8). Local servers only; never commits.
 *
 *   node scripts/plat-871-newsletter-dry-run.mjs postgres://localhost/...
 *
 * In one transaction: sets up what production already has if the local server lacks it (role
 * rcg_staff, schema rcg and its usage grant), applies the file twice (it must be safe to re-run),
 * then checks, AS rcg_staff:
 *   - exactly five new tables, each with exactly the columns the desk reads and writes;
 *   - rights: select, insert, update (events: select, insert only), never delete or truncate;
 *   - a sequence with steps saves; a subscriber is added without any sequence grant (identity id);
 *   - a second 'sent' event with the same dedupe key writes nothing (no double send);
 *   - "delete" is an UPDATE stamp and keeps the row; the same address cannot be added twice;
 *   - another workspace, an unknown status, an unknown event type and a missing sequence are refused;
 *   - an event cannot be changed; DELETE, TRUNCATE and ALTER TABLE are refused.
 * Then ROLLS BACK. For production, show Rob the file and its SQL.
 */
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
export const NEWSLETTER_SQL_PATH = join(here, '..', 'db', 'plat-871-rcg-newsletter.sql')
export const NEWSLETTER_TABLES = {
  newsletter_campaigns: { columns: ['id', 'workspace_id', 'name', 'status', 'download_path', 'started_at', 'started_by', 'created_at', 'updated_at', 'deleted_at'], rights: 'select, insert, update' },
  newsletter_drip_steps: { columns: ['campaign_id', 'step_index', 'wait_days', 'subject', 'body', 'body_html', 'is_active', 'updated_at', 'removed_at'], rights: 'select, insert, update' },
  newsletter_optins: {
    columns: ['id', 'workspace_id', 'email', 'first_name', 'source', 'opt_in_source', 'source_url', 'lead_magnet', 'tags', 'status', 'consent_at', 'consent_type', 'consent_text', 'double_opt_in', 'drip_step', 'next_drip_at', 'last_step_sent_at', 'drip_status', 'drip_failures', 'claimed_at', 'claim_id', 'unsubscribed_at', 'created_at', 'updated_at', 'deleted_at'],
    rights: 'select, insert, update',
  },
  newsletter_email_events: { columns: ['id', 'subscriber_id', 'campaign_id', 'step_index', 'drip_email_id', 'event_type', 'provider_message_id', 'metadata', 'dedupe_key', 'created_at'], rights: 'select, insert' },
  newsletter_cron_runs: { columns: ['job', 'workspace_id', 'ok', 'note', 'at'], rights: 'select, insert, update' },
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

export async function dryRun(url, sql = readFileSync(NEWSLETTER_SQL_PATH, 'utf8')) {
  if (!isLocal(url)) throw new Error('Dry run is for local servers only. Show Rob the SQL for production.')
  const { default: pg } = await import('pg')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  const statements = sql.replace(/^\s*--.*$/gm, '')
  const names = Object.keys(NEWSLETTER_TABLES)
  const countRelations = async () => (await client.query(`select count(*)::int as n from pg_class c join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'rcg' and c.relkind in ('r', 'v')`)).rows[0].n
  try {
    await client.query('begin')
    const role = await client.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)
    if (!role.rowCount) await client.query('create role rcg_staff nologin')
    await client.query('create schema if not exists rcg')
    await client.query('grant usage on schema rcg to rcg_staff')
    const existedBefore = (await client.query(`select count(*)::int as n from unnest($1::text[]) t where to_regclass('rcg.' || t) is not null`, [names])).rows[0].n
    const relationsBefore = await countRelations()
    await client.query(statements)
    await client.query(statements)
    const relationsAfter = await countRelations()
    const tables = {}
    for (const name of names) {
      const columns = (await client.query(`select column_name from information_schema.columns where table_schema = 'rcg' and table_name = $1 order by ordinal_position`, [name])).rows.map((r) => r.column_name)
      const rights = (await client.query(`select string_agg(p, ', ') as rights from unnest(array['select','insert','update','delete','truncate','references','trigger']) p where has_table_privilege('rcg_staff', 'rcg.' || $1, p)`, [name])).rows[0].rights
      tables[name] = { columns, rights, ok: JSON.stringify(columns) === JSON.stringify(NEWSLETTER_TABLES[name].columns) && rights === NEWSLETTER_TABLES[name].rights }
    }

    await client.query('set local role rcg_staff')
    await client.query(`insert into rcg.newsletter_campaigns (id, name) values ('welcome', 'Welcome')`)
    await client.query(`insert into rcg.newsletter_drip_steps (campaign_id, step_index, wait_days, subject, body) values ('welcome', 0, 0, 'Hello', 'Hi'), ('welcome', 1, 3, 'Next', 'More')`)
    await client.query(`update rcg.newsletter_drip_steps set removed_at = now() where campaign_id = 'welcome' and step_index = 1`)
    await client.query(`update rcg.newsletter_campaigns set status = 'active', started_at = now(), started_by = 'rob@example.com' where id = 'welcome'`)
    const sub = (await client.query(`insert into rcg.newsletter_optins (email, source, lead_magnet, consent_at) values ('Ann@Example.com', 'csv_import', 'welcome', now()) returning id`)).rows[0].id
    const sameAddress = await refused(client, `insert into rcg.newsletter_optins (email, source, lead_magnet) values ('ann@example.com', 'csv_import', 'welcome')`)
    const first = (await client.query(`insert into rcg.newsletter_email_events (subscriber_id, campaign_id, step_index, drip_email_id, event_type, dedupe_key) values ($1, 'welcome', 0, 'welcome:0', 'sent', 'sent:1:welcome:0') on conflict (dedupe_key) where dedupe_key is not null do nothing returning id`, [sub])).rowCount
    const second = (await client.query(`insert into rcg.newsletter_email_events (subscriber_id, campaign_id, step_index, drip_email_id, event_type, dedupe_key) values ($1, 'welcome', 0, 'welcome:0', 'sent', 'sent:1:welcome:0') on conflict (dedupe_key) where dedupe_key is not null do nothing returning id`, [sub])).rowCount
    await client.query(`update rcg.newsletter_optins set status = 'unsubscribed', unsubscribed_at = now(), next_drip_at = null where id = $1`, [sub])
    await client.query(`update rcg.newsletter_optins set deleted_at = now() where id = $1`, [sub])
    const kept = (await client.query(`select status, deleted_at is not null as removed from rcg.newsletter_optins where id = $1`, [sub])).rows[0]
    await client.query(`insert into rcg.newsletter_cron_runs (job, ok, note) values ('nurture-drip', true, 'sent 0') on conflict (job) do update set ok = excluded.ok, note = excluded.note, at = now()`)
    await client.query(`insert into rcg.newsletter_cron_runs (job, ok, note) values ('nurture-drip', true, 'sent 1') on conflict (job) do update set ok = excluded.ok, note = excluded.note, at = now()`)
    const runNote = (await client.query(`select note from rcg.newsletter_cron_runs where job = 'nurture-drip'`)).rows[0].note
    const steps = (await client.query(`select count(*) filter (where removed_at is null)::int as live, count(*)::int as total from rcg.newsletter_drip_steps where campaign_id = 'welcome'`)).rows[0]

    const otherWorkspace = await refused(client, `insert into rcg.newsletter_campaigns (id, workspace_id, name) values ('other', 'hskrg', 'Other')`)
    const badStatus = await refused(client, `update rcg.newsletter_optins set status = 'gone' where id = $1`, [sub])
    const badEvent = await refused(client, `insert into rcg.newsletter_email_events (subscriber_id, campaign_id, drip_email_id, event_type) values ($1, 'welcome', 'welcome:0', 'exploded')`, [sub])
    const noSequence = await refused(client, `insert into rcg.newsletter_optins (email, source, lead_magnet) values ('bob@example.com', 'csv_import', 'missing')`)
    const eventUpdate = await refused(client, `update rcg.newsletter_email_events set event_type = 'opened'`)
    const deletes = []
    const truncates = []
    for (const name of names) {
      deletes.push(await refused(client, `delete from rcg.${name}`))
      truncates.push(await refused(client, `truncate rcg.${name} cascade`))
    }
    const ddlRefused = await refused(client, `alter table rcg.newsletter_optins add column x int`)
    await client.query('reset role')
    return {
      existedBefore,
      newRelations: relationsAfter - relationsBefore,
      tables,
      savedAsStaff: steps.live === 1 && steps.total === 2 && Number(sub) > 0,
      sameAddress,
      dedupe: first === 1 && second === 0,
      softDeleteKeepsStatus: kept.status === 'unsubscribed' && kept.removed === true,
      cronStamp: runNote === 'sent 1',
      otherWorkspace,
      badStatus,
      badEvent,
      noSequence,
      eventUpdate,
      deletes,
      truncates,
      ddlRefused,
    }
  } finally {
    await client.query('rollback').catch(() => {})
    await client.end()
  }
}

const all = (list, code) => list.length === 5 && list.every((c) => c === code)

export function passed(r) {
  return (
    Object.values(r.tables).every((t) => t.ok) &&
    r.newRelations === 5 - r.existedBefore &&
    r.savedAsStaff &&
    r.sameAddress === '23505' &&
    r.dedupe &&
    r.softDeleteKeepsStatus &&
    r.cronStamp &&
    r.otherWorkspace === '23514' &&
    r.badStatus === '23514' &&
    r.badEvent === '23514' &&
    r.noSequence === '23503' &&
    r.eventUpdate === '42501' &&
    all(r.deletes, '42501') &&
    all(r.truncates, '42501') &&
    r.ddlRefused === '42501'
  )
}

async function main() {
  const url = process.argv[2]
  if (!url) {
    console.log('Usage: node scripts/plat-871-newsletter-dry-run.mjs postgres://localhost/...  (local only, rolled back)')
    process.exit(1)
  }
  const r = await dryRun(url)
  const bad = (ok) => (ok ? '' : ' (bad)')
  const want = (got, code) => `${got || 'NO (bad)'} (want ${code})`
  console.log('Dry run of db/plat-871-rcg-newsletter.sql (applied twice, rolled back, nothing kept).\n')
  console.log(`Newsletter tables that existed before: ${r.existedBefore}`)
  console.log(`New tables or views in rcg: ${r.newRelations}${bad(r.newRelations === 5 - r.existedBefore)}`)
  for (const [name, t] of Object.entries(r.tables)) {
    console.log(`rcg.${name}: ${t.columns.length} columns, rcg_staff rights: ${t.rights}${bad(t.ok)}`)
    console.log(`  ${t.columns.join(', ')}`)
  }
  console.log(`Sequence, steps and subscriber saved as rcg_staff (no sequence grant needed): ${r.savedAsStaff ? 'yes' : 'NO (bad)'}`)
  console.log(`The same address twice in one sequence refused: ${want(r.sameAddress, '23505')}`)
  console.log(`A second sent event with the same dedupe key writes nothing: ${r.dedupe ? 'yes' : 'NO (bad)'}`)
  console.log(`Delete is an UPDATE stamp and keeps the unsubscribe: ${r.softDeleteKeepsStatus ? 'yes' : 'NO (bad)'}`)
  console.log(`Cron run stamp upserts: ${r.cronStamp ? 'yes' : 'NO (bad)'}`)
  console.log(`Another workspace refused: ${want(r.otherWorkspace, '23514')}`)
  console.log(`An unknown subscriber status refused: ${want(r.badStatus, '23514')}`)
  console.log(`An unknown event type refused: ${want(r.badEvent, '23514')}`)
  console.log(`A subscriber for a sequence that does not exist refused: ${want(r.noSequence, '23503')}`)
  console.log(`Changing an event refused: ${want(r.eventUpdate, '42501')}`)
  console.log(`DELETE refused on all five: ${r.deletes.join(', ')} (want 42501)`)
  console.log(`TRUNCATE refused on all five: ${r.truncates.join(', ')} (want 42501)`)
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
