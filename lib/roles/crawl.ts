/**
 * PLAT-576 (Rob's decision 12/1): the polite fetcher every roles-sync request goes through.
 *
 * - robots.txt: fetched once per host and cached about 24 hours (in memory, per server instance).
 *   Disallow rules for our product token (SYNC_UA_TOKEN) AND for `*` are both honored, with the
 *   usual longest-match and `*` / `$` patterns. A disallowed URL is never requested; it is skipped
 *   and recorded. A robots.txt that answers 4xx means no rules (RFC 9309); one that answers 5xx,
 *   redirects or fails means the host is treated as fully disallowed for this run (not cached).
 * - Rate: at most 1 request per second per host, or the Crawl-delay when that is larger.
 * - Cap: at most `maxPages` job pages per run (default ROLE_SYNC_MAX_PAGES). Sitemaps and
 *   robots.txt do not count; every job page request, conditional or not, does.
 * - Backoff: 429 and 5xx wait (Retry-After when given, else 2s then 4s) and retry twice; after
 *   that the host is left alone for the rest of the run.
 * - Waiting is bounded by `maxWaitMs` per run, so a huge Crawl-delay defers pages to the next run
 *   instead of being ignored.
 * - No cookies, no redirects followed, allowlisted URLs only (fetchAllowed in ./sources).
 */
import { allowedSource, fetchAllowed, SourceRefused, SYNC_UA_TOKEN, type FetchLike, type Validators } from './sources'

/** Job pages read per run, across all platforms. Change here (or pass maxPages) to tune. */
export const ROLE_SYNC_MAX_PAGES = 25
export const MIN_HOST_INTERVAL_MS = 1000
export const ROBOTS_TTL_MS = 24 * 60 * 60 * 1000
/** Total time a run may spend waiting on rate limits and backoff before it defers the rest. */
export const ROLE_SYNC_MAX_WAIT_MS = 200_000
const MAX_RETRIES = 2
const MAX_RETRY_AFTER_MS = 60_000

export type Clock = { now: () => number; sleep: (ms: number) => Promise<void> }
export const realClock: Clock = { now: () => Date.now(), sleep: (ms) => new Promise<void>((r) => setTimeout(r, ms)) }

// robots.txt

export type RobotsRule = { allow: boolean; pattern: string }
export type RobotsGroup = { agents: string[]; rules: RobotsRule[]; crawlDelaySec: number | null }

