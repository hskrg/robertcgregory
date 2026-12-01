/**
 * PLAT-576: the roles sync (Rob's decision 12/1: sitemaps find roles, then read only new or
 * changed public job pages, politely). For Mercor and micro1 only:
 *
 * 1. Each public sitemap (and its same-host child sitemaps) lists the current job URLs and their
 *    <lastmod>. That diff alone finds new and removed roles.
 * 2. A role that left the sitemap is archived the same run (reason left_sitemap). An empty
 *    sitemap, a child sitemap that could not be read, or a sitemap that loses more than half its
 *    roles at once archives nothing.
 * 3. Only new or changed job pages are read, for their public JobPosting ld+json only. "Changed":
 *    the sitemap <lastmod> moved; or there is no lastmod and the page's stored ETag or
 *    Last-Modified no longer matches (sent as If-None-Match / If-Modified-Since; 304 = unchanged);
 *    or, with neither, the page was last read more than REVALIDATE_MS ago.
 * 4. A page whose JobPosting facts hash differently is updated and flagged (source_changed). A
 *    pending role stays pending; an approved role goes back to the approval queue. New roles are
 *    pending_approval or needs_link, never approved. One-time-payment listings are archived.
 *
 * Every request goes through PoliteFetcher (./crawl.ts): robots.txt for our token and `*`,
 * 1 request per second per host or the Crawl-delay, at most ROLE_SYNC_MAX_PAGES job pages per
 * run, backoff on 429/5xx, no cookies, no redirects, allowlisted URLs only.
 *
 * Until db/plat-576-roles-fetch-cache.sql runs there is nowhere to keep lastmod, ETag,
 * Last-Modified or the hash, so the sync falls back to the first version's reads (new roles, and
 * approved roles for freshness), still through the polite fetcher.
 */
import { createHash } from 'node:crypto'
import { PLATFORM_SPECS, type ReferralRole, type RoleDomain } from './catalog'
import { stripReferralLines } from './copy'
import { PoliteFetcher, realClock, type Clock, type PageResult, type RobotsCache } from './crawl'
import { defaultLinkFor, resolveRoleLink, type LinkContext } from './links'
import {
  allowedSource,
  jobIdFromUrl,
  parseJobPosting,
  parseSitemap,
  SourceRefused,
  SYNC_PLATFORMS,
  SYNC_SOURCES,
  type FetchLike,
  type JobPostingFacts,
  type SyncPlatform,
  type Validators,
} from './sources'
import { hasFetchCache, insertRole, rolesWithFetchCache, touchSeen, updateRole, type RoleFetchCache } from '@/lib/staff/data/roles'
import type { Query } from '@/lib/staff/data/query'

/** With no lastmod and no validators, a page already read is read again after this long. */
export const REVALIDATE_MS = 7 * 24 * 60 * 60 * 1000

export type SyncDeps = {
  q: Query
  fetch: FetchLike
  now?: Date
  /** Job pages read per run, all platforms together. Default ROLE_SYNC_MAX_PAGES. */
  maxPageReads?: number
  /** Clock for the rate limiter and backoff (tests pass a fake one). */
  clock?: Clock
  /** Shorthand for a clock that keeps real time but sleeps with this function. */
  sleep?: (ms: number) => Promise<void>
  maxWaitMs?: number
  robotsCache?: RobotsCache
  /** One fetcher per run, shared by every platform (runRoleSync makes it). */
  fetcher?: PoliteFetcher
  platforms?: SyncPlatform[]
  actor?: string
}

export type PlatformSyncReport = {
  platform: SyncPlatform
  sitemapJobs: number
  added: number
  needsLink: number
  reopened: number
  archived: number
  archiveSkipped: string
  freshnessChecked: number
  closed: number
  changed: number
  /** Changed approved roles sent back to the approval queue. */
  requeued: number
  /** Pages skipped (lastmod unchanged, read recently) or answered 304 / same hash. */
  unchanged: number
  /** URLs robots.txt kept us from. */
  disallowed: number
  oneTime: number
  deferred: number
  /** False until the fetch-cache migration runs. */
  cache: boolean
  error: string
}

export type SyncPlan = {
  newIds: string[]
  seenIds: string[]
  archive: ReferralRole[]
  reopen: ReferralRole[]
  freshness: ReferralRole[]
  archiveSkipped: string
}

