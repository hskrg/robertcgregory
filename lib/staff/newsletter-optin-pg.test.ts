/**
 * PLAT-871, real Postgres: the public sign-up, my welcome sequence and Send test to me run as
 * rcg_staff on the migrated tables, with Resend replaced by a recorder. Proves:
 *   - a sign-up works before any sequence exists: the welcome sequence is made as a DRAFT, the
 *     person is stored subscribed with the consent they saw, and nothing is sent;
 *   - a second sign-up with the same address answers the same and stores nothing new; a suppressed
 *     address is not put back; a filled honeypot stores nothing;
 *   - Start my welcome sequence never activates and never changes a sequence that is there;
 *   - my press on Save as active starts the people waiting; after that a new sign-up gets the
 *     first email right away, once;
 *   - Send test to me goes to my own address only, makes no subscriber, and is logged as
 *     test_sent once db/plat-871-rcg-newsletter-test-events.sql is applied (before it: sent, not logged);
 *   - no statement needs DELETE.
 *
 * Runs only when TEST_DATABASE_URL is a local superuser URL (database rcg_newsletter_optin_it).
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
import { OPTIN_CONSENT_TEXT, OPTIN_THANKS, createRateLimiter, optInPost } from './newsletter/optin'
import { makeSendTestToMeAction } from './newsletter/public-api'
import { sendDueNurtureEmails, sendTestToOwner } from './newsletter/send'
import { UPDATES_SEQUENCE_ID, WELCOME_STARTER_STEPS, ensureUpdatesSequence, startWelcomeAction, startWelcomeSequence } from './newsletter/starter'
import { SESSION_COOKIE, signSession } from './session'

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
const DB = 'rcg_newsletter_optin_it'
const root = join(import.meta.dirname, '..', '..')
const SQL = readFileSync(join(root, 'db', 'plat-871-rcg-newsletter.sql'), 'utf8')
const TEST_EVENTS_SQL = readFileSync(join(root, 'db', 'plat-871-rcg-newsletter-test-events.sql'), 'utf8')
const withDb = (u: string, db: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  return x.toString()
}
const OWNER = 'rob@example.com'
const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: OWNER, RESEND_API_KEY: 're_test_12345678', RCG_NEWSLETTER_FROM: 'Rob Gregory <rob@mail.example.com>', NEWSLETTER_TRACK_SECRET: 't'.repeat(24), RCG_NEWSLETTER_POSTAL_ADDRESS: '1 Main St, Town, ST 00000', RESEND_WEBHOOK_SECRET: 'whsec_dGVzdA==', CRON_SECRET: 'c'.repeat(16) }
const cookie = () => `${SESSION_COOKIE}=${signSession(OWNER, Date.now(), env)}`
const staff = (body: unknown) => new NextRequest('https://robertcgregory.com/api/staff/newsletter', { method: 'POST', headers: { cookie: cookie() }, body: JSON.stringify(body) })
const signup = (body: Record<string, unknown>, ip = '203.0.113.9') =>
  new NextRequest('https://robertcgregory.com/api/newsletter/optin', { method: 'POST', headers: { origin: 'https://robertcgregory.com', 'content-type': 'application/json', 'x-forwarded-for': ip }, body: JSON.stringify({ source: 'site_footer', page: '/', company: '', ...body }) })

type Sent = { to: string[]; subject: string; text: string; html: string; headers: Record<string, string>; from: string }

test('PLAT-871: sign-ups wait in a draft, start on my press, and Send test to me reaches only me', { skip }, async () => {
  const owner = new pg.Client({ connectionString: admin })
  await owner.connect()
  await owner.query(`drop database if exists ${DB}`)
  await owner.query(`create database ${DB}`)
  const db = new pg.Client({ connectionString: withDb(admin, DB) })
  await db.connect()
  try {
    if (!(await db.query(`select 1 from pg_roles where rolname = 'rcg_staff'`)).rowCount) await db.query('create role rcg_staff nologin')
    await db.query('create schema rcg; grant usage on schema rcg to rcg_staff')
    await db.query(SQL.replace(/^\s*--.*$/gm, ''))
    await db.query('set role rcg_staff')
    const statements: string[] = []
    const q: Query = async (text, params = []) => {
      statements.push(text)
      return db.query(text, params as unknown[]) as unknown as { rows: Record<string, unknown>[] }
    }
    const outbox: Sent[] = []
    const fake = (async (url: string | URL | Request, init?: RequestInit) => {
      if (String(url) !== 'https://api.resend.com/emails') return new Response('', { status: 200 })
      outbox.push(JSON.parse(String(init?.body)))
      return new Response(JSON.stringify({ id: `re_${outbox.length}` }), { status: 200 })
    }) as typeof fetch
    const deps = { fetch: fake, alert: () => {}, limiter: createRateLimiter({ max: 100, windowMs: 60_000 }) }
    const rows = async (sql: string, params: unknown[] = []) => (await db.query(sql, params)).rows
    const campaign = async () => (await rows(`select status, name, started_at from rcg.newsletter_campaigns where id = $1`, [UPDATES_SEQUENCE_ID]))[0]

    // 1. The desk is empty. A filled honeypot gets the same thanks and nothing is stored, not even a sequence.
    const bot = await optInPost(signup({ email: 'bot@example.com', company: 'Acme' }), env, q, deps)
    assert.deepEqual([bot.status, await bot.json()], [200, { ok: true, message: OPTIN_THANKS }])
    assert.equal((await rows(`select count(*)::int as n from rcg.newsletter_campaigns`))[0].n, 0)
    assert.equal((await rows(`select count(*)::int as n from rcg.newsletter_optins`))[0].n, 0)

    // 2. The first real sign-up, before I have any sequence: stored, consent on file, waiting. Nothing sent.
    const first = await optInPost(signup({ email: ' Ann@Example.com ', firstName: 'Ann', source: 'blog_post', page: '/blog/my-first-guide' }), env, q, deps)
    assert.deepEqual([first.status, await first.json()], [200, { ok: true, message: OPTIN_THANKS }])
    const ann = (await rows(`select * from rcg.newsletter_optins where email = 'ann@example.com'`))[0]
    assert.equal(ann.lead_magnet, UPDATES_SEQUENCE_ID)
    assert.equal(ann.status, 'subscribed')
    assert.equal(ann.first_name, 'Ann')
    assert.equal(ann.consent_type, 'express')
    assert.equal(ann.consent_text, OPTIN_CONSENT_TEXT)
    assert.ok(ann.consent_at instanceof Date)
    assert.equal(ann.source_url, 'https://robertcgregory.com/blog/my-first-guide')
    assert.equal(ann.opt_in_source, 'blog_post')
    assert.equal(ann.source, 'blog_post')
    assert.equal(ann.double_opt_in, false)
    assert.deepEqual([ann.drip_step, ann.next_drip_at], [0, null], 'waiting: not scheduled')
    const made = await campaign()
    assert.deepEqual([made.status, made.name, made.started_at], ['draft', 'Welcome', null], 'the sequence it waits in is a draft')
    assert.equal((await rows(`select count(*)::int as n from rcg.newsletter_drip_steps where campaign_id = $1`, [UPDATES_SEQUENCE_ID]))[0].n, WELCOME_STARTER_STEPS.length)
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 0 })
    assert.equal(outbox.length, 0)

    // 3. The same address again (any casing, another page): the same answer, no second row, consent unchanged.
    const again = await optInPost(signup({ email: 'ANN@example.com', firstName: 'Annie', source: 'site_footer', page: '/about' }), env, q, deps)
    assert.deepEqual([again.status, await again.json()], [200, { ok: true, message: OPTIN_THANKS }])
    const annRows = await rows(`select first_name, opt_in_source, source_url, consent_at from rcg.newsletter_optins where lower(email) = 'ann@example.com'`)
    assert.equal(annRows.length, 1)
    assert.deepEqual([annRows[0].first_name, annRows[0].opt_in_source, annRows[0].source_url], ['Ann', 'blog_post', 'https://robertcgregory.com/blog/my-first-guide'])
    assert.equal(annRows[0].consent_at.getTime(), ann.consent_at.getTime())
    // Two presses at once: still one row.
    const twice = await Promise.all([optInPost(signup({ email: 'bea@example.com' }), env, q, deps), optInPost(signup({ email: 'bea@example.com' }), env, q, deps)])
    assert.deepEqual(twice.map((r) => r.status), [200, 200])
    assert.equal((await rows(`select count(*)::int as n from rcg.newsletter_optins where email = 'bea@example.com'`))[0].n, 1)

    // 4. An address that unsubscribed is never put back by the form.
    await db.query(`update rcg.newsletter_optins set status = 'unsubscribed', unsubscribed_at = now() where email = 'bea@example.com'`)
    assert.equal((await optInPost(signup({ email: 'bea@example.com' }), env, q, deps)).status, 200)
    assert.equal((await rows(`select status from rcg.newsletter_optins where email = 'bea@example.com'`))[0].status, 'unsubscribed')

    // 5. Start my welcome sequence: it is already there (the sign-up made it), so nothing changes and it stays a draft.
    const pressed = await (await startWelcomeAction({ body: {}, q, env, email: OWNER, req: staff({}) })).json()
    assert.deepEqual([pressed.ok, pressed.created, pressed.id], [true, false, UPDATES_SEQUENCE_ID])
    assert.equal((await campaign()).status, 'draft')
    // Through the Staff route too, and with a writer key: still no change and never active.
    const viaRoute = await newsletterPost(staff({ action: 'startWelcome' }), { ...env, OPENAI_API_KEY: 'sk-test' }, q, { actions: { startWelcome: startWelcomeAction } })
    assert.equal(viaRoute.status, 200)
    assert.equal((await campaign()).status, 'draft')

    // 6. The desk shows where sign-ups came from and who is waiting.
    const desk = await (await newsletterGet(new NextRequest('https://robertcgregory.com/api/staff/newsletter', { headers: { cookie: cookie() } }), env, q)).json()
    assert.equal(desk.me, OWNER)
    assert.deepEqual(desk.signups.sources, [{ source: 'blog_post', count: 1 }, { source: 'site_footer', count: 1 }])
    assert.deepEqual([desk.signups.waiting, desk.signups.waitingForStart, desk.signups.lastTest], [1, 1, null])

    // 7. Send test to me, before the events migration: it goes to my address only, and says it is not logged.
    const optinsBefore = (await rows(`select count(*)::int as n from rcg.newsletter_optins`))[0].n
    // Any other address in the request is ignored: the action sends to the session's owner.
    const t1 = await makeSendTestToMeAction(deps)({ body: { campaignId: UPDATES_SEQUENCE_ID, stepIndex: 0, toEmail: 'someone-else@example.com', to: 'x@example.com', email: 'y@example.com', ownerEmail: 'z@example.com' }, q, env, email: OWNER, req: staff({}) })
    const sentA = await t1.json()
    assert.equal(t1.status, 200)
    assert.match(sentA.note, /^Test sent to rob@example\.com\. Its subject starts with \[Test\]\. It is not in the event log yet: that needs db\/plat-871-rcg-newsletter-test-events\.sql\.$/)
    delete sentA.note
    assert.deepEqual(sentA, { ok: true, to: OWNER, logged: false })
    assert.equal(outbox.length, 1)
    assert.deepEqual(outbox[0]!.to, [OWNER])
    assert.match(outbox[0]!.subject, /^\[Test\] Thanks for signing up, Rob$/)
    assert.match(outbox[0]!.text, /^Hi Rob,/)
    assert.match(outbox[0]!.text, /1 Main St, Town, ST 00000/)
    assert.match(outbox[0]!.text, /Unsubscribe: https:\/\/robertcgregory\.com\/api\/newsletter\/unsubscribe\?t=/)
    assert.doesNotMatch(outbox[0]!.html, /track\/(open|click)/, 'a test is not tracked')
    assert.doesNotMatch(outbox[0]!.text, /\{\{/)
    assert.equal((await rows(`select count(*)::int as n from rcg.newsletter_optins`))[0].n, optinsBefore, 'no subscriber was made')
    assert.equal((await rows(`select count(*)::int as n from rcg.newsletter_optins where lower(email) = $1`, [OWNER]))[0].n, 0)
    assert.equal((await rows(`select count(*)::int as n from rcg.newsletter_email_events`))[0].n, 0)

    // 8. After the events migration the test is logged as test_sent, with no subscriber. The copy in the form is what is sent.
    await db.query('reset role')
    await db.query(TEST_EVENTS_SQL.replace(/^\s*--.*$/gm, ''))
    await db.query('set role rcg_staff')
    const sentB = await sendTestToOwner(q, env, { campaignId: UPDATES_SEQUENCE_ID, stepIndex: 1, ownerEmail: 'Rob@Example.com', copy: { subject: 'A subject I have not saved', body: `${WELCOME_STARTER_STEPS[1]!.body}\n\nP.S. I changed this line in the form.` } }, deps)
    assert.deepEqual(sentB, { ok: true, to: OWNER, logged: true })
    assert.deepEqual(outbox[1]!.to, [OWNER])
    assert.equal(outbox[1]!.subject, '[Test] A subject I have not saved')
    assert.match(outbox[1]!.text, /I changed this line in the form\./)
    const ev = await rows(`select subscriber_id, campaign_id, step_index, event_type, metadata from rcg.newsletter_email_events`)
    assert.equal(ev.length, 1)
    assert.deepEqual([ev[0].subscriber_id, ev[0].campaign_id, ev[0].step_index, ev[0].event_type], [null, UPDATES_SEQUENCE_ID, 1, 'test_sent'])
    assert.deepEqual(ev[0].metadata, { test: true, to: OWNER, copy: 'form' })
    assert.equal((await rows(`select subject from rcg.newsletter_drip_steps where campaign_id = $1 and step_index = 1`, [UPDATES_SEQUENCE_ID]))[0].subject, WELCOME_STARTER_STEPS[1]!.subject, 'a test saves nothing')
    assert.deepEqual([(await campaign()).status, ann.drip_step], ['draft', 0], 'a test starts nothing')
    // A sequence that is not on the desk, or an email with no copy: refused, nothing sent.
    await assert.rejects(sendTestToOwner(q, env, { campaignId: 'nope', stepIndex: 0, ownerEmail: OWNER }, deps), /not on the desk/)
    await assert.rejects(sendTestToOwner(q, env, { campaignId: UPDATES_SEQUENCE_ID, stepIndex: 9, ownerEmail: OWNER }, deps), /no subject or no body/)
    await assert.rejects(sendTestToOwner(q, { ...env, RESEND_API_KEY: '' }, { campaignId: UPDATES_SEQUENCE_ID, stepIndex: 0, ownerEmail: OWNER }, deps), /can't send a test yet/)
    assert.equal(outbox.length, 2)
    const desk2 = await (await newsletterGet(new NextRequest('https://robertcgregory.com/api/staff/newsletter', { headers: { cookie: cookie() } }), env, q)).json()
    assert.deepEqual([desk2.signups.lastTest.campaignId, desk2.signups.lastTest.stepIndex], [UPDATES_SEQUENCE_ID, 1])

    // 9. My press: Save as active starts Ann, who was waiting. The press sends nothing; the daily run does.
    const steps = WELCOME_STARTER_STEPS.map((s) => ({ subject: s.subject, body: s.body, waitDays: s.waitDays }))
    const start = await newsletterPost(staff({ action: 'save', id: UPDATES_SEQUENCE_ID, name: 'Welcome', status: 'active', downloadPath: '', steps }), env, q, { fetch: fake })
    assert.deepEqual(await start.json(), { ok: true, started: 1 }, 'the built-in starter copy passes the checklist')
    assert.equal(outbox.length, 2)
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 1 })
    assert.deepEqual(outbox[2]!.to, ['ann@example.com'])
    assert.match(outbox[2]!.subject, /^Thanks for signing up, Ann$/)
    assert.doesNotMatch(outbox[2]!.text, /\b(we|our)\b/i)

    // 10. The sequence is running: a new sign-up starts by itself. First email right away, once.
    const cal = await optInPost(signup({ email: 'cal@example.com', page: '/platforms' }), env, q, deps)
    assert.deepEqual([cal.status, await cal.json()], [200, { ok: true, message: OPTIN_THANKS }])
    assert.equal(outbox.length, 4)
    assert.deepEqual(outbox[3]!.to, ['cal@example.com'])
    assert.match(outbox[3]!.subject, /^Thanks for signing up, friend$/)
    assert.match(outbox[3]!.html, /track\/open\?e=/)
    const calRow = (await rows(`select drip_step, next_drip_at > now() + interval '2 days' as later, consent_text from rcg.newsletter_optins where email = 'cal@example.com'`))[0]
    assert.deepEqual([calRow.drip_step, calRow.later, calRow.consent_text], [1, true, OPTIN_CONSENT_TEXT])
    assert.equal((await optInPost(signup({ email: 'cal@example.com' }), env, q, deps)).status, 200)
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 0 })
    assert.equal(outbox.length, 4, 'a second sign-up and the daily run send nothing more')
    // When the first email cannot go (mail not set up), the person stays due for the daily job.
    assert.equal((await optInPost(signup({ email: 'dov@example.com' }), { ...env, RESEND_API_KEY: '' }, q, deps)).status, 200)
    assert.equal(outbox.length, 4)
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 1 })
    assert.deepEqual(outbox[4]!.to, ['dov@example.com'])

    // 11. The hourly ceiling holds across servers (it is counted from the table).
    const full = await optInPost(signup({ email: 'eve@example.com' }), env, q, { ...deps, hourlyCeiling: 3 })
    assert.equal(full.status, 429)
    assert.equal((await rows(`select count(*)::int as n from rcg.newsletter_optins where email = 'eve@example.com'`))[0].n, 0)

    // 12. Making the welcome sequence never touches one that exists, and a fresh one is always a draft.
    assert.deepEqual(await ensureUpdatesSequence(q), { created: false })
    assert.equal((await campaign()).status, 'active', 'my running sequence was left alone')
    await db.query('reset role')
    await db.query(`truncate rcg.newsletter_email_events, rcg.newsletter_optins, rcg.newsletter_drip_steps, rcg.newsletter_campaigns cascade`)
    await db.query('set role rcg_staff')
    const fresh = await startWelcomeSequence(q, env, deps)
    assert.deepEqual([fresh.created, fresh.writtenBy], [true, 'starter'])
    assert.match(fresh.note, /draft: nothing sends until I press Save as active/)
    const c = await campaign()
    assert.deepEqual([c.status, c.started_at], ['draft', null])
    assert.deepEqual((await rows(`select step_index, wait_days, is_active from rcg.newsletter_drip_steps order by step_index`)).map((s) => [s.step_index, s.wait_days]), [[0, 0], [1, 3], [2, 4]])
    assert.equal(outbox.length, 5, 'starting the draft sent nothing')

    assert.ok(!statements.some((s) => /\bdelete\s+from\b|\btruncate\b/i.test(s)), 'no statement needs DELETE')
  } finally {
    await db.end().catch(() => {})
    await owner.query(`drop database if exists ${DB}`).catch(() => {})
    await owner.end()
  }
})
