/**
 * RCG Staff SEO desk store (PLAT-862): one row in rcg.seo_workspace, read and written as rcg_staff
 * (select, insert, update; no delete). The table arrives with db/plat-862-rcg-seo.sql; until then
 * seoReadiness says what is missing and nothing here is called.
 * The sealed refresh token (creds_enc) is only ever read by getSeoSealedToken.
 */
import type { Query, Row } from '../data/query'
import { SEO_KEY_PATHS, SEO_MIGRATION_FILE, SEO_TABLE, SEO_WORKSPACE } from './site'

export type SeoReadiness = { ready: boolean; missing: string[] }

export type SeoDeskExtras = {
  competitors: { id: string; domain: string; notes: string; createdAt: string }[]
  snapshots: { id: string; competitorId: string; capturedAt: string; sitemapUrlCount: number; sample: { url: string; title: string | null }[] }[]
  outreach: Record<string, unknown>[]
  ideas: Record<string, unknown>[]
  ga4Metrics: { importedAt: string; source: string; rows: { path: string; sessions: number; users: number }[]; totals: { landings: number; sessions: number; users: number } } | null
  pullStatus: Record<string, unknown> | null
  moneyUrls: string[]
  queryExclusions: string[]
  /** PLAT-871: 'business-rocket' when I chose to read Google through Business Rocket. Null = my own Google sign-in. */
  googleSource: 'business-rocket' | null
  /**
   * PLAT-1068: Google refused the saved sign-in (invalid_grant or a 401). While set, no Google call is made
   * for this workspace; a successful connect or re-check clears it. `step` is the exact reconnect step.
   */
  googleReconnect: SeoGoogleReconnect | null
}

export type SeoGoogleReconnect = { at: string; status: number; viaBusinessRocket: boolean; step: string }

function reconnectOf(v: unknown): SeoGoogleReconnect | null {
  if (!v || typeof v !== 'object') return null
  const r = v as Record<string, unknown>
  if (typeof r.step !== 'string' || !r.step) return null
  return { at: String(r.at || ''), status: Number(r.status) || 0, viaBusinessRocket: r.viaBusinessRocket === true, step: r.step }
}

export type SeoRow = {
  connected: boolean
  /** Which Google source is active: Business Rocket's connection, my own sign-in, or none. */
  via: 'business-rocket' | 'google' | null
  /** A sealed token from my own Google sign-in is saved (it stays when I switch to Business Rocket). */
  hasDirectToken: boolean
  email: string | null
  siteUrl: string | null
  sites: string[]
  ga4PropertyId: string | null
  connectedBy: string | null
  connectedAt: string | null
  snapshot: Record<string, any> | null
  health: Record<string, any> | null
  auditOverview: Record<string, any> | null
  auditReport: Record<string, any> | null
  engine: Record<string, any> | null
  psi: { lastPsi: Record<string, any> | null; quotaBlockedUntil: string | null }
  desk: SeoDeskExtras
}

const COLUMNS = `google_email, (creds_enc is not null) as connected, (connected_at is not null) as linked, site_url, sites, ga4_property_id, connected_by, connected_at,
  snapshot, health, audit_overview, audit_report, engine, psi, desk`

const JSON_COLUMNS = ['snapshot', 'health', 'audit_overview', 'audit_report', 'engine', 'psi', 'desk'] as const
export type SeoJsonColumn = (typeof JSON_COLUMNS)[number]

/**
 * Is the desk's table there, and can this role use it? Never throws: a database that cannot be
 * reached is reported as missing too. The answer names exactly what to do.
 */
