/**
 * RCG's weekly SEO job (PLAT-871 line 9): the Monday run the shared shell's SEO card promises
 * ("Autonomous Monday jobs show up on this desk"), mirroring Business Rocket's Monday SEO crons
 * (gsc-pull, health, tech-crawl, then the engine that turns findings into tickets). It only runs
 * what the SEO desk's own buttons run, in order, and saves to the same row. Read-only towards
 * Google and the public site. A step that fails for its own reason does not stop the next.
 *
 * PLAT-1067: SEO_PRODUCTION_ENABLED must be exactly "true". Off, the cron answers 200 { ok, paused: true }
 * right after the auth check, with one log line: no DB read or write, no Google or PageSpeed call.
 * PLAT-1068: the first 401/403/429 from Google, PageSpeed or Business Rocket's Google proxy stops the WHOLE
 * run (every later step is skipped, nothing else is sent) and files one board card. A Google 401 or
 * invalid_grant sets the reconnect flag: later runs skip the Google steps until Google is connected again.
 *
 * GET /api/cron/seo-weekly, Bearer CRON_SECRET.
 */
import { timingSafeEqual } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import type { Query } from '../data/query'
import { SEO_PRODUCTION_OFF_LOG, seoProductionGate } from '@hskrg/seo'
import { runSeoEngine, runTechnicalCrawl } from './desk'
import { finishSeoRun, pullSeoSnapshot, runSeoHealth, withSeoRunGuard, type SeoDeps } from './google'
import { isSeoVendorStopError } from './production'
import { getSeoRow, saveSeoJson, seoReadiness } from './store'

type Env = Record<string, string | undefined>
export type WeeklyStep = { step: 'search-console' | 'health' | 'crawl' | 'tickets'; ok: boolean; note: string }
export type WeeklySteps = { pull: typeof pullSeoSnapshot; health: typeof runSeoHealth; crawl: typeof runTechnicalCrawl; engine: typeof runSeoEngine }
const STEPS: WeeklySteps = { pull: pullSeoSnapshot, health: runSeoHealth, crawl: runTechnicalCrawl, engine: runSeoEngine }
const NO_STORE = { 'Cache-Control': 'private, no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

/** A short reason that never carries a database message, an address or a secret. */
function reason(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err && /^[0-9A-Z]{5}$/.test(String((err as { code: unknown }).code))) return `The RCG database refused that (${String((err as { code: unknown }).code)}).`
  const raw = err instanceof Error && err.message ? err.message : 'failed'
  return raw.replace(/[^\s@]+@[^\s@]+/g, '[email]').replace(/(key|token|secret|bearer)(["'\s:=]+)[^\s"',]+/gi, '$1$2[redacted]').slice(0, 200)
}

export async function runWeeklySeo(q: Query, deps: SeoDeps, steps: WeeklySteps = STEPS): Promise<WeeklyStep[]> {
  const out: WeeklyStep[] = []
  const row = await getSeoRow(q)
  const reconnect = row.desk.googleReconnect
  const google = row.connected && Boolean(row.siteUrl) && !reconnect
  const notConnected = reconnect
    ? `Skipped: Google is not called until it is connected again. ${reconnect.step}`
    : 'Skipped: Search Console is not connected with a robertcgregory.com property.'
  let stopped: string | null = null
  const run = async (step: WeeklyStep['step'], fn: () => Promise<string>, skip?: string) => {
    // PLAT-1068: after the first vendor stop, nothing else in this run runs.
    if (stopped) return void out.push({ step, ok: false, note: `Not run: ${stopped}` })
    if (skip) return void out.push({ step, ok: true, note: skip })
    try {
      out.push({ step, ok: true, note: await fn() })
    } catch (e) {
      out.push({ step, ok: false, note: reason(e) })
    }
    if (deps.guard?.stop) stopped = `this run stopped after ${deps.guard.stop.vendor} answered ${deps.guard.stop.status}.`
  }
  await run('search-console', async () => (await steps.pull(q, deps), 'Pulled the last 28 days.'), google ? undefined : notConnected)
  await run('health', async () => `${(await steps.health(q, deps))?.alerts ?? 0} open alert(s).`, google ? undefined : notConnected)
  await run('crawl', async () => (await steps.crawl(q, deps), 'Crawled robertcgregory.com (read-only).'))
  await run('tickets', async () => (await steps.engine(q, deps), 'Fix tickets refreshed from the crawl and the queries.'))
  return out
}

export async function seoWeeklyCron(req: NextRequest, env: Env, q: Query | null, extra: Partial<SeoDeps> = {}, steps: WeeklySteps = STEPS): Promise<NextResponse> {
  const secret = String(env.CRON_SECRET || '').trim()
  if (!secret) return json({ error: 'Not scheduled (no CRON_SECRET).' }, 503)
  const got = Buffer.from(req.headers.get('authorization') || '')
  const want = Buffer.from(`Bearer ${secret}`)
  if (got.length !== want.length || !timingSafeEqual(got, want)) return json({ error: 'Unauthorized.' }, 401)
  // PLAT-1067: SEO kill switch, first after auth: nothing is read, written or sent while it is off.
  if (!seoProductionGate('rcg seo-weekly cron', { env })) return json({ ok: true, paused: true, reason: SEO_PRODUCTION_OFF_LOG })
  const ready = await seoReadiness(q)
  if (!ready.ready || !q) return json({ ok: true, ready: false, missing: ready.missing, steps: [] })
  const now = extra.now?.() || new Date()
  const deps = withSeoRunGuard({ env, ...extra })
  const done = await runWeeklySeo(q, deps, steps)
  // PLAT-1068: one card for a stop (and the reconnect flag for a dead Google sign-in).
  const stop = await finishSeoRun(q, deps).catch((e) => {
    console.error('[seo-weekly] could not record the stop', isSeoVendorStopError(e) ? e.message : reason(e))
    return deps.guard.stop
  })
  // The desk shows when the weekly job last ran and what each step did.
  const row = await getSeoRow(q).catch(() => null)
  if (row) await saveSeoJson(q, 'desk', { ...row.desk, pullStatus: { ...(row.desk.pullStatus || {}), weekly: { at: now.toISOString(), steps: done } } }).catch(() => null)
  return json({ ok: done.every((s) => s.ok), ready: true, steps: done, ...(stop ? { stopped: { vendor: stop.vendor, status: stop.status, needsReconnect: stop.needsReconnect } } : {}) })
}
