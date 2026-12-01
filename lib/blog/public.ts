/**
 * robertcgregory.com/blog (PLAT-551): live posts from RCG Staff's blog table. No database, no table
 * yet, or a read error: the blog lists nothing (and a post 404s). Never made-up posts.
 */
import { rcgQuery } from '@/lib/staff/data/db'
import { getLiveRcgBlogPost, listLiveRcgBlogPosts, type RcgBlogPost } from '@/lib/staff/data/blog'

export async function livePosts(): Promise<RcgBlogPost[]> {
  const q = rcgQuery()
  if (!q) return []
  try {
    return await listLiveRcgBlogPosts(q)
  } catch (err) {
    console.error('[blog] list failed', (err as { code?: string }).code || (err instanceof Error ? err.message : err))
    return []
  }
}

export async function livePost(slug: string): Promise<RcgBlogPost | null> {
  const q = rcgQuery()
  if (!q) return null
  try {
    return await getLiveRcgBlogPost(q, slug)
  } catch (err) {
    console.error('[blog] read failed', (err as { code?: string }).code || (err instanceof Error ? err.message : err))
    return null
  }
}

export function formatPostDate(day: string): string {
  const d = new Date(`${day.slice(0, 10)}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) return day
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(d)
}
