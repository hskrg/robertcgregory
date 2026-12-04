/**
 * Desk connection states for RCG Staff (PLAT-577).
 * - No RCG_DATABASE_URL: every desk is "Connecting soon" (R1 behavior).
 * - With it (R2): Social, Brand kit, Pool and Referral email read real RCG rows, read-only. Their
 *   writes move here with each desk (R3 to R7). Desks with no RCG data yet stay "Connecting soon".
 * Nothing ever shows made-up rows.
 */
export const CONNECTING_SOON_TITLE = 'Connecting soon'
export const READ_ONLY_TITLE = 'Read-only for now'

export function connectingSoonMessage(deskLabel: string): string {
  return `${deskLabel} is not connected to RCG data yet. It connects in the next step; until then this desk stays on the hskrg.com Referrals desk.`
}

/** Desk API ids with the step that brings each one's writes (and screen, where it is still a placeholder). */
export const DESK_STEPS: Readonly<Record<string, { label: string; step: string; reads: boolean }>> = {
  social: { label: 'Social', step: 'R5', reads: true },
  brand: { label: 'Brand kit', step: 'R7', reads: true },
  // Pool is fully live since R3 (its own routes under /api/staff/pool); this entry covers the stub.
  pool: { label: 'Pool', step: 'R3', reads: true },
  // Outbound sequences is the referral email outbound, live since R4 (its own route,
  // /api/staff/referral-email; PLAT-871 line 4 made it the whole Outbound desk).
  'referral-email': { label: 'Referral email', step: 'R4', reads: true },
  // Blog is live since PLAT-551 (its own route, /api/staff/blog); this entry covers the stub.
  blog: { label: 'Blog', step: 'R6', reads: false },
  analytics: { label: 'Analytics', step: 'H2', reads: false },
  // By hand is live since PLAT-539 (its own route, /api/staff/community); this entry covers the stub.
  community: { label: 'By hand', step: 'R10', reads: true },
  // Roles is live since PLAT-576 (its own routes under /api/staff/roles); this entry covers the stub.
  roles: { label: 'Roles', step: 'R11', reads: true },
}

/** Kept for R1 callers: desk ids that have a stub API. */
export const STUB_DESK_APIS: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(DESK_STEPS).map(([k, v]) => [k, v.label]),
)

export function readOnlyMessage(deskLabel: string, step: string): string {
  return `${deskLabel} shows live RCG data, read-only. Changes move here in PLAT-577 ${step}; until then make them on the hskrg.com Referrals desk.`
}

export class ConnectingSoonError extends Error {
  readonly status = 503
  constructor(deskLabel: string) {
    super(connectingSoonMessage(deskLabel))
    this.name = 'ConnectingSoonError'
  }
}
