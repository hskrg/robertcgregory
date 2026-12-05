/**
 * PLAT-871 line 8 part c, real Postgres: the send engine, the public routes and the crons run as
 * rcg_staff on the migrated tables, with Resend replaced by a recorder. Proves: nothing sends
 * before I start a sequence; a step sends once; unsubscribe, bounce and delete stop the drip; and
 * no statement needs DELETE.
 *
 * Runs only when TEST_DATABASE_URL is a local superuser URL (database rcg_newsletter_send_it).
 */
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { skipUnlessSafeTestDb, testDatabaseUrl } from '@/lib/test/safe-test-db'
import pg from 'pg'
import { NextRequest } from 'next/server'
import type { Query } from './data/query'
import { newsletterPost } from './newsletter-api'
import { rcgDripHealthFindings } from './newsletter/health'
import { nurtureDripCron, nurtureHealthCron, resendWebhook, sendTestAction, trackClick, trackOpen, unsubscribeGet, unsubscribePost } from './newsletter/public-api'
import { sendDueNurtureEmails } from './newsletter/send'
import { createCampaign, findSubscriberByEmail, getSubscriberEvents, importSubscribers, saveCampaign } from './newsletter/store'
import { listRcgNotifications } from './notifications'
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
const DB = 'rcg_newsletter_send_it'
const SQL = readFileSync(join(import.meta.dirname, '..', '..', 'db', 'plat-871-rcg-newsletter.sql'), 'utf8')
const withDb = (u: string, db: string) => {
  const x = new URL(u)
  x.pathname = `/${db}`
  return x.toString()
}
const WEBHOOK = `whsec_${Buffer.from('rcg-webhook-secret').toString('base64')}`
const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com', RESEND_API_KEY: 're_test_12345678', RCG_NEWSLETTER_FROM: 'Rob Gregory <rob@mail.example.com>', NEWSLETTER_TRACK_SECRET: 't'.repeat(24), RCG_NEWSLETTER_POSTAL_ADDRESS: '1 Main St, Town, ST 00000', RESEND_WEBHOOK_SECRET: WEBHOOK, CRON_SECRET: 'c'.repeat(16) }
const cookie = () => `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}`
const post = (body: unknown) => new NextRequest('https://robertcgregory.com/api/staff/newsletter', { method: 'POST', headers: { cookie: cookie() }, body: JSON.stringify(body) })
const cron = (path: string, secret = env.CRON_SECRET) => new NextRequest(`https://robertcgregory.com${path}`, { headers: { authorization: `Bearer ${secret}` } })
const GOOD = 'Hi {{first_name|there}},\n\nI help people find real AI training and UGC project work. Here is how I pick a platform, and what I look at first before I spend an hour on an application. I keep these notes short so you can read them in a minute.\n\nMy board is here: https://robertcgregory.com/find-projects\n\nRob'

type Sent = { to: string[]; subject: string; text: string; html: string; headers: Record<string, string>; from: string }

