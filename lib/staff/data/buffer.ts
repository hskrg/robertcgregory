/**
 * PLAT-612: RCG's own Buffer login (owner rcg, env BUFFER_API_KEY_RCG), status only.
 * Reads the rcg.buffer_connection view (db/rcg_buffer_view.sql: owner rcg only, no secret column).
 * The key is never read, returned or logged; only whether one is stored or set in env.
 */
import { BUFFER_ACCOUNTS, applyBufferEnvKeyFallback, bufferWarnings, parseBufferConnectionPublic, type BufferConnectionPublic } from '@hskrg/social'
import { robBufferChannelNames } from '@hskrg/rcg'
import type { SocialStaffApi } from '@hskrg/social-staff'
import type { Query } from './query'

export const RCG_BUFFER_OWNER = 'rcg' as const

export type RcgBufferMap = Awaited<ReturnType<NonNullable<SocialStaffApi['bufferMap']>>>

/** Postgres "undefined table" / "permission denied": the view is not applied on this database yet. */
const VIEW_MISSING = new Set(['42P01', '42501'])

export const RCG_BUFFER_VIEW_MISSING =
  'RCG Staff cannot read the RCG Buffer map yet (db/rcg_buffer_view.sql is not applied). Status below is from the environment only.'

/**
 * PLAT-559: the RCG channels linked on RCG's Buffer login (a key is stored and the channel is
 * mapped). TikTok, Facebook and Instagram all send through it; an unlinked one shows "connect in
 * Buffer" and is never posted by hand.
 */
export function rcgBufferLinked(map: RcgBufferMap): Set<string> {
  const login = map.logins.find((l) => l.owner === RCG_BUFFER_OWNER)
  const out = new Set<string>()
  if (!login?.keyStored) return out
  for (const c of login.channels) if (c.bufferChannelId) out.add(c.channel)
  return out
}

/**
 * PLAT-663: the Buffer channel names the hskrg.com "Refresh RCG Buffer map" read from the Buffer
 * API and stored with the map, by network. Empty for a channel that is not mapped or has no name yet.
 */
export function rcgBufferNames(map: RcgBufferMap): Partial<Record<string, string>> {
  const login = map.logins.find((l) => l.owner === RCG_BUFFER_OWNER)
  return robBufferChannelNames(login?.channels || [])
}

/** rcgBufferLinked from the database; never throws (an unreadable map links nothing). */
export async function rcgBufferLinkedNetworks(q: Query, env: Record<string, string | undefined> = process.env): Promise<Set<string>> {
  return rcgBufferMap(q, env).then(rcgBufferLinked, () => new Set<string>())
}

export async function rcgBufferMap(q: Query, env: Record<string, string | undefined>): Promise<RcgBufferMap> {
  let stored: BufferConnectionPublic | null = null
  let names: Partial<Record<string, string>> = {}
  let viewMissing = false
  try {
    // `*` reads key_source when the view has it (PLAT-612 QA 11/30) and still works on the older
    // view without it. The view never has a secret column.
    const r = await q(`select * from rcg.buffer_connection limit 1`)
    const parsed = parseBufferConnectionPublic(r.rows[0])
    // The view is owner 'rcg' only; anything else is never read as RCG's login.
    stored = parsed?.owner === RCG_BUFFER_OWNER ? parsed : null
    // PLAT-663: names come from the stored channels jsonb (read here, not through the parser).
    if (stored) names = robBufferChannelNames(r.rows[0]?.channels)
  } catch (err) {
    if (!VIEW_MISSING.has(String((err as { code?: string }).code || ''))) throw err
    viewMissing = true
  }
  const view = applyBufferEnvKeyFallback(stored, RCG_BUFFER_OWNER, env)
  const plan = BUFFER_ACCOUNTS.find((a) => a.owner === RCG_BUFFER_OWNER)?.channels || []
  const channels = plan.map((slot) => {
    const row = view?.channels.find((c) => c.workspaceId === slot.workspaceId && c.channel === slot.channel)
    return {
      label: slot.label,
      workspaceId: slot.workspaceId,
      channel: slot.channel,
      bufferChannelId: row?.bufferChannelId || '',
      cutover: Boolean(row?.cutover),
      // PLAT-663: display only (posting routes by bufferChannelId).
      ...(row?.bufferChannelId && names[slot.channel] ? { name: names[slot.channel] } : {}),
    }
  })
  const warnings = [...(viewMissing ? [RCG_BUFFER_VIEW_MISSING] : []), ...bufferWarnings(view, RCG_BUFFER_OWNER)]
  return {
    logins: [
      {
        owner: RCG_BUFFER_OWNER,
        organizationId: view?.organizationId || '',
        blockers: [],
        keyStored: Boolean(view?.connected),
        ...(view?.keySource ? { keySource: view.keySource } : {}),
        lastOkAt: view?.lastOkAt || null,
        warnings,
        channels,
      },
    ],
  }
}
