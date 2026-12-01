/**
 * PLAT-539 By hand desk API: GET /api/staff/community (communities, drafts with their preflight,
 * today's tasks), POST (add a community or a draft) and PATCH (save, fix in code, approve, mark
 * posted, skip, restore). Owners only (401/403 first). No database: 503 "Connecting soon".
 * Nothing here posts to any community.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { staffApiGate } from './access'
import { connectingSoonMessage } from './connecting'
import { addCommunity, addDraft, communityView, saveCommunity, saveDraft } from './data/community-actions'
import type { Query } from './data/query'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }

function guard(req: NextRequest, env: Env, q: Query | null): { email: string; q: Query } | { response: NextResponse } {
  const g = staffApiGate(req, env)
  if ('response' in g) return g
  if (!q) return { response: NextResponse.json({ error: connectingSoonMessage('By hand'), connected: false }, { status: 503, headers: NO_STORE }) }
  return { email: g.email, q }
}

const failed = (err: unknown) =>
  NextResponse.json(
    { error: `Could not update By hand${(err as { code?: string }).code ? ` (${(err as { code?: string }).code})` : ''}.` },
    { status: 500, headers: NO_STORE },
  )

const reply = (out: { ok: boolean }) => NextResponse.json(out, { status: out.ok ? 200 : 400, headers: NO_STORE })

export async function communityGet(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  try {
    return NextResponse.json(await communityView(g.q), { headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

/** POST { type: 'community', kind, name, url, ... } or { type: 'draft', communityId, body, ... }. */
export async function communityAdd(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>
  try {
    if (body.type === 'community') return reply(await addCommunity(g.q, g.email, body))
    if (body.type === 'draft') return reply(await addDraft(g.q, g.email, body))
    return reply({ ok: false, error: 'Add a community or a draft.' } as { ok: false; error: string })
  } catch (err) {
    return failed(err)
  }
}

/** PATCH { type: 'community', id, action, fields } or { type: 'draft', id, action, fields, postedUrl }. */
export async function communitySave(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>
  try {
    if (body.type === 'community') return reply(await saveCommunity(g.q, g.email, body))
    if (body.type === 'draft') return reply(await saveDraft(g.q, g.email, body))
    return reply({ ok: false, error: 'Unknown item.' } as { ok: false; error: string })
  } catch (err) {
    return failed(err)
  }
}
