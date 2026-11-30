import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import type { BrandKit } from '@hskrg/brand-kit'
import { brandAsset, brandAssetProblem, brandGet, brandPost, kitAssets } from './brand-api'
import { RCG_BRAND_BASE, rcgBrandKitApi, removeBrandAsset, uploadBrandAsset } from './brand-adapter'
import { rcgBrandKitStore } from './data/brand-kits'
import { SESSION_COOKIE, signSession } from './session'

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (path: string, method = 'GET', who?: string) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method,
    headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}`, 'content-type': 'application/json' } : {},
    body: method === 'POST' ? '{"action":"create"}' : undefined,
  })

const kit = (id: string, workspaceId = 'rob-referrals', inputs: Record<string, unknown> = {}): BrandKit => ({
  id,
  workspaceId,
  status: 'draft',
  title: id,
  inputs: { brandName: id, pitch: '', competitors: [], ...inputs },
  followups: [],
  outputMd: null,
  outputJson: null,
  yamlTokens: null,
  model: null,
  createdBy: null,
  createdAt: '',
  updatedAt: '',
  approvedAt: null,
})

test('PLAT-554: Brand kit API is owners only, and Connecting soon without RCG_DATABASE_URL', async () => {
  assert.equal((await brandGet(req('/api/staff/brand'), env, null)).status, 401)
  assert.equal((await brandPost(req('/api/staff/brand', 'POST', 'someone@example.com'), env, null)).status, 403)
  for (const r of [
    await brandGet(req('/api/staff/brand', 'GET', 'rob@example.com'), env, null),
    await brandPost(req('/api/staff/brand', 'POST', 'rob@example.com'), env, null),
    await brandAsset(req('/api/staff/brand/asset', 'POST', 'rob@example.com'), env, null, null),
  ]) {
    assert.equal(r.status, 503)
    assert.match(String(((await r.json()) as { error: string }).error), /Brand kit is not connected to RCG data yet/)
  }
})

test('PLAT-554: the RCG store never reads or writes another workspace', async () => {
  const sql: string[] = []
  const store = rcgBrandKitStore(async (text) => {
    sql.push(text)
    return { rows: [] }
  })
  assert.equal(await store.getKit('br', 'kit_1'), null)
  assert.equal(await store.updateKit('br', 'kit_1', { status: 'approved' }), null)
  await assert.rejects(store.createKit({ workspaceId: 'br', inputs: { brandName: 'x', pitch: '', competitors: [] } }), /rob-referrals only/)
  assert.deepEqual(sql, [], 'no query for another workspace')
})

test('PLAT-554: adapter is hand entry only, pinned to rob-referrals, and drops kits from other workspaces', async () => {
  const calls: { url: string; body?: Record<string, unknown> }[] = []
  const fetcher = async (url: string, init?: RequestInit) => {
    const body = typeof init?.body === 'string' ? (JSON.parse(init.body) as Record<string, unknown>) : undefined
    calls.push({ url, body })
    if (url.startsWith(`${RCG_BRAND_BASE}?`)) return Response.json({ kits: [kit('kit_rcg'), kit('kit_br', 'br')] })
    if (body?.action === 'step') return Response.json({ error: 'hand entry only' }, { status: 501 })
    if (body?.action === 'create') return Response.json({ kit: kit('kit_new') })
    if (body?.action === 'fields') return Response.json({ kit: kit('kit_other', 'pavilion') })
    return Response.json({ kit: kit(String(body?.kitId || 'kit_rcg')) })
  }
  const api = rcgBrandKitApi(fetcher)
  for (const m of ['generateLogos', 'canvaBrief', 'refreshColors', 'exportUrl', 'clone'] as const) assert.equal(api[m], undefined, m)
  assert.deepEqual((await api.list()).map((k) => k.id), ['kit_rcg'])
  assert.equal((await api.create!({ brandName: 'RCG', pitch: '', competitors: [] })).id, 'kit_new')
  await assert.rejects(api.step({ phase: 'strategy', inputs: { brandName: 'RCG', pitch: 'x', competitors: [] } }), /hand entry only/)
  await assert.rejects(api.saveFields!('kit_rcg', {}), /another workspace/)
  assert.equal((await api.approve!('kit_rcg')).id, 'kit_rcg')
  assert.ok(calls.filter((c) => c.body).every((c) => c.body!.workspaceId === 'rob-referrals'))
  assert.match(calls[0]!.url, /workspaceId=rob-referrals/)
})

test('PLAT-554: upload sends parts then completes for the kit; remove takes it off the list', async () => {
  const calls: { url: string; json?: Record<string, unknown>; size?: number }[] = []
  const fetcher = async (url: string, init?: RequestInit) => {
    if (typeof init?.body === 'string') calls.push({ url, json: JSON.parse(init.body) as Record<string, unknown> })
    else calls.push({ url, size: (init?.body as Blob).size })
    return Response.json({ ok: true, kit: kit('kit_rcg', 'rob-referrals', { assets: [] }) })
  }
  const file = new Blob([new Uint8Array(4_000_000)])
  await uploadBrandAsset('kit_rcg', file, { label: 'Logo', useAsLogo: true, fetcher, uploadId: 'a'.repeat(32) })
  assert.deepEqual(calls.map((c) => c.url), [
    `${RCG_BRAND_BASE}/asset?uploadId=${'a'.repeat(32)}&part=0`,
    `${RCG_BRAND_BASE}/asset?uploadId=${'a'.repeat(32)}&part=1`,
    `${RCG_BRAND_BASE}/asset`,
  ])
  assert.deepEqual(calls[2]!.json, { workspaceId: 'rob-referrals', kitId: 'kit_rcg', uploadId: 'a'.repeat(32), parts: 2, label: 'Logo', useAsLogo: true })
  await removeBrandAsset('kit_rcg', 'https://platform.hskrg.com/api/rob-media/x.png', fetcher)
  assert.equal(calls[3]!.json!.action, 'asset-remove')
})

test('PLAT-554: asset checks and the kit asset list', () => {
  assert.equal(brandAssetProblem({ kind: 'image', mime: 'image/png', width: 10, height: 10, durationMs: 0, bytes: 100 }), null)
  assert.match(String(brandAssetProblem({ kind: 'image', mime: 'image/png', width: 10, height: 10, durationMs: 0, bytes: 1e12 })), /too large/)
  assert.deepEqual(kitAssets(kit('k')), [])
  assert.deepEqual(kitAssets(kit('k', 'rob-referrals', { assets: [{ url: 'u' }, null, 'x'] })).map((a) => a.url), ['u'])
})
