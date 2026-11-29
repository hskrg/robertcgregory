/**
 * RCG brand profile for the shared Staff shell (@hskrg/staff-app, PLAT-566), PLAT-577 R1.
 * RCG is the 4th holdco brand. Internal name only (PLAT-561); public pages stay
 * Rob Gregory / robertcgregory.com.
 *
 * LOCAL UNTIL C1 AND H1 LAND. Moves to the packages then:
 * - RCG_MODULE_IDS (rcg.* ids) -> @hskrg/contracts module catalog with product 'rcg' (C1, Theme 5).
 * - rcgStaffBrand / RCG_STAFF -> @hskrg/staff-app STAFF_SHELL_BRANDS.rcg, and 'rcg' in ProductId (H1, Theme 4).
 * - The holdco brand switcher list -> one shared list in @hskrg/staff-app (H1).
 * What stays here: RCG_STAFF_MODULES (Rob's on/off list), RCG_SIGN_IN_FACE and the desk adapters.
 */
import type { SignInBrandId } from '@hskrg/contracts'
import type { SignInBrandFace } from '@hskrg/sign-in'
import type { StaffShellBrand, StaffShellBrandDesk } from '@hskrg/staff-app'

/** RCG-only module ids (to be registered in contracts with product 'rcg' by C1). */
export const RCG_MODULE_IDS = ['rcg.pool', 'rcg.email_outbound', 'rcg.roles', 'rcg.community', 'rcg.social_extras'] as const
export type RcgModuleId = (typeof RCG_MODULE_IDS)[number]

/**
 * Every module RCG Staff can turn on, mapped to the desk it opens. Shared desks use the staff-app
 * bar module ids (staff.social, staff.outbound) or contracts catalog ids (staff.blog, staff.brand,
 * staff.help); 'analytics' is the owners-only Analytics desk.
 */
export const RCG_MODULE_DESK: Readonly<Record<string, string>> = {
  'staff.social': 'social',
  'staff.outbound': 'outbound',
  'staff.blog': 'blog',
  'staff.brand': 'brand',
  'staff.help': 'help',
  analytics: 'analytics',
  'staff.customers': 'customers',
  'staff.messages': 'messages',
  'staff.seo': 'seo',
  'rcg.pool': 'pool',
  'rcg.community': 'community',
  'rcg.roles': 'roles',
  // Pages inside shared desks, not desks of their own:
  'rcg.email_outbound': 'outbound',
  'rcg.social_extras': 'social',
}

/**
 * Rob's on/off list (accepted defaults, PLAT-577 11/29). To turn a desk off, delete its line.
 * Off by default: Customers, Messages, SEO, Ads, Partnerships, Marketing scorecard, Nurture,
 * Chat, SMS, Admin and Discounts.
 */
export const RCG_STAFF_MODULES: readonly string[] = [
  'staff.social',
  'staff.outbound',
  'staff.blog',
  'staff.brand',
  'analytics',
  'staff.help',
  'rcg.pool',
  'rcg.email_outbound',
  'rcg.roles',
  'rcg.community',
  'rcg.social_extras',
]

const BRAND_DESKS: readonly (StaffShellBrandDesk & { moduleId: string })[] = [
  { id: 'pool', label: 'Pool', moduleId: 'rcg.pool', onBar: true, blurb: 'Company and expert prospects, contacts and the free email check.', pages: [{ label: 'Pool', href: '/staff/pool' }] },
  { id: 'community', label: 'By hand', moduleId: 'rcg.community', blurb: 'Community posts Rob makes by hand, with the rules checked.', pages: [{ label: 'By hand', href: '/staff/community' }] },
  { id: 'roles', label: 'Roles', moduleId: 'rcg.roles', blurb: 'Referral roles waiting for approval before they show on the site.', pages: [{ label: 'Roles', href: '/staff/roles' }] },
]

const SHARED_DESKS = ['customers', 'social', 'messages', 'outbound', 'seo', 'blog', 'brand', 'help']

/** The RCG profile for a module list. Desks whose module is off are hidden from the bar, Home and More. */
export function rcgStaffBrand(modules: readonly string[] = RCG_STAFF_MODULES): StaffShellBrand {
  const on = new Set(modules)
  const desksOn = new Set(modules.map((m) => RCG_MODULE_DESK[m]).filter(Boolean))
  const pages: Record<string, { label: string; href: string }[]> = {}
  if (on.has('staff.social')) {
    pages.social = [
      { label: 'Queue', href: '/staff/social' },
      { label: 'Write', href: '/staff/social/write' },
      ...(on.has('rcg.social_extras')
        ? [
            { label: 'Assets', href: '/staff/social/assets' },
            { label: 'Accounts', href: '/staff/social/accounts' },
          ]
        : []),
    ]
  }
  if (on.has('staff.outbound')) {
    pages.outbound = [
      { label: 'Sequences', href: '/staff/outbound-sequences' },
      ...(on.has('rcg.email_outbound') ? [{ label: 'Referral email', href: '/staff/outbound-sequences/referral-email' }] : []),
    ]
  }
  return {
    id: 'rcg',
    label: 'RCG',
    staffLabel: 'RCG Staff',
    siteUrl: 'https://robertcgregory.com',
    theme: {
      dark: 'var(--navy, #1a2744)',
      accent: 'var(--gold, #b8956a)',
      warm: 'var(--cream, #f7f4ee)',
      soft: '#eef1f6',
      line: '#e2ddd3',
      ink: 'var(--ink, #1a2744)',
      muted: 'var(--muted, #4a5568)',
      link: 'var(--navy, #1a2744)',
    },
    onlyDesks: SHARED_DESKS.filter((d) => desksOn.has(d)),
    pages,
    brandDesks: BRAND_DESKS.filter((d) => on.has(d.moduleId)).map(({ moduleId: _m, ...d }) => d),
    ...(on.has('analytics') ? { analyticsHref: '/staff/analytics' } : { analytics: false as const }),
  }
}

export const RCG_STAFF: StaffShellBrand = rcgStaffBrand()

/** Viewer for the shell. Every RCG Staff user is an owner (RCG_STAFF_OWNERS). */
export const RCG_VIEWER = { owner: true, modules: RCG_STAFF_MODULES } as const

/** 'rcg' is in SignInBrandId since @hskrg/contracts 1.3.2. */
export const RCG_SIGN_IN_BRAND: SignInBrandId = 'rcg'

export const RCG_SIGN_IN_FACE: SignInBrandFace = {
  name: 'RCG Staff',
  logoUrl: '/mark-512.png',
  accent: '#b8956a',
  ink: '#1a2744',
  canvas: '#f7f4ee',
  card: '#ffffff',
  muted: '#4a5568',
  border: '#e2ddd3',
}

/** Desk ids whose data is connected. Empty until R2 gives RCG Staff its database access. */
export const RCG_CONNECTED_DESKS: readonly string[] = []
