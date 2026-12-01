/**
 * PLAT-658: Reddit keyword alerts on the By hand desk (db/plat-658-community-alerts.sql).
 * Rob picks keywords and subreddits; Check now reads Reddit's public search feeds (read only, see
 * lib/community/reddit-alerts.ts) and stores matches as suggestions. Make a draft turns one into a
 * PLAT-539 draft (a comment, no link, status draft), which then goes through the same checks.
 * Nothing here posts or replies. Until the migration runs, Check now still works on the keywords
 * typed in the desk, but nothing is saved and the desk says the database step is needed.
 */
import { randomUUID } from 'node:crypto'
import { subredditOf } from '@/lib/community/catalog'
import {
  checkRedditFeeds,
  cleanKeywords,
  cleanSubreddits,
  FRESH_MS,
  SUGGESTED_KEYWORDS,
  SUGGESTED_SUBREDDITS,
  type AlertMatch,
  type CheckDeps,
  type CheckResult,
} from '@/lib/community/reddit-alerts'
import { mapCommunity, missingCommunityTables } from './community'
import { recordRcgDeskEvent } from './desk-log'
import { iso, RCG_WORKSPACE, str, type Query, type Row } from './query'

export const ALERTS_ID = 'rca_reddit'
/** Check now at most once a minute (on top of the per-request gap). */
export const CHECK_COOLDOWN_MS = 60_000

export const ALERTS_MIGRATION_NOTE =
  'Keyword alerts need the PLAT-658 database step (db/plat-658-community-alerts.sql) to save keywords and suggestions. Check now still works on what is typed here, but nothing is kept.'

export function missingAlertTables(err: unknown): boolean {
  const e = err as { code?: string; message?: string }
  return e?.code === '42P01' || (/staff_referral_community_alert/.test(String(e?.message || '')) && /does not exist/.test(String(e?.message || '')))
}

export type AlertSettings = { keywords: string[]; subreddits: string[]; lastCheckedAt: string | null; lastNote: string }
export type MatchStatus = 'new' | 'drafted' | 'dismissed'
export type StoredMatch = Omit<AlertMatch, 'fresh'> & { status: MatchStatus; draftId: string; firstSeenAt: string }

const arr = (v: unknown) => (Array.isArray(v) ? v.map(String) : [])

function mapMatch(r: Row): StoredMatch {
  const status = str(r.status)
  return {
    id: str(r.item_id),
    subreddit: str(r.subreddit),
    title: str(r.title),
    url: str(r.url),
    publishedAt: iso(r.published_at) || '',
    keywords: arr(r.keywords),
    status: status === 'drafted' || status === 'dismissed' ? status : 'new',
    draftId: str(r.draft_id),
    firstSeenAt: iso(r.first_seen_at) || '',
  }
}

async function getSettings(q: Query): Promise<AlertSettings | null> {
  const r = await q(`select * from staff_referral_community_alerts where workspace_id = $1 and id = $2`, [RCG_WORKSPACE, ALERTS_ID])
  const row = r.rows[0]
  if (!row) return null
  return { keywords: arr(row.keywords), subreddits: arr(row.subreddits), lastCheckedAt: iso(row.last_checked_at), lastNote: str(row.last_note) }
}

async function log(q: Query, actor: string, objectId: string, request: string, step: string, meta: Record<string, unknown> = {}) {
  await recordRcgDeskEvent(q, { desk: 'referrals', action: 'note', outcome: 'info', brand: 'RCG', workspaceId: 'rob-referrals', objectId, actor, request, meta: { step, ...meta } })
}

const withFresh = (m: StoredMatch, now: Date) => ({ ...m, fresh: now.getTime() - Date.parse(m.publishedAt) <= FRESH_MS })

export async function alertsView(q: Query, now = new Date()) {
  try {
    const settings = await getSettings(q)
    const r = await q(
      `select * from staff_referral_community_alert_matches where workspace_id = $1 and status <> 'dismissed' and published_at > now() - interval '14 days'
        order by published_at desc limit 300`,
      [RCG_WORKSPACE],
    )
    return {
      ready: true,
      saved: Boolean(settings),
      settings: settings || { keywords: [], subreddits: [], lastCheckedAt: null, lastNote: '' },
      suggested: { keywords: SUGGESTED_KEYWORDS, subreddits: SUGGESTED_SUBREDDITS },
      matches: r.rows.map(mapMatch).map((m) => withFresh(m, now)),
      scheduled: false,
    }
  } catch (err) {
    if (!missingAlertTables(err)) throw err
    return {
      ready: false,
      note: ALERTS_MIGRATION_NOTE,
      saved: false,
      settings: { keywords: [], subreddits: [], lastCheckedAt: null, lastNote: '' },
      suggested: { keywords: SUGGESTED_KEYWORDS, subreddits: SUGGESTED_SUBREDDITS },
      matches: [],
      scheduled: false,
    }
  }
}

