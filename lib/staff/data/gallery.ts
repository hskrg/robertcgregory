/**
 * RCG gallery (PLAT-871 line 7): the stills I can put on an image post from Write.
 *
 * What already existed (hskrg/platform, frontend/lib/referrals/rcg-image-pool.ts): the month fill's
 * image pool. RCG's gallery is its own past image stills, recycled per channel after 90 days,
 * plus Unsplash and made images. A still's identity rides in image_credit (the Unsplash photo,
 * else the original file), so the 90-day rule matches re-stored copies. This file is the read
 * path of that same pool for picking by hand: same identity rule (rcgStillIdentity below is the
 * platform's, line for line), same 90 days, no second pool and no new table.
 *
 * A still is listed once per identity, with where it ran and one label for the channel I am
 * writing for: UNIQUE (never on that channel), RECYCLED (last on it 90 or more days from the
 * post's date) or WAIT (inside the 90 days: not pickable, with the date it frees up).
 */
import { parseRobMediaName, readImageCredit, robMediaNameFromUrl, robMediaProblem } from '@hskrg/rcg'
import { iso, str, type Query, type Row } from './query'

export const GALLERY_RECYCLE_DAYS = 90
const DAY = 86_400_000
const VIDEO_FILE = /\.(mp4|mov|webm|m4v)(\?|$)/i
const RAW_ID = /^(sp|spo|rj)_[a-z0-9]+$/i

function parseCredit(raw: string): Record<string, unknown> | null {
  if (!raw) return null
  try {
    const v = JSON.parse(raw) as unknown
    return v && typeof v === 'object' ? (v as Record<string, unknown>) : null
  } catch {
    return null
  }
}

/** A still's identity: the Unsplash photo page, else the original file it was recycled from, else its own file. */
export function rcgStillIdentity(post: { mediaUrls: readonly string[]; imageCredit?: string }): string {
  const c = parseCredit(post.imageCredit || '')
  if (c?.source === 'unsplash' && typeof c.photoId === 'string' && c.photoId) return `https://unsplash.com/photos/${c.photoId}`
  if (c?.source === 'recycled' && typeof c.recycledFrom === 'string' && c.recycledFrom) return c.recycledFrom
  return String(post.mediaUrls?.[0] || '')
}

export type RcgGalleryLabel = 'UNIQUE' | 'RECYCLED' | 'WAIT'

export type RcgGalleryItem = {
  /** The still's identity (stable across re-stored copies). */
  id: string
  /** The file to attach for this channel and format, or the newest copy when none fits. */
  url: string
  /** The post the file comes from (sent back on save as galleryPostId). */
  postId: string
  name: string
  source: 'unsplash' | 'mine'
  /** "Photo by … on Unsplash", or ''. */
  credit: string
  usedOn: { network: string; at: string }[]
  label: RcgGalleryLabel
  /** Plain words for the label on this channel. */
  note: string
  /** False when no copy of the still is sized for this channel and format, or it is inside the 90 days. */
  pickable: boolean
  whyNot: string
}

type Still = { postId: string; network: string; at: string; url: string; identity: string; credit: string; name: string }

