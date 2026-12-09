/**
 * PLAT-871 line 9: the RCG Marketing scorecard (goals against results from RCG's own data) and the
 * weekly SEO job. No database: the stores are driven by a recording fake.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { defaultGoalsForOrg } from '@hskrg/marketing-ops-staff'
import type { Query } from './data/query'
import { rcgShell } from './desks'
import { GOALS_NOT_SET_UP, scorecardGet, scorecardPatch } from './marketing-api'
import { cleanGoals, goalsReadiness, seoActuals } from './marketing/scorecard'
import { emptySeoRow } from './seo/store'
import { runWeeklySeo, seoWeeklyCron, type WeeklySteps } from './seo/weekly'
import { SESSION_COOKIE, signSession } from './session'
import { rcgTableChecks } from '../site/health'

const root = join(import.meta.dirname, '..', '..')
// PLAT-1067: SEO production on, so the weekly SEO cron runs (it pauses unless SEO_PRODUCTION_ENABLED is exactly "true").
const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com', CRON_SECRET: 'c'.repeat(16), SEO_PRODUCTION_ENABLED: 'true' }
const req = (who: string | null, init: { method?: string; body?: unknown } = {}) =>
  new NextRequest('https://robertcgregory.com/api/staff/marketing/scorecard', { method: init.method || 'GET', headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}` } : {}, ...(init.body ? { body: JSON.stringify(init.body) } : {}) })
const SITE = 'sc-domain:robertcgregory.com'

/** RCG's database as the scorecard reads it. `goals: undefined` = the goals table does not exist yet. */
function fakeDb(opts: { goals?: unknown[] | null; seo?: Record<string, unknown> | null; blog?: number; social?: number } = {}) {
  const writes: { text: string; params: unknown[] }[] = []
  let goals = opts.goals
  const q: Query = async (text, params = []) => {
    if (/to_regclass\(\$1\) is not null/.test(text)) return { rows: [{ present: params[0] === 'rcg.marketing_goals' ? goals !== undefined : true }] }
    if (/has_table_privilege/.test(text)) return { rows: [{ s: true, i: true, u: true }] }
    if (/^\s*insert into rcg\.marketing_goals/.test(text)) {
      writes.push({ text, params })
      goals = JSON.parse(String(params[2]))
      return { rows: [] }
    }
    if (/from rcg\.marketing_goals/.test(text)) return { rows: goals ? [{ goals }] : [] }
    if (/from rcg\.seo_workspace/.test(text)) return { rows: opts.seo ? [opts.seo] : [] }
    if (/from staff_referral_blog_posts/.test(text)) return { rows: [{ n: opts.blog ?? 0 }] }
    if (/from rcg\.social_posts/.test(text)) return { rows: [{ n: opts.social ?? 0 }] }
    if (/^\s*(insert|update|delete)/i.test(text)) writes.push({ text, params })
    return { rows: [] }
  }
  return { q, writes }
}
const seoRow = {
  google_email: 'rob@robertcgregory.com', connected: true, linked: true, site_url: SITE, sites: [SITE], desk: {},
  snapshot: { importedAt: '2026-12-01T10:00:00.000Z', rows: [{ query: 'a', clicks: 300, impressions: 6000, position: 4 }, { query: 'b', clicks: 100, impressions: 6000, position: 18 }] },
  health: { checkedAt: '2026-12-02T10:00:00.000Z', alerts: [{ id: 'x' }], ga4: { importedAt: '2026-12-02T10:00:00.000Z', totals: { sessions: 800 } } },
}
type Cell = { kpiId: string; period: string; actual: number | null; target: number; status: string; note?: string }
const cellOf = (cells: Cell[], kpiId: string, period: string) => cells.find((c) => c.kpiId === kpiId && c.period === period)!

