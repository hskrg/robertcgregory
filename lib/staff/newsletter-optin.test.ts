/**
 * PLAT-871, no database: the public sign-up route (consent stored, duplicate email, honeypot, rate
 * limit, never from a Staff page), my welcome sequence (always a draft, built-in copy passes my
 * checklist) and Send test to me (my own address only, no subscriber). The same flows run on real
 * Postgres in newsletter-optin-pg.test.ts.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { newsletterCopyChecklist } from '@hskrg/newsletter/checklist'
import type { Query } from './data/query'
import { OPTIN_CONSENT_TEXT, OPTIN_SOURCES, OPTIN_THANKS, OPTIN_TRIES_PER_VISITOR, cleanFirstName, createRateLimiter, normalizeOptInEmail, optInPost, optInSourceLabel, optInSourceUrl } from './newsletter/optin'
import { makeSendTestToMeAction } from './newsletter/public-api'
import { rcgNewsletterRulesFrom } from './newsletter/rules'
import { UPDATES_SEQUENCE_ID, WELCOME_PLAN, WELCOME_STARTER_STEPS, ensureUpdatesSequence, startWelcomeSequence } from './newsletter/starter'

const OWNER = 'rob@example.com'
const env = { RESEND_API_KEY: 're_test_12345678', RCG_NEWSLETTER_FROM: 'Rob Gregory <rob@mail.example.com>', NEWSLETTER_TRACK_SECRET: 't'.repeat(24), RCG_NEWSLETTER_POSTAL_ADDRESS: '1 Main St, Town, ST 00000', RESEND_WEBHOOK_SECRET: 'whsec_dGVzdA==', CRON_SECRET: 'c'.repeat(16) }
const signup = (body: Record<string, unknown>, headers: Record<string, string> = {}) =>
  new NextRequest('https://robertcgregory.com/api/newsletter/optin', { method: 'POST', headers: { origin: 'https://robertcgregory.com', 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.9', ...headers }, body: JSON.stringify({ source: 'site_footer', page: '/', company: '', ...body }) })
const never: Query = async () => {
  throw new Error('no statement may run')
}
const open = () => createRateLimiter({ max: 1000, windowMs: 60_000 })

type Call = { text: string; params: unknown[] }
type Row = Record<string, unknown>
/** A tiny stand-in for the five tables: just what the sign-up, the starter and the test send ask. */
function fakeDb(seed: { campaign?: 'draft' | 'active' | null; optins?: Row[]; steps?: Row[]; eventsTakeNoSubscriber?: boolean } = {}) {
  const state = { campaign: seed.campaign ?? null, optins: [...(seed.optins || [])], steps: [...(seed.steps || [])], recent: 0, events: [] as unknown[][] }
  const calls: Call[] = []
  const q: Query = async (text, params = []) => {
    calls.push({ text, params: params as unknown[] })
    const p = params as unknown[]
    if (/insert into rcg\.newsletter_campaigns/.test(text)) {
      const made = state.campaign ? 0 : 1
      if (made) {
        state.campaign = 'draft'
        state.steps = (JSON.parse(String(p[3])) as Row[]).map((s) => ({ ...s, is_active: true }))
      }
      return { rows: [{ made }] }
    }
    if (/select status, deleted_at from rcg\.newsletter_campaigns/.test(text)) return { rows: state.campaign ? [{ status: state.campaign, deleted_at: null }] : [] }
    if (/select download_path from rcg\.newsletter_campaigns/.test(text)) return { rows: state.campaign && p[0] === UPDATES_SEQUENCE_ID ? [{ download_path: '' }] : [] }
    if (/from rcg\.newsletter_drip_steps where campaign_id = \$1/.test(text)) return { rows: state.steps }
    if (/from rcg\.newsletter_optins where lower\(email\) = lower\(\$1\)/.test(text)) return { rows: state.optins.filter((o) => String(o.email).toLowerCase() === String(p[0]).toLowerCase()).slice(0, 1) }
    if (/select count\(\*\)::int as n from rcg\.newsletter_optins where workspace_id = \$1 and created_at/.test(text)) return { rows: [{ n: state.recent }] }
    if (/^insert into rcg\.newsletter_optins/.test(text.trim())) {
      if (state.optins.some((o) => o.email === p[1])) return { rows: [] }
      state.optins.push({ id: String(state.optins.length + 1), email: p[1], first_name: p[2], status: 'subscribed', lead_magnet: p[5], consent_at: 'now', deleted_at: null })
      state.recent += 1
      return { rows: [{ id: String(state.optins.length) }] }
    }
    if (/update rcg\.newsletter_optins set first_name/.test(text)) return { rows: [] }
    if (/insert into rcg\.newsletter_email_events/.test(text)) {
      if (!seed.eventsTakeNoSubscriber) throw Object.assign(new Error('null value in column "subscriber_id"'), { code: '23502' })
      state.events.push(p)
      return { rows: [] }
    }
    if (/from rcg\.brand_kits|brand_kit/i.test(text)) return { rows: [] }
    throw new Error(`unexpected statement: ${text.slice(0, 90)}`)
  }
  return { q, calls, state, wrote: (re: RegExp) => calls.filter((c) => re.test(c.text)) }
}

