/**
 * What the RCG SEO desk shows and does (PLAT-862), for the one workspace robertcgregory.com.
 * Shapes match the shared desk (@hskrg/seo-staff SeoWorkspaceApi / SeoDeskApi, @hskrg/seo SeoStaffState).
 * Reads of the public site are GETs only. Nothing here writes to the site, spends money, or calls
 * a paid provider: paid lookups answer with a plain "off on this desk" line instead.
 */
import {
  buildClientReport, clusterKeywords, detectCannibalization, emptyAiVisibilityState, filterGscQueryRows, fixTicketsFromAudit, joinQueryPageRows,
  totalsFromQueryRows,
} from '@hskrg/seo'
import { measureSeoSite } from '@hskrg/seo/checklist'
import type { SiteAuditOverview } from '@hskrg/contracts'
import type { Query } from '../data/query'
import { runSeoCrawl } from './crawl'
import { pullSeoSnapshot, runSeoHealth, seoAccessToken, seoConnectMissing, type SeoDeps } from './google'
import { seoThroughBr } from './br-google'
import { PSI_AUTH_MISSING_BR, samplePageSpeed } from './psi'
import { SEO_BRAND_LABEL, SEO_DOMAIN, SEO_ORIGIN, SEO_WORKSPACE, isSeoSiteUrl } from './site'
import { getSeoRow, saveSeoJson, type SeoRow } from './store'

const DAYS = 28
const RANGE = `Last ${DAYS} complete days (yesterday back ${DAYS} days)`
export const SEO_PAID_OFF = 'Paid lookups are off on this desk, so nothing here spends money. I add these by hand.'
const newId = () => `seo_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`

type QueryRow = { query: string; clicks: number; impressions: number; ctr?: number; position: number }

function filteredRows(row: SeoRow): QueryRow[] {
  return row.snapshot?.rows ? filterGscQueryRows(row.snapshot.rows as QueryRow[], row.desk.queryExclusions) : []
}

/** The Overview screen's state (SeoStaffState). */
export function seoState(row: SeoRow, env: Record<string, string | undefined>) {
  const snap = row.snapshot
  const rows = filteredRows(row)
  return {
    // Through Business Rocket there is no Google client to add, so the shared card never asks for one.
    configured: seoThroughBr(env) || seoConnectMissing(env).length === 0,
    via: seoThroughBr(env) ? 'business-rocket' : 'google',
    connected: row.connected,
    email: row.email,
    siteUrl: row.siteUrl,
    sites: row.sites,
    snapshot: snap ? { siteUrl: snap.siteUrl, days: snap.days, importedAt: snap.importedAt, totals: totalsFromQueryRows(rows), rows } : null,
    pages: snap?.pages ?? null,
    queryPages: snap?.queryPages ? filterGscQueryRows(snap.queryPages, row.desk.queryExclusions) : null,
    coverageBuckets: snap?.coverageBuckets ?? null,
    sitemaps: snap?.sitemaps ?? null,
    domain: SEO_DOMAIN,
    health: row.health,
    ga4PropertyId: row.ga4PropertyId,
    queryExclusions: row.desk.queryExclusions,
  }
}

export function workspaceBundle(row: SeoRow) {
  const snap = row.snapshot
  const rows = filteredRows(row)
  const link = (tool: 'gsc' | 'ga4', propertyId: string | null) => {
    const connected = row.connected && (tool === 'gsc' || Boolean(propertyId))
    return { tool, status: connected ? 'connected' : 'disconnected', accountLabel: row.email, connected, hasToken: row.connected, propertyId, propertyAccessible: true }
  }
  return {
    config: {
      id: SEO_WORKSPACE,
      kind: 'brand',
      name: SEO_BRAND_LABEL,
      domain: SEO_DOMAIN,
      origin: SEO_ORIGIN,
      moneyUrls: row.desk.moneyUrls,
      gbp: null,
      queryExclusions: row.desk.queryExclusions,
      connection: { liveGoogle: row.connected, gscSiteUrl: row.siteUrl, ga4PropertyId: row.ga4PropertyId, managerTokenOk: true, integrations: [link('gsc', row.siteUrl), link('ga4', row.ga4PropertyId)] },
    },
    competitors: row.desk.competitors,
    snapshots: row.desk.snapshots,
    outreach: row.desk.outreach,
    ideas: row.desk.ideas,
    metrics: snap
      ? { importedAt: snap.importedAt, source: 'gsc_api', rows, totals: totalsFromQueryRows(rows), pages: snap.pages || [], queryPages: snap.queryPages || [] }
      : null,
    refreshPlan: null,
    ga4Metrics: row.desk.ga4Metrics,
    paidPoll: null,
    pullStatus: row.desk.pullStatus,
    health: row.health,
    lastPsi: row.psi.lastPsi,
    auditReport: row.auditReport,
  }
}

