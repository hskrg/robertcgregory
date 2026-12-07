/**
 * The RCG nurture send engine (PLAT-871 line 8): Business Rocket's web/lib/lead-capture.ts drip
 * sender on RCG's tables, sending through RCG's own Resend domain.
 *
 * Nothing here runs on its own decision. A sequence sends only after I press Save as active on it
 * (that press also starts the people already waiting in it); the daily job then sends each due
 * step once. Every send passes the shared hard gate first (footer, unsubscribe, postal address,
 * sender, my writing rules, unfilled merge tags, suppressed address).
 *
 * One send per subscriber, sequence and step: a row is claimed before it is sent, a step that
 * already has a sent event only advances, and the sent event's dedupe key is unique in the table.
 */
import { randomUUID } from 'node:crypto'
import { applyMergeTags, gateNewsletterSend, listUnsubscribeHeaders, reportNewsletterStaffAlert } from '@hskrg/newsletter'
import { SITE_ORIGIN } from '@/lib/site/pages'
import { initBoardNotifySink } from '@/lib/ops/board-notify-init'
import { RCG_WORKSPACE, str, type Query } from '../data/query'
import { newsletterFrom, newsletterMailReadiness, newsletterPostalAddress } from './mail'
import { rcgNewsletterRules } from './rules'
import { T, campaignSendState, findSubscriberByEmail, loadCampaignSteps, recordEvent, recordTestToOwner, unsubscribeEmail } from './store'
import { unsubscribeUrl, wrapNewsletterHtml } from './track'

type Env = Record<string, string | undefined>
export type NurtureAlert = { title: string; body: string; fingerprint: string }
export type SendDeps = { fetch?: typeof fetch; alert?: (a: NurtureAlert) => void }

export const RESEND_ENDPOINT = 'https://api.resend.com/emails'
export const NURTURE_STAFF_URL = `${SITE_ORIGIN}/staff/nurture-sequences`
/** RCG has no audit page: the {{audit}} tag opens the Find projects board. */
export const RCG_CTA_URL = `${SITE_ORIGIN}/find-projects`
export const MAX_DRIP_FAILURES = 3
/** The job runs once a day; rows due within this window count as due now (PLAT-813). */
export const DUE_GRACE_MINUTES = 60

const defaultAlert = (a: NurtureAlert) => { initBoardNotifySink(); reportNewsletterStaffAlert({ org: 'RCG', workspaceId: 'rob-referrals', staffUrl: NURTURE_STAFF_URL, ...a }) }

/** Error text that is safe to store and show: no addresses, no secrets, short. */
export function safeErrorText(error: unknown): string {
  const raw = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
  return raw
    .replace(/[^\s@]+@[^\s@]+/g, '[email]')
    .replace(/(key|token|secret|password|pass|bearer)(["'\s:=]+)[^\s"',]+/gi, '$1$2[redacted]')
    .slice(0, 300)
}

export function dripSentDedupeKey(subscriberId: string, campaignId: string, step: number): string {
  return `sent:${subscriberId}:${campaignId}:${step}`
}

const absolute = (path: string) => (!path ? SITE_ORIGIN : path.startsWith('https://') ? path : `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`)

export function renderDripBody(body: string, ctx: { firstName?: string | null; downloadPath: string; unsubscribeUrl: string }): string {
  const name = (ctx.firstName || '').trim()
  // The shared applyMergeTags ignores {{first_name|fallback}}; resolve those first.
  const withFallbacks = body.replace(/\{\{\s*(first_name|firstname)\s*\|([^}]*)\}\}/gi, (_m, _k, fallback: string) => name || fallback.trim())
  return applyMergeTags(withFallbacks, { firstName: ctx.firstName, downloadUrl: absolute(ctx.downloadPath), auditUrl: RCG_CTA_URL, unsubscribeUrl: ctx.unsubscribeUrl })
}

/** The plain-text footer on every nurture email: who I am, my postal address, why, and the way out. */
export function newsletterFooter(env: Env, unsubscribe: string): string {
  const from = newsletterFrom(env)
  return `\n\n--\n${from?.name || 'Rob Gregory'}\n${newsletterPostalAddress(env)}\nYou are getting this because you signed up for my emails at robertcgregory.com.\nUnsubscribe: ${unsubscribe}`
}

const escapeHtml = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/**
 * Plain text to the HTML part: escaped, with bare https links made clickable so the click redirect
 * can count them. Line breaks stay as newlines: the shared wrapper turns each into one <br>.
 */
export function textToHtml(text: string): string {
  return text
    .split(/(https?:\/\/[^\s<>"']+)/g)
    .map((part, i) => {
      if (i % 2 === 0) return escapeHtml(part)
      const tail = part.match(/[.,;:!?)\]]+$/)?.[0] || ''
      const url = tail ? part.slice(0, -tail.length) : part
      return `<a href="${url}">${escapeHtml(url)}</a>${escapeHtml(tail)}`
    })
    .join('')
}

/** One email through Resend. Throws with the status only; the provider's message never leaves here unredacted. */
export async function resendSend(env: Env, msg: { to: string; subject: string; text: string; html?: string; headers?: Record<string, string> }, f: typeof fetch = fetch): Promise<string | null> {
  const from = newsletterFrom(env)
  const key = String(env.RESEND_API_KEY || '').trim()
  if (!from || !key) throw new Error('Nurture mail is not set up.')
  const res = await f(RESEND_ENDPOINT, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: `${from.name} <${from.email}>`, to: [msg.to], subject: msg.subject, text: msg.text, ...(msg.html ? { html: msg.html } : {}), ...(msg.headers ? { headers: msg.headers } : {}) }),
  })
  if (!res.ok) {
    const detail = (await res.json().catch(() => null)) as { name?: unknown; message?: unknown } | null
    throw new Error(`Resend answered ${res.status}${detail?.name ? ` (${String(detail.name).slice(0, 60)})` : ''}`)
  }
  const out = (await res.json().catch(() => null)) as { id?: unknown } | null
  return out?.id ? String(out.id) : null
}

