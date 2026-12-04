/**
 * RCG Staff alert mutes API (PLAT-871 line 6), the Business Rocket route
 * (web/app/api/staff/notifications/mutes/route.ts) on RCG's database. Owners only (401/403 first).
 *
 * GET    /api/staff/notifications/mutes          { ready, missing, mutes }
 * POST   /api/staff/notifications/mutes          { id, note, until? } mutes an open alert
 * DELETE /api/staff/notifications/mutes?id=...   unmutes (an UPDATE: rcg_staff has no DELETE)
 *
 * Works before the table exists: GET answers 200 with ready:false and what is missing; POST and
 * DELETE answer 503 "not set up" with the same list.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { createStaffNotificationMute, staffAlertBannerWithMutes, validateMuteInput, type MutedStaffNotification, type StaffNotification } from '@hskrg/staff-app'
import { staffApiGate } from './access'
import type { Query } from './data/query'
import { listMutes, mutesReadiness, saveMute, splitByMutes, unmute, type MutesReadiness } from './notification-mutes'
import { listRcgNotifications } from './notifications'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'private, no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

export const MUTE_NOT_SET_UP = 'Mute is not set up yet.'
const notSetUp = (r: MutesReadiness) => json({ error: `${MUTE_NOT_SET_UP} ${r.missing.join(' ')}`, ready: false, missing: r.missing }, 503)
/** Database errors never show their text (it can name tables and hosts). */
const refused = (err: unknown) => {
  const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : ''
  return json({ error: `The RCG database refused that${/^[0-9A-Z]{5}$/.test(code) ? ` (${code})` : ''}.` }, 503)
}

export async function mutesGet(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const r = await mutesReadiness(q)
  if (!r.ready || !q) return json({ ready: false, missing: r.missing, mutes: [] })
  try {
    return json({ ready: true, missing: [], mutes: await listMutes(q) })
  } catch (e) {
    return refused(e)
  }
}

/** The fingerprint is taken from the alert as it is now on the server, so the mute lifts on its own when the alert changes. */
export async function mutesPost(req: NextRequest, env: Env, q: Query | null, list: typeof listRcgNotifications = listRcgNotifications): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as { id?: unknown; note?: unknown; until?: unknown }
  const problem = validateMuteInput(body)
  if (problem) return json({ error: problem }, 400)
  const r = await mutesReadiness(q)
  if (!r.ready || !q) return notSetUp(r)
  const item = (await list(q, env)).find((n) => n.id === String(body.id))
  if (!item) return json({ error: 'That alert is not open any more.' }, 404)
  const mute = createStaffNotificationMute({ item, note: String(body.note), mutedBy: g.email, until: typeof body.until === 'string' && body.until ? body.until : null })
  try {
    await saveMute(q, mute)
  } catch (e) {
    return refused(e)
  }
  return json({ mute })
}

export async function mutesDelete(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const id = req.nextUrl.searchParams.get('id')?.trim()
  if (!id) return json({ error: 'id is required' }, 400)
  const r = await mutesReadiness(q)
  if (!r.ready || !q) return notSetUp(r)
  try {
    return json({ ok: true, unmuted: await unmute(q, id, g.email) })
  } catch (e) {
    return refused(e)
  }
}

export type RcgAlertState = {
  /** Banner line, or null when nothing is open. */
  text: string | null
  open: StaffNotification[]
  muted: MutedStaffNotification[]
  mutes: MutesReadiness
}

const EMPTY: RcgAlertState = { text: null, open: [], muted: [], mutes: { ready: false, missing: [] } }

/** What the Notifications page and the Staff banner show. Never throws. */
export async function rcgAlertState(q: Query | null, env: Env = process.env, now = Date.now()): Promise<RcgAlertState> {
  try {
    const items = await listRcgNotifications(q, env, new Date(now))
    const split = await splitByMutes(q, items, now)
    const banner = staffAlertBannerWithMutes(items, split.muted.map((m) => m.mute), now)
    return { text: banner.text, open: split.open, muted: split.muted, mutes: split.readiness }
  } catch {
    return EMPTY
  }
}

/** The banner must never hold the Staff bar: past `ms` it shows nothing (the page still lists everything). */
export async function rcgBannerState(q: Query | null, env: Env = process.env, ms = 3000): Promise<RcgAlertState> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const late = new Promise<RcgAlertState>((resolve) => {
    timer = setTimeout(() => resolve(EMPTY), ms)
  })
  try {
    return await Promise.race([rcgAlertState(q, env), late])
  } finally {
    clearTimeout(timer)
  }
}

