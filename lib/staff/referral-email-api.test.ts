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

test('PLAT-577 R4: referral email API is owners only, and says what is missing without RCG_DATABASE_URL', async () => {
  assert.equal((await referralEmailGet(req('GET'), env, null)).status, 401)
  assert.equal((await referralEmailPost(req('POST', 'someone@example.com'), env, null)).status, 403)
  for (const r of [await referralEmailGet(req('GET', 'rob@example.com'), env, null), await referralEmailPost(req('POST', 'rob@example.com'), env, null)]) {
    assert.equal(r.status, 503)
    const body = (await r.json()) as { error: string; ready: boolean; missing: string[] }
    assert.match(body.error, /RCG_DATABASE_URL is not set/)
    assert.doesNotMatch(body.error, /Connecting soon/)
    assert.deepEqual([body.ready, body.missing.length], [false, 1])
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

// ---- PLAT-871 line 4: the Outbound desk is the referral email outbound, made whole ----

const owner = (method: string, body?: unknown) =>
  new NextRequest(new URL('/api/staff/referral-email', 'https://robertcgregory.com'), {
    method,
    headers: { cookie: `${SESSION_COOKIE}=${signSession('rob@example.com', Date.now(), env)}`, 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })

/** A stand-in database: answers by the table and verb in the statement and records every write. */
function fakeDb(draft: { subject: string; body: string }) {
  const writes: string[] = []
  const q = async (text: string) => {
    const sql = text.replace(/\s+/g, ' ').trim()
    if (/^(insert|update|delete)/i.test(sql)) {
      writes.push(sql.slice(0, 60))
      return { rows: [{ id: 'req_1' }] }
    }
    if (sql.includes('from staff_referral_suppressions where workspace_id = $1 order by')) {
      return { rows: [{ email: 'gone@acme.test', reason: 'opt_out', created_at: '2026-12-01T15:00:00Z', total: 2 }, { email: 'bad@acme.test', reason: 'bounce', created_at: '2026-11-30T15:00:00Z', total: 2 }] }
    }
    if (sql.includes('from staff_referral_email_queue')) {
      return { rows: [{ id: 'req_1', to_email: 'a@acme.test', prospect_id: 'rp_1', step_index: 0, delay_days: 0, subject: draft.subject, body: draft.body, status: 'draft', created_at: '2026-12-01T15:00:00Z' }] }
    }
    if (sql.includes('count(*)::int as n')) return { rows: [{ n: 0 }] }
    if (sql.includes('max(created_at) as t')) return { rows: [{ t: null }] }
    return { rows: [] }
  }
  return { q: q as never, writes }
}

test('PLAT-871: GET carries the queue, suppressions, the sending gate and first-person writing rules', async () => {
  const db = fakeDb({ subject: 'Hello Dana', body: 'I refer people to paid projects.' })
  const r = await referralEmailGet(owner('GET'), env, db.q, new Date('2026-12-03T15:00:00Z'))
  assert.equal(r.status, 200)
  const body = (await r.json()) as Record<string, any>
  assert.equal(body.ready, true)
  assert.deepEqual(body.preflightBrand, { voice: 'i' })
  assert.deepEqual(body.suppressions, { total: 2, rows: [{ email: 'gone@acme.test', reason: 'Unsubscribed', at: '2026-12-01T15:00:00.000Z' }, { email: 'bad@acme.test', reason: 'Bounced', at: '2026-11-30T15:00:00.000Z' }] })
  assert.equal(body.queue.length, 1)
  assert.deepEqual(body.status.gate.map((g: { id: string }) => g.id), ['mailbox', 'postal', 'unsubscribe', 'warmup', 'authorized', 'cap'])
  assert.equal(db.writes.length, 0, 'a read never writes')
  assert.doesNotMatch(JSON.stringify(body), /Connecting soon/)
})

test('PLAT-871: the sending gate names every setting, never a value, and marks the secrets as held on hskrg.com', () => {
  const now = new Date('2026-12-03T15:00:00Z')
  const secretEnv = { ROB_REFERRALS_SENDS_AUTHORIZED: 'yes', ROB_REFERRALS_WARMUP_START: '2026-12-01', ROB_REFERRALS_POSTAL_ADDRESS: '1 Secret Street, Leesburg VA', ROB_REFERRALS_SMTP_APP_PASSWORD: 'app-password-value', ROB_REFERRALS_UNSUBSCRIBE_SECRET: 'unsub-secret-value', ROB_REFERRALS_DAILY_CAP: '12' }
  const on = referralEmailStatus(secretEnv, now, 1, '2026-12-02T15:00:00.000Z')
  const state = Object.fromEntries(on.gate.map((g) => [g.id, g.state]))
  assert.deepEqual(state, { mailbox: 'platform', postal: 'ok', unsubscribe: 'platform', warmup: 'ok', authorized: 'ok', cap: 'optional' })
  const text = JSON.stringify(on)
  for (const secret of ['app-password-value', 'unsub-secret-value', '1 Secret Street']) assert.equal(text.includes(secret), false, secret)
  assert.match(on.gate.find((g) => g.id === 'cap')!.detail, /Set to 12 a day/)
  assert.match(on.gate.find((g) => g.id === 'mailbox')!.detail, /went out 2026-12-02/)
  assert.equal(on.rules.length, 5)
  const off = referralEmailStatus({}, now, 0, null)
  assert.deepEqual(off.gate.filter((g) => g.state === 'missing').map((g) => g.id), ['postal', 'warmup', 'authorized'])
  for (const line of [...on.rules, ...on.gate.map((g) => g.detail), ...off.gate.map((g) => g.detail)]) assert.doesNotMatch(line, /\b(we|our|us)\b/i, line)
})

test('PLAT-871: Approve refuses a step that fails the checklist (first person, dashes) and approves one that passes', async () => {
  const bad = fakeDb({ subject: 'Paid AI training projects', body: 'We saw your profile and our team thinks it fits.\n\nRob' })
  const refused = await referralEmailPost(owner('POST', { action: 'approve-email', draftId: 'req_1', note: 'ok' }), env, bad.q)
  assert.equal(refused.status, 400)
  const body = (await refused.json()) as { error: string; problems: string[] }
  assert.match(body.error, /checklist blocks this step/)
  assert.match(body.problems.join(' '), /First person singular/)
  assert.equal(bad.writes.length, 0, 'a refused approval writes nothing')

  const good = fakeDb({ subject: 'Paid AI training projects', body: 'I saw your profile and I think it fits.\n\nRob' })
  const ok = await referralEmailPost(owner('POST', { action: 'approve-email', draftId: 'req_1', note: 'ok' }), env, good.q)
  assert.equal(ok.status, 200)
  assert.equal(good.writes.length, 1)
  assert.match(good.writes[0], /^update staff_referral_email_queue/)
})

test('PLAT-871: sequences group steps by address in order, cancelled last', async () => {
  const { groupSequences } = await import('../../components/staff/desks/outbound-desk')
  const out = groupSequences([
    { toEmail: 'B@x.test', stepIndex: 1, status: 'draft' },
    { toEmail: 'a@x.test', stepIndex: 0, status: 'sent' },
    { toEmail: 'b@x.test', stepIndex: 0, status: 'cancelled' },
    { toEmail: 'b@x.test', stepIndex: 0, status: 'sent' },
  ])
  assert.deepEqual(out.map((s) => [s.toEmail, s.steps.map((x) => `${x.stepIndex}:${x.status}`)]), [['b@x.test', ['0:sent', '1:draft', '0:cancelled']], ['a@x.test', ['0:sent']]])
})

test('PLAT-871: the Outbound desk has the checklist with Fix the gaps on the write form and every draft step, and no shell copy', async () => {
  const { readFileSync } = await import('node:fs')
  const { join } = await import('node:path')
  const root = join(import.meta.dirname, '..', '..')
  const desk = readFileSync(join(root, 'components/staff/desks/outbound-desk.tsx'), 'utf8')
  assert.equal((desk.match(/<OutboundCopyChecklist/g) || []).length, 2)
  assert.equal((desk.match(/onFix=/g) || []).length, 2)
  assert.match(desk, /<OutboundRequirements/)
  const page = readFileSync(join(root, 'app/staff/(desk)/outbound-sequences/page.tsx'), 'utf8')
  for (const src of [desk, page]) {
    assert.doesNotMatch(src, /Connecting soon|ConnectingSoon/)
    assert.doesNotMatch(src, /\b(alert|confirm|prompt)\(/)
    assert.doesNotMatch(src.replace(/\/\*[\s\S]*?\*\//g, ''), /[>"'`\s](We|we|our|Our)\s/)
  }
  assert.match(page, /connecting=\{false\}/)
  assert.match(readFileSync(join(root, 'app/staff/(desk)/outbound-sequences/referral-email/page.tsx'), 'utf8'), /redirect\("\/staff\/outbound-sequences"\)/)
})
