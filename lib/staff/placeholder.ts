/** Copy for /staff paths that no desk page serves (PLAT-577 R1). */
import type { StaffShellModel, locateStaffDesk as Locate } from '@hskrg/staff-app'

export type DeskPlaceholder = { id: string | null; title: string; body: string }

export function deskPlaceholder(model: StaffShellModel, path: string, locate: typeof Locate): DeskPlaceholder {
  const hit = locate(model, path)
  if (!hit) {
    return { id: null, title: 'Not a Staff page', body: 'This page is not part of RCG Staff, or its desk is turned off. Use the bar above.' }
  }
  const title = hit.page.label === hit.desk.label ? hit.desk.label : `${hit.desk.label}: ${hit.page.label}`
  return { id: hit.desk.id, title, body: 'This page has not moved to RCG Staff yet.' }
}
