/**
 * RCG brand profile for the shared Staff shell (@hskrg/staff-app, PLAT-566). RCG is the internal
 * name (PLAT-561); public pages stay Rob Gregory / robertcgregory.com. Desks are placeholders in
 * P2 and move here one by one (PLAT-577 P3 onward).
 */
import type { SignInBrandId } from '@hskrg/contracts'
import type { SignInBrandFace } from '@hskrg/sign-in'
import type { StaffShellBrand } from '@hskrg/staff-app'

export const RCG_STAFF: StaffShellBrand = {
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
  onlyDesks: ['social', 'outbound', 'blog', 'brand', 'help'],
  pages: {
    social: [
      { label: 'Queue', href: '/staff/social' },
      { label: 'Write', href: '/staff/social/write' },
      { label: 'Assets', href: '/staff/social/assets' },
      { label: 'Accounts', href: '/staff/social/accounts' },
    ],
    outbound: [{ label: 'Email queue', href: '/staff/outbound-sequences' }],
  },
  brandDesks: [
    { id: 'pool', label: 'Pool', blurb: 'Company and expert prospects, contacts and the free email check.', onBar: true, pages: [{ label: 'Pool', href: '/staff/pool' }] },
    { id: 'community', label: 'By hand', blurb: 'Community posts Rob makes by hand, with the rules checked.', pages: [{ label: 'By hand', href: '/staff/community' }] },
    { id: 'roles', label: 'Roles', blurb: 'Referral roles waiting for approval before they show on the site.', pages: [{ label: 'Roles', href: '/staff/roles' }] },
  ],
  // No RCG analytics yet: the workspace has no RCG tenant.
  analytics: false,
}

/**
 * Sign-in brand id for the shared sign-in contract. 'rcg' is not in @hskrg/contracts
 * SignInBrandId yet (Theme 5 owns contracts); until it is, the staff heading uses 'hskrg', which
 * gives the same "Sign in" heading. Switch to 'rcg' when the contracts release lands.
 */
export const RCG_SIGN_IN_BRAND: SignInBrandId = 'hskrg'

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

/** Desk ids that have moved here so far. Every other desk shows a placeholder. */
export const RCG_LIVE_DESKS: readonly string[] = []
