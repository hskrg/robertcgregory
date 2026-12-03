/**
 * RCG Staff SEO desk (PLAT-862): the one site this desk works on. robertcgregory.com is Rob
 * personally, so every line of desk copy is first person singular.
 */
import { RCG_WORKSPACE } from '../data/query'

export const SEO_WORKSPACE = RCG_WORKSPACE
export const SEO_DOMAIN = 'robertcgregory.com'
export const SEO_ORIGIN = 'https://robertcgregory.com'
export const SEO_BRAND_LABEL = 'Rob Gregory'
export const SEO_TABLE = 'rcg.seo_workspace'
export const SEO_MIGRATION_FILE = 'db/plat-862-rcg-seo.sql'

/** Key pages: the home page and the nav pages in the sitemap (PLAT-676), then the blog. */
export const SEO_KEY_PATHS: readonly string[] = ['/', '/ai-training', '/ugc-work', '/find-projects', '/platforms', '/about', '/blog']

/** Paths the crawl never fetches: Staff, APIs, build files and the tracked /go redirects. */
export const SEO_SKIP_PREFIXES: readonly string[] = ['/api/', '/staff', '/_next/', '/go/']

/** Only this site. Anything else is refused before a request is made. */
export function isSeoSiteUrl(url: string): boolean {
  try {
    const u = new URL(url)
    return u.protocol === 'https:' && (u.hostname === SEO_DOMAIN || u.hostname === `www.${SEO_DOMAIN}`)
  } catch {
    return false
  }
}
