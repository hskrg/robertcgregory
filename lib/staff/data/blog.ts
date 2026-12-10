/**
 * RCG blog posts (PLAT-551): public.staff_referral_blog_posts, an RCG-only table (db/rcg_blog_posts.sql).
 * Staff writes drafts, approves to a Tuesday slot or publishes now; robertcgregory.com/blog reads the
 * live rows. A post is live when active, or when its scheduled slot has passed (release on read).
 * The rcg_staff role has no DELETE: Remove sets removed_at.
 */
import { randomUUID } from 'node:crypto'
import { applyBlogScheduleIntent } from '@hskrg/blog-staff/schedule'
import { stripLeadingBlogH1 } from '@hskrg/blog-staff/rules'
import type { BlogPost } from '@hskrg/blog-staff'
import { defaultSyndication, readSyndication, type SyndicationEntry } from '../blog-syndication'
import { iso, str, type Query, type Row } from './query'

export const BLOG_TABLE = 'staff_referral_blog_posts'

export type RcgBlogPost = BlogPost & {
  syndication: SyndicationEntry[]
  publishedAt: string | null
  /** Live on robertcgregory.com now (active, or its slot has passed). */
  live: boolean
  /** PLAT-618 P2: the stored preflight record (meta.preflight). */
  preflightRecord?: Record<string, unknown>
  /**
   * PLAT-1097: the SEO desk's page-field overrides (meta.seo), written only by the seo-apply cron after the shared
   * preflight and the Gemini final QA passed on the exact version. Each replaces the template value exactly as written.
   */
  seo?: RcgPostSeo
}

export const RCG_POST_SEO_FIELDS = ['title', 'meta_description', 'canonical', 'h1'] as const
export type RcgPostSeoField = (typeof RCG_POST_SEO_FIELDS)[number]
export type RcgPostSeo = Partial<Record<RcgPostSeoField, string>>

/** The overrides in meta.seo (only non-empty strings of the four fields). */
export function postSeoOf(m: Record<string, unknown>): RcgPostSeo | undefined {
  const raw = m.seo && typeof m.seo === 'object' ? (m.seo as Record<string, unknown>) : null
  if (!raw) return undefined
  const out: RcgPostSeo = {}
  for (const f of RCG_POST_SEO_FIELDS) if (typeof raw[f] === 'string' && (raw[f] as string).trim()) out[f] = (raw[f] as string).trim()
  return Object.keys(out).length ? out : undefined
}

export class BlogStorageMissing extends Error {
  readonly status = 503
  constructor() {
    super('Blog storage is not set up yet. Rob runs db/rcg_blog_posts.sql (PLAT-551), then this desk saves posts.')
    this.name = 'BlogStorageMissing'
  }
}

export class BlogInputError extends Error {
  readonly status = 400
}

/** 42P01 (no table) or 42501 (no grant yet) means the migration has not run. */
async function run(q: Query, text: string, params: unknown[] = []): Promise<Row[]> {
  try {
    return (await q(text, params)).rows
  } catch (err) {
    const code = (err as { code?: string }).code
    if (code === '42P01' || code === '42501') throw new BlogStorageMissing()
    throw err
  }
}

const COLUMNS = `id, slug, title, post_date, category, excerpt, minutes, body_markdown, active, scheduled_at,
  published_at, meta, syndication, updated_at,
  (active or (scheduled_at is not null and scheduled_at <= now())) as live`

const LIVE_SQL = `removed_at is null and (active or (scheduled_at is not null and scheduled_at <= now()))`

function meta(v: unknown): Record<string, unknown> {
  if (v && typeof v === 'object') return v as Record<string, unknown>
  try {
    return JSON.parse(str(v) || '{}') as Record<string, unknown>
  } catch {
    return {}
  }
}

function faqOf(v: unknown): BlogPost['faq'] {
  if (!Array.isArray(v)) return undefined
  const list = v
    .map((x) => ({ question: str((x as { question?: unknown })?.question), answer: str((x as { answer?: unknown })?.answer) }))
    .filter((x) => x.question && x.answer)
  return list.length ? list : undefined
}

