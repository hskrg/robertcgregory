import assert from 'node:assert/strict'
import test from 'node:test'
import { RCG_BUFFER_VIEW_MISSING, rcgBufferMap } from './buffer'
import { rcgSocialApi } from '../social-adapter'
import type { Query } from './query'

const rows = (r: Record<string, unknown>[]): Query => (async () => ({ rows: r })) as unknown as Query
const failing = (code: string): Query =>
  (async () => {
    throw Object.assign(new Error('nope'), { code })
  }) as unknown as Query

test('PLAT-612: no stored key and no env key reads "RCG Buffer key not stored"', async () => {
  const login = (await rcgBufferMap(rows([]), {})).logins[0]!
  assert.equal(login.owner, 'rcg')
  assert.equal(login.keyStored, false)
  assert.ok(login.warnings?.some((w) => w.startsWith('RCG Buffer key not stored.')))
  assert.deepEqual(
    login.channels.map((c) => c.channel),
    ['tiktok', 'facebook', 'instagram'],
    'TikTok, Facebook and Instagram; no LinkedIn',
  )
})

test('PLAT-612: BUFFER_API_KEY_RCG counts as a key; the Pavilion key does not', async () => {
  const pav = (await rcgBufferMap(rows([]), { BUFFER_API_KEY_PAVILION: 'pav-key' })).logins[0]!
  assert.equal(pav.keyStored, false)
  const map = await rcgBufferMap(rows([]), { BUFFER_API_KEY_RCG: 'rcg-env-key-test-only' })
  assert.equal(map.logins[0]!.keyStored, true)
  assert.equal(map.logins[0]!.keySource, 'env')
  assert.equal(JSON.stringify(map).includes('rcg-env-key-test-only'), false)
})

test('PLAT-612: a stored rcg row shows its channels; a Pavilion row is never read as RCG', async () => {
  const rcg = await rcgBufferMap(
    rows([{ owner: 'rcg', organization_id: 'org-rcg', connected: true, channels: [{ workspaceId: 'rob-referrals', channel: 'tiktok', bufferChannelId: 'tt' }] }]),
    {},
  )
  assert.equal(rcg.logins[0]!.keySource, 'db')
  assert.equal(rcg.logins[0]!.channels[0]!.bufferChannelId, 'tt')
  assert.equal(rcg.logins[0]!.channels[0]!.cutover, true)
  const pav = await rcgBufferMap(rows([{ owner: 'pavilion', organization_id: 'org-op', connected: true, channels: [] }]), {})
  assert.equal(pav.logins[0]!.owner, 'rcg')
  assert.equal(pav.logins[0]!.keyStored, false)
})

test('PLAT-612: before the view is applied, status falls back to env with a plain warning', async () => {
  for (const code of ['42P01', '42501']) {
    const login = (await rcgBufferMap(failing(code), {})).logins[0]!
    assert.ok(login.warnings?.includes(RCG_BUFFER_VIEW_MISSING), code)
  }
  await assert.rejects(rcgBufferMap(failing('57P01'), {}))
})

test('PLAT-612: the RCG adapter reads Buffer status only and cannot save a key', async () => {
  const seen: string[] = []
  const api = rcgSocialApi(async (url) => {
    seen.push(String(url))
    return new Response(JSON.stringify({ logins: [] }), { status: 200 })
  })
  assert.equal(api.saveBufferConnection, undefined)
  await api.bufferMap!()
  assert.deepEqual(seen, ['/api/staff/social?view=buffer'])
})

test('PLAT-612 QA 11/30: a map stored from the hskrg env key (no secret) reads as linked from the environment', async () => {
  const map = await rcgBufferMap(
    rows([
      {
        owner: 'rcg',
        organization_id: 'org-rcg',
        connected: true,
        key_source: 'env',
        channels: [{ workspaceId: 'rob-referrals', channel: 'tiktok', bufferChannelId: 'tt' }],
      },
    ]),
    {},
  )
  const login = map.logins[0]!
  assert.equal(login.keyStored, true)
  assert.equal(login.keySource, 'env')
  assert.equal(login.channels[0]!.cutover, true)
  assert.equal(login.warnings?.some((w) => w.startsWith('RCG Buffer key not stored.')), false)
})
