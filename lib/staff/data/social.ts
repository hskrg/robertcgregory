/**
 * RCG social desk data (PLAT-577 R5), through the rcg.social_posts / rcg.social_accounts /
 * rcg.social_post_events views (owner_scope rob-referrals only; no token columns). The SQL is the
 * platform store's (lib/social-schedule/store.ts) for the Rob workspace, on the injected query.
 * Publishing stays with the platform cron; nothing here sends a post anywhere.
 */
import { randomUUID } from 'node:crypto'
import { ROB_FILL_DEFAULT_WEEKS, ROB_REFERRAL_CHANNELS, isRobCheckedNetwork, robFillWindowRows, robFormatsFor, robYoutubeTitle, type RobSocialPostRow } from '@hskrg/rcg'
import { rcgBufferLinkedNetworks } from './buffer'
import { storedLiveLink } from '@hskrg/social'
import { rcgPreflight } from './preflight'
import { loadStoredPreflights, withStoredPreflight } from './stored-preflight'
import type { StaffCadenceSnapshot, StaffChannel, StaffPost, StaffPostStatus } from '@hskrg/social-staff'
import { iso, RCG_WORKSPACE, str, type Query, type Row } from './query'

const VIDEO = /\.(mp4|mov|webm|m4v)(\?|$)/i
const WS = RCG_WORKSPACE

/** Platform statuses to the shared Social desk's. 'held' rows are drafts waiting for approval. */
export function staffStatus(status: string): StaffPostStatus {
  if (status === 'held') return 'draft'
  if (['scheduled', 'publishing', 'published', 'failed', 'cancelled'].includes(status)) return status as StaffPostStatus
  return 'draft'
}

export function mapRow(r: Row): RobSocialPostRow {
  const verify = (r.verify ?? {}) as { state?: unknown }
  return {
    id: str(r.id),
    ownerScope: str(r.owner_scope),
    accountKey: str(r.account_key),
    network: str(r.network) as RobSocialPostRow['network'],
    format: str(r.format) as RobSocialPostRow['format'],
    caption: str(r.caption),
    // PLAT-654: the separate YouTube title ('' on older rows and until the column is in the view).
    title: str(r.title),
    linkUrl: str(r.link_url),
    mediaUrls: Array.isArray(r.media_urls) ? (r.media_urls as unknown[]).map(str).filter(Boolean) : [],
    scheduledAt: iso(r.scheduled_at) || '',
    timeZone: str(r.time_zone),
    status: str(r.status) as RobSocialPostRow['status'],
    holdReason: str(r.hold_reason),
    externalId: str(r.external_id),
    lastError: str(r.last_error),
    attempts: Number(r.attempts ?? 0),
    sourceRef: str(r.source_ref),
    publishedAt: iso(r.published_at),
    approvedBy: str(r.approved_by),
    approvedAt: iso(r.approved_at),
    // Rob 12/6: the upload's creation time (the 12/6 spec cutoff reads it).
    createdAt: iso(r.created_at) || undefined,
    reviewNote: str(r.review_note),
    coverUrl: str(r.cover_url),
    capHold: str(r.cap_hold),
    capOverrideNote: str(r.cap_override_note),
    imageCredit: str(r.image_credit),
    contentSource: str(r.content_source),
    // PLAT-636: the saved link, else the one built from the platform id (View live in Staff).
    externalUrl: storedLiveLink(str(r.network), { externalId: str(r.external_id), externalUrl: str(r.external_url) }),
    verifyState: str(verify.state),
    verifyRollbacks: Number(r.verify_rollbacks ?? 0),
  }
}

/** The shared desk's post shape. YouTube's title is its own field (PLAT-654; older rows: a short first caption line). */
export function toStaffPost(p: RobSocialPostRow): StaffPost {
  const video = p.mediaUrls.find((u) => VIDEO.test(u))
  return {
    id: p.id,
    channel: p.network,
    format: p.format,
    caption: p.caption,
    ...(p.network === 'youtube' ? { title: robYoutubeTitle(p) } : {}),
    linkUrl: p.linkUrl || undefined,
    imageUrls: p.mediaUrls.filter((u) => !VIDEO.test(u)),
    videoUrl: video,
    scheduledAt: p.scheduledAt || null,
    status: staffStatus(p.status),
    externalUrl: p.externalUrl || undefined,
    externalId: p.externalId,
    lastError: p.lastError || p.capHold || undefined,
    approvedBy: p.approvedBy || undefined,
    publishedAt: p.publishedAt,
  }
}