export function toPost(r: Row): RcgBlogPost {
  const m = meta(r.meta)
  const live = r.live === true
  const scheduledAt = iso(r.scheduled_at)
  return {
    id: str(r.id),
    slug: str(r.slug),
    title: str(r.title),
    date: str(r.post_date),
    category: str(r.category),
    excerpt: str(r.excerpt),
    minutes: Number(r.minutes) || 3,
    bodyMarkdown: str(r.body_markdown),
    // A slot that has passed reads as live even before Staff releases it.
    active: live,
    scheduledAt: live ? null : scheduledAt,
    updatedAt: iso(r.updated_at) || undefined,
    source: 'cms',
    seoDescription: str(m.seoDescription),
    targetQuery: str(m.targetQuery),
    secondaryKeywords: str(m.secondaryKeywords),
    featuredImage: str(m.featuredImage) || undefined,
    featuredImageAlt: str(m.featuredImageAlt) || undefined,
    ...(m.dateModified ? { dateModified: str(m.dateModified) } : {}),
    ...(faqOf(m.faq) ? { faq: faqOf(m.faq) } : {}),
    syndication: readSyndication(r.syndication),
    publishedAt: iso(r.published_at),
    live,
    ...(m.preflight && typeof m.preflight === 'object' ? { preflightRecord: m.preflight as Record<string, unknown> } : {}),
    ...(postSeoOf(m) ? { seo: postSeoOf(m) } : {}),
  }
}

/** Every post Staff can see (not removed), newest first. */
export async function listRcgBlogPosts(q: Query): Promise<RcgBlogPost[]> {
  const rows = await run(q, `select ${COLUMNS} from ${BLOG_TABLE} where removed_at is null order by post_date desc, updated_at desc`)
  return rows.map(toPost)
}

/** Live posts for robertcgregory.com/blog. */
export async function listLiveRcgBlogPosts(q: Query): Promise<RcgBlogPost[]> {
  const rows = await run(q, `select ${COLUMNS} from ${BLOG_TABLE} where ${LIVE_SQL} order by post_date desc, updated_at desc`)
  return rows.map(toPost)
}

export async function getLiveRcgBlogPost(q: Query, slug: string): Promise<RcgBlogPost | null> {
  if (!/^[a-z0-9-]{1,100}$/.test(slug)) return null
  const rows = await run(q, `select ${COLUMNS} from ${BLOG_TABLE} where slug = $1 and ${LIVE_SQL} limit 1`, [slug])
  return rows[0] ? toPost(rows[0]) : null
}

export async function getRcgBlogPost(q: Query, id: string): Promise<RcgBlogPost | null> {
  if (!id) return null
  const rows = await run(q, `select ${COLUMNS} from ${BLOG_TABLE} where id = $1 and removed_at is null limit 1`, [id])
  return rows[0] ? toPost(rows[0]) : null
}

/** Flip due scheduled posts to active (Staff GET). Returns the posts that went live. */
export async function releaseDueRcgBlogPosts(q: Query, actor: string): Promise<RcgBlogPost[]> {
  const rows = await run(
    q,
    `update ${BLOG_TABLE} set active = true, scheduled_at = null, published_at = coalesce(published_at, now()),
       updated_at = now(), updated_by = $1
     where removed_at is null and active = false and scheduled_at is not null and scheduled_at <= now()
     returning ${COLUMNS}`,
    [actor],
  )
  return rows.map(toPost)
}

export function slugify(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '')
}

export type BlogSaveInput = {
  id?: string
  slug?: string
  title: string
  date: string
  category: string
  excerpt: string
  minutes?: number
  bodyMarkdown?: string
  active?: boolean
  /** undefined keeps the stored slot; null clears it. */
  scheduledAt?: string | null
  targetQuery?: string
  secondaryKeywords?: string
  seoDescription?: string
  featuredImage?: string
  featuredImageAlt?: string
  /** PLAT-618 P2: undefined keeps the stored preflight record; null clears it. */
  preflightRecord?: Record<string, unknown> | null
}

export type BlogSaveResult = { post: RcgBlogPost; wasLive: boolean }

