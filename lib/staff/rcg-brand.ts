/**
 * RCG brand profile for the shared Staff shell (@hskrg/staff-app, PLAT-566), PLAT-577 R1.
 * RCG is the 4th holdco brand. Internal name only (PLAT-561); public pages stay
 * Rob Gregory / robertcgregory.com.
 *
 * LOCAL UNTIL H1 LANDS. Moves to the packages then:
 * - RCG_MODULE_IDS now come from @hskrg/contracts (C1 landed in contracts 1.3.3).
 * - rcgStaffBrand / RCG_STAFF -> @hskrg/staff-app STAFF_SHELL_BRANDS.rcg, and 'rcg' in ProductId (H1, Theme 4).
 * - The holdco brand switcher list -> one shared list in @hskrg/staff-app (H1).
 * What stays here: RCG_STAFF_MODULES (Rob's on/off list), RCG_SIGN_IN_FACE and the desk adapters.
 */
import { modulesForProduct, type SignInBrandId } from '@hskrg/contracts'
import type { SignInBrandFace } from '@hskrg/sign-in'
import type { StaffShellBrand, StaffShellBrandDesk } from '@hskrg/staff-app'

/** RCG-only module ids, from the @hskrg/contracts catalog (product 'rcg', since contracts 1.3.3 / C1). */
export const RCG_MODULE_IDS: readonly string[] = modulesForProduct('rcg').map((m) => m.id).filter((id) => id.startsWith('rcg.'))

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
  // PLAT-649: the shared Admin > Health desk (deploy and settings checks), RCG's own page.
  'staff.health': 'admin',
  'staff.customers': 'customers',
  // PLAT-871 line 10c and 10d: the desks the other brands have. Customers, Website chat and Customer
  // Support say honestly that RCG has nothing behind them; Partnerships shows the programs I refer for;
  // Ads is present and off. Discounts is not here: it is Stripe promo codes and RCG has no checkout.
  'staff.chat': 'chat',
  'staff.sms': 'sms',
  'staff.partnerships': 'partnerships',
  'staff.ads': 'ads',
  'staff.messages': 'messages',
  'staff.seo': 'seo',
  // PLAT-871 line 8: Nurture sequences (the shared shell calls the desk 'newsletter').
  'staff.nurture': 'newsletter',
  // PLAT-871 line 9: the Marketing scorecard (goals against results; read-only apart from my targets).
  'staff.marketing': 'marketing-scorecard',
  'rcg.pool': 'pool',
  'rcg.community': 'community',
  'rcg.roles': 'roles',
  // Pages inside shared desks, not desks of their own:
  'rcg.email_outbound': 'outbound',
  'rcg.social_extras': 'social',
}

/**
 * Rob's on/off list (accepted defaults, PLAT-577 11/29). To turn a desk off, delete its line.
 * PLAT-862 turned on SEO (robertcgregory.com; reads the public site, never writes to it).
 * Messages is not in this list: it switches on by env (rcgStaffModules below, PLAT-871).
 * PLAT-871 line 8 turned on Nurture sequences (my own list; nothing sends until I start a sequence).
 * PLAT-871 line 9 turned on the Marketing scorecard.
 * PLAT-871 line 10c and 10d turned on Customers, Website chat, Customer Support, Partnerships and
 * Ads (present, off). Off: Discounts (no checkout to discount). PLAT-649 turned on Health (Admin group), which only reads settings.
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
  'staff.health',
  'staff.seo',
  'staff.nurture',
  'staff.marketing',
  'staff.customers',
  'staff.partnerships',
  'staff.ads',
  'staff.chat',
  'staff.sms',
]

/**
 * PLAT-871: Messages switches itself on when my mailbox is set (RCG_MAILBOX_EMAIL and
 * RCG_MAILBOX_APP_PASSWORD, the same two lib/staff/messages/mailbox.ts needs). Until then the desk
 * stays off the bar and Health says which of the two is missing. Server only: these are not
 * public env names, so the browser gets the module list from the layout.
 */
export function rcgMailboxSet(env: Record<string, string | undefined>): boolean {
  return String(env.RCG_MAILBOX_EMAIL || '').includes('@') && String(env.RCG_MAILBOX_APP_PASSWORD || '').replace(/\s/g, '') !== ''
}

/** The modules that are on for this deploy: Rob's list, plus the desks that switch on by env. */
export function rcgStaffModules(env: Record<string, string | undefined> = process.env): readonly string[] {
  return rcgMailboxSet(env) ? [...RCG_STAFF_MODULES, 'staff.messages'] : RCG_STAFF_MODULES
}

