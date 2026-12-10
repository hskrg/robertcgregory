/**
 * PLAT-1097: RCG's SEO PR lane (parity with Business Rocket PLAT-1075, #166 and #168). The cron is GET
 * /api/cron/seo-pr-lane. An app page whose title and description are literals in the repo (lib/site/pages.ts
 * HUB_PAGES, read by hubMetadata) changes only through a pull request on hskrg/robertcgregory:
 *
 * 1. Approve on the exact version (lib/staff/seo/auto-apply.ts autoApproveChange: the live page, the proposer when the
 *    ticket has no value, the shared preflight and the Gemini final QA), system:auto.
 * 2. The shared lane (@hskrg/seo/pr-lane runSeoPrLaneTick): the PR-lane preflight (seo.edit-applies, seo.redirect-valid),
 *    a bot PR with the exact edit, then the lane's OWN merge once the "Vercel" status is green and Gemini PR QA passed
 *    at the head (sha-pinned), deployed (the Production deployment of the merge commit), verified live, or a revert PR
 *    (auto-merged under the same guards) and one card at +6h.
 *
 * Every state write is guarded on id, state and version hash. Cards go through RCG's board path, one per marker.
 * GitHub: SEO_PR_GITHUB_TOKEN (Vercel robertcgregory); unset = nothing is opened. The first GitHub 401/403/429 and
 * the first Gemini error stop the run.
 */
import { seoSiteWriteGate } from '@hskrg/seo'
import {
  runSeoPrLaneTick,
  seoGeminiPrQa,
  seoGithubClientFromEnv,
  seoGithubMergerFromEnv,
  type SeoGithubClient,
  type SeoGithubMerger,
  type SeoLiveResponse,
  type SeoPrEditMap,
  type SeoPrLaneIo,
  type SeoPrLaneOutcome,
  type SeoPrLanePatch,
  type SeoPrLaneRow,
  type SeoPrQa,
} from '@hskrg/seo/pr-lane'
import { seoChangeVersionHash } from '@hskrg/seo/preflight'
import type { Query } from '../data/query'
import { autoApproveChange, engineTickets, seoContext, SEO_AUTO_ACTOR, type ApproveOutcome, type SeoApplyDeps } from './auto-apply'
import { listChanges, listRevertRows, seoChangeOfRow, syncProposals, transition, type SeoChangeRow } from './changes'
import { SEO_ORIGIN } from './site'

const TITLE_TEMPLATE = '%s · Rob Gregory'

/** The hub pages: path -> the HUB_PAGES key whose `title` and `description` literals render it (hubMetadata). */
const HUB_KEYS: Readonly<Record<string, string>> = { '/platforms': 'stack', '/ai-training': 'aiTraining', '/ugc-work': 'ugc', '/about': 'about' }

export const RCG_PR_EDIT_MAP: SeoPrEditMap = {
  siteId: 'rcg',
  repo: 'hskrg/robertcgregory',
  baseBranch: 'main',
  origin: SEO_ORIGIN,
  deployEnvironment: 'Production',
  pages: Object.fromEntries(
    Object.entries(HUB_KEYS).map(([path, key]) => [
      path,
      { metadata: { type: 'next-metadata' as const, file: 'lib/site/pages.ts', exportName: 'HUB_PAGES', props: { title: `${key}.title`, meta_description: `${key}.description` }, titleTemplate: TITLE_TEMPLATE } },
    ]),
  ),
  redirects: { type: 'vercel-json-redirects', file: 'vercel.json' },
  // The one status context on robertcgregory commits (checked on main: "Vercel").
  requiredStatuses: ['Vercel'],
}

export const RCG_PR_PATHS: ReadonlySet<string> = new Set(Object.keys(HUB_KEYS))

export const rcgPrEditMap = (siteId: string): SeoPrEditMap | null => (siteId === RCG_PR_EDIT_MAP.siteId ? RCG_PR_EDIT_MAP : null)

export type SeoPrLaneDeps = SeoApplyDeps & {
  github: SeoGithubClient | null
  merger: SeoGithubMerger | null
  prQa: SeoPrQa | null
  fetchLive(url: string): Promise<SeoLiveResponse>
  sitemapUrls(): Promise<readonly string[] | null>
}

/** The shared lane's view of a row. */
export function prLaneRowOf(row: SeoChangeRow): SeoPrLaneRow | null {
  const change = seoChangeOfRow(row)
  if (!change) return null
  return {
    id: row.id,
    state: row.state,
    lane: row.lane,
    change,
    approvedHash: ['approved', 'pr_open', 'merged', 'deployed'].includes(row.state) ? row.version_hash : null,
    preflightRecord: (row.preflight_record as SeoPrLaneRow['preflightRecord']) ?? null,
    qaResult: row.qa_result,
    pr: row.pr_url && row.pr_number ? { url: row.pr_url, number: row.pr_number, branch: row.pr_branch || '', headSha: row.pr_head_sha || '', baseSha: row.pr_base_sha || '' } : null,
    prPreflightRecord: (row.pr_preflight_record as SeoPrLaneRow['prPreflightRecord']) ?? null,
    mergeSha: row.merge_sha,
    mergedAt: row.merged_at,
    deployedAt: row.deployed_at,
    verifyAttempts: row.verify_attempts,
    revertPrUrl: row.revert_pr_url,
  }
}