test('PLAT-871 sign-up: a filled honeypot gets the same thanks and nothing runs', async () => {
  const res = await optInPost(signup({ email: 'bot@example.com', company: 'Acme Inc' }), env, never, { limiter: open() })
  assert.deepEqual([res.status, await res.json()], [200, { ok: true, message: OPTIN_THANKS }])
})

test('PLAT-871 sign-up: only the form on my own public pages is accepted', async () => {
  const cases: [NextRequest, number][] = [
    [signup({ email: 'ann@example.com' }, { origin: 'https://evil.example' }), 403],
    [new NextRequest('https://robertcgregory.com/api/newsletter/optin', { method: 'POST', body: JSON.stringify({ email: 'ann@example.com', source: 'site_footer', page: '/' }) }), 403],
    [signup({ email: 'not-an-address' }), 400],
    [signup({ email: 'ann@example.com', source: 'popup' }), 400],
    [signup({ email: 'ann@example.com', page: '/staff/nurture-sequences' }), 400],
    [signup({ email: 'ann@example.com', page: '/staff' }), 400],
    [signup({ email: 'ann@example.com', page: 'https://evil.example/' }), 400],
    [signup({ email: 'ann@example.com' }, { 'content-length': '9000' }), 413],
  ]
  for (const [req, want] of cases) assert.equal((await optInPost(req, env, never, { limiter: open() })).status, want)
  assert.equal((await optInPost(signup({ email: 'ann@example.com' }), env, null, { limiter: open() })).status, 503, 'no database: says so, plainly')
  assert.equal(normalizeOptInEmail(' Ann@Example.COM '), 'ann@example.com')
  for (const bad of ['a@b', 'a b@c.co', 'a@b.co, c@d.co', '<a@b.co>', '']) assert.equal(normalizeOptInEmail(bad), null, bad)
  assert.equal(cleanFirstName('  Ann  Marie '), 'Ann Marie')
  for (const bad of ['http://x.co', 'Ann <b>', 'a@b.co', 'x'.repeat(61), '{{first_name}}']) assert.equal(cleanFirstName(bad), '', bad)
  assert.equal(optInSourceUrl('/blog/my-guide'), 'https://robertcgregory.com/blog/my-guide')
  for (const bad of ['/staff', '/staff/x', '/api/x', '//evil.example', 'blog', '/a?b=1']) assert.equal(optInSourceUrl(bad), null, bad)
  assert.deepEqual(Object.keys(OPTIN_SOURCES), ['site_footer', 'blog_index', 'blog_post'])
  assert.deepEqual(['site_footer', 'csv_import', 'friend_list', ''].map(optInSourceLabel), ['Site footer', 'CSV import', 'friend list', 'Unknown'])
})