const BRAND_DESKS: readonly (StaffShellBrandDesk & { moduleId: string })[] = [
  { id: 'pool', label: 'Pool', moduleId: 'rcg.pool', onBar: true, blurb: 'Company and expert prospects, contacts and the free email check.', pages: [{ label: 'Pool', href: '/staff/pool' }] },
  { id: 'community', label: 'By hand', moduleId: 'rcg.community', blurb: 'Community posts Rob makes by hand, with the rules checked.', pages: [{ label: 'By hand', href: '/staff/community' }] },
  { id: 'roles', label: 'Roles', moduleId: 'rcg.roles', blurb: 'Referral roles waiting for approval before they show on Find projects (/find-projects).', pages: [{ label: 'Roles', href: '/staff/roles' }] },
]

/** Card text for the desks whose shared wording is untrue for RCG (Home cards and the More menu). First person. */
export const RCG_DESK_BLURBS: Record<string, string> = {
  customers: 'I have no customers: nothing is for sale on robertcgregory.com.\nThis desk says what it would show and what it would take.',
  ads: 'Paid ads are off for RCG, as for every HSKRG company brand.\nNothing connects and nothing spends.',
  partnerships: 'The programs I am a referral partner for, with each link and my Pool numbers.\nNo codes, commissions or payouts are tracked here.',
  chat: 'There is no chat box on robertcgregory.com.\nThis desk says what it would take to add one.',
  sms: 'I have no text message line.\nThis desk says what it would take to add one.',
}

const SHARED_DESKS = ['customers', 'social', 'ads', 'messages', 'outbound', 'partnerships', 'seo', 'marketing-scorecard', 'newsletter', 'blog', 'brand', 'chat', 'sms', 'admin', 'help']

/** The RCG profile for a module list. Desks whose module is off are hidden from the bar, Home and More. */
export function rcgStaffBrand(modules: readonly string[] = RCG_STAFF_MODULES): StaffShellBrand {
  const on = new Set(modules)
  const desksOn = new Set(modules.map((m) => RCG_MODULE_DESK[m]).filter(Boolean))
  const pages: Record<string, { label: string; href: string }[]> = {}
  if (on.has('staff.social')) {
    pages.social = [
      { label: 'Queue', href: '/staff/social' },
      // PLAT-871: Calendar, Library and Spec, like the other brands.
      { label: 'Calendar', href: '/staff/social/calendar' },
      { label: 'Write', href: '/staff/social/write' },
      ...(on.has('rcg.social_extras')
        ? [
            // PLAT-871 line 10: Inbox, Analytics, Competitors and Settings, the four Business Rocket has.
            // Settings is Accounts plus the rules my posts run on (the old Accounts page redirects to it).
            { label: 'Inbox', href: '/staff/social/inbox' },
            { label: 'Library', href: '/staff/social/library' },
            { label: 'Assets', href: '/staff/social/assets' },
            { label: 'Analytics', href: '/staff/social/analytics' },
            { label: 'Competitors', href: '/staff/social/competitors' },
            { label: 'Settings', href: '/staff/social/settings' },
            { label: 'Spec', href: '/staff/social/spec' },
          ]
        : []),
    ]
  }
  if (on.has('staff.outbound')) {
    // PLAT-871: one page. Sequences is the referral email outbound (PLAT-523); the old
    // "Referral email" page redirects to it.
    pages.outbound = [{ label: 'Sequences', href: '/staff/outbound-sequences' }]
  }
  if (on.has('staff.health')) {
    // PLAT-871 line 6: Notifications sits with Health in Admin, like the other brands' alerts.
    pages.admin = [
      { label: 'Health', href: '/staff/health' },
      { label: 'Notifications', href: '/staff/notifications' },
    ]
  }
  // PLAT-871 line 10c: what each mirrored desk is for RCG. The shared shell's card text describes
  // the other brands (customer builds, operator phone lines, an affiliate program); these say what
  // is true here. Customers stays off the bar: I have no customers, so the desk is an empty state.
  // Both take effect with @hskrg/staff-app 1.3.1 (older copies ignore the two fields).
  const cards: { blurbs: Record<string, string>; offBar: string[] } = { blurbs: RCG_DESK_BLURBS, offBar: ['customers'] }
  return {
    ...cards,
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
