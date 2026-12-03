/** PLAT-774: RCG Staff "Fill the rest of my month" proxies the hskrg.com month fill with the fleet bearer. */
import assert from 'node:assert/strict'
import test from 'node:test'
import { RcgFillMonthError, rcgFillMonth } from './rcg-fill-month'

test('PLAT-774: needs the fleet secret; posts through, source and actor with the bearer', async () => {
  await assert.rejects(() => rcgFillMonth({}, 'rob@example.com', {}), (e: unknown) => e instanceof RcgFillMonthError && e.status === 503)
  await assert.rejects(() => rcgFillMonth({ HSKRG_TTS_SECRET: 's' }, 'rob@example.com', { through: '12/31' }), /YYYY-MM-DD/)
  const calls: Array<{ url: string; auth: string; body: Record<string, unknown> }> = []
  const fetchImpl = (async (url: string, init: RequestInit) => {
    calls.push({ url, auth: String((init.headers as Record<string, string>).Authorization), body: JSON.parse(String(init.body)) })
    return new Response(JSON.stringify({ ok: true, through: '2026-12-31', line: 'RCG month fill: 3 slot(s): 1 scheduled, 2 render queued, 0 held, 0 flagged.', rows: [{ network: 'linkedin', format: 'image', scheduledAt: '2026-12-07T14:30:00Z', outcome: 'scheduled' }] }), { status: 200 })
  }) as unknown as typeof fetch
  const out = await rcgFillMonth({ HSKRG_TTS_SECRET: 's', HSKRG_PLATFORM_ORIGIN: 'https://platform.example/' }, 'rob@example.com', { through: '2026-12-31', mode: 'referral', dryRun: true }, fetchImpl)
  assert.equal(calls[0].url, 'https://platform.example/api/staff/social/rcg-month-fill')
  assert.equal(calls[0].auth, 'Bearer s')
  assert.deepEqual(calls[0].body, { through: '2026-12-31', source: 'referral', dryRun: true, actor: 'rob@example.com' })
  assert.match(out.line, /2 render queued/)
  assert.equal(out.rows.length, 1)
})

test('PLAT-774: a platform error comes back with its message and status', async () => {
  const fetchImpl = (async () => new Response(JSON.stringify({ error: 'Pick a through date from today on.' }), { status: 400 })) as unknown as typeof fetch
  await assert.rejects(() => rcgFillMonth({ HSKRG_TTS_SECRET: 's' }, 'rob@example.com', {}, fetchImpl), (e: unknown) => e instanceof RcgFillMonthError && e.status === 400 && /through date/.test(e.message))
})
