/**
 * The public "Get my updates" sign-up on robertcgregory.com (PLAT-871): Business Rocket's lead
 * capture (web/lib/lead-capture.ts + /api/lead-capture) on RCG's tables, in my voice.
 *
 *   POST /api/newsletter/optin   { email, firstName?, source, page, company (honeypot) }
 *
 * Same protections as Business Rocket, plus a rate limit:
 *   - honeypot: a filled `company` field answers "thanks" and stores nothing;
 *   - consent: the text the person saw is stored with the row (consent_at, consent_type,
 *     consent_text, source_url, opt_in_source). Nothing is pre-ticked: pressing the button under
 *     that text is the consent;
 *   - one row per address (unique index): a second sign-up answers the same "thanks" and changes
 *     nothing, so the answer never says whether an address is already on my list;
 *   - a suppressed address (unsubscribed, bounced, complained) is never put back by this form;
 *   - rate limit: a few tries per visitor in ten minutes, and a ceiling on new sign-ups per hour
 *     that holds across servers (counted from the table).
 *
 * It works before a sequence is active. The person is stored as subscribed in my welcome sequence
 * (made as a draft when there is none) and waits; my press on Save as active starts everyone who
 * is waiting. When the sequence is already active, a new sign-up starts by itself: the first email
 * goes out right then, and if that fails the daily job sends it. Nothing here activates anything.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { publicFormMaySubscribe } from '@hskrg/newsletter'
import { SITE_ORIGIN } from '@/lib/site/pages'
import { RCG_WORKSPACE, str, type Query } from '../data/query'
import { safeErrorText, sendDueNurtureEmails, type SendDeps } from './send'
import { UPDATES_SEQUENCE_ID, ensureUpdatesSequence, updatesSequenceState } from './starter'
import { OPTIN_CONSENT_TEXT, OPTIN_CONSENT_TYPE, OPTIN_SOURCES, OPTIN_THANKS, isOptInSource, optInSourceLabel, type OptInSource } from './optin-copy'
import { T, findSubscriberByEmail } from './store'

type Env = Record<string, string | undefined>

export { OPTIN_CONSENT_TEXT, OPTIN_CONSENT_TYPE, OPTIN_SOURCES, OPTIN_THANKS, isOptInSource, optInSourceLabel, type OptInSource }

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i

export function normalizeOptInEmail(raw: unknown): string | null {
  const email = String(raw ?? '').trim().toLowerCase()
  return email.length <= 254 && EMAIL_RE.test(email) ? email : null
}

/** A first name only: no links, no markup, no line breaks. Empty when it does not look like a name. */
export function cleanFirstName(raw: unknown): string {
  const name = String(raw ?? '').replace(/\s+/g, ' ').trim()
  if (!name || name.length > 60) return ''
  if (/[<>@{}\[\]\\/|=]|https?:|www\./i.test(name)) return ''
  return name
}

/** The page the form was on: a public path of this site. Never a Staff page, never another site. */
export function optInSourceUrl(page: unknown): string | null {
  const path = String(page ?? '').trim()
  if (!/^\/[A-Za-z0-9\-._~/%]{0,180}$/.test(path) || path.startsWith('//')) return null
  if (path === '/staff' || path.startsWith('/staff/') || path.startsWith('/api/')) return null
  return `${SITE_ORIGIN}${path}`
}

export type RateLimiter = (key: string) => boolean

/** In-memory sliding window: true while the key is under `max` tries in `windowMs`. */
export function createRateLimiter(opts: { max: number; windowMs: number; now?: () => number }): RateLimiter {
  const hits = new Map<string, number[]>()
  const now = opts.now ?? Date.now
  return (key) => {
    const t = now()
    const recent = (hits.get(key) || []).filter((at) => t - at < opts.windowMs)
    if (recent.length >= opts.max) {
      hits.set(key, recent)
      return false
    }
    recent.push(t)
    hits.set(key, recent)
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((at) => t - at < opts.windowMs)) hits.delete(k)
    return true
  }
}

export const OPTIN_TRIES_PER_VISITOR = 5
export const OPTIN_WINDOW_MS = 10 * 60 * 1000
/** New sign-ups from the site in one hour, across every server. Past this the form says try later. */
export const OPTIN_HOURLY_CEILING = 120
const visitorLimiter = createRateLimiter({ max: OPTIN_TRIES_PER_VISITOR, windowMs: OPTIN_WINDOW_MS })

export type OptInResult = { stored: 'new' | 'restored' | 'existing' | 'suppressed'; startsNow: boolean; emailed: boolean }

/**
 * Store one sign-up. The welcome sequence is made as a draft when there is none (the row needs a
 * sequence to belong to). `startsNow` is true only when the sequence is already active.
 */
