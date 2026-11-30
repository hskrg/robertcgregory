/** Pool reads for RCG Staff (R2). Same mapping as platform rob-referrals-pool-store listPoolProspects. */
import { poolCounts, type PoolProspect } from '@hskrg/rcg'
import { iso, RCG_WORKSPACE, str, type Query, type Row } from './query'

function mapProspect(r: Row): PoolProspect {
  return {
    id: str(r.id),
    workspaceId: str(r.workspace_id),
    poolType: str(r.pool_type) as PoolProspect['poolType'],
    program: str(r.program),
    skillCluster: str(r.skill_cluster),
    payoutTier: str(r.payout_tier) as PoolProspect['payoutTier'],
    status: str(r.status) as PoolProspect['status'],
    companyName: str(r.company_name),
    companyStatus: str(r.company_status) as PoolProspect['companyStatus'],
    estimatedHeadcount: str(r.estimated_headcount),
    location: str(r.location),
    country: str(r.country),
    soleTrader: Boolean(r.sole_trader),
    contactName: str(r.contact_name),
    contactTitle: str(r.contact_title),
    email: r.email == null ? null : str(r.email),
    emailVerificationStatus: str(r.email_verification_status) as PoolProspect['emailVerificationStatus'],
    emailSourceUrl: str(r.email_source_url),
    source: str(r.source),
    sourceUrl: str(r.source_url),
    sourceTag: str(r.source_tag),
    sourceTags: str(r.source_tags),
    outreachAngle: str(r.outreach_angle),
    conspicuousPublicationSource: str(r.conspicuous_publication_source),
    suppressionReason: str(r.suppression_reason),
    createdAt: iso(r.created_at) || '',
    updatedAt: iso(r.updated_at) || '',
  }
}

export async function listPool(q: Query) {
  const [p, s] = await Promise.all([
    q(`select * from staff_referral_prospects where workspace_id = $1 order by created_at desc limit 2000`, [RCG_WORKSPACE]),
    q(`select email from staff_referral_suppressions where workspace_id = $1`, [RCG_WORKSPACE]),
  ])
  const prospects = p.rows.map(mapProspect)
  const suppressed = s.rows.map((r) => str(r.email).toLowerCase())
  return { prospects, suppressed, counts: poolCounts(prospects, new Set(suppressed)) }
}
