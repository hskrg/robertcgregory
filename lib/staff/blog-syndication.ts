/**
 * PLAT-551: the labeled syndication queue for RCG blog posts. robertcgregory.com is the canonical
 * home and is published by Staff itself. Every other destination is a by-hand label that says who
 * publishes it, Rob or Grok. Nothing here posts anywhere.
 *
 * Rob's rules (11/28): Reddit profile = Rob publishes; Medium and Quora = Grok publishes; LinkedIn
 * article = Grok by hand from the connected account (LinkedIn's API cannot post articles);
 * Substack skipped (no account). A target counts as published only with its live URL.
 *
 * Pure and client-safe: no @hskrg/rcg import. The server passes each post's disclosure line in.
 */

export const RCG_SITE = 'https://robertcgregory.com'

export const SYNDICATION_TARGETS = ['medium', 'quora', 'reddit-profile', 'linkedin-article', 'substack'] as const
export type SyndicationTarget = (typeof SYNDICATION_TARGETS)[number]
export type Publisher = 'rob' | 'grok'
/** Stored state. The queue shows open rows as ready (canonical live) or waiting. */
export type SyndicationState = 'open' | 'published' | 'skipped'
export type SyndicationStatus = 'ready' | 'waiting' | 'published' | 'skipped'

export type SyndicationEntry = {
  target: SyndicationTarget
  who: Publisher
  state: SyndicationState
  liveUrl?: string
  at?: string
  by?: string
}

type TargetInfo = {
  label: string
  defaultWho: Publisher
  defaultState: SyndicationState
  hosts: readonly string[]
  /** Import or posting notes, shown on every row. Short, from the cited per-site rules (PLAT-552). */
  notes: readonly string[]
}

export const TARGET_INFO: Readonly<Record<SyndicationTarget, TargetInfo>> = {
  medium: {
    label: 'Medium',
    defaultWho: 'grok',
    defaultState: 'open',
    hosts: ['medium.com'],
    notes: [
      'Submit the live robertcgregory.com URL in Google Search Console first.',
      'Stories > Import a story with the live URL. That sets the canonical link to robertcgregory.com.',
      'Medium does not render tables: swap the comparison table for an image of it or a bulleted list.',
      'Fill SEO title and SEO description (More settings > SEO settings) from the lines below.',
      'Keep the referral disclosure right under the opening paragraph. At most 5 topics. Import the full post, never a clipped excerpt.',
    ],
  },
  quora: {
    label: 'Quora answer',
    defaultWho: 'grok',
    defaultState: 'open',
    hosts: ['quora.com'],
    notes: [
      'The answer must stand alone and directly answer the question.',
      'No raw referral or affiliate URLs on Quora. Link only to the robertcgregory.com post, and only when it helps.',
      'Disclose the affiliation in the answer or the credential.',
    ],
  },
  'reddit-profile': {
    label: 'Reddit profile pinned post',
    defaultWho: 'rob',
    defaultState: 'open',
    hosts: ['reddit.com', 'redd.it'],
    notes: [
      'Rob posts this by hand to avoid flags. Plain text, honest pros and cons, referral disclosure.',
      'No bonus amounts or income claims. Never tell people in public threads to DM for the link.',
    ],
  },
  'linkedin-article': {
    label: 'LinkedIn article',
    defaultWho: 'grok',
    defaultState: 'open',
    hosts: ['linkedin.com'],
    notes: [
      'Post by hand from the connected account: LinkedIn\'s API cannot publish articles.',
      'Include the disclosure and a link back to the robertcgregory.com post. A canonical field is not confirmed.',
    ],
  },
  substack: {
    label: 'Substack',
    defaultWho: 'rob',
    defaultState: 'skipped',
    hosts: ['substack.com'],
    notes: ['Skipped: Rob has no Substack account yet. Reopen when one exists (excerpt plus a link to the original).'],
  },
}

