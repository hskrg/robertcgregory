/**
 * PLAT-539: the one link a By hand draft may carry. It is never typed into the draft and never
 * guessed. It comes from exactly one of:
 * - 'go': a slug in the robertcgregory.com /go map (lib/site/go-links.ts), posted as
 *   https://robertcgregory.com/go/<slug>;
 * - 'job_link': a per-job referral link Rob saved on the Pool desk (staff_referral_job_links), still
 *   active, on its program's host.
 * No link at all is a value-only draft.
 */
import {
  ROB_GO_ORIGIN,
  ROB_REFERRALS_DISCLOSURE,
  ROB_REFERRALS_PROGRAM_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE,
  type RobJobLink,
} from '@hskrg/rcg'
import { PLATFORM_JOB_LINK_HOST } from '@/lib/roles/links'
import { GO_LINKS, goDestination, goPath, isGoSlug } from '@/lib/site/go-links'
import type { CommunityDraft, DraftLinkKind } from './catalog'

export type CommunityLinkContext = { jobLinks: readonly RobJobLink[] }

export type CommunityLink = {
  kind: Exclude<DraftLinkKind, ''>
  ref: string
  /** The exact URL in the copy-ready text. */
  href: string
  /** Program the link is for (micro1, sideshift, launchpoint, alignerr, turing). */
  program: string
}

function hostIs(url: string, domain: string): boolean {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' && (u.hostname === domain || u.hostname.endsWith(`.${domain}`))
  } catch {
    return false
  }
}

/** The draft's link from saved links, or null (value-only, or the saved link is gone). */
export function resolveDraftLink(d: Pick<CommunityDraft, 'linkKind' | 'linkRef'>, ctx: CommunityLinkContext): CommunityLink | null {
  const ref = String(d.linkRef || '').trim()
  if (!d.linkKind || !ref) return null
  if (d.linkKind === 'go') {
    if (!isGoSlug(ref) || !goDestination(ref)) return null
    return { kind: 'go', ref, href: `${ROB_GO_ORIGIN}${goPath(ref)}`, program: ref }
  }
  if (d.linkKind === 'job_link') {
    const link = ctx.jobLinks.find((j) => j.id === ref)
    if (!link || !link.active) return null
    const host = PLATFORM_JOB_LINK_HOST[link.program as keyof typeof PLATFORM_JOB_LINK_HOST]
    if (!host || !hostIs(link.url, host)) return null
    return { kind: 'job_link', ref, href: link.url, program: link.program }
  }
  return null
}

/** True when the draft names a link the map or the saved links do not have. */
export function draftLinkMissing(d: Pick<CommunityDraft, 'linkKind' | 'linkRef'>, ctx: CommunityLinkContext): boolean {
  return Boolean(d.linkKind || String(d.linkRef || '').trim()) && !resolveDraftLink(d, ctx)
}

/** Link choices for a draft: every /go slug and every active saved per-job link. */
export function communityLinkOptions(ctx: CommunityLinkContext): { linkKind: Exclude<DraftLinkKind, ''>; linkRef: string; label: string }[] {
  const out: { linkKind: Exclude<DraftLinkKind, ''>; linkRef: string; label: string }[] = []
  for (const slug of Object.keys(GO_LINKS)) {
    if (isGoSlug(slug) && goDestination(slug)) out.push({ linkKind: 'go', linkRef: slug, label: `${goPath(slug)} (${GO_LINKS[slug].label})` })
  }
  for (const j of ctx.jobLinks) {
    if (j.active && PLATFORM_JOB_LINK_HOST[j.program as keyof typeof PLATFORM_JOB_LINK_HOST]) {
      out.push({ linkKind: 'job_link', linkRef: j.id, label: `Saved ${j.program} link: ${j.jobTitle}` })
    }
  }
  return out
}

/** Program names a draft may mention. Naming one needs a disclosure even with no link. */
export const PROGRAM_NAME = /\b(micro1|mercor|sideshift|launchpoint|alignerr|turing|outlier|dataannotation)\b/i

/** The disclosure line for a program (the micro1/Mercor partner line, the UGC line, or the program line). */
export function disclosureFor(program: string): string {
  const p = program.toLowerCase()
  if (p === 'micro1' || p === 'mercor') return ROB_REFERRALS_DISCLOSURE
  if (p === 'sideshift' || p === 'launchpoint') return ROB_REFERRALS_UGC_DISCLOSURE
  return ROB_REFERRALS_PROGRAM_DISCLOSURE
}

/** The program a draft is about: its link's program, else the first program it names, else ''. */
export function draftProgram(body: string, link: CommunityLink | null): string {
  if (link) return link.program
  return (PROGRAM_NAME.exec(body)?.[1] || '').toLowerCase()
}

/** The copy-ready text: the body, then the link on its own line. Exactly what Rob pastes. */
export function copyReadyText(body: string, link: CommunityLink | null): string {
  const b = String(body || '').trim()
  return link ? `${b}\n\n${link.href}` : b
}
