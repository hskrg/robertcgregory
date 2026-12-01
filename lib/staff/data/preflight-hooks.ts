/**
 * PLAT-609: what RCG's desk can do on a preflight retry. Mirrors Pavilion's preflight-hooks.ts for
 * the YouTube thumbnail <= 2 MB ladder (recompress, resize to 1280x720, aggressive): the package
 * encodes the JPEG, this desk stores it in the RCG media bucket (served by /api/rob-media/) and
 * points the row's cover_url (the YouTube thumbnail) at it. Other retries stay check-only on RCG.
 */
import { randomUUID } from 'node:crypto'
import type { SocialGeneratorHooks } from '@hskrg/social'
import { r2PutObject } from '@hskrg/social/ai'
import { inspectRobMedia, robMediaName } from '@hskrg/rcg'
import { robMediaPublicUrl, robMediaR2Config } from './media-store'
import type { Query } from './query'

export type RcgThumbnailDeps = {
  /** Store the bytes under the media name and return the public https URL. Default: RCG R2. */
  put?(name: string, bytes: Buffer, contentType: string): Promise<string>
}

async function putR2(name: string, bytes: Buffer, contentType: string): Promise<string> {
  const cfg = robMediaR2Config()
  if (!cfg) throw new Error('Media storage is not set up for RCG Staff yet (R2), so the smaller thumbnail cannot be stored.')
  await r2PutObject(cfg, `rob-referrals-media/${name}`, bytes, contentType)
  return robMediaPublicUrl(name)
}

/** Point a not-yet-published row's cover (YouTube thumbnail) at the new file. */
export async function setRobCoverUrl(q: Query, id: string, coverUrl: string): Promise<boolean> {
  const r = await q(
    `update rcg.social_posts set cover_url = $2, updated_at = now() where id = $1 and published_at is null returning id`,
    [id, coverUrl],
  )
  return r.rows.length > 0
}

/**
 * PLAT-618 P3b: save the caption the RCG voice ladder repaired. Only a held draft whose caption is
 * still the one that was checked (a person's edit wins), so a second Approve never repeats it.
 */
export async function setRobCaption(q: Query, id: string, caption: string, before: string): Promise<boolean> {
  const r = await q(
    `update rcg.social_posts set caption = $2, updated_at = now() where id = $1 and status = 'held' and caption = $3 returning id`,
    [id, caption, before],
  )
  return r.rows.length > 0
}

/**
 * PLAT-650: save a preflight code repair (format conversion, re-slot) on a held draft that still has
 * exactly the content that was checked (a person's edit wins). PLAT-654: a YouTube title fix goes to
 * the title field only (`withTitle`, once the column exists); the caption is written back unchanged
 * unless the fix changed it, and the update is refused when the stored caption moved meanwhile.
 */
export async function setRobPreflightFix(
  q: Query,
  id: string,
  fix: { caption: string; title?: string; format: string; scheduledAt: string },
  before: { caption: string; title?: string; format: string; scheduledAt: string },
  opts: { withTitle?: boolean } = {},
): Promise<boolean> {
  const titleChanged = (fix.title ?? '') !== (before.title ?? '')
  if (titleChanged && !opts.withTitle) return false
  const r = opts.withTitle
    ? await q(
        `update rcg.social_posts set caption = $2, format = $3, scheduled_at = $4::timestamptz, title = $8, updated_at = now()
         where id = $1 and status = 'held' and published_at is null
           and caption = $5 and format = $6 and scheduled_at = $7::timestamptz and coalesce(title, '') = $9
         returning id`,
        [id, fix.caption, fix.format, fix.scheduledAt, before.caption, before.format, before.scheduledAt, fix.title ?? '', before.title ?? ''],
      )
    : await q(
        `update rcg.social_posts set caption = $2, format = $3, scheduled_at = $4::timestamptz, updated_at = now()
         where id = $1 and status = 'held' and published_at is null
           and caption = $5 and format = $6 and scheduled_at = $7::timestamptz
         returning id`,
        [id, fix.caption, fix.format, fix.scheduledAt, before.caption, before.format, before.scheduledAt],
      )
  return r.rows.length > 0
}

export function rcgPreflightHooks(q: Query, deps: RcgThumbnailDeps = {}): SocialGeneratorHooks {
  const put = deps.put ?? putR2
  return {
    async storeThumbnail(post, file) {
      const bytes = Buffer.from(file.bytes)
      const info = inspectRobMedia(bytes)
      if (!info || info.kind !== 'image') throw new Error('The re-encoded thumbnail could not be read.')
      const name = robMediaName(randomUUID().replace(/-/g, ''), info)
      const url = await put(name, bytes, file.contentType)
      if (!/^https:\/\//i.test(url)) throw new Error('The stored thumbnail has no public https URL.')
      await setRobCoverUrl(q, String(post.id), url)
      return { aiMeta: { ...(post.aiMeta || {}), thumbnailUrl: url, thumbnailNote: file.note } }
    },
  }
}
