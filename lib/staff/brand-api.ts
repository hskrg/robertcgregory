/**
 * RCG Brand kit desk API (PLAT-554). Owners only (401/403 first). No database: 503 "Connecting soon".
 *
 * GET  /api/staff/brand              the RCG kits (workspace rob-referrals only)
 * POST /api/staff/brand              { action: create | fields | presets | approve | step, ... }
 *                                    step = the writer (PLAT-871): { phase: followups | strategy, inputs, followups?, kitId? }
 * POST /api/staff/brand/asset        upload parts (?uploadId=&part=, raw bytes), then
 *                                    JSON { kitId, uploadId, parts, label?, useAsLogo? }
 *
 * Same @hskrg/brand-kit service code as the other brands' Staff (createBrandKitDraft,
 * saveBrandKitFields, saveDirectionPresets, approveBrandKit), on the RCG store. The workspace is
 * always rob-referrals: a body naming any other workspace is refused, never saved elsewhere.
 * PLAT-871 line 10b: the writer is on when OPENAI_API_KEY is set and the vendored package knows
 * RCG (lib/staff/brand-writer.ts); otherwise step answers 503 with what is missing and hand entry
 * still works. The writer never approves a kit. Uploads go to R2 through the same RCG media
 * path as Social (rob-referrals-media/, served by hskrg.com /api/rob-media/).
 */
import { NextResponse, type NextRequest } from 'next/server'
import {
  approveBrandKit,
  createBrandKitDraft,
  normalizeGenerationProfile,
  saveBrandKitFields,
  saveDirectionPresets,
  type BrandKit,
  type BrandKitFieldPatch,
  type BrandKitInputs,
  type BrandFollowup,
} from '@hskrg/brand-kit'
import { ROB_MEDIA_MAX_IMAGE_BYTES, ROB_MEDIA_MAX_VIDEO_BYTES, describeRobMedia, type RobMediaInfo } from '@hskrg/rcg'
import type { R2Config } from '@hskrg/social/ai'
import { staffApiGate } from './access'
import { connectingSoonMessage } from './connecting'
import { RCG_BRAND_VERSIONS_MISSING, listBrandKits, rcgBrandKitStore } from './data/brand-kits'
import { completeRobMedia, putRobMediaPart, robMediaPublicUrl } from './data/media-store'
import { RCG_WORKSPACE, type Query } from './data/query'
import { brandWriterStatus, runRcgBrandStep, type BrandWriterDeps } from './brand-writer'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }

/** An uploaded logo or brand asset, kept on the kit (inputs.assets). */
export type RcgBrandAsset = {
  url: string
  label: string
  kind: 'image' | 'video'
  detail: string
  uploadedAt: string
  uploadedBy: string
}


export const RCG_BRAND_MAX_ASSETS = 40

/** The uploaded files on a kit (inputs.assets), oldest first. */
export function kitAssets(kit: Pick<BrandKit, 'inputs'>): RcgBrandAsset[] {
  const list = (kit.inputs as { assets?: unknown }).assets
  return Array.isArray(list) ? (list.filter((a) => a && typeof a === 'object' && typeof (a as RcgBrandAsset).url === 'string') as RcgBrandAsset[]) : []
}

function guard(req: NextRequest, env: Env, q: Query | null): { email: string; q: Query } | { response: NextResponse } {
  const g = staffApiGate(req, env)
  if ('response' in g) return g
  if (!q) return { response: NextResponse.json({ error: connectingSoonMessage('Brand kit'), connected: false }, { status: 503, headers: NO_STORE }) }
  return { email: g.email, q }
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status, headers: NO_STORE })

const dbError = (err: unknown) => {
  const code = (err as { code?: string }).code
  return fail(`Could not update the RCG brand kit${code ? ` (${code})` : ''}.`, 500)
}