export function viewWorkspace(row: SeoRow) {
  const bundle = workspaceBundle(row)
  const c = bundle.config.connection
  return { workspaceId: SEO_WORKSPACE, workspaceKind: 'brand', ads: { googleAds: null, metaAds: null }, bundle, connection: { liveGoogle: c.liveGoogle, gscSiteUrl: c.gscSiteUrl, ga4PropertyId: c.ga4PropertyId, managerTokenOk: true } }
}

export function viewRankings(row: SeoRow, geo = 'all') {
  const rows = filteredRows(row)
  const before = new Map<string, number>(((row.snapshot?.previous?.rows || []) as { query: string; position: number }[]).map((p) => [p.query.toLowerCase(), p.position]))
  const movement = rows.map((r) => {
    const previous = before.get(r.query.toLowerCase()) ?? null
    return { query: r.query, position: r.position, previous, delta: previous == null || !Number.isFinite(r.position) ? null : previous - r.position }
  })
  const moved = (sign: 1 | -1) => movement.filter((m) => m.delta != null && m.delta * sign > 0).sort((a, b) => (b.delta! - a.delta!) * sign).slice(0, 15)
  return {
    workspaceId: SEO_WORKSPACE,
    // 'fixture' is the shared desk's word for "no live rows"; this desk never shows made-up rows.
    source: rows.length ? 'gsc_api' : 'fixture',
    liveGoogle: row.connected,
    days: DAYS,
    dateRangeLabel: RANGE,
    importedAt: row.snapshot?.importedAt || null,
    pullStatus: (row.desk.pullStatus as { gsc?: unknown } | null)?.gsc ?? null,
    label: rows.length ? `Positions from Search Console. Window: last ${DAYS} days.` : row.connected ? 'Search Console is connected. No queries in the last 28 days yet.' : 'No rankings yet. Connect Search Console on Overview, then pull.',
    totals: { queries: rows.length, clicks: rows.reduce((s, r) => s + (r.clicks || 0), 0), impressions: rows.reduce((s, r) => s + (r.impressions || 0), 0) },
    rows: rows.slice(0, 200),
    movement: movement.slice(0, 200),
    winners: moved(1),
    losers: moved(-1),
    geo,
  }
}

/** Why Traffic is empty, and the one step that fixes it. */
export function ga4NotConnected(env: Record<string, string | undefined>): string {
  return seoThroughBr(env)
    ? `Analytics is not connected. Business Rocket's Google account needs Viewer access to the robertcgregory.com Analytics property; then I click Connect again on Overview.`
    : 'Analytics is not connected. Connect Google on Overview with the account that owns the robertcgregory.com property.'
}

export function viewGa4(row: SeoRow, env: Record<string, string | undefined> = {}) {
  const summary = (row.health as { ga4?: Record<string, any> } | null)?.ga4 ?? null
  const m = row.desk.ga4Metrics
  const daily: { sessions?: number }[] = Array.isArray(summary?.daily) ? summary!.daily : []
  const pulledAt = m?.importedAt || summary?.importedAt || null
  const sessions28 = typeof summary?.totals?.sessions === 'number' ? summary.totals.sessions : m?.totals?.sessions ?? 0
  const organic = Array.isArray(summary?.channels) ? summary!.channels.find((c: { channel: string }) => /organic search/i.test(c.channel)) : null
  return {
    workspaceId: SEO_WORKSPACE,
    connected: Boolean(row.connected && row.ga4PropertyId),
    source: m ? 'ga4_api' : null,
    importedAt: pulledAt,
    days: DAYS,
    dateRangeLabel: RANGE,
    pullStatus: (row.desk.pullStatus as { ga4?: unknown } | null)?.ga4 ?? null,
    label: m ? `Landing pages from Google Analytics 4. Window: last ${DAYS} days.` : row.ga4PropertyId ? 'Analytics is connected. Run a pull.' : ga4NotConnected(env),
    totals: m?.totals || { landings: 0, sessions: 0, users: 0 },
    rows: m?.rows || [],
    summary: summary?.totals && summary?.previous ? summary : null,
    organicChannelSessions: organic?.sessions ?? null,
    allTrafficSessions: summary?.totals?.sessions ?? null,
    windows: {
      days7: { sessions: daily.slice(-7).reduce((s, d) => s + (Number(d.sessions) || 0), 0), label: 'Last 7 complete days ending yesterday', pulledAt },
      days28: { sessions: sessions28, label: 'Last 28 complete days ending yesterday', pulledAt },
    },
  }
}