test('PLAT-871: nurture mail sends only after I start a sequence, once per step, and stops on unsubscribe, bounce and delete', { skip }, async () => {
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
    const q: Query = async (text, params = []) => db.query(text, params as unknown[]) as unknown as { rows: Record<string, unknown>[] }
    const outbox: Sent[] = []
    let failNext = false
    const fake = (async (url: string | URL | Request, init?: RequestInit) => {
      if (String(url) !== 'https://api.resend.com/emails') return new Response('', { status: 200 })
      assert.equal((init?.headers as Record<string, string>).Authorization, `Bearer ${env.RESEND_API_KEY}`)
      if (failNext) return new Response(JSON.stringify({ name: 'validation_error', message: 'bad rob@x.co' }), { status: 422 })
      outbox.push(JSON.parse(String(init?.body)))
      return new Response(JSON.stringify({ id: `re_${outbox.length}` }), { status: 200 })
    }) as typeof fetch
    const alerts: string[] = []
    const deps = { fetch: fake, alert: (a: { title: string; body: string }) => void alerts.push(`${a.title} ${a.body}`) }

    await createCampaign(q, 'Welcome')
    const steps = [0, 2].map((waitDays, i) => ({ stepIndex: i, waitDays, subject: `Note ${i + 1} from Rob`, body: GOOD }))
    await saveCampaign(q, { id: 'welcome', name: 'Welcome', status: 'draft', downloadPath: '/platforms', steps })
    await importSubscribers(q, { campaignId: 'welcome', csv: 'email,first name\nann@example.com,Ann\nbob@example.com,Bob\ncat@example.com,Cat\ndee@example.com,Dee' })

    // A draft sequence sends nothing, and an import schedules nobody.
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 0 })
    assert.equal((await nurtureDripCron(cron('/api/cron/nurture-drip'), env, q, deps)).status, 200)
    assert.equal(outbox.length, 0)

    // My press: Save as active runs the checklist, starts the sequence and the four people waiting.
    const start = await newsletterPost(post({ action: 'save', id: 'welcome', name: 'Welcome', status: 'active', downloadPath: '/platforms', steps: steps.map((s) => ({ subject: s.subject, body: s.body, waitDays: s.waitDays })) }), env, q, { fetch: fake })
    assert.deepEqual(await start.json(), { ok: true, started: 4 })
    assert.equal(outbox.length, 0, 'the press itself sends nothing; the daily job does')

    // Bob unsubscribes and Cat is removed before the run: neither is mailed.
    const bob = (await findSubscriberByEmail(q, 'bob@example.com'))!
    const cat = (await findSubscriberByEmail(q, 'cat@example.com'))!
    await newsletterPost(post({ action: 'bulkSubscribers', bulkAction: 'unsubscribe', ids: [bob.id] }), env, q)
    await newsletterPost(post({ action: 'bulkSubscribers', bulkAction: 'delete', ids: [cat.id] }), env, q)

    const run1 = await (await nurtureDripCron(cron('/api/cron/nurture-drip'), env, q, deps)).json()
    assert.deepEqual([run1.ok, run1.sent], [true, 2])
    assert.deepEqual(outbox.map((m) => m.to[0]).sort(), ['ann@example.com', 'dee@example.com'])
    const mail = outbox.find((m) => m.to[0] === 'ann@example.com')!
    assert.equal(mail.from, 'Rob Gregory <rob@mail.example.com>')
    assert.match(mail.text, /^Hi Ann,/)
    assert.match(mail.text, /1 Main St, Town, ST 00000/)
    assert.match(mail.text, /Unsubscribe: https:\/\/robertcgregory\.com\/api\/newsletter\/unsubscribe\?t=/)
    assert.match(mail.headers['List-Unsubscribe']!, /^<https:\/\/robertcgregory\.com\/api\/newsletter\/unsubscribe\?t=/)
    assert.equal(mail.headers['List-Unsubscribe-Post'], 'List-Unsubscribe=One-Click')
    assert.match(mail.html, /\/api\/newsletter\/track\/open\?e=/)
    assert.match(mail.html, /\/api\/newsletter\/track\/click\?/)
    assert.doesNotMatch(mail.text, /\{\{/)
    assert.doesNotMatch(mail.text, /\b(we|our)\b/i)

    // The same day again: nothing is due, nothing is sent twice.
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 0 })
    assert.equal(outbox.length, 2)
    const ann = (await findSubscriberByEmail(q, 'ann@example.com'))!
    const row = (await db.query(`select drip_step, next_drip_at > now() + interval '1 day' as later from rcg.newsletter_optins where id = $1`, [ann.id])).rows[0]
    assert.deepEqual([row.drip_step, row.later], [1, true])
    // A row whose advance was lost is due again with step 0 already sent: it advances without a second email.
    await db.query(`update rcg.newsletter_optins set drip_step = 0, next_drip_at = now() where id = $1`, [ann.id])
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 0 })
    assert.equal(outbox.length, 2)
    assert.equal((await getSubscriberEvents(q, ann.id)).filter((e) => e.eventType === 'sent').length, 1)

    // Open pixel, click redirect (signed only) and the unsubscribe link from the real email.
    const openUrl = mail.html.match(/https:\/\/robertcgregory\.com\/api\/newsletter\/track\/open\?e=[^"&\s]+/)![0]
    for (let i = 0; i < 2; i++) assert.equal((await trackOpen(new NextRequest(openUrl), env, q)).headers.get('content-type'), 'image/gif')
    const clickUrl = mail.html.match(/https:\/\/robertcgregory\.com\/api\/newsletter\/track\/click\?[^"\s]+/)![0].replace(/&amp;/g, '&')
    const clicked = await trackClick(new NextRequest(clickUrl), env, q)
    assert.equal(clicked.status, 302)
    assert.equal(clicked.headers.get('location'), 'https://robertcgregory.com/find-projects')
    const forged = new URL(clickUrl)
    forged.searchParams.set('u', 'https://evil.example/')
    assert.equal((await trackClick(new NextRequest(forged), env, q)).headers.get('location'), 'https://robertcgregory.com/')
    const kinds = (await getSubscriberEvents(q, ann.id)).map((e) => e.eventType).sort()
    assert.deepEqual(kinds, ['clicked', 'opened', 'sent'])

    const unsubUrl = mail.text.match(/Unsubscribe: (\S+)/)![1]!
    const confirm = unsubscribeGet(new NextRequest(unsubUrl), env)
    assert.equal(confirm.status, 200)
    assert.match(await confirm.text(), /Stop my emails to <strong>ann@example\.com<\/strong>\?/)
    assert.equal((await findSubscriberByEmail(q, 'ann@example.com'))!.status, 'subscribed', 'opening the link does not unsubscribe')
    const done = await unsubscribePost(new NextRequest(unsubUrl, { method: 'POST' }), env, q)
    assert.match(await done.text(), /I will not send more emails to ann@example\.com/)
    assert.equal((await findSubscriberByEmail(q, 'ann@example.com'))!.status, 'unsubscribed')

    // A signed bounce suppresses Dee; an unsigned one is refused.
    const raw = JSON.stringify({ type: 'email.bounced', data: { email_id: 're_2', to: ['dee@example.com'] } })
    const ts = String(Math.floor(Date.now() / 1000))
    const sig = createHmac('sha256', Buffer.from('rcg-webhook-secret')).update(`msg_1.${ts}.${raw}`).digest('base64')
    const hook = (headers: Record<string, string>) => new NextRequest('https://robertcgregory.com/api/newsletter/webhooks/resend', { method: 'POST', headers, body: raw })
    assert.equal((await resendWebhook(hook({}), env, q)).status, 401)
    assert.equal((await findSubscriberByEmail(q, 'dee@example.com'))!.status, 'subscribed')
    assert.equal((await resendWebhook(hook({ 'svix-id': 'msg_1', 'svix-timestamp': ts, 'svix-signature': `v1,${sig}` }), env, q)).status, 200)
    assert.equal((await findSubscriberByEmail(q, 'dee@example.com'))!.status, 'bounced')

    // Two days on, step 2 is due for everyone still on the list: nobody is.
    await db.query(`update rcg.newsletter_optins set next_drip_at = now() - interval '1 minute' where next_drip_at is not null`)
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 0 })
    assert.equal(outbox.length, 2)

    // Send test: only to a subscriber of the sequence; logged as test_sent; a provider refusal shows no address.
    await importSubscribers(q, { campaignId: 'welcome', csv: 'email,first name\neve@example.com,Eve' })
    const call = (toEmail: string) => sendTestAction({ body: { campaignId: 'welcome', stepIndex: 1, toEmail }, q, env, email: 'rob@example.com', req: post({}) })
    assert.match((await (await call('stranger@example.com')).json()).error, /only to a subscriber of this sequence/)
    assert.match((await (await call('ann@example.com')).json()).error, /unsubscribed or suppressed/)
    const realFetch = globalThis.fetch
    globalThis.fetch = fake
    try {
      assert.deepEqual(await (await call('eve@example.com')).json(), { ok: true })
      failNext = true
      const refused = await (await call('eve@example.com')).json()
      assert.match(refused.error, /Resend answered 422 \(validation_error\)/)
      assert.doesNotMatch(refused.error, /@/)
    } finally {
      globalThis.fetch = realFetch
    }
    assert.equal(outbox.at(-1)!.to[0], 'eve@example.com')
    const eve = (await findSubscriberByEmail(q, 'eve@example.com'))!
    assert.deepEqual((await getSubscriberEvents(q, eve.id)).map((e) => String(e.eventType)), ['test_sent'])

    // Eve was imported after the start: she is not mailed until I press Save as active again. A failing send backs off and alerts.
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 0 })
    const again = await newsletterPost(post({ action: 'save', id: 'welcome', name: 'Welcome', status: 'active', downloadPath: '/platforms', steps: steps.map((s) => ({ subject: s.subject, body: s.body, waitDays: s.waitDays })) }), env, q, { fetch: fake })
    assert.deepEqual(await again.json(), { ok: true, started: 1 })
    assert.deepEqual(await sendDueNurtureEmails(q, env, deps), { sent: 0, failed: 1 })
    assert.match(alerts[0]!, /RCG nurture drip send failed .*Resend answered 422/)
    assert.doesNotMatch(alerts[0]!, /eve@example\.com/)
    assert.equal((await db.query(`select drip_failures from rcg.newsletter_optins where id = $1`, [eve.id])).rows[0].drip_failures, 1)
    failNext = false

    // Health: the run was stamped; a step overdue by two days is a finding, shows on Notifications and files one card.
    assert.deepEqual(await rcgDripHealthFindings(q), [])
    await db.query('reset role')
    await db.query(`update rcg.newsletter_optins set next_drip_at = now() - interval '2 days' where id = $1`, [eve.id])
    await db.query('set role rcg_staff')
    const findings = await rcgDripHealthFindings(q)
    assert.deepEqual(findings.map((f) => f.kind), ['overdue'])
    assert.ok((await listRcgNotifications(q, env)).some((n) => n.id === 'nurture:rob-referrals:overdue' && n.href === '/staff/nurture-sequences'))
    const filed: string[] = []
    const health = await nurtureHealthCron(cron('/api/cron/nurture-health'), env, q, (a) => void filed.push(a.fingerprint))
    assert.equal((await health.json()).ok, false)
    assert.deepEqual(filed, ['drip-health:RCG:overdue'])
    await nurtureHealthCron(cron('/api/cron/nurture-health?alert=0'), env, q, (a) => void filed.push(a.fingerprint))
    assert.equal(filed.length, 1)
    assert.equal((await db.query(`select count(*)::int as n from rcg.newsletter_optins`)).rows[0].n, 5, 'no row was ever deleted')
  } finally {
    await db.end().catch(() => {})
    await owner.query(`drop database if exists ${DB}`).catch(() => {})
    await owner.end()
  }
})
