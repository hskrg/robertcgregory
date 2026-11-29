/** Placeholder copy for desks that have not moved to RCG Staff yet (PLAT-577 P2). */
import type { StaffShellModel, locateStaffDesk as Locate } from '@hskrg/staff-app'
import { RCG_LIVE_DESKS } from './rcg-brand'

export type DeskPlaceholder = { id: string | null; title: string; body: string }

export function deskPlaceholder(model: StaffShellModel, path: string, locate: typeof Locate): DeskPlaceholder {
  const hit = locate(model, path)
  if (!hit) return { id: null, title: 'Not a Staff page', body: 'This page is not part of RCG Staff. Use the bar above.' }
  const title = hit.page.label === hit.desk.label ? hit.desk.label : `${hit.desk.label}: ${hit.page.label}`
  if (RCG_LIVE_DESKS.includes(hit.desk.id)) return { id: hit.desk.id, title, body: '' }
  return {
    id: hit.desk.id,
    title,
    body: 'This desk has not moved to RCG Staff yet. Until it does, it stays on the hskrg.com Referrals desk.',
  }
}