export function viewAudit(row: SeoRow) {
  return { workspaceId: SEO_WORKSPACE, report: row.auditReport, lastPsi: row.psi.lastPsi, config: workspaceBundle(row).config }
}

/**
 * ?view=geo: the GEO/AEO additions measured on the public site (read-only GETs of /llms.txt,
 * /llms-full.txt, /index.md, /robots.txt, /sitemap.xml and the home page) plus Search Console
 * freshness. robertcgregory.com is a person's site, not a storefront: LocalBusiness does not apply.
 */
export async function viewGeo(row: SeoRow, deps: SeoDeps) {
  const facts = await measureSeoSite(SEO_ORIGIN, { fetch: deps.fetchImpl }).catch(() => ({ origin: SEO_ORIGIN, skipped: 'I could not reach the site just now.' }))
  return { geo: { facts, local: false, nap: null, searchConsole: { connected: Boolean(row.connected && row.siteUrl), lastPulledAt: (row.snapshot?.importedAt as string) || null } } }
}

export function viewAiVisibility() {
  return { workspaceId: SEO_WORKSPACE, aiVisibility: emptyAiVisibilityState() }
}

// ------------------------------------------------------------------------------ technical + tickets

export function technicalView(row: SeoRow, extra: { error?: string | null } = {}) {
  return { overview: row.auditOverview, report: row.auditReport, lastPsi: row.psi.lastPsi, dfsConfigured: false, task: null, progress: null, error: extra.error || null }
}

export async function runTechnicalCrawl(q: Query, deps: SeoDeps, maxPages?: number) {
  const before = await getSeoRow(q)
  const out = await runSeoCrawl({ maxPages, fetchImpl: deps.fetchImpl, previous: before.auditOverview as SiteAuditOverview | null, now: deps.now?.() })
  await saveSeoJson(q, 'audit_overview', out.overview)
  await saveSeoJson(q, 'audit_report', out.report)
  return technicalView(await getSeoRow(q))
}

export async function sampleSeoPsi(q: Query, deps: SeoDeps, path: unknown) {
  const row = await getSeoRow(q)
  const raw = typeof path === 'string' && path.trim() ? path.trim() : '/'
  const candidate = /^https?:\/\//i.test(raw) ? raw : `${SEO_ORIGIN}${raw.startsWith('/') ? raw : `/${raw}`}`
  const url = isSeoSiteUrl(candidate) ? candidate : `${SEO_ORIGIN}/`
  // Through Business Rocket there is no Google token here, so PageSpeed only runs with its own key.
  const viaBr = seoThroughBr(deps.env)
  const accessToken = row.connected && !viaBr ? await seoAccessToken(q, deps).catch(() => null) : null
  const out = await samplePageSpeed({ url, state: row.psi, accessToken, authMissing: viaBr ? PSI_AUTH_MISSING_BR : undefined, env: deps.env, fetchImpl: deps.fetchImpl, now: deps.now?.() })
  await saveSeoJson(q, 'psi', { lastPsi: out.lastPsi, quotaBlockedUntil: out.quotaBlockedUntil })
  return { lastPsi: out.lastPsi, skippedCall: out.skippedCall }
}

export function engineView(row: SeoRow) {
  return { engine: row.engine, hasGsc: Boolean(row.siteUrl && row.snapshot), hasAudit: Boolean(row.auditOverview), hasQueryPages: Boolean(row.snapshot?.queryPages?.length) }
}

type Ticket = { id: string; status: string; title: string; proposedFix: string; url: string; createdAt?: string }

