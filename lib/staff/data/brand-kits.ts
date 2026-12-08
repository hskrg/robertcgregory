/**
 * Brand kit data for RCG Staff (PLAT-554), through the rcg.brand_kits view (workspace rob-referrals).
 * The store is the @hskrg/brand-kit BrandKitStore the other brands use, so hand entry, field edits,
 * presets and approve run the same package code (createBrandKitDraft, saveBrandKitFields,
 * approveBrandKit). Every read and write is pinned to RCG_WORKSPACE in code as well as by the view:
 * a request for any other workspace gets nothing back and writes nothing.
 *
 * Version snapshots go to rcg.brand_kit_versions (db/rcg_brand_kit_versions_view.sql). Until Rob
 * applies that file the snapshot is skipped (the kit itself still saves) and `snapshotsMissing` is set.
 */
import { randomUUID } from 'node:crypto'
import type { BrandKit, BrandKitInputs, BrandKitPatch, BrandKitStore } from '@hskrg/brand-kit'
import { RCG_WORKSPACE, iso, str, type Query, type Row } from './query'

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
  const r = await q(`select * from rcg.brand_kits where workspace_id = $1 order by updated_at desc limit 50`, [RCG_WORKSPACE])
  return r.rows.map(mapBrandKit)
}

/** The newest approved kit: what RCG writers read once one is approved. */
export async function activeBrandKit(q: Query): Promise<BrandKit | null> {
  const r = await q(
    `select * from rcg.brand_kits where workspace_id = $1 and status = 'approved'
      order by approved_at desc nulls last, updated_at desc limit 1`,
    [RCG_WORKSPACE],
  )
  return r.rows[0] ? mapBrandKit(r.rows[0]) : null
}

/**
 * PLAT-936: the other brands' newest approved kits (rcg.other_brand_kits, db/plat-936-rcg-other-brand-kits.sql),
 * read-only. The registry for brand-kit.other-brand-topics (kit Approve) and text.other-brand-line
 * (RCG Social preflight). A read error THROWS (view not applied, permission, connection): the
 * callers refuse, never pass with an empty list (fail closed).
 */
export async function listOtherBrandKits(q: Query): Promise<BrandKit[]> {
  const r = await q(`select * from rcg.other_brand_kits where workspace_id <> $1`, [RCG_WORKSPACE])
  return r.rows.map(mapBrandKit).filter((k) => k.workspaceId && k.workspaceId !== RCG_WORKSPACE && k.status === 'approved')
}

/** Postgres "undefined table" / "permission denied": the versions view is not applied yet. */
const VIEW_MISSING = new Set(['42P01', '42501'])

export const RCG_BRAND_VERSIONS_MISSING =
  'Saved. The version history is not on yet for RCG (db/rcg_brand_kit_versions_view.sql is not applied), so this change has no snapshot.'

const isRcg = (workspaceId: string) => workspaceId === RCG_WORKSPACE

export type RcgBrandKitStore = BrandKitStore & { readonly snapshotsMissing: boolean }

/** BrandKitStore over rcg.brand_kits. Any workspace other than rob-referrals is refused. */
export function rcgBrandKitStore(q: Query): RcgBrandKitStore {
  let snapshotsMissing = false
  async function getKit(workspaceId: string, kitId: string): Promise<BrandKit | null> {
    if (!isRcg(workspaceId) || !kitId) return null
    const r = await q(`select * from rcg.brand_kits where workspace_id = $1 and id = $2 limit 1`, [RCG_WORKSPACE, kitId])
    return r.rows[0] ? mapBrandKit(r.rows[0]) : null
  }
  return {
    get snapshotsMissing() {
      return snapshotsMissing
    },
    getKit,
    // PLAT-936: Approve reads the other brands' approved kits here; a read error refuses the kit.
    async otherBrandKits(workspaceId: string) {
      if (!isRcg(workspaceId)) throw new Error('RCG Staff checks the rob-referrals brand kit only.')
      return listOtherBrandKits(q)
    },
    async createKit(input: { workspaceId: string; inputs: BrandKitInputs; createdBy?: string | null }) {
      if (!isRcg(input.workspaceId)) throw new Error('RCG Staff saves brand kits to rob-referrals only.')
      const id = `kit_${randomUUID().replace(/-/g, '').slice(0, 16)}`
      await q(
        `insert into rcg.brand_kits (id, workspace_id, status, title, inputs, followups, created_by, created_at, updated_at)
         values ($1, $2, 'draft', $3, $4::jsonb, '[]'::jsonb, $5, now(), now())`,
        [id, RCG_WORKSPACE, input.inputs.brandName || 'Untitled brand kit', JSON.stringify(input.inputs), input.createdBy || null],
      )
      const saved = await getKit(RCG_WORKSPACE, id)
      if (!saved) throw new Error('Could not create the brand kit.')
      return saved
    },
    async updateKit(workspaceId: string, kitId: string, patch: BrandKitPatch, opts?: { snapshotNote?: string; createdBy?: string | null }) {
      const prev = await getKit(workspaceId, kitId)
      if (!prev) return null
      const next: BrandKit = { ...prev, ...patch }
      await q(
        `update rcg.brand_kits set
           status = $3, title = $4, inputs = $5::jsonb, followups = $6::jsonb, output_md = $7,
           output_json = $8::jsonb, yaml_tokens = $9, model = $10, approved_at = $11, updated_at = now()
         where workspace_id = $1 and id = $2`,
        [
          RCG_WORKSPACE,
          kitId,
          next.status,
          next.title,
          JSON.stringify(next.inputs),
          JSON.stringify(next.followups),
          next.outputMd,
          next.outputJson ? JSON.stringify(next.outputJson) : null,
          next.yamlTokens,
          next.model,
          next.approvedAt,
        ],
      )
      if (opts?.snapshotNote) {
        try {
          await q(
            `insert into rcg.brand_kit_versions (id, kit_id, workspace_id, status, inputs, followups, output_md, output_json,
               yaml_tokens, model, created_by, created_at, note)
             values ($1, $2, $3, $4, $5::jsonb, $6::jsonb, $7, $8::jsonb, $9, $10, $11, now(), $12)`,
            [
              `ver_${randomUUID().replace(/-/g, '').slice(0, 16)}`,
              kitId,
              RCG_WORKSPACE,
              next.status,
              JSON.stringify(next.inputs),
              JSON.stringify(next.followups),
              next.outputMd,
              next.outputJson ? JSON.stringify(next.outputJson) : null,
              next.yamlTokens,
              next.model,
              opts.createdBy || next.createdBy,
              opts.snapshotNote,
            ],
          )
        } catch (err) {
          if (!VIEW_MISSING.has(String((err as { code?: string }).code || ''))) throw err
          snapshotsMissing = true
        }
      }
      return getKit(RCG_WORKSPACE, kitId)
    },
  }
}
