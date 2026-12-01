/**
 * PLAT-576 Roles desk API: GET /api/staff/roles, POST /api/staff/roles (quick add), PATCH
 * /api/staff/roles (save, approve, archive, restore) and POST /api/staff/roles/sync (Run sync now).
 * Owners only (401/403 first). No database: 503 "Connecting soon".
 *
 * GET /api/cron/sync-roles runs the same sync on a schedule, with `Authorization: Bearer
 * $CRON_SECRET`. No CRON_SECRET: 503, so the route does nothing until Rob sets it.
 *
 * PLAT-677: a successful save or sync revalidates the public pages at their new slug
 * (/find-projects, see lib/roles/revalidate.ts). Synced roles still wait for Staff approval.
 */
import { timingSafeEqual } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import { revalidatePublicRoles, type Revalidate } from '@/lib/roles/revalidate'
import { runRoleSync } from '@/lib/roles/sync'
import type { FetchLike } from '@/lib/roles/sources'
import { staffApiGate } from './access'
import { connectingSoonMessage } from './connecting'
import type { Query } from './data/query'
import { quickAddRole, rolesView, saveRole } from './data/role-actions'
import { recordRcgDeskEvent } from './data/desk-log'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }

function guard(req: NextRequest, env: Env, q: Query | null): { email: string; q: Query } | { response: NextResponse } {
  const g = staffApiGate(req, env)
  if ('response' in g) return g
  if (!q) return { response: NextResponse.json({ error: connectingSoonMessage('Roles'), connected: false }, { status: 503, headers: NO_STORE }) }
  return { email: g.email, q }
}

const failed = (err: unknown) =>
  NextResponse.json(
    { error: `Could not update roles${(err as { code?: string }).code ? ` (${(err as { code?: string }).code})` : ''}.` },
    { status: 500, headers: NO_STORE },
  )

export async function rolesGet(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  try {
    return NextResponse.json(await rolesView(g.q), { headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

export async function rolesAdd(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>
  try {
    const out = await quickAddRole(g.q, g.email, body)
    return NextResponse.json(out, { status: out.ok ? 200 : 400, headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

export async function rolesSave(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>
  try {
    const out = await saveRole(g.q, g.email, body)
    if (out.ok) revalidatePublicRoles()
    return NextResponse.json(out, { status: out.ok ? 200 : 400, headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

export async function syncAndLog(q: Query, actor: string, f: FetchLike, revalidate?: Revalidate) {
  const out = await runRoleSync({ q, fetch: f, actor })
  revalidatePublicRoles(revalidate)
  const line = out.platforms
    .map(
      (p) =>
        `${p.platform}: ${p.error || `${p.sitemapJobs} in sitemap, ${p.added} queued, ${p.needsLink} need a link, ${p.archived + p.closed} archived, ${p.changed} changed (${p.requeued} back to the queue), ${p.unchanged} unchanged, ${p.deferred} wait for the next run`}${p.disallowed ? `, ${p.disallowed} skipped by robots.txt` : ''}${p.cache ? '' : ' (page cache not set up yet)'}`,
    )
    .join('; ')
  await recordRcgDeskEvent(q, {
    desk: 'referrals',
    action: 'note',
    outcome: out.platforms.some((p) => p.error) ? 'failed' : 'info',
    brand: 'RCG',
    workspaceId: 'rob-referrals',
    objectId: 'rob-roles-sync',
    actor,
    request: `Roles sync. ${line}`,
    meta: { step: 'roles_sync', robotsSkipped: out.disallowed.slice(0, 20) },
  })
  return out
}

export async function rolesSyncNow(req: NextRequest, env: Env, q: Query | null, f: FetchLike = fetch) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  try {
    return NextResponse.json({ ok: true, ...(await syncAndLog(g.q, g.email, f)) }, { headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}

function bearerOk(req: NextRequest, secret: string): boolean {
  const got = Buffer.from(req.headers.get('authorization') || '')
  const want = Buffer.from(`Bearer ${secret}`)
  return got.length === want.length && timingSafeEqual(got, want)
}

export async function rolesCron(req: NextRequest, env: Env, q: Query | null, f: FetchLike = fetch) {
  const secret = env.CRON_SECRET?.trim() || ''
  if (!secret) return NextResponse.json({ error: 'Roles sync is not scheduled (no CRON_SECRET).' }, { status: 503, headers: NO_STORE })
  if (!bearerOk(req, secret)) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401, headers: NO_STORE })
  if (!q) return NextResponse.json({ error: connectingSoonMessage('Roles') }, { status: 503, headers: NO_STORE })
  try {
    return NextResponse.json({ ok: true, ...(await syncAndLog(q, 'roles-cron', f)) }, { headers: NO_STORE })
  } catch (err) {
    return failed(err)
  }
}
