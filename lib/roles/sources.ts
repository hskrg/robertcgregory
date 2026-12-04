/**
 * PLAT-576: the only places the roles sync may read, and how it reads them.
 *
 * Allowed (card): the public sitemaps of Mercor (work.mercor.com/sitemap.xml) and micro1
 * (jobs.micro1.ai/sitemap.xml), each host's /robots.txt, and the public job pages those sitemaps
 * list, for their public JobPosting metadata only. Nothing else. Every fetch goes through
 * `allowedSource` first, and the sync sends every request through the polite fetcher in
 * ./crawl.ts (robots.txt, 1 request per second per host or the Crawl-delay, a page cap, backoff).
 *
 * Never: refer.micro1.ai, any logged-in app, any login page, hidden or undocumented JSON
 * endpoints, Scale AI's job board, cookies or tokens, headless browsers. Alignerr, Turing, Outlier
 * and the UGC platforms are added by hand in RCG Staff, so the sync never reads them.
 */
import type { RolePlatform } from './catalog'

export type SyncPlatform = 'mercor' | 'micro1'

export type SourceSpec = {
  sitemap: string
  host: string
  /** A job page path on `host`. Group 1 is the platform's job id. */
  jobPath: RegExp
}

export const SYNC_SOURCES: Record<SyncPlatform, SourceSpec> = {
  mercor: { sitemap: 'https://work.mercor.com/sitemap.xml', host: 'work.mercor.com', jobPath: /^\/jobs\/([A-Za-z0-9_-]{3,120})\/?$/ },
  micro1: { sitemap: 'https://jobs.micro1.ai/sitemap.xml', host: 'jobs.micro1.ai', jobPath: /^\/post\/([A-Za-z0-9_-]{1,80})\/?$/ },
}

export const SYNC_PLATFORMS = Object.keys(SYNC_SOURCES) as SyncPlatform[]

/** Named so a refusal says why. The allowlist above refuses these anyway. */
export const FORBIDDEN_HOSTS = [
  'refer.micro1.ai',
  'app.micro1.ai',
  'app.alignerr.com',
  'app.outlier.ai',
  'app.dataannotation.tech',
  'scale.com',
  'www.scale.com',
  'app.sideshift.app',
  'launchpoint.sh',
] as const

/** The robots.txt product token the sync answers to (plus `*`). */
export const SYNC_UA_TOKEN = 'RobGregoryRoles'
/** Honest, names the site, no personal email. */
export const SYNC_USER_AGENT = `${SYNC_UA_TOKEN}/1.1 (+https://robertcgregory.com/find-projects; public sitemap and JobPosting only; honors robots.txt)`

export type SourceCheck =
  | { ok: true; platform: SyncPlatform; kind: 'sitemap' | 'job_page' | 'robots'; externalId: string | null }
  | { ok: false; reason: string }

export function isSyncPlatform(p: RolePlatform | string): p is SyncPlatform {
  return Object.prototype.hasOwnProperty.call(SYNC_SOURCES, p)
}

/** Is this URL one the sync may read? Exact sitemaps, same-host child sitemaps, and job pages. */
export function allowedSource(raw: string): SourceCheck {
  let u: URL
  try {
    u = new URL(raw)
  } catch {
    return { ok: false, reason: 'Not a URL.' }
  }
  if (u.protocol !== 'https:') return { ok: false, reason: 'Only https sources.' }
  if (u.username || u.password) return { ok: false, reason: 'No credentials in source URLs.' }
  const host = u.hostname.toLowerCase()
  if ((FORBIDDEN_HOSTS as readonly string[]).includes(host)) return { ok: false, reason: `${host} is never read (card rule).` }
  const entry = (Object.entries(SYNC_SOURCES) as [SyncPlatform, SourceSpec][]).find(([, s]) => s.host === host)
  if (!entry) return { ok: false, reason: `${host} is not an allowed roles source.` }
  const [platform, spec] = entry
  if (u.search || u.hash) return { ok: false, reason: 'Source URLs take no query or fragment.' }
  if (u.pathname === '/robots.txt') return { ok: true, platform, kind: 'robots', externalId: null }
  if (u.href === spec.sitemap) return { ok: true, platform, kind: 'sitemap', externalId: null }
  if (/^\/[A-Za-z0-9/_-]*sitemap[A-Za-z0-9_-]*\.xml$/.test(u.pathname)) return { ok: true, platform, kind: 'sitemap', externalId: null }
  if (/(^|\/)(api|_next|graphql|login|signin|sign-in|auth|account|dashboard|refer|referral)(\/|$)/i.test(u.pathname)) {
    return { ok: false, reason: 'Hidden endpoints, login and referral pages are never read.' }
  }
  const m = u.pathname.match(spec.jobPath)
  if (m) return { ok: true, platform, kind: 'job_page', externalId: m[1] }
  return { ok: false, reason: `${u.pathname} is not a public job page on ${host}.` }
}

