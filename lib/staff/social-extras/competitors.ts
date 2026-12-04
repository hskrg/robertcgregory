/**
 * RCG Social competitors (PLAT-871 line 10): a notes-only watchlist, the same desk Business Rocket
 * has (its CompetitorsPanel keeps the list in its own workspace settings). RCG has no social
 * workspace row of its own, so the list is one small table.
 *
 * Because of the rcg_staff role:
 *   - the table is never created by the app. It comes with db/plat-871-rcg-social-competitors.sql;
 *     until then the page says what is missing and every write answers 503.
 *   - rcg_staff has no DELETE, so Remove is an UPDATE that stamps removed_at. Adding the same
 *     handle again clears the stamp.
 * Notes only: nothing here reads another account, and no follower or reach number is ever shown.
 */
import { randomUUID } from 'node:crypto'
import { RCG_WORKSPACE, iso, str, type Query } from '../data/query'
import type { Competitor, CompetitorInput, CompetitorPlatform } from './competitor-rules'

export * from './competitor-rules'

export const COMPETITORS_TABLE = 'rcg.social_competitors'
export const COMPETITORS_MIGRATION_FILE = 'db/plat-871-rcg-social-competitors.sql'
export type CompetitorsReadiness = { ready: boolean; missing: string[] }

/** Is the table there, and can this role use it? Never throws. The answer says what to do. */
export async function competitorsReadiness(q: Query | null): Promise<CompetitorsReadiness> {
  if (!q) return { ready: false, missing: ['RCG_DATABASE_URL is not set on this deploy, so RCG Staff has no database.'] }
  try {
    const present = (await q(`select to_regclass($1) is not null as present`, [COMPETITORS_TABLE])).rows[0]?.present === true
    if (!present) return { ready: false, missing: [`The table ${COMPETITORS_TABLE} does not exist yet. It comes with the migration ${COMPETITORS_MIGRATION_FILE}.`] }
    const r = (await q(`select has_table_privilege($1, 'select') as s, has_table_privilege($1, 'insert') as i, has_table_privilege($1, 'update') as u`, [COMPETITORS_TABLE])).rows[0] || {}
    const lacking = [r.s === true ? '' : 'select', r.i === true ? '' : 'insert', r.u === true ? '' : 'update'].filter(Boolean)
    if (lacking.length) return { ready: false, missing: [`rcg_staff cannot ${lacking.join(', ')} on ${COMPETITORS_TABLE}. The grant is in ${COMPETITORS_MIGRATION_FILE}.`] }
    return { ready: true, missing: [] }
  } catch {
    return { ready: false, missing: ['The RCG database did not answer. Try again in a minute.'] }
  }
}

const COLS = 'id, platform, handle, notes, added_by, created_at, updated_at'
const map = (x: Record<string, unknown>): Competitor => ({
  id: str(x.id),
  platform: str(x.platform) as CompetitorPlatform,
  handle: str(x.handle),
  notes: str(x.notes),
  addedBy: str(x.added_by),
  createdAt: iso(x.created_at) || '',
  updatedAt: iso(x.updated_at) || '',
})

/** The watchlist (not removed), newest change first. Call only when the table is ready. */
export async function listCompetitors(q: Query): Promise<Competitor[]> {
  const r = await q(`select ${COLS} from ${COMPETITORS_TABLE} where workspace_id = $1 and removed_at is null order by updated_at desc limit 200`, [RCG_WORKSPACE])
  return r.rows.map(map)
}

/** Add, or update the notes of a handle already on the list (same platform, any letter case). A removed one comes back. */
export async function saveCompetitor(q: Query, input: CompetitorInput, by: string): Promise<Competitor> {
  const r = await q(
    `insert into ${COMPETITORS_TABLE} (id, workspace_id, platform, handle, notes, added_by)
     values ($1, $2, $3, $4, $5, $6)
     on conflict (platform, lower(handle)) do update set handle = excluded.handle, notes = excluded.notes,
       updated_at = now(), removed_at = null, removed_by = null
     returning ${COLS}`,
    [`comp_${randomUUID().replace(/-/g, '').slice(0, 20)}`, RCG_WORKSPACE, input.platform, input.handle, input.notes, by],
  )
  return map(r.rows[0])
}

/** Remove, as an UPDATE (no DELETE for rcg_staff). Returns how many rows left the list. */
export async function removeCompetitor(q: Query, id: string, by: string): Promise<number> {
  const r = await q(`update ${COMPETITORS_TABLE} set removed_at = now(), removed_by = $3, updated_at = now() where workspace_id = $1 and id = $2 and removed_at is null returning id`, [RCG_WORKSPACE, id, by])
  return r.rows.length
}
