/**
 * PLAT-576: staff_referral_roles reads and writes (db/plat-576-referral-roles.sql). Every row is
 * workspace rob-referrals. No deletes: Archive sets status archived. Until the migration runs,
 * reads answer ready: false and writes say the database step is needed.
 */
import { randomUUID } from 'node:crypto'
import {
  isArchivedReason,
  isLinkKind,
  isProductHandling,
  isRoleDomain,
  isRolePlatform,
  isRoleStatus,
  isRoleType,
  PLATFORM_SPECS,
  type ArchivedReason,
  type ReferralRole,
  type RolePlatform,
  type RoleStatus,
} from '@/lib/roles/catalog'
import type { RoleEdit } from '@/lib/roles/validate'
import { iso, RCG_WORKSPACE, str, type Query, type Row } from './query'

export const ROLES_MIGRATION_NOTE =
  'Roles need the PLAT-576 database step (db/plat-576-referral-roles.sql) first. Nothing is lost; the desk works once it runs.'

export function missingRolesTable(err: unknown): boolean {
  const e = err as { code?: string; message?: string }
  return e?.code === '42P01' || (/staff_referral_roles/.test(String(e?.message || '')) && /does not exist/.test(String(e?.message || '')))
}

export function mapRole(r: Row): ReferralRole {
  const platform = isRolePlatform(r.platform) ? r.platform : 'micro1'
  return {
    id: str(r.id),
    type: isRoleType(r.type) ? r.type : PLATFORM_SPECS[platform].type,
    platform,
    externalId: r.external_id == null || r.external_id === '' ? null : str(r.external_id),
    title: str(r.title),
    domain: isRoleDomain(r.domain) ? r.domain : 'Generalist',
    candidatePay: str(r.candidate_pay),
    paySourceUrl: str(r.pay_source_url),
    summary: str(r.summary),
    highlights: str(r.highlights).split('\n').map((s) => s.trim()).filter(Boolean),
    sourceUrl: str(r.source_url),
    sourceDescription: str(r.source_description),
    sourceChanged: Boolean(r.source_changed),
    socialDraft: str(r.social_draft),
    linkKind: isLinkKind(r.link_kind) ? r.link_kind : '',
    linkRef: str(r.link_ref),
    status: isRoleStatus(r.status) ? r.status : 'needs_link',
    archivedReason: isArchivedReason(r.archived_reason) ? r.archived_reason : '',
    payoutText: str(r.payout_text),
    creatorFeeText: str(r.creator_fee_text),
    productHandling: isProductHandling(r.product_handling) ? r.product_handling : '',
    lastSeenAt: iso(r.last_seen_at),
    approvedAt: iso(r.approved_at),
    approvedBy: str(r.approved_by),
    createdAt: iso(r.created_at) || '',
    updatedAt: iso(r.updated_at) || '',
  }
}

export async function listRoles(q: Query): Promise<{ ready: boolean; roles: ReferralRole[] }> {
  try {
    const r = await q(`select * from staff_referral_roles where workspace_id = $1 order by updated_at desc limit 2000`, [RCG_WORKSPACE])
    return { ready: true, roles: r.rows.map(mapRole) }
  } catch (err) {
    if (missingRolesTable(err)) return { ready: false, roles: [] }
    throw err
  }
}

/** Only approved rows, for robertcgregory.com/find-projects. The page still drops any row whose link no longer resolves. */
export async function listApprovedRoles(q: Query): Promise<ReferralRole[]> {
  try {
    const r = await q(
      `select * from staff_referral_roles where workspace_id = $1 and status = 'approved' order by approved_at desc nulls last, title limit 500`,
      [RCG_WORKSPACE],
    )
    return r.rows.map(mapRole).filter((x) => x.status === 'approved')
  } catch (err) {
    if (missingRolesTable(err)) return []
    throw err
  }
}

export async function getRole(q: Query, id: string): Promise<ReferralRole | null> {
  const r = await q(`select * from staff_referral_roles where workspace_id = $1 and id = $2`, [RCG_WORKSPACE, id])
  return r.rows[0] ? mapRole(r.rows[0]) : null
}

export async function rolesForPlatform(q: Query, platform: RolePlatform): Promise<ReferralRole[]> {
  return (await rolesWithFetchCache(q, platform)).map((x) => x.role)
}

/**
 * The sync's per-role page cache (db/plat-576-roles-fetch-cache.sql): the sitemap <lastmod>, the
 * page's ETag and Last-Modified, a hash of its JobPosting facts and when it was read. Empty until
 * that migration runs; the sync then falls back to reading pages (still robots-checked and
 * rate-limited).
 */
export type RoleFetchCache = { lastmod: string; etag: string; lastModified: string; hash: string; fetchedAt: string | null }

export const FETCH_CACHE_COLUMNS = ['source_lastmod', 'source_etag', 'source_last_modified', 'source_hash', 'source_fetched_at'] as const