export async function seoReadiness(q: Query | null): Promise<SeoReadiness> {
  if (!q) return { ready: false, missing: ['RCG_DATABASE_URL is not set on this deploy, so RCG Staff has no database.'] }
  try {
    const present = (await q(`select to_regclass($1) is not null as present`, [SEO_TABLE])).rows[0]?.present === true
    if (!present) return { ready: false, missing: [`The table ${SEO_TABLE} does not exist yet. It comes with the migration ${SEO_MIGRATION_FILE}.`] }
    const r = (await q(`select has_table_privilege($1, 'select') as s, has_table_privilege($1, 'insert') as i, has_table_privilege($1, 'update') as u`, [SEO_TABLE])).rows[0] || {}
    const lacking = [r.s === true ? '' : 'select', r.i === true ? '' : 'insert', r.u === true ? '' : 'update'].filter(Boolean)
    if (lacking.length) return { ready: false, missing: [`rcg_staff cannot ${lacking.join(', ')} on ${SEO_TABLE}. The grant is in ${SEO_MIGRATION_FILE}.`] }
    return { ready: true, missing: [] }
  } catch {
    return { ready: false, missing: ['The RCG database did not answer. Try again in a minute.'] }
  }
}

export function emptyDesk(): SeoDeskExtras {
  return { competitors: [], snapshots: [], outreach: [], ideas: [], ga4Metrics: null, pullStatus: null, moneyUrls: [...SEO_KEY_PATHS], queryExclusions: [], googleSource: null, googleReconnect: null }
}

export function normalizeDesk(raw: unknown): SeoDeskExtras {
  const base = emptyDesk()
  if (!raw || typeof raw !== 'object') return base
  const d = raw as Record<string, unknown>
  const list = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : [])
  const texts = (v: unknown) => list<unknown>(v).map((s) => String(s).trim()).filter(Boolean)
  return {
    competitors: list(d.competitors),
    snapshots: list(d.snapshots),
    outreach: list(d.outreach),
    ideas: list(d.ideas),
    ga4Metrics: (d.ga4Metrics as SeoDeskExtras['ga4Metrics']) || null,
    pullStatus: (d.pullStatus as Record<string, unknown>) || null,
    moneyUrls: Array.isArray(d.moneyUrls) && d.moneyUrls.length ? texts(d.moneyUrls) : base.moneyUrls,
    queryExclusions: texts(d.queryExclusions),
    googleSource: d.googleSource === 'business-rocket' ? 'business-rocket' : null,
    googleReconnect: reconnectOf(d.googleReconnect),
  }
}

export function emptySeoRow(): SeoRow {
  return {
    connected: false, via: null, hasDirectToken: false, email: null, siteUrl: null, sites: [], ga4PropertyId: null, connectedBy: null, connectedAt: null,
    snapshot: null, health: null, auditOverview: null, auditReport: null, engine: null,
    psi: { lastPsi: null, quotaBlockedUntil: null }, desk: emptyDesk(),
  }
}

function toRow(r: Row): SeoRow {
  const obj = (v: unknown) => (v && typeof v === 'object' ? (v as Record<string, any>) : null)
  const psi = obj(r.psi)
  const desk = normalizeDesk(r.desk)
  const hasDirectToken = r.connected === true
  // Business Rocket is active only when I chose it and the link was saved; otherwise my own token decides.
  const via = desk.googleSource === 'business-rocket' && r.linked === true ? 'business-rocket' : hasDirectToken ? 'google' : null
  return {
    connected: via !== null,
    via,
    hasDirectToken,
    email: r.google_email ? String(r.google_email) : null,
    siteUrl: r.site_url ? String(r.site_url) : null,
    sites: Array.isArray(r.sites) ? (r.sites as unknown[]).map(String) : [],
    ga4PropertyId: r.ga4_property_id ? String(r.ga4_property_id) : null,
    connectedBy: r.connected_by ? String(r.connected_by) : null,
    connectedAt: r.connected_at ? new Date(String(r.connected_at)).toISOString() : null,
    snapshot: obj(r.snapshot),
    health: obj(r.health),
    auditOverview: obj(r.audit_overview),
    auditReport: obj(r.audit_report),
    engine: obj(r.engine),
    psi: { lastPsi: obj(psi?.lastPsi), quotaBlockedUntil: typeof psi?.quotaBlockedUntil === 'string' ? psi.quotaBlockedUntil : null },
    desk,
  }
}

/** The desk row without the sealed token. An empty desk when nothing was saved yet. */
export async function getSeoRow(q: Query): Promise<SeoRow> {
  const r = (await q(`select ${COLUMNS} from ${SEO_TABLE} where workspace_id = $1`, [SEO_WORKSPACE])).rows[0]
  return r ? toRow(r) : emptySeoRow()
}

