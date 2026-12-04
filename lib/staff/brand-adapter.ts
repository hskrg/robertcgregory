/**
 * The RCG Brand kit adapter for the shared @hskrg/brand-kit Staff screen (PLAT-554).
 * The writer (PLAT-871 line 10b: follow-up questions, then the full kit, first person), hand entry
 * (Save draft, no AI), Fields, presets, approve. Every call is for workspace rob-referrals, and a
 * kit that comes back for any other workspace is never shown or edited.
 * No logo concepts or Canva brief (not offered on RCG Staff), so those buttons do not show.
 */
import type { BrandKitStaffApi } from '@hskrg/brand-kit/staff'
import { kitBelongsTo, type BrandKit } from '@hskrg/brand-kit'
import { ROB_MEDIA_PART_BYTES } from '@hskrg/rcg'
import { RCG_WORKSPACE } from './data/query'

type Fetcher = (input: string, init?: RequestInit) => Promise<Response>

export const RCG_BRAND_BASE = '/api/staff/brand'

async function call<T>(fetcher: Fetcher, path: string, body?: unknown): Promise<T> {
  const res = await fetcher(
    path,
    body === undefined
      ? { cache: 'no-store', credentials: 'same-origin' }
      : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  )
  const data = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
  return data
}

const own = (kit: BrandKit): BrandKit => {
  if (!kitBelongsTo(kit, RCG_WORKSPACE)) throw new Error('That kit belongs to another workspace.')
  return kit
}

/** Is the writer on for this deploy, and if not, what is missing. */
export async function brandWriterState(fetcher: Fetcher = (i, init) => fetch(i, init)): Promise<{ ready: boolean; missing: string[] }> {
  const out = await call<{ writer?: { ready?: boolean; missing?: string[] } }>(fetcher, `${RCG_BRAND_BASE}?workspaceId=${RCG_WORKSPACE}`)
  return { ready: out.writer?.ready === true, missing: out.writer?.missing || [] }
}

export function rcgBrandKitApi(fetcher: Fetcher = (i, init) => fetch(i, init)): BrandKitStaffApi {
  const edit = async (body: Record<string, unknown>) =>
    own((await call<{ kit: BrandKit }>(fetcher, RCG_BRAND_BASE, { ...body, workspaceId: RCG_WORKSPACE })).kit)
  return {
    list: async () => ((await call<{ kits?: BrandKit[] }>(fetcher, `${RCG_BRAND_BASE}?workspaceId=${RCG_WORKSPACE}`)).kits || []).filter((k) => kitBelongsTo(k, RCG_WORKSPACE)),
    // The writer. When it is off the server answers with what is missing; the screen shows that as the error.
    step: async (req) => {
      const out = await call<{ kit: BrandKit; warning?: string }>(fetcher, RCG_BRAND_BASE, { action: 'step', workspaceId: RCG_WORKSPACE, phase: req.phase, kitId: req.kitId, inputs: req.inputs, followups: req.followups })
      return { kit: own(out.kit), ...(out.warning ? { warning: out.warning } : {}) }
    },
    create: (inputs) => edit({ action: 'create', inputs }),
    saveFields: (kitId, fields) => edit({ action: 'fields', kitId, fields }),
    savePresets: (kitId, presets) => edit({ action: 'presets', kitId, presets }),
    approve: (kitId, overrideReason) => edit({ action: 'approve', kitId, ...(overrideReason ? { overrideReason } : {}) }),
  }
}

/** Upload one logo or brand file to the kit: parts first (request bodies are capped), then complete. */
export async function uploadBrandAsset(
  kitId: string,
  file: Blob,
  opts: { label?: string; useAsLogo?: boolean; fetcher?: Fetcher; uploadId?: string } = {},
): Promise<{ kit: BrandKit; warning?: string }> {
  const fetcher = opts.fetcher || ((i, init) => fetch(i, init))
  const uploadId = opts.uploadId || crypto.randomUUID().replace(/-/g, '')
  const parts = Math.max(1, Math.ceil(file.size / ROB_MEDIA_PART_BYTES))
  for (let part = 0; part < parts; part++) {
    const res = await fetcher(`${RCG_BRAND_BASE}/asset?uploadId=${uploadId}&part=${part}`, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: file.slice(part * ROB_MEDIA_PART_BYTES, (part + 1) * ROB_MEDIA_PART_BYTES),
    })
    if (!res.ok) {
      const body = (await res.json().catch(() => ({}))) as { error?: string }
      throw new Error(body.error || `Upload failed (${res.status})`)
    }
  }
  const out = await call<{ kit: BrandKit; warning?: string }>(fetcher, `${RCG_BRAND_BASE}/asset`, {
    workspaceId: RCG_WORKSPACE,
    kitId,
    uploadId,
    parts,
    label: opts.label || '',
    useAsLogo: Boolean(opts.useAsLogo),
  })
  return { kit: own(out.kit), ...(out.warning ? { warning: out.warning } : {}) }
}

/** Take an uploaded file off the kit's list (the stored file stays). */
export async function removeBrandAsset(kitId: string, url: string, fetcher: Fetcher = (i, init) => fetch(i, init)): Promise<BrandKit> {
  const out = await call<{ kit: BrandKit }>(fetcher, RCG_BRAND_BASE, { action: 'asset-remove', workspaceId: RCG_WORKSPACE, kitId, url })
  return own(out.kit)
}
