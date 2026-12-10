/**
 * PLAT-1097: RCG SEO fix tickets as rows in rcg.seo_changes (db/plat-1097-rcg-seo-changes.sql), the same model as
 * Business Rocket's seo_changes (PLAT-1070): one row per change, bound to an exact version hash, every write one
 * guarded UPDATE on one row (WHERE id AND state AND version_hash), so a background run can never revert another's
 * write. The engine (lib/staff/seo/desk.ts runSeoEngine) keeps proposing tickets in rcg.seo_workspace.engine; this
 * store syncs them into rows. rcg_staff has no DELETE: a row leaves by dismissed / undone / failed.
 *
 * The table is created by the migration, never by the app. Until it exists seoChangesReady is false and the
 * seo-apply and seo-pr-lane crons answer { ready: false } and change nothing.
 */
import { createHash, randomUUID } from 'node:crypto'
import type { SeoChange, SeoChangeKind } from '@hskrg/seo/preflight'
import { iso, str, type Query, type Row } from '../data/query'
import { SEO_ORIGIN, SEO_WORKSPACE } from './site'

export const SEO_CHANGES_TABLE = 'rcg.seo_changes'
export const SEO_CHANGES_MIGRATION = 'db/plat-1097-rcg-seo-changes.sql'
export const SEO_SITE_ID = 'rcg'

export const sha256 = (s: string) => createHash('sha256').update(s).digest('hex')

/** Is rcg.seo_changes there and writable by this role? Never throws. */
export async function seoChangesReady(q: Query | null): Promise<{ ready: boolean; missing: string[] }> {
  if (!q) return { ready: false, missing: ['RCG_DATABASE_URL is not set on this deploy.'] }
  try {
    const present = (await q(`select to_regclass($1) is not null as present`, [SEO_CHANGES_TABLE])).rows[0]?.present === true
    if (!present) return { ready: false, missing: [`The table ${SEO_CHANGES_TABLE} does not exist yet. It comes with ${SEO_CHANGES_MIGRATION}.`] }
    const r = (await q(`select has_table_privilege($1, 'select') and has_table_privilege($1, 'insert') and has_table_privilege($1, 'update') as ok`, [SEO_CHANGES_TABLE])).rows[0]
    if (r?.ok !== true) return { ready: false, missing: [`This role cannot select, insert and update ${SEO_CHANGES_TABLE}. The grant is in ${SEO_CHANGES_MIGRATION}.`] }
    return { ready: true, missing: [] }
  } catch {
    return { ready: false, missing: ['The RCG database did not answer.'] }
  }
}

export type SeoTicket = {
  id: string
  issueId: string
  url: string
  title?: string
  proposedFix?: string
  proposedValue?: string
  field?: string
  href?: string
  finalUrl?: string
  anchor?: string
  primaryQuery?: string
  status?: string
  createdAt?: string
  [k: string]: unknown
}

export type SeoChangeRow = {
  id: string
  ticket_id: string
  site_id: string
  url: string
  object_type: string
  object_id: string
  kind: string
  field: string
  before_value: string | null
  after_value: string | null
  before_hash: string
  version_hash: string
  lane: string
  state: string
  preflight_record: Record<string, unknown> | null
  qa_result: Record<string, unknown> | null
  system_fix_card: string | null
  before_content: string | null
  written_hash: string | null
  ticket: SeoTicket
  apply_record: Record<string, any> | null
  applied_at: string | null
  verified_at: string | null
  pr_url: string | null
  pr_number: number | null
  pr_branch: string | null
  pr_head_sha: string | null
  pr_base_sha: string | null
  pr_preflight_record: Record<string, unknown> | null
  merge_sha: string | null
  merged_at: string | null
  deployed_at: string | null
  verify_attempts: Array<{ n: number; at: string; ok: boolean; detail: string }>
  revert_pr_url: string | null
  updated_at: string | null
}

const COLS = `id, ticket_id, site_id, url, object_type, object_id, kind, field, before_value, after_value, before_hash, version_hash, lane, state,
  preflight_record, qa_result, system_fix_card, before_content, written_hash, ticket, apply_record, applied_at, verified_at,
  pr_url, pr_number, pr_branch, pr_head_sha, pr_base_sha, pr_preflight_record, merge_sha, merged_at, deployed_at, verify_attempts,
  revert_pr_url, updated_at`

