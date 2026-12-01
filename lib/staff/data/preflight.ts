/**
 * PLAT-618: RCG preflight. RCG posts live in the platform's staff_social_posts table (rcg view),
 * which has no ai_meta column, so the record is computed from the row whenever the desk loads or
 * approves (pure checks, no network, no paid call) instead of being stored. Approve refuses a
 * failing post; RCG Staff is owners only, so an owner can pass it with a written reason, which is
 * logged as a post event (who, when, why) next to the approval.
 * PLAT-609: the YouTube thumbnail size is read from the RCG media name (it records the bytes), so the
 * 2 MB check runs without a network call. At Approve, when that is the only failing check, preflight
 * retries the recompress / resize ladder and the hook saves the smaller JPEG as the row's cover.
 */
import { parseRobMediaName, robMediaNameFromUrl, robNativePost, type RobSocialPostRow } from '@hskrg/rcg'
import {
  preflightSocialPost,
  renderPreflightMarkdown,
  type PreflightRecord,
  type SocialGeneratorHooks,
  type SocialPreflightPost,
  type SocialPreflightSibling,
} from '@hskrg/social'

const VIDEO = /\.(mp4|mov|webm)(\?|$)/i

/** The row as a @hskrg/social preflight post: exactly what the native publisher would send. */
export function rcgPreflightPost(p: RobSocialPostRow): SocialPreflightPost {
  const n = robNativePost(p)
  return {
    id: p.id,
    channel: n.channel,
    format: n.format,
    caption: n.caption,
    title: n.title || '',
    linkUrl: n.linkUrl || '',
    imageUrls: n.imageUrls || [],
    videoUrl: n.videoUrl || '',
    scheduledAt: p.scheduledAt || null,
    status: p.status === 'held' ? 'draft' : p.status,
    aiMeta: n.thumbnailUrl ? { thumbnailUrl: n.thumbnailUrl } : {},
  }
}

const OCCUPYING: Record<string, string> = { scheduled: 'scheduled', publishing: 'publishing', published: 'published' }

/** PLAT-609: the thumbnail's bytes from its RCG media name (no network), or undefined. */
export function rcgThumbnailBytes(url: string | undefined): number | undefined {
  const name = url ? robMediaNameFromUrl(url) : null
  const info = name ? parseRobMediaName(name) : null
  return info && info.kind === 'image' && info.bytes > 0 ? info.bytes : undefined
}

/** True when the record's only failing check is the YouTube thumbnail size. */
export function rcgOnlyThumbnailFails(record: PreflightRecord): boolean {
  return record.status === 'needs_review' && record.review.length > 0 && record.review.every((r) => r.checkId === 'media.youtube-thumbnail-size')
}

/**
 * Check one RCG row. No retries, except the YouTube thumbnail ladder when `hooks` (Approve) is
 * given and the thumbnail is the only failing check.
 */
export async function rcgPreflight(
  p: RobSocialPostRow,
  all: readonly RobSocialPostRow[],
  opts: { hooks?: SocialGeneratorHooks } = {},
): Promise<PreflightRecord> {
  const siblings: SocialPreflightSibling[] = all
    .filter((r) => r.id !== p.id && r.status !== 'cancelled')
    .map((r) => ({
      id: r.id,
      channel: r.network,
      status: OCCUPYING[r.status] || r.status,
      scheduledAt: r.scheduledAt || null,
      videoUrl: r.mediaUrls.find((u) => VIDEO.test(u)) || '',
    }))
  const post = rcgPreflightPost(p)
  const thumbnailBytes = post.channel === 'youtube' ? rcgThumbnailBytes(String(post.aiMeta?.thumbnailUrl || '')) : undefined
  const base = {
    post,
    stage: 'approve' as const,
    brand: { timeZone: 'America/New_York', homeUrl: 'https://robertcgregory.com' },
    siblings,
    ...(thumbnailBytes !== undefined ? { facts: { thumbnailBytes } } : {}),
  }
  const out = await preflightSocialPost({ ...base, retry: false })
  if (opts.hooks && rcgOnlyThumbnailFails(out.record)) {
    return (await preflightSocialPost({ ...base, retry: true, hooks: opts.hooks })).record
  }
  return out.record
}

/** Plain refusal text: the three parts per failing check. */
export function rcgPreflightRefusal(record: PreflightRecord, p: RobSocialPostRow): string {
  return renderPreflightMarkdown(record, { id: p.id, title: p.caption.split('\n')[0] || p.id, brand: 'RCG', desk: 'Social' })
    .replace(/\*\*/g, '')
    .replace(/^### /gm, '')
}