type Fail = { ok: false; error: string }

export async function saveAlertSettings(q: Query, actor: string, body: Record<string, unknown>): Promise<{ ok: true; settings: AlertSettings } | Fail> {
  const k = cleanKeywords(body.keywords)
  if (!k.ok) return k
  const s = cleanSubreddits(body.subreddits)
  if (!s.ok) return s
  try {
    const r = await q(
      `insert into staff_referral_community_alerts (id, workspace_id, keywords, subreddits, updated_by) values ($1, $2, $3, $4, $5)
       on conflict (id) do update set keywords = excluded.keywords, subreddits = excluded.subreddits, updated_by = excluded.updated_by, updated_at = now()
       returning *`,
      [ALERTS_ID, RCG_WORKSPACE, k.keywords, s.subreddits, actor],
    )
    await log(q, actor, `rob-community-alerts:${ALERTS_ID}`, `Saved Reddit keyword alerts: ${k.keywords.length} keywords, ${s.subreddits.length} subreddits`, 'community_alerts_save', {
      keywords: k.keywords,
      subreddits: s.subreddits,
    })
    const row = r.rows[0]
    return { ok: true, settings: { keywords: arr(row.keywords), subreddits: arr(row.subreddits), lastCheckedAt: iso(row.last_checked_at), lastNote: str(row.last_note) } }
  } catch (err) {
    if (missingAlertTables(err)) return { ok: false, error: ALERTS_MIGRATION_NOTE }
    throw err
  }
}

let lastRunAt = -Infinity

/** Test hook: forget the per-process cooldown. */
export function resetAlertCooldown() {
  lastRunAt = -Infinity
}

/**
 * Check now. With the tables: uses the saved keywords and subreddits, stores new matches (a post
 * already stored is skipped by its id) and returns them. Without: uses what the desk sent, stores
 * nothing, and says the database step is needed.
 */
export async function runAlertCheck(
  q: Query | null,
  actor: string,
  body: Record<string, unknown>,
  deps: CheckDeps,
): Promise<{ ok: true; saved: boolean; note: string; result: CheckResult; matches: (AlertMatch & { status: MatchStatus; draftId: string })[] } | Fail> {
  const nowMs = deps.clock.now()
  let settings: AlertSettings | null = null
  let tables = Boolean(q)
  if (q) {
    try {
      settings = await getSettings(q)
    } catch (err) {
      if (!missingAlertTables(err)) throw err
      tables = false
    }
  }
  const last = Math.max(lastRunAt, settings?.lastCheckedAt ? Date.parse(settings.lastCheckedAt) : -Infinity)
  if (nowMs - last < CHECK_COOLDOWN_MS) {
    return { ok: false, error: `Checked less than a minute ago. Try again in ${Math.ceil((CHECK_COOLDOWN_MS - (nowMs - last)) / 1000)} seconds.` }
  }
  let keywords: string[]
  let subreddits: string[]
  if (settings) {
    keywords = settings.keywords
    subreddits = settings.subreddits
  } else {
    const k = cleanKeywords(body.keywords)
    if (!k.ok) return k
    const s = cleanSubreddits(body.subreddits)
    if (!s.ok) return s
    keywords = k.keywords
    subreddits = s.subreddits
  }
  lastRunAt = nowMs
  const result = await checkRedditFeeds({ keywords, subreddits }, deps)
  const note = result.note
  if (!q || !tables) {
    return { ok: true, saved: false, note: `${note} ${ALERTS_MIGRATION_NOTE}`, result, matches: result.matches.map((m) => ({ ...m, status: 'new' as const, draftId: '' })) }
  }
  const stored: (AlertMatch & { status: MatchStatus; draftId: string })[] = []
  try {
    for (const m of result.matches) {
      const r = await q(
        `insert into staff_referral_community_alert_matches (workspace_id, item_id, subreddit, title, url, published_at, keywords)
         values ($1, $2, $3, $4, $5, $6, $7) on conflict (workspace_id, item_id) do nothing returning item_id`,
        [RCG_WORKSPACE, m.id, m.subreddit, m.title, m.url, m.publishedAt, m.keywords],
      )
      if (r.rows.length) stored.push({ ...m, status: 'new', draftId: '' })
    }
    await q(
      // First check with nothing saved yet: what was checked becomes the saved list.
      `insert into staff_referral_community_alerts (id, workspace_id, keywords, subreddits, last_checked_at, last_note, updated_by) values ($1, $2, $3, $4, $5, $6, $7)
       on conflict (id) do update set last_checked_at = excluded.last_checked_at, last_note = excluded.last_note, updated_at = now()`,
      [ALERTS_ID, RCG_WORKSPACE, keywords, subreddits, new Date(nowMs), note.slice(0, 500), actor],
    )
  } catch (err) {
    if (missingAlertTables(err)) {
      return { ok: true, saved: false, note: `${note} ${ALERTS_MIGRATION_NOTE}`, result, matches: result.matches.map((m) => ({ ...m, status: 'new' as const, draftId: '' })) }
    }
    throw err
  }
  await log(q, actor, `rob-community-alerts:${ALERTS_ID}`, `Checked Reddit keyword alerts (read only): ${note}`, 'community_alerts_check', {
    status: result.status,
    requests: result.requests,
    stored: stored.length,
  })
  return { ok: true, saved: true, note, result, matches: stored }
}