test('PLAT-871 scorecard: owners only; it shows with the default goals before the goals table exists', async () => {
  const { q, writes } = fakeDb({ seo: seoRow, blog: 1, social: 6 })
  assert.equal((await scorecardGet(req(null), env, q)).status, 401)
  assert.equal((await scorecardGet(req('someone@example.com'), env, q)).status, 403)
  const res = await scorecardGet(req('rob@example.com'), env, q)
  assert.equal(res.status, 200)
  const body = await res.json()
  assert.equal(body.goalsReady, false)
  assert.match(body.missing[0], /rcg\.marketing_goals does not exist yet.*db\/plat-871-rcg-marketing-goals\.sql/)
  assert.deepEqual(Object.keys(body.goals), ['rcg'])
  assert.equal(body.goals.rcg.length, defaultGoalsForOrg('rcg').length)
  assert.deepEqual(body.scorecard.orgs.map((o: { orgId: string }) => o.orgId), ['rcg'], 'only RCG, never another brand')
  const cells = body.scorecard.orgs[0].cells as Cell[]
  // 28-day pull as a weekly average; the numbers come from the saved SEO row, the blog and the social posts.
  assert.equal(cellOf(cells, 'seo.organic_clicks', 'weekly').actual, 100)
  assert.equal(cellOf(cells, 'seo.organic_impressions', 'weekly').actual, 3000)
  assert.equal(cellOf(cells, 'seo.organic_sessions', 'weekly').actual, 200)
  assert.equal(cellOf(cells, 'seo.top10_keywords', 'weekly').actual, 1)
  assert.equal(cellOf(cells, 'seo.health_open', 'daily').actual, 1)
  assert.equal(cellOf(cells, 'seo.posts_published', 'weekly').actual, 1)
  assert.equal(cellOf(cells, 'social.posts_published', 'weekly').actual, 6)
  assert.equal(cellOf(cells, 'social.posts_published', 'weekly').status, 'green')
  // What RCG does not measure is gray (null), never a made-up 0.
  const gray = cellOf(cells, 'seo.referring_domains', 'monthly')
  assert.deepEqual([gray.actual, gray.status], [null, 'gray'])
  assert.equal(cells.some((c) => c.kpiId.startsWith('ads.')), false)
  // PLAT-830 (contracts 1.3.9): RCG's referral email is on the scorecard; not fed yet, so gray, never a made-up 0.
  const outbound = cells.filter((c) => c.kpiId.startsWith('outbound.')).map((c) => [c.kpiId, c.period, c.actual, c.status])
  assert.deepEqual(outbound.sort(), [['outbound.emails_sent', 'daily', null, 'gray'], ['outbound.replies', 'weekly', null, 'gray']])
  assert.equal(writes.length, 0, 'reading the scorecard writes nothing')
})

test('PLAT-871 scorecard: with nothing connected every SEO cell is gray with the reason', async () => {
  const cells = seoActuals(emptySeoRow(), '2026-12-03T00:00:00.000Z')
  assert.ok(cells.every((c) => c.value === null && c.note))
  assert.equal(cells.find((c) => c.kpiId === 'seo.organic_clicks')!.note, 'Search Console is not connected.')
  const none = await (await scorecardGet(req('rob@example.com'), env, null)).json()
  assert.equal(none.scorecard.orgs[0].overall, 'gray')
  assert.match(none.missing[0], /RCG_DATABASE_URL is not set/)
})

test('PLAT-871 scorecard: saving my targets needs the table, takes only known goals for RCG, and never deletes', async () => {
  const goal = { kpiId: 'seo.organic_clicks', period: 'weekly', target: 200 }
  const before = fakeDb({})
  const notYet = await scorecardPatch(req('rob@example.com', { method: 'PATCH', body: { orgId: 'rcg', goals: [goal] } }), env, before.q)
  assert.equal(notYet.status, 503)
  assert.ok((await notYet.json()).error.startsWith(GOALS_NOT_SET_UP))
  assert.equal(before.writes.length, 0)

  const db = fakeDb({ goals: null, seo: seoRow })
  assert.equal((await scorecardPatch(req(null, { method: 'PATCH', body: { orgId: 'rcg', goals: [goal] } }), env, db.q)).status, 401)
  assert.equal((await scorecardPatch(req('rob@example.com', { method: 'PATCH', body: { orgId: 'businessrocket', goals: [goal] } }), env, db.q)).status, 400)
  assert.equal((await scorecardPatch(req('rob@example.com', { method: 'PATCH', body: { orgId: 'rcg', goals: [{ kpiId: 'made.up', period: 'weekly', target: 1 }] } }), env, db.q)).status, 400)
  assert.equal((await scorecardPatch(req('rob@example.com', { method: 'PATCH', body: { orgId: 'rcg', goals: [{ ...goal, target: -1 }] } }), env, db.q)).status, 400)
  assert.equal(db.writes.length, 0)
  assert.equal((await scorecardPatch(req('rob@example.com', { method: 'PATCH', body: { orgId: 'rcg', goals: [goal] } }), env, db.q)).status, 200)
  assert.equal(db.writes.length, 1)
  assert.equal(db.writes[0]!.params[3], 'rob@example.com')
  assert.doesNotMatch(db.writes[0]!.text, /\bdelete\b/i)
  const after = await (await scorecardGet(req('rob@example.com'), env, db.q)).json()
  assert.equal(after.goalsReady, true)
  const cell = cellOf(after.scorecard.orgs[0].cells, 'seo.organic_clicks', 'weekly')
  assert.deepEqual([cell.target, cell.actual, cell.status], [200, 100, 'red'])
  // The label, channel and direction always come from the scorecard's own goal, not from the request.
  assert.equal(cleanGoals([{ ...goal, label: 'x', direction: 'at_most' }])![0]!.direction, 'at_least')
  assert.deepEqual(await goalsReadiness(null).then((r) => r.ready), false)
})