function toRow(r: Row): SeoChangeRow {
  const obj = (v: unknown) => (v && typeof v === 'object' ? (v as Record<string, any>) : null)
  return {
    id: str(r.id),
    ticket_id: str(r.ticket_id),
    site_id: str(r.site_id),
    url: str(r.url),
    object_type: str(r.object_type),
    object_id: str(r.object_id),
    kind: str(r.kind),
    field: str(r.field),
    before_value: r.before_value == null ? null : str(r.before_value),
    after_value: r.after_value == null ? null : str(r.after_value),
    before_hash: str(r.before_hash),
    version_hash: str(r.version_hash),
    lane: str(r.lane),
    state: str(r.state),
    preflight_record: obj(r.preflight_record),
    qa_result: obj(r.qa_result),
    system_fix_card: r.system_fix_card == null ? null : str(r.system_fix_card),
    before_content: r.before_content == null ? null : str(r.before_content),
    written_hash: r.written_hash == null ? null : str(r.written_hash),
    ticket: (obj(r.ticket) || {}) as SeoTicket,
    apply_record: obj(r.apply_record),
    applied_at: iso(r.applied_at),
    verified_at: iso(r.verified_at),
    pr_url: r.pr_url == null ? null : str(r.pr_url),
    pr_number: r.pr_number == null ? null : Number(r.pr_number),
    pr_branch: r.pr_branch == null ? null : str(r.pr_branch),
    pr_head_sha: r.pr_head_sha == null ? null : str(r.pr_head_sha),
    pr_base_sha: r.pr_base_sha == null ? null : str(r.pr_base_sha),
    pr_preflight_record: obj(r.pr_preflight_record),
    merge_sha: r.merge_sha == null ? null : str(r.merge_sha),
    merged_at: iso(r.merged_at),
    deployed_at: iso(r.deployed_at),
    verify_attempts: Array.isArray(r.verify_attempts) ? (r.verify_attempts as SeoChangeRow['verify_attempts']) : [],
    revert_pr_url: r.revert_pr_url == null ? null : str(r.revert_pr_url),
    updated_at: iso(r.updated_at),
  }
}

/** The page fields the desk writes, and the crawl issues each one fixes. */
export const SEO_FIELDS = ['title', 'meta_description', 'canonical', 'h1'] as const
export type SeoField = (typeof SEO_FIELDS)[number]
const FIELD_OF_ISSUE: Record<string, SeoField> = {
  title_missing: 'title',
  title_too_long: 'title',
  title_too_short: 'title',
  duplicate_title: 'title',
  meta_description_missing: 'meta_description',
  meta_description_too_long: 'meta_description',
  meta_description_too_short: 'meta_description',
  duplicate_meta_description: 'meta_description',
  canonical_missing: 'canonical',
  duplicate_without_canonical: 'canonical',
  h1_missing: 'h1',
}
export const isSeoField = (v: unknown): v is SeoField => typeof v === 'string' && (SEO_FIELDS as readonly string[]).includes(v)
export function seoFieldForTicket(t: Pick<SeoTicket, 'issueId' | 'field'>): SeoField | null {
  if (isSeoField(t.field)) return t.field
  return FIELD_OF_ISSUE[str(t.issueId)] ?? null
}
/** A link swap in a post body (the linked URL redirects; link to its final URL). */
export const isLinkSwap = (t: Pick<SeoTicket, 'issueId' | 'href' | 'finalUrl'>) => t.issueId === 'links_to_redirect' && Boolean(t.href && t.finalUrl)

export function seoChangeKindFor(field: string): SeoChangeKind {
  if (field === 'title' || field === 'meta_description') return 'meta'
  if (field === 'canonical') return 'canonical'
  if (field === 'h1') return 'h1'
  return 'internal_link'
}

/** Which lane a URL's change goes to: a /blog/<slug> post (DB, direct), an app page in the edit map (PR), or none. */
export function laneForUrl(url: string, prPaths: ReadonlySet<string>): 'direct' | 'pr' | '' {
  let path = ''
  try {
    const u = new URL(url, SEO_ORIGIN)
    if (u.origin !== SEO_ORIGIN && u.origin !== SEO_ORIGIN.replace('://', '://www.')) return ''
    path = u.pathname.replace(/\/+$/, '') || '/'
  } catch {
    return ''
  }
  if (/^\/blog\/[a-z0-9-]{1,100}$/.test(path)) return 'direct'
  return prPaths.has(path) ? 'pr' : ''
}

