/**
 * PLAT-577 R2, real Postgres: db/rcg_staff_role.sql applied to the platform's real table DDL
 * (test/fixtures/platform-rcg-tables.sql, from platform main aeec3e8), then RCG Staff's data layer
 * run as rcg_staff. Proves the role reads and writes only RCG rows, cannot read other workspaces'
 * rows, non-RCG tables or token columns, and has no DDL, DELETE or TRUNCATE.
 *
 * Runs only when TEST_DATABASE_URL is a local superuser URL (throwaway initdb cluster).
 * Creates database rcg_role_it and role rcg_staff, and drops both at the end.
 */
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { skipUnlessSafeTestDb, testDatabaseUrl } from '@/lib/test/safe-test-db'
import { NextRequest } from 'next/server'
import pg from 'pg'
import { CONTACT_CSV_HEADER, ROB_REFERRALS_DISCLOSURE, classifyContact, coldEmailDecision, isReady, validateContact, writeContact, type PoolProspect } from '@hskrg/rcg'
import { listBrandKits } from './brand-kits'
import { listPool } from './pool'
import { listReferralEmail } from './referral-email'
import { loadSocial } from './social'
import { RCG_BUFFER_VIEW_MISSING, rcgBufferMap } from './buffer'
import type { Query } from './query'
import { stubDeskApi } from '../stub-api'
import { poolAdd, poolGet, poolVerify } from '../pool-api'
import { referralEmailGet, referralEmailPost } from '../referral-email-api'
import { socialGallery, socialGet, socialMedia, socialPost } from '../social-api'
import { brandAsset, brandGet, brandPost } from '../brand-api'
import { RCG_BRAND_WRITER_OFF } from '../brand-writer'
import { RCG_BRAND_VERSIONS_MISSING, activeBrandKit } from './brand-kits'
import { ROB_OUTBOUND_DEFAULT_DAILY_CAP, assignProspectsProgram, listJobLinks, robOutboundDailyCap, saveJobLink } from '@hskrg/rcg/server'
import { SESSION_COOKIE, signSession } from '../session'
import { rcgPreflightDeps } from './preflight-context'
import { useMeasuredRcgContext } from './preflight-testing'
// @ts-expect-error plain ESM script without types
import { dryRun, parseGrants } from '../../../scripts/rcg-staff-role-preview.mjs'

const safe = skipUnlessSafeTestDb()
const admin = safe ? '' : testDatabaseUrl()
const isLocal = (u: string) => {
  try {
    return ['127.0.0.1', 'localhost'].includes(new URL(u).hostname)
  } catch {
    return false
  }
}
const skip = safe || (!isLocal(admin) ? 'refusing non-local database' : false)

const DB = 'rcg_role_it'
const root = join(__dirname, '..', '..', '..')
const ROLE_SQL = readFileSync(join(root, 'db', 'rcg_staff_role.sql'), 'utf8')
const BUFFER_VIEW_SQL = readFileSync(join(root, 'db', 'rcg_buffer_view.sql'), 'utf8')
const BRAND_VERSIONS_SQL = readFileSync(join(root, 'db', 'rcg_brand_kit_versions_view.sql'), 'utf8')
// PLAT-936 (new in PLAT-876): read guarded so this file loads on a base without it; the tests assert it exists.
const OTHER_KITS_PATH = join(root, 'db', 'plat-936-rcg-other-brand-kits.sql')
const OTHER_KITS_SQL = existsSync(OTHER_KITS_PATH) ? readFileSync(OTHER_KITS_PATH, 'utf8') : ''
const PROGRAMS_SQL = readFileSync(join(root, 'db', 'rcg_referral_programs.sql'), 'utf8')
const TABLES_SQL = readFileSync(join(root, 'test', 'fixtures', 'platform-rcg-tables.sql'), 'utf8')

const withDb = (u: string, db: string, user?: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  if (user) {
    x.username = user
    x.password = 'role-test-password'
  }
  return x.toString()
}

let owner: pg.Client
let staff: pg.Pool
let q: Query
const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }

async function code(p: Promise<unknown>): Promise<string> {
  try {
    await p
    return 'ok'
  } catch (e) {
    return String((e as { code?: string }).code || (e as Error).message)
  }
}

test.before(async () => {
  if (skip) return
  const boot = new pg.Client({ connectionString: admin })
  await boot.connect()
  await boot.query(`drop database if exists ${DB}`)
  await boot.query(`drop role if exists rcg_staff`)
  await boot.query(`create database ${DB}`)
  await boot.end()
  owner = new pg.Client({ connectionString: withDb(admin, DB) })
  await owner.connect()
  await owner.query(TABLES_SQL)
  // Non-RCG tables the role must never reach.
  await owner.query(`create table organizations (id text primary key, name text, custom_domain text)`)
  // Same shape as @hskrg/social BUFFER_CONNECTIONS_SCHEMA_SQL plus last_ok_at (PLAT-612 reads it).
  await owner.query(`create table buffer_connections (owner text primary key, organization_id text not null default '', secret_enc text not null default '', channels jsonb not null default '[]'::jsonb, updated_at timestamptz not null default now(), last_ok_at timestamptz)`)
  await owner.query(`insert into organizations values ('org_1', 'Some Client', 'client.test')`)
  await owner.query(`insert into buffer_connections (owner, organization_id, secret_enc, channels) values
    ('pavilion', 'org-op', 'secret-ciphertext', '[{"workspaceId":"pavilion","channel":"tiktok","bufferChannelId":"op-tt"}]'),
    ('rcg', 'org-rcg', 'RCG-SECRET-CIPHERTEXT', '[{"workspaceId":"rob-referrals","channel":"tiktok","bufferChannelId":"rob-tt"},{"workspaceId":"rob-referrals","channel":"facebook","bufferChannelId":"rob-fb"}]')`)
  // Rows in RCG's workspace and in other workspaces of the same shared tables.
  await owner.query(`
    insert into staff_social_posts (id, owner_scope, account_key, network, format, caption, scheduled_at, status)
    values ('sp_rcg', 'rob-referrals', 'rob', 'linkedin', 'feed', 'RCG post', now(), 'held'),
           ('sp_hskrg', 'hskrg', 'pavilion', 'facebook', 'feed', 'Other brand post', now(), 'scheduled');
    insert into staff_social_accounts (owner_scope, account_key, provider, ciphertext)
    values ('rob-referrals', 'rob', 'linkedin', 'TOKEN-CIPHERTEXT'), ('hskrg', 'pavilion', 'meta', 'OTHER-TOKEN');
    insert into pavilion_brand_kits (id, workspace_id, title) values ('bk_rcg', 'rob-referrals', 'RCG kit'), ('bk_br', 'br', 'BR kit');
    insert into staff_desk_events (id, workspace_id, desk, action, outcome, object_id) values ('de_other', 'br', 'social', 'note', 'info', 'x');
    insert into staff_referral_prospects (id, workspace_id, pool_type, program, company_name, source_url)
    values ('rp_1', 'rob-referrals', 'company', 'enterprise_data', 'Acme Data', 'https://acme.test');
    insert into staff_referral_email_queue (id, workspace_id, to_email, subject) values ('req_1', 'rob-referrals', 'a@acme.test', 'Hello');
  `)
})

test.after(async () => {
  if (skip) return
  await staff?.end().catch(() => {})
  await owner?.end().catch(() => {})
  const boot = new pg.Client({ connectionString: admin })
  await boot.connect()
  await boot.query(`drop database if exists ${DB}`)
  await boot.query(`drop role if exists rcg_staff`)
  await boot.end()
})

test('preview lists every grant, and the dry run rolls back (no role left behind)', { skip }, async () => {
  const grants = parseGrants(ROLE_SQL) as { object: string; rights: string }[]
  assert.deepEqual(
    grants.map((g) => `${g.object}: ${g.rights}`),
    [
      'staff_referral_prospects: select, insert, update',
      'staff_referral_suppressions: select',
      'staff_referral_email_queue: select, insert, update',
      'staff_referral_outbound: select',
      'staff_referral_clicks: select',
      'rcg.social_posts: select, insert, update',
      'rcg.social_post_events: select, insert',
      'rcg.social_accounts: select',
      'rcg.desk_events: select, insert',
      'rcg.brand_kits: select, insert, update',
      'schema rcg: usage',
      'schema public: usage',
    ],
  )
  const res = await dryRun(withDb(admin, DB), ROLE_SQL)
  const granted = (res.objects as { object: string; rights: string }[]).filter((o) => o.rights).map((o) => o.object).sort()
  assert.deepEqual(granted, [
    'public.staff_referral_clicks',
    'public.staff_referral_email_queue',
    'public.staff_referral_outbound',
    'public.staff_referral_prospects',
    'public.staff_referral_suppressions',
    'rcg.brand_kits',
    'rcg.desk_events',
    'rcg.social_accounts',
    'rcg.social_post_events',
    'rcg.social_posts',
  ])
  assert.ok((res.schemas as { create: boolean }[]).every((s) => s.create === false))
  assert.equal((await owner.query(`select count(*)::int as n from pg_roles where rolname = 'rcg_staff'`)).rows[0].n, 0)
})

