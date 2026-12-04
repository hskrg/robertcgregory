/**
 * RCG Marketing scorecard (PLAT-871 line 9): goals against what actually happened, for the one RCG
 * org. The screen and the scoring are the shared @hskrg/marketing-ops-staff ones the other brands
 * use; this file is RCG's side of it, like Business Rocket's web/lib/marketing/goals-store.ts and
 * scorecard-actuals.ts:
 *   - goals: the package defaults for 'rcg', plus the targets I changed (rcg.marketing_goals, which
 *     comes with db/plat-871-rcg-marketing-goals.sql; until then the defaults show and Save says
 *     what is missing);
 *   - actuals: read from what RCG already stores. Nothing is fetched from Google here: the SEO
 *     numbers are the last pull saved by the SEO desk or the weekly SEO job. A number RCG does not
 *     measure is null ("not measured"), never 0.
 */
import { defaultGoalsForOrg, mergeGoals, type MarketingActual, type MarketingGoal } from '@hskrg/marketing-ops-staff'
import { BLOG_TABLE } from '../data/blog'
import { RCG_WORKSPACE, str, type Query } from '../data/query'
import { getSeoRow, seoReadiness, type SeoRow } from '../seo/store'

export const RCG_SCORECARD_ORG = 'rcg'
export const GOALS_TABLE = 'rcg.marketing_goals'
export const GOALS_MIGRATION_FILE = 'db/plat-871-rcg-marketing-goals.sql'
export type GoalsReadiness = { ready: boolean; missing: string[] }

/** Is the goals table there, and can this role use it? Never throws. */
export async function goalsReadiness(q: Query | null): Promise<GoalsReadiness> {
  if (!q) return { ready: false, missing: ['RCG_DATABASE_URL is not set on this deploy, so RCG Staff has no database.'] }
  try {
    const present = (await q(`select to_regclass($1) is not null as present`, [GOALS_TABLE])).rows[0]?.present === true
    if (!present) return { ready: false, missing: [`The table ${GOALS_TABLE} does not exist yet. It comes with the migration ${GOALS_MIGRATION_FILE}.`] }
    const r = (await q(`select has_table_privilege($1, 'select') as s, has_table_privilege($1, 'insert') as i, has_table_privilege($1, 'update') as u`, [GOALS_TABLE])).rows[0] || {}
    const lacking = [r.s === true ? '' : 'select', r.i === true ? '' : 'insert', r.u === true ? '' : 'update'].filter(Boolean)
    if (lacking.length) return { ready: false, missing: [`rcg_staff cannot ${lacking.join(', ')} on ${GOALS_TABLE}. The grant is in ${GOALS_MIGRATION_FILE}.`] }
    return { ready: true, missing: [] }
  } catch {
    return { ready: false, missing: ['The RCG database did not answer. Try again in a minute.'] }
  }
}

export async function loadGoalOverrides(q: Query): Promise<MarketingGoal[]> {
  const raw = (await q(`select goals from ${GOALS_TABLE} where org_id = $1 and workspace_id = $2`, [RCG_SCORECARD_ORG, RCG_WORKSPACE])).rows[0]?.goals
  return Array.isArray(raw) ? (raw as MarketingGoal[]) : []
}

/** Keeps only goals the scorecard knows (same KPI and period as a default), with a sane target. */
export function cleanGoals(input: unknown): MarketingGoal[] | null {
  if (!Array.isArray(input) || input.length > 60) return null
  const defaults = defaultGoalsForOrg(RCG_SCORECARD_ORG)
  const out: MarketingGoal[] = []
  for (const g of input as Partial<MarketingGoal>[]) {
    const base = defaults.find((d) => d.kpiId === g?.kpiId && d.period === g?.period)
    const target = Number(g?.target)
    if (!base || !Number.isFinite(target) || target < 0 || target > 10_000_000) return null
    out.push({ ...base, target })
  }
  return out
}

export async function saveGoalOverrides(q: Query, goals: MarketingGoal[], by: string): Promise<void> {
  await q(
    `insert into ${GOALS_TABLE} (org_id, workspace_id, goals, updated_by) values ($1, $2, $3::jsonb, $4)
     on conflict (org_id) do update set goals = excluded.goals, updated_by = excluded.updated_by, updated_at = now()`,
    [RCG_SCORECARD_ORG, RCG_WORKSPACE, JSON.stringify(goals), by],
  )
}

/** The goals in force: defaults, with my saved targets on top when the table is there. */
export async function resolvedGoals(q: Query | null, ready: boolean): Promise<MarketingGoal[]> {
  const overrides = ready && q ? await loadGoalOverrides(q).catch(() => []) : []
  return mergeGoals(defaultGoalsForOrg(RCG_SCORECARD_ORG), overrides)
}

const SNAPSHOT_WEEKS = 4
type GscRow = { clicks?: number; impressions?: number; position?: number }

