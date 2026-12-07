/**
 * The public and scheduled ends of RCG nurture mail (PLAT-871 line 8), mirroring Business Rocket's
 * /api/newsletter/* routes and its drip and nurture-health crons:
 *   - unsubscribe: GET shows a confirm page (link scanners do not unsubscribe people); POST
 *     unsubscribes, including RFC 8058 one-click from Gmail and Yahoo;
 *   - open pixel and click redirect: signed tokens only, never an open redirect;
 *   - Resend webhook: Svix signature required; a bounce or complaint suppresses the address;
 *   - the daily drip job and the nurture health check: Bearer CRON_SECRET.
 * None of these needs a Staff session. Each answers plainly when the tables or settings are missing.
 */
import { timingSafeEqual } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import { reportNewsletterStaffAlert, resendEventIsBounce, resendEventIsComplaint, resendEventIsDeliveryDelay, resolveClickRedirect, transparentGifBytes, verifyResendWebhook } from '@hskrg/newsletter'
import type { Query } from '../data/query'
import type { NewsletterExtraAction } from '../newsletter-api'
import { RCG_DRIP_CRON_JOB, rcgDripHealthFindings, stampNurtureCronRun } from './health'
import { NURTURE_STAFF_URL, safeErrorText, sendDueNurtureEmails, sendNewsletterTest, sendTestToOwner, unsubscribeNewsletterEmail, type SendDeps } from './send'
import { initBoardNotifySink, syncRcgBoardAlerts } from '@/lib/ops/board-notify-init'
import { TEST_EVENTS_MIGRATION_FILE, findSubscriberByEmail, newsletterReadiness, recordEvent, setSubscriberStatus } from './store'
import { readUnsubscribeToken, trackSecret, verifyTrack } from './track'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'private, no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