test('apply the role (as Rob would, with psql variables) and connect as rcg_staff', { skip }, async () => {
  await owner.query(ROLE_SQL.replace(":'rcg_staff_password'", "'role-test-password'"))
  staff = new pg.Pool({ connectionString: withDb(admin, DB, 'rcg_staff'), max: 2 })
  q = (text, params = []) => staff.query(text, params) as unknown as Promise<{ rows: Record<string, unknown>[] }>
  const who = await q(`select current_user as u, current_setting('search_path') as sp`)
  assert.deepEqual(who.rows[0], { u: 'rcg_staff', sp: 'rcg, public' })
})

test('RCG Staff reads only RCG rows through the data layer', { skip }, async () => {
  const social = await loadSocial(q)
  assert.deepEqual(social.posts.map((p) => [p.id, p.status]), [['sp_rcg', 'draft']])
  assert.equal(social.channels.find((c) => c.id === 'linkedin')?.connected, true)
  assert.deepEqual((await listBrandKits(q)).map((k) => k.id), ['bk_rcg'])
  const pool = await listPool(q)
  assert.deepEqual(pool.prospects.map((p) => p.id), ['rp_1'])
  assert.equal(pool.counts.total, 1)
  assert.deepEqual((await listReferralEmail(q)).map((r) => r.id), ['req_1'])
})

test('the role cannot read other workspaces, non-RCG tables, tokens or the mailbox state', { skip }, async () => {
  assert.equal(await code(q(`select * from public.staff_social_posts`)), '42501')
  assert.equal(await code(q(`select * from public.staff_social_accounts`)), '42501')
  assert.equal(await code(q(`select ciphertext from rcg.social_accounts`)), '42703')
  assert.equal(await code(q(`select * from public.pavilion_brand_kits`)), '42501')
  assert.equal(await code(q(`select * from public.staff_desk_events`)), '42501')
  assert.equal(await code(q(`select * from organizations`)), '42501')
  assert.equal(await code(q(`select * from buffer_connections`)), '42501')
  assert.equal(await code(q(`select * from staff_referral_mailbox_state`)), '42501')
  assert.equal(await code(q(`select * from staff_google_business_connections`)), '42501')
  // Even through the views, other workspaces' rows are invisible.
  assert.equal((await q(`select count(*)::int as n from rcg.social_posts where owner_scope <> 'rob-referrals'`)).rows[0].n, 0)
  assert.equal((await q(`select count(*)::int as n from rcg.desk_events`)).rows[0].n, 0)
})

test('PLAT-612: RCG Buffer status reads only the rcg login, never a key', { skip }, async () => {
  // Before db/rcg_buffer_view.sql: status from env presence only, with a plain warning.
  const before = (await rcgBufferMap(q, { BUFFER_API_KEY_RCG: 'rcg-env-key-test-only' })).logins[0]!
  assert.equal(before.keyStored, true)
  assert.equal(before.keySource, 'env')
  assert.ok(before.warnings?.includes(RCG_BUFFER_VIEW_MISSING))
  // PLAT-612 QA 11/30: the first version of the view (no key_source) may already be applied.
  // The loader reads it, and re-running the file upgrades it in place.
  await owner.query(`create or replace view rcg.buffer_connection with (security_barrier = true) as
    select owner, organization_id, channels, updated_at, last_ok_at, (secret_enc <> '') as connected
      from public.buffer_connections where owner = 'rcg'; grant select on rcg.buffer_connection to rcg_staff`)
  assert.equal((await rcgBufferMap(q, {})).logins[0]!.keySource, 'db')
  await owner.query(BUFFER_VIEW_SQL)
  await owner.query(BUFFER_VIEW_SQL) // idempotent
  assert.equal(await code(q(`select * from public.buffer_connections`)), '42501')
  assert.equal(await code(q(`select secret_enc from rcg.buffer_connection`)), '42703')
  const rows = (await q(`select * from rcg.buffer_connection`)).rows
  assert.deepEqual(rows.map((r) => [r.owner, r.connected]), [['rcg', true]])
  assert.equal(JSON.stringify(rows).includes('CIPHERTEXT'), false)
  const map = await rcgBufferMap(q, {})
  const login = map.logins[0]!
  assert.equal(login.owner, 'rcg')
  assert.equal(login.keySource, 'db')
  assert.equal(login.organizationId, 'org-rcg')
  assert.deepEqual(
    login.channels.map((c) => `${c.channel}:${c.bufferChannelId}:${c.cutover ? 'sending' : 'not sending'}`),
    ['tiktok:rob-tt:sending', 'facebook:rob-fb:not sending', 'instagram::not sending'],
  )
  assert.equal(JSON.stringify(map).includes('CIPHERTEXT'), false)
  // PLAT-612 QA 11/30: hskrg.com's Refresh RCG Buffer map with the env key stores no secret
  // (key_source 'env'). RCG Staff, with no env key of its own, still reads it as linked.
  await owner.query(`update buffer_connections set secret_enc = '', key_source = 'env' where owner = 'rcg'`)
  const envRow = (await rcgBufferMap(q, {})).logins[0]!
  assert.equal(envRow.keyStored, true)
  assert.equal(envRow.keySource, 'env')
  assert.equal(envRow.warnings?.length, 1, 'only the unmapped Instagram line')
  assert.equal(envRow.channels[0]!.cutover, true)
})

test('the role has no DDL, DELETE or TRUNCATE, and cannot write outside rob-referrals', { skip }, async () => {
  assert.equal(await code(q(`create table rcg.x (id int)`)), '42501')
  assert.equal(await code(q(`create table public.x (id int)`)), '42501')
  assert.equal(await code(q(`alter table staff_referral_prospects add column x text`)), '42501')
  assert.equal(await code(q(`drop view rcg.social_posts`)), '42501')
  assert.equal(await code(q(`delete from staff_referral_prospects`)), '42501')
  assert.equal(await code(q(`truncate staff_referral_email_queue`)), '42501')
  assert.equal(await code(q(`delete from rcg.social_posts`)), '42501')
  assert.equal(await code(q(`insert into staff_referral_suppressions (workspace_id, email) values ('rob-referrals', 'x@y.test')`)), '42501')
  assert.equal(
    await code(q(`insert into rcg.social_posts (id, owner_scope, account_key, network, scheduled_at) values ('sp_bad', 'hskrg', 'k', 'linkedin', now())`)),
    '44000',
  )
  assert.equal(await code(q(`update rcg.social_posts set owner_scope = 'hskrg' where id = 'sp_rcg'`)), '44000')
  assert.equal(await code(q(`insert into rcg.brand_kits (id, workspace_id, title) values ('bk_bad', 'br', 'x')`)), '44000')
  assert.equal((await owner.query(`select count(*)::int as n from staff_social_posts where id = 'sp_bad'`)).rows[0].n, 0)
})

test('allowed writes work: a pool contact through @hskrg/rcg, a social draft with base defaults, a desk log line', { skip }, async () => {
  const v = validateContact({ poolType: 'company', program: 'video_data', companyName: 'Film Co', email: 'hello@example.com', emailSourceUrl: 'https://example.com/c', country: 'US' })
  assert.ok(v.ok)
  const status = await classifyContact(v.entry, async () => true)
  const w = await writeContact(q, v.entry, status, 'rp_new')
  assert.deepEqual([w.action, w.status], ['inserted', 'verified'])
  await q(`insert into rcg.social_posts (id, owner_scope, account_key, network, scheduled_at) values ('sp_new', 'rob-referrals', 'rob', 'youtube', now())`)
  const row = (await owner.query(`select status, format, caption, attempts from staff_social_posts where id = 'sp_new'`)).rows[0]
  assert.deepEqual(row, { status: 'scheduled', format: 'feed', caption: '', attempts: 0 })
  await q(`insert into rcg.desk_events (id, workspace_id, desk, action, outcome, object_id) values ('de_rcg', 'rob-referrals', 'referrals', 'note', 'info', 'rcg-pool:add')`)
  assert.equal((await owner.query(`select count(*)::int as n from staff_desk_events where workspace_id = 'rob-referrals'`)).rows[0].n, 1)
})

