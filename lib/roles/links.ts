/**
 * PLAT-576: where a role's "Apply" button points. A link is never typed into a role row and never
 * guessed. It comes from exactly one of:
 *
 * - 'go': a slug in the robertcgregory.com /go map (lib/site/go-links.ts), for the platform it
 *   belongs to. The button points at /go/<slug>.
 * - 'job_link': a per-job referral link Rob saved on the Pool desk (staff_referral_job_links,
 *   PLAT-538: Alignerr and Turing), still active, for the same program.
 * - 'micro1_role': the saved micro1 per-role asset in @hskrg/rcg ('micro1-role', Rob's 11/29
 *   pattern) filled with the job id read from the public micro1 sitemap URL.
 *
 * Anything else resolves to null, and a role with no link stays in Needs link and never renders.
 * Mercor, Outlier, Content Rewards and JoinBrands have no saved link yet, so their roles wait.
 */
import { referralLink, type RobJobLink } from '@hskrg/rcg'
import { GO_LINKS, goDestination, goPath, isGoSlug, type GoSlug } from '@/lib/site/go-links'
import type { LinkKind, ReferralRole, RolePlatform } from './catalog'

/** /go slugs each platform may use. A slug for another platform is refused. */
export const PLATFORM_GO_SLUGS: Partial<Record<RolePlatform, readonly GoSlug[]>> = {
  micro1: ['micro1'],
  sideshift: ['sideshift'],
  launchpoint: ['launchpoint'],
}

/** Platforms whose saved per-job links (Pool desk) a role may use, with the host the link must be on. */
export const PLATFORM_JOB_LINK_HOST: Partial<Record<RolePlatform, string>> = {
  alignerr: 'alignerr.com',
  turing: 'turing.com',
}

const MICRO1_ROLE_ID = /^[A-Za-z0-9_-]{1,80}$/

export type ResolvedLink = {
  href: string
  /** True for an external referral URL; false for a /go path on robertcgregory.com. */
  external: boolean
  kind: Exclude<LinkKind, ''>
}

export type LinkContext = { jobLinks: readonly RobJobLink[] }

function hostIs(url: string, domain: string): boolean {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' && (u.hostname === domain || u.hostname.endsWith(`.${domain}`))
  } catch {
    return false
  }
}

/** The apply link for a role, or null when it has no saved link (it then cannot go live). */
export function resolveRoleLink(
  role: Pick<ReferralRole, 'platform' | 'linkKind' | 'linkRef'>,
  ctx: LinkContext,
): ResolvedLink | null {
  const ref = String(role.linkRef || '').trim()
  if (!ref) return null
  if (role.linkKind === 'go') {
    const allowed = PLATFORM_GO_SLUGS[role.platform] || []
    if (!isGoSlug(ref) || !allowed.includes(ref)) return null
    if (!goDestination(ref)) return null
    return { href: goPath(ref), external: false, kind: 'go' }
  }
  if (role.linkKind === 'job_link') {
    const host = PLATFORM_JOB_LINK_HOST[role.platform]
    if (!host) return null
    const link = ctx.jobLinks.find((j) => j.id === ref)
    if (!link || !link.active || link.program !== role.platform || !hostIs(link.url, host)) return null
    return { href: link.url, external: true, kind: 'job_link' }
  }
  if (role.linkKind === 'micro1_role') {
    if (role.platform !== 'micro1' || !MICRO1_ROLE_ID.test(ref)) return null
    const url = referralLink({ asset: 'micro1-role', roleId: ref, channel: 'site' })
    const u = new URL(url)
    if (u.protocol !== 'https:' || u.hostname !== 'jobs.micro1.ai' || u.pathname !== `/post/${ref}`) return null
    return { href: url, external: true, kind: 'micro1_role' }
  }
  return null
}

/** The link a newly found role starts with, from saved links only. Empty when none exists yet. */
export function defaultLinkFor(platform: RolePlatform, externalId: string | null): { linkKind: LinkKind; linkRef: string } {
  if (platform === 'micro1' && externalId && MICRO1_ROLE_ID.test(externalId)) return { linkKind: 'micro1_role', linkRef: externalId }
  const go = PLATFORM_GO_SLUGS[platform]?.[0]
  if (go) return { linkKind: 'go', linkRef: go }
  return { linkKind: '', linkRef: '' }
}

/** Link choices Staff offers for a role: the platform's /go slugs and its active saved per-job links. */
export function linkOptions(
  role: Pick<ReferralRole, 'platform' | 'externalId'>,
  ctx: LinkContext,
): { linkKind: Exclude<LinkKind, ''>; linkRef: string; label: string }[] {
  const out: { linkKind: Exclude<LinkKind, ''>; linkRef: string; label: string }[] = []
  if (role.platform === 'micro1' && role.externalId && MICRO1_ROLE_ID.test(role.externalId)) {
    out.push({ linkKind: 'micro1_role', linkRef: role.externalId, label: `micro1 role link for job ${role.externalId}` })
  }
  for (const slug of PLATFORM_GO_SLUGS[role.platform] || []) {
    out.push({ linkKind: 'go', linkRef: slug, label: `${goPath(slug)} (${GO_LINKS[slug].label})` })
  }
  if (PLATFORM_JOB_LINK_HOST[role.platform]) {
    for (const j of ctx.jobLinks) {
      if (j.active && j.program === role.platform) out.push({ linkKind: 'job_link', linkRef: j.id, label: `Saved link: ${j.jobTitle}` })
    }
  }
  return out
}
