/**
 * Browser adapters for the RCG SEO desk (PLAT-862): the shared desk's three contracts
 * (@hskrg/seo/staff SeoStaffApi, @hskrg/seo-staff SeoDeskApi and SeoWorkspaceApi) over
 * /api/staff/seo. Same-origin, cookie session.
 */
import type { SeoDeskApi, SeoEngineView, SeoFixTicketStatus, SeoPsiSampleView, SeoTechnicalView, SeoWorkspaceApi } from '@hskrg/seo-staff'
import type { SeoStaffApi, SeoStaffState } from '@hskrg/seo/staff'

export const RCG_SEO_BASE = '/api/staff/seo'
export const RCG_SEO_DESK = '/staff/seo'

/** What the desk still needs (from any answer of the route). */
export type SeoSetup = { ready: boolean; missing: string[]; connectMissing?: string[] }

async function read<T>(res: Response): Promise<T> {
  const body = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) throw new Error(body.error || `The SEO desk did not answer (${res.status}).`)
  return body
}

const get = <T,>(query = '') => fetch(`${RCG_SEO_BASE}${query}`, { cache: 'no-store', credentials: 'same-origin', headers: { Accept: 'application/json' } }).then((r) => read<T>(r))
const post = <T,>(body: unknown) =>
  fetch(RCG_SEO_BASE, { method: 'POST', cache: 'no-store', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) }).then((r) => read<T>(r))

/** Overview: connect, pick the property, pull, health. No sitemap submit: the consent is read-only. */
export function rcgSeoStaffApi(): SeoStaffApi & { setup(): Promise<SeoSetup> } {
  return {
    load: () => get<SeoStaffState>(),
    setup: () => get<SeoSetup>(),
    connectUrl: async () => (await post<{ url: string }>({ action: 'connect', returnPath: RCG_SEO_DESK })).url,
    setProperty: (siteUrl) => post<SeoStaffState>({ action: 'setProperty', siteUrl }),
    pull: () => post<SeoStaffState>({ action: 'pull' }),
    disconnect: () => post<SeoStaffState>({ action: 'disconnect' }),
    checkHealth: () => post<SeoStaffState>({ action: 'checkHealth' }),
  }
}

type Overview = { healthScore?: number; pagesCrawled?: number; crawledAt?: string; issues?: { id: string; label: string; severity: 'error' | 'warning' | 'notice'; affected: number; sampleUrls: string[]; fix?: string }[] } | null
type Technical = { overview: Overview; report?: { counts?: { pagesCrawled?: number; onPageIssues?: number; internal3xx?: number } } | null; lastPsi?: Record<string, unknown> | null; error?: string | null }

function psi(raw: Record<string, unknown> | null | undefined): SeoPsiSampleView | null {
  if (!raw) return null
  const n = (v: unknown) => (typeof v === 'number' ? v : null)
  return { sampledAt: String(raw.sampledAt || ''), url: String(raw.url || ''), performanceScore: n(raw.performanceScore), lcpMs: n(raw.lcpMs), cls: n(raw.cls), inpMs: n(raw.inpMs), error: typeof raw.error === 'string' ? raw.error : undefined }
}

export function toTechnical(d: Technical): SeoTechnicalView {
  return {
    overview: d.overview
      ? {
          healthScore: d.overview.healthScore,
          pagesCrawled: d.overview.pagesCrawled,
          generatedAt: d.overview.crawledAt,
          issues: (d.overview.issues || []).filter((i) => i.affected > 0).map((i) => ({ id: i.id, title: i.label, severity: i.severity, count: i.affected, urls: i.sampleUrls || [], howToFix: i.fix })),
        }
      : null,
    reportSummary: d.report?.counts ? { pagesCrawled: d.report.counts.pagesCrawled ?? 0, onPageIssues: d.report.counts.onPageIssues ?? 0, internal3xx: d.report.counts.internal3xx ?? 0 } : null,
    dfsConfigured: false,
    dfsTask: null,
    lastPsi: psi(d.lastPsi),
    notice: d.error || null,
  }
}

