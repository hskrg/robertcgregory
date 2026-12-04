/** PLAT-871 line 5: RCG Analytics reads RCG's brand-level facts from HSKRG with a signed brand token. */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { analyticsMissing, forwardedQuery, rcgAnalyticsProxy, signRcgAnalyticsToken } from './analytics-api'
import { rcgSettingsChecks } from '../site/health'
import { SESSION_COOKIE, signSession } from './session'

const KEY = 'rcg-analytics-key-for-tests-0123456789'
const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (path: string, who?: string) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), { headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}` } : {} })

test('the token is byte-for-byte what the platform signer makes (@hskrg/analytics signBrandToken)', () => {
  // Vector from signBrandToken(KEY, { brand: 'rcg', level: 'brand', sub: 'Rob@Example.com', nowSec: 1764774000 }) at platform ff170e66.
  assert.equal(
    signRcgAnalyticsToken(KEY, 'Rob@Example.com', 1764774000),
    'hat1.eyJhdWQiOiJoc2tyZy1hbmFseXRpY3MiLCJicmFuZCI6InJjZyIsImxldmVsIjoiYnJhbmQiLCJzdWIiOiJyb2JAZXhhbXBsZS5jb20iLCJpYXQiOjE3NjQ3NzQwMDAsImV4cCI6MTc2NDc3NDA2MH0.lHasi92NhDqBl6bXKY5YMo4c0fYoI0U14XNQmEGImpA',
  )
  assert.throws(() => signRcgAnalyticsToken('short', 'rob@example.com'))
})

test('owners only; without the key it answers ready:false with what is missing and calls nobody', async () => {
  let calls = 0
  const never = (async () => {
    calls++
    return new Response('{}')
  }) as typeof fetch
  assert.equal((await rcgAnalyticsProxy(req('/api/staff/analytics/query?metric=social.posts_published'), 'query', env, never)).status, 401)
  assert.equal((await rcgAnalyticsProxy(req('/api/staff/analytics/query', 'someone@example.com'), 'query', env, never)).status, 403)
  const r = await rcgAnalyticsProxy(req('/api/staff/analytics/query?metric=social.posts_published', 'rob@example.com'), 'query', env, never)
  assert.equal(r.status, 503)
  const body = (await r.json()) as { ready: boolean; missing: string[]; error: string }
  assert.equal(body.ready, false)
  assert.match(body.missing[0], /HSKRG_RCG_KEY is not set/)
  assert.doesNotMatch(body.error, /Connecting soon/)
  assert.equal(calls, 0)
  assert.match(analyticsMissing({ HSKRG_RCG_KEY: 'short' })[0], /too short/)
  assert.deepEqual(analyticsMissing({ HSKRG_RCG_KEY: KEY }), [])
})

test('with the key: one GET to HSKRG as brand rcg, only the known params, never the key', async () => {
  const seen: { url: string; init: RequestInit }[] = []
  const hskrg = (async (url: RequestInfo | URL, init?: RequestInit) => {
    seen.push({ url: String(url), init: init || {} })
    return new Response(JSON.stringify({ ok: true, level: 'brand', rows: [{ metricId: 'social.posts_published', value: 4 }] }), { headers: { 'content-type': 'application/json' } })
  }) as typeof fetch
  const r = await rcgAnalyticsProxy(req('/api/staff/analytics/query?metric=social.posts_published&from=2026-11-01&to=2026-11-30&brandId=rcg&evil=1', 'rob@example.com'), 'query', { ...env, HSKRG_RCG_KEY: KEY }, hskrg, 1764774000)
  assert.equal(r.status, 200)
  assert.equal(((await r.json()) as { rows: unknown[] }).rows.length, 1)
  assert.equal(seen.length, 1)
  assert.equal(seen[0].url, 'https://platform.hskrg.com/api/analytics/query?metric=social.posts_published&from=2026-11-01&to=2026-11-30&brandId=rcg')
  assert.equal(seen[0].init.method, 'GET')
  const auth = String((seen[0].init.headers as Record<string, string>).Authorization)
  assert.equal(auth, `Bearer ${signRcgAnalyticsToken(KEY, 'rob@example.com', 1764774000)}`)
  assert.equal(auth.includes(KEY), false)
  assert.equal(seen[0].init.body, undefined)
})

test('RCG only: another brand, a client or a client grouping is refused before any call', async () => {
  assert.deepEqual(forwardedQuery(new URLSearchParams('brandId=businessrocket')), { ok: false, status: 403, error: 'RCG Staff sees RCG only.' })
  assert.equal(forwardedQuery(new URLSearchParams('clientId=fcw')).ok, false)
  assert.equal(forwardedQuery(new URLSearchParams('groupBy=client')).ok, false)
  let calls = 0
  const r = await rcgAnalyticsProxy(req('/api/staff/analytics/query?brandId=pavilion', 'rob@example.com'), 'query', { ...env, HSKRG_RCG_KEY: KEY }, (async () => {
    calls++
    return new Response('{}')
  }) as typeof fetch)
  assert.deepEqual([r.status, calls], [403, 0])
})

test('export passes the CSV through; a refused key reads as a setup problem; HSKRG down is a 502', async () => {
  const on = { ...env, HSKRG_RCG_KEY: KEY }
  const csv = await rcgAnalyticsProxy(req('/api/staff/analytics/export?metric=outbound.replies', 'rob@example.com'), 'export', on, (async () => new Response('day,value\n2026-12-01,2\n', { headers: { 'content-type': 'text/csv; charset=utf-8' } })) as typeof fetch)
  assert.equal(csv.headers.get('content-type'), 'text/csv; charset=utf-8')
  assert.match(csv.headers.get('content-disposition') || '', /rcg-analytics\.csv/)
  assert.equal(await csv.text(), 'day,value\n2026-12-01,2\n')
  const refused = await rcgAnalyticsProxy(req('/api/staff/analytics/query', 'rob@example.com'), 'query', on, (async () => new Response('{"ok":false}', { status: 401, headers: { 'content-type': 'application/json' } })) as typeof fetch)
  assert.equal(refused.status, 503)
  assert.match(((await refused.json()) as { missing: string[] }).missing[0], /same value here and on the hskrg\.com project/)
  const down = await rcgAnalyticsProxy(req('/api/staff/analytics/query', 'rob@example.com'), 'query', on, (async () => {
    throw new Error('ECONNREFUSED')
  }) as typeof fetch)
  assert.equal(down.status, 502)
  const pending = await rcgAnalyticsProxy(req('/api/staff/analytics/export', 'rob@example.com'), 'export', on, (async () => new Response('{"ok":false,"error":"Rollups are not ready."}', { status: 409, headers: { 'content-type': 'application/json' } })) as typeof fetch)
  assert.equal(pending.status, 409)
})

test('the desk and Health: no Connecting soon, first person, the key by name only', () => {
  const root = join(import.meta.dirname, '..', '..')
  const desk = readFileSync(join(root, 'components/staff/desks/analytics-desk.tsx'), 'utf8')
  const page = readFileSync(join(root, 'app/staff/(desk)/analytics/page.tsx'), 'utf8')
  for (const src of [desk, page]) {
    assert.doesNotMatch(src, /Connecting soon|ConnectingSoon/)
    assert.doesNotMatch(src.replace(/\/\*[\s\S]*?\*\//g, ''), /[>"'`\s](We|we|our|Our)\s/)
  }
  assert.match(page, /connecting=\{false\}/)
  assert.match(desk, /data-analytics-missing/)
  const row = (e: Record<string, string>) => rcgSettingsChecks(e).find((c) => c.id === 'analytics')!
  assert.equal(row({}).ok, false)
  assert.equal(row({ HSKRG_RCG_KEY: KEY }).ok, true)
  assert.equal(JSON.stringify(rcgSettingsChecks({ HSKRG_RCG_KEY: KEY })).includes(KEY), false)
})
