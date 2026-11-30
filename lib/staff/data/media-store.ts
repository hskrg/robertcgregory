/**
 * RCG social media storage (PLAT-577 R5), moved from platform lib/referrals/rob-media-store.ts:
 * the same R2 bucket and prefix (rob-referrals-media/) and the same strict 1:1 conform (PLAT-476).
 * Files are served by the hskrg.com public route /api/rob-media/<name>, which LinkedIn, YouTube
 * and Buffer fetch, so stored URLs point there. Uploads arrive in parts (request bodies are capped).
 * R2 config comes from env; tests inject a fake fetch, so nothing here writes real storage in tests.
 */
import { randomUUID } from 'node:crypto'
import { r2DeleteObject, r2GetObject, r2PresignedGetUrl, r2PutObject, type R2Config } from '@hskrg/social/ai'
import { conformImageBytes, conformPlan, type ConformMode, type ConformTarget, type SharpLike } from '@hskrg/social'
import { ROB_MEDIA_MAX_VIDEO_BYTES, ROB_MEDIA_PART_BYTES, ROB_MEDIA_PATH, inspectRobMedia, parseRobMediaName, robMediaName, type RobMediaInfo } from '@hskrg/rcg'

const PREFIX = 'rob-referrals-media/'
export const ROB_MEDIA_MAX_PARTS = Math.ceil(ROB_MEDIA_MAX_VIDEO_BYTES / ROB_MEDIA_PART_BYTES)
/** Where /api/rob-media lives (the hskrg.com platform app). */
export const ROB_MEDIA_DEFAULT_ORIGIN = 'https://platform.hskrg.com'

type Env = Record<string, string | undefined>

export function robMediaPublicUrl(name: string, env: Env = process.env): string {
  const origin = (env.ROB_MEDIA_PUBLIC_ORIGIN?.trim() || ROB_MEDIA_DEFAULT_ORIGIN).replace(/\/$/, '')
  return `${origin}${ROB_MEDIA_PATH}${name}`
}

/** Same env names as the platform (the HSKRG R2 storage keys and the backup bucket). */
export function robMediaR2Config(env: Env = process.env): R2Config | null {
  const accessKeyId = env.HSKRG_R2_STORAGE_ACCESS_KEY_ID?.trim() || env.R2_ACCESS_KEY_ID?.trim() || ''
  const secretAccessKey = env.HSKRG_R2_STORAGE_SECRET_ACCESS_KEY?.trim() || env.R2_SECRET_ACCESS_KEY?.trim() || ''
  const accountId = env.R2_ACCOUNT_ID?.trim() || ''
  const endpoint = env.HSKRG_R2_STORAGE_ENDPOINT?.trim() || ''
  const bucket = env.R2_BACKUP_BUCKET?.trim() || ''
  if (!accessKeyId || !secretAccessKey || !bucket || !(endpoint || accountId)) return null
  return { accountId, accessKeyId, secretAccessKey, bucket, endpoint: endpoint || undefined, publicUrl: (key) => key }
}

function required(cfg: R2Config | null): R2Config {
  if (!cfg) throw new Error('Media storage is not set up for RCG Staff yet (R2).')
  return cfg
}

function partKey(uploadId: string, index: number): string {
  if (!/^[a-f0-9]{32}$/.test(uploadId)) throw new Error('Bad upload id.')
  if (!Number.isInteger(index) || index < 0 || index >= ROB_MEDIA_MAX_PARTS) throw new Error('Bad upload part.')
  return `${PREFIX}tmp/${uploadId}/${index}`
}

export async function putRobMediaPart(uploadId: string, index: number, bytes: Buffer, cfg: R2Config | null) {
  if (!bytes.length || bytes.length > ROB_MEDIA_PART_BYTES) throw new Error('Upload part is empty or too large.')
  await r2PutObject(required(cfg), partKey(uploadId, index), bytes, 'application/octet-stream', 'no-store')
}

export type RobConform = { target: ConformTarget; mode?: ConformMode }
export type RobStoreResult = { ok: true; name: string; info: RobMediaInfo; conformed?: string } | { ok: false; error: string; canCropOrPad?: boolean }

async function conformBytes(bytes: Buffer, kind: 'image' | 'video', action: 'scale' | 'crop' | 'pad', target: ConformTarget, png: boolean): Promise<Buffer> {
  if (kind === 'video') {
    const { conformVideo } = await import('@hskrg/social/video')
    return conformVideo(bytes, action, target)
  }
  const sharp = (await import('sharp')).default as unknown as SharpLike
  return conformImageBytes(sharp, bytes, action, target, png)
}

async function keepConformed(store: R2Config, input: Buffer, check: (info: RobMediaInfo) => string | null, conform?: RobConform): Promise<RobStoreResult> {
  let bytes = input
  let info = inspectRobMedia(bytes)
  if (!info) return { ok: false, error: 'Use a PNG or JPG image, or an MP4 video. This file is none of those.' }
  let conformed: string | undefined
  if (conform) {
    const plan = conformPlan(info, conform.target, conform.mode)
    if (plan.action === 'reject') return { ok: false, error: plan.reason, canCropOrPad: plan.canCropOrPad }
    if (plan.action !== 'keep') {
      try {
        bytes = await conformBytes(bytes, info.kind, plan.action, conform.target, info.mime === 'image/png')
      } catch {
        return { ok: false, error: `Could not conform this file to ${conform.target.width}x${conform.target.height}. Export it at that size and upload again.` }
      }
      info = inspectRobMedia(bytes)
      if (!info) return { ok: false, error: 'The conformed file could not be read. Upload again.' }
      conformed = plan.note
    }
  }
  const problem = check(info)
  if (problem) return { ok: false, error: problem }
  const name = robMediaName(randomUUID().replace(/-/g, ''), info)
  await r2PutObject(store, `${PREFIX}${name}`, bytes, info.mime)
  return { ok: true, name, info, ...(conformed ? { conformed } : {}) }
}

/** Join the parts, measure, conform when a target is given, check, then store. Parts are removed. */
export async function completeRobMedia(
  uploadId: string,
  parts: number,
  check: (info: RobMediaInfo) => string | null,
  cfg: R2Config | null,
  conform?: RobConform,
): Promise<RobStoreResult> {
  const store = required(cfg)
  if (!Number.isInteger(parts) || parts < 1 || parts > ROB_MEDIA_MAX_PARTS) return { ok: false, error: 'The file is too large.' }
  const keys = Array.from({ length: parts }, (_, i) => partKey(uploadId, i))
  let keepParts = false
  try {
    const chunks: Buffer[] = []
    for (const key of keys) {
      const part = await r2GetObject(store, key)
      if (!part) return { ok: false, error: 'Part of the upload is missing. Choose the file again.' }
      chunks.push(part.bytes)
    }
    const result = await keepConformed(store, Buffer.concat(chunks), check, conform)
    keepParts = !result.ok && Boolean(result.canCropOrPad)
    return result
  } finally {
    if (!keepParts) await Promise.all(keys.map((key) => r2DeleteObject(store, key).catch(() => undefined)))
  }
}

/** True when the named file is really in storage (signed range GET, as on the platform). */
export async function robMediaExists(name: string, cfg: R2Config | null): Promise<boolean> {
  if (!cfg || !parseRobMediaName(name)) return false
  const url = r2PresignedGetUrl(cfg, `${PREFIX}${name}`, 3600)
  const res = await (cfg.fetch ?? fetch)(url, { headers: { range: 'bytes=0-0' } })
  return res.ok
}
