/**
 * PLAT-539: staff_referral_communities and staff_referral_community_drafts reads and writes
 * (db/plat-539-community-queue.sql). Every row is workspace rob-referrals. No deletes: Skip sets
 * status skipped. Until the migration runs, reads answer ready: false and writes say the database
 * step is needed.
 */
import { randomUUID } from 'node:crypto'
import {
  DEFAULT_WEEKLY_CAP,
  isCommunityKind,
  isCommunityStatus,
  isDraftLinkKind,
  isDraftStatus,
  isPostType,
  isReferralLinkRule,
  isSelfPromoRule,
  type Community,
  type CommunityDraft,
  type CommunityKind,
} from '@/lib/community/catalog'
import type { CommunityEdit, DraftEdit } from '@/lib/community/validate'
import { iso, RCG_WORKSPACE, str, type Query, type Row } from './query'

export const COMMUNITY_MIGRATION_NOTE =
  'By hand needs the PLAT-539 database step (db/plat-539-community-queue.sql) first. Nothing is lost; the desk works once it runs.'

export function missingCommunityTables(err: unknown): boolean {
  const e = err as { code?: string; message?: string }
  return e?.code === '42P01' || (/staff_referral_communit/.test(String(e?.message || '')) && /does not exist/.test(String(e?.message || '')))
}

const day = (v: unknown) => {
  if (!v) return ''
  if (v instanceof Date) return v.toISOString().slice(0, 10)
  return str(v).slice(0, 10)
}

export function mapCommunity(r: Row): Community {
  return {
    id: str(r.id),
    kind: isCommunityKind(r.kind) ? r.kind : 'forum',
    name: str(r.name),
    url: str(r.url),
    rulesText: str(r.rules_text),
    rulesSourceUrl: str(r.rules_source_url),
    rulesCheckedOn: day(r.rules_checked_on),
    referralLinks: isReferralLinkRule(r.referral_links) ? r.referral_links : 'unknown',
    selfPromo: isSelfPromoRule(r.self_promo) ? r.self_promo : 'unknown',
    weeklyCap: Number.isInteger(Number(r.weekly_cap)) ? Number(r.weekly_cap) : DEFAULT_WEEKLY_CAP,
    accountNote: str(r.account_note),
    status: isCommunityStatus(r.status) ? r.status : 'active',
    createdAt: iso(r.created_at) || '',
    updatedAt: iso(r.updated_at) || '',
  }
}

export function mapDraft(r: Row): CommunityDraft {
  return {
    id: str(r.id),
    communityId: str(r.community_id),
    postType: isPostType(r.post_type) ? r.post_type : 'post',
    title: str(r.title),
    body: str(r.body),
    linkKind: isDraftLinkKind(r.link_kind) ? r.link_kind : '',
    linkRef: str(r.link_ref),
    status: isDraftStatus(r.status) ? r.status : 'draft',
    postedUrl: str(r.posted_url),
    postedAt: iso(r.posted_at),
    approvedAt: iso(r.approved_at),
    approvedBy: str(r.approved_by),
    createdAt: iso(r.created_at) || '',
    updatedAt: iso(r.updated_at) || '',
  }
}

export async function listCommunityQueue(q: Query): Promise<{ ready: boolean; communities: Community[]; drafts: CommunityDraft[] }> {
  try {
    const [c, d] = await Promise.all([
      q(`select * from staff_referral_communities where workspace_id = $1 order by status, name limit 500`, [RCG_WORKSPACE]),
      q(`select * from staff_referral_community_drafts where workspace_id = $1 order by updated_at desc limit 2000`, [RCG_WORKSPACE]),
    ])
    return { ready: true, communities: c.rows.map(mapCommunity), drafts: d.rows.map(mapDraft) }
  } catch (err) {
    if (missingCommunityTables(err)) return { ready: false, communities: [], drafts: [] }
    throw err
  }
}

export async function getCommunity(q: Query, id: string): Promise<Community | null> {
  const r = await q(`select * from staff_referral_communities where workspace_id = $1 and id = $2`, [RCG_WORKSPACE, id])
  return r.rows[0] ? mapCommunity(r.rows[0]) : null
}

export async function getDraft(q: Query, id: string): Promise<CommunityDraft | null> {
  const r = await q(`select * from staff_referral_community_drafts where workspace_id = $1 and id = $2`, [RCG_WORKSPACE, id])
  return r.rows[0] ? mapDraft(r.rows[0]) : null
}

