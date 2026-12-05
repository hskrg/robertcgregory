/**
 * PLAT-871 line 8, real Postgres: db/plat-871-rcg-newsletter.sql applied to a throwaway database,
 * then the nurture store and API run as rcg_staff. Proves every statement works with only select,
 * insert and update (no DELETE), that readiness says what is missing before the migration, and
 * that the dry-run script passes.
 *
 * Runs only when TEST_DATABASE_URL is a local superuser URL. Creates database rcg_newsletter_it
 * and (if missing) role rcg_staff, and drops the database at the end.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { skipUnlessSafeTestDb, testDatabaseUrl } from '@/lib/test/safe-test-db'
import pg from 'pg'
import { NextRequest } from 'next/server'
import type { Query } from './data/query'
import { newsletterGet, newsletterPost } from './newsletter-api'
import {
  bulkSubscribers,
  campaignSendState,
  createCampaign,
  exportSubscribersCsv,
  findSubscriberByEmail,
  getCampaignMetrics,
  getOverview,
  getSubscriberDripProgress,
  getSubscriberEvents,
  importSubscribers,
  listCampaigns,
  listSubscribers,
  loadCampaignSteps,
  newsletterReadiness,
  recordEvent,
  saveCampaign,
  setSubscriberStatus,
  unsubscribeEmail,
} from './newsletter/store'
import { SESSION_COOKIE, signSession } from './session'
// @ts-expect-error plain ESM script without types
import { dryRun, passed } from '../../scripts/plat-871-newsletter-dry-run.mjs'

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
const DB = 'rcg_newsletter_it'
const SQL = readFileSync(join(import.meta.dirname, '..', '..', 'db', 'plat-871-rcg-newsletter.sql'), 'utf8')
const withDb = (u: string, db: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  return x.toString()
}
const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const mailEnv = { ...env, RESEND_API_KEY: 're_test_12345678', RCG_NEWSLETTER_FROM: 'Rob Gregory <rob@mail.example.com>', NEWSLETTER_TRACK_SECRET: 't'.repeat(24), RCG_NEWSLETTER_POSTAL_ADDRESS: '1 Main St, Town, ST 00000', RESEND_WEBHOOK_SECRET: 'whsec_12345678', CRON_SECRET: 'c'.repeat(16) }
const post = (body: unknown) =>
  new NextRequest('https://robertcgregory.com/api/staff/newsletter', { method: 'POST', headers: { cookie: `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}` }, body: JSON.stringify(body) })
const get = () => new NextRequest('https://robertcgregory.com/api/staff/newsletter', { headers: { cookie: `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}` } })
const GOOD = 'Hi {{first_name|there}},\n\nI help founders find the right operators for their projects. Here is how I work, and what I look at first when a new project lands on my desk. I keep these notes short so you can read them in a minute.\n\nRob'

test('PLAT-871: the nurture store and API work as rcg_staff on the real tables, before and after the migration', { skip }, async () => {
  const owner = new pg.Client({ connectionString: admin })
  await owner.connect()
  await owner.query(`drop database if exists ${DB}`)
  await owner.query(`create database ${DB}`)
  const db = new pg.Client({ connectionString: withDb(admin, DB) })
  await db.connect()
  try {
    if (!(await db.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)).rowCount) await db.query('create role rcg_staff nologin')
    await db.query('create schema rcg; grant usage on schema rcg to rcg_staff')
    assert.equal(passed(await dryRun(withDb(admin, DB))), true)
    await db.query('set role rcg_staff')
    const q: Query = async (text, params = []) => db.query(text, params as unknown[]) as unknown as { rows: Record<string, unknown>[] }

    const before = await newsletterReadiness(q)
    assert.equal(before.ready, false)
    assert.match(before.missing[0]!, /rcg\.newsletter_campaigns, .*do not exist yet/)
    assert.equal((await newsletterPost(post({ action: 'create', name: 'Welcome' }), env, q)).status, 503)

    await db.query('reset role')
    await db.query(SQL.replace(/^\s*--.*$/gm, ''))
    await db.query('set role rcg_staff')
    assert.deepEqual(await newsletterReadiness(q), { ready: true, missing: [] })

    // Sequences: create, save steps, take a step out (a stamp), put one back.
    const made = await createCampaign(q, 'Welcome series')
    assert.deepEqual(made, { id: 'welcome_series' })
    assert.deepEqual(await createCampaign(q, 'Welcome series'), { error: 'A sequence with that name already exists.' })
    const three = [0, 2, 5].map((waitDays, i) => ({ stepIndex: i, waitDays, subject: `Email ${i + 1}`, body: GOOD }))
    assert.deepEqual(await saveCampaign(q, { id: 'welcome_series', name: 'Welcome series', status: 'draft', downloadPath: '', steps: three }), { ok: true })
    assert.equal((await loadCampaignSteps(q, 'welcome_series')).length, 3)
    await saveCampaign(q, { id: 'welcome_series', name: 'Welcome', status: 'draft', downloadPath: '/about', steps: three.slice(0, 2) })
    assert.equal((await loadCampaignSteps(q, 'welcome_series')).length, 2)
    assert.equal((await db.query(`select count(*)::int as n from rcg.newsletter_drip_steps where campaign_id = 'welcome_series'`)).rows[0].n, 3, 'the removed step is kept')
    await saveCampaign(q, { id: 'welcome_series', name: 'Welcome', status: 'draft', downloadPath: '/about', steps: three })
    assert.equal((await loadCampaignSteps(q, 'welcome_series')).length, 3)
    assert.deepEqual(await saveCampaign(q, { id: 'nope', name: 'x', status: 'draft', downloadPath: '', steps: three }), { error: 'Sequence not found.' })
    assert.deepEqual(await saveCampaign(q, { id: 'welcome_series', name: 'x', status: 'draft', downloadPath: 'javascript:1', steps: three }), { error: 'Download path must start with / or https.' })
    assert.deepEqual(await campaignSendState(q, 'welcome_series'), { active: false, downloadPath: '/about' })

    // Subscribers: import, no drip is scheduled, bad rows are skipped.
    const imported = await importSubscribers(q, { campaignId: 'welcome_series', csv: 'email,first name,status\nann@example.com,Ann,\nBOB@example.com,Bob,unsubscribed\nnot-an-address,X,\nann@example.com,Again,\ncat@example.com,Cat,', by: 'rob@example.com' })
    assert.deepEqual(imported, { imported: 3, skipped: 1 }) // the shared CSV mapper drops the row that is not an address
    assert.deepEqual(await importSubscribers(q, { campaignId: 'missing', csv: 'email\na@b.co' }), { error: 'Pick a sequence to import into.' })
    assert.equal((await db.query(`select count(*)::int as n from rcg.newsletter_optins where next_drip_at is not null`)).rows[0].n, 0, 'an import schedules nothing')
    const list = await listSubscribers(q, {})
    assert.equal(list.total, 3)
    const ann = (await findSubscriberByEmail(q, 'ANN@example.com', 'welcome_series'))!
    const bob = (await findSubscriberByEmail(q, 'bob@example.com'))!
    assert.equal(bob.status, 'unsubscribed')
    assert.ok(ann.consent_at)

    // Events: one sent per key; opens and clicks count; the events table is append-only.
    const key = `sent:${ann.id}:welcome_series:0`
    assert.equal((await recordEvent(q, { subscriberId: ann.id, campaignId: 'welcome_series', stepIndex: 0, eventType: 'sent', dedupeKey: key })).created, true)
    assert.equal((await recordEvent(q, { subscriberId: ann.id, campaignId: 'welcome_series', stepIndex: 0, eventType: 'sent', dedupeKey: key })).created, false)
    await recordEvent(q, { subscriberId: ann.id, campaignId: 'welcome_series', stepIndex: 0, eventType: 'opened', dedupeKey: `open:${ann.id}:welcome_series:0` })
    await recordEvent(q, { subscriberId: ann.id, campaignId: 'welcome_series', stepIndex: 0, eventType: 'clicked', metadata: { url: 'https://robertcgregory.com/about' } })
    assert.equal((await getSubscriberEvents(q, ann.id)).length, 3)
    const metrics = await getCampaignMetrics(q, 'welcome_series')
    assert.equal(metrics.steps[0]!.sent, 1)
    assert.equal(metrics.steps[0]!.opened, 1)
    assert.equal(metrics.steps[0]!.linkClicks[0]!.url, 'https://robertcgregory.com/about')
    const progress = (await getSubscriberDripProgress(q, ann.id))!
    assert.equal(progress.totalSteps, 3)
    assert.equal(progress.history[0]!.status, 'clicked')
    const overview = await getOverview(q)
    assert.equal(overview.totalSubscribers, 3)
    assert.equal(overview.daily.length, 14)
    assert.equal((await listCampaigns(q, 'rob@mail.example.com'))[0]!.subscriberCount, 3)

    // Delete is a stamp: the row leaves the desk, keeps its status, and a suppressed address never comes back.
    assert.deepEqual(await bulkSubscribers(q, { ids: [ann.id, bob.id, 'x; drop table'], action: 'delete' }), { affected: 2 })
    assert.equal((await listSubscribers(q, {})).total, 1)
    assert.equal((await db.query(`select count(*)::int as n from rcg.newsletter_optins`)).rows[0].n, 3, 'no row was deleted')
    assert.deepEqual(await importSubscribers(q, { campaignId: 'welcome_series', csv: 'email\nann@example.com\nbob@example.com' }), { imported: 1, skipped: 1 })
    assert.equal((await findSubscriberByEmail(q, 'bob@example.com'))!.deleted_at != null, true)
    assert.equal((await listSubscribers(q, {})).total, 2)
    // Resubscribe never lifts a bounce; unsubscribe is for the address.
    const cat = (await findSubscriberByEmail(q, 'cat@example.com'))!
    await setSubscriberStatus(q, cat.id, 'bounced')
    assert.deepEqual(await bulkSubscribers(q, { ids: [cat.id], action: 'resubscribe' }), { affected: 0 })
    assert.equal(await unsubscribeEmail(q, 'ANN@example.com'), 1)
    assert.deepEqual(await bulkSubscribers(q, { ids: [ann.id], action: 'resubscribe' }), { affected: 1 })
    assert.match(await exportSubscribersCsv(q, {}), /ann@example\.com/)

    // API: GET is ready; Save as active is refused until mail can send, then runs the checklist.
    const state = await (await newsletterGet(get(), env, q)).json()
    assert.equal(state.ready, true)
    assert.equal(state.mailReady, false)
    assert.equal(state.campaigns[0].id, 'welcome_series')
    assert.equal(state.overview.meters.length, 2)
    const steps = three.map((s) => ({ subject: s.subject, body: s.body, waitDays: s.waitDays }))
    const noMail = await newsletterPost(post({ action: 'save', id: 'welcome_series', name: 'Welcome', status: 'active', steps }), env, q)
    assert.equal(noMail.status, 409)
    assert.match((await noMail.json()).error, /I can't start this sequence yet\. .*RESEND_API_KEY is not set/)
    assert.equal((await campaignSendState(q, 'welcome_series')).active, false)
    const offline = (async () => new Response('', { status: 200 })) as typeof fetch
    const we = steps.map((s, i) => (i === 1 ? { ...s, body: 'Hi there,\n\nWe help founders and our team will reach out to you about what we do for projects like yours. We keep these short so they are easy to read in a minute or two.\n\nRob' } : s))
    const blocked = await newsletterPost(post({ action: 'save', id: 'welcome_series', name: 'Welcome', status: 'active', steps: we.map((s) => ({ ...s, subject: 'What we do — for you' })) }), mailEnv, q, { mailBuilt: true, fetch: offline })
    const started = await newsletterPost(post({ action: 'save', id: 'welcome_series', name: 'Welcome', status: 'active', steps }), mailEnv, q, { mailBuilt: true, fetch: offline })
    assert.equal(started.status, 200, JSON.stringify(await started.clone().json()))
    assert.equal((await campaignSendState(q, 'welcome_series')).active, true)
    assert.equal((await db.query(`select started_by from rcg.newsletter_campaigns where id = 'welcome_series'`)).rows[0].started_by, 'rob@example.com')
    // The checklist either repairs "we" copy in code or refuses it; it never saves it as written.
    if (blocked.status === 200) assert.ok(!(await loadCampaignSteps(q, 'welcome_series')).some((s) => /\bWe help\b/.test(s.body)))
    else assert.match((await blocked.json()).error, /^Preflight blocks this sequence/)
    assert.equal((await newsletterPost(post({ action: 'bulkSubscribers', bulkAction: 'explode', ids: [] }), env, q)).status, 400)
    assert.equal((await newsletterPost(post({ action: 'nope' }), env, q)).status, 400)
  } finally {
    await db.end().catch(() => {})
    await owner.query(`drop database if exists ${DB}`).catch(() => {})
    await owner.end()
  }
})
