/**
 * The free crawl for the RCG SEO desk (PLAT-862): read-only GETs of robertcgregory.com, starting
 * from the sitemap and the key pages, then following links on the site. Nothing is ever written to
 * the site, and no other host is fetched. Each page's on-page signals feed the visible checklist;
 * word and media counts feed the Google AI search (PLAT-802) page checks.
 */
import { buildSiteAuditOverview, type SiteAuditOverview, type SiteAuditPage } from '@hskrg/contracts'
import { SEO_DOMAIN, SEO_KEY_PATHS, SEO_ORIGIN, SEO_SKIP_PREFIXES, isSeoSiteUrl } from './site'

export const SEO_CRAWL_UA = 'RCG-SEO-desk/1 (read-only; +https://robertcgregory.com)'

export type OnPage = {
  title: string | null
  titleLength: number
  metaDescription: string | null
  metaDescriptionLength: number
  canonical: string | null
  h1Count: number
  ogTitle: string | null
  twitterCard: string | null
}

export type CrawledPage = {
  url: string
  status: number
  redirects: number
  title: string | null
  h1: string | null
  onPage?: OnPage
  wordCount: number | null
  mediaCount: number | null
  sourceLinks: number | null
  noindex: boolean
}

export type SeoCrawlReport = {
  generatedAt: string
  origin: string
  counts: { pagesCrawled: number; onPageIssues: number; internal3xx: number }
  sitemapOrCrawled: CrawledPage[]
  onPageIssues: { url: string; onPage: OnPage; issues: string[] }[]
  internal3xx: { url: string; to: string }[]
}

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
const text = (s: string) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

function attrs(tag: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const m of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '')
  return out
}

const tags = (html: string, name: string) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => ({ raw: m[0], a: attrs(m[0]) }))

