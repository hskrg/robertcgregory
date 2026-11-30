import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { referralEmailGet, referralEmailPost } from './referral-email-api'
import { referralEmailStatus } from './referral-email-status'
import { SESSION_COOKIE, signSession } from './session'

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (method: string, who?: string) =>
  new NextRequest(new URL('/api/staff/referral-email', 'https://robertcgregory.com'), {
    method,
    headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}`, 'content-type': 'application/json' } : {},
    body: method === 'POST' ? '{"action":"check-email"}' : undefined,
  })

test('PLAT-577 R4: referral email API is owners only, and Connecting soon without RCG_DATABASE_URL', async () => {
  assert.equal((await referralEmailGet(req('GET'), env, null)).status, 401)
  assert.equal((await referralEmailPost(req('POST', 'someone@example.com'), env, null)).status, 403)
  for (const r of [await referralEmailGet(req('GET', 'rob@example.com'), env, null), await referralEmailPost(req('POST', 'rob@example.com'), env, null)]) {
    assert.equal(r.status, 503)
    assert.match(String(((await r.json()) as { error: string }).error), /Referral email is not connected to RCG data yet/)
  }
})

test('PLAT-577 R4: sending status uses only non-secret settings and the send count', () => {
  const now = new Date('2026-11-29T15:00:00Z')
  const off = referralEmailStatus({}, now, 0, null)
  assert.equal(off.dailyCap, 0)
  assert.deepEqual(off.missing.length, 3)
  const warm = referralEmailStatus({ ROB_REFERRALS_SENDS_AUTHORIZED: 'yes', ROB_REFERRALS_WARMUP_START: '2026-11-25', ROB_REFERRALS_POSTAL_ADDRESS: 'x' }, now, 2, null)
  assert.deepEqual([warm.warmupDay, warm.dailyCap, warm.sendsToday, warm.missing], [4, 5, 2, []])
  assert.match(warm.platformChecks, /hskrg\.com/)
  const later = referralEmailStatus({ ROB_REFERRALS_SENDS_AUTHORIZED: 'yes', ROB_REFERRALS_WARMUP_START: '2026-12-10', ROB_REFERRALS_POSTAL_ADDRESS: 'x' }, now, 0, null)
  assert.match(later.missing[0], /Warmup starts 2026-12-10/)
})
