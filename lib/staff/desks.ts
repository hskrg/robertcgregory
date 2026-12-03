/** Which RCG desks are on, from RCG_STAFF_MODULES (PLAT-577 R1) plus the env-switched desks. */
import { buildStaffShell } from '@hskrg/staff-app'
import { rcgStaffBrand, rcgStaffModules } from './rcg-brand'

/** Server side: the shell for this deploy's modules (PLAT-871: Messages is on when its env is set). */
export function rcgShell(env: Record<string, string | undefined> = process.env) {
  const modules = rcgStaffModules(env)
  return buildStaffShell(rcgStaffBrand(modules), { owner: true, modules })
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
