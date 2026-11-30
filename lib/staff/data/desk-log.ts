/**
 * Desk log lines from RCG Staff (PLAT-577 R3), into rcg.desk_events (the platform's staff_desk_events
 * for workspace rob-referrals). Same event shape and redaction as the platform (@hskrg/social
 * buildDeskEvent). Never throws: a log line must not fail the Staff action.
 */
import { buildDeskEvent, type DeskLogInput } from '@hskrg/social'
import type { Query } from './query'

export async function recordRcgDeskEvent(q: Query, input: DeskLogInput): Promise<boolean> {
  try {
    const e = buildDeskEvent(input)
    await q(
      `insert into rcg.desk_events (id, at, actor, brand, workspace_id, desk, action, outcome, object_id, channel, request,
         response_code, platform_post_id, platform_url, error, meta, ref_event_id)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16::jsonb,$17)`,
      [e.id, e.at, e.actor, e.brand, e.workspaceId, e.desk, e.action, e.outcome, e.objectId, e.channel, e.request,
        e.responseCode, e.platformPostId, e.platformUrl, e.error, JSON.stringify(e.meta), e.refEventId],
    )
    return true
  } catch {
    return false
  }
}