/** The lane's guarded write: WHERE id AND state AND version_hash = the change's exact version hash. */
export async function prLaneTransition(q: Query, row: SeoPrLaneRow, to: string, patch: SeoPrLanePatch, now: Date): Promise<boolean> {
  const p: Record<string, unknown> = { state: to }
  if (patch.pr !== undefined) Object.assign(p, { pr_url: patch.pr?.url ?? null, pr_number: patch.pr?.number ?? null, pr_branch: patch.pr?.branch ?? null, pr_head_sha: patch.pr?.headSha ?? null, pr_base_sha: patch.pr?.baseSha ?? null })
  if (patch.prPreflightRecord !== undefined) p.pr_preflight_record = patch.prPreflightRecord
  if (patch.mergeSha !== undefined) p.merge_sha = patch.mergeSha
  if (patch.mergedAt !== undefined) p.merged_at = patch.mergedAt
  if (patch.deployedAt !== undefined) p.deployed_at = patch.deployedAt
  if (patch.verifyAttempts !== undefined) p.verify_attempts = patch.verifyAttempts ?? []
  if (patch.revertPrUrl !== undefined) p.revert_pr_url = patch.revertPrUrl
  if (to === 'verified') p.verified_at = now.toISOString()
  if (to === 'undone') p.undone_at = now.toISOString()
  const what = to === row.state ? patch.note || 'updated' : `${row.state} -> ${to}${patch.pr?.url ? ` (${patch.pr.url})` : ''}${patch.revertPrUrl ? ` (revert ${patch.revertPrUrl})` : ''}${patch.note ? `: ${patch.note}` : ''}`
  return transition(q, row.id, { from: String(row.state), versionHash: seoChangeVersionHash(row.change) }, p, { at: now.toISOString(), by: SEO_AUTO_ACTOR, action: 'pr-lane', outcome: what.slice(0, 600) })
}

export function rcgPrLaneIo(q: Query, deps: SeoPrLaneDeps): SeoPrLaneIo {
  return {
    editMap: rcgPrEditMap,
    github: deps.github,
    merger: deps.merger,
    prQa: deps.prQa,
    fetchLive: deps.fetchLive,
    sitemapUrls: () => deps.sitemapUrls(),
    transition: (row, to, patch) => prLaneTransition(q, row, to, patch, deps.now()),
    async fileCard(c) {
      try {
        await deps.fileCard({ id: c.marker, title: c.title.slice(0, 200), severity: 'error', href: `${SEO_ORIGIN}/staff/seo`, body: c.body })
        return 'filed'
      } catch {
        return 'failed'
      }
    },
    env: deps.env,
    now: () => deps.now(),
    log: (line) => console.info(`[seo-pr-lane] ${line}`),
  }
}

/** Every <loc> in robertcgregory.com/sitemap.xml (null when it could not be read). */
export async function rcgSitemapUrls(fetchLive: (url: string) => Promise<SeoLiveResponse>): Promise<string[] | null> {
  const r = await fetchLive(`${SEO_ORIGIN}/sitemap.xml`).catch(() => null)
  if (!r || r.status !== 200 || !r.html) return null
  return [...r.html.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1].replace(/&amp;/g, '&'))
}

/** Production deps on top of the apply deps. */
export function liveSeoPrLaneDeps(base: SeoApplyDeps): SeoPrLaneDeps {
  const fetchLive = async (url: string): Promise<SeoLiveResponse> => {
    const r = await base.fetchRaw(url)
    if (!r) throw new Error(`no answer from ${url}`)
    return r
  }
  return {
    ...base,
    github: seoGithubClientFromEnv(base.env),
    merger: seoGithubMergerFromEnv(base.env),
    prQa: seoGeminiPrQa(),
    fetchLive,
    sitemapUrls: () => rcgSitemapUrls(fetchLive),
  }
}

export type SeoPrLaneReport = { paused: boolean; approvals: ApproveOutcome[]; lane: SeoPrLaneOutcome[]; stoppedAt?: string }

/** GET /api/cron/seo-pr-lane (after auth, SEO_PRODUCTION_ENABLED and readiness): sync, approve PR-lane rows, the lane. */
export async function runSeoPrLaneJob(q: Query, deps: SeoPrLaneDeps): Promise<SeoPrLaneReport> {
  const writesLive = seoSiteWriteGate('rcg seo-pr-lane: approve', { env: deps.env })
  const report: SeoPrLaneReport = { paused: !writesLive, approvals: [], lane: [] }
  await syncProposals(q, await engineTickets(q), RCG_PR_PATHS)
  if (writesLive) {
    const ctx = await seoContext(q)
    for (const row of (await listChanges(q, 'pr', ['proposed', 'stale'], 50)).slice(0, 3)) {
      const o = await autoApproveChange(q, row, deps, ctx)
      report.approvals.push(o)
      if (o.vendorStop) {
        report.stoppedAt = `approve ${row.ticket_id}: ${o.outcome}`
        break
      }
    }
  }
  const rows = [...(await listChanges(q, 'pr', ['approved', 'pr_open', 'merged', 'deployed'], 50)), ...(await listRevertRows(q, 20))]
  const lanes = rows.map(prLaneRowOf).filter((r): r is SeoPrLaneRow => Boolean(r))
  const tick = await runSeoPrLaneTick(rcgPrLaneIo(q, deps), lanes)
  report.lane = tick.outcomes
  const stop = tick.stopped || tick.modelStopped
  if (stop) report.stoppedAt = report.stoppedAt ? `${report.stoppedAt}; ${stop}` : stop
  return report
}
