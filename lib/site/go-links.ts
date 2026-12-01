/**
 * PLAT-553: robertcgregory.com/go/<slug> referral redirects. A typed map, not a pattern: only the
 * slugs listed here redirect, and every other slug is a 404 (no open redirect). Each destination is
 * a saved Rob Referrals asset in @hskrg/rcg, so no referral URL or code is written twice in git.
 *
 * Mercor is left out on purpose: Rob retired the saved link (ending 29trS) on 11/29 and the new one
 * lives in RCG Staff only. Add `mercor` here once the new link is a saved asset.
 */
import { referralLink, type RobReferralAssetId } from '@hskrg/rcg'
import { REFERRAL_LINK_NOTE } from './copy'

export type GoLink = {
  /** Saved referral asset the slug points at. */
  asset: RobReferralAssetId
  /** Button text next to the link. */
  label: string
  /**
   * The one-line disclosure shown right under every CTA for this link. PLAT-683: the same short note
   * on every card; the full wording (with the micro1/Mercor partner line) is on /about#disclosure.
   */
  disclosure: string
}

export const GO_LINKS = {
  micro1: {
    asset: 'micro1-jobs',
    label: 'See micro1 project roles',
    disclosure: REFERRAL_LINK_NOTE,
  },
  sideshift: {
    asset: 'sideshift-creator',
    label: 'Join SideShift',
    disclosure: REFERRAL_LINK_NOTE,
  },
  launchpoint: {
    asset: 'launchpoint-creator-ios',
    label: 'Get Launchpoint (iOS)',
    disclosure: REFERRAL_LINK_NOTE,
  },
} as const satisfies Record<string, GoLink>

export type GoSlug = keyof typeof GO_LINKS

/** Hosts a /go link may land on. A destination outside this list is a bug, and the test fails. */
export const GO_ALLOWED_HOSTS = ['refer.micro1.ai', 'jobs.micro1.ai', 'app.sideshift.app', 'launchpoint.sh'] as const

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,39}$/

export function isGoSlug(raw: string): raw is GoSlug {
  return SLUG_RE.test(raw) && Object.prototype.hasOwnProperty.call(GO_LINKS, raw)
}

/** The site path for a slug, for hrefs. */
export function goPath(slug: GoSlug): `/go/${GoSlug}` {
  return `/go/${slug}`
}

/** Where /go/<slug> sends the visitor, or null (404) for any slug not in the map. */
export function goDestination(raw: string): string | null {
  if (!isGoSlug(raw)) return null
  const url = referralLink({ asset: GO_LINKS[raw].asset, channel: 'site' })
  const parsed = new URL(url)
  if (parsed.protocol !== 'https:' || !(GO_ALLOWED_HOSTS as readonly string[]).includes(parsed.hostname)) return null
  return url
}
