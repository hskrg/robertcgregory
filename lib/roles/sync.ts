/**
 * PLAT-576: the daily roles sync. For Mercor and micro1 only, it diffs the public sitemap against
 * the roles already in the queue:
 *
 * - New job URL: read that one public job page's JobPosting metadata (title, official pay,
 *   description for Staff), then add the role as pending_approval when a saved link exists
 *   (micro1 role link) or needs_link (Mercor, until its link is saved). Never approved.
 *   One-time-payment listings are skipped (kept archived so they are not read again).
 * - URL left the sitemap: the role is archived the same run (reason left_sitemap).
 * - Archived for leaving and back again: pending_approval or needs_link, never straight to live.
 * - Freshness: only roles already approved get their job page read again. A gone page archives
 *   the role (closed); a changed description flags it for Rob.
 *
 * Polite: one platform at a time, one request at a time, a pause between job pages, and a cap on
 * job pages per run (the rest wait for the next run). A failed or empty sitemap archives nothing,
 * and a sitemap that shrinks by more than half archives nothing until Rob looks.
 */
import { PLATFORM_SPECS, type ReferralRole, type RoleDomain } from './catalog'
import { stripReferralLines } from './copy'
import { defaultLinkFor, resolveRoleLink, type LinkContext } from './links'
import {
  allowedSource,
  fetchAllowed,
  jobIdFromUrl,
  parseJobPosting,
  parseSitemap,
  SourceRefused,
  SYNC_PLATFORMS,
  SYNC_SOURCES,
  type FetchLike,
  type SyncPlatform,
} from './sources'
import { insertRole, rolesForPlatform, touchSeen, updateRole } from '@/lib/staff/data/roles'
import type { Query } from '@/lib/staff/data/query'

export type SyncDeps = {
  q: Query
  fetch: FetchLike
  now?: Date
  /** Job pages read per platform per run. */
  maxPageReads?: number
  delayMs?: number
  sleep?: (ms: number) => Promise<void>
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
  oneTime: number
  deferred: number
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
export function planSync(existing: ReferralRole[], jobs: Map<string, string>): SyncPlan {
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

async function sitemapJobs(f: FetchLike, platform: SyncPlatform): Promise<{ jobs: Map<string, string>; error: string }> {
  const jobs = new Map<string, string>()
  const top = await fetchAllowed(f, SYNC_SOURCES[platform].sitemap)
  if (!top.text) return { jobs, error: `Sitemap answered ${top.status}.` }
  const parsed = parseSitemap(top.text)
  const docs = [parsed]
  if (parsed.kind === 'index') {
    docs.length = 0
    for (const loc of parsed.locs.slice(0, 10)) {
      const c = allowedSource(loc)
      if (!c.ok || c.kind !== 'sitemap' || c.platform !== platform) continue
      const child = await fetchAllowed(f, loc)
      if (child.text) docs.push(parseSitemap(child.text))
    }
  }
  for (const d of docs) {
    for (const loc of d.locs) {
      const id = jobIdFromUrl(platform, loc)
      if (id && !jobs.has(id)) jobs.set(id, loc)
    }
  }
  return { jobs, error: '' }
}

export async function syncPlatform(deps: SyncDeps, platform: SyncPlatform): Promise<PlatformSyncReport> {
  const now = deps.now || new Date()
  const sleep = deps.sleep || ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)))
  const delay = deps.delayMs ?? 1000
  let budget = deps.maxPageReads ?? 15
  const actor = deps.actor || 'roles-sync'
  const ctx: LinkContext = { jobLinks: [] }
  const rep: PlatformSyncReport = {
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
    oneTime: 0,
    deferred: 0,
    error: '',
  }
  let jobs: Map<string, string>
  try {
    const s = await sitemapJobs(deps.fetch, platform)
    jobs = s.jobs
    if (s.error) {
      rep.error = s.error
      return rep
    }
  } catch (err) {
    rep.error = err instanceof SourceRefused ? err.message : `Sitemap read failed (${(err as Error).name || 'error'}).`
    return rep
  }
  rep.sitemapJobs = jobs.size
  const existing = await rolesForPlatform(deps.q, platform)
  const plan = planSync(existing, jobs)
  rep.archiveSkipped = plan.archiveSkipped

  await touchSeen(deps.q, platform, plan.seenIds, now)
  for (const r of plan.archive) {
    await updateRole(deps.q, r.id, {}, { status: 'archived', archived_reason: 'left_sitemap' })
    rep.archived++
  }
  for (const r of plan.reopen) {
    const status = resolveRoleLink(r, ctx) ? 'pending_approval' : 'needs_link'
    await updateRole(deps.q, r.id, {}, { status, archived_reason: '', approved_at: null, approved_by: '' })
    rep.reopened++
  }

  const read = async (url: string) => {
    if (budget <= 0) return null
    budget--
    const page = await fetchAllowed(deps.fetch, url)
    await sleep(delay)
    return page
  }

  // Freshness: approved roles only.
  for (const r of plan.freshness) {
    const url = jobs.get(r.externalId as string) as string
    const page = await read(url).catch(() => null)
    if (!page) continue
    rep.freshnessChecked++
    if (page.status === 404 || page.status === 410) {
      await updateRole(deps.q, r.id, {}, { status: 'archived', archived_reason: 'closed' })
      rep.closed++
      continue
    }
    const facts = page.text ? parseJobPosting(page.text) : null
    if (!facts) continue
    const desc = stripReferralLines(facts.description)
    if (desc && desc !== r.sourceDescription) {
      await updateRole(deps.q, r.id, { sourceDescription: desc }, { source_changed: true })
      rep.changed++
    }
  }

  // New roles.
  for (const id of plan.newIds) {
    if (budget <= 0) {
      rep.deferred++
      continue
    }
    const url = jobs.get(id) as string
    const page = await read(url).catch(() => null)
    const facts = page?.text ? parseJobPosting(page.text) : null
    if (!facts) {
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
        sourceUrl: url,
        status,
        archivedReason: facts.oneTimePayment ? 'one_time' : '',
        createdBy: actor,
        lastSeenAt: now,
        edit: {
          domain: guessDomain(facts.title),
          candidatePay: facts.pay,
          paySourceUrl: facts.pay ? url : '',
          sourceDescription: stripReferralLines(facts.description),
          ...link,
        },
      })
    } catch (err) {
      if ((err as { code?: string }).code === '23505') continue
      throw err
    }
    if (facts.oneTimePayment) rep.oneTime++
    else if (linked) rep.added++
    else rep.needsLink++
  }
  return rep
}

/** Every sitemap platform, one after another. */
export async function runRoleSync(deps: SyncDeps): Promise<{ platforms: PlatformSyncReport[] }> {
  const out: PlatformSyncReport[] = []
  for (const p of deps.platforms || SYNC_PLATFORMS) {
    if (PLATFORM_SPECS[p].discovery !== 'sitemap') continue
    out.push(await syncPlatform(deps, p))
  }
  return { platforms: out }
}