export const PUBLISHER_LABEL: Readonly<Record<Publisher, string>> = { rob: 'Rob publishes', grok: 'Grok publishes' }

export function isSyndicationTarget(v: unknown): v is SyndicationTarget {
  return typeof v === 'string' && (SYNDICATION_TARGETS as readonly string[]).includes(v)
}

export function defaultSyndication(): SyndicationEntry[] {
  return SYNDICATION_TARGETS.map((target) => ({ target, who: TARGET_INFO[target].defaultWho, state: TARGET_INFO[target].defaultState }))
}

/** Stored JSON to one entry per target, in order. Unknown or broken entries fall back to the default. */
export function readSyndication(raw: unknown): SyndicationEntry[] {
  const list = Array.isArray(raw) ? raw : []
  return defaultSyndication().map((d) => {
    const hit = list.find((e) => e && typeof e === 'object' && (e as { target?: unknown }).target === d.target) as
      | Partial<SyndicationEntry>
      | undefined
    if (!hit) return d
    const who: Publisher = hit.who === 'rob' || hit.who === 'grok' ? hit.who : d.who
    const liveUrl = typeof hit.liveUrl === 'string' && hit.liveUrl ? hit.liveUrl : undefined
    // Published without a live URL is never published (Rob's standing rule).
    const state: SyndicationState =
      hit.state === 'published' ? (liveUrl ? 'published' : 'open') : hit.state === 'skipped' || hit.state === 'open' ? hit.state : d.state
    return {
      target: d.target,
      who,
      state,
      ...(state === 'published' && liveUrl ? { liveUrl } : {}),
      ...(typeof hit.at === 'string' && hit.at ? { at: hit.at } : {}),
      ...(typeof hit.by === 'string' && hit.by ? { by: hit.by } : {}),
    }
  })
}

export function syndicationStatus(entry: SyndicationEntry, canonicalLive: boolean): SyndicationStatus {
  if (entry.state === 'published') return 'published'
  if (entry.state === 'skipped') return 'skipped'
  return canonicalLive ? 'ready' : 'waiting'
}

export function canonicalUrl(slug: string): string {
  return `${RCG_SITE}/blog/${slug}`
}

/** Why this URL cannot be the live URL for this target, or null. */
export function liveUrlProblem(target: SyndicationTarget, raw: string): string | null {
  const text = raw.trim()
  if (!text) return 'Paste the live URL first. A target is published only with its live URL.'
  let url: URL
  try {
    url = new URL(text)
  } catch {
    return 'That is not a full URL. Paste the address of the live post, starting with https://.'
  }
  if (url.protocol !== 'https:') return 'The live URL must start with https://.'
  const host = url.hostname.toLowerCase().replace(/^www\./, '')
  const info = TARGET_INFO[target]
  if (!info.hosts.some((h) => host === h || host.endsWith(`.${h}`))) {
    return `That URL is not on ${info.hosts.join(' or ')}. Paste the live ${info.label} URL.`
  }
  if (url.pathname === '/' || url.pathname === '') return `Paste the URL of the ${info.label} itself, not the site home page.`
  return null
}

export type SyndicationOp =
  | { op: 'who'; who: Publisher }
  | { op: 'publish'; liveUrl: string }
  | { op: 'skip' }
  | { op: 'reopen' }

export class SyndicationError extends Error {
  readonly status = 400
}