const CHANNEL_LABEL: Readonly<Record<string, string>> = { linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube', tiktok: 'TikTok' }
const channelLabel = (n: string) => CHANNEL_LABEL[n] || n

/** Image stills on RCG posts (cancelled posts and videos left out; a YouTube cover is not a gallery still). */
function stills(rows: readonly Row[]): Still[] {
  const out: Still[] = []
  for (const r of rows) {
    if (str(r.status) === 'cancelled' || str(r.format) !== 'image') continue
    const urls = (Array.isArray(r.media_urls) ? (r.media_urls as unknown[]).map(str) : []).filter((u) => /^https:\/\//i.test(u) && !VIDEO_FILE.test(u))
    if (!urls.length) continue
    const first = str(r.title).trim() || str(r.caption).split('\n').map((l) => l.trim()).find(Boolean) || ''
    out.push({
      postId: str(r.id),
      network: str(r.network),
      at: iso(r.published_at) || iso(r.scheduled_at) || iso(r.created_at) || '',
      url: urls[0],
      identity: rcgStillIdentity({ mediaUrls: urls, imageCredit: str(r.image_credit) }),
      credit: str(r.image_credit),
      name: first && !RAW_ID.test(first) ? first.replace(/\s+/g, ' ').slice(0, 120) : 'Untitled picture',
    })
  }
  return out
}

const fits = (url: string, network: string, format: string): string | null => {
  const name = robMediaNameFromUrl(url)
  const info = name ? parseRobMediaName(name) : null
  if (!info) return 'This file was not stored by RCG Staff, so I cannot attach it here.'
  return robMediaProblem(network, format, info)
}

export type GalleryQuery = { network: string; format?: string; /** The new post's date (ISO); today when empty. */ date?: string; /** The post being edited: its own use does not count. */ excludePostId?: string }

/** The gallery for one channel, newest use first. Pure. */
export function rcgGalleryItems(rows: readonly Row[], opts: GalleryQuery, now = Date.now()): RcgGalleryItem[] {
  const format = opts.format || 'image'
  const when = Date.parse(opts.date || '') || now
  const groups = new Map<string, Still[]>()
  for (const s of stills(rows)) {
    if (!s.identity) continue
    const list = groups.get(s.identity)
    if (list) list.push(s)
    else groups.set(s.identity, [s])
  }
  const items: (RcgGalleryItem & { last: string })[] = []
  for (const [identity, list] of groups) {
    list.sort((a, b) => b.at.localeCompare(a.at))
    const fitting = list.find((s) => fits(s.url, opts.network, format) === null)
    const pick = fitting || list[0]
    const sizeProblem = fitting ? '' : fits(pick.url, opts.network, format) || ''
    const onChannel = list.filter((s) => s.network === opts.network && s.postId !== opts.excludePostId && s.at)
    // The nearest use on this channel, before or after the new post's date.
    const nearest = onChannel.map((s) => ({ s, gap: Math.abs(when - Date.parse(s.at)) })).sort((a, b) => a.gap - b.gap)[0]
    const label: RcgGalleryLabel = !nearest ? 'UNIQUE' : nearest.gap >= GALLERY_RECYCLE_DAYS * DAY ? 'RECYCLED' : 'WAIT'
    const ch = channelLabel(opts.network)
    const free = nearest ? new Date(Date.parse(nearest.s.at) + GALLERY_RECYCLE_DAYS * DAY).toISOString().slice(0, 10) : ''
    const note =
      label === 'UNIQUE'
        ? `Never on ${ch}.`
        : label === 'RECYCLED'
          ? `Last on ${ch} ${nearest!.s.at.slice(0, 10)}, ${GALLERY_RECYCLE_DAYS} or more days from this post.`
          : `On ${ch} ${nearest!.s.at.slice(0, 10)}. I can use it there again from ${free}.`
    const credit = readImageCredit(parseCredit(list.find((s) => s.credit)?.credit || ''))
    const whyNot = label === 'WAIT' ? note : sizeProblem ? `No copy of this picture is sized for a ${ch} ${format} post. ${sizeProblem}` : ''
    items.push({
      id: identity,
      url: pick.url,
      postId: pick.postId,
      name: pick.name,
      source: credit ? 'unsplash' : 'mine',
      credit: credit ? `Photo by ${credit.photographer} on Unsplash` : '',
      usedOn: list.filter((s) => s.at).map((s) => ({ network: s.network, at: s.at })),
      label,
      note,
      pickable: !whyNot,
      whyNot,
      last: list[0].at,
    })
  }
  return items.sort((a, b) => Number(b.pickable) - Number(a.pickable) || b.last.localeCompare(a.last)).map(({ last: _l, ...i }) => i)
}

// select *: the title column is not in the view on every database yet (PLAT-654), the same as the Library read.
const POSTS_SQL = `select * from rcg.social_posts order by scheduled_at desc limit 1000`

export async function listRcgGallery(q: Query, opts: GalleryQuery, now = Date.now()) {
  const rows = (await q(POSTS_SQL)).rows
  const items = rcgGalleryItems(rows, opts, now)
  return {
    items,
    sources: { posts: { status: 'ok' as const, count: items.length } },
    rules: [
      `A picture can run again on the same channel after ${GALLERY_RECYCLE_DAYS} days. Videos never repeat.`,
      'UNIQUE: never on this channel. RECYCLED: last on this channel 90 or more days from the post. WAIT: too soon.',
      'New pictures come in by uploading on Write, or from Fill the rest of my month (my past stills, Unsplash and made images).',
    ],
  }
}

export type GalleryPick = { ok: true; imageCredit: string; unsplash: ReturnType<typeof readImageCredit>; label: RcgGalleryLabel } | { ok: false; error: string }

/**
 * Checks a hand pick on save and builds what image_credit must hold so the 90-day rule keeps
 * matching: the original's Unsplash credit, else { source: 'recycled', recycledFrom, postId }
 * (the same two shapes the platform's fill writes). Everything is read from RCG's own rows; the
 * browser only names the post and the file.
 */
export function rcgGalleryPick(rows: readonly Row[], input: { galleryPostId: string; mediaUrl: string } & GalleryQuery, now = Date.now()): GalleryPick {
  const from = stills(rows).find((s) => s.postId === input.galleryPostId && s.url === input.mediaUrl)
  if (!from) return { ok: false, error: 'That picture is not in my gallery any more. Pick it again.' }
  const item = rcgGalleryItems(rows, input, now).find((i) => i.id === from.identity)
  if (!item) return { ok: false, error: 'That picture is not in my gallery any more. Pick it again.' }
  if (item.label === 'WAIT') return { ok: false, error: `${item.note} Pick another picture or move the post.` }
  const unsplash = readImageCredit(parseCredit(from.credit))
  const imageCredit = unsplash ? JSON.stringify(unsplash) : JSON.stringify({ source: 'recycled', recycledFrom: from.identity, postId: from.postId })
  return { ok: true, imageCredit, unsplash, label: item.label }
}

export { POSTS_SQL as RCG_GALLERY_POSTS_SQL }