type StepResult = { nextWait: number | null; skipped?: true } | null

/**
 * Send one step to one subscriber. Null: there is no such step, or the gate says skip (suppressed).
 * Throws when the copy still fails the gate or the provider refuses, so the caller counts a failure.
 */
export async function sendStep(
  q: Query,
  env: Env,
  input: { email: string; campaignId: string; step: number; downloadPath: string; eventType?: 'sent' | 'test_sent'; dedupeKey?: string | null },
  deps: SendDeps = {},
): Promise<StepResult> {
  const steps = await loadCampaignSteps(q, input.campaignId)
  const match = steps.find((s) => s.stepIndex === input.step)
  if (!match) return null
  const nextWait = steps.find((s) => s.stepIndex === input.step + 1)?.waitDays ?? null
  if (match.isActive === false) return { nextWait, skipped: true }
  const sub = await findSubscriberByEmail(q, input.email, input.campaignId)
  if (!sub || sub.deleted_at) return null
  const unsubscribe = unsubscribeUrl(input.email, env)
  const from = newsletterFrom(env)
  if (!unsubscribe || !from) throw new Error('Nurture mail is not set up.')
  const ctx = { firstName: sub.first_name, downloadPath: input.downloadPath, unsubscribeUrl: unsubscribe }
  const body = renderDripBody(match.body, ctx)
  const footer = newsletterFooter(env, unsubscribe)
  const listHeaders = listUnsubscribeHeaders(unsubscribe)
  const pf = await gateNewsletterSend({
    id: `${input.campaignId}:${input.step}:${sub.id}`,
    title: `${input.campaignId} step ${input.step + 1}`,
    subject: renderDripBody(match.subject, ctx),
    text: `${body}${footer}`,
    headers: listHeaders,
    fromName: from.name,
    to: { email: input.email, status: sub.status },
    legalName: from.name,
    postalAddress: newsletterPostalAddress(env),
    unsubscribeUrl: unsubscribe,
    brand: await rcgNewsletterRules(q),
  })
  if (!pf.ok && pf.skip) return null
  if (!pf.ok) throw new Error(`Preflight: ${pf.reason}`)
  // The HTML shows the same (possibly repaired) copy, without the plain-text footer.
  const htmlText = pf.repaired && pf.text.includes(footer) ? pf.text.slice(0, pf.text.indexOf(footer)) : body
  const html = wrapNewsletterHtml({ body: `${textToHtml(htmlText)}\n\n<a href="${unsubscribe}">Unsubscribe</a>`, subscriberId: sub.id, campaignId: input.campaignId, stepIndex: input.step }, env)
  const providerId = await resendSend(env, { to: input.email, subject: pf.subject, text: pf.text, html, headers: { ...listHeaders, ...pf.headers } }, deps.fetch)
  await recordEvent(q, { subscriberId: sub.id, campaignId: input.campaignId, stepIndex: input.step, eventType: input.eventType || 'sent', providerMessageId: providerId, dedupeKey: input.dedupeKey ?? null }).catch(() => null)
  return { nextWait }
}

