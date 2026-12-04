/**
 * Signed links for RCG nurture mail (PLAT-871 line 8): unsubscribe, open pixel and click redirect.
 * Business Rocket's web/lib/newsletter-track.ts, with one difference: there is no fallback secret.
 * Without NEWSLETTER_TRACK_SECRET (16 or more characters) nothing is signed, nothing verifies and
 * nothing can send.
 */
import { buildClickTrackUrl, buildOpenTrackUrl, signTrackToken, signUnsubscribeToken, verifyTrackToken, verifyUnsubscribeToken, wrapTrackedHtml, type TrackTokenPayload } from '@hskrg/newsletter'
import { SITE_ORIGIN } from '@/lib/site/pages'

type Env = Record<string, string | undefined>

export const UNSUBSCRIBE_PATH = '/api/newsletter/unsubscribe'
export const OPEN_PATH = '/api/newsletter/track/open'
export const CLICK_PATH = '/api/newsletter/track/click'

export function trackSecret(env: Env): string {
  const s = String(env.NEWSLETTER_TRACK_SECRET || '').trim()
  return s.length >= 16 ? s : ''
}

/** The signed unsubscribe link for an address, or '' when the secret is not set. */
export function unsubscribeUrl(email: string, env: Env): string {
  const secret = trackSecret(env)
  const token = secret ? signUnsubscribeToken(email, secret) : null
  return token ? `${SITE_ORIGIN}${UNSUBSCRIBE_PATH}?t=${encodeURIComponent(token)}` : ''
}

export function readUnsubscribeToken(token: string, env: Env): string | null {
  const secret = trackSecret(env)
  return secret && token ? verifyUnsubscribeToken(token, secret) : null
}

export function verifyTrack(token: string, env: Env): TrackTokenPayload | null {
  const secret = trackSecret(env)
  return secret && token ? verifyTrackToken(token, secret) : null
}

/** The HTML part: links go through the click redirect, plus the open pixel. */
export function wrapNewsletterHtml(opts: { body: string; subscriberId: string; campaignId: string; stepIndex: number }, env: Env): string {
  const secret = trackSecret(env)
  const base = { v: 1 as const, subscriberId: opts.subscriberId, campaignId: opts.campaignId, stepIndex: opts.stepIndex }
  return wrapTrackedHtml({
    body: opts.body,
    openPixelUrl: buildOpenTrackUrl(`${SITE_ORIGIN}${OPEN_PATH}`, signTrackToken(base, secret)),
    clickWrap: (url) => buildClickTrackUrl(`${SITE_ORIGIN}${CLICK_PATH}`, signTrackToken({ ...base, url }, secret), url),
  })
}
