/**
 * PLAT-658: read-only Reddit keyword alerts for the By hand desk.
 *
 * The only read path is Reddit's public search feed (https://www.reddit.com/r/<sub>/search.rss),
 * which answers Atom. No login, no OAuth, no cookies, no JSON endpoints. Every request:
 * - is a GET to https://www.reddit.com only (any other host, method or a redirect stops the run);
 * - sends only User-Agent and Accept headers, with credentials omitted;
 * - waits at least MIN_INTERVAL_MS after the one before (one shared queue per process);
 * - on 429 waits Retry-After (or an exponential backoff) and gives up after MAX_RETRIES.
 * robots.txt is read first (cached a day); if it does not allow the feed path, nothing else is fetched.
 * Items are cached by id, so a post seen in two feeds or two runs is one suggestion.
 *
 * Nothing here posts, replies, votes or signs in. A match is only a suggestion on the desk.
 */

export const REDDIT_ORIGIN = 'https://www.reddit.com'
export const ALERT_USER_AGENT = 'web:com.robertcgregory.staff.keyword-alerts:v1.0 (read-only; by hand replies only)'
/** Token matched against robots.txt user-agent groups. */
export const ALERT_UA_TOKEN = 'com.robertcgregory.staff.keyword-alerts'
export const MIN_INTERVAL_MS = 4000
export const MAX_RETRIES = 2
export const BASE_BACKOFF_MS = 15_000
export const MAX_BACKOFF_MS = 30_000
/** Stop starting new feeds after this long, so one Check now stays inside the route's time limit. */
export const RUN_BUDGET_MS = 75_000
export const ROBOTS_TTL_MS = 24 * 60 * 60 * 1000
export const SEEN_TTL_MS = 8 * 24 * 60 * 60 * 1000
export const FRESH_MS = 60 * 60 * 1000
export const MAX_KEYWORDS = 20
export const MAX_SUBREDDITS = 10
export const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

/** The watch list from PLAT-539 comment 2, item 5. Offered in the desk; saved only when Rob saves it. */
export const SUGGESTED_KEYWORDS = ['Mercor', 'micro1', 'AI training jobs', 'DataAnnotation', 'UGC platforms', 'UGC creator apps', 'side hustle']
export const SUGGESTED_SUBREDDITS = ['beermoney', 'WorkOnline', 'UGCcreators', 'sidehustle', 'remotework']

// ---------------------------------------------------------------------------------------------
// Keywords and subreddits
// ---------------------------------------------------------------------------------------------