/** Pure diff of a sitemap against the queue for one platform. */
export function planSync(existing: ReferralRole[], jobs: Map<string, unknown>): SyncPlan {
  const byId = new Map(existing.filter((r) => r.externalId).map((r) => [r.externalId as string, r]))
  const newIds = [...jobs.keys()].filter((id) => !byId.has(id))
  const seenIds = [...jobs.keys()].filter((id) => byId.has(id))
  const tracked = existing.filter((r) => r.externalId && r.status !== 'archived')
  let archive = tracked.filter((r) => !jobs.has(r.externalId as string))
  let archiveSkipped = ''
  if (jobs.size === 0) {
    archive = []
    archiveSkipped = 'The sitemap listed no jobs, so nothing was archived.'
  } else if (tracked.length >= 10 && archive.length > tracked.length / 2) {
    archive = []
    archiveSkipped = `The sitemap dropped ${tracked.filter((r) => !jobs.has(r.externalId as string)).length} of ${tracked.length} tracked roles at once, so nothing was archived. Check the sitemap, then run the sync again.`
  }
  const reopen = existing.filter(
    (r) => r.status === 'archived' && (r.archivedReason === 'left_sitemap' || r.archivedReason === 'closed') && jobs.has(r.externalId || ''),
  )
  const freshness = existing.filter((r) => r.status === 'approved' && jobs.has(r.externalId || ''))
  return { newIds, seenIds, archive, reopen, freshness, archiveSkipped }
}

/**
 * Should this known role's page be read this run? Null cache = the cache columns do not exist yet.
 * Validators go with every read that has them, so an unchanged page can answer 304.
 */
export function pageReadDecision(cache: RoleFetchCache | null, sitemapLastmod: string, nowMs: number): { read: boolean; validators: Validators; why: string } {
  if (!cache) return { read: true, validators: {}, why: 'no cache yet' }
  const validators: Validators = { etag: cache.etag || undefined, lastModified: cache.lastModified || undefined }
  if (!cache.hash) return { read: true, validators, why: 'never read' }
  if (sitemapLastmod) {
    return sitemapLastmod === cache.lastmod ? { read: false, validators, why: 'lastmod unchanged' } : { read: true, validators, why: 'lastmod moved' }
  }
  if (cache.etag || cache.lastModified) return { read: true, validators, why: 'conditional check' }
  const at = cache.fetchedAt ? Date.parse(cache.fetchedAt) : NaN
  return Number.isFinite(at) && nowMs - at < REVALIDATE_MS ? { read: false, validators, why: 'read recently' } : { read: true, validators, why: 'stale' }
}

/** A hash of the JobPosting facts we use (not the raw HTML, which changes with every build). */
export function factsHash(f: JobPostingFacts): string {
  return createHash('sha256').update(JSON.stringify([f.title, f.description, f.pay, f.oneTimePayment])).digest('hex')
}

const DOMAIN_WORDS: [RoleDomain, RegExp][] = [
  ['Software Engineering', /\b(software|developers?|python|javascript|typescript|react|coding|code|swe|devops|full[- ]?stack|backend|frontend)\b/i],
  ['Data Science', /\b(data scien\w*|machine learning|ml|statistic\w*|analytics)\b/i],
  ['Medicine', /\b(physicians?|doctors?|medical|medicine|md|clinicians?|nurs\w*|pharmac\w*)\b/i],
  ['Healthcare', /\b(health\w*|clinical|dental|therap\w*)\b/i],
  ['Law', /\b(law|lawyers?|legal|attorneys?|paralegals?|jd)\b/i],
  ['Accounting', /\b(accountants?|accounting|cpa|audit\w*|tax)\b/i],
  ['Finance', /\b(financ\w*|banking|investment\w*|traders?|equity|quant\w*)\b/i],
  ['Math', /\b(math\w*)\b/i],
  ['Science', /\b(physics|chemist\w*|biolog\w*|life sciences?|scientists?)\b/i],
  ['Engineering', /\b(mechanical|electrical|civil|chemical|nuclear|engineer\w*)\b/i],
  ['Business Operations', /\b(operations|consult\w*|business|product managers?|marketing|sales)\b/i],
]

/** A first guess at the field from the title. Rob changes it in Staff before Approve. */
export function guessDomain(title: string): RoleDomain {
  for (const [d, re] of DOMAIN_WORDS) if (re.test(title)) return d
  return 'Generalist'
}

type SitemapJob = { url: string; lastmod: string }

async function sitemapJobs(f: PoliteFetcher, platform: SyncPlatform): Promise<{ jobs: Map<string, SitemapJob>; error: string; partial: boolean }> {
  const jobs = new Map<string, SitemapJob>()
  const top = await f.get(SYNC_SOURCES[platform].sitemap, { jobPage: false })
  if (top.status !== 'ok') return { jobs, error: `Sitemap not read: ${describe(top)}`, partial: true }
  const parsed = parseSitemap(top.text)
  const docs = [parsed]
  let partial = false
  if (parsed.kind === 'index') {
    docs.length = 0
    const children = parsed.locs.filter((loc) => {
      const c = allowedSource(loc)
      return c.ok && c.kind === 'sitemap' && c.platform === platform
    })
    if (children.length > 10) partial = true
    for (const loc of children.slice(0, 10)) {
      const child = await f.get(loc, { jobPage: false })
      if (child.status === 'ok') docs.push(parseSitemap(child.text))
      else partial = true
    }
  }
  for (const d of docs) {
    for (const e of d.entries) {
      const id = jobIdFromUrl(platform, e.loc)
      if (id && !jobs.has(id)) jobs.set(id, { url: e.loc, lastmod: e.lastmod })
    }
  }
  return { jobs, error: '', partial }
}