/**
 * Start the people waiting in a sequence: subscribed, consent on file, never mailed, not scheduled.
 * Called only from Save as active (my press). Their first email goes with the next daily run.
 */
export async function enrolWaiting(q: Query, campaignId: string): Promise<number> {
  const r = await q(
    `update ${T.optins} o set next_drip_at = now(), drip_step = 0, updated_at = now()
      where o.lead_magnet = $1 and o.workspace_id = $2 and o.deleted_at is null and o.status = 'subscribed' and o.unsubscribed_at is null
        and o.consent_at is not null and o.next_drip_at is null and o.drip_step = 0
        and not exists (select 1 from ${T.events} e where e.subscriber_id = o.id and e.event_type = 'sent')
      returning o.id`,
    [campaignId, RCG_WORKSPACE],
  )
  return r.rows.length
}

const RELEASE = `update ${T.optins} set claimed_at = null, claim_id = null where id = $1 and claim_id = $2`
const ADVANCE = `drip_step = drip_step + 1, next_drip_at = case when $2::text is null then null else now() + ($2 || ' days')::interval end, claimed_at = null, claim_id = null, updated_at = now()`

export type SendDueResult = { sent: number; skipped?: 'mail-not-ready'; missing?: string[]; failed?: number }

/**
 * The daily drip run: send each due step of every started sequence, once. With `onlyId` it looks at
 * that one subscriber only (a new sign-up to a running sequence gets the first email right away,
 * under the same claim, gate and once-only rules).
 */
export async function sendDueNurtureEmails(q: Query, env: Env, deps: SendDeps = {}, limit = 25, onlyId: string | null = null): Promise<SendDueResult> {
  const mail = newsletterMailReadiness(env, true)
  if (!mail.ready) return { sent: 0, skipped: 'mail-not-ready', missing: mail.missing }
  const alert = deps.alert || defaultAlert
  const claimId = randomUUID()
  const due = await q(
    `update ${T.optins} set claimed_at = now(), claim_id = $1, updated_at = now()
      where id in (
        select o.id from ${T.optins} o join ${T.campaigns} c on c.id = o.lead_magnet
         where c.status = 'active' and c.deleted_at is null and o.workspace_id = $3 and o.deleted_at is null
           and o.unsubscribed_at is null and o.status = 'subscribed' and o.consent_at is not null
           and o.next_drip_at is not null and o.next_drip_at <= now() + interval '${DUE_GRACE_MINUTES} minutes'
           and (o.claimed_at is null or o.claimed_at < now() - interval '30 minutes')
           and ($4::bigint is null or o.id = $4::bigint)
         order by o.next_drip_at
         for update of o skip locked
         limit $2
      )
      returning id::text, email, drip_step, lead_magnet`,
    [claimId, limit, RCG_WORKSPACE, onlyId && /^\d{1,18}$/.test(onlyId) ? onlyId : null],
  )
  let sent = 0
  let failed = 0
  for (const row of due.rows) {
    const id = str(row.id)
    const campaignId = str(row.lead_magnet)
    const step = Number(row.drip_step) || 0
    try {
      const steps = await loadCampaignSteps(q, campaignId)
      const waitAfter = steps.find((s) => s.stepIndex === step + 1)?.waitDays ?? null
      // Never send a step twice: one that already has a sent event only advances.
      const already = await q(`select 1 from ${T.events} where subscriber_id = $1 and campaign_id = $2 and step_index = $3 and event_type = 'sent' limit 1`, [id, campaignId, step])
      if (already.rows.length) {
        await q(`update ${T.optins} set ${ADVANCE} where id = $1 and claim_id = $3`, [id, waitAfter == null ? null : String(waitAfter), claimId])
        continue
      }
      const state = await campaignSendState(q, campaignId)
      const message = state.active ? await sendStep(q, env, { email: str(row.email), campaignId, step, downloadPath: state.downloadPath, dedupeKey: dripSentDedupeKey(id, campaignId, step) }, deps) : null
      if (!message) {
        // No such step (the sequence is finished for this person) ends the drip; anything else just releases the claim.
        if (state.active && !steps.some((s) => s.stepIndex === step)) await q(`update ${T.optins} set next_drip_at = null, drip_status = 'COMPLETED', claimed_at = null, claim_id = null, updated_at = now() where id = $1 and claim_id = $2`, [id, claimId])
        else await q(RELEASE, [id, claimId])
        continue
      }
      await q(`update ${T.optins} set ${ADVANCE}, drip_failures = 0 where id = $1 and claim_id = $3`, [id, message.nextWait == null ? null : String(message.nextWait), claimId]).catch(async (advanceError) => {
        // The email already went out: a failed advance must never cause a resend. Hold the row for me.
        console.error('[nurture] advance failed after send', campaignId, `step ${step}`, safeErrorText(advanceError))
        await q(`update ${T.optins} set next_drip_at = null, claimed_at = null, claim_id = null where id = $1 and claim_id = $2`, [id, claimId]).catch(() => null)
      })
      if (!message.skipped) sent += 1
    } catch (error) {
      failed += 1
      const reason = safeErrorText(error)
      console.error('[nurture] drip step failed', campaignId, `step ${step}`, reason)
      // Back off one day per failure; after MAX_DRIP_FAILURES hold the row so it stops retrying.
      const held = await q(
        `update ${T.optins} set drip_failures = drip_failures + 1,
                next_drip_at = case when drip_failures + 1 >= $3 then null else now() + interval '1 day' end,
                claimed_at = null, claim_id = null, updated_at = now()
          where id = $1 and claim_id = $2 returning drip_failures`,
        [id, claimId, MAX_DRIP_FAILURES],
      ).catch(() => null)
      const failures = held?.rows[0]?.drip_failures == null ? null : Number(held.rows[0].drip_failures)
      alert({
        title: 'RCG nurture drip send failed',
        body: `A due drip step failed for sequence ${campaignId} (step ${step + 1}). Error: ${reason}${failures != null && failures >= MAX_DRIP_FAILURES ? ` Held after ${failures} failures; no more automatic retries for this row.` : ''}`,
        fingerprint: `newsletter-send:rcg:${campaignId}:${step}`,
      })
    }
  }
  return { sent, ...(failed ? { failed } : {}) }
}