const KEYWORD_RE = /^[A-Za-z0-9][A-Za-z0-9 .'&+-]{0,58}[A-Za-z0-9]$|^[A-Za-z0-9]$/
const SUBREDDIT_RE = /^[A-Za-z0-9_]{2,21}$/

export function cleanKeywords(raw: unknown): { ok: true; keywords: string[] } | { ok: false; error: string } {
  const list = (Array.isArray(raw) ? raw : String(raw ?? '').split(/[\n,]/)).map((k) => String(k).trim().replace(/\s+/g, ' ')).filter(Boolean)
  const out: string[] = []
  for (const k of list) {
    if (!KEYWORD_RE.test(k)) return { ok: false, error: `"${k.slice(0, 60)}" is not a keyword I can watch (letters, numbers and spaces, up to 60).` }
    if (!out.some((x) => x.toLowerCase() === k.toLowerCase())) out.push(k)
  }
  if (out.length > MAX_KEYWORDS) return { ok: false, error: `Up to ${MAX_KEYWORDS} keywords.` }
  return { ok: true, keywords: out }
}

export function cleanSubreddits(raw: unknown): { ok: true; subreddits: string[] } | { ok: false; error: string } {
  const list = (Array.isArray(raw) ? raw : String(raw ?? '').split(/[\n,\s]/))
    .map((s) => String(s).trim().replace(/^\/?r\//i, '').replace(/\/$/, ''))
    .filter(Boolean)
  const out: string[] = []
  for (const s of list) {
    if (!SUBREDDIT_RE.test(s)) return { ok: false, error: `"${s.slice(0, 40)}" is not a subreddit name.` }
    if (!out.some((x) => x.toLowerCase() === s.toLowerCase())) out.push(s)
  }
  if (out.length > MAX_SUBREDDITS) return { ok: false, error: `Up to ${MAX_SUBREDDITS} subreddits.` }
  return { ok: true, subreddits: out }
}

function keywordPattern(k: string): RegExp {
  const words = k.toLowerCase().split(/[\s-]+/).filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  return new RegExp(`(^|[^a-z0-9])${words.join('[\\s-]+')}($|[^a-z0-9])`, 'i')
}

/** The keywords that appear in the text as whole words (case does not matter; "side-hustle" matches "side hustle"). */
export function matchKeywords(text: string, keywords: readonly string[]): string[] {
  const t = text.toLowerCase()
  return keywords.filter((k) => keywordPattern(k).test(t))
}

/** One search for all keywords: quoted phrases joined with OR. */
export function searchQuery(keywords: readonly string[]): string {
  return keywords.map((k) => (/\s/.test(k) ? `"${k}"` : k)).join(' OR ')
}

export function feedUrl(subreddit: string, keywords: readonly string[]): string {
  if (!SUBREDDIT_RE.test(subreddit)) throw new Error('bad subreddit')
  const p = new URLSearchParams({ q: searchQuery(keywords), restrict_sr: 'on', sort: 'new', t: 'week' })
  return `${REDDIT_ORIGIN}/r/${subreddit}/search.rss?${p.toString()}`
}

// ---------------------------------------------------------------------------------------------
// Atom parsing (no dependency; only the fields the desk shows)
// ---------------------------------------------------------------------------------------------

export type FeedEntry = { id: string; title: string; url: string; subreddit: string; publishedAt: string; text: string }

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
export function decodeXml(s: string): string {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
      if (e[0] === '#') {
        const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
        return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : ''
      }
      return ENTITIES[e.toLowerCase()] ?? m
    })
}

const stripTags = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
const tag = (xml: string, name: string) => new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)</${name}>`, 'i').exec(xml)?.[1] ?? ''
const attr = (xml: string, name: string, a: string) => new RegExp(`<${name}\\b[^>]*\\b${a}="([^"]*)"`, 'i').exec(xml)?.[1] ?? ''

/** A Reddit post link on www.reddit.com in that subreddit, or null. */
export function cleanPostUrl(raw: string, subreddit: string): string | null {
  try {
    const u = new URL(raw)
    if (u.protocol !== 'https:') return null
    if (!/^(www\.|old\.|new\.)?reddit\.com$/i.test(u.hostname)) return null
    const m = /^\/r\/([A-Za-z0-9_]{2,21})\/comments\/[a-z0-9]+(\/|$)/i.exec(u.pathname)
    if (!m || m[1].toLowerCase() !== subreddit.toLowerCase()) return null
    return `${REDDIT_ORIGIN}${u.pathname}`
  } catch {
    return null
  }
}

export function parseAtom(xml: string): FeedEntry[] {
  const out: FeedEntry[] = []
  for (const m of xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi)) {
    const e = m[1]
    const id = decodeXml(tag(e, 'id')).trim()
    if (!/^t3_[a-z0-9]{1,16}$/i.test(id)) continue // posts only
    const subreddit = decodeXml(attr(e, 'category', 'term')).trim()
    if (!SUBREDDIT_RE.test(subreddit)) continue
    const url = cleanPostUrl(decodeXml(attr(e, 'link', 'href')), subreddit)
    if (!url) continue
    const published = decodeXml(tag(e, 'published') || tag(e, 'updated')).trim()
    const t = Date.parse(published)
    if (!Number.isFinite(t)) continue
    const title = stripTags(decodeXml(tag(e, 'title'))).slice(0, 400)
    const content = stripTags(decodeXml(decodeXml(tag(e, 'content'))))
    out.push({ id: id.toLowerCase(), title, url, subreddit, publishedAt: new Date(t).toISOString(), text: `${title} ${content}` })
  }
  return out
}

