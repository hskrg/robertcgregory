/**
 * Social queue reads for RCG Staff (R2), through the rcg.social_posts and rcg.social_accounts views
 * (owner_scope rob-referrals only; no token columns). Writes move here in R5.
 */
import { ROB_REFERRAL_CHANNELS } from '@hskrg/rcg'
import type { StaffChannel, StaffPost, StaffPostStatus } from '@hskrg/social-staff'
import { iso, str, type Query, type Row } from './query'

const VIDEO = /\.(mp4|mov|webm|m4v)(\?|$)/i

/** Platform statuses to the shared Social desk's. 'held' rows are drafts waiting for approval. */
export function staffStatus(status: string): StaffPostStatus {
  if (status === 'held') return 'draft'
  if (['scheduled', 'publishing', 'published', 'failed', 'cancelled'].includes(status)) return status as StaffPostStatus
  return 'draft'
}

export function mapSocialPost(r: Row): StaffPost {
  const media = Array.isArray(r.media_urls) ? (r.media_urls as unknown[]).map(str).filter(Boolean) : []
  const video = media.find((u) => VIDEO.test(u))
  return {
    id: str(r.id),
    channel: str(r.network),
    format: str(r.format),
    caption: str(r.caption),
    linkUrl: str(r.link_url) || undefined,
    imageUrls: media.filter((u) => !VIDEO.test(u)),
    videoUrl: video,
    scheduledAt: iso(r.scheduled_at),
    status: staffStatus(str(r.status)),
    externalUrl: str(r.external_url) || undefined,
    externalId: str(r.external_id),
    lastError: str(r.last_error) || undefined,
    approvedBy: str(r.approved_by) || undefined,
    publishedAt: iso(r.published_at),
  }
}

export async function loadSocial(q: Query): Promise<{ workspaceId: string; channels: StaffChannel[]; posts: StaffPost[]; notice: string }> {
  const [posts, accounts] = await Promise.all([
    q(`select * from rcg.social_posts where status <> 'cancelled' order by scheduled_at desc limit 300`),
    q(`select provider from rcg.social_accounts`),
  ])
  const connected = new Set(accounts.rows.map((a) => str(a.provider)))
  const channels: StaffChannel[] = ROB_REFERRAL_CHANNELS.map((c) => ({
    id: c.key,
    label: c.label,
    formats: [],
    available: true,
    // LinkedIn and YouTube connect natively (rcg.social_accounts). The rest go through Buffer,
    // whose connection RCG Staff cannot read; their status shows on hskrg.com until R5.
    connected: connected.has(c.key),
  }))
  return {
    workspaceId: 'rob-referrals',
    channels,
    posts: posts.rows.map(mapSocialPost),
    notice: 'Read-only until the Social desk moves here (PLAT-577 R5). Write and approve on the hskrg.com Referrals desk until then.',
  }
}
