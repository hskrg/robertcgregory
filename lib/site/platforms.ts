/**
 * PLAT-553: the platforms on robertcgregory.com (/platforms; /ai-training and /ugc-work link to it).
 * One typed list, the single source of truth for those pages.
 *
 * Rules from the card (Grok QA notes, Rob 11/29):
 * - Pay, payout speed, screening and badge are never guessed. Each stays empty (and hidden) until
 *   Rob confirms it, and a confirmed value carries its source URL and the day it was checked.
 * - DataAnnotation is the category name, not a platform.
 * - Placeholder UGC entries (Billo, Insense, JoinBrands) stay draft and hidden until Rob sends links.
 * - A platform gets a CTA only when it has a real /go link.
 */
import type { GoSlug } from './go-links'

export type PlatformCategory = 'ai-jobs' | 'ugc'

export const CATEGORY_LABEL: Record<PlatformCategory, string> = {
  'ai-jobs': 'AI data training',
  ugc: 'UGC creator work',
}

/** A value Rob confirmed, with where it came from. */
export type Confirmed = { value: string; sourceUrl: string; checked: string }

export type Platform = {
  id: string
  name: string
  category: PlatformCategory
  /** Plain words from the referral and UGC kits. No stats, no pay. */
  summary: string
  /** Who it tends to suit, in plain words. */
  bestFor: string
  /** Referral redirect, only for programs with a real saved link. */
  goSlug: GoSlug | null
  /** Shown only when set (see the rules above). */
  confirmed: {
    payRange?: Confirmed
    screening?: Confirmed
    payoutSpeed?: Confirmed
    badge?: Confirmed
  }
  featured: boolean
  /** Draft rows never render. */
  status: 'active' | 'draft'
  /** A robertcgregory.com review post, once one is live. */
  reviewSlug?: string
}

export const PLATFORMS: readonly Platform[] = [
  {
    id: 'micro1',
    name: 'micro1',
    category: 'ai-jobs',
    summary:
      'Expert and engineering project roles that help train and evaluate AI systems. Some projects start with an AI interview. Each listing shows its own terms.',
    bestFor: 'Developers, STEM specialists and data annotators who can work remotely on short projects.',
    goSlug: 'micro1',
    confirmed: {},
    featured: true,
    status: 'active',
  },
  {
    id: 'mercor',
    name: 'Mercor',
    category: 'ai-jobs',
    summary:
      'Expert project roles training and evaluating AI systems, matched through an application and, for some projects, an AI interview.',
    bestFor: 'Domain experts such as engineers, lawyers, clinicians and analysts.',
    // The saved link was retired by Rob on 11/29; the new one is in RCG Staff only.
    goSlug: null,
    confirmed: {},
    featured: true,
    status: 'active',
  },
  {
    id: 'sideshift',
    name: 'SideShift',
    category: 'ugc',
    summary:
      'A creator app where brands post paid UGC campaigns and creators apply. Each campaign has its own brief and contract.',
    bestFor: 'People comfortable on camera who want to try short paid video work.',
    goSlug: 'sideshift',
    confirmed: {},
    featured: true,
    status: 'active',
  },
  {
    id: 'launchpoint',
    name: 'Launchpoint',
    category: 'ugc',
    summary:
      'An iOS creator app where brands post UGC campaigns and creators apply. Read each brief for how pay works before you start.',
    bestFor: 'iPhone users who want to try short paid video work.',
    goSlug: 'launchpoint',
    confirmed: {},
    featured: true,
    status: 'active',
  },
  // Placeholders from Rob's spec. Hidden until Rob supplies his own links.
  { id: 'billo', name: 'Billo', category: 'ugc', summary: '', bestFor: '', goSlug: null, confirmed: {}, featured: false, status: 'draft' },
  { id: 'insense', name: 'Insense', category: 'ugc', summary: '', bestFor: '', goSlug: null, confirmed: {}, featured: false, status: 'draft' },
  { id: 'joinbrands', name: 'JoinBrands', category: 'ugc', summary: '', bestFor: '', goSlug: null, confirmed: {}, featured: false, status: 'draft' },
]

export function activePlatforms(category?: PlatformCategory): Platform[] {
  return PLATFORMS.filter((p) => p.status === 'active' && (!category || p.category === category))
}

/** Up to four featured platforms for the homepage. */
export function featuredPlatforms(): Platform[] {
  return activePlatforms().filter((p) => p.featured).slice(0, 4)
}

export function isPlatformCategory(raw: unknown): raw is PlatformCategory {
  return raw === 'ai-jobs' || raw === 'ugc'
}

/** The confirmed fields any active row has, so empty columns never render. */
export function confirmedColumns(rows: Platform[]): (keyof Platform['confirmed'])[] {
  const keys: (keyof Platform['confirmed'])[] = ['badge', 'payRange', 'screening', 'payoutSpeed']
  return keys.filter((k) => rows.some((r) => r.confirmed[k]?.value && r.confirmed[k]?.sourceUrl))
}

export const CONFIRMED_LABEL: Record<keyof Platform['confirmed'], string> = {
  badge: 'Note',
  payRange: 'Pay (as listed)',
  screening: 'Screening',
  payoutSpeed: 'Payout',
}
