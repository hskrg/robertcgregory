/**
 * PLAT-871 line 10b: the Brand kit writer on RCG Staff. The shared generator for product 'rcg',
 * off with the reason until the key and the package are there. No model and no database here.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import type { BrandKit } from '@hskrg/brand-kit'
import { rcgSettingsChecks } from '../site/health'
import { brandWriterState, rcgBrandKitApi } from './brand-adapter'
import { brandGet, brandPost } from './brand-api'
import { RCG_BRAND_NO_KEY, RCG_BRAND_OLD_PACKAGE, RCG_BRAND_PRODUCT, RCG_BRAND_USER_AGENT, RCG_BRAND_WRITER_OFF, brandWriterStatus, runRcgBrandStep, vendoredBrandProducts } from './brand-writer'
import { SESSION_COOKIE, signSession } from './session'

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const post = (body: unknown) =>
  new NextRequest(new URL('/api/staff/brand', 'https://robertcgregory.com'), {
    method: 'POST',
    headers: { cookie: `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}`, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
const KNOWS_RCG = ['pavilion', 'businessrocket', 'auraflux', 'rcg']
const inputs = { brandName: 'Rob Gregory', pitch: 'I document AI data-training platforms.', competitors: [] }
const kit = (over: Partial<BrandKit> = {}): BrandKit => ({ id: 'kit_1', workspaceId: 'rob-referrals', status: 'refining', title: 'Rob Gregory', inputs, followups: [], outputMd: null, outputJson: null, yamlTokens: null, model: 'gpt-4o-mini', createdBy: null, createdAt: '', updatedAt: '', approvedAt: null, ...over })
/** A database stand-in that records every statement. The writer tests never reach it. */
const db = () => {
  const sql: string[] = []
  return { sql, q: (async (text: string) => (sql.push(text), { rows: [] })) as never }
}

test('the writer is off, with the reason, until the key is set and the vendored package knows rcg', () => {
  assert.deepEqual(brandWriterStatus({}, []), { ready: false, missing: [RCG_BRAND_NO_KEY, RCG_BRAND_OLD_PACKAGE] })
  assert.deepEqual(brandWriterStatus({ OPENAI_API_KEY: 'sk-x' }, ['pavilion', 'businessrocket', 'auraflux']), { ready: false, missing: [RCG_BRAND_OLD_PACKAGE] })
  assert.deepEqual(brandWriterStatus({ OPENAI_API_KEY: ' ' }, KNOWS_RCG), { ready: false, missing: [RCG_BRAND_NO_KEY] })
  assert.deepEqual(brandWriterStatus({ OPENAI_API_KEY: 'sk-x' }, KNOWS_RCG), { ready: true, missing: [] })
  // A package with no list (older than 1.4.4) reads as "does not know RCG"; a newer one is read from its own list.
  assert.deepEqual(vendoredBrandProducts({}), [])
  assert.deepEqual(vendoredBrandProducts({ BRAND_PRODUCTS: KNOWS_RCG }), KNOWS_RCG)
  assert.equal(brandWriterStatus({ OPENAI_API_KEY: 'sk-x' }).ready, vendoredBrandProducts().includes('rcg'))
  for (const line of [RCG_BRAND_NO_KEY, RCG_BRAND_OLD_PACKAGE, RCG_BRAND_WRITER_OFF]) assert.doesNotMatch(line, /\b(we|our)\b|connecting soon/i)
  assert.match(RCG_BRAND_OLD_PACKAGE, /first person/)
})

test('a step runs the shared generator for product rcg, always for rob-referrals, with my key; it never approves', async () => {
  const seen: unknown[][] = []
  const run = (async (deps: unknown, req: unknown) => {
    seen.push([deps, req])
    return { ok: true as const, kit: kit(), warning: 'Fix before approving: x.' }
  }) as never
  const store = {} as never
  const out = await runRcgBrandStep(store, { OPENAI_API_KEY: ' sk-test ' }, { phase: 'followups', inputs, createdBy: 'rob@example.com' }, { products: KNOWS_RCG, run })
  assert.equal(out.ok, true)
  const [deps, req] = seen[0] as [{ store: unknown; ai: { openaiKey: string }; product: string; userAgent: string }, { phase: string; workspaceId: string; inputs: unknown; createdBy: string; kitId?: string }]
  assert.equal(deps.store, store)
  assert.deepEqual([deps.ai.openaiKey, deps.product, deps.userAgent], ['sk-test', RCG_BRAND_PRODUCT, RCG_BRAND_USER_AGENT])
  assert.deepEqual([req.phase, req.workspaceId, req.createdBy, req.kitId], ['followups', 'rob-referrals', 'rob@example.com', undefined])
  // Anything but "followups" is the full kit; the answers are passed through, capped.
  await runRcgBrandStep(store, { OPENAI_API_KEY: 'sk-test' }, { phase: 'nonsense', kitId: 'kit_1', inputs, followups: Array.from({ length: 9 }, (_, i) => ({ question: `Q${i}`, answer: 'a' })), createdBy: 'rob@example.com' }, { products: KNOWS_RCG, run })
  const second = seen[1][1] as { phase: string; kitId: string; followups: unknown[] }
  assert.deepEqual([second.phase, second.kitId, second.followups.length], ['strategy', 'kit_1', 6])
  // Off: the generator is never called.
  const off = await runRcgBrandStep(store, {}, { phase: 'strategy', inputs, createdBy: 'rob@example.com' }, { products: KNOWS_RCG, run })
  assert.deepEqual([off.ok, off.ok ? 0 : off.status, seen.length], [false, 503, 2])
  assert.ok(!off.ok && off.error.startsWith(RCG_BRAND_WRITER_OFF) && off.error.includes(RCG_BRAND_NO_KEY))
})