/** Posted drafts for one community (for the weekly cap). */
export async function postedForCommunity(q: Query, communityId: string): Promise<CommunityDraft[]> {
  const r = await q(
    `select * from staff_referral_community_drafts where workspace_id = $1 and community_id = $2 and status = 'posted' and posted_at > now() - interval '8 days'`,
    [RCG_WORKSPACE, communityId],
  )
  return r.rows.map(mapDraft)
}

const COMMUNITY_COLUMNS: Record<keyof CommunityEdit, string> = {
  name: 'name',
  url: 'url',
  rulesText: 'rules_text',
  rulesSourceUrl: 'rules_source_url',
  rulesCheckedOn: 'rules_checked_on',
  referralLinks: 'referral_links',
  selfPromo: 'self_promo',
  weeklyCap: 'weekly_cap',
  accountNote: 'account_note',
}

const DRAFT_COLUMNS: Record<keyof DraftEdit, string> = {
  postType: 'post_type',
  title: 'title',
  body: 'body',
  linkKind: 'link_kind',
  linkRef: 'link_ref',
}

function params<T extends object>(edit: T, columns: Record<keyof T, string>): { cols: string[]; vals: unknown[] } {
  const cols: string[] = []
  const vals: unknown[] = []
  for (const [k, v] of Object.entries(edit) as [keyof T, unknown][]) {
    if (v === undefined || !columns[k]) continue
    cols.push(columns[k])
    // An empty date clears it.
    vals.push(columns[k] === 'rules_checked_on' && v === '' ? null : v)
  }
  return { cols, vals }
}

function addExtra(cols: string[], vals: unknown[], extra: Record<string, unknown>) {
  for (const [c, v] of Object.entries(extra)) {
    if (!/^[a-z_]+$/.test(c)) throw new Error('bad column')
    cols.push(c)
    vals.push(v)
  }
}

export async function insertCommunity(q: Query, kind: CommunityKind, edit: CommunityEdit, actor: string, id = `rcm_${randomUUID()}`): Promise<Community> {
  const { cols, vals } = params(edit, COMMUNITY_COLUMNS)
  const all = ['id', 'workspace_id', 'kind', 'created_by', ...cols]
  const r = await q(
    `insert into staff_referral_communities (${all.join(', ')}) values (${all.map((_, i) => `$${i + 1}`).join(', ')}) returning *`,
    [id, RCG_WORKSPACE, kind, actor, ...vals],
  )
  return mapCommunity(r.rows[0])
}

export async function updateCommunity(q: Query, id: string, edit: CommunityEdit, extra: Record<string, unknown> = {}): Promise<Community | null> {
  const { cols, vals } = params(edit, COMMUNITY_COLUMNS)
  addExtra(cols, vals, extra)
  if (!cols.length) return getCommunity(q, id)
  const r = await q(
    `update staff_referral_communities set ${cols.map((c, i) => `${c} = $${i + 3}`).join(', ')}, updated_at = now() where workspace_id = $1 and id = $2 returning *`,
    [RCG_WORKSPACE, id, ...vals],
  )
  return r.rows[0] ? mapCommunity(r.rows[0]) : null
}

export async function insertDraft(q: Query, communityId: string, edit: DraftEdit, actor: string, id = `rcd_${randomUUID()}`): Promise<CommunityDraft> {
  const { cols, vals } = params(edit, DRAFT_COLUMNS)
  const all = ['id', 'workspace_id', 'community_id', 'created_by', ...cols]
  const r = await q(
    `insert into staff_referral_community_drafts (${all.join(', ')}) values (${all.map((_, i) => `$${i + 1}`).join(', ')}) returning *`,
    [id, RCG_WORKSPACE, communityId, actor, ...vals],
  )
  return mapDraft(r.rows[0])
}

export async function updateDraft(q: Query, id: string, edit: DraftEdit, extra: Record<string, unknown> = {}): Promise<CommunityDraft | null> {
  const { cols, vals } = params(edit, DRAFT_COLUMNS)
  addExtra(cols, vals, extra)
  if (!cols.length) return getDraft(q, id)
  const r = await q(
    `update staff_referral_community_drafts set ${cols.map((c, i) => `${c} = $${i + 3}`).join(', ')}, updated_at = now() where workspace_id = $1 and id = $2 returning *`,
    [RCG_WORKSPACE, id, ...vals],
  )
  return r.rows[0] ? mapDraft(r.rows[0]) : null
}
