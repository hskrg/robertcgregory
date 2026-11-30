/**
 * PLAT-618: RCG preflight. RCG posts live in the platform's staff_social_posts table (rcg view),
 * which has no ai_meta column, so the record is computed from the row whenever the desk loads or
 * approves (pure checks, no network, no paid call) instead of being stored. Approve refuses a
 * failing post; RCG Staff is owners only, so an owner can pass it with a written reason, which is
 * logged as a post event (who, when, why) next to the approval.
 */
import { robNativePost, type RobSocialPostRow } from '@hskrg/rcg'
import { preflightSocialPost, renderPreflightMarkdown, type PreflightRecord, type SocialPreflightPost, type SocialPreflightSibling } from '@hskrg/social'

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

/** Check one RCG row (no retries). */
export async function rcgPreflight(p: RobSocialPostRow, all: readonly RobSocialPostRow[]): Promise<PreflightRecord> {
  const siblings: SocialPreflightSibling[] = all
    .filter((r) => r.id !== p.id && r.status !== 'cancelled')
    .map((r) => ({
      id: r.id,
      channel: r.network,
      status: OCCUPYING[r.status] || r.status,
      scheduledAt: r.scheduledAt || null,
      videoUrl: r.mediaUrls.find((u) => VIDEO.test(u)) || '',
    }))
  const out = await preflightSocialPost({
    post: rcgPreflightPost(p),
    stage: 'approve',
    brand: { timeZone: 'America/New_York', homeUrl: 'https://robertcgregory.com' },
    siblings,
    retry: false,
  })
  return out.record
}

/** Plain refusal text: the three parts per failing check. */
export function rcgPreflightRefusal(record: PreflightRecord, p: RobSocialPostRow): string {
  return renderPreflightMarkdown(record, { id: p.id, title: p.caption.split('\n')[0] || p.id, brand: 'RCG', desk: 'Social' })
    .replace(/\*\*/g, '')
    .replace(/^### /gm, '')
}