export function mapFetchCache(r: Row): RoleFetchCache {
  return {
    lastmod: str(r.source_lastmod),
    etag: str(r.source_etag),
    lastModified: str(r.source_last_modified),
    hash: str(r.source_hash),
    fetchedAt: iso(r.source_fetched_at),
  }
}

export async function rolesWithFetchCache(q: Query, platform: RolePlatform): Promise<{ role: ReferralRole; cache: RoleFetchCache }[]> {
  const r = await q(`select * from staff_referral_roles where workspace_id = $1 and platform = $2`, [RCG_WORKSPACE, platform])
  return r.rows.map((row) => ({ role: mapRole(row), cache: mapFetchCache(row) }))
}

/** True once db/plat-576-roles-fetch-cache.sql has added every cache column. */
export async function hasFetchCache(q: Query): Promise<boolean> {
  try {
    const r = await q(
      `select column_name from information_schema.columns where table_schema = 'public' and table_name = 'staff_referral_roles' and column_name = any($1::text[])`,
      [[...FETCH_CACHE_COLUMNS]],
    )
    const have = new Set(r.rows.map((x) => str(x.column_name)))
    return FETCH_CACHE_COLUMNS.every((c) => have.has(c))
  } catch {
    return false
  }
}

/** Column for each editable field. */
const EDIT_COLUMNS: Record<keyof RoleEdit, string> = {
  title: 'title',
  domain: 'domain',
  candidatePay: 'candidate_pay',
  paySourceUrl: 'pay_source_url',
  summary: 'summary',
  highlights: 'highlights',
  socialDraft: 'social_draft',
  linkKind: 'link_kind',
  linkRef: 'link_ref',
  payoutText: 'payout_text',
  creatorFeeText: 'creator_fee_text',
  productHandling: 'product_handling',
  sourceDescription: 'source_description',
}

function editParams(edit: RoleEdit): { cols: string[]; vals: unknown[] } {
  const cols: string[] = []
  const vals: unknown[] = []
  for (const [k, v] of Object.entries(edit) as [keyof RoleEdit, unknown][]) {
    if (v === undefined) continue
    cols.push(EDIT_COLUMNS[k])
    vals.push(Array.isArray(v) ? v.join('\n') : v)
  }
  return { cols, vals }
}

export type NewRole = {
  platform: RolePlatform
  externalId: string | null
  title: string
  sourceUrl: string
  status: RoleStatus
  createdBy: string
  edit?: RoleEdit
  lastSeenAt?: Date | null
  archivedReason?: ArchivedReason
  /** Extra columns (the fetch cache), only when they exist. */
  extra?: Record<string, unknown>
}

export async function insertRole(q: Query, row: NewRole, id = `rrl_${randomUUID()}`): Promise<ReferralRole> {
  const { cols, vals } = editParams({ ...row.edit, title: row.title })
  const base = ['id', 'workspace_id', 'type', 'platform', 'external_id', 'source_url', 'status', 'created_by', 'last_seen_at', 'archived_reason']
  const baseVals: unknown[] = [id, RCG_WORKSPACE, PLATFORM_SPECS[row.platform].type, row.platform, row.externalId, row.sourceUrl, row.status, row.createdBy, row.lastSeenAt ?? null, row.archivedReason ?? '']
  for (const [c, v] of Object.entries(row.extra || {})) {
    if (!/^[a-z_]+$/.test(c)) throw new Error('bad column')
    cols.push(c)
    vals.push(v)
  }
  const all = [...base, ...cols]
  const r = await q(
    `insert into staff_referral_roles (${all.join(', ')}) values (${all.map((_, i) => `$${i + 1}`).join(', ')}) returning *`,
    [...baseVals, ...vals],
  )
  return mapRole(r.rows[0])
}

export async function updateRole(q: Query, id: string, edit: RoleEdit, extra: Record<string, unknown> = {}): Promise<ReferralRole | null> {
  const { cols, vals } = editParams(edit)
  for (const [c, v] of Object.entries(extra)) {
    if (!/^[a-z_]+$/.test(c)) throw new Error('bad column')
    cols.push(c)
    vals.push(v)
  }
  if (!cols.length) return getRole(q, id)
  const sets = cols.map((c, i) => `${c} = $${i + 3}`)
  const r = await q(
    `update staff_referral_roles set ${sets.join(', ')}, updated_at = now() where workspace_id = $1 and id = $2 returning *`,
    [RCG_WORKSPACE, id, ...vals],
  )
  return r.rows[0] ? mapRole(r.rows[0]) : null
}

/** Mark sitemap ids seen in this run. */
export async function touchSeen(q: Query, platform: RolePlatform, externalIds: string[], now: Date): Promise<void> {
  if (!externalIds.length) return
  await q(
    `update staff_referral_roles set last_seen_at = $3 where workspace_id = $1 and platform = $2 and external_id = any($4::text[])`,
    [RCG_WORKSPACE, platform, now, externalIds],
  )
}
