/**
 * RCG Social analytics summary (PLAT-871 line 10). Business Rocket's Social > Analytics opens its
 * Analytics desk on the Social preset. RCG's Analytics desk has one stored social number (posts
 * published a day), so this page adds the desk counts straight from my own posts (rcg.social_posts,
 * read only) and links to Analytics for the chart. Likes, reach and followers are not collected for
 * RCG, and the page says so instead of showing a zero.
 */
import { ROB_REFERRAL_CHANNELS } from '@hskrg/rcg'
import type { Query } from '../data/query'

export type RcgSocialSummaryRow = { channel: string; label: string; published7: number; published30: number; scheduled: number; awaitingOk: number; failed30: number }
export type RcgSocialSummary = { rows: RcgSocialSummaryRow[]; total: Omit<RcgSocialSummaryRow, 'channel' | 'label'> }

export const RCG_SOCIAL_SUMMARY_SQL = `select network,
    count(*) filter (where status = 'published' and published_at >= now() - interval '7 days')::int as published7,
    count(*) filter (where status = 'published' and published_at >= now() - interval '30 days')::int as published30,
    count(*) filter (where status in ('scheduled', 'publishing') and scheduled_at >= now())::int as scheduled,
    count(*) filter (where status = 'held')::int as awaiting_ok,
    count(*) filter (where status = 'failed' and scheduled_at >= now() - interval '30 days')::int as failed30
  from rcg.social_posts group by network`

/** One SELECT. Channels with no posts still get a row of zeros (a real zero: I can see every post). */
export async function rcgSocialSummary(q: Query): Promise<RcgSocialSummary> {
  const r = await q(RCG_SOCIAL_SUMMARY_SQL)
  const by = new Map(r.rows.map((x) => [String(x.network), x]))
  const n = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0)
  const rows = ROB_REFERRAL_CHANNELS.map((c) => {
    const x = by.get(c.key) || {}
    return { channel: c.key, label: c.label, published7: n(x.published7), published30: n(x.published30), scheduled: n(x.scheduled), awaitingOk: n(x.awaiting_ok), failed30: n(x.failed30) }
  })
  const sum = (k: keyof RcgSocialSummary['total']) => rows.reduce((t, x) => t + x[k], 0)
  return { rows, total: { published7: sum('published7'), published30: sum('published30'), scheduled: sum('scheduled'), awaitingOk: sum('awaitingOk'), failed30: sum('failed30') } }
}

/** The Analytics desk on the one social number RCG stores (the Business Rocket Social preset, cut to what RCG has). */
export const RCG_SOCIAL_ANALYTICS_HREF = '/staff/analytics?metric=social.posts_published&focus=social.posts_published&brandId=rcg'
