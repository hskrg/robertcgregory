/**
 * PLAT-871 line 8: the Nurture sequences API before its tables and mail settings exist. Owners
 * only; GET says what is missing; every POST is refused with the same list; nothing is written.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import type { Query } from './data/query'
import { NEWSLETTER_NOT_SET_UP, newsletterGet, newsletterPost } from './newsletter-api'
import { newsletterFrom, newsletterMailReadiness, newsletterMailSettings } from './newsletter/mail'
import { campaignIdFromName, newsletterReadiness, normalizeSteps } from './newsletter/store'
import { rcgNewsletterChecklistBrand, rcgNewsletterRulesFrom } from './newsletter/rules'
import { SESSION_COOKIE, signSession } from './session'

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@robertcgregory.com' }
const req = (who: string | null, body?: unknown) =>
  new NextRequest('https://robertcgregory.com/api/staff/newsletter', {
    method: body === undefined ? 'GET' : 'POST',
    headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}` } : {},
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
const OWNER = 'rob@robertcgregory.com'

/** A database with none of the newsletter tables; records every statement. */
function emptyDb() {
  const seen: string[] = []
  const q: Query = async (text, params = []) => {
    seen.push(text)
    if (/to_regclass/.test(text)) return { rows: (params[0] as string[]).map((name) => ({ name, present: false, rights: '' })) }
    throw new Error('no statement may run before the tables exist')
  }
  return { q, seen }
}

test('PLAT-871 newsletter: signed out is 401, a non-owner is 403, before anything else', async () => {
  const { q, seen } = emptyDb()
  assert.equal((await newsletterGet(req(null), env, q)).status, 401)
  assert.equal((await newsletterPost(req(null, { action: 'create', name: 'x' }), env, q)).status, 401)
  assert.equal((await newsletterGet(req('someone@example.com'), env, q)).status, 403)
  assert.equal(seen.length, 0)
})

test('PLAT-871 newsletter: without a database GET is ready:false and names the setting', async () => {
  const res = await newsletterGet(req(OWNER), env, null)
  assert.equal(res.status, 200)
  const body = await res.json()
  assert.equal(body.ready, false)
  assert.equal(body.databaseReady, false)
  assert.equal(body.mailReady, false)
  assert.match(body.missing[0], /RCG_DATABASE_URL is not set/)
  assert.deepEqual(body.campaigns, [])
})

test('PLAT-871 newsletter: before the migration GET lists the five tables and the file, and every POST is 503', async () => {
  const { q, seen } = emptyDb()
  const body = await (await newsletterGet(req(OWNER), env, q)).json()
  assert.equal(body.ready, false)
  for (const t of ['rcg.newsletter_campaigns', 'rcg.newsletter_drip_steps', 'rcg.newsletter_optins', 'rcg.newsletter_email_events', 'rcg.newsletter_cron_runs']) assert.ok(body.missing[0].includes(t), t)
  assert.match(body.missing[0], /db\/plat-871-rcg-newsletter\.sql/)
  for (const action of ['create', 'save', 'importSubscribers', 'bulkSubscribers', 'sendTest', 'fillDrip']) {
    const res = await newsletterPost(req(OWNER, { action, name: 'Welcome', csv: 'email\na@b.co' }), env, q)
    assert.equal(res.status, 503, action)
    const b = await res.json()
    assert.ok(b.error.startsWith(NEWSLETTER_NOT_SET_UP), action)
    assert.equal(b.ready, false)
  }
  assert.ok(seen.every((s) => /to_regclass/.test(s)), 'only the readiness check ran')
})

test('PLAT-871 newsletter: readiness names a missing right, and a database that does not answer', async () => {
  const partial: Query = async (_t, params = []) => ({ rows: (params[0] as string[]).map((name) => ({ name, present: true, rights: name.endsWith('optins') ? 'select' : 'select,insert,update' })) })
  const r = await newsletterReadiness(partial)
  assert.equal(r.ready, false)
  assert.match(r.missing[0], /rcg_staff cannot insert, update on rcg\.newsletter_optins/)
  const all: Query = async (_t, params = []) => ({ rows: (params[0] as string[]).map((name) => ({ name, present: true, rights: 'select,insert' + (name.endsWith('events') ? '' : ',update') })) })
  assert.deepEqual(await newsletterReadiness(all), { ready: true, missing: [] })
  const down: Query = async () => {
    throw new Error('connect ECONNREFUSED 10.0.0.1')
  }
  assert.deepEqual((await newsletterReadiness(down)).missing, ['The RCG database did not answer. Try again in a minute.'])
})

test('PLAT-871 newsletter: mail readiness lists the exact setting names and never a value', () => {
  const none = newsletterMailReadiness({}, true)
  assert.equal(none.ready, false)
  assert.deepEqual(
    newsletterMailSettings({}).map((s) => s.name),
    ['RESEND_API_KEY', 'RCG_NEWSLETTER_FROM', 'NEWSLETTER_TRACK_SECRET', 'RCG_NEWSLETTER_POSTAL_ADDRESS', 'RESEND_WEBHOOK_SECRET', 'CRON_SECRET'],
  )
  const full = { RESEND_API_KEY: 're_secret_value_1', RCG_NEWSLETTER_FROM: 'Rob Gregory <rob@mail.robertcgregory.com>', NEWSLETTER_TRACK_SECRET: 's'.repeat(24), RCG_NEWSLETTER_POSTAL_ADDRESS: '1 Main St, Town, ST 00000', RESEND_WEBHOOK_SECRET: 'whsec_abcdefgh', CRON_SECRET: 'c'.repeat(16) }
  assert.deepEqual(newsletterMailReadiness(full, true), { ready: true, missing: [] })
  // Until the send engine ships the answer is not ready, whatever is set.
  assert.equal(newsletterMailReadiness(full, false).ready, false)
  const short = newsletterMailReadiness({ ...full, NEWSLETTER_TRACK_SECRET: 'short', RCG_NEWSLETTER_FROM: 'not an address' }, true)
  assert.equal(short.missing.length, 2)
  assert.ok(!short.missing.join(' ').includes('re_secret_value_1') && !short.missing.join(' ').includes('short'))
  assert.deepEqual(newsletterFrom(full), { email: 'rob@mail.robertcgregory.com', name: 'Rob Gregory' })
  assert.deepEqual(newsletterFrom({ RCG_NEWSLETTER_FROM: 'rob@mail.robertcgregory.com' }), { email: 'rob@mail.robertcgregory.com', name: 'Rob Gregory' })
})

test('PLAT-871 newsletter: steps and ids follow the Business Rocket rules; my rules are first person', () => {
  assert.equal(campaignIdFromName('  Welcome series! '), 'welcome_series')
  assert.equal(campaignIdFromName('!'), null)
  assert.equal(normalizeSteps([{ subject: 'a', body: 'b', waitDays: 2 }]), null, 'the first email has no wait')
  assert.equal(normalizeSteps([]), null)
  assert.equal(normalizeSteps([{ subject: 'a', body: 'b', waitDays: 0 }, { subject: 'c', body: 'd', waitDays: 3, isActive: false }])?.[1]?.isActive, false)
  const rules = rcgNewsletterRulesFrom({ generation: { bannedTerms: ['synergy'] } })
  assert.equal(rules.voice, 'i')
  assert.deepEqual(rcgNewsletterChecklistBrand(rules).voice, 'i')
  assert.ok(rcgNewsletterChecklistBrand(rules).bannedTerms.includes('synergy'))
})