async function getMatch(q: Query, itemId: string): Promise<StoredMatch | null> {
  const r = await q(`select * from staff_referral_community_alert_matches where workspace_id = $1 and item_id = $2`, [RCG_WORKSPACE, itemId])
  return r.rows[0] ? mapMatch(r.rows[0]) : null
}

/**
 * Make a draft from a suggestion: a PLAT-539 draft (comment, no link, status draft) in the matching
 * subreddit's community, which must already be on the list with its rules. The draft then goes
 * through the PLAT-539 checks before Approve. Dismiss hides the suggestion. Nothing posts.
 */
export async function saveAlertMatch(q: Query, actor: string, body: Record<string, unknown>): Promise<{ ok: true; match: StoredMatch } | Fail> {
  const itemId = String(body.id || '')
  const action = String(body.action || '')
  try {
    const m = await getMatch(q, itemId)
    if (!m) return { ok: false, error: 'That suggestion was not found.' }
    const objectId = `rob-community-alert:${m.id}`
    if (action === 'dismiss' || action === 'restore') {
      if (m.status === 'drafted') return { ok: false, error: 'This suggestion already has a draft.' }
      const status = action === 'dismiss' ? 'dismissed' : 'new'
      const r = await q(
        `update staff_referral_community_alert_matches set status = $3, updated_by = $4, updated_at = now() where workspace_id = $1 and item_id = $2 returning *`,
        [RCG_WORKSPACE, m.id, status, actor],
      )
      await log(q, actor, objectId, `${action === 'dismiss' ? 'Dismissed' : 'Restored'} Reddit suggestion in r/${m.subreddit}`, `community_alert_${action}`)
      return { ok: true, match: mapMatch(r.rows[0]) }
    }
    if (action !== 'draft') return { ok: false, error: 'Unknown action.' }
    if (m.status === 'drafted') return { ok: false, error: 'This suggestion already has a draft (Drafts tab).' }
    const c = await q(`select * from staff_referral_communities where workspace_id = $1 and kind = 'reddit' and status = 'active' order by name`, [RCG_WORKSPACE])
    const community = c.rows.map(mapCommunity).find((x) => (subredditOf(x.url) || '').toLowerCase() === m.subreddit.toLowerCase())
    if (!community) return { ok: false, error: `Add r/${m.subreddit} on the Communities tab first, with its rules copied from the rules page. Then make the draft.` }
    const draftId = `rcd_${randomUUID()}`
    // A reply in someone else's thread: a comment with no link (never an unsolicited referral link).
    await q(
      `insert into staff_referral_community_drafts (id, workspace_id, community_id, created_by, post_type, title, body, link_kind, link_ref)
       values ($1, $2, $3, $4, 'comment', '', '', '', '')`,
      [draftId, RCG_WORKSPACE, community.id, actor],
    )
    const r = await q(
      `update staff_referral_community_alert_matches set status = 'drafted', draft_id = $3, updated_by = $4, updated_at = now() where workspace_id = $1 and item_id = $2 returning *`,
      [RCG_WORKSPACE, m.id, draftId, actor],
    )
    await log(q, actor, objectId, `Made a by-hand reply draft for ${community.name} from a Reddit suggestion: ${m.url}`, 'community_alert_draft', { draftId })
    return { ok: true, match: mapMatch(r.rows[0]) }
  } catch (err) {
    if (missingAlertTables(err) || missingCommunityTables(err)) return { ok: false, error: ALERTS_MIGRATION_NOTE }
    throw err
  }
}