/** Draft fix tickets from the last crawl and Search Console pull. Drafts only: I approve each one, and I make the change on the site myself. */
export async function runSeoEngine(q: Query, deps: SeoDeps) {
  const row = await getSeoRow(q)
  const now = (deps.now?.() || new Date()).toISOString()
  const rows = filteredRows(row)
  const queryPages = (row.snapshot?.queryPages || []) as Parameters<typeof joinQueryPageRows>[1]
  const byId = new Map<string, Ticket>(((row.engine?.fixTickets || []) as Ticket[]).map((t) => [t.id, t]))
  for (const t of (row.auditOverview ? fixTicketsFromAudit(row.auditOverview as SiteAuditOverview, { now }) : []) as unknown as Ticket[]) {
    const old = byId.get(t.id)
    byId.set(t.id, old ? { ...old, title: t.title, proposedFix: t.proposedFix, url: t.url } : t)
  }
  const fixTickets = [...byId.values()].sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''))).slice(0, 200)
  const engine = {
    refreshedAt: now,
    cannibalization: queryPages.length ? detectCannibalization(joinQueryPageRows(rows, queryPages)) : [],
    clusters: clusterKeywords(rows.slice().sort((a, b) => b.impressions - a.impressions).slice(0, 80).map((r) => ({ keyword: r.query, volume: r.impressions }))),
    fixTickets,
    lastReport: buildClientReport({
      workspaceId: SEO_WORKSPACE,
      period: `Last ${row.snapshot?.days || DAYS} days`,
      gscTotals: { clicks: rows.reduce((s, r) => s + r.clicks, 0), impressions: rows.reduce((s, r) => s + r.impressions, 0) },
      currentRanks: rows.map((r) => ({ query: r.query, position: r.position })),
      previousRanks: (row.snapshot?.previous?.rows || []) as { query: string; position: number }[],
      auditsOpen: fixTickets.filter((t) => t.status === 'open').length,
      now,
    }),
  }
  await saveSeoJson(q, 'engine', engine)
  return engine
}

export async function setSeoFixStatus(q: Query, id: string, status: string) {
  if (!['open', 'approved', 'applied', 'dismissed'].includes(status)) throw new Error('Unknown fix status.')
  const row = await getSeoRow(q)
  const engine = row.engine || { fixTickets: [] }
  const tickets: Ticket[] = Array.isArray(engine.fixTickets) ? engine.fixTickets : []
  if (!tickets.some((t) => t.id === id)) throw new Error('That fix ticket is not on the list any more. Reload the desk.')
  const next = { ...engine, fixTickets: tickets.map((t) => (t.id === id ? { ...t, status } : t)) }
  await saveSeoJson(q, 'engine', next)
  return next
}

// ----------------------------------------------------------------------------- workspace actions

export const SEO_WORKSPACE_ACTIONS = [
  'save_settings', 'pull_gsc', 'pull_ga4', 'check_health', 'import_gsc_csv', 'refresh_backlinks', 'seed_competitors_from_poll', 'add_competitor',
  'remove_competitor', 'snapshot_competitors', 'upsert_outreach', 'propose_content', 'plan_content', 'clear_ideas', 'draft_to_social',
  'buyer_questions_save', 'buyer_questions_run',
] as const

