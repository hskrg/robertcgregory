/** Which RCG desks are on, from RCG_STAFF_MODULES (PLAT-577 R1). */
import { buildStaffShell } from '@hskrg/staff-app'
import { RCG_STAFF, RCG_VIEWER } from './rcg-brand'

export function rcgShell() {
  return buildStaffShell(RCG_STAFF, RCG_VIEWER)
}

export function deskOn(deskId: string): boolean {
  return rcgShell().desks.some((d) => d.id === deskId)
}

/** Help topic id -> RCG page, only for desks that are on. */
export function rcgHelpLinks(): Record<string, string> {
  const links: Record<string, string> = {}
  if (deskOn('social')) {
    links['social-write'] = '/staff/social/write'
    links['social-accounts'] = '/staff/social/accounts'
  }
  if (deskOn('outbound')) links.outbound = '/staff/outbound-sequences'
  if (deskOn('seo')) links.seo = '/staff/seo'
  if (deskOn('customers')) links.customers = '/staff/customers'
  return links
}