test('PLAT-871 sign-up: the consent the person saw is stored with the row, and they wait in a draft', async () => {
  const db = fakeDb()
  const res = await optInPost(signup({ email: 'Ann@Example.com', firstName: 'Ann', source: 'blog_index', page: '/blog' }), env, db.q, { limiter: open() })
  assert.deepEqual([res.status, await res.json()], [200, { ok: true, message: OPTIN_THANKS }])
  const [insert] = db.wrote(/^\s*insert into rcg\.newsletter_optins/)
  assert.ok(insert)
  assert.match(insert.text, /consent_at, consent_type, consent_text/)
  assert.match(insert.text, /'subscribed', now\(\), \$8, \$9, false, 0, case when \$10::boolean then now\(\) else null end/)
  assert.match(insert.text, /on conflict \(lower\(email\), lead_magnet\) do nothing/)
  const [workspace, email, firstName, source, sourceUrl, sequence, tags, consentType, consentText, startsNow] = insert.params
  assert.deepEqual([workspace, email, firstName, source, sourceUrl, sequence], ['rob-referrals', 'ann@example.com', 'Ann', 'blog_index', 'https://robertcgregory.com/blog', UPDATES_SEQUENCE_ID])
  assert.deepEqual(tags, ['site_optin', 'source:blog_index'])
  assert.deepEqual([consentType, consentText, startsNow], ['express', OPTIN_CONSENT_TEXT, false])
  assert.match(OPTIN_CONSENT_TEXT, /I will email you/)
  assert.match(OPTIN_CONSENT_TEXT, /unsubscribe/)
  assert.doesNotMatch(`${OPTIN_CONSENT_TEXT} ${OPTIN_THANKS}`, /\b(we|our|us)\b/i, 'first person')
  assert.equal(db.state.campaign, 'draft', 'the sequence made for them is a draft')
})

test('PLAT-871 sign-up: a duplicate email answers the same and stores nothing new; a suppressed one is not put back', async () => {
  const db = fakeDb()
  const deps = { limiter: open() }
  const a = await optInPost(signup({ email: 'ann@example.com' }), env, db.q, deps)
  const b = await optInPost(signup({ email: 'ANN@example.com', firstName: 'Annie', page: '/about' }), env, db.q, deps)
  assert.deepEqual([b.status, await b.json()], [a.status, await a.json()], 'the answer never says who is already on my list')
  assert.equal(db.wrote(/^\s*insert into rcg\.newsletter_optins/).length, 1)
  assert.equal(db.state.optins.length, 1)
  for (const status of ['unsubscribed', 'bounced', 'complained']) {
    const gone = fakeDb({ campaign: 'active', optins: [{ id: '1', email: 'bea@example.com', first_name: null, status, lead_magnet: UPDATES_SEQUENCE_ID, consent_at: 'x', deleted_at: null }] })
    const res = await optInPost(signup({ email: 'bea@example.com' }), env, gone.q, deps)
    assert.deepEqual([res.status, await res.json()], [200, { ok: true, message: OPTIN_THANKS }])
    assert.equal(gone.wrote(/insert into rcg\.newsletter_optins|update rcg\.newsletter_optins/).length, 0, status)
  }
})

test('PLAT-871 sign-up: rate limit per visitor, and an hourly ceiling counted from the table', async () => {
  const db = fakeDb()
  const limiter = createRateLimiter({ max: OPTIN_TRIES_PER_VISITOR, windowMs: 600_000 })
  for (let i = 0; i < OPTIN_TRIES_PER_VISITOR; i += 1) assert.equal((await optInPost(signup({ email: `p${i}@example.com` }), env, db.q, { limiter })).status, 200)
  const before = db.calls.length
  const blocked = await optInPost(signup({ email: 'p9@example.com' }), env, db.q, { limiter })
  assert.equal(blocked.status, 429)
  assert.equal(blocked.headers.get('retry-after'), '600')
  assert.match((await blocked.json()).error, /Try again in a few minutes/)
  assert.equal(db.calls.length, before, 'a limited request touches nothing')
  assert.equal((await optInPost(signup({ email: 'q@example.com' }, { 'x-forwarded-for': '198.51.100.7' }), env, db.q, { limiter })).status, 200, 'another visitor is not affected')
  // The window slides.
  let t = 0
  const clock = createRateLimiter({ max: 2, windowMs: 1000, now: () => t })
  assert.deepEqual([clock('a'), clock('a'), clock('a')], [true, true, false])
  t = 1001
  assert.equal(clock('a'), true)
  // The ceiling: counted from the table, so it holds on every server.
  const full = await optInPost(signup({ email: 'late@example.com' }), env, db.q, { limiter: open(), hourlyCeiling: db.state.recent })
  assert.equal(full.status, 429)
  assert.equal(full.headers.get('retry-after'), '3600')
  assert.ok(!db.state.optins.some((o) => o.email === 'late@example.com'))
})

