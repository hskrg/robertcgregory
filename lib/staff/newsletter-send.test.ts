/**
 * PLAT-871 line 8 part c, no database: the public routes and crons refuse cleanly when unsigned or
 * not set up, links are signed with NEWSLETTER_TRACK_SECRET only, and the drip health rules.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { NextRequest } from 'next/server'
import type { Query } from './data/query'
import { assessDripHealth, rcgDripHealthFindings } from './newsletter/health'
import { NEWSLETTER_SEND_BUILT, newsletterMailReadiness, newsletterPostalAddress } from './newsletter/mail'
import { nurtureDripCron, nurtureHealthCron, resendWebhook, trackClick, trackOpen, unsubscribeGet, unsubscribePost } from './newsletter/public-api'
import { newsletterFooter, renderDripBody, resendSend, safeErrorText, sendDueNurtureEmails, textToHtml } from './newsletter/send'
import { readUnsubscribeToken, unsubscribeUrl, verifyTrack, wrapNewsletterHtml } from './newsletter/track'
import { buildRcgNotifications } from './notifications'

const root = join(import.meta.dirname, '..', '..')
const env = { NEWSLETTER_TRACK_SECRET: 's'.repeat(24), RCG_NEWSLETTER_FROM: 'Rob Gregory <rob@mail.example.com>', RCG_NEWSLETTER_POSTAL_ADDRESS: '1 Main St, Town, ST 00000', RESEND_API_KEY: 're_test_12345678', RESEND_WEBHOOK_SECRET: 'whsec_dGVzdA==', CRON_SECRET: 'c'.repeat(16) }
const get = (path: string, headers: Record<string, string> = {}) => new NextRequest(`https://robertcgregory.com${path}`, { headers })
const never: Query = async () => {
  throw new Error('no statement may run')
}

test('PLAT-871 nurture: links are signed with NEWSLETTER_TRACK_SECRET only; no secret, no link', () => {
  assert.equal(unsubscribeUrl('ann@example.com', {}), '')
  assert.equal(unsubscribeUrl('ann@example.com', { NEWSLETTER_TRACK_SECRET: 'short' }), '')
  const url = unsubscribeUrl('ann@example.com', env)
  assert.match(url, /^https:\/\/robertcgregory\.com\/api\/newsletter\/unsubscribe\?t=/)
  const token = new URL(url).searchParams.get('t')!
  assert.equal(readUnsubscribeToken(token, env), 'ann@example.com')
  assert.equal(readUnsubscribeToken(token, { NEWSLETTER_TRACK_SECRET: 'x'.repeat(24) }), null)
  assert.equal(readUnsubscribeToken(token, {}), null)
  const html = wrapNewsletterHtml({ body: textToHtml('See https://robertcgregory.com/about.\nBye'), subscriberId: '7', campaignId: 'welcome', stepIndex: 0 }, env)
  assert.equal((html.match(/<br>/g) || []).length, 1, 'one line break per newline')
  const open = new URL(html.match(/src="([^"]+)"/)![1]!)
  assert.deepEqual(verifyTrack(open.searchParams.get('e')!, env), { v: 1, subscriberId: '7', campaignId: 'welcome', stepIndex: 0 })
  assert.equal(verifyTrack(open.searchParams.get('e')!, {}), null)
  assert.match(html, /track\/click\?e=[^"]+&u=https%3A%2F%2Frobertcgregory\.com%2Fabout">https:\/\/robertcgregory\.com\/about<\/a>\./)
})

test('PLAT-871 nurture: body tags, the footer and safe error text', () => {
  const ctx = { firstName: '', downloadPath: '/platforms', unsubscribeUrl: 'https://x/u' }
  assert.equal(renderDripBody('Hi {{first_name|there}}, {{download}} {{audit}}', ctx), 'Hi there, https://robertcgregory.com/platforms https://robertcgregory.com/find-projects')
  assert.equal(renderDripBody('Hi {{first_name|there}}', { ...ctx, firstName: 'Ann' }), 'Hi Ann')
  const footer = newsletterFooter(env, 'https://x/u')
  assert.match(footer, /Rob Gregory\n1 Main St, Town, ST 00000\nYou are getting this because you signed up for my emails at robertcgregory\.com\.\nUnsubscribe: https:\/\/x\/u$/)
  assert.equal(newsletterPostalAddress({ ROB_REFERRALS_POSTAL_ADDRESS: '2 Side St, Town' }), '2 Side St, Town')
  assert.equal(textToHtml('<b> & "x"'), '&lt;b&gt; &amp; &quot;x&quot;')
  const safe = safeErrorText(new Error('could not mail ann@example.com with key: re_live_abc123'))
  assert.doesNotMatch(safe, /ann@example\.com|re_live_abc123/)
  assert.equal(NEWSLETTER_SEND_BUILT, true)
})

test('PLAT-871 nurture: Resend gets the key as a bearer and my sender; a refusal carries the status only', async () => {
  let seen: { url: string; init: RequestInit } | null = null
  const ok = (async (url: string, init: RequestInit) => ((seen = { url, init }), new Response(JSON.stringify({ id: 're_1' }), { status: 200 }))) as unknown as typeof fetch
  assert.equal(await resendSend(env, { to: 'ann@example.com', subject: 'Hi', text: 'Body' }, ok), 're_1')
  assert.equal(seen!.url, 'https://api.resend.com/emails')
  assert.equal((seen!.init.headers as Record<string, string>).Authorization, 'Bearer re_test_12345678')
  assert.equal(JSON.parse(String(seen!.init.body)).from, 'Rob Gregory <rob@mail.example.com>')
  const no = (async () => new Response(JSON.stringify({ name: 'missing_api_key', message: 'secret detail' }), { status: 401 })) as unknown as typeof fetch
  await assert.rejects(resendSend(env, { to: 'ann@example.com', subject: 'Hi', text: 'Body' }, no), /^Error: Resend answered 401 \(missing_api_key\)$/)
  await assert.rejects(resendSend({}, { to: 'a@b.co', subject: 'x', text: 'y' }, ok), /not set up/)
})

test('PLAT-871 nurture: the drip run sends nothing until every mail setting is there', async () => {
  const r = await sendDueNurtureEmails(never, { RESEND_API_KEY: 're_test_12345678' })
  assert.equal(r.sent, 0)
  assert.equal(r.skipped, 'mail-not-ready')
  assert.ok(r.missing!.some((m) => m.startsWith('RCG_NEWSLETTER_FROM is not set')))
  assert.equal(newsletterMailReadiness(env).ready, true)
})

test('PLAT-871 nurture: crons need Bearer CRON_SECRET and answer ready:false before the tables exist', async () => {
  assert.equal((await nurtureDripCron(get('/api/cron/nurture-drip'), {}, never)).status, 503)
  assert.equal((await nurtureDripCron(get('/api/cron/nurture-drip'), env, never)).status, 401)
  assert.equal((await nurtureDripCron(get('/api/cron/nurture-drip', { authorization: 'Bearer wrong-secret-0000' }), env, never)).status, 401)
  assert.equal((await nurtureHealthCron(get('/api/cron/nurture-health'), env, never)).status, 401)
  const auth = { authorization: `Bearer ${env.CRON_SECRET}` }
  const noDb = await nurtureDripCron(get('/api/cron/nurture-drip', auth), env, null)
  assert.deepEqual([noDb.status, (await noDb.json()).ready], [200, false])
  const noTables: Query = async (_t, params = []) => ({ rows: (params[0] as string[]).map((name) => ({ name, present: false, rights: '' })) })
  const before = await (await nurtureDripCron(get('/api/cron/nurture-drip', auth), env, noTables)).json()
  assert.deepEqual([before.ok, before.ready, before.sent], [true, false, 0])
  const filed: unknown[] = []
  const health = await nurtureHealthCron(get('/api/cron/nurture-health', auth), env, noTables, (a) => void filed.push(a))
  assert.deepEqual(await health.json(), { ok: true, findings: [] })
  assert.equal(filed.length, 0)
  assert.deepEqual(await rcgDripHealthFindings(null), [])
})

test('PLAT-871 nurture: public routes never trust an unsigned request', async () => {
  const bad = unsubscribeGet(get('/api/newsletter/unsubscribe?t=forged'), env)
  assert.equal(bad.status, 400)
  assert.equal(bad.headers.get('x-robots-tag'), 'noindex, nofollow')
  assert.equal((await unsubscribePost(new NextRequest('https://robertcgregory.com/api/newsletter/unsubscribe?t=forged', { method: 'POST' }), env, never)).status, 400)
  const token = new URL(unsubscribeUrl('ann@example.com', env)).searchParams.get('t')!
  const down = await unsubscribePost(new NextRequest(`https://robertcgregory.com/api/newsletter/unsubscribe?t=${token}`, { method: 'POST' }), env, null)
  assert.equal(down.status, 500)
  const copy = `${await bad.text()} ${await down.text()}`
  assert.doesNotMatch(copy, /\b(we|our|us)\b/i)
  // The pixel always answers and records nothing for a forged token; a forged click goes home.
  const pixel = await trackOpen(get('/api/newsletter/track/open?e=forged'), env, never)
  assert.deepEqual([pixel.status, pixel.headers.get('content-type')], [200, 'image/gif'])
  const click = await trackClick(get('/api/newsletter/track/click?e=forged&u=https://evil.example/'), env, never)
  assert.deepEqual([click.status, click.headers.get('location')], [302, 'https://robertcgregory.com/'])
  const hook = (e: Record<string, string | undefined>) => resendWebhook(new NextRequest('https://robertcgregory.com/api/newsletter/webhooks/resend', { method: 'POST', body: '{"type":"email.bounced","data":{"to":["a@b.co"]}}' }), e, never)
  assert.equal((await hook(env)).status, 401)
  assert.equal((await hook({})).status, 401)
})

test('PLAT-871 nurture: drip health rules, and a finding shows on Notifications', () => {
  const now = new Date('2026-12-10T12:00:00Z')
  const base = { brand: 'RCG', now, cronIntervalMs: 86_400_000, lastCronRunAt: '2026-12-10T03:00:00Z', duplicates: [] }
  assert.deepEqual(assessDripHealth({ ...base, activeCampaigns: [], overdue: [{ subscriberId: '1', campaignId: 'welcome', step: 0, dueAt: '2026-12-01T00:00:00Z', blocked: null }] }), [], 'nothing started, nothing to report')
  const found = assessDripHealth({
    ...base,
    activeCampaigns: ['welcome'],
    lastCronRunAt: '2026-12-07T03:00:00Z',
    overdue: [
      { subscriberId: '1', campaignId: 'welcome', step: 1, dueAt: '2026-12-08T00:00:00Z', blocked: null },
      { subscriberId: '2', campaignId: 'welcome', step: 0, dueAt: '2026-12-08T00:00:00Z', blocked: 'no consent on file' },
      { subscriberId: '3', campaignId: 'welcome', step: 0, dueAt: '2026-12-10T06:00:00Z', blocked: null },
    ],
    duplicates: [{ subscriberId: '1', campaignId: 'welcome', step: 0, sends: 2, lastAt: '2026-12-09T15:00:00Z' }],
  })
  assert.deepEqual(found.map((f) => f.kind), ['overdue', 'blocked', 'cron-stale', 'duplicate-send'])
  assert.match(found[0]!.title, /^RCG nurture: 1 drip step/)
  const notes = buildRcgNotifications({ health: null, checks: [], deskEvents: [], emailSteps: [], failedPosts: [], seo: null, nurture: found })
  assert.deepEqual(notes.map((n) => n.id).sort(), ['nurture:rob-referrals:blocked', 'nurture:rob-referrals:cron-stale', 'nurture:rob-referrals:duplicate-send', 'nurture:rob-referrals:overdue'])
  assert.ok(notes.every((n) => n.href === '/staff/nurture-sequences' && n.brand === 'RCG'))
})

test('PLAT-871 nurture: the two daily jobs are scheduled, and the public routes exist', () => {
  const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8')) as { crons: { path: string; schedule: string }[] }
  assert.deepEqual(vercel.crons.map((c) => c.path).slice(0, 2), ['/api/cron/nurture-drip', '/api/cron/nurture-health'])
  for (const f of ['newsletter/unsubscribe', 'newsletter/track/open', 'newsletter/track/click', 'newsletter/webhooks/resend', 'cron/nurture-drip', 'cron/nurture-health']) assert.match(readFileSync(join(root, 'app/api', f, 'route.ts'), 'utf8'), /public-api/)
})
