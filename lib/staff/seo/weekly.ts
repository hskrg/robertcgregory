/**
 * RCG's weekly SEO job (PLAT-871 line 9): the Monday run the shared shell's SEO card promises
 * ("Autonomous Monday jobs show up on this desk"), mirroring Business Rocket's Monday SEO crons
 * (gsc-pull, health, tech-crawl, then the engine that turns findings into tickets). It only runs
 * what the SEO desk's own buttons run, in order, and saves to the same row. Read-only towards
 * Google and the public site. Each step is independent: one failing does not stop the next.
 *
 * GET /api/cron/seo-weekly, Bearer CRON_SECRET.
 */
import { timingSafeEqual } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import type { Query } from '../data/query'
import { runSeoEngine, runTechnicalCrawl } from './desk'
import { pullSeoSnapshot, runSeoHealth, type SeoDeps } from './google'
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
  const google = row.connected && Boolean(row.siteUrl)
  const notConnected = 'Skipped: Search Console is not connected with a robertcgregory.com property.'
  const run = async (step: WeeklyStep['step'], fn: () => Promise<string>, skip?: string) => {
    if (skip) return void out.push({ step, ok: true, note: skip })
    try {
      out.push({ step, ok: true, note: await fn() })
    } catch (e) {
      out.push({ step, ok: false, note: reason(e) })
    }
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
  const ready = await seoReadiness(q)
  if (!ready.ready || !q) return json({ ok: true, ready: false, missing: ready.missing, steps: [] })
  const now = extra.now?.() || new Date()
  const done = await runWeeklySeo(q, { env, ...extra }, steps)
  // The desk shows when the weekly job last ran and what each step did.
  const row = await getSeoRow(q).catch(() => null)
  if (row) await saveSeoJson(q, 'desk', { ...row.desk, pullStatus: { ...(row.desk.pullStatus || {}), weekly: { at: now.toISOString(), steps: done } } }).catch(() => null)
  return json({ ok: done.every((s) => s.ok), ready: true, steps: done })
}