/** A body that names a workspace must name rob-referrals. */
function wrongWorkspace(body: { workspaceId?: unknown }): boolean {
  const ws = body.workspaceId
  return ws !== undefined && ws !== null && String(ws).trim() !== '' && String(ws).trim().toLowerCase() !== RCG_WORKSPACE
}

export async function brandGet(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const ws = req.nextUrl.searchParams.get('workspaceId')
  if (wrongWorkspace({ workspaceId: ws })) return fail('RCG Staff shows the rob-referrals brand kit only.', 400)
  try {
    return NextResponse.json({ connected: true, workspaceId: RCG_WORKSPACE, kits: await listBrandKits(g.q), writer: brandWriterStatus(env) }, { headers: NO_STORE })
  } catch (err) {
    return dbError(err)
  }
}

type Body = {
  action?: string
  workspaceId?: string
  kitId?: string
  inputs?: BrandKitInputs
  phase?: string
  followups?: BrandFollowup[]
  fields?: BrandKitFieldPatch
  presets?: unknown
  url?: string
  /** PLAT-618 P3: an owner's written reason to pass a kit that failed preflight. */
  overrideReason?: string
}

export async function brandPost(req: NextRequest, env: Env, q: Query | null, writerDeps: BrandWriterDeps = {}) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as Body
  if (wrongWorkspace(body)) return fail('RCG Staff saves brand kits to rob-referrals only.', 400)
  const store = rcgBrandKitStore(g.q)
  const workspaceId = RCG_WORKSPACE
  const kitId = String(body.kitId || '').trim()
  const createdBy = g.email
  try {
    let out: { ok: true; kit: BrandKit } | { ok: false; error: string; status: number }
    switch (body.action) {
      case 'step': {
        // PLAT-871 line 10b: the shared writer for product 'rcg' (first person). 503 with what is
        // missing until the key and the package are there. It saves a 'refining' kit, never an approved one.
        const step = await runRcgBrandStep(store, env, { phase: body.phase, kitId: kitId || undefined, inputs: body.inputs, followups: body.followups, createdBy }, writerDeps)
        if (!step.ok) return fail(step.error, step.status)
        return NextResponse.json({ kit: step.kit, ...(step.warning ? { warning: step.warning } : store.snapshotsMissing ? { warning: RCG_BRAND_VERSIONS_MISSING } : {}) }, { headers: NO_STORE })
      }
      case 'create':
        if (!body.inputs || typeof body.inputs !== 'object') return fail('Brand name is required.', 400)
        out = await createBrandKitDraft(store, { workspaceId, inputs: body.inputs, createdBy })
        break
      case 'fields':
        if (!kitId) return fail('kitId is required.', 400)
        out = await saveBrandKitFields(store, { workspaceId, kitId, fields: body.fields || {}, createdBy })
        break
      case 'presets':
        if (!kitId) return fail('kitId is required.', 400)
        out = await saveDirectionPresets(store, { workspaceId, kitId, presets: body.presets, createdBy })
        break
      case 'approve':
        if (!kitId) return fail('kitId is required.', 400)
        // PLAT-618 P3: Approve runs the kit preflight (fields, colors, fonts, logo URL). RCG Staff is
        // owners only, so the signed-in owner may pass a failing kit with a written reason.
        out = await approveBrandKit(store, {
          workspaceId,
          kitId,
          createdBy,
          override: typeof body.overrideReason === 'string' && body.overrideReason.trim() ? { reason: body.overrideReason.trim().slice(0, 1000) } : null,
        })
        break
      case 'asset-remove': {
        // Takes the file off the kit's list. The stored file is left in place (no storage delete).
        const kit = kitId ? await store.getKit(workspaceId, kitId) : null
        if (!kit) return fail('Kit not found.', 404)
        const assets = kitAssets(kit).filter((a) => a.url !== String(body.url || ''))
        const saved = await store.updateKit(workspaceId, kit.id, { inputs: { ...kit.inputs, assets } as BrandKitInputs }, { snapshotNote: 'asset removed', createdBy })
        out = saved ? { ok: true, kit: saved } : { ok: false, error: 'Could not save the kit.', status: 500 }
        break
      }
      default:
        return fail('Unknown action.', 400)
    }
    if (!out.ok) return fail(out.error, out.status)
    return NextResponse.json({ kit: out.kit, ...(store.snapshotsMissing ? { warning: RCG_BRAND_VERSIONS_MISSING } : {}) }, { headers: NO_STORE })
  } catch (err) {
    return dbError(err)
  }
}

