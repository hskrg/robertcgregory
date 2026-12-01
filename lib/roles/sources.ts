/**
 * PLAT-576: the only places the roles sync may read, and how it reads them.
 *
 * Allowed (card): the public sitemaps of Mercor (work.mercor.com/sitemap.xml) and micro1
 * (jobs.micro1.ai/sitemap.xml), and the public job pages those sitemaps list, for their public
 * JobPosting metadata only. Nothing else. Every fetch goes through `allowedSource` first.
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

export const SYNC_USER_AGENT = 'RobGregoryRoles/1.0 (+https://robertcgregory.com/roles; public sitemap and JobPosting only)'

export type SourceCheck =
  | { ok: true; platform: SyncPlatform; kind: 'sitemap' | 'job_page'; externalId: string | null }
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

/** <loc> values from a sitemap or sitemap index. */
export function parseSitemap(xml: string): { kind: 'urlset' | 'index'; locs: string[] } {
  const kind = /<sitemapindex[\s>]/i.test(xml) ? 'index' : 'urlset'
  const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) =>
    m[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'"),
  )
  return { kind, locs }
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

/** The public JobPosting metadata on a job page (ld+json only; no other page text is read). */
export function parseJobPosting(html: string): JobPostingFacts | null {
  for (const m of String(html || '').matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let data: unknown
    try {
      data = JSON.parse(m[1])
    } catch {
      continue
    }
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

/**
 * Fetch an allowed source: GET only, no cookies, no redirects followed (a redirect off the
 * allowlist would be a way around it), a short timeout and a size cap.
 */
export async function fetchAllowed(fetchImpl: FetchLike, url: string): Promise<{ status: number; text: string }> {
  const check = allowedSource(url)
  if (!check.ok) throw new SourceRefused(url, check.reason)
  const res = await fetchImpl(url, {
    method: 'GET',
    redirect: 'manual',
    credentials: 'omit',
    headers: { 'user-agent': SYNC_USER_AGENT, accept: check.kind === 'sitemap' ? 'application/xml,text/xml' : 'text/html' },
    signal: AbortSignal.timeout(15_000),
  })
  if (res.status < 200 || res.status >= 300) return { status: res.status, text: '' }
  const text = await res.text()
  if (text.length > MAX_BYTES) throw new SourceRefused(url, 'Response is too large.')
  return { status: res.status, text }
}
