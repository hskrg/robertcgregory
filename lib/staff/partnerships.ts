/**
 * Partnerships on RCG Staff (PLAT-871 line 10c): the referral programs I am a partner for. The
 * catalog is @hskrg/rcg ROB_PROGRAMS and the numbers are the Pool's own (robProgramStats through
 * poolView, the same call Pool > Programs makes). Read only; nothing new is stored.
 */
import { ROB_PROGRAMS, programGoUrl, type RobProgramStats } from '@hskrg/rcg'
import { poolView } from './data/pool-actions'
import type { Query } from './data/query'

export type RcgPartnerProgram = {
  id: string
  label: string
  audience: string
  linkOk: boolean
  linkState: string
  linkNote: string
  goUrl: string | null
  stats: Pick<RobProgramStats, 'poolSize' | 'ready' | 'sent' | 'replies'> | null
}

const AUDIENCE: Record<string, string> = { expert: 'People (experts and creators)', company: 'Companies' }
const LINK_STATE = { asset: 'Saved link', per_job: 'A link per job', pending: 'No link yet' } as const

/** The catalog rows, with Pool numbers when they could be read. */
export function rcgPartnerPrograms(stats: readonly RobProgramStats[] | null): RcgPartnerProgram[] {
  const by = new Map((stats || []).map((s) => [s.id, s]))
  return ROB_PROGRAMS.map((p) => {
    const s = by.get(p.id)
    const perJobReady = p.linkMode === 'per_job' && (s?.jobLinks ?? 0) > 0
    return {
      id: p.id,
      label: p.label,
      audience: AUDIENCE[p.poolType] || p.poolType,
      linkOk: p.linkMode === 'asset' || perJobReady,
      linkState: p.linkMode === 'per_job' && s ? `${s.jobLinks} per-job ${s.jobLinks === 1 ? 'link' : 'links'}` : LINK_STATE[p.linkMode],
      linkNote: p.linkNote,
      goUrl: programGoUrl(p),
      stats: s ? { poolSize: s.poolSize, ready: s.ready, sent: s.sent, replies: s.replies } : null,
    }
  })
}

/** Never throws: without the database the programs still list, with n/a for the numbers and the reason. */
export async function loadRcgPartnerships(q: Query | null): Promise<{ programs: RcgPartnerProgram[]; problem: string }> {
  if (!q) return { programs: rcgPartnerPrograms(null), problem: 'RCG_DATABASE_URL is not set on this deploy, so I cannot read my Pool.' }
  try {
    const view = await poolView(q, {}, false)
    return { programs: rcgPartnerPrograms(view.programs), problem: '' }
  } catch {
    return { programs: rcgPartnerPrograms(null), problem: 'The RCG database did not answer. Try again in a minute.' }
  }
}