test('PLAT-871 welcome sequence: always a draft, never changes one that exists, never sends', async () => {
  const db = fakeDb()
  const out = await startWelcomeSequence(db.q, {}, { fetch: (() => assert.fail('no writer key, no request')) as unknown as typeof fetch })
  assert.deepEqual([out.ok, out.id, out.created, out.writtenBy], [true, 'updates', true, 'starter'])
  assert.match(out.note, /I added three starter emails\. It is a draft: nothing sends until I press Save as active\./)
  const [made] = db.wrote(/insert into rcg\.newsletter_campaigns/)
  assert.match(made!.text, /values \(\$1, \$2, \$3, 'draft', ''\)/)
  assert.match(made!.text, /on conflict \(id\) do nothing/)
  assert.doesNotMatch(made!.text, /active|started_at|update /i, 'the statement cannot activate or change a sequence')
  assert.deepEqual(made!.params.slice(0, 3), ['updates', 'rob-referrals', 'Welcome'])
  assert.equal(JSON.parse(String(made!.params[3])).length, 3)
  assert.equal(db.wrote(/newsletter_optins|newsletter_email_events/).length, 0, 'nobody is enrolled and nothing is logged as sent')
  // Pressed again, or a sequence I already run: nothing is written.
  const again = await startWelcomeSequence(db.q, {})
  assert.equal(again.created, false)
  const running = fakeDb({ campaign: 'active' })
  assert.equal((await startWelcomeSequence(running.q, { OPENAI_API_KEY: 'sk-test' }, { fetch: (() => assert.fail('an existing sequence is not rewritten')) as unknown as typeof fetch })).created, false)
  assert.equal(running.wrote(/insert into/).length, 0)
  assert.deepEqual(await ensureUpdatesSequence(running.q), { created: false })
  assert.equal(running.state.campaign, 'active')
  // With the writer key but a writer that fails: the built-in copy, still a draft.
  const down = fakeDb()
  const fell = await startWelcomeSequence(down.q, { OPENAI_API_KEY: 'sk-test' }, { fetch: (async () => new Response('{}', { status: 500 })) as unknown as typeof fetch })
  assert.deepEqual([fell.created, fell.writtenBy, down.state.campaign], [true, 'starter', 'draft'])
})

test('PLAT-871 welcome sequence: the built-in starter emails are mine and pass my copy checklist', async () => {
  assert.equal(WELCOME_STARTER_STEPS.length, 3)
  assert.deepEqual(WELCOME_STARTER_STEPS.map((s) => s.waitDays), WELCOME_PLAN.map((s) => s.waitDays))
  assert.equal(WELCOME_STARTER_STEPS[0]!.waitDays, 0)
  const rules = rcgNewsletterRulesFrom(null)
  for (const [i, step] of WELCOME_STARTER_STEPS.entries()) {
    assert.match(step.body, /\bI\b/)
    assert.doesNotMatch(`${step.subject}\n${step.body}`, /\b(we|our|us)\b/i, `email ${i + 1} is first person`)
    assert.doesNotMatch(`${step.subject}\n${step.body}`, /[–—]/, `email ${i + 1} has no long dashes`)
    const rows = await newsletterCopyChecklist({ subject: step.subject, body: step.body, fromName: 'Rob Gregory' }, rules)
    const red = rows.filter((r) => r.state === 'fail').map((r) => `${r.title}: ${r.reason}`)
    assert.deepEqual(red, [], `email ${i + 1}`)
  }
})

