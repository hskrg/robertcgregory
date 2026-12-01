/**
 * PLAT-658 keyword alerts API: GET /api/staff/community/alerts (saved keywords and suggestions),
 * POST (Check now: read-only Reddit search feeds), PATCH (save keywords, make a draft from a
 * suggestion, dismiss or restore). Owners only (401/403 first). Nothing here posts or replies.
 * There is no schedule: a cron would need a CRON_SECRET (an env change), so Check now is by hand.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { sharedCheckDeps, type CheckDeps } from '@/lib/community/reddit-alerts'
import { staffApiGate } from './access'
import { connectingSoonMessage } from './connecting'
import { alertsView, runAlertCheck, saveAlertMatch, saveAlertSettings } from './data/community-alerts'
import type { Query } from './data/query'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }

const failed = (err: unknown) =>
  NextResponse.json(
    { error: `Could not update keyword alerts${(err as { code?: string }).code ? ` (${(err as { code?: string }).code})` : ''}.` },
    { status: 500, headers: NO_STORE },
  )
const reply = (out: { ok: boolean }) => NextResponse.json(out, { status: out.ok ? 200 : 400, headers: NO_STORE })
const noDb = () => NextResponse.json({ error: connectingSoonMessage('By hand'), connected: false }, { status: 503, headers: NO_STORE })

export async function alertsGet(req: NextRequest, env: Env, q: Query | null) {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  if (!q) return noDb()
  try {
    return NextResponse.json(await alertsView(q), { headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

/** POST { keywords?, subreddits? }: Check now. The body is used only until keywords are saved. */
export async function alertsCheck(req: NextRequest, env: Env, q: Query | null, deps: CheckDeps = sharedCheckDeps()) {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>
  try {
    return reply(await runAlertCheck(q, g.email, body, deps))
  } catch (err) {
    return failed(err)
  }
}

/** PATCH { type: 'settings', keywords, subreddits } or { type: 'match', id, action: draft | dismiss | restore }. */
export async function alertsSave(req: NextRequest, env: Env, q: Query | null) {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  if (!q) return noDb()
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>
  try {
    if (body.type === 'settings') return reply(await saveAlertSettings(q, g.email, body))
    if (body.type === 'match') return reply(await saveAlertMatch(q, g.email, body))
    return reply({ ok: false, error: 'Unknown item.' } as { ok: false; error: string })
  } catch (err) {
    return failed(err)
  }
}
