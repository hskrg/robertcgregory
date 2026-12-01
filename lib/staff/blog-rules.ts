/**
 * PLAT-551: what an RCG blog post must pass before it goes live on robertcgregory.com.
 * The shared brand checklist (@hskrg/blog-staff blogPublishProblems) on robertcgregory.com hosts,
 * plus the approved Rob Referrals copy rules (@hskrg/rcg referralCopyProblems): a referral
 * disclosure, no bonus amounts, no income or job promises, no em or en dashes.
 */
import { blogPublishProblems } from '@hskrg/blog-staff/rules'
import { RCG_BLOG_HOSTS_CLIENT, RCG_BLOG_OFFER_URLS_CLIENT } from './blog-sites'
import { ROB_REFERRALS_DISCLOSURE, ROB_REFERRALS_UGC_DISCLOSURE, referralCopyProblems } from '@hskrg/rcg'
import { isGoSlug } from '@/lib/site/go-links'

export const RCG_BLOG_HOSTS = RCG_BLOG_HOSTS_CLIENT
export const RCG_BLOG_OFFER_URLS = RCG_BLOG_OFFER_URLS_CLIENT

export type RcgBlogRuleInput = {
  title: string
  excerpt: string
  bodyMarkdown: string
  seoDescription?: string
  targetQuery?: string
  secondaryKeywords?: string
  featuredImage?: string
}

export function rcgBlogPublishProblems(post: RcgBlogRuleInput): string[] {
  const brand = blogPublishProblems({ ...post, siteHosts: RCG_BLOG_HOSTS, offerUrls: RCG_BLOG_OFFER_URLS })
  const copy = referralCopyProblems([post.title, post.excerpt, post.seoDescription || '', post.bodyMarkdown].join('\n'))
  // The brand checklist already reports dashes; keep one line per problem.
  const out: string[] = []
  for (const p of [...brand, ...copy.filter((c) => !/dash/i.test(c) || !brand.some((b) => /dash/i.test(b))), ...goLinkProblems(post.bodyMarkdown)]) {
    if (!out.includes(p)) out.push(p)
  }
  return out
}

/** The disclosure a post carries, for syndication copies: the partner line, else the UGC line. */
export function rcgPostDisclosure(bodyMarkdown: string): string {
  return bodyMarkdown.includes(ROB_REFERRALS_DISCLOSURE) ? ROB_REFERRALS_DISCLOSURE : ROB_REFERRALS_UGC_DISCLOSURE
}

/**
 * PLAT-553: every robertcgregory.com/go/<slug> link in a post must be a slug in GO_LINKS, or the
 * reader lands on a 404.
 */
export function goLinkProblems(bodyMarkdown: string): string[] {
  const out: string[] = []
  const re = /(?:https?:\/\/(?:www\.)?robertcgregory\.com|(?<![\w.\/:-]))\/go\/([A-Za-z0-9_-]*)/g
  for (const m of bodyMarkdown.matchAll(re)) {
    const slug = m[1] || ''
    if (!isGoSlug(slug)) {
      const line = `Link /go/${slug} is not a saved referral link on robertcgregory.com. Use a listed /go link or the platform page.`
      if (!out.includes(line)) out.push(line)
    }
  }
  return out
}