// ---------------------------------------------------------------------------------------------
// robots.txt
// ---------------------------------------------------------------------------------------------

type Rule = { allow: boolean; path: string }

function ruleRegex(path: string): RegExp {
  const end = path.endsWith('$')
  const body = (end ? path.slice(0, -1) : path).split('*').map((p) => p.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')
  return new RegExp(`^${body}${end ? '$' : ''}`)
}

/** Whether robots.txt lets this user agent fetch the path (longest match wins; Allow wins a tie). */
export function robotsAllows(robots: string, uaToken: string, path: string): boolean {
  const groups: { agents: string[]; rules: Rule[] }[] = []
  let cur: { agents: string[]; rules: Rule[] } | null = null
  for (const raw of robots.split(/\r?\n/)) {
    const line = raw.replace(/#.*$/, '').trim()
    const m = /^([a-z-]+)\s*:\s*(.*)$/i.exec(line)
    if (!m) continue
    const key = m[1].toLowerCase()
    const val = m[2].trim()
    if (key === 'user-agent') {
      if (!cur || cur.rules.length) {
        cur = { agents: [], rules: [] }
        groups.push(cur)
      }
      cur.agents.push(val.toLowerCase())
    } else if ((key === 'allow' || key === 'disallow') && cur) {
      if (val || key === 'allow') cur.rules.push({ allow: key === 'allow', path: val })
      else cur.rules.push({ allow: true, path: '' }) // "Disallow:" (empty) allows everything
    }
  }
  const token = uaToken.toLowerCase()
  const mine = groups.filter((g) => g.agents.some((a) => a !== '*' && token.includes(a)))
  const chosen = mine.length ? mine : groups.filter((g) => g.agents.includes('*'))
  let best: Rule | null = null
  for (const r of chosen.flatMap((g) => g.rules)) {
    if (r.path && !ruleRegex(r.path).test(path)) continue
    if (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow)) best = r
  }
  return best ? best.allow : true
}

// ---------------------------------------------------------------------------------------------
// The polite fetcher: one queue, a minimum gap, backoff on 429, no cookies
// ---------------------------------------------------------------------------------------------

export type Clock = { now(): number; sleep(ms: number): Promise<void> }
export const realClock: Clock = { now: () => Date.now(), sleep: (ms) => new Promise((r) => setTimeout(r, ms)) }

export type FetchInit = { method: 'GET'; headers: Record<string, string>; credentials: 'omit'; redirect: 'manual'; cache: 'no-store'; signal?: AbortSignal }
export type FetchLike = (url: string, init: FetchInit) => Promise<{ status: number; headers: { get(name: string): string | null }; text(): Promise<string> }>

export class RateLimitedError extends Error {}

export class PoliteFetcher {
  private last = -Infinity
  private chain: Promise<unknown> = Promise.resolve()
  readonly log: { url: string; at: number; init: FetchInit }[] = []

  constructor(
    private readonly fetchImpl: FetchLike,
    private readonly clock: Clock = realClock,
    private readonly opts = { minIntervalMs: MIN_INTERVAL_MS, maxRetries: MAX_RETRIES, baseBackoffMs: BASE_BACKOFF_MS, maxBackoffMs: MAX_BACKOFF_MS },
  ) {}

  /** One GET at a time, in order, across every caller of this fetcher. */
  get(url: string): Promise<{ status: number; text: string }> {
    const run = this.chain.then(() => this.getNow(url))
    this.chain = run.catch(() => {})
    return run
  }

  private async waitTurn() {
    const wait = this.last + this.opts.minIntervalMs - this.clock.now()
    if (wait > 0) await this.clock.sleep(wait)
    this.last = this.clock.now()
  }

  private async getNow(url: string): Promise<{ status: number; text: string }> {
    const u = new URL(url)
    if (u.origin !== REDDIT_ORIGIN) throw new Error('Only https://www.reddit.com is read.')
    const init: FetchInit = {
      method: 'GET',
      headers: { 'User-Agent': ALERT_USER_AGENT, Accept: 'application/atom+xml, text/plain;q=0.5' },
      credentials: 'omit',
      redirect: 'manual',
      cache: 'no-store',
    }
    for (let attempt = 0; ; attempt++) {
      await this.waitTurn()
      this.log.push({ url, at: this.clock.now(), init: { ...init, headers: { ...init.headers } } })
      const res = await this.fetchImpl(url, init)
      if (res.status !== 429) return { status: res.status, text: res.status === 200 ? await res.text() : '' }
      if (attempt >= this.opts.maxRetries) throw new RateLimitedError('Reddit asked me to slow down (429). I stopped and will not retry this run.')
      await this.clock.sleep(backoffMs(res.headers.get('retry-after'), attempt, this.opts))
    }
  }
}

/** Retry-After (seconds) when Reddit sends it, else base * 2^attempt; never more than the cap. */
export function backoffMs(retryAfter: string | null, attempt: number, opts = { baseBackoffMs: BASE_BACKOFF_MS, maxBackoffMs: MAX_BACKOFF_MS }): number {
  const s = Number(retryAfter)
  const ms = retryAfter && Number.isFinite(s) && s >= 0 ? s * 1000 : opts.baseBackoffMs * 2 ** attempt
  return Math.min(Math.max(ms, opts.baseBackoffMs), opts.maxBackoffMs)
}

// ---------------------------------------------------------------------------------------------
// Item cache (by id) and robots cache, per process
// ---------------------------------------------------------------------------------------------

export class SeenCache {
  private readonly seen = new Map<string, number>()
  constructor(private readonly ttlMs = SEEN_TTL_MS, private readonly max = 5000) {}
  /** True the first time an id is seen (within the TTL); false after. */
  add(id: string, now: number): boolean {
    const at = this.seen.get(id)
    if (at !== undefined && now - at < this.ttlMs) return false
    this.seen.set(id, now)
    if (this.seen.size > this.max) this.seen.delete(this.seen.keys().next().value as string)
    return true
  }
  has(id: string, now: number): boolean {
    const at = this.seen.get(id)
    return at !== undefined && now - at < this.ttlMs
  }
}

export type RobotsCache = { text: string | null; status: number; at: number } | null

// ---------------------------------------------------------------------------------------------
// One check
// ---------------------------------------------------------------------------------------------

export type AlertMatch = { id: string; subreddit: string; title: string; url: string; publishedAt: string; keywords: string[]; fresh: boolean }

export type CheckResult = {
  status: 'ok' | 'partial' | 'blocked' | 'rate_limited' | 'nothing_to_check'
  note: string
  matches: AlertMatch[]
  requests: number
  feeds: { subreddit: string; status: number | 'skipped'; entries: number }[]
}

export type CheckDeps = { fetcher: PoliteFetcher; clock: Clock; seen: SeenCache; robots: { get(): RobotsCache; set(r: RobotsCache): void } }

async function robotsFor(deps: CheckDeps): Promise<{ text: string | null; status: number }> {
  const c = deps.robots.get()
  if (c && deps.clock.now() - c.at < ROBOTS_TTL_MS) return c
  const r = await deps.fetcher.get(`${REDDIT_ORIGIN}/robots.txt`)
  const next = { text: r.status === 200 ? r.text : null, status: r.status, at: deps.clock.now() }
  deps.robots.set(next)
  return next
}

/** robots.txt: 200 is parsed, 404/410 means no rules, anything else is treated as "not allowed". */
export function robotsVerdict(r: { text: string | null; status: number }, path: string): boolean {
  if (r.status === 200 && r.text !== null) return robotsAllows(r.text, ALERT_UA_TOKEN, path)
  return r.status === 404 || r.status === 410
}

export async function checkRedditFeeds(input: { keywords: readonly string[]; subreddits: readonly string[] }, deps: CheckDeps): Promise<CheckResult> {
  const keywords = [...input.keywords]
  const subreddits = [...input.subreddits]
  const before = deps.fetcher.log.length
  const requests = () => deps.fetcher.log.length - before
  const result = (r: Omit<CheckResult, 'requests'>): CheckResult => ({ ...r, requests: requests() })
  if (!keywords.length || !subreddits.length) return result({ status: 'nothing_to_check', note: 'Pick at least one keyword and one subreddit first.', matches: [], feeds: [] })

  let robots: { text: string | null; status: number }
  try {
    robots = await robotsFor(deps)
  } catch (err) {
    if (err instanceof RateLimitedError) return result({ status: 'rate_limited', note: err.message, matches: [], feeds: [] })
    throw err
  }
  const matches: AlertMatch[] = []
  const feeds: CheckResult['feeds'] = []
  const now = deps.clock.now()
  for (const sub of subreddits) {
    if (deps.clock.now() - now > RUN_BUDGET_MS) {
      const left = subreddits.slice(subreddits.indexOf(sub))
      return result({ status: 'partial', note: `Stopped for time before ${left.map((s) => `r/${s}`).join(', ')}; ${matches.length} new so far. Check again in a minute.`, matches, feeds })
    }
    const url = feedUrl(sub, keywords)
    const path = new URL(url).pathname + new URL(url).search
    if (!robotsVerdict(robots, path)) {
      return result({
        status: 'blocked',
        note: `Reddit's robots.txt does not allow ${new URL(url).pathname} for this reader${robots.status === 200 ? '' : ` (robots.txt answered ${robots.status})`}, so I fetched no feeds.`,
        matches,
        feeds,
      })
    }
    let r: { status: number; text: string }
    try {
      r = await deps.fetcher.get(url)
    } catch (err) {
      if (err instanceof RateLimitedError) return result({ status: 'rate_limited', note: err.message, matches, feeds })
      throw err
    }
    if (r.status !== 200) {
      feeds.push({ subreddit: sub, status: r.status, entries: 0 })
      continue
    }
    const entries = parseAtom(r.text)
    feeds.push({ subreddit: sub, status: 200, entries: entries.length })
    for (const e of entries) {
      if (e.subreddit.toLowerCase() !== sub.toLowerCase()) continue
      const t = Date.parse(e.publishedAt)
      if (now - t > MAX_AGE_MS) continue
      const hit = matchKeywords(e.text, keywords)
      if (!hit.length) continue
      if (!deps.seen.add(e.id, now)) continue
      matches.push({ id: e.id, subreddit: e.subreddit, title: e.title, url: e.url, publishedAt: e.publishedAt, keywords: hit, fresh: now - t <= FRESH_MS })
    }
  }
  const bad = feeds.filter((f) => f.status !== 200)
  return result({
    status: bad.length ? 'partial' : 'ok',
    note: `Checked ${feeds.length} subreddit feed${feeds.length === 1 ? '' : 's'}: ${matches.length} new match${matches.length === 1 ? '' : 'es'}.${bad.length ? ` No feed from ${bad.map((b) => `r/${b.subreddit} (${b.status})`).join(', ')}.` : ''}`,
    matches,
    feeds,
  })
}

// Shared per process, so two Check now clicks still go through one queue and one cache.
let shared: CheckDeps | null = null
let robotsCache: RobotsCache = null
export function sharedCheckDeps(): CheckDeps {
  if (!shared) {
    const f: FetchLike = (url, init) => fetch(url, init as RequestInit)
    shared = { fetcher: new PoliteFetcher(f), clock: realClock, seen: new SeenCache(), robots: { get: () => robotsCache, set: (r) => (robotsCache = r) } }
  }
  return shared
}