/** The sealed refresh token, or null when Search Console is not connected. */
export async function getSeoSealedToken(q: Query): Promise<string | null> {
  const r = (await q(`select creds_enc from ${SEO_TABLE} where workspace_id = $1`, [SEO_WORKSPACE])).rows[0]
  return r?.creds_enc ? String(r.creds_enc) : null
}

/** Save one measured block. Creates the row when the crawl runs before Google is connected. */
export async function saveSeoJson(q: Query, column: SeoJsonColumn, value: unknown): Promise<void> {
  if (!JSON_COLUMNS.includes(column)) throw new Error('Unknown SEO column.')
  await q(
    `insert into ${SEO_TABLE} (workspace_id, ${column}) values ($1, $2::jsonb)
     on conflict (workspace_id) do update set ${column} = excluded.${column}, updated_at = now()`,
    [SEO_WORKSPACE, value == null ? null : JSON.stringify(column === 'desk' ? normalizeDesk(value) : value)],
  )
}

/** A new connect replaces the account, its property and its snapshot. The last health run stays. */
export async function saveSeoConnection(q: Query, input: { email: string | null; sealedToken: string; siteUrl: string | null; sites: string[]; ga4PropertyId: string | null; connectedBy: string }): Promise<void> {
  await q(
    `insert into ${SEO_TABLE} (workspace_id, google_email, creds_enc, site_url, sites, ga4_property_id, connected_by, connected_at, snapshot)
     values ($1, $2, $3, $4, $5::jsonb, $6, $7, now(), null)
     on conflict (workspace_id) do update set
       google_email = excluded.google_email, creds_enc = excluded.creds_enc, site_url = excluded.site_url, sites = excluded.sites,
       ga4_property_id = excluded.ga4_property_id, connected_by = excluded.connected_by, connected_at = now(), snapshot = null, updated_at = now()`,
    [SEO_WORKSPACE, input.email, input.sealedToken, input.siteUrl, JSON.stringify(input.sites), input.ga4PropertyId, input.connectedBy],
  )
}

/**
 * Save what a Google source can see (account, properties, my property) WITHOUT touching the sealed
 * token: used by the Business Rocket link and by a re-check of my own sign-in.
 */
export async function saveSeoLink(q: Query, input: { email: string | null; siteUrl: string | null; sites: string[]; ga4PropertyId: string | null; connectedBy: string }): Promise<void> {
  await q(
    `insert into ${SEO_TABLE} (workspace_id, google_email, site_url, sites, ga4_property_id, connected_by, connected_at, snapshot)
     values ($1, $2, $3, $4::jsonb, $5, $6, now(), null)
     on conflict (workspace_id) do update set
       google_email = excluded.google_email, site_url = excluded.site_url, sites = excluded.sites,
       ga4_property_id = excluded.ga4_property_id, connected_by = excluded.connected_by, connected_at = now(), snapshot = null, updated_at = now()`,
    [SEO_WORKSPACE, input.email, input.siteUrl, JSON.stringify(input.sites), input.ga4PropertyId, input.connectedBy],
  )
}

/** Pick one of the properties Google listed for this account. False when it is not on the list. */
export async function setSeoProperty(q: Query, siteUrl: string): Promise<boolean> {
  const r = await q(
    `update ${SEO_TABLE} set site_url = $2, snapshot = null, updated_at = now() where workspace_id = $1 and sites ? $2 returning workspace_id`,
    [SEO_WORKSPACE, siteUrl],
  )
  return r.rows.length > 0
}

/** Disconnect: an UPDATE (rcg_staff has no DELETE). The token, account, property and pulled numbers go; the crawl and lists stay. */
export async function clearSeoConnection(q: Query): Promise<void> {
  await q(
    `update ${SEO_TABLE} set google_email = null, creds_enc = null, site_url = null, sites = '[]'::jsonb, ga4_property_id = null,
       connected_by = null, connected_at = null, snapshot = null, health = null, updated_at = now() where workspace_id = $1`,
    [SEO_WORKSPACE],
  )
}