/** The version hash of a proposal (before it is planned on the live page): the ticket's evidence plus its value. */
export function proposalVersionHash(t: SeoTicket): { versionHash: string; beforeHash: string } {
  const beforeHash = sha256(JSON.stringify({ ticket: t.id, issueId: t.issueId, url: t.url, href: t.href ?? null, finalUrl: t.finalUrl ?? null, anchor: t.anchor ?? null }))
  const versionHash = sha256(JSON.stringify(['seo-change-v2', SEO_SITE_ID, 'page', t.url, t.issueId, beforeHash, sha256(str(t.proposedValue ?? t.proposedFix ?? ''))]))
  return { versionHash, beforeHash }
}

/**
 * Sync the engine's open tickets into rows: insert new ones as proposed (one row per ticket), refresh rows that are
 * still proposed, and dismiss proposed rows whose ticket left the engine. Rows in any other state are never touched.
 */
export async function syncProposals(q: Query, tickets: readonly SeoTicket[], prPaths: ReadonlySet<string>): Promise<{ inserted: number; dismissed: number }> {
  let inserted = 0
  const live = tickets.filter((t) => t && t.id && t.status !== 'dismissed')
  for (const t of live) {
    const { versionHash, beforeHash } = proposalVersionHash(t)
    const lane = laneForUrl(t.url, prPaths)
    const field = seoFieldForTicket(t) || (isLinkSwap(t) ? 'content' : '')
    const r = await q(
      `insert into ${SEO_CHANGES_TABLE} (id, workspace_id, ticket_id, site_id, url, object_type, object_id, kind, field, before_hash, version_hash, lane, state, ticket)
       values ($1, $2, $3, $4, $5, 'page', $5, $6, $7, $8, $9, $10, 'proposed', $11::jsonb)
       on conflict do nothing returning id`,
      [`sc_${randomUUID()}`, SEO_WORKSPACE, t.id, SEO_SITE_ID, t.url, t.issueId, field, beforeHash, versionHash, lane, JSON.stringify(t)],
    )
    if (r.rows.length) inserted++
    else await q(`update ${SEO_CHANGES_TABLE} set ticket = $2::jsonb, updated_at = now() where ticket_id = $1 and state = 'proposed'`, [t.id, JSON.stringify(t)])
  }
  const ids = live.map((t) => t.id)
  const d = await q(`update ${SEO_CHANGES_TABLE} set state = 'dismissed', updated_at = now() where state = 'proposed' and not (ticket_id = any($1::text[])) returning id`, [ids])
  return { inserted, dismissed: d.rows.length }
}

export async function listChanges(q: Query, lane: string, states: readonly string[], limit = 50): Promise<SeoChangeRow[]> {
  const r = await q(`select ${COLS} from ${SEO_CHANGES_TABLE} where lane = $1 and state = any($2::text[]) order by updated_at, id limit $3`, [lane, [...states], limit])
  return r.rows.map(toRow)
}

export async function listRevertRows(q: Query, limit = 20): Promise<SeoChangeRow[]> {
  const r = await q(`select ${COLS} from ${SEO_CHANGES_TABLE} where lane = 'pr' and state = 'failed' and revert_pr_url is not null order by updated_at, id limit $1`, [limit])
  return r.rows.map(toRow)
}

export async function getChange(q: Query, id: string): Promise<SeoChangeRow | null> {
  const r = await q(`select ${COLS} from ${SEO_CHANGES_TABLE} where id = $1`, [id])
  return r.rows[0] ? toRow(r.rows[0]) : null
}

const JSON_COLS = new Set(['preflight_record', 'qa_result', 'apply_record', 'pr_preflight_record', 'verify_attempts', 'ticket'])
const TIME_COLS = new Set(['claimed_at', 'applied_at', 'verified_at', 'undone_at', 'merged_at', 'deployed_at'])
const PATCH_COLS = new Set([
  'state', 'version_hash', 'before_hash', 'before_value', 'after_value', 'object_type', 'object_id', 'field', 'url', 'lane', 'system_fix_card',
  'before_content', 'written_hash', 'pr_url', 'pr_number', 'pr_branch', 'pr_head_sha', 'pr_base_sha', 'merge_sha', 'revert_pr_url',
  ...JSON_COLS, ...TIME_COLS,
])