test('API: step answers 503 with what is missing and touches nothing; with the writer on it returns the kit and its warning', async () => {
  const d = db()
  const off = await brandPost(post({ action: 'step', phase: 'strategy', inputs }), env, d.q, { products: KNOWS_RCG })
  assert.equal(off.status, 503)
  assert.match(((await off.json()) as { error: string }).error, /^The writer is not on yet, so I build the kit by hand.* Missing: OPENAI_API_KEY is not set on this deploy\.$/)
  const old = await brandPost(post({ action: 'step', phase: 'strategy', inputs }), { ...env, OPENAI_API_KEY: 'sk-test' }, d.q, { products: ['businessrocket'] })
  assert.equal(old.status, 503)
  assert.match(((await old.json()) as { error: string }).error, /does not know RCG yet/)
  assert.deepEqual(d.sql, [])
  // Another workspace is refused before the writer is reached.
  assert.equal((await brandPost(post({ action: 'step', workspaceId: 'br', inputs }), { ...env, OPENAI_API_KEY: 'sk-test' }, d.q, { products: KNOWS_RCG })).status, 400)

  const calls: { phase: string; workspaceId: string }[] = []
  const run = (async (_deps: unknown, req: { phase: string; workspaceId: string }) => {
    calls.push(req)
    return { ok: true as const, kit: kit({ followups: [{ question: 'Who is it for?' }] }), warning: 'Fix before approving: x.' }
  }) as never
  const on = await brandPost(post({ action: 'step', phase: 'followups', inputs }), { ...env, OPENAI_API_KEY: 'sk-test' }, d.q, { products: KNOWS_RCG, run })
  assert.equal(on.status, 200)
  const body = (await on.json()) as { kit: BrandKit; warning: string }
  assert.deepEqual([body.kit.status, body.kit.workspaceId, body.warning], ['refining', 'rob-referrals', 'Fix before approving: x.'])
  assert.deepEqual(calls.map((c) => [c.phase, c.workspaceId]), [['followups', 'rob-referrals']])
  // A generator error comes back with its own status and words.
  const fail = (async () => ({ ok: false as const, error: 'OpenAI 429: quota', status: 502 })) as never
  const bad = await brandPost(post({ action: 'step', phase: 'strategy', inputs }), { ...env, OPENAI_API_KEY: 'sk-test' }, d.q, { products: KNOWS_RCG, run: fail })
  assert.deepEqual([bad.status, ((await bad.json()) as { error: string }).error], [502, 'OpenAI 429: quota'])
})

test('the desk load says whether the writer is on; the adapter sends the whole step and reads the state', async () => {
  const get = new NextRequest(new URL('/api/staff/brand', 'https://robertcgregory.com'), { headers: { cookie: `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}` } })
  const loaded = (await (await brandGet(get, env, db().q)).json()) as { writer: { ready: boolean; missing: string[] } }
  assert.equal(loaded.writer.ready, false)
  assert.ok(loaded.writer.missing.includes(RCG_BRAND_NO_KEY))

  const sent: Record<string, unknown>[] = []
  const fetcher = async (url: string, init?: RequestInit) => {
    if (typeof init?.body === 'string') sent.push(JSON.parse(init.body) as Record<string, unknown>)
    if (!init?.body) return Response.json({ kits: [], writer: { ready: false, missing: [RCG_BRAND_NO_KEY] } })
    return Response.json({ kit: kit(), warning: 'Fix before approving: x.' })
  }
  assert.deepEqual(await brandWriterState(fetcher), { ready: false, missing: [RCG_BRAND_NO_KEY] })
  const api = rcgBrandKitApi(fetcher)
  const out = await api.step({ phase: 'strategy', kitId: 'kit_1', inputs, followups: [{ question: 'Q', answer: 'A' }] })
  assert.deepEqual([out.kit.id, out.warning], ['kit_1', 'Fix before approving: x.'])
  assert.deepEqual(sent[0], { action: 'step', workspaceId: 'rob-referrals', phase: 'strategy', kitId: 'kit_1', inputs, followups: [{ question: 'Q', answer: 'A' }] })
})

test('Health: the writer is an optional row that names what is missing, never a value', async () => {
  const rows = rcgSettingsChecks({ OPENAI_API_KEY: 'sk-secret-value' })
  const row = rows.find((r) => r.id === 'brand-writer')!
  assert.equal(row.optional, true)
  assert.doesNotMatch(JSON.stringify(rows), /sk-secret-value/)
  const off = rcgSettingsChecks({}).find((r) => r.id === 'brand-writer')!
  assert.equal(off.ok, false)
  assert.match(off.detail, /^The writer is off; I build the kit by hand\. OPENAI_API_KEY is not set on this deploy\./)
})