/**
 * Send test, my press. Like Business Rocket it goes only to an address that is a subscriber of the
 * sequence with consent on file and still subscribed, and it is logged as test_sent (it never
 * moves the drip).
 */
export async function sendNewsletterTest(q: Query, env: Env, input: { campaignId: string; stepIndex: number; toEmail: string }, deps: SendDeps = {}): Promise<{ ok: true }> {
  const mail = newsletterMailReadiness(env, true)
  if (!mail.ready) throw new Error(`I can't send a test yet. ${mail.missing.join(' ')}`)
  const sub = await findSubscriberByEmail(q, input.toEmail, input.campaignId)
  if (!sub || sub.deleted_at) throw new Error('A test goes only to a subscriber of this sequence. Add the address on Subscribers first.')
  if (!sub.consent_at) throw new Error('This address has no consent on file.')
  if (sub.status !== 'subscribed') throw new Error('This address is unsubscribed or suppressed, so I do not mail it.')
  const claimId = randomUUID()
  const claimed = await q(
    `update ${T.optins} set claimed_at = now(), claim_id = $2
      where id = $1 and consent_at is not null and status = 'subscribed' and deleted_at is null and (claimed_at is null or claimed_at < now() - interval '2 minutes') returning id`,
    [sub.id, claimId],
  )
  if (!claimed.rows.length) throw new Error('A send for this address is already in progress.')
  try {
    const state = await campaignSendState(q, input.campaignId)
    const ok = await sendStep(q, env, { email: input.toEmail, campaignId: input.campaignId, step: input.stepIndex, downloadPath: state.downloadPath, eventType: 'test_sent' }, deps)
    if (!ok || ok.skipped) throw new Error('That step has no copy, or it is paused.')
    return { ok: true }
  } finally {
    await q(RELEASE, [sub.id, claimId]).catch(() => null)
  }
}

export const TEST_SUBJECT_PREFIX = '[Test] '