/** Apply one queue action. Throws SyndicationError with a plain reason. */
export function applySyndicationOp(
  list: SyndicationEntry[],
  target: SyndicationTarget,
  action: SyndicationOp,
  opts: { canonicalLive: boolean; actor: string; now?: Date },
): SyndicationEntry[] {
  const at = (opts.now || new Date()).toISOString()
  return list.map((e) => {
    if (e.target !== target) return e
    switch (action.op) {
      case 'who':
        if (action.who !== 'rob' && action.who !== 'grok') throw new SyndicationError('Pick Rob publishes or Grok publishes.')
        return { ...e, who: action.who }
      case 'publish': {
        if (!opts.canonicalLive) throw new SyndicationError('Publish the post on robertcgregory.com first. Syndication copies point back to it.')
        if (e.state === 'skipped') throw new SyndicationError(`${TARGET_INFO[target].label} is skipped. Reopen it first.`)
        const problem = liveUrlProblem(target, action.liveUrl)
        if (problem) throw new SyndicationError(problem)
        return { ...e, state: 'published', liveUrl: action.liveUrl.trim(), at, by: opts.actor }
      }
      case 'skip':
        return { target: e.target, who: e.who, state: 'skipped', at, by: opts.actor }
      case 'reopen':
        return { target: e.target, who: e.who, state: 'open', at, by: opts.actor }
      default:
        throw new SyndicationError('Unknown queue action.')
    }
  })
}

export type SyndicationPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  seoDescription?: string
  live: boolean
  syndication: SyndicationEntry[]
  /** The referral disclosure this post carries (partner line or UGC line), repeated on every copy. */
  disclosure: string
}

export type SyndicationRow = {
  postId: string
  postTitle: string
  canonicalUrl: string
  canonicalLive: boolean
  target: SyndicationTarget
  targetLabel: string
  who: Publisher
  whoLabel: string
  status: SyndicationStatus
  liveUrl?: string
  at?: string
  by?: string
  notes: readonly string[]
  /** Copy-ready text for this target. Never carries a raw referral link. */
  copy: string
}

export type SyndicationGroup = { target: SyndicationTarget; label: string; rows: SyndicationRow[] }

/** Copy-ready draft per target, from the post's own lines. Links only to the canonical post. */
export function syndicationCopy(post: Pick<SyndicationPost, 'slug' | 'title' | 'excerpt' | 'seoDescription'>, target: SyndicationTarget, disclosure: string): string {
  const url = canonicalUrl(post.slug)
  const snippet = post.seoDescription?.trim() || post.excerpt.trim()
  switch (target) {
    case 'medium':
      return [`Import this URL: ${url}`, `SEO title: ${post.title}`, `SEO description: ${snippet}`, `Disclosure under the opening: ${disclosure}`].join('\n')
    case 'quora':
      return [post.excerpt.trim(), '', `I wrote up the full breakdown here: ${url}`, '', disclosure].join('\n')
    case 'reddit-profile':
      return [post.title, '', post.excerpt.trim(), '', `Full post: ${url}`, '', disclosure].join('\n')
    case 'linkedin-article':
      return [post.title, '', post.excerpt.trim(), '', `Originally published at ${url}`, '', disclosure].join('\n')
    case 'substack':
      return [post.title, '', post.excerpt.trim(), '', `Read the original: ${url}`, '', disclosure].join('\n')
  }
}

/** The by-hand queue, grouped by target label, newest post first inside each group. */
export function syndicationQueue(posts: readonly SyndicationPost[]): SyndicationGroup[] {
  return SYNDICATION_TARGETS.map((target) => ({
    target,
    label: TARGET_INFO[target].label,
    rows: posts.map((p) => {
      const e = p.syndication.find((x) => x.target === target) || defaultSyndication().find((x) => x.target === target)!
      return {
        postId: p.id,
        postTitle: p.title,
        canonicalUrl: canonicalUrl(p.slug),
        canonicalLive: p.live,
        target,
        targetLabel: TARGET_INFO[target].label,
        who: e.who,
        whoLabel: PUBLISHER_LABEL[e.who],
        status: syndicationStatus(e, p.live),
        ...(e.liveUrl ? { liveUrl: e.liveUrl } : {}),
        ...(e.at ? { at: e.at } : {}),
        ...(e.by ? { by: e.by } : {}),
        notes: TARGET_INFO[target].notes,
        copy: syndicationCopy(p, target, p.disclosure),
      }
    }),
  }))
}
