/**
 * PLAT-649: robertcgregory.com search and AI-answer basics, built with the shared @hskrg/seo
 * helpers the other brands use (Pavilion and Business Rocket robots.ts and llms.txt):
 * robots (marketing pattern plus AI search bots), llms.txt, and the Person and WebSite JSON-LD.
 * Copy is Rob in the first person singular. Facts match the visible site, nothing more.
 */
import type { MetadataRoute } from 'next'
import { buildLlmsFullTxt, buildLlmsTxt, buildMarketingRobots, defaultMarketingDisallow, type LlmsTxtInput } from '@hskrg/seo'
import type { BlogPost } from '@hskrg/blog-staff'
import { HOME_POSITIONING, PROJECT_EXPECTATIONS, SITE_DISCLOSURE, VETTING_RULES } from './copy'
import { FIND_PROJECTS_PATH, HUB_PAGES, SITE_ORIGIN, absoluteUrl } from './pages'

/** Paths no crawler needs: Staff, APIs (shared list) and the /go referral redirects. */
export const RCG_DISALLOW: readonly string[] = defaultMarketingDisallow(['/go/'])

/**
 * The shared marketing robots, with one RCG fix: each named search bot group repeats the
 * disallow list. A crawler obeys only its most specific group, so a bare "Allow: /" group would
 * let Googlebot or OAI-SearchBot into /staff, /api and /go.
 */
export function rcgRobots(): MetadataRoute.Robots {
  const disallow = [...RCG_DISALLOW]
  const built = buildMarketingRobots({ hostUrl: SITE_ORIGIN, disallow })
  return {
    rules: built.rules.map((r) => (r.userAgent === '*' ? r : { ...r, disallow })),
    sitemap: built.sitemap,
    host: built.host,
  }
}

export const LLMS_TOP_POSTS = 10

type PostRef = Pick<BlogPost, 'slug' | 'title' | 'date'> & { updatedAt?: string; dateModified?: string }

/** Newest first, by last change. */
export function topPostsForLlms<T extends PostRef>(posts: readonly T[], limit = LLMS_TOP_POSTS): T[] {
  const when = (p: PostRef) => p.updatedAt || p.dateModified || p.date || ''
  return [...posts].sort((a, b) => when(b).localeCompare(when(a))).slice(0, limit)
}

export const RCG_LLMS_OFFER =
  'I am Rob Gregory. I write plain guides to AI data-training and UGC creator project work, and I list the platforms I use myself. ' +
  'I founded HSKRG and Business Rocket. Before that I was VP of Customer Support at GoDaddy and Media Temple. ' +
  PROJECT_EXPECTATIONS

/**
 * llms.txt / llms-full.txt input, the same pages as the sitemap (PLAT-676): home, the nav pages
 * and /find-projects always; /blog only when a post is live.
 */
export function rcgLlmsInput(posts: readonly PostRef[] = []): LlmsTxtInput {
  const hubs = [HUB_PAGES.aiTraining, HUB_PAGES.ugc].map((p) => ({ label: p.title, href: p.path }))
  const rest = [HUB_PAGES.stack, HUB_PAGES.about].map((p) => ({ label: p.title, href: p.path }))
  return {
    name: 'Rob Gregory',
    siteUrl: SITE_ORIGIN,
    positioning: { sentence: HOME_POSITIONING, notFor: 'Job placement. I do not work for these platforms and cannot influence who they accept.' },
    offer: RCG_LLMS_OFFER,
    urls: [
      { label: 'Home', href: '/' },
      ...hubs,
      { label: 'Find projects', href: FIND_PROJECTS_PATH },
      ...rest,
      ...(posts.length ? [{ label: 'Blog', href: '/blog' }] : []),
    ],
    sections: [{ heading: 'Top posts', urls: topPostsForLlms(posts).map((p) => ({ label: p.title, href: `/blog/${p.slug}` })) }],
    extraSections: [
      { heading: 'Referral disclosure', body: SITE_DISCLOSURE },
      { heading: 'How I pick platforms', body: VETTING_RULES.map((r) => `- ${r}`).join('\n') },
    ],
  }
}

export const rcgLlmsTxt = (posts: readonly PostRef[] = []) => buildLlmsTxt(rcgLlmsInput(posts))
export const rcgLlmsFullTxt = (posts: readonly PostRef[] = []) => buildLlmsFullTxt(rcgLlmsInput(posts))

/** Person: Rob, with only the facts the site states (layout description and /about). */
export function personJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_ORIGIN}/#person`,
    name: 'Rob Gregory',
    url: absoluteUrl('/'),
    image: `${SITE_ORIGIN}/mark-512.png`,
    jobTitle: 'Founder',
    description: 'Founder of HSKRG and Business Rocket. Previously VP of Customer Support at GoDaddy and Media Temple.',
    worksFor: [
      { '@type': 'Organization', name: 'HSKRG', url: 'https://hskrg.com' },
      { '@type': 'Organization', name: 'Business Rocket', url: 'https://businessrocket.ai' },
    ],
    alumniOf: [
      { '@type': 'Organization', name: 'GoDaddy' },
      { '@type': 'Organization', name: 'Media Temple' },
    ],
    mainEntityOfPage: absoluteUrl('/about'),
  }
}

export function websiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    name: 'Rob Gregory',
    url: absoluteUrl('/'),
    inLanguage: 'en',
    publisher: { '@id': `${SITE_ORIGIN}/#person` },
    author: { '@id': `${SITE_ORIGIN}/#person` },
  }
}

/** Safe inline <script type="application/ld+json"> body. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