function describe(r: PageResult): string {
  switch (r.status) {
    case 'ok':
      return 'ok'
    case 'not_modified':
      return 'not modified'
    case 'gone':
      return `answered ${r.code}`
    default:
      return r.reason
  }
}

function emptyReport(platform: SyncPlatform, cache: boolean): PlatformSyncReport {
  return {
    platform,
    sitemapJobs: 0,
    added: 0,
    needsLink: 0,
    reopened: 0,
    archived: 0,
    archiveSkipped: '',
    freshnessChecked: 0,
    closed: 0,
    changed: 0,
    requeued: 0,
    unchanged: 0,
    disallowed: 0,
    oneTime: 0,
    deferred: 0,
    cache,
    error: '',
  }
}

function makeFetcher(deps: SyncDeps): PoliteFetcher {
  if (deps.fetcher) return deps.fetcher
  const clock = deps.clock || (deps.sleep ? { now: realClock.now, sleep: deps.sleep } : realClock)
  return new PoliteFetcher({ fetch: deps.fetch, clock, maxPages: deps.maxPageReads, maxWaitMs: deps.maxWaitMs, robotsCache: deps.robotsCache })
}

export async function syncPlatform(deps: SyncDeps, platform: SyncPlatform, cacheReady?: boolean): Promise<PlatformSyncReport> {
  const fetcher = makeFetcher(deps)
  const now = deps.now || new Date()
  const actor = deps.actor || 'roles-sync'
  const ctx: LinkContext = { jobLinks: [] }
  const cacheOn = cacheReady ?? (await hasFetchCache(deps.q))
  const rep = emptyReport(platform, cacheOn)
  const disallowedBefore = fetcher.disallowed.length

  let s: Awaited<ReturnType<typeof sitemapJobs>>
  try {
    s = await sitemapJobs(fetcher, platform)
  } catch (err) {
    rep.error = err instanceof SourceRefused ? err.message : `Sitemap read failed (${(err as Error).name || 'error'}).`
    rep.disallowed = fetcher.disallowed.length - disallowedBefore
    return rep
  }
  if (s.error) {
    rep.error = s.error
    rep.disallowed = fetcher.disallowed.length - disallowedBefore
    return rep
  }
  const jobs = s.jobs
  rep.sitemapJobs = jobs.size
  const existing = await rolesWithFetchCache(deps.q, platform)
  const cacheById = new Map(existing.map((x) => [x.role.id, x.cache]))
  const plan = planSync(
    existing.map((x) => x.role),
    jobs,
  )
  if (s.partial && plan.archive.length) {
    plan.archive = []
    plan.archiveSkipped = 'Part of the sitemap could not be read, so nothing was archived.'
  }
  rep.archiveSkipped = plan.archiveSkipped

  await touchSeen(deps.q, platform, plan.seenIds, now)
  for (const r of plan.archive) {
    await updateRole(deps.q, r.id, {}, { status: 'archived', archived_reason: 'left_sitemap' })
    rep.archived++
  }
  const reopened = new Map<string, ReferralRole>()
  for (const r of plan.reopen) {
    const status = resolveRoleLink(r, ctx) ? 'pending_approval' : 'needs_link'
    await updateRole(deps.q, r.id, {}, { status, archived_reason: '', approved_at: null, approved_by: '' })
    reopened.set(r.id, { ...r, status, archivedReason: '', approvedAt: null, approvedBy: '' })
    rep.reopened++
  }

  const cacheCols = (job: SitemapJob, page: { etag: string; lastModified: string } | null, hash: string | null, old: RoleFetchCache | null) =>
    cacheOn
      ? {
          source_lastmod: job.lastmod || old?.lastmod || '',
          ...(page ? { source_etag: page.etag, source_last_modified: page.lastModified } : {}),
          ...(hash ? { source_hash: hash } : {}),
          source_fetched_at: now,
        }
      : {}

  // Known roles still in the sitemap. Approved first, then pending / needs link (cache mode only).
  const known = existing
    .map((x) => reopened.get(x.role.id) || x.role)
    .filter((r) => r.externalId && jobs.has(r.externalId) && r.status !== 'archived')
  const approved = known.filter((r) => r.status === 'approved')
  const waiting = cacheOn ? known.filter((r) => r.status !== 'approved') : []

  const checkKnown = async (r: ReferralRole) => {
    const job = jobs.get(r.externalId as string) as SitemapJob
    const cache = cacheOn ? cacheById.get(r.id) || null : null
    const d = pageReadDecision(cache, job.lastmod, now.getTime())
    if (!d.read) {
      rep.unchanged++
      return
    }
    const page = await fetcher.get(job.url, { jobPage: true, validators: d.validators })
    if (page.status === 'disallowed') return
    if (page.status === 'deferred' || page.status === 'error') {
      rep.deferred++
      return
    }
    rep.freshnessChecked++
    if (page.status === 'not_modified') {
      rep.unchanged++
      if (cacheOn) await updateRole(deps.q, r.id, {}, cacheCols(job, null, null, cache))
      return
    }
    if (page.status === 'gone') {
      await updateRole(deps.q, r.id, {}, { status: 'archived', archived_reason: 'closed', ...cacheCols(job, null, null, cache) })
      rep.closed++
      return
    }
    const facts = parseJobPosting(page.text)
    if (!facts) {
      rep.deferred++
      return
    }
    const hash = factsHash(facts)
    const desc = stripReferralLines(facts.description)
    const changed = cache?.hash ? hash !== cache.hash : Boolean(desc) && desc !== r.sourceDescription
    const cols = cacheCols(job, page, hash, cache)
    if (!changed) {
      rep.unchanged++
      if (cacheOn) await updateRole(deps.q, r.id, {}, cols)
      return
    }
    rep.changed++
    if (facts.oneTimePayment) {
      await updateRole(deps.q, r.id, { sourceDescription: desc }, { status: 'archived', archived_reason: 'one_time', approved_at: null, approved_by: '', ...cols })
      rep.oneTime++
      return
    }
    const back =
      r.status === 'approved' ? { status: resolveRoleLink(r, ctx) ? 'pending_approval' : 'needs_link', approved_at: null, approved_by: '' } : {}
    const pay = facts.pay && facts.pay !== r.candidatePay ? { candidatePay: facts.pay, paySourceUrl: job.url } : {}
    await updateRole(deps.q, r.id, { sourceDescription: desc, ...pay }, { source_changed: true, ...back, ...cols })
    if (r.status === 'approved') rep.requeued++
  }

  for (const r of approved) await checkKnown(r)

  // New roles.
  for (const id of plan.newIds) {
    const job = jobs.get(id) as SitemapJob
    const page = await fetcher.get(job.url, { jobPage: true })
    if (page.status === 'disallowed') continue
    const facts = page.status === 'ok' ? parseJobPosting(page.text) : null
    if (page.status !== 'ok' || !facts) {
      rep.deferred++
      continue
    }
    const link = defaultLinkFor(platform, id)
    const linked = Boolean(resolveRoleLink({ platform, ...link }, ctx))
    const status = facts.oneTimePayment ? 'archived' : linked ? 'pending_approval' : 'needs_link'
    try {
      await insertRole(deps.q, {
        platform,
        externalId: id,
        title: facts.title,
        sourceUrl: job.url,
        status,
        archivedReason: facts.oneTimePayment ? 'one_time' : '',
        createdBy: actor,
        lastSeenAt: now,
        edit: {
          domain: guessDomain(facts.title),
          candidatePay: facts.pay,
          paySourceUrl: facts.pay ? job.url : '',
          sourceDescription: stripReferralLines(facts.description),
          ...link,
        },
        extra: cacheCols(job, page, factsHash(facts), null),
      })
    } catch (err) {
      if ((err as { code?: string }).code === '23505') continue
      throw err
    }
    if (facts.oneTimePayment) rep.oneTime++
    else if (linked) rep.added++
    else rep.needsLink++
  }

  for (const r of waiting) await checkKnown(r)

  rep.disallowed = fetcher.disallowed.length - disallowedBefore
  return rep
}

/** Every sitemap platform, one after another, sharing one polite fetcher (one cap, one rate limit). */
export async function runRoleSync(deps: SyncDeps): Promise<{ platforms: PlatformSyncReport[]; disallowed: { url: string; reason: string }[] }> {
  const fetcher = makeFetcher(deps)
  const cacheOn = await hasFetchCache(deps.q)
  const out: PlatformSyncReport[] = []
  for (const p of deps.platforms || SYNC_PLATFORMS) {
    if (PLATFORM_SPECS[p].discovery !== 'sitemap') continue
    out.push(await syncPlatform({ ...deps, fetcher }, p, cacheOn))
  }
  return { platforms: out, disallowed: fetcher.disallowed.slice(0, 50) }
}
