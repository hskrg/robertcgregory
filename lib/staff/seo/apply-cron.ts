/**
 * PLAT-1097: the two cron entry points of RCG's SEO change loop (Bearer CRON_SECRET):
 *   GET /api/cron/seo-apply     sync, approve and apply on the direct lane (RCG blog posts), verify, auto-undo
 *   GET /api/cron/seo-pr-lane   approve app-page changes, then the shared PR lane (bot PR, own merge, deploy, verify)
 * SEO_PRODUCTION_ENABLED must be exactly "true": off, both answer 200 { paused } right after auth with nothing read,
 * written or sent. SEO_SITE_WRITES_PAUSED (not exactly "false"): no approval, no write and no new PR; verify, merges of
 * reverts and undo still run. Without rcg.seo_changes both answer { ready: false } and change nothing.
 */
import { timingSafeEqual } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import { SEO_PRODUCTION_OFF_LOG, seoProductionGate } from '@hskrg/seo'
import type { SeoScreenshotter } from '@hskrg/seo/final-qa'
import type { Query } from '../data/query'
import { liveFetchRaw, runSeoApplyJob, type SeoApplyDeps } from './auto-apply'
import { seoChangeCardDeps } from './cards'
import { seoChangesReady } from './changes'
import { liveSeoPrLaneDeps, RCG_PR_PATHS, runSeoPrLaneJob } from './pr-lane'
import { seoReadiness } from './store'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'private, no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

/** The headless browser for the QA screenshots (lib/staff/seo/screenshotter.ts). Swappable for tests. */
export const seoApplyRuntime: { screenshotter: () => Promise<SeoScreenshotter | null> } = {
  screenshotter: async () => (await import('./screenshotter')).rcgSeoScreenshotter(),
}

function authorized(req: NextRequest, env: Env): NextResponse | null {
  const secret = String(env.CRON_SECRET || '').trim()
  if (!secret) return json({ error: 'Not scheduled (no CRON_SECRET).' }, 503)
  const got = Buffer.from(req.headers.get('authorization') || '')
  const want = Buffer.from(`Bearer ${secret}`)
  if (got.length !== want.length || !timingSafeEqual(got, want)) return json({ error: 'Unauthorized.' }, 401)
  return null
}

async function baseDeps(env: Env): Promise<SeoApplyDeps> {
  return {
    env,
    now: () => new Date(),
    fetchRaw: liveFetchRaw((input, init) => globalThis.fetch(input, init)),
    screenshotter: await seoApplyRuntime.screenshotter(),
    qa: {},
    fileCard: (card) => seoChangeCardDeps.file(card),
  }
}

async function ready(q: Query | null): Promise<string[] | null> {
  const a = await seoReadiness(q)
  const b = await seoChangesReady(q)
  const missing = [...a.missing, ...b.missing]
  return missing.length ? missing : null
}

export async function seoApplyCron(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const denied = authorized(req, env)
  if (denied) return denied
  if (!seoProductionGate('rcg seo-apply cron', { env })) return json({ ok: true, paused: true, reason: SEO_PRODUCTION_OFF_LOG })
  const missing = await ready(q)
  if (missing || !q) return json({ ok: true, ready: false, missing })
  const out = await runSeoApplyJob(q, await baseDeps(env), RCG_PR_PATHS)
  return json({ ok: !out.stoppedAt, ready: true, ...out })
}

export async function seoPrLaneCron(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const denied = authorized(req, env)
  if (denied) return denied
  if (!seoProductionGate('rcg seo-pr-lane cron', { env })) return json({ ok: true, paused: true, reason: SEO_PRODUCTION_OFF_LOG })
  const missing = await ready(q)
  if (missing || !q) return json({ ok: true, ready: false, missing })
  const out = await runSeoPrLaneJob(q, liveSeoPrLaneDeps(await baseDeps(env)))
  return json({ ok: !out.stoppedAt, ready: true, ...out })
}
