/**
 * RCG nurture drip health (PLAT-871 line 8): Business Rocket's PLAT-813 check on RCG's tables.
 * A permanent check, read-only. It reports when:
 *   1. a started sequence has a subscriber whose step was due more than 24h ago and has not sent;
 *   2. a subscriber is in a started sequence but the drip can never reach them (no consent on file,
 *      or imported after the sequence was started and never scheduled);
 *   3. the drip job has not run in twice its interval while a sequence is started;
 *   4. the same step went to the same subscriber more than once.
 * The assessor is the fleet's (kept in step with the Business Rocket, Pavilion and AuraFlux copies).
 */
import { RCG_WORKSPACE, str, type Query } from '../data/query'
import { T, newsletterReadiness } from './store'

export type OverdueRow = { subscriberId: string; campaignId: string; step: number; dueAt: string; blocked: string | null }
export type DuplicateRow = { subscriberId: string; campaignId: string; step: number; sends: number; lastAt: string }
export type DripHealthInput = { brand: string; now: Date; activeCampaigns: string[]; overdue: OverdueRow[]; duplicates: DuplicateRow[]; lastCronRunAt: string | null; cronIntervalMs: number }
export type DripHealthFinding = { kind: 'overdue' | 'blocked' | 'cron-stale' | 'duplicate-send'; fingerprint: string; title: string; detail: string }

export const OVERDUE_GRACE_MS = 24 * 60 * 60_000
/** /api/cron/nurture-drip runs daily (vercel.json). */
export const RCG_DRIP_CRON_INTERVAL_MS = 24 * 60 * 60_000
export const RCG_DRIP_CRON_JOB = 'nurture-drip'
export const RCG_NURTURE_BRAND = 'RCG'

const hoursSince = (isoTime: string, now: Date) => Math.round((now.getTime() - Date.parse(isoTime)) / 3_600_000)

export function assessDripHealth(input: DripHealthInput): DripHealthFinding[] {
  const out: DripHealthFinding[] = []
  const { brand, now } = input
  const active = new Set(input.activeCampaigns)
  if (!active.size) return out
  const late = input.overdue.filter((r) => active.has(r.campaignId) && now.getTime() - Date.parse(r.dueAt) > OVERDUE_GRACE_MS)
  const stuck = late.filter((r) => !r.blocked)
  const blocked = late.filter((r) => r.blocked)
  if (stuck.length) {
    out.push({
      kind: 'overdue',
      fingerprint: `drip-health:${brand}:overdue`,
      title: `${brand} nurture: ${stuck.length} drip step(s) due more than 24h ago and not sent`,
      detail: stuck.slice(0, 10).map((r) => `subscriber ${r.subscriberId} ${r.campaignId} step ${r.step + 1}, due ${hoursSince(r.dueAt, now)}h ago`).join('\n'),
    })
  }
  if (blocked.length) {
    out.push({
      kind: 'blocked',
      fingerprint: `drip-health:${brand}:blocked`,
      title: `${brand} nurture: ${blocked.length} subscriber(s) enrolled but the drip can never send to them`,
      detail: blocked.slice(0, 10).map((r) => `subscriber ${r.subscriberId} ${r.campaignId} step ${r.step + 1}: ${r.blocked}, due ${hoursSince(r.dueAt, now)}h ago`).join('\n'),
    })
  }
  const staleAfter = input.cronIntervalMs * 2
  if (!input.lastCronRunAt || now.getTime() - Date.parse(input.lastCronRunAt) > staleAfter) {
    out.push({
      kind: 'cron-stale',
      fingerprint: `drip-health:${brand}:cron-stale`,
      title: `${brand} nurture: drip cron has not run in ${Math.round(staleAfter / 3_600_000)}h`,
      detail: input.lastCronRunAt ? `Last drip cron run ${hoursSince(input.lastCronRunAt, now)}h ago; active sequence(s): ${[...active].join(', ')}.` : `No drip cron run is recorded; active sequence(s): ${[...active].join(', ')}.`,
    })
  }
  if (input.duplicates.length) {
    out.push({
      kind: 'duplicate-send',
      fingerprint: `drip-health:${brand}:duplicate-send`,
      title: `${brand} nurture: the same drip step went to the same subscriber more than once`,
      detail: input.duplicates.slice(0, 10).map((d) => `subscriber ${d.subscriberId} ${d.campaignId} step ${d.step + 1}: ${d.sends} sends, last ${d.lastAt}`).join('\n'),
    })
  }
  return out
}

