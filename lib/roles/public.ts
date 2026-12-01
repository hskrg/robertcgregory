/**
 * PLAT-576: what robertcgregory.com/find-projects (was /roles, PLAT-669) may show. Only rows Rob approved in RCG Staff, and only
 * while their saved link still resolves. No database, no table yet, or a read error: the page
 * lists nothing. Never made-up roles.
 */
import { listJobLinks } from '@hskrg/rcg/server'
import { rcgQuery } from '@/lib/staff/data/db'
import { listApprovedRoles } from '@/lib/staff/data/roles'
import {
  ROLE_DOMAINS,
  ROLE_PLATFORMS,
  ROLE_TYPES,
  isRoleDomain,
  isRolePlatform,
  isRoleType,
  type ReferralRole,
  type RoleDomain,
  type RolePlatform,
  type RoleType,
} from './catalog'
import { resolveRoleLink, type LinkContext, type ResolvedLink } from './links'

/** Public fields only. Staff-only fields (source description, social draft, link refs) never leave the server. */
export type PublicRole = Pick<
  ReferralRole,
  'id' | 'type' | 'platform' | 'title' | 'domain' | 'candidatePay' | 'paySourceUrl' | 'summary' | 'highlights' | 'payoutText' | 'creatorFeeText' | 'productHandling'
> & { link: ResolvedLink }

/** Approved rows with a link that resolves, as public cards. Anything else is dropped. */
export function publicRoles(rows: readonly ReferralRole[], ctx: LinkContext): PublicRole[] {
  const out: PublicRole[] = []
  for (const r of rows) {
    if (r.status !== 'approved' || !r.summary.trim()) continue
    const link = resolveRoleLink(r, ctx)
    if (!link) continue
    out.push({
      id: r.id,
      type: r.type,
      platform: r.platform,
      title: r.title,
      domain: r.domain,
      candidatePay: r.paySourceUrl ? r.candidatePay : '',
      paySourceUrl: r.candidatePay ? r.paySourceUrl : '',
      summary: r.summary,
      highlights: r.highlights.slice(0, 5),
      payoutText: r.payoutText,
      creatorFeeText: r.creatorFeeText,
      productHandling: r.productHandling,
      link,
    })
  }
  return out
}

export type RoleFilters = { type: RoleType | null; platform: RolePlatform | null; domain: RoleDomain | null; q: string }

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || ''

export function parseRoleFilters(sp: Record<string, string | string[] | undefined>): RoleFilters {
  const type = one(sp.type)
  const platform = one(sp.platform)
  const domain = one(sp.domain)
  return {
    type: isRoleType(type) ? type : null,
    platform: isRolePlatform(platform) ? platform : null,
    domain: isRoleDomain(domain) ? domain : null,
    q: one(sp.q).replace(/\s+/g, ' ').trim().slice(0, 80),
  }
}

export function filterRoles(roles: readonly PublicRole[], f: RoleFilters): PublicRole[] {
  const words = f.q.toLowerCase().split(' ').filter(Boolean)
  return roles.filter((r) => {
    if (f.type && r.type !== f.type) return false
    if (f.platform && r.platform !== f.platform) return false
    if (f.domain && r.domain !== f.domain) return false
    if (words.length) {
      const hay = `${r.title} ${r.summary} ${r.highlights.join(' ')} ${r.domain}`.toLowerCase()
      if (!words.every((w) => hay.includes(w))) return false
    }
    return true
  })
}

/**
 * PLAT-675: the filter choices, from live approved roles only, in catalog order. A platform with
 * no live role (Alignerr, Turing, Outlier and so on today) is never offered.
 */
export function filterOptions(roles: readonly PublicRole[]): { types: RoleType[]; platforms: RolePlatform[]; domains: RoleDomain[] } {
  return {
    types: ROLE_TYPES.filter((t) => roles.some((r) => r.type === t)),
    platforms: ROLE_PLATFORMS.filter((p) => roles.some((r) => r.platform === p)),
    domains: ROLE_DOMAINS.filter((d) => roles.some((r) => r.domain === d)),
  }
}

export async function liveRoles(): Promise<PublicRole[]> {
  const q = rcgQuery()
  if (!q) return []
  try {
    const [rows, jobs] = await Promise.all([listApprovedRoles(q), listJobLinks(q)])
    return publicRoles(rows, { jobLinks: jobs.links })
  } catch (err) {
    console.error('[roles] list failed', (err as { code?: string }).code || (err instanceof Error ? err.message : err))
    return []
  }
}