test('desk API with the role: GET returns RCG rows, writes are read-only, no query means Connecting soon', { skip }, async () => {
  const cookie = signSession('rob@example.com', Date.now(), env)
  const req = (path: string, method = 'GET') =>
    new NextRequest(new URL(path, 'https://robertcgregory.com'), { method, headers: { cookie: `${SESSION_COOKIE}=${cookie}` } })
  const pool = await stubDeskApi(req('/api/staff/pool'), ['pool'], env, q)
  assert.equal(pool.status, 200)
  const body = (await pool.json()) as { readOnly: boolean; prospects: { id: string }[] }
  assert.equal(body.readOnly, true)
  assert.deepEqual(body.prospects.map((p) => p.id).sort(), ['rp_1', 'rp_new'])
  const social = (await (await stubDeskApi(req('/api/staff/social'), ['social'], env, q)).json()) as { posts: { id: string }[] }
  assert.deepEqual(social.posts.map((p) => p.id).sort(), ['sp_new', 'sp_rcg'])
  const write = await stubDeskApi(req('/api/staff/social/draft', 'POST'), ['social', 'draft'], env, q)
  assert.equal(write.status, 503)
  assert.match(String(((await write.json()) as { error: string }).error), /read-only.*R5/)
  assert.equal((await stubDeskApi(req('/api/staff/blog'), ['blog'], env, q)).status, 503)
  assert.equal((await stubDeskApi(req('/api/staff/pool'), ['pool'], env, null)).status, 503)
})

// ---- PLAT-577 R3: the Pool desk on the rcg_staff role ----

