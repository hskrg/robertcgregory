/** Brand kit reads for RCG Staff (R2), through the rcg.brand_kits view (workspace rob-referrals). */
import type { BrandKit } from '@hskrg/brand-kit'
import { iso, str, type Query, type Row } from './query'

export function mapBrandKit(r: Row): BrandKit {
  return {
    id: str(r.id),
    workspaceId: str(r.workspace_id),
    status: str(r.status),
    title: str(r.title),
    inputs: (r.inputs ?? {}) as BrandKit['inputs'],
    followups: (Array.isArray(r.followups) ? r.followups : []) as BrandKit['followups'],
    outputMd: r.output_md == null ? null : str(r.output_md),
    outputJson: (r.output_json ?? null) as BrandKit['outputJson'],
    yamlTokens: r.yaml_tokens == null ? null : str(r.yaml_tokens),
    model: r.model == null ? null : str(r.model),
    createdBy: r.created_by == null ? null : str(r.created_by),
    createdAt: iso(r.created_at) || '',
    updatedAt: iso(r.updated_at) || '',
    approvedAt: iso(r.approved_at),
  }
}

export async function listBrandKits(q: Query): Promise<BrandKit[]> {
  const r = await q(`select * from rcg.brand_kits order by updated_at desc limit 50`)
  return r.rows.map(mapBrandKit)
}
