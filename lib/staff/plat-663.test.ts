/**
 * PLAT-663 (Rob 12/1): RCG Staff Accounts shows each Buffer channel's name as the Buffer API gave it
 * (stored with the map by "Refresh RCG Buffer map" on hskrg.com), not a hard-coded handle. With no
 * Buffer data it says "not mapped yet (Refresh RCG Buffer map)". The database is mocked; nothing
 * here calls Buffer. Routing is unchanged (the stored Buffer channel id).
 */
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { rcgBufferMap, rcgBufferNames } from './data/buffer'
import type { Query } from './data/query'
import { accountsData } from './social-api'

const NOT_MAPPED = 'not mapped yet (Refresh RCG Buffer map)'

function fakeDb(channels: Array<Record<string, unknown>> | null) {
  return (async (text: string) => {
    if (/from rcg\.buffer_connection/.test(text)) {
      return { rows: channels ? [{ owner: 'rcg', organization_id: 'org-rcg', connected: true, key_source: 'env', channels }] : [] }
    }
    return { rows: [] }
  }) as unknown as Query
}

const MAPPED = [
  { workspaceId: 'rob-referrals', channel: 'tiktok', bufferChannelId: 'ch-tt', name: '@rcg.tok' },
  { workspaceId: 'rob-referrals', channel: 'facebook', bufferChannelId: 'ch-fb', name: 'RCG Page Live' },
  { workspaceId: 'rob-referrals', channel: 'instagram', bufferChannelId: 'ch-ig', name: '@rcg.live' },
]

test('Accounts shows the live Buffer channel names stored with the map', async () => {
  const accounts = (await accountsData(fakeDb(MAPPED), {})).accounts
  const label = (ch: string) => accounts.find((a) => a.channel === ch)?.account?.label
  assert.equal(label('facebook'), 'RCG Page Live')
  assert.equal(label('instagram'), '@rcg.live')
  assert.equal(label('tiktok'), '@rcg.tok')
  for (const ch of ['tiktok', 'facebook', 'instagram']) assert.equal(accounts.find((a) => a.channel === ch)?.account?.status, 'connected', ch)
  // The map keeps routing by id; the name is display only.
  const map = await rcgBufferMap(fakeDb(MAPPED), {})
  assert.deepEqual(
    map.logins[0]?.channels.map((c) => `${c.channel}:${c.bufferChannelId}`),
    ['tiktok:ch-tt', 'facebook:ch-fb', 'instagram:ch-ig'],
  )
  assert.deepEqual(rcgBufferNames(map), { tiktok: '@rcg.tok', facebook: 'RCG Page Live', instagram: '@rcg.live' })
})

test('with no Buffer data, Accounts says not mapped yet', async () => {
  const none = (await accountsData(fakeDb(null), {})).accounts
  for (const ch of ['facebook', 'instagram']) {
    const row = none.find((a) => a.channel === ch)
    assert.equal(row?.account?.label, NOT_MAPPED, ch)
    assert.equal(row?.account?.status, 'error', ch)
  }
  // Mapped before names were stored (older row): still "not mapped yet", never a guessed handle.
  const old = (await accountsData(fakeDb(MAPPED.map(({ name: _n, ...rest }) => rest)), {})).accounts
  for (const ch of ['tiktok', 'facebook', 'instagram']) assert.equal(old.find((a) => a.channel === ch)?.account?.label, NOT_MAPPED, ch)
})

test('no hard-coded Buffer handle remains in RCG Staff', () => {
  const files: string[] = []
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name)) files.push(p)
    }
  }
  for (const dir of ['lib', 'app', 'components']) walk(dir)
  for (const dir of ['vendor/@hskrg/rcg/dist']) for (const name of readdirSync(dir)) files.push(join(dir, name))
  for (const f of files) assert.doesNotMatch(readFileSync(f, 'utf8'), /@robertcgregory10|Rob Gregory \(Page\)/, f)
})