export const RCG_OVERDUE_SQL = `
select o.id::text as subscriber_id, o.lead_magnet as campaign_id, o.drip_step as step,
       coalesce(o.next_drip_at, o.created_at)::text as due_at,
       case when o.consent_at is null then 'no consent on file'
            when o.next_drip_at is null then 'added after the sequence was started and not scheduled; Save as active again starts them'
            else null end as blocked
  from ${T.optins} o
  join ${T.campaigns} c on c.id = o.lead_magnet
 where c.status = 'active' and c.deleted_at is null and o.workspace_id = $1
   and o.deleted_at is null and o.unsubscribed_at is null and o.status = 'subscribed'
   and ((o.next_drip_at is not null and o.next_drip_at < now() - interval '24 hours')
        or (o.next_drip_at is null and o.created_at < now() - interval '24 hours' and o.drip_step = 0
            and not exists (select 1 from ${T.events} e where e.subscriber_id = o.id and e.event_type = 'sent')))
 order by coalesce(o.next_drip_at, o.created_at)
 limit 50`

/** Repeat sends of one step, where the latest repeat is recent (older ones were already reported). */
export const RCG_DUPLICATE_SQL = `
select subscriber_id::text as subscriber_id, campaign_id, step_index as step, count(*)::int as sends, max(created_at)::text as last_at
  from ${T.events}
 where event_type = 'sent'
 group by subscriber_id, campaign_id, step_index
having count(*) > 1 and max(created_at) > now() - interval '48 hours'
 limit 50`

/** Stamp a drip job run. Never throws. */
export async function stampNurtureCronRun(q: Query, job: string, ok: boolean, note = ''): Promise<void> {
  try {
    await q(`insert into ${T.runs} (job, workspace_id, ok, note, at) values ($1, $2, $3, $4, now()) on conflict (job) do update set ok = excluded.ok, note = excluded.note, at = now()`, [job, RCG_WORKSPACE, ok, note.slice(0, 300)])
  } catch (err) {
    console.warn('[nurture-health] cron stamp skipped', err instanceof Error ? err.name : 'error')
  }
}

export async function collectRcgDripHealth(q: Query, now = new Date()): Promise<DripHealthInput> {
  const [campaigns, overdue, dupes, runs] = await Promise.all([
    q(`select id from ${T.campaigns} where status = 'active' and deleted_at is null and workspace_id = $1`, [RCG_WORKSPACE]),
    q(RCG_OVERDUE_SQL, [RCG_WORKSPACE]),
    q(RCG_DUPLICATE_SQL),
    // Before the first stamped run, the newest drip send stands in for the last run.
    q(`select coalesce((select at from ${T.runs} where job = $1), (select max(created_at) from ${T.events} where event_type = 'sent'))::text as at`, [RCG_DRIP_CRON_JOB]),
  ])
  return {
    brand: RCG_NURTURE_BRAND,
    now,
    activeCampaigns: campaigns.rows.map((r) => str(r.id)),
    overdue: overdue.rows.map((r) => ({ subscriberId: str(r.subscriber_id), campaignId: str(r.campaign_id), step: Number(r.step), dueAt: str(r.due_at), blocked: r.blocked == null ? null : str(r.blocked) })),
    duplicates: dupes.rows.map((r) => ({ subscriberId: str(r.subscriber_id), campaignId: str(r.campaign_id), step: Number(r.step), sends: Number(r.sends), lastAt: str(r.last_at) })),
    lastCronRunAt: runs.rows[0]?.at ? str(runs.rows[0].at) : null,
    cronIntervalMs: RCG_DRIP_CRON_INTERVAL_MS,
  }
}

/** The findings right now. Empty before the tables exist, and when no sequence is started. Never throws. */
export async function rcgDripHealthFindings(q: Query | null, now = new Date()): Promise<DripHealthFinding[]> {
  if (!q) return []
  try {
    if (!(await newsletterReadiness(q)).ready) return []
    return assessDripHealth(await collectRcgDripHealth(q, now))
  } catch {
    return []
  }
}