/** The job id for a sitemap entry, or null when the URL is not a job page of that platform. */
export function jobIdFromUrl(platform: SyncPlatform, raw: string): string | null {
  const c = allowedSource(raw)
  return c.ok && c.kind === 'job_page' && c.platform === platform ? c.externalId : null
}

const unxml = (v: string) => v.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")

export type SitemapEntry = { loc: string; lastmod: string }

/** <loc> values (and each entry's <lastmod>, '' when absent) from a sitemap or sitemap index. */
export function parseSitemap(xml: string): { kind: 'urlset' | 'index'; locs: string[]; entries: SitemapEntry[] } {
  const kind = /<sitemapindex[\s>]/i.test(xml) ? 'index' : 'urlset'
  const entries: SitemapEntry[] = []
  const blocks = [...xml.matchAll(/<(url|sitemap)>([\s\S]*?)<\/\1>/gi)].map((m) => m[2])
  for (const b of blocks.length ? blocks : [xml]) {
    const lastmod = (b.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/i)?.[1] || '').slice(0, 64)
    for (const m of b.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)) entries.push({ loc: unxml(m[1]), lastmod: blocks.length ? lastmod : '' })
  }
  return { kind, locs: entries.map((e) => e.loc), entries }
}

export type JobPostingFacts = {
  title: string
  description: string
  /** Official pay as listed, e.g. "USD 40 to 60 per hour". Empty when the listing has none. */
  pay: string
  oneTimePayment: boolean
}

function plain(html: string): string {
  return String(html || '')
    .replace(/<\s*(br|\/p|\/li|\/h\d)\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>/gi, '- ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim()
}

function findJobPosting(node: unknown): Record<string, unknown> | null {
  if (!node || typeof node !== 'object') return null
  if (Array.isArray(node)) {
    for (const n of node) {
      const hit = findJobPosting(n)
      if (hit) return hit
    }
    return null
  }
  const o = node as Record<string, unknown>
  const t = o['@type']
  if (t === 'JobPosting' || (Array.isArray(t) && t.includes('JobPosting'))) return o
  return findJobPosting(o['@graph'])
}

function payText(base: unknown): string {
  if (!base || typeof base !== 'object') return ''
  const b = base as Record<string, unknown>
  const cur = typeof b.currency === 'string' ? b.currency : ''
  const v = (b.value && typeof b.value === 'object' ? b.value : b) as Record<string, unknown>
  const num = (x: unknown) => (typeof x === 'number' || (typeof x === 'string' && /^\d+(\.\d+)?$/.test(x)) ? String(x) : '')
  const min = num(v.minValue)
  const max = num(v.maxValue)
  const one = num(v.value)
  const unit = typeof v.unitText === 'string' ? v.unitText.toLowerCase().replace(/_/g, ' ') : ''
  const amount = min && max && min !== max ? `${min} to ${max}` : min || max || one
  if (!amount) return ''
  return [cur, amount, unit ? `per ${unit}` : ''].filter(Boolean).join(' ')
}

/**
 * The text a Next.js page streams to the browser (self.__next_f.push chunks), decoded. micro1's job
 * pages no longer print the JobPosting ld+json as a <script> tag in the HTML: the tag is created in
 * the browser from this payload, so the same public JobPosting object sits here (PLAT-875).
 */
function flightText(html: string): string {
  let out = ''
  for (const m of String(html || '').matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)) {
    try {
      out += JSON.parse(m[1])
    } catch {
      // A chunk that is not a JSON string is skipped.
    }
  }
  return out
}