const host = (domain: unknown) => String(domain || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '')
const keyPath = (v: unknown) => {
  const s = String(v || '').trim()
  if (!s) return ''
  if (/^https?:\/\//i.test(s)) return isSeoSiteUrl(s) ? new URL(s).pathname : ''
  return s.startsWith('/') ? s : `/${s}`
}

export async function seoWorkspaceAction(q: Query, deps: SeoDeps, action: string, payload: Record<string, any>): Promise<Record<string, unknown>> {
  const row = await getSeoRow(q)
  const desk = row.desk
  const stamp = () => (deps.now?.() || new Date()).toISOString()
  const save = () => saveSeoJson(q, 'desk', desk)
  switch (action) {
    case 'save_settings': {
      if (Array.isArray(payload.moneyUrls)) desk.moneyUrls = [...new Set(payload.moneyUrls.map(keyPath).filter(Boolean))].slice(0, 40) as string[]
      if (Array.isArray(payload.queryExclusions)) desk.queryExclusions = payload.queryExclusions.map((s: unknown) => String(s).trim()).filter(Boolean).slice(0, 200)
      await save()
      return { ok: true, config: workspaceBundle(await getSeoRow(q)).config }
    }
    case 'check_health':
      await runSeoHealth(q, deps)
      return { ok: true, health: (await getSeoRow(q)).health }
    case 'pull_gsc':
      await pullSeoSnapshot(q, deps)
      return { ok: true }
    case 'pull_ga4': {
      if (!row.ga4PropertyId) return { error: ga4NotConnected(deps.env) }
      await runSeoHealth(q, deps)
      const pages: { page?: string; sessions?: number }[] = ((await getSeoRow(q)).health as { ga4?: { pages?: [] } } | null)?.ga4?.pages || []
      const at = stamp()
      const sessions = pages.reduce((s, p) => s + (p.sessions || 0), 0)
      desk.ga4Metrics = { importedAt: at, source: 'ga4_api', rows: pages.map((p) => ({ path: p.page || '/', sessions: p.sessions || 0, users: p.sessions || 0 })), totals: { landings: pages.length, sessions, users: sessions } }
      desk.pullStatus = { ...(desk.pullStatus || {}), ga4: { status: 'done', startedAt: at, finishedAt: at, days: DAYS } }
      await save()
      return { ok: true, ga4Metrics: desk.ga4Metrics }
    }
    case 'add_competitor': {
      const domain = host(payload.domain)
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain)) return { error: 'Type a domain like example.com.' }
      if (desk.competitors.some((c) => c.domain === domain)) return { error: 'That site is already on the list.' }
      const competitor = { id: newId(), domain, notes: String(payload.notes || '').slice(0, 500), createdAt: stamp() }
      desk.competitors = [...desk.competitors, competitor].slice(0, 25)
      await save()
      return { ok: true, competitor }
    }
    case 'remove_competitor':
      desk.competitors = desk.competitors.filter((c) => c.id !== payload.id)
      desk.snapshots = desk.snapshots.filter((s) => s.competitorId !== payload.id)
      await save()
      return { ok: true }
    // The shared screen asks for a seed when the list is empty. This desk never looks sites up for me.
    case 'seed_competitors_from_poll':
      return { ok: true, added: 0, shareOfVoice: [] }
    case 'snapshot_competitors':
      return { error: 'This desk only reads robertcgregory.com, so it does not fetch other sites. I keep the watchlist and notes by hand.' }
    case 'refresh_backlinks':
      return { error: `Backlink lookups are a paid service. ${SEO_PAID_OFF}` }
    case 'import_gsc_csv':
      return { error: 'CSV import is not on this desk. Pull Search Console from Overview instead.' }
    case 'draft_to_social':
      return { error: 'Sending an idea to Social is not on this desk yet. I write the post on the Social desk.' }
    case 'buyer_questions_save':
    case 'buyer_questions_run':
      return { error: `Asking AI assistants buyer questions is a paid service. ${SEO_PAID_OFF}` }
    case 'upsert_outreach': {
      const at = stamp()
      const clean = { prospect: String(payload.prospect || '').slice(0, 200), assetUrl: String(payload.assetUrl || '/').slice(0, 400), channel: String(payload.channel || 'partner').slice(0, 40), status: String(payload.status || 'prospect').slice(0, 40), liveUrl: payload.liveUrl ? String(payload.liveUrl).slice(0, 400) : null, notes: String(payload.notes || '').slice(0, 1000) }
      if (payload.id) desk.outreach = desk.outreach.map((t) => (t.id === payload.id ? { ...t, ...Object.fromEntries(Object.entries(clean).filter(([k]) => k in payload)), updatedAt: at } : t))
      else desk.outreach = [{ id: newId(), ...clean, updatedAt: at }, ...desk.outreach].slice(0, 200)
      await save()
      return { ok: true, outreach: desk.outreach }
    }
    case 'propose_content': {
      const at = stamp()
      const seeds: string[] = Array.isArray(payload.brandPillars) ? payload.brandPillars.map((s: unknown) => String(s).trim()).filter(Boolean) : []
      // Ideas come only from my brand kit pillars or from real Search Console rows. Nothing is invented.
      const ideas = seeds.length
        ? seeds.map((query) => ({ id: newId(), query, impressions: 0, clicks: 0, position: 0, reason: 'From a brand kit SEO pillar', status: 'idea', createdAt: at }))
        : filteredRows(row).filter((r) => r.impressions >= 20 && r.position > 8 && r.position <= 40).slice(0, 25)
            .map((r) => ({ id: newId(), query: r.query, impressions: r.impressions, clicks: r.clicks, position: r.position, reason: 'Search Console: people see the site for this, but it ranks mid-pack', status: 'idea', createdAt: at }))
      desk.ideas = [...ideas, ...desk.ideas].slice(0, 100)
      await save()
      return { ok: true, ideas }
    }
    case 'plan_content': {
      const idea = desk.ideas.find((i) => i.id === payload.id)
      if (!idea) return { error: 'idea not found' }
      idea.status = 'planned'
      idea.calendarSlug = 'blog'
      await save()
      return { ok: true, idea }
    }
    case 'clear_ideas':
      desk.ideas = []
      await save()
      return { ok: true, ideas: [] }
    default:
      return { error: `Unknown desk action: ${action}` }
  }
}