/**
 * "Send test to me" (my press): one email of a sequence to the signed-in owner's own address, and
 * only that address. `ownerEmail` comes from the Staff session, never from the request body, so
 * there is no way to aim it at anyone else. It needs no subscriber and makes none.
 *
 * The copy is what is in the form when given (so I can test before I save), otherwise the saved
 * step. It passes the same send gate as a real email, carries the real footer, and its subject
 * starts with [Test]. It is logged as test_sent with no subscriber (that needs the small migration
 * db/plat-871-rcg-newsletter-test-events.sql; until then the test still sends and `logged` is
 * false). It never moves a drip, and the unsubscribe link in it only acts on my own address.
 */
export async function sendTestToOwner(
  q: Query,
  env: Env,
  input: { campaignId: string; stepIndex: number; ownerEmail: string; copy?: { subject: string; body: string } | null },
  deps: SendDeps = {},
): Promise<{ ok: true; to: string; logged: boolean }> {
  const mail = newsletterMailReadiness(env, true)
  if (!mail.ready) throw new Error(`I can't send a test yet. ${mail.missing.join(' ')}`)
  const to = input.ownerEmail.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) throw new Error('I could not read my own address from the Staff session.')
  const campaign = (await q(`select download_path from ${T.campaigns} where id = $1 and workspace_id = $2 and deleted_at is null`, [input.campaignId, RCG_WORKSPACE])).rows[0]
  if (!campaign) throw new Error('That sequence is not on the desk.')
  const saved = (await loadCampaignSteps(q, input.campaignId)).find((s) => s.stepIndex === input.stepIndex)
  const subjectRaw = (input.copy?.subject ?? saved?.subject ?? '').trim().slice(0, 180)
  const bodyRaw = (input.copy?.body ?? saved?.body ?? '').trim().slice(0, 12000)
  if (!subjectRaw || !bodyRaw) throw new Error('That email has no subject or no body yet.')
  // My own address is never mailed once it has bounced or complained, test or not.
  const mine = await findSubscriberByEmail(q, to)
  if (mine && (mine.status === 'bounced' || mine.status === 'complained')) throw new Error('My own address is marked as bounced or complained, so I do not mail it.')
  const unsubscribe = unsubscribeUrl(to, env)
  const from = newsletterFrom(env)
  if (!unsubscribe || !from) throw new Error('Nurture mail is not set up.')
  const ctx = { firstName: 'Rob', downloadPath: str(campaign.download_path), unsubscribeUrl: unsubscribe }
  const body = renderDripBody(bodyRaw, ctx)
  const footer = newsletterFooter(env, unsubscribe)
  const listHeaders = listUnsubscribeHeaders(unsubscribe)
  const pf = await gateNewsletterSend({
    id: `${input.campaignId}:${input.stepIndex}:test`,
    title: `${input.campaignId} step ${input.stepIndex + 1} (test)`,
    subject: renderDripBody(subjectRaw, ctx),
    text: `${body}${footer}`,
    headers: listHeaders,
    fromName: from.name,
    to: { email: to, status: 'subscribed' },
    legalName: from.name,
    postalAddress: newsletterPostalAddress(env),
    unsubscribeUrl: unsubscribe,
    brand: await rcgNewsletterRules(q),
  })
  if (!pf.ok) throw new Error(`Preflight: ${pf.skip ? 'this address is suppressed.' : pf.reason}`)
  const htmlText = pf.repaired && pf.text.includes(footer) ? pf.text.slice(0, pf.text.indexOf(footer)) : body
  // No open pixel and no click redirect: a test has no subscriber to count against.
  const html = `${textToHtml(htmlText).replace(/\n/g, '<br>\n')}<br>\n<br>\n<a href="${unsubscribe}">Unsubscribe</a>`
  const providerId = await resendSend(env, { to, subject: `${TEST_SUBJECT_PREFIX}${pf.subject}`, text: pf.text, html, headers: { ...listHeaders, ...pf.headers } }, deps.fetch)
  const logged = await recordTestToOwner(q, { campaignId: input.campaignId, stepIndex: input.stepIndex, providerMessageId: providerId, to, fromForm: Boolean(input.copy) })
  return { ok: true, to, logged }
}

/** Public unsubscribe: every row for the address, plus one event on its newest row. */
export async function unsubscribeNewsletterEmail(q: Query, email: string): Promise<void> {
  const changed = await unsubscribeEmail(q, email)
  if (!changed) return
  const sub = await findSubscriberByEmail(q, email)
  if (sub) await recordEvent(q, { subscriberId: sub.id, campaignId: sub.lead_magnet, stepIndex: 0, eventType: 'unsubscribed' }).catch(() => null)
}