/** The JSON object that starts at `start` (a "{"), by brace matching outside strings. '' when it never closes. */
function jsonObjectAt(text: string, start: number): string {
  let depth = 0
  let inString = false
  for (let i = start; i < text.length && i < start + 200_000; i++) {
    const ch = text[i]
    if (inString) {
      if (ch === '\\') i++
      else if (ch === '"') inString = false
    } else if (ch === '"') inString = true
    else if (ch === '{') depth++
    else if (ch === '}' && --depth === 0) return text.slice(start, i + 1)
  }
  return ''
}

/** Candidate ld+json documents on a page: real <script> tags first, then schema.org objects in the streamed payload. */
function ldJsonDocuments(html: string): unknown[] {
  const docs: unknown[] = []
  const add = (raw: string) => {
    try {
      docs.push(JSON.parse(raw))
    } catch {
      // Not JSON: skipped.
    }
  }
  for (const m of String(html || '').matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) add(m[1])
  const flight = flightText(html)
  for (const m of flight.matchAll(/\{"@context":"https?:\/\/schema\.org\/?"/g)) {
    const raw = jsonObjectAt(flight, m.index)
    if (raw) add(raw)
  }
  return docs
}

/**
 * The public JobPosting metadata on a job page: the schema.org JobPosting object only (as a
 * ld+json <script> tag, or the same object in the page's streamed payload). No other page text is read.
 */
export function parseJobPosting(html: string): JobPostingFacts | null {
  for (const data of ldJsonDocuments(html)) {
    const jp = findJobPosting(data)
    if (!jp) continue
    const title = plain(String(jp.title || jp.name || '')).replace(/[–—]/g, '-').slice(0, 200)
    const description = plain(String(jp.description || '')).slice(0, 20_000)
    const pay = payText(jp.baseSalary)
    const unit = JSON.stringify([jp.employmentType, (jp.baseSalary as { value?: { unitText?: unknown } })?.value?.unitText])
    const oneTimePayment = /one[\s_-]?time/i.test(unit) || /\bone[\s-]?time (payment|fee|project payment)\b/i.test(description)
    if (!title) continue
    return { title, description, pay, oneTimePayment }
  }
  return null
}

export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>

export class SourceRefused extends Error {
  constructor(url: string, reason: string) {
    super(`Refused ${url}: ${reason}`)
    this.name = 'SourceRefused'
  }
}

const MAX_BYTES = 5_000_000

const ACCEPT = { sitemap: 'application/xml,text/xml', job_page: 'text/html', robots: 'text/plain' } as const

/** Validators from an earlier fetch. Sent as If-None-Match / If-Modified-Since; a 304 means unchanged. */
export type Validators = { etag?: string; lastModified?: string }

export type FetchedSource = { status: number; text: string; etag: string; lastModified: string; retryAfter: string }

const headerValue = (v: string | undefined) => String(v || '').replace(/[\r\n]/g, '').slice(0, 512)

/**
 * Fetch an allowed source: GET only, no cookies (none sent, credentials omitted, nothing kept),
 * no redirects followed (a redirect off the allowlist would be a way around it), a short timeout
 * and a size cap. The only extra headers are the conditional ones from `validators`.
 */
export async function fetchAllowed(fetchImpl: FetchLike, url: string, validators: Validators = {}): Promise<FetchedSource> {
  const check = allowedSource(url)
  if (!check.ok) throw new SourceRefused(url, check.reason)
  const headers: Record<string, string> = { 'user-agent': SYNC_USER_AGENT, accept: ACCEPT[check.kind] }
  if (headerValue(validators.etag)) headers['if-none-match'] = headerValue(validators.etag)
  if (headerValue(validators.lastModified)) headers['if-modified-since'] = headerValue(validators.lastModified)
  const res = await fetchImpl(url, {
    method: 'GET',
    redirect: 'manual',
    credentials: 'omit',
    headers,
    signal: AbortSignal.timeout(15_000),
  })
  const meta = {
    etag: headerValue(res.headers.get('etag') || ''),
    lastModified: headerValue(res.headers.get('last-modified') || ''),
    retryAfter: headerValue(res.headers.get('retry-after') || ''),
  }
  if (res.status < 200 || res.status >= 300) return { status: res.status, text: '', ...meta }
  const text = await res.text()
  if (text.length > MAX_BYTES) throw new SourceRefused(url, 'Response is too large.')
  return { status: res.status, text, ...meta }
}