/** SEO cells from the saved desk row. Pure. */
export function seoActuals(row: SeoRow | null, asOf: string, whyNot = 'The SEO desk has no saved state yet.'): MarketingActual[] {
  const none = (kpiId: MarketingActual['kpiId'], period: MarketingActual['period'], note: string): MarketingActual => ({ kpiId, period, value: null, asOf, note })
  const out: MarketingActual[] = []
  const health = row?.health as { checkedAt?: string; alerts?: unknown[] } | null | undefined
  out.push(health && Array.isArray(health.alerts) ? { kpiId: 'seo.health_open', period: 'daily', value: health.alerts.length, asOf: health.checkedAt || asOf } : none('seo.health_open', 'daily', row ? 'No SEO health run is saved yet.' : whyNot))
  const snap = row?.snapshot as { importedAt?: string; rows?: GscRow[] } | null | undefined
  if (snap && Array.isArray(snap.rows)) {
    const at = snap.importedAt || asOf
    const sum = (k: 'clicks' | 'impressions') => snap.rows!.reduce((n, r) => n + (Number(r[k]) || 0), 0)
    const note = 'Weekly average of the last 28-day Search Console pull.'
    out.push({ kpiId: 'seo.organic_clicks', period: 'weekly', value: Math.round(sum('clicks') / SNAPSHOT_WEEKS), asOf: at, note })
    out.push({ kpiId: 'seo.organic_impressions', period: 'weekly', value: Math.round(sum('impressions') / SNAPSHOT_WEEKS), asOf: at, note })
    out.push({ kpiId: 'seo.top10_keywords', period: 'weekly', value: snap.rows.filter((r) => Number(r.position) > 0 && Number(r.position) <= 10).length, asOf: at, note: 'Queries in the top 10 in the last 28-day pull.' })
  } else {
    const note = row ? (row.connected && row.siteUrl ? 'Search Console is connected but nothing is pulled yet.' : 'Search Console is not connected.') : whyNot
    out.push(none('seo.organic_clicks', 'weekly', note), none('seo.organic_impressions', 'weekly', note), none('seo.top10_keywords', 'weekly', note))
  }
  const ga4 = (row?.health as { ga4?: { importedAt?: string; totals?: { sessions?: unknown } } } | null | undefined)?.ga4
  const sessions = typeof ga4?.totals?.sessions === 'number' ? ga4.totals.sessions : row?.desk.ga4Metrics?.totals?.sessions
  out.push(typeof sessions === 'number' ? { kpiId: 'seo.organic_sessions', period: 'weekly', value: Math.round(sessions / SNAPSHOT_WEEKS), asOf: ga4?.importedAt || row?.desk.ga4Metrics?.importedAt || asOf, note: 'Weekly average of the last 28-day Analytics pull (all sessions).' } : none('seo.organic_sessions', 'weekly', row ? 'Analytics is not pulled yet.' : whyNot))
  const notMeasured = 'Not measured on RCG yet.'
  out.push(none('seo.money_urls_indexed_pct', 'weekly', notMeasured), none('seo.keyword_briefs', 'weekly', notMeasured), none('seo.fixes_applied', 'weekly', notMeasured), none('seo.referring_domains', 'monthly', notMeasured), none('seo.backlink_wins', 'monthly', notMeasured))
  return out
}

async function countOrNull(q: Query, sql: string, params: unknown[]): Promise<number | null> {
  try {
    const n = Number((await q(sql, params)).rows[0]?.n)
    return Number.isFinite(n) ? n : null
  } catch {
    return null
  }
}

/** Every cell RCG can fill, read live. Never throws: a source that cannot be read is null with the reason. */
export async function rcgScorecardActuals(q: Query | null, now: Date = new Date()): Promise<MarketingActual[]> {
  const asOf = now.toISOString()
  if (!q) return seoActuals(null, asOf, 'RCG Staff has no database on this deploy.')
  const seoReady = await seoReadiness(q)
  const row = seoReady.ready ? await getSeoRow(q).catch(() => null) : null
  const out = seoActuals(row, asOf, seoReady.ready ? 'I could not read the SEO desk state.' : str(seoReady.missing[0]))
  const cell = (kpiId: MarketingActual['kpiId'], period: MarketingActual['period'], value: number | null, what: string): MarketingActual => ({ kpiId, period, value, asOf, ...(value == null ? { note: `I could not read ${what}.` } : {}) })
  const blog = (days: number) => countOrNull(q, `select count(*)::int as n from ${BLOG_TABLE} where removed_at is null and (active or (scheduled_at is not null and scheduled_at <= now())) and coalesce(published_at, scheduled_at) >= now() - make_interval(days => $1::int)`, [days])
  const social = (days: number) => countOrNull(q, `select count(*)::int as n from rcg.social_posts where status = 'published' and published_at >= now() - make_interval(days => $1::int)`, [days])
  const [b7, b30, s7, s30] = await Promise.all([blog(7), blog(30), social(7), social(30)])
  out.push(cell('seo.posts_published', 'weekly', b7, 'the blog posts'), cell('seo.posts_published', 'monthly', b30, 'the blog posts'))
  out.push(cell('social.posts_published', 'weekly', s7, 'the social posts'), cell('social.posts_published', 'monthly', s30, 'the social posts'))
  return out
}