export function toEngine(engine: Record<string, unknown> | null | undefined): SeoEngineView | null {
  if (!engine) return null
  const tickets = Array.isArray(engine.fixTickets) ? (engine.fixTickets as Record<string, unknown>[]) : []
  return {
    refreshedAt: typeof engine.refreshedAt === 'string' ? engine.refreshedAt : undefined,
    fixTickets: tickets.map((t) => ({
      id: String(t.id),
      title: String(t.title || ''),
      proposedFix: String(t.proposedFix || ''),
      url: String(t.url || ''),
      status: (t.status as SeoFixTicketStatus) || 'open',
      severity: typeof t.severity === 'string' ? t.severity : undefined,
      issueId: typeof t.issueId === 'string' ? t.issueId : undefined,
      // Every fix here is one I make on the site by hand, so Approve is only my note.
      applyKind: 'seo_only',
    })),
    clusters: Array.isArray(engine.clusters) ? (engine.clusters as SeoEngineView['clusters']) : [],
    lastReport: (engine.lastReport as SeoEngineView['lastReport']) || null,
  }
}

/** Technical (free read-only crawl, PageSpeed) and Tickets. No paid crawl on this desk. */
export function rcgSeoDeskApi(): SeoDeskApi {
  return {
    loadTechnical: async () => toTechnical(await post<Technical>({ action: 'loadTechnical' })),
    runFreeCrawl: async (opts) => toTechnical(await post<Technical>({ action: 'runFreeCrawl', maxPages: opts?.maxPages ?? 40 })),
    samplePsi: async () => ({ lastPsi: psi((await post<{ lastPsi?: Record<string, unknown> | null }>({ action: 'samplePsi' })).lastPsi) }),
    loadEngine: async () => {
      const d = await post<{ engine: Record<string, unknown> | null; hasGsc: boolean; hasAudit: boolean; hasQueryPages?: boolean }>({ action: 'loadEngine' })
      return { engine: toEngine(d.engine), hasGsc: Boolean(d.hasGsc), hasAudit: Boolean(d.hasAudit), hasQueryPages: Boolean(d.hasQueryPages) }
    },
    runEngine: async () => ({ engine: toEngine((await post<{ engine: Record<string, unknown> }>({ action: 'runEngine' })).engine)! }),
    setFixStatus: async (id, status) => {
      const d = await post<{ engine: Record<string, unknown>; notice?: string }>({ action: 'setFixStatus', id, status })
      return { engine: toEngine(d.engine)!, notice: d.notice }
    },
  }
}

/** The shared panels' workspace adapter. One workspace; a bare workspaceUrl() is the workspace view. */
export function rcgSeoWorkspaceApi(): SeoWorkspaceApi {
  const workspaceUrl = (query = '') => (!query ? `${RCG_SEO_BASE}?view=workspace` : `${RCG_SEO_BASE}${query.startsWith('?') ? query : `?${query}`}`)
  return {
    workspaceId: 'rob-referrals',
    workspaceKind: 'brand',
    brandLabel: 'Rob Gregory',
    settingsHref: `${RCG_SEO_DESK}?tab=settings`,
    brandHref: '/staff/brand',
    workspaceUrl,
    get: (opts) => {
      const qs = new URLSearchParams({ view: opts?.view || 'workspace' })
      if (opts?.geo) qs.set('geo', opts.geo)
      return get(`?${qs}`)
    },
    getRaw: (query = '') => fetch(workspaceUrl(query), { cache: 'no-store', credentials: 'same-origin' }).then((r) => read(r)),
    post: (action, payload) => post({ action, payload }),
    // The Connections strip's Connect button: the same consent as Overview.
    integrationsPost: async (action, payload) => {
      if (action !== 'start_auth') throw new Error('That is not on this desk.')
      const returnPath = (payload as { returnPath?: string } | undefined)?.returnPath || RCG_SEO_DESK
      return { authUrl: (await post<{ url: string }>({ action: 'connect', returnPath })).url }
    },
  }
}