export async function saveRcgBlogPost(q: Query, actor: string, input: BlogSaveInput, now = new Date()): Promise<BlogSaveResult> {
  const title = input.title.trim()
  const slug = slugify(input.slug || input.title)
  const category = input.category.trim()
  const excerpt = input.excerpt.trim()
  let date = input.date.trim()
  if (!slug || !title || !date || !category || !excerpt) throw new BlogInputError('Title, date, category, and excerpt are required.')
  const id = input.id?.trim() || randomUUID()
  const prior = input.id ? await getRcgBlogPost(q, id) : null
  if (input.id && !prior) throw new BlogInputError('That post is not on the RCG blog desk.')
  const clash = await run(q, `select id from ${BLOG_TABLE} where slug = $1 and id <> $2 limit 1`, [slug, id])
  if (clash[0]) throw new BlogInputError(`Slug "${slug}" is already used by another post.`)

  const schedule = applyBlogScheduleIntent({
    wantActive: input.active !== false,
    scheduledAt: input.scheduledAt !== undefined ? input.scheduledAt : prior?.scheduledAt || null,
    date,
    now,
  })
  date = schedule.date
  const keep = <K extends keyof BlogSaveInput>(k: K, fallback: string) =>
    input[k] !== undefined ? String(input[k] ?? '').trim() : fallback
  const m: Record<string, unknown> = {
    targetQuery: keep('targetQuery', prior?.targetQuery || ''),
    secondaryKeywords: keep('secondaryKeywords', prior?.secondaryKeywords || ''),
    seoDescription: keep('seoDescription', prior?.seoDescription || ''),
    featuredImage: keep('featuredImage', prior?.featuredImage || ''),
    featuredImageAlt: keep('featuredImageAlt', prior?.featuredImageAlt || ''),
    ...(prior?.faq ? { faq: prior.faq } : {}),
  }
  const record = input.preflightRecord === undefined ? prior?.preflightRecord : input.preflightRecord
  if (record) m.preflight = record
  const body = stripLeadingBlogH1(String(input.bodyMarkdown ?? ''))
  // A real edit of a post that is already live gets a modified date.
  if (prior?.live && body.trim() !== prior.bodyMarkdown.trim()) m.dateModified = now.toISOString().slice(0, 10)
  else if (prior?.dateModified) m.dateModified = prior.dateModified
  const minutes = Number(input.minutes ?? 3)
  const syndication = prior?.syndication || defaultSyndication()

  const rows = await run(
    q,
    `insert into ${BLOG_TABLE} (id, slug, title, post_date, category, excerpt, minutes, body_markdown, active, scheduled_at,
       published_at, meta, syndication, created_by, updated_by, created_at, updated_at)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::timestamptz, case when $9 then now() else null end, $11::jsonb, $12::jsonb, $13, $13, now(), now())
     on conflict (id) do update set
       slug = excluded.slug, title = excluded.title, post_date = excluded.post_date, category = excluded.category,
       excerpt = excluded.excerpt, minutes = excluded.minutes, body_markdown = excluded.body_markdown,
       active = excluded.active, scheduled_at = excluded.scheduled_at,
       published_at = case when excluded.active then coalesce(${BLOG_TABLE}.published_at, now()) else ${BLOG_TABLE}.published_at end,
       meta = excluded.meta, updated_by = excluded.updated_by, updated_at = now()
     where ${BLOG_TABLE}.removed_at is null
     returning ${COLUMNS}`,
    [
      id,
      slug,
      title,
      date,
      category,
      excerpt,
      Number.isFinite(minutes) && minutes > 0 ? Math.round(minutes) : 3,
      body,
      schedule.active,
      schedule.scheduledAt,
      JSON.stringify(m),
      JSON.stringify(syndication),
      actor,
    ],
  )
  if (!rows[0]) throw new BlogInputError('That post was removed from the RCG blog desk.')
  return { post: toPost(rows[0]), wasLive: Boolean(prior?.live) }
}

/** Unpublish or approve without changing the copy. */
export async function setRcgBlogPostActive(
  q: Query,
  actor: string,
  id: string,
  active: boolean,
  opts: { scheduledAt?: string | null; date?: string } = {},
  now = new Date(),
): Promise<BlogSaveResult | null> {
  const existing = await getRcgBlogPost(q, id)
  if (!existing) return null
  return saveRcgBlogPost(
    q,
    actor,
    {
      ...existing,
      date: opts.date || existing.date,
      active,
      scheduledAt: opts.scheduledAt !== undefined ? opts.scheduledAt : active ? existing.scheduledAt || null : null,
    },
    now,
  )
}

/** Remove a draft from the desk (soft: removed_at). A live post must be unpublished first. */
export async function removeRcgBlogPost(q: Query, actor: string, id: string): Promise<void> {
  const existing = await getRcgBlogPost(q, id)
  if (!existing) throw new BlogInputError('That post is not on the RCG blog desk.')
  if (existing.live) throw new BlogInputError('Unpublish the post before removing it.')
  await run(q, `update ${BLOG_TABLE} set removed_at = now(), updated_by = $2, updated_at = now() where id = $1 and removed_at is null`, [id, actor])
}

export async function saveRcgSyndication(q: Query, actor: string, id: string, list: SyndicationEntry[]): Promise<RcgBlogPost | null> {
  const rows = await run(
    q,
    `update ${BLOG_TABLE} set syndication = $2::jsonb, updated_by = $3, updated_at = now()
     where id = $1 and removed_at is null returning ${COLUMNS}`,
    [id, JSON.stringify(list), actor],
  )
  return rows[0] ? toPost(rows[0]) : null
}
