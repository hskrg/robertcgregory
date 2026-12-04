/**
 * Muted RCG Staff alerts (PLAT-871 line 6), the Business Rocket mute store (PLAT-492) on RCG's
 * database. One row per alert id: the content fingerprint, the required note, who muted it and an
 * optional until-date. The mute rules (fingerprint, filter, banner count) are the shared ones in
 * @hskrg/staff-app.
 *
 * Differences from Business Rocket, both because of the rcg_staff role:
 *   - the table is never created by the app. It comes with db/plat-871-rcg-notification-mutes.sql;
 *     until then nothing is muted and Mute answers "not set up" with what is missing.
 *   - rcg_staff has no DELETE, so Unmute is an UPDATE that stamps unmuted_at. Muting the same alert
 *     again clears the stamp.
 */
import { applyStaffNotificationMutes, type StaffNotification, type StaffNotificationMute } from '@hskrg/staff-app'
import { RCG_WORKSPACE, iso, str, type Query } from './data/query'

export const MUTES_TABLE = 'rcg.notification_mutes'
export const MUTES_MIGRATION_FILE = 'db/plat-871-rcg-notification-mutes.sql'

export type MutesReadiness = { ready: boolean; missing: string[] }

/** Is the mutes table there, and can this role use it? Never throws. The answer says what to do. */
export async function mutesReadiness(q: Query | null): Promise<MutesReadiness> {
  if (!q) return { ready: false, missing: ['RCG_DATABASE_URL is not set on this deploy, so RCG Staff has no database.'] }
  try {
    const present = (await q(`select to_regclass($1) is not null as present`, [MUTES_TABLE])).rows[0]?.present === true
    if (!present) return { ready: false, missing: [`The table ${MUTES_TABLE} does not exist yet. It comes with the migration ${MUTES_MIGRATION_FILE}.`] }
    const r = (await q(`select has_table_privilege($1, 'select') as s, has_table_privilege($1, 'insert') as i, has_table_privilege($1, 'update') as u`, [MUTES_TABLE])).rows[0] || {}
    const lacking = [r.s === true ? '' : 'select', r.i === true ? '' : 'insert', r.u === true ? '' : 'update'].filter(Boolean)
    if (lacking.length) return { ready: false, missing: [`rcg_staff cannot ${lacking.join(', ')} on ${MUTES_TABLE}. The grant is in ${MUTES_MIGRATION_FILE}.`] }
    return { ready: true, missing: [] }
  } catch {
    return { ready: false, missing: ['The RCG database did not answer. Try again in a minute.'] }
  }
}

/** Mutes in force (not unmuted). Call only when the table is ready. */
export async function listMutes(q: Query): Promise<StaffNotificationMute[]> {
  const r = await q(
    `select id, fingerprint, note, muted_by, muted_at, until from ${MUTES_TABLE}
      where workspace_id = $1 and unmuted_at is null order by muted_at desc limit 500`,
    [RCG_WORKSPACE],
  )
  return r.rows.map((x) => ({
    id: str(x.id),
    fingerprint: str(x.fingerprint),
    note: str(x.note),
    mutedBy: str(x.muted_by),
    mutedAt: iso(x.muted_at) || '',
    until: iso(x.until),
  }))
}

export async function saveMute(q: Query, m: StaffNotificationMute): Promise<void> {
  await q(
    `insert into ${MUTES_TABLE} (id, workspace_id, fingerprint, note, muted_by, muted_at, until)
     values ($1, $2, $3, $4, $5, $6::timestamptz, $7::timestamptz)
     on conflict (id) do update set fingerprint = excluded.fingerprint, note = excluded.note,
       muted_by = excluded.muted_by, muted_at = excluded.muted_at, until = excluded.until,
       unmuted_at = null, unmuted_by = null`,
    [m.id, RCG_WORKSPACE, m.fingerprint, m.note, m.mutedBy, m.mutedAt, m.until],
  )
}

/**
 * Unmute, as an UPDATE (no DELETE for rcg_staff). With `fingerprint`, only that exact mute, so the
 * auto-unmute cannot drop a newer one. Returns how many mutes were lifted.
 */
export async function unmute(q: Query, id: string, by: string, fingerprint?: string): Promise<number> {
  const r = await q(
    `update ${MUTES_TABLE} set unmuted_at = now(), unmuted_by = $3
      where workspace_id = $1 and id = $2 and unmuted_at is null${fingerprint ? ' and fingerprint = $4' : ''} returning id`,
    fingerprint ? [RCG_WORKSPACE, id, by, fingerprint] : [RCG_WORKSPACE, id, by],
  )
  return r.rows.length
}

export type MuteSplit = ReturnType<typeof applyStaffNotificationMutes> & { mutes: StaffNotificationMute[]; readiness: MutesReadiness }

/**
 * Splits alerts into open and muted. Mutes that no longer apply (the alert changed, it is gone, or
 * the until-date passed) are lifted, so the alert is back to normal: that is the auto-unmute.
 * Before the table exists everything is open.
 */
export async function splitByMutes(q: Query | null, items: readonly StaffNotification[], now = Date.now()): Promise<MuteSplit> {
  const readiness = await mutesReadiness(q)
  const mutes = readiness.ready && q ? await listMutes(q).catch(() => [] as StaffNotificationMute[]) : []
  const split = applyStaffNotificationMutes(items, mutes, now)
  if (q) for (const m of split.stale) await unmute(q, m.id, 'system:auto-unmute', m.fingerprint).catch(() => 0)
  return { ...split, mutes, readiness }
}