export type SeoLogEntry = { at: string; by: string; action: string; outcome: string }

/**
 * The one guarded write: WHERE id AND state = guard.from AND version_hash = guard.versionHash (and written_hash when
 * given). A time column set to 'now' is now(). `log` entries are prepended to apply_record.log (kept to 50).
 * Returns false when the guard did not match (the row moved first): nothing was written.
 */
export async function transition(
  q: Query,
  id: string,
  guard: { from: string; versionHash: string; writtenHash?: string },
  patch: Record<string, unknown>,
  log?: SeoLogEntry,
): Promise<boolean> {
  const params: unknown[] = [id, guard.from, guard.versionHash]
  const p = (v: unknown) => {
    params.push(v)
    return `$${params.length}`
  }
  const sets = ['updated_at = now()']
  for (const [k, v] of Object.entries(patch)) {
    if (!PATCH_COLS.has(k) || v === undefined) continue
    if (TIME_COLS.has(k)) sets.push(`${k} = ${v === 'now' ? 'now()' : `${p(v)}::timestamptz`}`)
    else if (JSON_COLS.has(k)) sets.push(`${k} = ${p(v == null ? null : JSON.stringify(v))}::jsonb`)
    else sets.push(`${k} = ${p(v)}`)
  }
  if (log) sets.push(`apply_record = jsonb_set(coalesce(apply_record, '{}'::jsonb), '{log}', (${p(JSON.stringify([log]))}::jsonb || coalesce(apply_record->'log', '[]'::jsonb)) - 50)`)
  let where = 'id = $1 and state = $2 and version_hash = $3'
  if (guard.writtenHash !== undefined) where += ` and written_hash = ${p(guard.writtenHash)}`
  const r = await q(`update ${SEO_CHANGES_TABLE} set ${sets.join(', ')} where ${where} returning id`, params)
  return r.rows.length > 0
}

/** Merge keys into apply_record.auto (no state change; guarded on id and version hash). */
export async function patchAuto(q: Query, id: string, versionHash: string, patch: Record<string, unknown>): Promise<void> {
  await q(
    `update ${SEO_CHANGES_TABLE} set apply_record = jsonb_set(coalesce(apply_record, '{}'::jsonb), '{auto}', coalesce(apply_record->'auto', '{}'::jsonb) || $3::jsonb), updated_at = now()
     where id = $1 and version_hash = $2`,
    [id, versionHash, JSON.stringify(patch)],
  )
}

export const autoOf = (row: Pick<SeoChangeRow, 'apply_record'>): Record<string, any> => (row.apply_record?.auto && typeof row.apply_record.auto === 'object' ? row.apply_record.auto : {})

/** The shared SeoChange of a planned row (null while the row is only a proposal). */
export function seoChangeOfRow(row: SeoChangeRow): SeoChange | null {
  if (row.before_value == null || row.after_value == null || !row.field) return null
  return {
    siteId: row.site_id,
    url: row.url,
    objectType: row.object_type,
    objectId: row.object_id,
    kind: seoChangeKindFor(row.field),
    field: row.field,
    before: row.before_value,
    after: row.after_value,
    liveBeforeHash: row.before_hash,
  }
}

/** Writes made on the site since `since` (every row with an applied_at then or later). */
export async function countAppliesSince(q: Query, since: Date): Promise<number> {
  const r = await q(`select count(*)::int as n from ${SEO_CHANGES_TABLE} where lane = 'direct' and applied_at >= $1`, [since.toISOString()])
  return Number(r.rows[0]?.n || 0)
}

/** True when another write hit the same post since `since`. */
export async function appliedToObjectSince(q: Query, objectId: string, since: Date, exceptId: string): Promise<boolean> {
  const r = await q(`select 1 from ${SEO_CHANGES_TABLE} where object_type = 'rcg_blog_post' and object_id = $1 and id <> $2 and applied_at >= $3 limit 1`, [objectId, exceptId, since.toISOString()])
  return r.rows.length > 0
}
