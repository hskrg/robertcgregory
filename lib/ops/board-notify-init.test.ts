/** PLAT-819: RCG Staff alerts go through the shared board-notify sink; no key means skip, never a crash. */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileBoardAlert, setBoardAlertSink } from '@hskrg/social'
import { reportNewsletterStaffAlert, setBoardAlertSink as setNewsletterSink } from '@hskrg/newsletter'
import {
  initBoardNotifySink,
  rcgBoardAlert,
  runAlertPathCheckOnce,
  syncRcgBoardAlerts,
  RCG_BOARD_BRAND,
  RCG_BOARD_LABEL,
} from './board-notify-init'

test('rcgBoardAlert: workspace id rcg and rob-referrals share the RCG card; the label is RCG', () => {
  assert.deepEqual(rcgBoardAlert({ brand: 'rcg', brandLabel: 'hskrg', id: 'x' }).brand, RCG_BOARD_BRAND)
  assert.equal(rcgBoardAlert({ brand: 'rcg', brandLabel: 'hskrg', id: 'x' }).brandLabel, RCG_BOARD_LABEL)
  assert.equal(rcgBoardAlert({ brand: 'rob-referrals', title: 't' }).brandLabel, RCG_BOARD_LABEL)
  assert.equal(rcgBoardAlert({ brand: 'other', brandLabel: 'Other' }).brand, 'other')
})

test('initBoardNotifySink: one sink, set once; a social or newsletter alert goes to the RCG card, never straight to the board', async () => {
  const seen: Array<{ brand: string; brandLabel?: string; title: string }> = []
  let made = 0
  const make = () => {
    made += 1
    return (async (a: { brand: string; brandLabel?: string; title: string }) => {
      seen.push(a)
    }) as never
  }
  initBoardNotifySink(make)
  initBoardNotifySink(make)
  assert.equal(made, 1)
  try {
    const noBoard = async () => { throw new Error('no direct board call when a sink is set') }
    const r = await fileBoardAlert(
      { org: 'RCG', workspaceId: 'rcg', title: 'Social post failed', description: 'x Staff: https://robertcgregory.com/staff/social', fingerprint: 'f', labels: [], logTag: '[t]' },
      noBoard as never,
    )
    assert.equal(r, 'commented')
    assert.deepEqual(seen.map((s) => [s.brand, s.brandLabel, s.title]), [['rob-referrals', 'RCG', 'Social post failed']])
    reportNewsletterStaffAlert({ org: 'RCG', workspaceId: 'rcg', staffUrl: 'https://robertcgregory.com/staff/nurture-sequences', title: 'A step is overdue', body: 'detail', fingerprint: 'drip-health:RCG:overdue' })
    await Promise.resolve()
    await Promise.resolve()
    assert.ok(seen.some((s) => s.brand === 'rob-referrals' && /overdue/.test(s.title)), 'newsletter alerts also land on the RCG card')
  } finally {
    setBoardAlertSink(null)
    setNewsletterSink(null)
  }
})

test('syncRcgBoardAlerts: no key logs and skips (never throws, never fetches); with a sink it files open alerts on the RCG card', async () => {
  const none = await syncRcgBoardAlerts(null, {}, { sink: async () => assert.fail('no sink when the key is missing'), runPath: async () => assert.fail('no self-test when the key is missing') as never })
  assert.deepEqual(none, { ok: true, skipped: 'no-key', filed: 0, alertPath: null })

  const seen: Array<{ brand: string; brandLabel?: string; id?: string; title?: string }> = []
  const env = { HSKRG_AGENT_API_KEY: 'test-key-not-a-real-secret' }
  const state = async () => ({
    text: '1 open',
    open: [{ id: 'social:rob-referrals:post:p1', source: 'social', brand: 'RCG', severity: 'error' as const, title: 'A YouTube post failed to publish', href: '/staff/social', firstSeen: null, resolved: false }],
    muted: [],
    mutes: { ready: true, missing: [] as string[] },
  })
  const out = await syncRcgBoardAlerts(null, env, {
    state: state as never,
    sink: (async (a: { brand: string; brandLabel?: string; id?: string; title?: string }) => void seen.push(a)) as never,
    runPath: async (o) => ({ ok: true, selfTest: { status: 'ok', detail: 'line confirmed' }, card: { ok: true, status: 'card-present', detail: `open ${o.openCount}` } }),
  })
  assert.equal(out.ok, true)
  assert.equal(out.filed, 1)
  assert.equal(seen[0]?.brand, RCG_BOARD_BRAND)
  assert.equal(seen[0]?.brandLabel, RCG_BOARD_LABEL)
  assert.equal(seen[0]?.id, 'social:rob-referrals:post:p1')
  assert.equal(out.alertPath?.selfTest, 'ok')
  assert.equal(out.alertPath?.card, 'card-present')
})

test('runAlertPathCheckOnce: once an hour per brand, reports a failure and never throws', async () => {
  const calls: string[] = []
  const run = (async (o: { brand: string }) => (calls.push(o.brand), { ok: o.brand !== 'bad', selfTest: { status: o.brand === 'bad' ? 'failed' : 'ok', detail: 'x' }, card: null })) as never
  const t0 = new Date('2026-12-07T10:00:00.000Z')
  assert.deepEqual(await runAlertPathCheckOnce('rob-referrals', 'RCG', undefined, run, t0), { brand: 'rob-referrals', ok: true, selfTest: 'ok', card: null })
  assert.equal(await runAlertPathCheckOnce('rob-referrals', 'RCG', undefined, run, new Date(t0.getTime() + 60_000)), null)
  assert.equal((await runAlertPathCheckOnce('bad', 'Bad', undefined, run, t0))?.ok, false)
  assert.equal((await runAlertPathCheckOnce('boom', 'Boom', undefined, (async () => { throw new Error('x') }) as never, t0))?.ok, false)
})

test('the daily nurture-health cron and the drip cron install the sink; health also syncs the Staff list', () => {
  const root = join(import.meta.dirname, '..', '..')
  const health = readFileSync(join(root, 'app/api/cron/nurture-health/route.ts'), 'utf8')
  const drip = readFileSync(join(root, 'app/api/cron/nurture-drip/route.ts'), 'utf8')
  const api = readFileSync(join(root, 'lib/staff/newsletter/public-api.ts'), 'utf8')
  const send = readFileSync(join(root, 'lib/staff/newsletter/send.ts'), 'utf8')
  assert.match(health, /initBoardNotifySink\(\)/)
  assert.match(drip, /initBoardNotifySink\(\)/)
  assert.match(api, /initBoardNotifySink\(\)/)
  assert.match(api, /syncRcgBoardAlerts/)
  assert.match(send, /workspaceId: 'rob-referrals'/)
  assert.doesNotMatch(send, /workspaceId: 'rcg'/)
})
