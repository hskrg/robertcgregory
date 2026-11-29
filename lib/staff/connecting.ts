/**
 * "Connecting soon" state for RCG Staff desks (PLAT-577 R1). The shared desk packages are mounted
 * for real, but RCG Staff has no database access until R2 (the rcg_staff role). Until then every
 * desk API answers 503 with this message, adapters reject with it, and nothing shows made-up data.
 */
export const CONNECTING_SOON_TITLE = 'Connecting soon'

export function connectingSoonMessage(deskLabel: string): string {
  return `${deskLabel} is not connected to RCG data yet. It connects in the next step; until then this desk stays on the hskrg.com Referrals desk.`
}

/** Desk API paths under /api/staff that answer 503 until R2. Everything else under the stub is 404. */
export const STUB_DESK_APIS: Readonly<Record<string, string>> = {
  outbound: 'Outbound sequences',
  blog: 'Blog',
  analytics: 'Analytics',
  social: 'Social',
  brand: 'Brand kit',
  pool: 'Pool',
  community: 'By hand',
  roles: 'Roles',
  'referral-email': 'Referral email',
}

export class ConnectingSoonError extends Error {
  readonly status = 503
  constructor(deskLabel: string) {
    super(connectingSoonMessage(deskLabel))
    this.name = 'ConnectingSoonError'
  }
}