/** Logos and brand images: PNG or JPG. MP4 brand clips are allowed too. No conform (kept as uploaded). */
export function brandAssetProblem(info: RobMediaInfo): string | null {
  if (info.kind === 'image' && info.bytes > ROB_MEDIA_MAX_IMAGE_BYTES) return 'That image is too large. Export it smaller and upload again.'
  if (info.kind === 'video' && info.bytes > ROB_MEDIA_MAX_VIDEO_BYTES) return 'That video is too large.'
  return null
}

type AssetBody = { kitId?: string; uploadId?: string; parts?: number; label?: string; useAsLogo?: boolean; workspaceId?: string }

export async function brandAsset(req: NextRequest, env: Env, q: Query | null, media: R2Config | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  try {
    const uploadId = req.nextUrl.searchParams.get('uploadId')
    if (uploadId) {
      await putRobMediaPart(uploadId, Number(req.nextUrl.searchParams.get('part')), Buffer.from(await req.arrayBuffer()), media)
      return NextResponse.json({ ok: true }, { headers: NO_STORE })
    }
    const b = (await req.json().catch(() => ({}))) as AssetBody
    if (wrongWorkspace(b)) return fail('RCG Staff saves brand kits to rob-referrals only.', 400)
    const store = rcgBrandKitStore(g.q)
    const kit = await store.getKit(RCG_WORKSPACE, String(b.kitId || '').trim())
    if (!kit) return fail('Save the kit first (Save draft), then upload.', 404)
    const existing = kitAssets(kit)
    if (existing.length >= RCG_BRAND_MAX_ASSETS) return fail(`A kit holds up to ${RCG_BRAND_MAX_ASSETS} files. Remove one first.`, 400)
    const result = await completeRobMedia(String(b.uploadId || ''), Number(b.parts), brandAssetProblem, media)
    if (!result.ok) return fail(result.error, 400)
    const url = robMediaPublicUrl(result.name, env)
    const asset: RcgBrandAsset = {
      url,
      label: String(b.label || '').trim().slice(0, 120) || (b.useAsLogo ? 'Logo' : 'Brand asset'),
      kind: result.info.kind,
      detail: describeRobMedia(result.info),
      uploadedAt: new Date().toISOString(),
      uploadedBy: g.email,
    }
    const inputs = { ...kit.inputs, assets: [...existing, asset] } as BrandKitInputs
    let saved = await store.updateKit(RCG_WORKSPACE, kit.id, { inputs }, { snapshotNote: `asset uploaded: ${asset.label}`, createdBy: g.email })
    if (saved && b.useAsLogo && asset.kind === 'image') {
      // The logo is a generation field (outputJson.generation.logoUrl). Keep every other field as is.
      const generation = normalizeGenerationProfile(saved.outputJson?.generation)
      delete generation.presets
      const out = await saveBrandKitFields(store, { workspaceId: RCG_WORKSPACE, kitId: kit.id, fields: { generation: { ...generation, logoUrl: url } }, createdBy: g.email })
      if (out.ok) saved = out.kit
    }
    if (!saved) return fail('Could not save the upload to the kit.', 500)
    return NextResponse.json(
      { ok: true, asset, kit: saved, ...(store.snapshotsMissing ? { warning: RCG_BRAND_VERSIONS_MISSING } : {}) },
      { headers: NO_STORE },
    )
  } catch (err) {
    if ((err as { code?: string }).code) return dbError(err)
    return fail(err instanceof Error ? err.message : 'Upload failed.', 500)
  }
}
