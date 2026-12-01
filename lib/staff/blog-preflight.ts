/**
 * PLAT-618 P2: blog preflight on the RCG Staff blog desk (robertcgregory.com/blog, PLAT-551).
 *
 * RCG has no blog writer, so its automatic retries are the code repairs (link floor in the first
 * person, strip the H1, replace dashes, trim the title, fit the snippet, unlink dead links); the
 * writer steps are recorded as a missing generator option and the review says how to pass by hand.
 * Every shared blog check runs, plus the RCG copy rules (referral disclosure, no bonus amounts, no
 * income or job promises) and the /go link check. Approve and Publish are a hard fail without a
 * passing check for this exact content, or an owner override with a written reason.
 * RCG copy is first person singular: nothing here writes "we", "our" or "us".
 */
import {
  announceBlogNeedsReview,
  blogPreflightRegistry,
  blogPreflightSummary,
  checkBlogPreflight,
  overrideBlogPreflight,
  preflightBlogPost,
  probeBlogLinks,
  type BlogPreflightContext,
  type BlogPreflightFacts,
  type PreflightCheck,
  type BlogPreflightInput,
  type BlogPreflightNotify,
  type BlogPreflightPost,
  type PreflightRecord,
} from '@hskrg/blog-staff/preflight'
import { referralCopyProblems } from '@hskrg/rcg'
import { RCG_BLOG_HOSTS, RCG_BLOG_OFFER_URLS, goLinkProblems } from './blog-rules'
import type { RcgBlogPost } from './data/blog'

const copyLadder = (what: string): PreflightCheck<BlogPreflightInput>['ladder'] => [
  { label: `Fix gaps repair for ${what}`, directives: [{ kind: 'text', set: { repair: 'fix-gaps' } }], blocker: 'channel-or-brand-rule' },
  { label: `Targeted rewrite of ${what} only`, directives: [{ kind: 'text', set: { repair: 'rewrite-section', target: 'claims' } }], blocker: 'channel-or-brand-rule' },
  { label: 'Regenerate the post with stricter limits', directives: [{ kind: 'text', set: { repair: 'regenerate', strict: true } }], blocker: 'channel-or-brand-rule' },
]

/** The Rob Referrals copy rules (@hskrg/rcg) as a preflight check. Dashes are blog.dashes already. */
export const rcgReferralCopyCheck: PreflightCheck<BlogPreflightInput> = {
  id: 'rcg.referral-copy',
  version: 1,
  title: 'Referral copy rules',
  appliesTo: { kinds: ['blog'] },
  run: (i) => {
    const text = [i.post.title, i.post.excerpt, i.post.seoDescription || '', i.post.bodyMarkdown].join('\n')
    const problems = referralCopyProblems(text).filter((p) => !/dash/i.test(p))
    return problems.length
      ? { pass: false, measured: problems.length, limit: 0, reason: problems.join(' '), blocker: 'channel-or-brand-rule' }
      : { pass: true, reason: 'The referral disclosure is there and no bonus, income or job promise is made.' }
  },
  howToPass: 'The post carries the referral disclosure, names no bonus amounts, and makes no income or job promises.',
  manualFix: 'Add the disclosure line from the Rob Referrals rules and cut any bonus amount or income or job promise.',
  ladder: copyLadder('the referral copy'),
}

/** Every robertcgregory.com/go link is a saved referral link (PLAT-553), or the reader lands on a 404. */
export const rcgGoLinksCheck: PreflightCheck<BlogPreflightInput> = {
  id: 'rcg.go-links',
  version: 1,
  title: 'Referral /go links',
  appliesTo: { kinds: ['blog'] },
  run: (i) => {
    const problems = goLinkProblems(i.post.bodyMarkdown)
    return problems.length
      ? { pass: false, measured: problems.length, limit: 0, reason: problems.join(' '), blocker: 'channel-or-brand-rule' }
      : { pass: true, reason: 'Every /go link is a saved referral link.' }
  },
  howToPass: 'Every robertcgregory.com/go/<slug> link is a slug in the saved referral links.',
  manualFix: 'Swap the link for a listed /go link or the platform page.',
  ladder: [
    { label: 'Unlink the unknown /go links in code (keep the words)', directives: [{ kind: 'link', set: { repair: 'unlink-broken' } }], blocker: 'channel-or-brand-rule' },
    { label: 'Fix gaps repair for the /go links', directives: [{ kind: 'text', set: { repair: 'fix-gaps' } }], blocker: 'channel-or-brand-rule' },
    { label: 'Regenerate the post with stricter limits', directives: [{ kind: 'text', set: { repair: 'regenerate', strict: true } }], blocker: 'channel-or-brand-rule' },
  ],
}

export const rcgBlogRegistry = () => blogPreflightRegistry([rcgReferralCopyCheck, rcgGoLinksCheck])