test('PLAT-871 Send test to me: only my own address, whatever the request says, and no subscriber', async () => {
  const steps = WELCOME_STARTER_STEPS.map((s, i) => ({ step_index: i, wait_days: s.waitDays, subject: s.subject, body: s.body, is_active: true }))
  const db = fakeDb({ campaign: 'draft', steps })
  const outbox: { to: string[]; subject: string; html: string; text: string }[] = []
  const fake = (async (url: string | URL | Request, init?: RequestInit) => {
    assert.equal(String(url), 'https://api.resend.com/emails')
    outbox.push(JSON.parse(String(init?.body)))
    return new Response(JSON.stringify({ id: 're_1' }), { status: 200 })
  }) as typeof fetch
  const action = makeSendTestToMeAction({ fetch: fake })
  const req = new NextRequest('https://robertcgregory.com/api/staff/newsletter', { method: 'POST' })
  const res = await action({ body: { campaignId: 'updates', stepIndex: 0, toEmail: 'victim@elsewhere.test', to: ['alpha@elsewhere.test'], email: 'bravo@elsewhere.test', ownerEmail: 'charlie@elsewhere.test', cc: 'delta@elsewhere.test' }, q: db.q, env, email: 'Rob@Example.com', req })
  const out = await res.json()
  assert.equal(res.status, 200)
  assert.deepEqual([out.ok, out.to, out.logged], [true, OWNER, false])
  assert.match(out.note, /^Test sent to rob@example\.com\./)
  assert.equal(outbox.length, 1, 'one email')
  assert.deepEqual(outbox[0]!.to, [OWNER])
  assert.doesNotMatch(JSON.stringify(outbox[0]), /elsewhere\.test/)
  assert.match(outbox[0]!.subject, /^\[Test\] /)
  assert.doesNotMatch(outbox[0]!.html, /track\/(open|click)/)
  assert.equal(db.wrote(/insert into rcg\.newsletter_optins|update rcg\.newsletter_optins|insert into rcg\.newsletter_campaigns/).length, 0, 'no subscriber, no sequence change')
  // Logged as test_sent with no subscriber once the events table takes it.
  const after = fakeDb({ campaign: 'draft', steps, eventsTakeNoSubscriber: true })
  const logged = await (await makeSendTestToMeAction({ fetch: fake })({ body: { campaignId: 'updates', stepIndex: 2, subject: 'From the form', body: WELCOME_STARTER_STEPS[2]!.body }, q: after.q, env, email: OWNER, req })).json()
  assert.equal(logged.logged, true)
  const [event] = after.wrote(/insert into rcg\.newsletter_email_events/)
  assert.match(event!.text, /values \(null, \$1, \$2, \$3, 'test_sent', \$4, \$5::jsonb\)/)
  assert.deepEqual(JSON.parse(String(event!.params[4])), { test: true, to: OWNER, copy: 'form' })
  assert.equal(outbox[1]!.subject, '[Test] From the form')
  assert.deepEqual(outbox[1]!.to, [OWNER])
  // Refused cleanly: mail not set up, an unknown sequence, my own address suppressed.
  const off = await action({ body: { campaignId: 'updates', stepIndex: 0 }, q: db.q, env: { ...env, RESEND_API_KEY: '' }, email: OWNER, req })
  assert.equal(off.status, 400)
  assert.match((await off.json()).error, /can't send a test yet/)
  assert.equal((await action({ body: { campaignId: 'other', stepIndex: 0 }, q: db.q, env, email: OWNER, req })).status, 400)
  const bounced = fakeDb({ campaign: 'draft', steps, optins: [{ id: '1', email: OWNER, first_name: null, status: 'bounced', lead_magnet: 'updates', consent_at: 'x', deleted_at: null }] })
  assert.equal((await action({ body: { campaignId: 'updates', stepIndex: 0 }, q: bounced.q, env, email: OWNER, req })).status, 400)
  assert.equal(outbox.length, 2)
})