/** Same order and window as the platform store. */
export async function listRobPosts(q: Query): Promise<RobSocialPostRow[]> {
  const r = await q(`select * from rcg.social_posts order by scheduled_at asc, account_key asc limit 500`)
  return r.rows.map(mapRow)
}

/** PLAT-871: one file in the Social Library (the shared desk's shape). */
export type RcgLibraryAsset = { id: string; name: string; url: string; kind: 'image' | 'video'; createdAt?: string }

const RAW_ID = /^(sp|spo|rj)_[a-z0-9]+$/i

/**
 * PLAT-871: the Library is every picture and video already on an RCG post (newest first, one row
 * per file). Read only: there is no Library table, files are added on Write. Cancelled posts are
 * left out; a YouTube cover is listed as a picture. Names are the post title or first caption
 * line, never a raw id.
 */
export function rcgLibraryAssets(rows: readonly Row[]): RcgLibraryAsset[] {
  const seen = new Set<string>()
  const out: RcgLibraryAsset[] = []
  const sorted = [...rows].sort((a, b) => String(iso(b.created_at) || iso(b.scheduled_at) || '').localeCompare(String(iso(a.created_at) || iso(a.scheduled_at) || '')))
  for (const r of sorted) {
    if (str(r.status) === 'cancelled') continue
    const urls = [...(Array.isArray(r.media_urls) ? (r.media_urls as unknown[]).map(str) : []), str(r.cover_url)].filter((u) => /^https:\/\//i.test(u))
    const first = str(r.title).trim() || str(r.caption).split('\n').map((l) => l.trim()).find(Boolean) || ''
    for (const url of urls) {
      if (seen.has(url)) continue
      seen.add(url)
      const kind = VIDEO.test(url) ? 'video' : 'image'
      const name = first && !RAW_ID.test(first) ? first.replace(/\s+/g, ' ').slice(0, 120) : kind === 'video' ? 'Untitled video' : 'Untitled picture'
      const createdAt = iso(r.created_at) || iso(r.scheduled_at) || undefined
      out.push({ id: `${str(r.id)}:${out.length}`, name, url, kind, ...(createdAt ? { createdAt } : {}) })
    }
  }
  return out
}

export async function listRcgLibrary(q: Query): Promise<{ assets: RcgLibraryAsset[]; canUpload: false }> {
  const r = await q(`select * from rcg.social_posts order by scheduled_at desc limit 500`)
  return { assets: rcgLibraryAssets(r.rows), canUpload: false }
}

export async function getRobPost(q: Query, id: string): Promise<RobSocialPostRow | null> {
  const r = await q(`select * from rcg.social_posts where id = $1`, [id])
  return r.rows[0] ? mapRow(r.rows[0]) : null
}

/**
 * Channels Fill and the desk treat as connected: LinkedIn and YouTube by their direct connection;
 * PLAT-559 (Rob 12/1) Facebook and Instagram only when linked on RCG's Buffer login (a leftover
 * Meta connection no longer counts: there is no direct Meta path for RCG).
 */
export async function connectedNetworks(q: Query, opts: { buffer?: Set<string> } = {}): Promise<Set<string>> {
  const r = await q(`select provider, account_key from rcg.social_accounts`)
  const out = new Set<string>()
  for (const a of r.rows) {
    const p = str(a.provider)
    if (p === 'linkedin' || p === 'youtube') out.add(p)
  }
  const buffer = opts.buffer ?? (await rcgBufferLinkedNetworks(q))
  for (const n of ['facebook', 'instagram']) if (buffer.has(n)) out.add(n)
  return out
}

const ACCOUNT_COLS = 'provider, account_key, page_name, ig_username, connected_by, expires_at, updated_at'
/** PLAT-665: the PLAT-529 health columns db/plat-665-rcg-accounts-health.sql adds to rcg.social_accounts. */
export const ACCOUNT_HEALTH_COLS = 'last_ok_at, health, last_error_at'
const TOKEN_HEALTH = new Set(['ok', 'expiring', 'expired', 'revoked', 'error', 'degraded'])
type AccountHealth = 'ok' | 'expiring' | 'expired' | 'revoked' | 'error' | 'degraded'

/**
 * Connection status rows (never tokens). PLAT-665: with last_ok_at, health and last_error_at when
 * the view has them, so Accounts shows "Last verified <ET>". Before the migration the view has no
 * such columns (Postgres 42703 undefined_column): the old column list, and the health fields are null.
 */
export async function accountRows(q: Query) {
  let rows: Row[]
  try {
    rows = (await q(`select ${ACCOUNT_COLS}, ${ACCOUNT_HEALTH_COLS} from rcg.social_accounts`)).rows
  } catch (e) {
    if ((e as { code?: string }).code !== '42703') throw e
    rows = (await q(`select ${ACCOUNT_COLS} from rcg.social_accounts`)).rows
  }
  return rows.map((a) => {
    const health = str(a.health)
    return {
      provider: str(a.provider),
      accountKey: str(a.account_key),
      label: str(a.page_name) || str(a.ig_username) || str(a.account_key),
      connectedBy: str(a.connected_by),
      expiresAt: iso(a.expires_at),
      updatedAt: iso(a.updated_at),
      lastOkAt: iso(a.last_ok_at),
      health: TOKEN_HEALTH.has(health) ? (health as AccountHealth) : null,
      lastErrorAt: iso(a.last_error_at),
    }
  })
}

export function staffChannels(connected: Set<string>): StaffChannel[] {
  const channels: StaffChannel[] = ROB_REFERRAL_CHANNELS.map((c) => ({
    id: c.key,
    label: c.label,
    // PLAT-601 channel-format rules (@hskrg/rcg): LinkedIn and Facebook image only, and so on.
    formats: [...robFormatsFor(c.key)],
    available: true,
    connected: c.key === 'tiktok' ? true : connected.has(c.key),
    needsTitle: c.key === 'youtube',
  }))
  // RCG has no Google Business Profile; this keeps the shared desk from adding a by-hand GBP lane.
  channels.push({ id: 'google_business', label: 'Google Business Profile', formats: [], available: false, connected: false, applicable: false })
  return channels
}

export type DraftInput = {
  network: string
  format: string
  caption: string
  linkUrl: string
  mediaUrls: string[]
  coverUrl: string
  scheduledAt: string
  imageCredit: string
  contentSource: string
  holdReason: string
  sourceRef: string
}

/** New held draft (or refresh of a draft with the same source ref, never a published one). */
export async function insertRobDraft(q: Query, createdBy: string, d: DraftInput): Promise<{ id: string } | null> {
  const r = await q(
    `insert into rcg.social_posts
       (id, owner_scope, account_key, network, format, caption, link_url, media_urls,
        scheduled_at, time_zone, status, hold_reason, source_ref, created_by, cover_url, image_credit, content_source)
     values ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, 'America/New_York', 'held', $10, $11, $12, $13, $14, $15)
     on conflict (owner_scope, source_ref) where source_ref <> '' do update set
       caption = excluded.caption, link_url = excluded.link_url, media_urls = excluded.media_urls,
       scheduled_at = excluded.scheduled_at, status = 'held', hold_reason = excluded.hold_reason,
       cover_url = excluded.cover_url, image_credit = excluded.image_credit,
       content_source = case when excluded.content_source <> '' then excluded.content_source else rcg.social_posts.content_source end,
       last_error = '', attempts = 0, updated_at = now()
     where rcg.social_posts.status not in ('published', 'publishing')
     returning id`,
    [`sp_${randomUUID()}`, WS, d.network, d.network, d.format, d.caption, d.linkUrl, JSON.stringify(d.mediaUrls), d.scheduledAt,
      d.holdReason, d.sourceRef, createdBy, d.coverUrl, d.imageCredit, d.contentSource],
  )
  return r.rows[0] ? { id: str(r.rows[0].id) } : null
}

/** Edit puts the row back to draft (approval cleared). Same states the platform allows. */
export async function updateRobDraft(
  q: Query,
  id: string,
  patch: { format?: string; caption: string; linkUrl: string; mediaUrls: string[]; coverUrl: string; scheduledAt: string; imageCredit?: string; contentSource?: string; newMedia?: boolean },
): Promise<boolean> {
  // PLAT-946: a new upload is a new subject. Its 3 retries, the Gemini stamp and the measured file
  // start over (verify keeps everything else).
  const r = await q(
    `update rcg.social_posts set caption = $2, link_url = $3, media_urls = $4::jsonb, cover_url = $5,
       scheduled_at = $6, image_credit = coalesce($7, image_credit), content_source = coalesce($8, content_source),
       format = coalesce($9, format),
       verify = case when $10::boolean then coalesce(verify, '{}'::jsonb) - 'autoFix' - 'publishGate' - 'videoMeasured' else verify end,
       status = 'held', approved_by = '', approved_at = null, review_note = '',
       external_id = '', last_error = '', attempts = 0, updated_at = now()
     where id = $1 and (status in ('held', 'scheduled') or (status = 'failed' and published_at is null))
     returning id`,
    [id, patch.caption, patch.linkUrl, JSON.stringify(patch.mediaUrls), patch.coverUrl, patch.scheduledAt, patch.imageCredit ?? null, patch.contentSource ?? null, patch.format ?? null, Boolean(patch.newMedia)],
  )
  return r.rows.length > 0
}

/** PLAT-946: the retries the production line has spent on this draft (verify.autoFix.count; 0 if none). */
export async function robAutoFixCount(q: Query, id: string): Promise<number> {
  const r = await q(`select verify from rcg.social_posts where id = $1`, [id]).catch(() => ({ rows: [] as Array<Record<string, unknown>> }))
  const v = (r.rows?.[0]?.verify ?? {}) as { autoFix?: { count?: unknown } }
  const n = Number(v.autoFix?.count ?? 0)
  return Number.isFinite(n) && n > 0 ? n : 0
}

export async function approveRobPost(q: Query, id: string, approver: string, note: string): Promise<boolean> {
  const r = await q(
    `update rcg.social_posts set status = 'scheduled', approved_by = $2, approved_at = now(),
       review_note = $3, hold_reason = '', updated_at = now()
     where id = $1 and status = 'held' returning id`,
    [id, approver, note],
  )
  return r.rows.length > 0
}

export async function cancelRobPost(q: Query, id: string): Promise<boolean> {
  const r = await q(
    `update rcg.social_posts set status = 'cancelled', updated_at = now()
      where id = $1 and status in ('scheduled', 'failed', 'held') returning id`,
    [id],
  )
  return r.rows.length > 0
}

/**
 * A post event. PLAT-654: `meta` (the before and after of a preflight fix) goes to meta_json, so a
 * code fix can always be put back; without that column the event is still written without it.
 */
export async function recordPostEvent(q: Query, postId: string, action: string, actor: string, note = '', meta?: Record<string, unknown>): Promise<void> {
  const args = [`spe_${randomUUID()}`, postId, WS, action, actor, note.slice(0, 500)]
  if (meta) {
    const ok = await q(
      `insert into rcg.social_post_events (id, post_id, owner_scope, action, actor, note, meta_json) values ($1, $2, $3, $4, $5, $6, $7)`,
      [...args, JSON.stringify(meta)],
    ).then(() => true, () => false)
    if (ok) return
  }
  await q(`insert into rcg.social_post_events (id, post_id, owner_scope, action, actor, note) values ($1, $2, $3, $4, $5, $6)`, args).catch(() => undefined)
}

let titleColumn: { at: number; has: boolean } | null = null

/**
 * PLAT-654: true once rcg.social_posts shows the title column (db/plat-654-social-post-title.sql).
 * Until then Write keeps the title as the first caption line and preflight never saves a title.
 * A yes is kept for the process; a no is checked again after a minute.
 */
export async function rcgHasTitleColumn(q: Query): Promise<boolean> {
  if (titleColumn && (titleColumn.has || Date.now() - titleColumn.at < 60_000)) return titleColumn.has
  const r = await q(
    `select 1 from information_schema.columns where table_schema = 'rcg' and table_name = 'social_posts' and column_name = 'title'`,
  ).catch(() => ({ rows: [] as Row[] }))
  titleColumn = { at: Date.now(), has: r.rows.length > 0 }
  return titleColumn.has
}

/** Test hook: forget the cached column check. */
export function resetRcgTitleColumnCache(): void {
  titleColumn = null
}

/** PLAT-654: save the YouTube title field on a row that can still be edited (needs the column). */
export async function setRobTitle(q: Query, id: string, title: string): Promise<boolean> {
  const r = await q(
    `update rcg.social_posts set title = $2, updated_at = now()
     where id = $1 and (status in ('held', 'scheduled') or (status = 'failed' and published_at is null)) returning id`,
    [id, title.replace(/\s+/g, ' ').trim()],
  )
  return r.rows.length > 0
}

/** The shared Social desk's load(): posts, channels and the desk notice. */
/** Channels RCG Fill plans (TikTok rides Buffer and fills on hskrg.com until R6). */
export const RCG_FILL_NETWORKS = ['linkedin', 'facebook', 'instagram', 'youtube'] as const

export async function loadSocial(
  q: Query,
): Promise<{ workspaceId: string; channels: StaffChannel[]; posts: StaffPost[]; notice: string; cadence: StaffCadenceSnapshot; preflightBrand: Record<string, unknown> }> {
  const [posts, connected] = await Promise.all([listRobPosts(q), connectedNetworks(q)])
  const { RCG_PREFLIGHT_BRAND } = await import('./fix-gaps')
  // PLAT-903: the stored Approve check record of each post (what was checked, and the image on record).
  const stored = await loadStoredPreflights(q, WS, posts.map((p) => p.id))
  const { rcgPreflightContext, rcgPreflightOptsFor } = await import('./preflight-context')
  const heldIds = posts.filter((p) => p.status === 'held' && isRobCheckedNetwork(p.network)).map((p) => p.id)
  let deskCtxP: ReturnType<typeof rcgPreflightContext> | null = null
  const deskCtx = () => (deskCtxP ||= rcgPreflightContext(q, heldIds, { measure: 'desk' }))
  return {
    workspaceId: WS,
    // PLAT-862: RCG's preflight rules, so the desk checklist runs them live (records here are always fresh).
    preflightBrand: { ...RCG_PREFLIGHT_BRAND },
    channels: staffChannels(connected),
    // PLAT-631: the slot panel other desks show (open days in Fill's window per channel and lane).
    cadence: robFillWindowRows({
      networks: RCG_FILL_NETWORKS.filter((n) => connected.has(n)),
      posts,
      weeks: ROB_FILL_DEFAULT_WEEKS,
    }),
    // PLAT-618: held native posts carry their preflight record (computed, not stored) so the desk
    // shows Needs review with how to pass before anyone presses Approve.
    posts: await Promise.all(
      posts
        .filter((p) => p.status !== 'cancelled')
        .map(async (p) => {
          const staff = withStoredPreflight(toStaffPost(p), stored.get(p.id))
          if (p.status !== 'held' || !isRobCheckedNetwork(p.network)) return staff
          // Rob 12/6: the kit brand, the stored keyword and the media headers (no ffmpeg, no paid call).
          const record = await rcgPreflight(p, posts, rcgPreflightOptsFor(await deskCtx(), p.id)).catch(() => null)
          return record ? { ...staff, ai: { ...(staff.ai || {}), preflight: record } } : staff
        }),
    ),
    notice:
      'LinkedIn, YouTube, Facebook and Instagram are written and approved here. LinkedIn and YouTube publish directly when due; Facebook and Instagram go to my RCG Buffer login within 5 minutes of Approve, and View live shows once Buffer sends them. TikTok also goes through Buffer, so approve TikTok on the hskrg.com Referrals desk until that handoff moves here.',
  }
}