/** What one HTML page says about itself. Pure: no requests. */
export function pageSignals(html: string, pageUrl: string) {
  const head = html.replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
  const titles = [...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map((m) => text(m[1])).filter(Boolean)
  const metas = tags(head, 'meta')
  const meta = (key: 'name' | 'property', value: string) => metas.find((m) => (m.a[key] || '').toLowerCase() === value)?.a.content?.trim() || null
  const canonical = tags(head, 'link').find((l) => (l.a.rel || '').toLowerCase().split(/\s+/).includes('canonical'))?.a.href || null
  const robots = (meta('name', 'robots') || '').toLowerCase()
  const h1s = [...head.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => text(m[1])).filter(Boolean)
  const body = head.replace(/<(noscript|svg|template|head)\b[\s\S]*?<\/\1>/gi, ' ')
  const words = text(body).split(' ').filter((w) => /[A-Za-z0-9]/.test(w)).length
  const imgs = tags(body, 'img')
  const isIcon = (a: Record<string, string>) => /\.svg(\?|$)|favicon|icon|logo|mark-\d+/i.test(a.src || '') || (Number(a.width) > 0 && Number(a.width) < 64)
  const embeds = tags(body, 'iframe').filter((f) => /youtube|youtu\.be|vimeo|loom/i.test(f.a.src || '')).length
  let sourceLinks = 0
  const links: string[] = []
  for (const a of tags(body, 'a')) {
    const href = a.a.href
    if (!href || /^(mailto:|tel:|javascript:|#)/i.test(href)) continue
    try {
      const u = new URL(href, pageUrl)
      if (u.protocol !== 'https:' && u.protocol !== 'http:') continue
      u.hash = ''
      if (isSeoSiteUrl(u.toString())) links.push(u.toString())
      else sourceLinks++
    } catch {
      // not a link
    }
  }
  const title = titles[0] || null
  const description = meta('name', 'description')
  const onPage: OnPage = {
    title,
    titleLength: title?.length || 0,
    metaDescription: description,
    metaDescriptionLength: description?.length || 0,
    canonical,
    h1Count: h1s.length,
    ogTitle: meta('property', 'og:title'),
    twitterCard: meta('name', 'twitter:card'),
  }
  return {
    onPage,
    titleCount: titles.length,
    h1: h1s[0] || null,
    noindex: /noindex/.test(robots),
    nofollow: /nofollow/.test(robots),
    wordCount: words,
    mediaCount: imgs.filter((i) => !isIcon(i.a)).length + tags(body, 'video').length + embeds,
    missingAlt: imgs.some((i) => !isIcon(i.a) && !('alt' in i.a)),
    sourceLinks,
    og: { title: Boolean(meta('property', 'og:title')), description: Boolean(meta('property', 'og:description')), image: Boolean(meta('property', 'og:image')), url: Boolean(meta('property', 'og:url')) },
    links,
  }
}

function onPageIssues(s: ReturnType<typeof pageSignals>): string[] {
  const out: string[] = []
  if (!s.onPage.title) out.push('title missing')
  if (!s.onPage.metaDescription) out.push('meta description missing')
  if (s.onPage.h1Count === 0) out.push('h1 missing')
  if (s.onPage.h1Count > 1) out.push('multiple h1')
  if (!s.onPage.canonical && !s.noindex) out.push('canonical missing')
  if (s.noindex) out.push('noindex')
  if (!s.onPage.ogTitle) out.push('og:title missing')
  if (!s.onPage.twitterCard) out.push('twitter card missing')
  return out
}

const skip = (path: string) => SEO_SKIP_PREFIXES.some((p) => path.startsWith(p)) || /\.(png|jpe?g|gif|webp|svg|ico|pdf|xml|txt|md|json|css|js|mp4|webm)$/i.test(path)
const norm = (url: string) => {
  const u = new URL(url)
  u.hash = ''
  u.search = ''
  u.hostname = SEO_DOMAIN
  if (u.pathname.length > 1) u.pathname = u.pathname.replace(/\/+$/, '')
  return u.toString()
}

export async function runSeoCrawl(opts: { maxPages?: number; fetchImpl?: typeof fetch; previous?: SiteAuditOverview | null; now?: Date } = {}): Promise<{ report: SeoCrawlReport; overview: SiteAuditOverview }> {
  const f = opts.fetchImpl || fetch
  const maxPages = Math.min(80, Math.max(5, Number(opts.maxPages) || 40))
  const get = (url: string) => f(url, { redirect: 'manual', headers: { 'user-agent': SEO_CRAWL_UA, accept: 'text/html,*/*' }, signal: AbortSignal.timeout(15_000) })

  // Site files first: the sitemap seeds the queue, and both feed the "not found" site issues.
  let robotsTxt: boolean | null = null
  let sitemapFound: boolean | null = null
  const inSitemap = new Set<string>()
  try {
    robotsTxt = (await get(`${SEO_ORIGIN}/robots.txt`)).status === 200
  } catch {
    robotsTxt = null
  }
  try {
    const r = await get(`${SEO_ORIGIN}/sitemap.xml`)
    sitemapFound = r.status === 200
    if (sitemapFound) for (const m of (await r.text()).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) if (isSeoSiteUrl(decode(m[1]))) inSitemap.add(norm(decode(m[1])))
  } catch {
    sitemapFound = null
  }

  const queue = [...new Set([...SEO_KEY_PATHS.map((p) => norm(`${SEO_ORIGIN}${p}`)), ...inSitemap])]
  const seen = new Set<string>()
  const pages: CrawledPage[] = []
  const audit: SiteAuditPage[] = []
  const issues: SeoCrawlReport['onPageIssues'] = []
  const internal3xx: SeoCrawlReport['internal3xx'] = []

  while (queue.length && pages.length < maxPages) {
    const url = queue.shift()!
    if (seen.has(url) || !isSeoSiteUrl(url) || skip(new URL(url).pathname)) continue
    seen.add(url)
    const started = Date.now()
    let status = 0
    let html = ''
    let location = ''
    try {
      const res = await get(url)
      status = res.status
      location = res.headers.get('location') || ''
      if (status >= 200 && status < 300 && /html/i.test(res.headers.get('content-type') || '')) html = await res.text()
      else await res.body?.cancel().catch(() => {})
    } catch {
      status = 0
    }
    const base = { url, status, redirects: status >= 300 && status < 400 ? 1 : 0, title: null, h1: null, wordCount: null, mediaCount: null, sourceLinks: null, noindex: false }
    if (status >= 300 && status < 400) {
      let to = ''
      try {
        to = new URL(location, url).toString()
      } catch {
        to = ''
      }
      internal3xx.push({ url, to })
      if (to && isSeoSiteUrl(to) && !seen.has(norm(to))) queue.push(norm(to))
      pages.push(base)
      audit.push({ url, statusCode: status, isHtml: false })
      continue
    }
    if (!html) {
      pages.push(base)
      // A request that never answered is not a page error on the site; leave it out of the audit.
      if (status) audit.push({ url, statusCode: status, isHtml: false })
      continue
    }
    const s = pageSignals(html, url)
    const found = onPageIssues(s)
    if (found.length) issues.push({ url, onPage: s.onPage, issues: found })
    pages.push({ ...base, title: s.onPage.title, h1: s.h1, onPage: s.onPage, wordCount: s.wordCount, mediaCount: s.mediaCount, sourceLinks: s.sourceLinks, noindex: s.noindex })
    audit.push({
      url, statusCode: status, isHtml: true, title: s.onPage.title, titleCount: s.titleCount, description: s.onPage.metaDescription, h1Count: s.onPage.h1Count,
      wordCount: s.wordCount, canonical: s.onPage.canonical, noindex: s.noindex, nofollow: s.nofollow, inSitemap: sitemapFound ? inSitemap.has(url) : null,
      loadMs: Date.now() - started, missingAlt: s.missingAlt, og: s.og,
    })
    for (const link of s.links) {
      const n = norm(link)
      if (!seen.has(n) && !skip(new URL(n).pathname)) queue.push(n)
    }
  }

  const dupes = (pick: (p: SiteAuditPage) => string) => {
    const count = new Map<string, number>()
    for (const p of audit) if (p.isHtml && pick(p)) count.set(pick(p), (count.get(pick(p)) || 0) + 1)
    return (p: SiteAuditPage) => p.isHtml && (count.get(pick(p)) || 0) > 1
  }
  const dupTitle = dupes((p) => (p.title || '').trim().toLowerCase())
  const dupDesc = dupes((p) => (p.description || '').trim().toLowerCase())
  for (const p of audit) {
    if (dupTitle(p)) p.duplicateTitle = true
    if (dupDesc(p)) p.duplicateDescription = true
  }

  const generatedAt = (opts.now || new Date()).toISOString()
  const overview = buildSiteAuditOverview(
    { domain: SEO_DOMAIN, crawledAt: generatedAt, provider: 'first-party', pages: audit, resources: [], links: [], site: { robotsTxt, sitemap: sitemapFound } },
    { previous: opts.previous || undefined },
  )
  return {
    report: { generatedAt, origin: SEO_ORIGIN, counts: { pagesCrawled: pages.length, onPageIssues: issues.length, internal3xx: internal3xx.length }, sitemapOrCrawled: pages, onPageIssues: issues, internal3xx },
    overview,
  }
}
