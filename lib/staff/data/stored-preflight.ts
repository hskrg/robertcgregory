/**
 * PLAT-903: the stored Approve check record of an RCG post, drawn on the Staff page.
 *
 * The platform fill (rcgCheckAndApprove) writes one 'preflight' event per check run to the post's
 * history (rcg.social_post_events, meta_json): every rule with its result and reason, pass or hold,
 * and the image on record (source, credit, the search that found it). Held drafts already show a
 * live checklist; this is the record of what was checked when the post was approved or held, which
 * until now could not be read back.
 *
 * The rows go into the post's History list (ai.publishLog entries, the shape the shared Queue
 * already draws), newest record only. Pure mapping; the read is one query for all posts.
 */
type Query = (text: string, params?: unknown[]) => Promise<{ rows: Array<Record<string, unknown>> }>

export type StoredCheck = { id: string; title: string; pass: boolean; reason: string; skipped?: boolean }
export type StoredImage = { source?: string; sourceUrl?: string; query?: string; credit?: { photographer?: string; photoUrl?: string } | null }
export type StoredPreflight = { at: string; by: string; status: 'passed' | 'held'; heldReason: string; checks: StoredCheck[]; image: StoredImage | null }

export type HistoryEntry = { at: string; actor: string; action: string; result?: 'ok' | 'failed' | 'refused'; detail?: string }

/** A stored event's meta as a record, or null when it is not one (older events, other shapes). */
export function parseStoredPreflight(meta: unknown): StoredPreflight | null {
  let m: unknown = meta
  if (typeof m === 'string') {
    try {
      m = JSON.parse(m)
    } catch {
      return null
    }
  }
  if (!m || typeof m !== 'object') return null
  const r = m as Record<string, unknown>
  if (!Array.isArray(r.checks) || (r.status !== 'passed' && r.status !== 'held') || typeof r.at !== 'string') return null
  const checks = (r.checks as unknown[])
    .filter((c): c is Record<string, unknown> => Boolean(c) && typeof c === 'object')
    .map((c) => ({ id: String(c.id || ''), title: String(c.title || c.id || ''), pass: c.pass === true, reason: String(c.reason || ''), ...(c.skipped === true ? { skipped: true } : {}) }))
    .filter((c) => c.id)
  const image = r.image && typeof r.image === 'object' ? (r.image as StoredImage) : null
  return { at: r.at, by: String(r.by || ''), status: r.status, heldReason: String(r.heldReason || ''), checks, image }
}

/** The History rows for one stored record: a headline, one row per check, then the image on record. */
export function storedPreflightHistory(record: StoredPreflight): HistoryEntry[] {
  const ran = record.checks.filter((c) => !c.skipped).length
  const rows: HistoryEntry[] = [
    {
      at: record.at,
      actor: record.by,
      action: record.status === 'passed' ? `Checks passed (${ran} ran)` : 'Checks held this post',
      result: record.status === 'passed' ? 'ok' : 'refused',
      ...(record.heldReason ? { detail: record.heldReason } : {}),
    },
    ...record.checks.map(
      (c): HistoryEntry => ({
        at: record.at,
        actor: record.by,
        action: `Check: ${c.title}`,
        ...(c.skipped ? {} : { result: c.pass ? ('ok' as const) : ('failed' as const) }),
        detail: c.skipped ? `Not run. ${c.reason}`.trim() : c.reason || (c.pass ? 'OK' : ''),
      }),
    ),
  ]
  const img = record.image
  if (img && (img.source || img.sourceUrl || img.query || img.credit?.photographer)) {
    const parts = [img.source || 'unknown source', img.credit?.photographer ? `credit ${img.credit.photographer}` : '', img.query ? `found by "${img.query}"` : '', img.sourceUrl || img.credit?.photoUrl || ''].filter(Boolean)
    rows.push({ at: record.at, actor: record.by, action: 'Image on record', detail: parts.join(', ') })
  }
  return rows
}

/** The newest stored record per post (one query). Posts with none are simply absent. */
export async function loadStoredPreflights(q: Query, ownerScope: string, postIds: readonly string[]): Promise<Map<string, StoredPreflight>> {
  const out = new Map<string, StoredPreflight>()
  if (!postIds.length) return out
  const r = await q(
    `select distinct on (post_id) post_id, meta_json
     from rcg.social_post_events
     where owner_scope = $1 and action = 'preflight' and post_id = any($2::text[])
     order by post_id, created_at desc`,
    [ownerScope, [...postIds]],
  ).catch(() => ({ rows: [] as Array<Record<string, unknown>> }))
  for (const row of r.rows) {
    const record = parseStoredPreflight(row.meta_json)
    if (record) out.set(String(row.post_id), record)
  }
  return out
}

/**
 * A Staff post with its stored record in the History list. The shared Queue shows publishLog newest
 * LAST in storage order (it reverses for display), so the record's rows are appended reversed: the
 * headline reads first, then each check, then the image.
 */
export function withStoredPreflight<P extends { ai?: Record<string, unknown> | null }>(post: P, record: StoredPreflight | undefined): P {
  if (!record) return post
  const prior = post.ai && Array.isArray(post.ai.publishLog) ? (post.ai.publishLog as unknown[]) : []
  return { ...post, ai: { ...(post.ai || {}), publishLog: [...prior, ...storedPreflightHistory(record).reverse()], storedPreflight: record } }
}