export function parseRobotsGroups(text: string): RobotsGroup[] {
  const groups: RobotsGroup[] = []
  let cur: RobotsGroup | null = null
  let lastWasAgent = false
  for (const raw of String(text || '').split(/\r?\n|\r/)) {
    const line = raw.replace(/#.*$/, '').trim()
    const i = line.indexOf(':')
    if (i < 1) continue
    const key = line.slice(0, i).trim().toLowerCase()
    const val = line.slice(i + 1).trim()
    if (key === 'user-agent') {
      if (!cur || !lastWasAgent) {
        cur = { agents: [], rules: [], crawlDelaySec: null }
        groups.push(cur)
      }
      cur.agents.push(val.toLowerCase())
      lastWasAgent = true
      continue
    }
    lastWasAgent = false
    if (!cur) continue
    if (key === 'disallow' || key === 'allow') {
      if (val) cur.rules.push({ allow: key === 'allow', pattern: val })
    } else if (key === 'crawl-delay') {
      const n = Number(val)
      if (Number.isFinite(n) && n >= 0) cur.crawlDelaySec = Math.max(cur.crawlDelaySec ?? 0, n)
    }
  }
  return groups
}

export type RobotsPolicy =
  | { kind: 'rules'; groups: RobotsGroup[] }
  | { kind: 'allow_all'; note: string }
  | { kind: 'disallow_all'; note: string }

/** The groups that apply to us: ours (by product token) and `*`. Both are honored. */
function applicable(groups: RobotsGroup[], token: string): RobotsGroup[] {
  const t = token.toLowerCase()
  const ours = groups.filter((g) => g.agents.some((a) => a !== '*' && (a === t || a.split('/')[0] === t)))
  const star = groups.filter((g) => g.agents.includes('*'))
  return [...ours, ...star]
}

function patternMatches(pattern: string, path: string): boolean {
  const anchored = pattern.endsWith('$')
  const body = anchored ? pattern.slice(0, -1) : pattern
  const re = body
    .split('*')
    .map((p) => p.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*')
  return new RegExp(`^${re}${anchored ? '$' : ''}`).test(path)
}

/** One group's verdict: the longest matching rule wins; on a tie Allow wins; no match allows. */
function groupAllows(g: RobotsGroup, path: string): boolean {
  let best: RobotsRule | null = null
  for (const r of g.rules) {
    if (!patternMatches(r.pattern, path)) continue
    if (!best || r.pattern.length > best.pattern.length || (r.pattern.length === best.pattern.length && r.allow)) best = r
  }
  return best ? best.allow : true
}

export function robotsAllows(policy: RobotsPolicy, pathAndQuery: string, token = SYNC_UA_TOKEN): boolean {
  if (policy.kind === 'allow_all') return true
  if (policy.kind === 'disallow_all') return false
  if (pathAndQuery === '/robots.txt') return true
  return applicable(policy.groups, token).every((g) => groupAllows(g, pathAndQuery))
}

export function robotsCrawlDelayMs(policy: RobotsPolicy, token = SYNC_UA_TOKEN): number {
  if (policy.kind !== 'rules') return 0
  const secs = applicable(policy.groups, token).map((g) => g.crawlDelaySec ?? 0)
  return Math.max(0, ...secs) * 1000
}

export type RobotsCache = Map<string, { at: number; policy: RobotsPolicy }>
/** Shared by runs on the same server instance. */
export const sharedRobotsCache: RobotsCache = new Map()

// The fetcher.

export type PageResult =
  | { status: 'ok'; text: string; etag: string; lastModified: string }
  | { status: 'not_modified' }
  | { status: 'gone'; code: number }
  | { status: 'disallowed'; reason: string }
  | { status: 'deferred'; reason: string }
  | { status: 'error'; reason: string }

export type PoliteOptions = {
  fetch: FetchLike
  clock?: Clock
  maxPages?: number
  maxWaitMs?: number
  robotsCache?: RobotsCache
}

export class PoliteFetcher {
  readonly fetchImpl: FetchLike
  readonly clock: Clock
  readonly robotsCache: RobotsCache
  pagesLeft: number
  waitLeftMs: number
  /** Every URL robots.txt kept us from, with why. */
  readonly disallowed: { url: string; reason: string }[] = []
  private lastAt = new Map<string, number>()
  private cooled = new Set<string>()

  constructor(o: PoliteOptions) {
    this.fetchImpl = o.fetch
    this.clock = o.clock || realClock
    this.robotsCache = o.robotsCache || sharedRobotsCache
    this.pagesLeft = o.maxPages ?? ROLE_SYNC_MAX_PAGES
    this.waitLeftMs = o.maxWaitMs ?? ROLE_SYNC_MAX_WAIT_MS
  }

  /** Wait for this host's slot. False when the run's wait budget would be exceeded. */
  private async slot(host: string, intervalMs: number): Promise<boolean> {
    const last = this.lastAt.get(host)
    const wait = last === undefined ? 0 : last + intervalMs - this.clock.now()
    if (wait > 0) {
      if (wait > this.waitLeftMs) return false
      this.waitLeftMs -= wait
      await this.clock.sleep(wait)
    }
    this.lastAt.set(host, this.clock.now())
    return true
  }

  private async pause(ms: number): Promise<boolean> {
    if (ms > this.waitLeftMs) return false
    this.waitLeftMs -= ms
    await this.clock.sleep(ms)
    return true
  }

  async robots(host: string): Promise<RobotsPolicy> {
    const hit = this.robotsCache.get(host)
    if (hit && this.clock.now() - hit.at < ROBOTS_TTL_MS) return hit.policy
    const url = `https://${host}/robots.txt`
    let policy: RobotsPolicy
    if (!(await this.slot(host, MIN_HOST_INTERVAL_MS))) return { kind: 'disallow_all', note: 'robots.txt could not be read in this run.' }
    try {
      const r = await fetchAllowed(this.fetchImpl, url)
      if (r.status >= 200 && r.status < 300) policy = { kind: 'rules', groups: parseRobotsGroups(r.text) }
      else if (r.status >= 400 && r.status < 500 && r.status !== 429) policy = { kind: 'allow_all', note: `robots.txt answered ${r.status} (no rules).` }
      else return { kind: 'disallow_all', note: `robots.txt answered ${r.status}, so nothing on ${host} was read.` }
    } catch (err) {
      return { kind: 'disallow_all', note: `robots.txt could not be read (${(err as Error).name || 'error'}), so nothing on ${host} was read.` }
    }
    this.robotsCache.set(host, { at: this.clock.now(), policy })
    return policy
  }

  /**
   * GET one allowlisted URL politely. `jobPage` requests count against the run cap.
   * Throws SourceRefused only for URLs outside the allowlist (never requested).
   */
  async get(url: string, opts: { jobPage: boolean; validators?: Validators }): Promise<PageResult> {
    const check = allowedSource(url)
    if (!check.ok) throw new SourceRefused(url, check.reason)
    const u = new URL(url)
    const host = u.hostname.toLowerCase()
    if (this.cooled.has(host)) return { status: 'deferred', reason: `${host} asked us to slow down; waiting for the next run.` }
    if (opts.jobPage && this.pagesLeft <= 0) return { status: 'deferred', reason: 'Run cap reached.' }
    const policy = await this.robots(host)
    if (!robotsAllows(policy, u.pathname + u.search)) {
      const reason = policy.kind === 'disallow_all' ? policy.note : `robots.txt disallows ${u.pathname}.`
      this.disallowed.push({ url, reason })
      return { status: 'disallowed', reason }
    }
    const interval = Math.max(MIN_HOST_INTERVAL_MS, robotsCrawlDelayMs(policy))
    if (opts.jobPage) this.pagesLeft--
    for (let attempt = 0; ; attempt++) {
      if (!(await this.slot(host, interval))) return { status: 'deferred', reason: 'Crawl-delay leaves no time in this run.' }
      let r
      try {
        r = await fetchAllowed(this.fetchImpl, url, opts.validators)
      } catch (err) {
        if (err instanceof SourceRefused) throw err
        return { status: 'error', reason: `Read failed (${(err as Error).name || 'error'}).` }
      }
      if (r.status === 304) return { status: 'not_modified' }
      if (r.status >= 200 && r.status < 300) return { status: 'ok', text: r.text, etag: r.etag, lastModified: r.lastModified }
      if (r.status === 404 || r.status === 410) return { status: 'gone', code: r.status }
      if (r.status === 429 || r.status >= 500) {
        if (attempt >= MAX_RETRIES) {
          this.cooled.add(host)
          return { status: 'deferred', reason: `${host} answered ${r.status}; left alone for the rest of this run.` }
        }
        if (!(await this.pause(retryAfterMs(r.retryAfter, this.clock.now()) ?? 2000 * 2 ** attempt))) {
          this.cooled.add(host)
          return { status: 'deferred', reason: `${host} answered ${r.status}; backing off until the next run.` }
        }
        continue
      }
      return { status: 'error', reason: `Answered ${r.status}.` }
    }
  }
}

/** Retry-After as seconds or an HTTP date, capped. Null when absent or unreadable. */
export function retryAfterMs(v: string, now: number): number | null {
  if (!v) return null
  if (/^\d+$/.test(v)) return Math.min(Number(v) * 1000, MAX_RETRY_AFTER_MS)
  const t = Date.parse(v)
  return Number.isFinite(t) ? Math.min(Math.max(0, t - now), MAX_RETRY_AFTER_MS) : null
}