function page(title: string, body: string, status = 200) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title>
<style>body{font-family:system-ui,sans-serif;background:#f7f4ee;color:#1a2744;display:grid;place-items:center;min-height:100vh;margin:0}main{background:#fff;border:1px solid #e2ddd3;border-top:4px solid #b8956a;border-radius:12px;padding:32px;max-width:420px;text-align:center}p{color:#4a5568}button{background:#1a2744;color:#fff;border:0;border-radius:8px;padding:10px 18px;font-size:0.9375rem;cursor:pointer}</style></head>
<body><main><h1 style="font-size:1.25rem">${title}</h1>${body}</main></body></html>`
  return new NextResponse(html, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex, nofollow', ...NO_STORE } })
}
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const NOT_VALID = () => page('Link not valid', '<p>This unsubscribe link is not valid. Reply to any of my emails with "unsubscribe" and I will take you off the list.</p>', 400)

export function unsubscribeGet(req: NextRequest, env: Env): NextResponse {
  const token = req.nextUrl.searchParams.get('t') ?? ''
  const email = readUnsubscribeToken(token, env)
  if (!email) return NOT_VALID()
  return page('Unsubscribe', `<p>Stop my emails to <strong>${escape(email)}</strong>?</p>\n<form method="post"><input type="hidden" name="t" value="${escape(token)}"><button type="submit">Unsubscribe</button></form>`)
}

export async function unsubscribePost(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  let token = req.nextUrl.searchParams.get('t') ?? ''
  if (!token) token = String((await req.formData().catch(() => null))?.get('t') ?? '')
  const email = readUnsubscribeToken(token, env)
  if (!email) return NOT_VALID()
  try {
    if (!q) throw new Error('no database')
    await unsubscribeNewsletterEmail(q, email)
  } catch {
    console.error('[nurture] unsubscribe failed')
    return page('Something went wrong', '<p>Please try again, or reply to any of my emails with "unsubscribe".</p>', 500)
  }
  return page('You are unsubscribed', `<p>I will not send more emails to ${escape(email)}.</p>`)
}

export async function trackOpen(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const payload = verifyTrack(req.nextUrl.searchParams.get('e') || '', env)
  if (payload && q) {
    // Tracking must never break the pixel response.
    await recordEvent(q, { subscriberId: payload.subscriberId, campaignId: payload.campaignId, stepIndex: payload.stepIndex, eventType: 'opened', metadata: { ua: (req.headers.get('user-agent') || '').slice(0, 300) }, dedupeKey: `open:${payload.subscriberId}:${payload.campaignId}:${payload.stepIndex}` }).catch(() => null)
  }
  return new NextResponse(new Uint8Array(transparentGifBytes()), { status: 200, headers: { 'Content-Type': 'image/gif', 'Cache-Control': 'no-store, no-cache, must-revalidate, private' } })
}

export async function trackClick(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const secret = trackSecret(env)
  const resolved = secret ? resolveClickRedirect(req.nextUrl.searchParams.get('e') || '', req.nextUrl.searchParams.get('u') || '', secret) : null
  // Only a signed token that binds the same URL is followed; anything else goes home.
  if (!resolved) return NextResponse.redirect(new URL('/', req.url), 302)
  if (q) await recordEvent(q, { subscriberId: resolved.payload.subscriberId, campaignId: resolved.payload.campaignId, stepIndex: resolved.payload.stepIndex, eventType: 'clicked', metadata: { url: resolved.dest, ua: (req.headers.get('user-agent') || '').slice(0, 300) } }).catch(() => null)
  return NextResponse.redirect(resolved.dest, 302)
}

/** Resend bounce / complaint webhook. delivery_delayed is not a bounce. */
export async function resendWebhook(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const rawBody = await req.text()
  const secret = String(env.RESEND_WEBHOOK_SECRET || '').trim()
  const ok = Boolean(secret) && verifyResendWebhook({ rawBody, id: req.headers.get('svix-id'), timestamp: req.headers.get('svix-timestamp'), signature: req.headers.get('svix-signature'), secret })
  if (!ok) return json({ error: 'Unsigned webhook rejected.' }, 401)
  let body: { type?: string; data?: { email_id?: string; to?: string[] | string; email?: string } } | null = null
  try {
    body = JSON.parse(rawBody)
  } catch {
    return json({ ok: true })
  }
  if (!body?.type || resendEventIsDeliveryDelay(body.type) || !q) return json({ ok: true })
  const kind = resendEventIsBounce(body.type) ? 'bounced' : resendEventIsComplaint(body.type) ? 'complained' : null
  const email = (Array.isArray(body.data?.to) ? body.data?.to[0] : body.data?.to) || body.data?.email || ''
  if (!kind || !email) return json({ ok: true })
  try {
    const sub = await findSubscriberByEmail(q, String(email))
    if (sub) {
      await setSubscriberStatus(q, sub.id, kind)
      await recordEvent(q, { subscriberId: sub.id, campaignId: sub.lead_magnet, stepIndex: 0, eventType: kind, providerMessageId: body.data?.email_id || null, dedupeKey: body.data?.email_id ? `${kind}:${body.data.email_id}` : null })
    }
  } catch (err) {
    // 500 so Resend retries: a bounce that is not recorded would keep mail going to a dead address.
    console.error('[nurture] webhook failed', safeErrorText(err))
    return json({ error: 'Could not record that.' }, 500)
  }
  return json({ ok: true })
}

function bearerOk(req: NextRequest, secret: string): boolean {
  const got = Buffer.from(req.headers.get('authorization') || '')
  const want = Buffer.from(`Bearer ${secret}`)
  return got.length === want.length && timingSafeEqual(got, want)
}

function cronGate(req: NextRequest, env: Env): NextResponse | null {
  const secret = String(env.CRON_SECRET || '').trim()
  if (!secret) return json({ error: 'Not scheduled (no CRON_SECRET).' }, 503)
  return bearerOk(req, secret) ? null : json({ error: 'Unauthorized.' }, 401)
}

/** GET /api/cron/nurture-drip. Sends due steps of sequences I started. Stamps the run for the health check. */
export async function nurtureDripCron(req: NextRequest, env: Env, q: Query | null, deps: SendDeps = {}): Promise<NextResponse> {
  const gate = cronGate(req, env)
  if (gate) return gate
  const ready = await newsletterReadiness(q)
  if (!ready.ready || !q) return json({ ok: true, ready: false, sent: 0, missing: ready.missing })
  try {
    const result = await sendDueNurtureEmails(q, env, deps)
    await stampNurtureCronRun(q, RCG_DRIP_CRON_JOB, true, result.skipped ? `skipped: ${result.skipped}` : `sent ${result.sent}${result.failed ? `, failed ${result.failed}` : ''}`)
    return json({ ok: true, ready: true, ...result })
  } catch (err) {
    await stampNurtureCronRun(q, RCG_DRIP_CRON_JOB, false, safeErrorText(err))
    return json({ ok: false }, 500)
  }
}

/**
 * GET /api/cron/nurture-health. Reads only; never sends mail. Files one rolling board card per
 * finding (the same findings show on Notifications). ?alert=0 returns the findings without filing.
 */
export async function nurtureHealthCron(req: NextRequest, env: Env, q: Query | null, file: typeof reportNewsletterStaffAlert = reportNewsletterStaffAlert): Promise<NextResponse> {
  const gate = cronGate(req, env)
  if (gate) return gate
  // PLAT-819: route reportNewsletterStaffAlert through the shared sink (no key = it files nothing).
  initBoardNotifySink()
  const findings = await rcgDripHealthFindings(q)
  if (req.nextUrl.searchParams.get('alert') !== '0') for (const f of findings) file({ org: 'RCG', workspaceId: 'rob-referrals', staffUrl: NURTURE_STAFF_URL, title: f.title, body: f.detail, fingerprint: f.fingerprint })
  // Open Staff notifications (every desk) go to the same "Notifications: RCG" card; preview/dev without a key skip.
  await syncRcgBoardAlerts(q, env)
  return json({ ok: findings.length === 0, findings })
}

/** The desk's Send test action (my press). */
export const sendTestAction: NewsletterExtraAction = async ({ body, q, env }) => {
  try {
    await sendNewsletterTest(q, env, { campaignId: String(body.campaignId || ''), stepIndex: Number(body.stepIndex) || 0, toEmail: String(body.toEmail || '').trim() })
    return json({ ok: true })
  } catch (err) {
    return json({ error: err instanceof Error ? safeErrorText(err).replace(/^Error: /, '') : 'The test did not send.' }, 400)
  }
}

/**
 * The desk's Send test to me action (my press). The address is the signed-in owner's, from the
 * session: a `toEmail` or any other address in the body is ignored.
 */
export const makeSendTestToMeAction = (deps: SendDeps = {}): NewsletterExtraAction => async ({ body, q, env, email }) => {
  const has = typeof body.subject === 'string' && typeof body.body === 'string'
  try {
    const out = await sendTestToOwner(q, env, {
      campaignId: String(body.campaignId || ''),
      stepIndex: Math.max(0, Math.min(11, Math.trunc(Number(body.stepIndex)) || 0)),
      ownerEmail: email,
      copy: has ? { subject: String(body.subject), body: String(body.body) } : null,
    }, deps)
    return json({ ok: true, to: out.to, logged: out.logged, note: `Test sent to ${out.to}. Its subject starts with [Test].${out.logged ? '' : ` It is not in the event log yet: that needs ${TEST_EVENTS_MIGRATION_FILE}.`}` })
  } catch (err) {
    return json({ error: err instanceof Error ? safeErrorText(err).replace(/^Error: /, '') : 'The test did not send.' }, 400)
  }
}
export const sendTestToMeAction = makeSendTestToMeAction()