/** Seams for tests: the board card and the link probe. */
export const rcgBlogPreflightDeps = {
  sink: (): BlogPreflightNotify['sink'] => (event) =>
    import('@hskrg/social/server').then((m) => m.socialPreflightNotify({ brand: 'rcg', brandLabel: 'RCG', desk: 'Blog' }).sink?.(event)),
  probe: (markdown: string) => probeBlogLinks(markdown, { origin: 'https://robertcgregory.com' }),
}

export function rcgBlogNotify(): BlogPreflightNotify {
  return {
    brand: 'rcg',
    brandLabel: 'RCG',
    desk: 'Blog',
    itemUrl: (p) => `https://robertcgregory.com/staff/blog?post=${encodeURIComponent(p.slug || p.id)}`,
    sink: rcgBlogPreflightDeps.sink(),
  }
}

export function rcgPreflightPost(p: Partial<RcgBlogPost> & { id?: string }): BlogPreflightPost {
  return {
    id: p.id || 'new',
    slug: p.slug,
    title: String(p.title || ''),
    excerpt: String(p.excerpt || ''),
    bodyMarkdown: String(p.bodyMarkdown || ''),
    seoDescription: p.seoDescription,
    targetQuery: p.targetQuery,
    secondaryKeywords: p.secondaryKeywords,
    featuredImage: p.featuredImage,
    featuredImageAlt: p.featuredImageAlt,
    siteHosts: RCG_BLOG_HOSTS,
    offerUrls: RCG_BLOG_OFFER_URLS,
  }
}

function contextFor(post: { id?: string }, all: RcgBlogPost[]): BlogPreflightContext {
  return {
    voice: 'i',
    relatedUrls: all.filter((p) => p.id !== post.id && p.live && p.slug).slice(0, 12).map((p) => `https://robertcgregory.com/blog/${p.slug}`),
    otherPosts: all.filter((p) => p.id !== post.id).map((p) => ({ id: p.id, slug: p.slug, title: p.title, targetQuery: p.targetQuery })),
  }
}

/** Hard fail at Approve, Schedule and Publish: null when it may go on, else the 400 body. */
export async function rcgBlogPreflightBlock(post: Partial<RcgBlogPost> & { id?: string }, all: RcgBlogPost[], stored?: RcgBlogPost | null) {
  const fp = rcgPreflightPost({ ...(stored || {}), ...Object.fromEntries(Object.entries(post).filter(([, v]) => v !== undefined)) })
  const out = await checkBlogPreflight({
    post: fp,
    stage: 'approve',
    stored: stored?.preflightRecord,
    context: contextFor(fp, all),
    facts: await rcgFacts(fp.bodyMarkdown),
    registry: rcgBlogRegistry(),
  })
  return out.ok ? null : out.body
}

/**
 * Measured links: the probe's broken links, plus every /go link that is not a saved referral link
 * (it would 404). The shared unlink repair then drops those links and keeps the words.
 */
async function rcgFacts(markdown: string): Promise<BlogPreflightFacts | undefined> {
  const probed = await rcgBlogPreflightDeps.probe(markdown).catch(() => undefined)
  const go = [...markdown.matchAll(/\]\(((?:https?:\/\/(?:www\.)?robertcgregory\.com)?\/go\/[^)\s]*)\)/g)]
    .map((m) => m[1])
    .filter((url) => goLinkProblems(`[x](${url})`).length)
    // An unknown /go link answers 404 on robertcgregory.com: a definite fail, not a warning.
    .map((url) => ({ url, status: 404 }))
  if (!probed && !go.length) return undefined
  return { brokenLinks: [...(probed?.brokenLinks || []), ...go] }
}

/**
 * Run preflight now with the code-repair retries (fast, no writer). Returns the fields to save and
 * the record; a needs_review result files (or comments on) the board card.
 */
export async function runRcgBlogPreflight(post: RcgBlogPost, all: RcgBlogPost[]): Promise<{ record: PreflightRecord; post: BlogPreflightPost; changed: boolean }> {
  const out = await preflightBlogPost({
    post: rcgPreflightPost(post),
    stage: 'approve',
    context: contextFor(post, all),
    facts: await rcgFacts(post.bodyMarkdown),
    registry: rcgBlogRegistry(),
  })
  if (out.record.status === 'needs_review') await announceBlogNeedsReview(out.record, out.post, rcgBlogNotify())
  return out
}

export async function overrideRcgBlogPreflight(post: RcgBlogPost, by: string, reason: string) {
  return overrideBlogPreflight({ post: rcgPreflightPost(post), record: post.preflightRecord, by, reason, notify: rcgBlogNotify() })
}

export function rcgPreflightSummary(post: RcgBlogPost) {
  return blogPreflightSummary(post.preflightRecord, null, rcgPreflightPost(post))
}