export async function captureOptIn(q: Query, env: Env, input: { email: string; firstName?: string; source: OptInSource; sourceUrl: string }, deps: SendDeps = {}): Promise<OptInResult> {
  await ensureUpdatesSequence(q)
  const { active } = await updatesSequenceState(q)
  const firstName = input.firstName || null
  const existing = await findSubscriberByEmail(q, input.email, UPDATES_SEQUENCE_ID)
  if (existing && !publicFormMaySubscribe(existing.status)) return { stored: 'suppressed', startsNow: false, emailed: false }
  let id = ''
  let stored: OptInResult['stored'] = 'existing'
  if (existing && !existing.deleted_at) {
    // Already on my list: the first consent stands. Only an empty first name is filled in.
    if (firstName && !existing.first_name) await q(`update ${T.optins} set first_name = $2, updated_at = now() where id = $1 and first_name is null`, [existing.id, firstName])
    return { stored: 'existing', startsNow: false, emailed: false }
  }
  if (existing) {
    // I took this address off the desk earlier and it was still subscribed: it signs up again, with new consent.
    const r = await q(
      `update ${T.optins} o
          set deleted_at = null, consent_at = now(), consent_type = $2, consent_text = $3, source = $4, opt_in_source = $4, source_url = $5,
              first_name = coalesce($6, first_name), claimed_at = null, claim_id = null, updated_at = now(),
              next_drip_at = case when $7::boolean and o.drip_step = 0
                                   and not exists (select 1 from ${T.events} e where e.subscriber_id = o.id and e.event_type = 'sent') then now() else null end
        where o.id = $1 and o.deleted_at is not null and o.status = 'subscribed'
        returning o.id::text, (o.next_drip_at is not null) as due`,
      [existing.id, OPTIN_CONSENT_TYPE, OPTIN_CONSENT_TEXT, input.source, input.sourceUrl, firstName, active],
    )
    if (!r.rows[0]) return { stored: 'existing', startsNow: false, emailed: false }
    id = str(r.rows[0].id)
    stored = 'restored'
    if (r.rows[0].due !== true) return { stored, startsNow: false, emailed: false }
  } else {
    const r = await q(
      `insert into ${T.optins} (workspace_id, email, first_name, source, opt_in_source, source_url, lead_magnet, tags, status, consent_at, consent_type, consent_text, double_opt_in, drip_step, next_drip_at)
       values ($1, $2, $3, $4, $4, $5, $6, $7, 'subscribed', now(), $8, $9, false, 0, case when $10::boolean then now() else null end)
       on conflict (lower(email), lead_magnet) do nothing
       returning id::text`,
      [RCG_WORKSPACE, input.email, firstName, input.source, input.sourceUrl, UPDATES_SEQUENCE_ID, ['site_optin', `source:${input.source}`], OPTIN_CONSENT_TYPE, OPTIN_CONSENT_TEXT, active],
    )
    // No row back: the same address was stored a moment ago (a double press). One row, one welcome.
    if (!r.rows[0]) return { stored: 'existing', startsNow: false, emailed: false }
    id = str(r.rows[0].id)
    stored = 'new'
  }
  if (!active) return { stored, startsNow: false, emailed: false }
  // The sequence is running, so this person starts by themselves: the first email now, through the
  // same claim, gate and once-only rules as the daily job. If it fails the row stays due for that job.
  let emailed = false
  try {
    emailed = (await sendDueNurtureEmails(q, env, deps, 1, id)).sent > 0
  } catch (err) {
    console.error('[nurture] first email on sign-up failed', safeErrorText(err))
  }
  return { stored, startsNow: true, emailed }
}

const NO_STORE = { 'Cache-Control': 'private, no-store' }
const json = (body: unknown, status = 200, headers: Record<string, string> = {}) => NextResponse.json(body, { status, headers: { ...NO_STORE, ...headers } })
const THANKS = () => json({ ok: true, message: OPTIN_THANKS })

function sameSite(req: NextRequest): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return false
  try {
    const host = new URL(origin).host
    return host === req.nextUrl.host || host === new URL(SITE_ORIGIN).host
  } catch {
    return false
  }
}

const visitorKey = (req: NextRequest) => (req.headers.get('x-forwarded-for') || '').split(',')[0]!.trim().slice(0, 64) || 'unknown'

export type OptInDeps = SendDeps & { limiter?: RateLimiter; hourlyCeiling?: number }

/** POST /api/newsletter/optin. Public: no session. Every answer is plain and never says who is on my list. */
export async function optInPost(req: NextRequest, env: Env, q: Query | null, deps: OptInDeps = {}): Promise<NextResponse> {
  if (!sameSite(req)) return json({ ok: false, error: 'Please use the form on robertcgregory.com.' }, 403)
  if (Number(req.headers.get('content-length') || 0) > 4096) return json({ ok: false, error: 'That is too long.' }, 413)
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
  if (!body || typeof body !== 'object') return json({ ok: false, error: 'Enter a valid email address.' }, 400)
  // Honeypot: people never see this field. A filled one gets the same thanks and nothing is stored.
  if (String(body.company ?? '').trim()) return THANKS()
  const email = normalizeOptInEmail(body.email)
  if (!email) return json({ ok: false, error: 'Enter a valid email address.' }, 400)
  const sourceUrl = optInSourceUrl(body.page)
  if (!isOptInSource(body.source) || !sourceUrl) return json({ ok: false, error: 'Please use the form on robertcgregory.com.' }, 400)
  if (!(deps.limiter ?? visitorLimiter)(visitorKey(req))) return json({ ok: false, error: 'That is a lot of sign-ups from one place. Try again in a few minutes.' }, 429, { 'Retry-After': '600' })
  if (!q) return json({ ok: false, error: 'Sign-ups are not open yet. Email me instead.' }, 503)
  try {
    const recent = await q(`select count(*)::int as n from ${T.optins} where workspace_id = $1 and created_at > now() - interval '1 hour' and 'site_optin' = any(tags)`, [RCG_WORKSPACE])
    if (Number(recent.rows[0]?.n) >= (deps.hourlyCeiling ?? OPTIN_HOURLY_CEILING)) return json({ ok: false, error: 'Sign-ups are busy right now. Try again in an hour.' }, 429, { 'Retry-After': '3600' })
    await captureOptIn(q, env, { email, firstName: cleanFirstName(body.firstName), source: body.source, sourceUrl }, deps)
  } catch (err) {
    console.error('[nurture] opt-in failed', safeErrorText(err))
    return json({ ok: false, error: 'I could not save that. Try again in a minute, or email me.' }, 503)
  }
  return THANKS()
}
