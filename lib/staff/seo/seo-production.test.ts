/**
 * PLAT-1067 / PLAT-1068 on RCG, without a database: the site-write pause (IndexNow), undo, the PageSpeed
 * backstop, and the first-error stop for PageSpeed and Business Rocket's Google proxy.
 *
 * The real-route and real-Postgres proofs are in seo-switch-real-pg.test.ts. New modules are loaded with a
 * guarded dynamic import, so on main each test fails on an assertion that names what is missing.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { pingRcgIndexNow } from '../../site/indexnow'
import { brSeoFetch } from './br-google'
import { samplePageSpeed } from './psi'

type Env = Record<string, string | undefined>
type Stop = { vendor: string; status: number; needsReconnect: boolean; viaBusinessRocket: boolean }
type Guard = { stop: Stop | null; vendorCalls: number; fetch: (real?: typeof fetch) => typeof fetch }
type ProductionModule = { createSeoRunGuard: (env: Env) => Guard; seoStopCard: (stop: Stop, ws: string) => { title: string; needsHuman: boolean } }
type SeoSwitch = { assertSeoSiteWriteAllowed: (where: string, opts?: { env?: Env; undo?: boolean }) => void; pingIndexNow: (input: Record<string, unknown>) => Promise<unknown> }

async function loadProduction(): Promise<ProductionModule> {
  let mod: ProductionModule | null = null
  try {
    mod = (await import('./production')) as unknown as ProductionModule
  } catch {
    mod = null
  }
  assert.ok(mod && typeof mod.createSeoRunGuard === 'function', 'lib/staff/seo/production.ts is missing: no first-error stop')
  return mod
}

async function loadSwitch(): Promise<SeoSwitch> {
  const mod = (await import('@hskrg/seo')) as unknown as Partial<SeoSwitch>
  assert.equal(typeof mod.assertSeoSiteWriteAllowed, 'function', '@hskrg/seo has no assertSeoSiteWriteAllowed: re-vendor @hskrg/seo 1.6.24')
  return mod as SeoSwitch
}

const OFF_OR_PAUSED: Array<[string | undefined, string | undefined]> = [
  [undefined, 'false'],
  ['TRUE', 'false'],
  [' true', 'false'],
  ['true', undefined],
  ['true', 'true'],
  ['true', 'FALSE'],
  ['true', ' false'],
]
const envOf = (prod: string | undefined, paused: string | undefined): Env => ({
  ...(prod === undefined ? {} : { SEO_PRODUCTION_ENABLED: prod }),
  ...(paused === undefined ? {} : { SEO_SITE_WRITES_PAUSED: paused }),
})

function withProcessEnv<T>(env: Env, fn: () => Promise<T>): Promise<T> {
  const keys = ['SEO_PRODUCTION_ENABLED', 'SEO_SITE_WRITES_PAUSED']
  const saved = keys.map((k) => process.env[k])
  for (const k of keys) {
    if (env[k] === undefined) delete process.env[k]
    else process.env[k] = env[k]
  }
  return fn().finally(() => keys.forEach((k, i) => (saved[i] === undefined ? delete process.env[k] : (process.env[k] = saved[i]))))
}

test('PLAT-1067: a site write while off or paused throws (the shared IndexNow ping) and sends nothing; undo is allowed', async () => {
  const seo = await loadSwitch()
  for (const [prod, paused] of OFF_OR_PAUSED) {
    let sent = 0
    const fetchImpl = (async () => (sent++, new Response(null, { status: 200 }))) as typeof fetch
    await withProcessEnv(envOf(prod, paused), () =>
      assert.rejects(seo.pingIndexNow({ host: 'robertcgregory.com', key: 'a'.repeat(32), urlList: ['https://robertcgregory.com/blog/a'], fetchImpl }), { name: /SeoProductionDisabledError|SeoSiteWritesPausedError/ }),
    )
    assert.equal(sent, 0, `IndexNow sent with SEO_PRODUCTION_ENABLED=${JSON.stringify(prod)} SEO_SITE_WRITES_PAUSED=${JSON.stringify(paused)}`)
    assert.throws(() => seo.assertSeoSiteWriteAllowed('RCG site write', { env: envOf(prod, paused) }))
    // Undo / restore always passes (RCG's SEO desk has no site write to undo today; the rule still holds).
    assert.doesNotThrow(() => seo.assertSeoSiteWriteAllowed('RCG undo', { env: envOf(prod, paused), undo: true }))
  }
  assert.doesNotThrow(() => seo.assertSeoSiteWriteAllowed('RCG site write', { env: envOf('true', 'false') }))
})

test('PLAT-1067: the blog publish ping (pingRcgIndexNow) is skipped quietly while off or paused; it goes only at on + live', async () => {
  const key = 'a'.repeat(32)
  for (const [prod, paused] of OFF_OR_PAUSED) {
    const calls: unknown[] = []
    const ping = (async (input: unknown) => (calls.push(input), { ok: true, status: 200, submitted: 1 })) as never
    assert.equal(await pingRcgIndexNow(['https://robertcgregory.com/blog/a'], { INDEXNOW_KEY: key, ...envOf(prod, paused) }, ping), false)
    assert.equal(calls.length, 0, `pinged with SEO_PRODUCTION_ENABLED=${JSON.stringify(prod)} SEO_SITE_WRITES_PAUSED=${JSON.stringify(paused)}`)
  }
  const calls: unknown[] = []
  const ping = (async (input: unknown) => (calls.push(input), { ok: true, status: 200, submitted: 1 })) as never
  assert.equal(await pingRcgIndexNow(['https://robertcgregory.com/blog/a'], { INDEXNOW_KEY: key, ...envOf('true', 'false') }, ping), true)
  assert.equal(calls.length, 1)
})

test('PLAT-1067: PageSpeed refuses while SEO production is off, before any call', async () => {
  for (const prod of [undefined, 'TRUE', ' true', 'false']) {
    let called = 0
    const fetchImpl = (async () => (called++, new Response('{}'))) as typeof fetch
    await assert.rejects(
      samplePageSpeed({ url: 'https://robertcgregory.com/', state: { lastPsi: null, quotaBlockedUntil: null }, accessToken: null, env: { ...envOf(prod, 'false'), PAGESPEED_API_KEY: 'psi-key' }, fetchImpl }),
      { name: 'SeoProductionDisabledError' },
    )
    assert.equal(called, 0, `PageSpeed called with SEO_PRODUCTION_ENABLED=${JSON.stringify(prod)}`)
  }
})

test('PLAT-1068: a PageSpeed 429 stops the run at that call: exactly 1 call, then nothing else goes out', async () => {
  const prod = await loadProduction()
  const env = { SEO_PRODUCTION_ENABLED: 'true', PAGESPEED_API_KEY: 'psi-key' }
  const guard = prod.createSeoRunGuard(env)
  let called = 0
  const fetchImpl = guard.fetch((async () => (called++, new Response('{"error":{"message":"Too many requests"}}', { status: 429 }))) as typeof fetch)
  const input = { url: 'https://robertcgregory.com/', state: { lastPsi: null, quotaBlockedUntil: null }, accessToken: null, env, fetchImpl }
  await assert.rejects(samplePageSpeed(input), { code: 'seo_vendor_stop' })
  await assert.rejects(samplePageSpeed(input), { code: 'seo_vendor_stop' })
  assert.equal(called, 1)
  assert.deepEqual({ vendor: guard.stop?.vendor, status: guard.stop?.status, needsReconnect: guard.stop?.needsReconnect }, { vendor: 'pagespeed', status: 429, needsReconnect: false })
  assert.equal(prod.seoStopCard(guard.stop!, 'rob-referrals').needsHuman, false)
})

test('PLAT-1068: through Business Rocket, Google\'s forwarded 429 stops the run; a forwarded 401 needs a reconnect on Business Rocket; Business Rocket\'s own 401 is not a Google reconnect', async () => {
  const prod = await loadProduction()
  const env = { SEO_PRODUCTION_ENABLED: 'true', BR_RCG_SEO_KEY: 'b'.repeat(32) }
  const GSC = 'https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Arobertcgregory.com/searchAnalytics/query'
  const run = async (answer: () => Response) => {
    const guard = prod.createSeoRunGuard(env)
    let called = 0
    const fetchImpl = guard.fetch((async () => (called++, answer())) as typeof fetch)
    const f = brSeoFetch({ env, fetchImpl, guard } as unknown as Parameters<typeof brSeoFetch>[0])
    const first = await f(GSC, { method: 'POST', body: '{"dimensions":["query"]}' }).then(() => null, (e: unknown) => e as { code?: string })
    const second = await f(GSC, { method: 'POST', body: '{"dimensions":["query"]}' }).then(() => null, (e: unknown) => e as { code?: string })
    return { guard, called, first, second }
  }
  const j = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

  const q = await run(() => j({ ok: true, google: { status: 429, body: { error: { message: 'Quota' } } } }))
  assert.equal(q.first?.code, 'seo_vendor_stop')
  assert.equal(q.second?.code, 'seo_vendor_stop')
  assert.equal(q.called, 1, 'a second call went to Business Rocket after the stop')
  assert.deepEqual([q.guard.stop?.vendor, q.guard.stop?.status, q.guard.stop?.needsReconnect, q.guard.stop?.viaBusinessRocket], ['google', 429, false, true])

  const g401 = await run(() => j({ ok: true, google: { status: 401, body: { error: { message: 'unauthorized' } } } }))
  assert.equal(g401.called, 1)
  assert.equal(g401.guard.stop?.needsReconnect, true)
  const card = prod.seoStopCard(g401.guard.stop!, 'rob-referrals')
  assert.equal(card.needsHuman, true)
  assert.match(card.title, /Business Rocket Staff/)

  const key401 = await run(() => j({ ok: false, error: 'bad token' }, 401))
  assert.equal(key401.called, 1)
  assert.deepEqual([key401.guard.stop?.vendor, key401.guard.stop?.status, key401.guard.stop?.needsReconnect], ['business-rocket', 401, false])
})