test('PLAT-871 scorecard: the desk is on the shell, uses the shared screen, first person, with a Health row', async () => {
  const desk = rcgShell({}).desks.find((d) => d.id === 'marketing-scorecard')!
  assert.deepEqual(desk.pages.map((p) => p.href), ['/staff/marketing'])
  const page = readFileSync(join(root, 'app/staff/(desk)/marketing/page.tsx'), 'utf8')
  const wrap = readFileSync(join(root, 'components/staff/marketing/scorecard-client.tsx'), 'utf8')
  assert.match(wrap, /MarketingScorecardStaff/)
  for (const src of [page, wrap]) {
    assert.doesNotMatch(src, /Connecting soon/)
    assert.doesNotMatch(src.replace(/\/\*[\s\S]*?\*\//g, ''), /\b(we|our|us)\b/i)
    assert.doesNotMatch(src, /text-\[\d+px\]/)
  }
  assert.match(readFileSync(join(root, 'app/staff/(desk)/staff.css'), 'utf8'), /marketing-ops-staff\/dist/)
  const row = (await rcgTableChecks(null, {})).find((c) => c.id === 'goals-table')!
  assert.deepEqual([row.ok, row.optional], [false, true])
})

test('PLAT-871 weekly SEO job: Bearer CRON_SECRET, Mondays, runs the desk steps in order and one failure does not stop the next', async () => {
  const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8')) as { crons: { path: string; schedule: string }[] }
  assert.deepEqual(vercel.crons.find((c) => c.path === '/api/cron/seo-weekly'), { path: '/api/cron/seo-weekly', schedule: '0 14 * * 1' })
  const cron = (auth?: string) => new NextRequest('https://robertcgregory.com/api/cron/seo-weekly', { headers: auth ? { authorization: auth } : {} })
  const ran: string[] = []
  const steps = {
    pull: async () => void ran.push('pull'),
    health: async () => (ran.push('health'), { alerts: 2 }),
    crawl: async () => {
      ran.push('crawl')
      throw new Error('fetch failed for rob@example.com token=abc123')
    },
    engine: async () => void ran.push('engine'),
  } as unknown as WeeklySteps
  const db = fakeDb({ seo: seoRow })
  assert.equal((await seoWeeklyCron(cron(), {}, db.q, {}, steps)).status, 503)
  assert.equal((await seoWeeklyCron(cron(), env, db.q, {}, steps)).status, 401)
  assert.equal((await seoWeeklyCron(cron('Bearer wrong-secret-0000'), env, db.q, {}, steps)).status, 401)
  assert.equal(ran.length, 0)
  const out = await (await seoWeeklyCron(cron(`Bearer ${env.CRON_SECRET}`), env, db.q, {}, steps)).json()
  assert.deepEqual(ran, ['pull', 'health', 'crawl', 'engine'])
  assert.deepEqual(out.steps.map((s: { step: string; ok: boolean }) => [s.step, s.ok]), [['search-console', true], ['health', true], ['crawl', false], ['tickets', true]])
  assert.equal(out.ok, false)
  assert.doesNotMatch(JSON.stringify(out), /rob@example\.com|abc123/)
  assert.match(out.steps[1].note, /2 open alert/)
  // Not connected: the Google steps are skipped (not failed); the crawl and tickets still run.
  ran.length = 0
  const skipped = await runWeeklySeo(fakeDb({ seo: null }).q, { env }, { ...steps, crawl: (async () => void ran.push('crawl')) as unknown as WeeklySteps['crawl'] })
  assert.deepEqual(ran, ['crawl', 'engine'])
  assert.match(skipped[0]!.note, /^Skipped: Search Console is not connected/)
  assert.ok(skipped.every((s) => s.ok))
  // Before the SEO table exists the job answers ready:false and runs nothing.
  const noTable: Query = async () => ({ rows: [{ present: false }] })
  assert.deepEqual(await (await seoWeeklyCron(cron(`Bearer ${env.CRON_SECRET}`), env, noTable, {}, steps)).json().then((b) => [b.ready, b.steps.length]), [false, 0])
})