const poolReq = (path: string, method = 'GET', body?: unknown) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method,
    headers: { cookie: `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}`, 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
const mxYes = async () => true

test('Pool: add contacts (CSV) as rcg_staff: public source + MX is verified, a guessed address is deduced, one desk log note', { skip }, async () => {
  const csv = [
    CONTACT_CSV_HEADER,
    'company,enterprise_data,Pool Co,,Jo Ops,COO,partners@pool.test,https://pool.test/contact,,US,,,',
    'company,enterprise_data,Guess Co,,,,jo.smith@guess.test,https://guess.test/team,,US,,,yes',
    'company,bogus,Bad Co,,,,x@bad.test,,,,,,',
  ].join('\n')
  const r = await poolAdd(poolReq('/api/staff/pool', 'POST', { csv }), env, q, mxYes)
  assert.equal(r.status, 200)
  const body = (await r.json()) as { results: { companyName: string; status: string; action: string }[]; errors: { line: number }[] }
  assert.deepEqual(body.results.map((x) => [x.companyName, x.status, x.action]), [['Pool Co', 'verified', 'inserted'], ['Guess Co', 'deduced', 'inserted']])
  assert.deepEqual(body.errors.map((e) => e.line), [4])
  const log = (await owner.query(`select actor, desk, action, request from staff_desk_events where workspace_id = 'rob-referrals' and object_id = 'rob-pool:add'`)).rows
  assert.equal(log.length, 1)
  assert.equal(log[0].actor, 'rob@example.com')
  assert.match(log[0].request, /Added or updated 2 pool emails/)
  assert.doesNotMatch(JSON.stringify(log), /pool\.test|guess\.test/)
})

test('Pool: Verify and save upgrades a sourced row and keeps a guessed one deduced; Ready matches the send gate', { skip }, async () => {
  await owner.query(`insert into staff_referral_prospects (id, workspace_id, pool_type, program, company_name, source_url, email, email_source_url, email_verification_status, status, country)
    values ('rp_v', 'rob-referrals', 'company', 'video_data', 'Verify Co', 'https://verify.test', 'hi@verify.test', 'https://verify.test/c', 'public_source', 'email_found', 'US'),
           ('rp_ca', 'rob-referrals', 'company', 'video_data', 'Maple Co', 'https://maple.test', 'hi@maple.test', 'https://maple.test/c', 'public_source', 'email_found', 'CA')`)
  const guessId = (await owner.query(`select id from staff_referral_prospects where company_name = 'Guess Co'`)).rows[0].id
  const dry = (await (await poolVerify(poolReq('/api/staff/pool/verify', 'POST', { ids: ['rp_v'] }), env, q, mxYes)).json()) as { dryRun: boolean; results: { status: string }[] }
  assert.equal(dry.dryRun, true)
  assert.equal(dry.results[0].status, 'verified')
  assert.equal((await owner.query(`select email_verification_status from staff_referral_prospects where id = 'rp_v'`)).rows[0].email_verification_status, 'public_source')
  const saved = (await (await poolVerify(poolReq('/api/staff/pool/verify', 'POST', { ids: ['rp_v', 'rp_ca', guessId], persist: true }), env, q, mxYes)).json()) as { saved: { id: string; status: string }[] }
  assert.deepEqual(Object.fromEntries(saved.saved.map((s) => [s.id, s.status])), { rp_v: 'verified', rp_ca: 'verified', [guessId]: 'deduced' })
  const view = (await (await poolGet(poolReq('/api/staff/pool?export=1'), env, q)).json()) as { prospects: PoolProspect[]; suppressed: string[]; counts: { ready: number }; files: { filename: string }[] }
  const sup = new Set(view.suppressed)
  const ready = view.prospects.filter((p) => isReady(p, sup)).map((p) => p.companyName).sort()
  // Film Co comes from the R2 write test. CA needs a conspicuous-publication source and Guess Co is
  // deduced, so neither is ready.
  assert.deepEqual(ready, ['Film Co', 'Pool Co', 'Verify Co'])
  assert.equal(view.counts.ready, 3)
  for (const p of view.prospects) {
    const d = coldEmailDecision({
      country: p.country, soleTrader: p.soleTrader, b2bWorkRelated: true, subject: 'A note about data work',
      body: `${ROB_REFERRALS_DISCLOSURE}\n1 Example Street\nUnsubscribe`, conspicuousPublicationSource: p.conspicuousPublicationSource,
      emailVerificationStatus: p.emailVerificationStatus, suppressed: p.status === 'suppressed', warmupDay: 20, sendsToday: 0,
      authorized: true, postalAddress: '1 Example Street',
    })
    if (p.email) assert.equal(d.ok, isReady(p, sup), p.companyName)
  }
  assert.ok(view.files.some((f) => f.filename === 'enterprise_data.csv'))
  assert.equal((await owner.query(`select count(*)::int as n from staff_desk_events where object_id = 'rob-pool:verify'`)).rows[0].n, 1)
})

test('Pool: deletes are refused for rcg_staff, and the desk has no delete route', { skip }, async () => {
  assert.equal(await code(q(`delete from staff_referral_prospects where company_name = 'Pool Co'`)), '42501')
  assert.equal(await code(q(`delete from rcg.desk_events`)), '42501')
  assert.equal((await owner.query(`select count(*)::int as n from staff_referral_prospects where company_name = 'Pool Co'`)).rows[0].n, 1)
})

// ---- PLAT-577 R4: the referral email desk on the rcg_staff role (no sends) ----

const emailEnv = {
  ...env,
  ROB_REFERRALS_SENDS_AUTHORIZED: 'yes',
  ROB_REFERRALS_WARMUP_START: '2026-11-01',
  ROB_REFERRALS_POSTAL_ADDRESS: '1 Example Street, City, ST 00000',
  ROB_REFERRALS_SENDER_NAME: 'Rob Gregory',
}
const emailReq = (method = 'GET', body?: unknown) =>
  new NextRequest(new URL('/api/staff/referral-email', 'https://robertcgregory.com'), {
    method,
    headers: { cookie: `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}`, 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
const postEmail = async (body: Record<string, unknown>) => {
  const r = await referralEmailPost(emailReq('POST', body), emailEnv, q, new Date('2026-11-29T15:00:00Z'))
  return { status: r.status, body: (await r.json()) as Record<string, unknown> }
}
const outboundCount = async () => (await owner.query(`select count(*)::int as n from staff_referral_outbound`)).rows[0].n as number

test('Referral email: status, queue, sent and click views as rcg_staff', { skip }, async () => {
  await owner.query(`
    insert into staff_referral_prospects (id, workspace_id, pool_type, program, company_name, source_url, email, email_verification_status, status, country)
    values ('rp_mail', 'rob-referrals', 'company', 'enterprise_data', 'Mail Co', 'https://mail.test', 'jo@mail.test', 'verified', 'verified', 'US'),
           ('rp_rep', 'rob-referrals', 'company', 'enterprise_data', 'Replied Co', 'https://replied.test', 'pat@replied.test', 'verified', 'verified', 'US');
    insert into staff_referral_outbound (id, workspace_id, kind, email, created_at)
    values ('ro_1', 'rob-referrals', 'sent', 'old@mail.test', now()), ('ro_2', 'rob-referrals', 'reply', 'pat@replied.test', now() - interval '3 days'),
           ('ro_3', 'rob-referrals', 'sent', 'older@mail.test', now() - interval '20 days');
    insert into staff_referral_clicks (id, workspace_id, asset, channel, created_at)
    values ('rc_1', 'rob-referrals', 'micro1-role', 'linkedin', now()), ('rc_2', 'rob-referrals', 'micro1-role', 'linkedin', now() - interval '10 days'),
           ('rc_3', 'rob-referrals', 'mercor', 'youtube', now() - interval '2 days'), ('rc_4', 'rob-referrals', 'mercor', 'youtube', now() - interval '40 days');
    insert into staff_referral_suppressions (workspace_id, email, reason, created_at)
    values ('rob-referrals', 'out@gone.test', 'opt_out', now()), ('rob-referrals', 'bad@gone.test', 'bounce', now() - interval '1 day'), ('hskrg', 'other@brand.test', 'opt_out', now())
    on conflict do nothing;
  `)
  const r = await referralEmailGet(emailReq(), emailEnv, q, new Date('2026-11-29T15:00:00Z'))
  assert.equal(r.status, 200)
  const d = (await r.json()) as {
    status: { authorized: boolean; warmupDay: number; dailyCap: number; sendsToday: number; missing: string[] }
    queue: { id: string }[]
    sent: { last7: Record<string, number>; last30: Record<string, number> }
    clicks: { total30: number; rows: { asset: string; n7: number; n30: number }[] }
    suppressions: { total: number; rows: { email: string; reason: string }[] }
    preflightBrand: { voice: string }
  }
  // PLAT-871 line 4: the suppression list reads as rcg_staff, RCG rows only, newest first.
  assert.deepEqual(d.suppressions.rows.filter((x) => x.email.endsWith('@gone.test')).map((x) => [x.email, x.reason]), [['out@gone.test', 'Unsubscribed'], ['bad@gone.test', 'Bounced']])
  assert.equal(d.suppressions.rows.some((x) => x.email === 'other@brand.test'), false)
  assert.equal(d.suppressions.total, d.suppressions.rows.length)
  assert.equal(d.preflightBrand.voice, 'i')
  // Same cap the platform tick uses for warmup day 28 (brand ramp, clamped to the mailbox cap).
  assert.deepEqual([d.status.authorized, d.status.warmupDay, d.status.dailyCap, d.status.missing], [true, 28, robOutboundDailyCap(28, ROB_OUTBOUND_DEFAULT_DAILY_CAP), []])
  assert.equal(d.status.dailyCap, 20)
  assert.equal(d.status.sendsToday, 1)
  assert.deepEqual(d.queue.map((x) => x.id), ['req_1'])
  assert.deepEqual([d.sent.last7.sent, d.sent.last7.reply, d.sent.last30.sent], [1, 1, 2])
  assert.equal(d.clicks.total30, 3)
  assert.deepEqual(d.clicks.rows.map((x) => [x.asset, x.n7, x.n30]), [['micro1-role', 1, 2], ['mercor', 1, 1]])
})

test('Referral email: drafts, follow-ups, approve with a note, cancel; pool and suppression rules; never sends', { skip }, async () => {
  const before = await outboundCount()
  assert.equal((await postEmail({ action: 'save-email-draft', toEmail: 'nobody@nowhere.test', subject: 'Hello', emailBody: 'Hi' })).status, 400)
  const sup = await postEmail({ action: 'save-email-draft', toEmail: 'pat@replied.test', subject: 'Hello', emailBody: 'Hi' })
  assert.match(String(sup.body.error), /suppressed/)
  const first = await postEmail({ action: 'save-email-draft', toEmail: 'Jo@Mail.test', subject: 'A data project that may fit Mail Co', emailBody: 'Hi Jo, I wanted to share a data project that fits your work.', delayDays: 3 })
  assert.equal(first.status, 200)
  const second = await postEmail({ action: 'save-email-draft', toEmail: 'jo@mail.test', subject: '', emailBody: 'Following up on my note.', delayDays: 4 })
  const steps = (await owner.query(`select id, step_index, status, created_by from staff_referral_email_queue where to_email = 'jo@mail.test' order by step_index`)).rows
  assert.deepEqual(steps.map((x) => [x.step_index, x.status, x.created_by]), [[0, 'draft', 'rob@example.com'], [1, 'draft', 'rob@example.com']])
  assert.equal(second.status, 200)
  assert.match(String((await postEmail({ action: 'approve-email', draftId: steps[0].id, note: '' })).body.error), /review note/)
  assert.equal((await postEmail({ action: 'approve-email', draftId: steps[0].id, note: 'Checked the pool row.' })).status, 200)
  const approved = (await owner.query(`select status, approved_by, review_note from staff_referral_email_queue where id = $1`, [steps[0].id])).rows[0]
  assert.deepEqual(approved, { status: 'approved', approved_by: 'rob@example.com', review_note: 'Checked the pool row.' })
  assert.match(String((await postEmail({ action: 'approve-email', draftId: steps[0].id, note: 'again' })).body.error), /Only a draft/)
  const cancel = await postEmail({ action: 'cancel-email', draftId: steps[0].id })
  assert.equal(cancel.body.cancelled, 2)
  const check = await postEmail({ action: 'check-email', country: 'US', subject: 'A data project', emailBody: 'Hi Jo, a project that fits your work.', emailVerificationStatus: 'verified' })
  assert.deepEqual(check.body, { ok: true })
  assert.equal(await outboundCount(), before, 'the desk never writes the outbound log (only the sending job does)')
})

test('Referral email: rcg_staff cannot delete queue rows, fake a send, or edit suppressions', { skip }, async () => {
  assert.equal(await code(q(`delete from staff_referral_email_queue`)), '42501')
  assert.equal(await code(q(`insert into staff_referral_outbound (id, workspace_id, kind, email) values ('ro_fake', 'rob-referrals', 'sent', 'x@y.test')`)), '42501')
  assert.equal(await code(q(`update staff_referral_suppressions set reason = 'x'`)), '42501')
  assert.equal(await code(q(`update staff_referral_outbound set kind = 'sent'`)), '42501')
})

// ---- PLAT-871: Outbound prospects and the writer, as rcg_staff (draft steps only; never approves, never sends) ----

test('Outbound writer: prospects with their angle and readiness; the writer saves draft steps only, bounded, as rcg_staff', { skip }, async () => {
  await owner.query(`
    insert into staff_referral_prospects (id, workspace_id, pool_type, program, skill_cluster, company_name, contact_name, contact_title, source_url, email, email_verification_status, status, country, outreach_angle)
    values ('rp_w1', 'rob-referrals', 'expert', 'expert', 'isda_derivatives', 'Writer LLP', 'Ana Ruiz', 'Partner', 'https://writer.test/ana', 'ana@writer.test', 'verified', 'sourced', 'US', 'Published two papers on derivatives documentation.'),
           ('rp_w2', 'rob-referrals', 'expert', 'expert', 'saas_contracts', 'Writer Two LLP', 'Ben Ode', 'Counsel', 'https://writer2.test/ben', 'ben@writer2.test', 'verified', 'sourced', 'US', 'Speaks on SaaS contract review.'),
           ('rp_w3', 'rob-referrals', 'expert', 'expert', 'senior_researcher', 'No Address Lab', '', 'Researcher', 'https://lab.test', null, 'none', 'sourced', '', 'Leads a public research group.'),
           ('rp_w4', 'rob-referrals', 'expert', 'expert', 'senior_researcher', 'Guess Lab', 'Cy Poe', 'Researcher', 'https://guess.test', 'cy@guess.test', 'deduced', 'sourced', 'US', 'Listed on a faculty page.');
  `)
  const before = await outboundCount()
  const load = await referralEmailGet(emailReq('GET'), emailEnv, q, new Date('2026-12-03T15:00:00Z'))
  assert.equal(load.status, 200)
  const desk = (await load.json()) as { prospects: { counts: { sourced: number; ready: number }; rows: { id: string; state: string; reasonKey: string; angle: string }[] }; writer: { openai: boolean; batchMax: number } }
  const by = Object.fromEntries(desk.prospects.rows.map((r) => [r.id, r]))
  assert.deepEqual([by.rp_w1.state, by.rp_w2.state, by.rp_w3.reasonKey, by.rp_w4.reasonKey], ['ready', 'ready', 'no_email', 'guessed'])
  assert.equal(by.rp_w1.angle, 'Published two papers on derivatives documentation.')
  // The replied address from the earlier test is suppressed through the outbound log.
  assert.equal(by.rp_rep.reasonKey, 'suppressed')
  assert.deepEqual([desk.writer.openai, desk.writer.batchMax], [false, 10])

  // No key: the model writer says what is missing and writes nothing; the starter sequence writes drafts.
  const noKey = await postEmail({ action: 'write-sequence', mode: 'model', prospectId: 'rp_w1' })
  assert.equal(noKey.status, 503)
  assert.match(String(noKey.body.error), /OPENAI_API_KEY is not set/)
  assert.match(String((await postEmail({ action: 'write-sequence', mode: 'starter', prospectId: 'rp_w3' })).body.error), /No email address yet/)
  const one = await postEmail({ action: 'write-sequence', mode: 'starter', prospectId: 'rp_w1' })
  assert.equal(one.status, 200)
  const w1 = (await owner.query(`select step_index, delay_days, status, approved_by, sent_at, created_by, prospect_id, subject, body from staff_referral_email_queue where to_email = 'ana@writer.test' order by step_index`)).rows
  assert.deepEqual(w1.map((x) => [x.step_index, x.status, x.approved_by, x.sent_at, x.created_by, x.prospect_id]), [0, 1, 2].map((i) => [i, 'draft', '', null, 'rob@example.com', 'rp_w1']))
  assert.deepEqual(w1.map((x) => x.delay_days), [0, 4, 6])
  assert.match(w1[0].body, /^Hi Ana,/)
  assert.ok(w1[0].body.endsWith(ROB_REFERRALS_DISCLOSURE))
  assert.equal(w1[1].subject, '')
  // Writing again for the same prospect is refused: it already has steps.
  assert.match(String((await postEmail({ action: 'write-sequence', mode: 'starter', prospectId: 'rp_w1' })).body.error), /already written for this address/)

  // The model path (a stand-in model): the batch takes the ready ones only, and every step is a draft.
  let calls = 0
  const res = await referralEmailPost(emailReq('POST', { action: 'write-batch', mode: 'model' }), { ...emailEnv, OPENAI_API_KEY: 'sk-test' }, q, new Date('2026-12-03T15:00:00Z'), {
    fill: async (input) => {
      calls++
      return { ok: true, subject: 'Your SaaS contract work and AI training projects', body: `Hi Ben,\n\nI saw that you speak on SaaS contract review.\n\n${String(input.seedBody).split('\n\n').slice(1).join('\n\n')}` }
    },
  })
  assert.equal(res.status, 200)
  const batch = (await res.json()) as { written: number; outcomes: { prospectId: string; ok: boolean; personalised?: boolean }[] }
  assert.ok(batch.written >= 1)
  assert.equal(calls, batch.outcomes.length)
  const ben = batch.outcomes.find((o) => o.prospectId === 'rp_w2')!
  assert.deepEqual([ben.ok, ben.personalised], [true, true])
  assert.equal(batch.outcomes.some((o) => ['rp_w1', 'rp_w3', 'rp_w4', 'rp_rep'].includes(o.prospectId)), false)
  const w2 = (await owner.query(`select step_index, status, subject, body from staff_referral_email_queue where to_email = 'ben@writer2.test' order by step_index`)).rows
  assert.deepEqual(w2.map((x) => [x.step_index, x.status]), [[0, 'draft'], [1, 'draft'], [2, 'draft']])
  assert.equal(w2[0].subject, 'Your SaaS contract work and AI training projects')
  assert.match(w2[0].body, /I saw that you speak on SaaS contract review\./)
  assert.ok(w2[0].body.endsWith(ROB_REFERRALS_DISCLOSURE))
  // Nothing was approved or sent by the writer, and the outbound log is untouched.
  assert.equal((await owner.query(`select count(*)::int as n from staff_referral_email_queue where to_email in ('ana@writer.test', 'ben@writer2.test') and (status <> 'draft' or approved_at is not null or sent_at is not null)`)).rows[0].n, 0)
  assert.equal(await outboundCount(), before)
  // Approve stays my click with a note, and is refused while the step is red.
  const first = (await owner.query(`select id from staff_referral_email_queue where to_email = 'ana@writer.test' and step_index = 0`)).rows[0].id
  assert.match(String((await postEmail({ action: 'approve-email', draftId: first, note: '' })).body.error), /review note/)
  await postEmail({ action: 'save-email-draft', draftId: first, toEmail: 'ana@writer.test', subject: 'Expert AI training projects on micro1', emailBody: 'Hi Ana,\n\nWe think our projects fit you.', delayDays: 0 })
  assert.match(String((await postEmail({ action: 'approve-email', draftId: first, note: 'ok' })).body.error), /The checklist blocks this step/)
})

// ---- PLAT-577 R5: the social desk on the rcg_staff role (nothing publishes) ----

/** In-memory R2 behind the real signed requests (no network, no real storage). */
function fakeR2() {
  const objects = new Map<string, Buffer>()
  const keyOf = (url: string) => decodeURIComponent(new URL(url).pathname.replace(/^\/[^/]+\//, ''))
  const fetchImpl = async (url: string, init?: { method?: string; body?: Uint8Array }) => {
    const key = keyOf(url)
    const method = init?.method || 'GET'
    if (method === 'PUT') {
      objects.set(key, Buffer.from(init?.body ?? []))
      return new Response(null, { status: 200 })
    }
    if (method === 'DELETE') {
      objects.delete(key)
      return new Response(null, { status: 204 })
    }
    const b = objects.get(key)
    return b ? new Response(new Uint8Array(b), { status: 200, headers: { 'content-type': 'application/octet-stream' } }) : new Response('missing', { status: 404 })
  }
  const cfg = {
    accountId: 'acct',
    accessKeyId: 'AKIDEXAMPLE',
    secretAccessKey: 'secret-example',
    bucket: 'bucket',
    endpoint: 'https://r2.example.test',
    publicUrl: (k: string) => k,
    fetch: fetchImpl as unknown as typeof fetch,
  }
  return { cfg, objects }
}

// PLAT-960: the social kill switch is fail closed; this local test process turns production on (as npm test does).
const socialEnv = { ...env, SOCIAL_PRODUCTION_ENABLED: 'true' }
const socialReq = (method: string, body?: unknown, path = '/api/staff/social') =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method,
    headers: { cookie: `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}`, 'content-type': 'application/json' },
    body: body === undefined ? undefined : body instanceof Uint8Array ? (body as unknown as BodyInit) : JSON.stringify(body),
  })
const NEXT_YEAR = String(new Date().getUTCFullYear() + 1)
const r2 = fakeR2()
const act = async (body: Record<string, unknown>) => {
  const r = await socialPost(socialReq('POST', body), socialEnv, q, r2.cfg as never)
  return { status: r.status, body: (await r.json()) as Record<string, unknown> }
}

test('Social: Write with PLAT-581 link choices and the YouTube title box; PLAT-601 formats', { skip }, async () => {
  const site = await act({ action: 'write', network: 'linkedin', format: 'image', link: 'site', caption: 'Project roles are open this week.', date: `${NEXT_YEAR}-03-03`, time: '09:30' })
  assert.equal(site.status, 200, String(site.body.error))
  const row = (await owner.query(`select network, format, link_url, status, caption, created_by from staff_social_posts where id = $1`, [site.body.id])).rows[0]
  assert.deepEqual([row.network, row.format, row.link_url, row.status, row.created_by], ['linkedin', 'image', 'https://robertcgregory.com', 'held', 'rob@example.com'])
  assert.match(row.caption, /referral/i)
  const none = await act({ action: 'write', network: 'linkedin', format: 'image', link: 'none', caption: 'No link today.', date: `${NEXT_YEAR}-03-04`, time: '09:30' })
  assert.equal((await owner.query(`select link_url from staff_social_posts where id = $1`, [none.body.id])).rows[0].link_url, '')
  const short = await act({ action: 'write', network: 'linkedin', format: 'short', link: 'site', caption: 'x', date: `${NEXT_YEAR}-03-05`, time: '09:30' })
  assert.match(String(short.body.error), /LinkedIn/)
  const longTitle = await act({ action: 'write', network: 'youtube', format: 'short', link: 'site', title: 'T'.repeat(71), caption: 'Body', date: `${NEXT_YEAR}-03-05`, time: '15:00' })
  assert.match(String(longTitle.body.error), /71 characters/)
  const yt = await act({ action: 'write', network: 'youtube', format: 'short', link: 'site', title: 'How AI data roles work', caption: 'What the work is and how to start.', date: `${NEXT_YEAR}-03-05`, time: '15:00' })
  assert.equal(yt.status, 200, String(yt.body.error))
  const ytRow = (await owner.query(`select caption from staff_social_posts where id = $1`, [yt.body.id])).rows[0]
  assert.equal(ytRow.caption.split('\n')[0], 'How AI data roles work')
  const view = (await (await socialGet(socialReq('GET', undefined, `/api/staff/social?post=${yt.body.id}`), socialEnv, q)).json()) as { post: { id: string }; date: string; time: string }
  assert.deepEqual([view.date, view.time], [`${NEXT_YEAR}-03-05`, '15:00'])
})

test('Social: media upload is conformed and stored, then attached; approve rules; TikTok stays on hskrg.com', { skip }, async (t) => {
  const sharp = (await import('sharp')).default
  const png = await sharp({ create: { width: 1200, height: 1200, channels: 3, background: '#1a2744' } }).png().toBuffer()
  const uploadId = 'b'.repeat(32)
  const part = await socialMedia(socialReq('POST', new Uint8Array(png), `/api/staff/social/media?uploadId=${uploadId}&part=0`), socialEnv, q, r2.cfg as never)
  assert.equal(part.status, 200)
  const done = await socialMedia(socialReq('POST', { uploadId, parts: 1, network: 'linkedin', format: 'image', role: 'media' }, '/api/staff/social/media'), socialEnv, q, r2.cfg as never)
  const media = (await done.json()) as { url: string; detail: string; conformed?: string }
  assert.equal(done.status, 200, JSON.stringify(media))
  assert.match(media.url, /^https:\/\/platform\.hskrg\.com\/api\/rob-media\/[a-f0-9]{32}-1080x1080/)
  assert.ok([...r2.objects.keys()].some((k) => k.startsWith('rob-referrals-media/') && !k.includes('/tmp/')))
  assert.ok(![...r2.objects.keys()].some((k) => k.includes('/tmp/')), 'upload parts are removed')

  const w = await act({ action: 'write', network: 'linkedin', format: 'image', link: 'micro1-company', caption: 'Teams with data work can partner on AI projects. #AIdata #DataWork #RemoteWork', date: `${NEXT_YEAR}-04-01`, time: '09:30', mediaUrl: media.url })
  assert.equal(w.status, 200, String(w.body.error))
  // No network: the media facts are the shared measured fixtures (the test R2 file is not on the
  // public host). PLAT-936: the other brands' kits are still read from Postgres as rcg_staff.
  const realOtherKits = rcgPreflightDeps.loadOtherKits
  const restoreCtx = useMeasuredRcgContext({ id: String(w.body.id), caption: 'Teams with data work can partner on AI projects. #AIdata #DataWork #RemoteWork', title: '' })
  rcgPreflightDeps.loadOtherKits = realOtherKits
  t.after(restoreCtx)
  assert.match(String((await act({ action: 'approve', id: w.body.id, note: '' })).body.error), /review note/)
  // PLAT-936: until db/plat-936-rcg-other-brand-kits.sql is applied the other brands' kits cannot be
  // read, so Approve is refused (fail closed) and the post stays held.
  const closed = await act({ action: 'approve', id: w.body.id, note: 'Copy and image checked.' })
  assert.equal(closed.status, 409)
  assert.match(String(closed.body.error), /other brands' approved kits could not be read.*PLAT-936, fail closed/)
  assert.equal((await owner.query(`select status from staff_social_posts where id = $1`, [w.body.id])).rows[0].status, 'held')
  assert.ok(OTHER_KITS_SQL, 'db/plat-936-rcg-other-brand-kits.sql exists')
  // Apply it (as Rob would), twice: it is idempotent. An approved Pavilion kit is in the registry.
  await owner.query(OTHER_KITS_SQL)
  await owner.query(OTHER_KITS_SQL)
  await owner.query(`insert into pavilion_brand_kits (id, workspace_id, status, title, inputs, output_json, approved_at)
    values ('bk_pav', 'pavilion', 'approved', 'Pavilion', '{"brandName":"Pavilion"}'::jsonb, '{"growth":{"seo":{"pillars":[{"name":"Staff home"},{"name":"Memberships"}]}}}'::jsonb, now())`)
  const ok = await act({ action: 'approve', id: w.body.id, note: 'Copy and image checked.' })
  assert.equal(ok.status, 200, String(ok.body.error))
  const approved = (await owner.query(`select status, approved_by, review_note from staff_social_posts where id = $1`, [w.body.id])).rows[0]
  assert.deepEqual(approved, { status: 'scheduled', approved_by: 'rob@example.com', review_note: 'Copy and image checked.' })
  assert.equal((await owner.query(`select count(*)::int as n from staff_social_post_events where post_id = $1 and action = 'approved'`, [w.body.id])).rows[0].n, 1)
  assert.ok((await owner.query(`select count(*)::int as n from staff_desk_events where workspace_id = 'rob-referrals' and object_id = $1`, [w.body.id])).rows[0].n >= 2)

  await owner.query(`insert into staff_social_posts (id, owner_scope, account_key, network, format, caption, scheduled_at, status) values ('sp_tt', 'rob-referrals', 'tiktok', 'tiktok', 'short', 'x', now() + interval '30 days', 'held')`)
  assert.match(String((await act({ action: 'approve', id: 'sp_tt', note: 'ok' })).body.error), /hskrg\.com/)
  const yt = (await owner.query(`select id from staff_social_posts where caption like 'How AI data roles work%'`)).rows[0].id
  // Refused either way: the code repair runs first (caption), then the missing video.
  assert.match(String((await act({ action: 'approve', id: yt, note: 'ok' })).body.error), /video|Check it, then Approve again/)
})

test('PLAT-871 line 7: my gallery as rcg_staff: the label per channel, a hand pick keeps the still identity, the 90-day rule holds', { skip }, async () => {
  const gallery = async (qs: string) => ((await (await socialGallery(socialReq('GET', undefined, `/api/staff/social/gallery?${qs}`), socialEnv, q)).json()) as { items: { postId: string; label: string; pickable: boolean; url: string }[] }).items
  // The LinkedIn image post from the upload test above (scheduled for April 1) is the one still in my gallery.
  const li = (await gallery(`network=linkedin&format=image&date=${NEXT_YEAR}-04-10`))[0]!
  const src = { id: li.postId }
  const url = li.url
  assert.match(url, /rob-media\/[a-f0-9]{32}-1080x1080/)
  assert.deepEqual([li.postId, li.label, li.pickable], [src.id, 'WAIT', false])
  assert.deepEqual((await gallery(`network=facebook&format=image&date=${NEXT_YEAR}-04-10`)).filter((i) => i.url === url).map((i) => [i.label, i.pickable]), [['UNIQUE', true]])

  const base = { action: 'write', format: 'image', link: 'micro1-company', caption: 'A picture from my gallery, on another channel.', time: '09:30', mediaUrl: url, galleryPostId: src.id }
  const fb = await act({ ...base, network: 'facebook', date: `${NEXT_YEAR}-04-10` })
  assert.equal(fb.status, 200, String(fb.body.error))
  const saved = (await owner.query(`select media_urls, image_credit, status from staff_social_posts where id = $1`, [fb.body.id])).rows[0]
  assert.deepEqual([saved.media_urls, JSON.parse(saved.image_credit), saved.status], [[url], { source: 'recycled', recycledFrom: url, postId: src.id }, 'held'])
  // Too soon on the same channel: refused with the date; 90 or more days later it saves.
  const soon = await act({ ...base, network: 'linkedin', date: `${NEXT_YEAR}-05-01` })
  assert.match(String(soon.body.error), /I can use it there again from/)
  const later = await act({ ...base, network: 'linkedin', date: `${NEXT_YEAR}-09-01` })
  assert.equal(later.status, 200, String(later.body.error))
  // A picture that is not on that RCG post is refused; the gallery is pictures only.
  assert.match(String((await act({ ...base, network: 'facebook', date: `${NEXT_YEAR}-06-01`, galleryPostId: 'sp_tt' })).body.error), /not in my gallery/)
  // The recycled copy and its original are one gallery item (two uses on LinkedIn, one on Facebook).
  const again = (await gallery(`network=instagram&format=image`)).filter((i) => i.url === url)
  assert.equal(again.length, 1)
  await owner.query(`update staff_social_posts set status = 'cancelled' where id = any($1)`, [[fb.body.id, later.body.id]])
})

test('Social: Queue quick edit, cancel, Fill (PLAT-601: LinkedIn image only), accounts without tokens; nothing published', { skip }, async () => {
  const draft = (await owner.query(`select id from staff_social_posts where caption like 'No link today%' and owner_scope = 'rob-referrals'`)).rows[0].id
  const edit = await act({ action: 'edit', id: draft, caption: 'Edited from the Queue.', scheduledAt: `${NEXT_YEAR}-03-06T14:30:00.000Z` })
  assert.equal(edit.status, 200, String(edit.body.error))
  assert.match((await owner.query(`select caption from staff_social_posts where id = $1`, [draft])).rows[0].caption, /^Edited from the Queue\./)
  assert.equal((await act({ action: 'cancel', id: draft })).status, 200)
  assert.equal((await owner.query(`select status from staff_social_posts where id = $1`, [draft])).rows[0].status, 'cancelled')
  const before = (await owner.query(`select count(*)::int as n from staff_social_posts where owner_scope = 'rob-referrals' and status = 'held'`)).rows[0].n
  const fill = await act({ action: 'fill', mode: 'mix', weeks: 2 })
  assert.equal(fill.status, 200, String(fill.body.error))
  const after = (await owner.query(`select count(*)::int as n from staff_social_posts where owner_scope = 'rob-referrals' and status = 'held'`)).rows[0].n
  assert.equal(after - before, fill.body.drafted)
  assert.ok(Number(fill.body.drafted) > 0)
  const formats = (await owner.query(`select distinct network, format from staff_social_posts where owner_scope = 'rob-referrals' and source_ref like 'fill-%'`)).rows
  assert.ok(formats.length > 0 && formats.every((r) => r.network !== 'linkedin' || r.format === 'image'), JSON.stringify(formats))
  const accounts = (await (await socialGet(socialReq('GET', undefined, '/api/staff/social?view=accounts'), socialEnv, q)).json()) as { accounts: { channel: string; account?: unknown }[] }
  assert.ok(accounts.accounts.find((a) => a.channel === 'linkedin')?.account)
  assert.doesNotMatch(JSON.stringify(accounts), /TOKEN-CIPHERTEXT/)
  const statuses = (await owner.query(`select distinct status from staff_social_posts where owner_scope = 'rob-referrals'`)).rows.map((r) => r.status).sort()
  assert.ok(statuses.every((s) => ['cancelled', 'held', 'scheduled'].includes(s)), `nothing publishes: ${statuses}`)
  assert.equal(await code(q(`delete from rcg.social_posts`)), '42501')
})

// ---- PLAT-554: the Brand kit desk on the rcg_staff role (hand entry, upload, approve) ----

const brandReq = (method: string, body?: unknown, path = '/api/staff/brand') => socialReq(method, body, path)
const brand = async (body: Record<string, unknown>) => {
  const r = await brandPost(brandReq('POST', body), socialEnv, q)
  return { status: r.status, body: (await r.json()) as Record<string, unknown> & { kit?: { id: string; status: string; workspaceId: string; inputs: Record<string, unknown>; outputJson: Record<string, unknown> | null } } }
}

test('PLAT-554 SQL: the versions view file dry-runs (rolled back) and lists one new grant', { skip }, async () => {
  assert.deepEqual(
    (parseGrants(BRAND_VERSIONS_SQL) as { object: string; rights: string; rows: string }[]).map((g) => `${g.object}: ${g.rights}: ${g.rows}`),
    ["rcg.brand_kit_versions: select, insert: workspace_id = 'rob-referrals' (view over pavilion_brand_kit_versions)"],
  )
  // rcg_staff already exists here, so the versions file is dry-run on top of it, then rolled back.
  const client = new pg.Client({ connectionString: withDb(admin, DB) })
  await client.connect()
  try {
    await client.query('begin')
    await client.query(BRAND_VERSIONS_SQL.replace(/^\s*begin;\s*$/gm, '').replace(/^\s*commit;\s*$/gm, ''))
    assert.equal((await client.query(`select has_table_privilege('rcg_staff', 'rcg.brand_kit_versions', 'insert') as ok`)).rows[0].ok, true)
    assert.equal((await client.query(`select has_table_privilege('rcg_staff', 'rcg.brand_kit_versions', 'update') as ok`)).rows[0].ok, false)
    await client.query('rollback')
  } finally {
    await client.end()
  }
  assert.equal((await owner.query(`select count(*)::int as n from pg_views where schemaname = 'rcg' and viewname = 'brand_kit_versions'`)).rows[0].n, 0)
})

test('PLAT-554: Brand kit hand entry, Fields, approve as rcg_staff; rob-referrals only; no AI', { skip }, async () => {
  const list = (await (await brandGet(brandReq('GET'), socialEnv, q)).json()) as { kits: { id: string }[] }
  assert.deepEqual(list.kits.map((k) => k.id), ['bk_rcg'])
  assert.equal((await brandGet(brandReq('GET', undefined, '/api/staff/brand?workspaceId=br'), socialEnv, q)).status, 400)

  // Another workspace in the body is refused and nothing is written there.
  const brBefore = (await owner.query(`select count(*)::int as n from pavilion_brand_kits where workspace_id <> 'rob-referrals'`)).rows[0].n
  const wrong = await brand({ action: 'create', workspaceId: 'br', inputs: { brandName: 'Not RCG', pitch: '', competitors: [] } })
  assert.equal(wrong.status, 400)
  assert.equal(await code(q(`update rcg.brand_kits set title = 'x' where id = 'bk_br'`)), 'ok')
  assert.equal((await owner.query(`select title from pavilion_brand_kits where id = 'bk_br'`)).rows[0].title, 'BR kit', 'the BR row is invisible to the role')

  const step = await brand({ action: 'step', inputs: { brandName: 'RCG', pitch: 'x', competitors: [] } })
  // PLAT-871 line 10b: no key in this run, so the writer says what is missing and writes nothing.
  assert.equal(step.status, 503)
  assert.ok(String(step.body.error).startsWith(RCG_BRAND_WRITER_OFF))
  assert.match(String(step.body.error), /OPENAI_API_KEY is not set/)

  const created = await brand({ action: 'create', inputs: { brandName: 'Robert C. Gregory', websiteUrl: 'https://robertcgregory.com', pitch: 'Referrals for AI data work.', competitors: [] } })
  assert.equal(created.status, 200, String(created.body.error))
  const kit = created.body.kit!
  assert.deepEqual([kit.workspaceId, kit.status], ['rob-referrals', 'draft'])
  assert.equal((await brand({ action: 'approve', kitId: kit.id })).status, 409, 'nothing to approve before Fields')

  const fields = await brand({
    action: 'fields',
    kitId: kit.id,
    fields: {
      positioning: { statement: 'Rob connects teams with paid AI data projects.', uvp: 'Real roles, disclosed referrals.' },
      // The kit preflight's required fields (vendored @hskrg/brand-kit 1.4.26): ICP summary and a tone keyword.
      icpSummary: 'People looking for paid AI data work',
      toneKeywords: ['plain'],
      voice: { dos: ['Plain words'], donts: ['Hype'], examples: ['Project roles are open this week.'] },
      generation: { audience: 'People looking for AI data work', proof: ['Referral partner since 2024'], bannedTerms: ['guaranteed income'] },
    },
  })
  assert.equal(fields.status, 200, String(fields.body.error))
  assert.equal(fields.body.warning, RCG_BRAND_VERSIONS_MISSING, 'versions view not applied yet: saved, with a plain note')
  assert.equal(fields.body.kit!.status, 'refining')

  // Apply the versions view (as Rob would), twice to prove it is idempotent. Snapshots then land.
  await owner.query(BRAND_VERSIONS_SQL)
  await owner.query(BRAND_VERSIONS_SQL)
  // PLAT-936: the other-brands view (applied in the Social test) is select-only, approved kits of other
  // workspaces only (the draft BR kit and RCG's own kit are not in it).
  assert.equal((await owner.query(`select count(*)::int as n from pg_views where schemaname = 'rcg' and viewname = 'other_brand_kits'`)).rows[0].n, 1, 'rcg.other_brand_kits is applied')
  assert.deepEqual((await q(`select workspace_id, status from rcg.other_brand_kits order by workspace_id`)).rows, [{ workspace_id: 'pavilion', status: 'approved' }])
  assert.ok(['42501', '55000'].includes(await code(q(`update rcg.other_brand_kits set title = 'x'`))), 'refused (no right; the view is not updatable)')
  assert.ok(['42501', '55000'].includes(await code(q(`delete from rcg.other_brand_kits`))), 'refused (no right; the view is not updatable)')
  // A registry read failure refuses the kit (fail closed): no select right, then Approve answers 422.
  await owner.query(`revoke select on rcg.other_brand_kits from rcg_staff`)
  const closed = await brand({ action: 'approve', kitId: kit.id })
  assert.equal(closed.status, 422)
  assert.match(String(closed.body.error), /other brands' kits could not be read \(permission denied/)
  assert.notEqual((await owner.query(`select status from pavilion_brand_kits where id = $1`, [kit.id])).rows[0].status, 'approved')
  await owner.query(`grant select on rcg.other_brand_kits to rcg_staff`)
  const approved = await brand({ action: 'approve', kitId: kit.id })
  assert.equal(approved.status, 200, String(approved.body.error))
  assert.equal(approved.body.warning, undefined)
  assert.equal(approved.body.kit!.status, 'approved')
  assert.equal((await activeBrandKit(q))?.id, kit.id)
  const row = (await owner.query(`select workspace_id, status, approved_at is not null as approved, output_json->'generation'->>'audience' as audience from pavilion_brand_kits where id = $1`, [kit.id])).rows[0]
  assert.deepEqual(row, { workspace_id: 'rob-referrals', status: 'approved', approved: true, audience: 'People looking for AI data work' })
  const versions = (await owner.query(`select workspace_id, note, created_by from pavilion_brand_kit_versions where kit_id = $1`, [kit.id])).rows
  assert.deepEqual(versions, [{ workspace_id: 'rob-referrals', note: 'approved', created_by: 'rob@example.com' }])

  // Edits keep the kit approved (same rule as every brand).
  const edit = await brand({ action: 'fields', kitId: kit.id, fields: { toneKeywords: ['plain', 'direct'] } })
  assert.equal(edit.body.kit!.status, 'approved')

  // The versions view: rob-referrals only, select and insert only.
  assert.equal(await code(q(`select * from public.pavilion_brand_kit_versions`)), '42501')
  assert.equal(await code(q(`insert into rcg.brand_kit_versions (id, kit_id, workspace_id, status) values ('v_bad', 'bk_br', 'br', 'approved')`)), '44000')
  assert.equal(await code(q(`update rcg.brand_kit_versions set note = 'x'`)), '42501')
  assert.equal(await code(q(`delete from rcg.brand_kit_versions`)), '42501')
  assert.equal(await code(q(`delete from rcg.brand_kits`)), '42501')
  assert.equal((await owner.query(`select count(*)::int as n from pavilion_brand_kits where workspace_id <> 'rob-referrals'`)).rows[0].n, brBefore)
})

test('PLAT-554: logo upload goes to R2 (rob-referrals-media/), sets the kit logo, and can be taken off the list', { skip }, async () => {
  const kitId = (await owner.query(`select id from pavilion_brand_kits where workspace_id = 'rob-referrals' and status = 'approved' limit 1`)).rows[0].id
  const sharp = (await import('sharp')).default
  const png = await sharp({ create: { width: 600, height: 300, channels: 4, background: '#1a2744' } }).png().toBuffer()
  const uploadId = 'c'.repeat(32)
  const part = await brandAsset(brandReq('POST', new Uint8Array(png), `/api/staff/brand/asset?uploadId=${uploadId}&part=0`), socialEnv, q, r2.cfg as never)
  assert.equal(part.status, 200)
  const wrong = await brandAsset(brandReq('POST', { workspaceId: 'br', kitId, uploadId, parts: 1 }, '/api/staff/brand/asset'), socialEnv, q, r2.cfg as never)
  assert.equal(wrong.status, 400)
  const none = await brandAsset(brandReq('POST', { kitId: 'bk_br', uploadId, parts: 1 }, '/api/staff/brand/asset'), socialEnv, q, r2.cfg as never)
  assert.equal(none.status, 404, 'a BR kit id is not found for RCG')
  const done = await brandAsset(brandReq('POST', { kitId, uploadId, parts: 1, label: 'Primary logo', useAsLogo: true }, '/api/staff/brand/asset'), socialEnv, q, r2.cfg as never)
  const body = (await done.json()) as { asset: { url: string; label: string; kind: string }; kit: { status: string; inputs: { assets: { url: string }[] }; outputJson: { generation: { logoUrl: string; audience: string } } } }
  assert.equal(done.status, 200, JSON.stringify(body))
  assert.match(body.asset.url, /^https:\/\/platform\.hskrg\.com\/api\/rob-media\/[a-f0-9]{32}-600x300/)
  assert.deepEqual([body.asset.label, body.asset.kind], ['Primary logo', 'image'])
  assert.equal(body.kit.outputJson.generation.logoUrl, body.asset.url)
  assert.equal(body.kit.outputJson.generation.audience, 'People looking for AI data work', 'other generation fields are kept')
  assert.equal(body.kit.status, 'approved')
  assert.deepEqual(body.kit.inputs.assets.map((a) => a.url), [body.asset.url])
  assert.ok([...r2.objects.keys()].some((k) => k.startsWith('rob-referrals-media/') && body.asset.url.endsWith(k.slice('rob-referrals-media/'.length))))
  assert.ok(![...r2.objects.keys()].some((k) => k.includes('/tmp/')), 'upload parts are removed')

  const removed = await brand({ action: 'asset-remove', kitId, url: body.asset.url })
  assert.equal(removed.status, 200)
  assert.deepEqual(removed.body.kit!.inputs.assets, [])
})

test('PLAT-538 SQL: the programs file dry-runs (rolled back); creators and per-job links work as rcg_staff', { skip }, async () => {
  assert.deepEqual(
    (parseGrants(PROGRAMS_SQL) as { object: string; rights: string }[]).map((g) => `${g.object}: ${g.rights}`),
    ['staff_referral_job_links: select, insert, update'],
  )
  const programBefore = (await owner.query(`select program from staff_referral_prospects where id = 'rp_1'`)).rows[0].program
  const client = new pg.Client({ connectionString: withDb(admin, DB) })
  await client.connect()
  const cq: Query = async (text, params = []) => client.query(text, params as unknown[]) as unknown as { rows: Record<string, unknown>[] }
  try {
    await client.query('begin')
    // Before the file: a creator row is refused by the old check.
    await client.query('savepoint before_file')
    const creator = { poolType: 'creator' as const, program: 'sideshift', companyName: 'Jo Creates', email: 'jo@jocreates.test', emailSourceUrl: 'https://jocreates.test/contact', country: 'US' }
    assert.match(String((await writeContact(cq, creator, 'verified', 'rp_c0')).error), /creator pool is not set up/)
    await client.query('rollback to savepoint before_file')
    await client.query(PROGRAMS_SQL.replace(/^\s*begin;\s*$/gm, '').replace(/^\s*commit;\s*$/gm, ''))
    await client.query('set local role rcg_staff')
    const w = await writeContact(cq, creator, 'verified', 'rp_c1')
    assert.equal(w.action, 'inserted', String(w.error))
    const saved = await saveJobLink(cq, 'rob@example.com', { program: 'alignerr', jobTitle: 'Senior SWE AI Evaluation', url: 'https://example.test/job/1?ref=rob' })
    assert.ok(saved.ok)
    const again = await saveJobLink(cq, 'rob@example.com', { program: 'alignerr', jobTitle: 'Senior SWE AI Evaluation and Benchmarks', url: 'https://example.test/job/1?ref=rob' })
    assert.ok(again.ok)
    const links = await listJobLinks(cq)
    assert.deepEqual([links.ready, links.links.length, links.links[0].jobTitle], [true, 1, 'Senior SWE AI Evaluation and Benchmarks'])
    assert.equal((await saveJobLink(cq, 'rob@example.com', { program: 'mercor', jobTitle: 'X job', url: 'https://example.test/m' })).ok, false)
    const target = programBefore === 'video_data' ? 'defunct_data' : 'video_data'
    const moved = await assignProspectsProgram(cq, ['rp_1', 'rp_c1'], 'company', target)
    assert.deepEqual(moved, { ok: true, moved: ['rp_1'] })
    await client.query('savepoint no_delete')
    assert.equal(await code(client.query(`delete from staff_referral_job_links`)), '42501')
    await client.query('rollback to savepoint no_delete')
    await client.query('rollback')
  } finally {
    await client.end()
  }
  assert.equal((await owner.query(`select to_regclass('public.staff_referral_job_links') as t`)).rows[0].t, null, 'rolled back')
  assert.equal((await owner.query(`select program from staff_referral_prospects where id = 'rp_1'`)).rows[0].program, programBefore)
})
