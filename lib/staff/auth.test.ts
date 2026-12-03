import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { staffAccess, staffApiGate } from './access'
import { staffEdgeDecision, verifySessionEdge } from './edge-gate'
import { googleCallback, googleStart, passwordSignIn, signOut } from './auth-routes'
import { googleAuthUrl, newOAuthState, readOAuthState, STATE_COOKIE, type FetchLike } from './google'
import { isStaffOwner, staffOwners } from './owners'
import { SESSION_COOKIE, signSession, verifySession } from './session'
import { GET as meRoute } from '../../app/api/staff/me/route'

const env = {
  ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef',
  RCG_STAFF_OWNERS: 'rob@example.com, grok-qa@example.com',
  GOOGLE_CLIENT_ID: 'cid',
  GOOGLE_CLIENT_SECRET: 'csecret',
}
const req = (path: string, cookies: Record<string, string> = {}) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    headers: { cookie: Object.entries(cookies).map(([k, v]) => `${k}=${v}`).join('; ') },
  })

test('owners come from RCG_STAFF_OWNERS; empty list lets nobody in', () => {
  assert.deepEqual([...staffOwners(env)], ['rob@example.com', 'grok-qa@example.com'])
  assert.equal(isStaffOwner('ROB@example.com', env), true)
  assert.equal(isStaffOwner('someone@example.com', env), false)
  assert.equal(isStaffOwner('rob@example.com', {}), false)
})

test('session: signed, 14 days, tamper and expiry rejected, no secret means no session', () => {
  const now = Date.parse('2026-11-29T12:00:00Z')
  const tok = signSession('Rob@Example.com', now, env)
  assert.deepEqual(verifySession(tok, now, env)?.email, 'rob@example.com')
  assert.equal(verifySession(tok, now + 15 * 86400_000, env), null)
  assert.equal(verifySession(`${tok}x`, now, env), null)
  assert.equal(verifySession(tok, now, { ...env, ACCOUNT_SESSION_SECRET: 'another-secret-0123456789' }), null)
  assert.equal(verifySession(tok, now, {}), null)
  assert.throws(() => signSession('rob@example.com', now, {}))
})

test('edge check agrees with the server check', async () => {
  const tok = signSession('rob@example.com', Date.now(), env)
  assert.deepEqual(await verifySessionEdge(tok, env), { email: 'rob@example.com' })
  assert.equal(await verifySessionEdge(tok.replace(/.$/, (c) => (c === 'A' ? 'B' : 'A')), env), null)
})

test('edge and server agree on every changed last signature character (no unused-bit spellings pass)', async () => {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
  const base = Date.parse('2026-12-03T12:00:00Z')
  // 40 tokens cover many different last characters; each is retried with all 63 other endings.
  for (let i = 0; i < 40; i++) {
    const tok = signSession('rob@example.com', base + i, env)
    assert.deepEqual(await verifySessionEdge(tok, env, base), { email: 'rob@example.com' })
    for (const c of alphabet) {
      if (c === tok.slice(-1)) continue
      const changed = tok.slice(0, -1) + c
      assert.equal(verifySession(changed, base, env), null)
      assert.equal(await verifySessionEdge(changed, env, base), null, `ending ${tok.slice(-1)} -> ${c}`)
    }
  }
  for (const extra of ['=', '==', 'A', ' ']) assert.equal(await verifySessionEdge(signSession('rob@example.com', base, env) + extra, env, base), null)
})

test('page gate: signed out redirects to sign-in with returnTo; non-owner 403; owner passes; sign-in page open', async () => {
  assert.deepEqual(await staffEdgeDecision('/staff/pool?x=1', undefined, env), { kind: 'redirect', to: '/staff/sign-in?returnTo=%2Fstaff%2Fpool%3Fx%3D1' })
  assert.deepEqual(await staffEdgeDecision('/staff', signSession('someone@example.com', Date.now(), env), env), { kind: 'forbidden' })
  assert.deepEqual(await staffEdgeDecision('/staff', signSession('grok-qa@example.com', Date.now(), env), env), { kind: 'pass' })
  assert.deepEqual(await staffEdgeDecision('/staff/sign-in?returnTo=%2Fstaff', undefined, env), { kind: 'pass' })
  assert.deepEqual(staffAccess(undefined, env), { kind: 'signed-out' })
})

test('API gate: 401 signed out, 403 non-owner, 200 owner (GET /api/staff/me)', async () => {
  const saved = { ...process.env }
  Object.assign(process.env, env)
  try {
    assert.equal(meRoute(req('/api/staff/me')).status, 401)
    const other = meRoute(req('/api/staff/me', { [SESSION_COOKIE]: signSession('someone@example.com', Date.now(), env) }))
    assert.equal(other.status, 403)
    const ok = meRoute(req('/api/staff/me', { [SESSION_COOKIE]: signSession('rob@example.com', Date.now(), env) }))
    assert.equal(ok.status, 200)
    assert.deepEqual(await ok.json(), { email: 'rob@example.com' })
    const g = staffApiGate(req('/api/staff/me', { [SESSION_COOKIE]: 'garbage' }), env)
    assert.ok('response' in g && g.response.status === 401)
  } finally {
    for (const k of Object.keys(env)) delete process.env[k]
    Object.assign(process.env, saved)
  }
})

test('OAuth state: random, bound to the cookie, returnTo is same-origin only', () => {
  const a = newOAuthState('/staff/pool')
  assert.deepEqual(readOAuthState(a.cookie, a.state), { returnTo: '/staff/pool' })
  assert.equal(readOAuthState(a.cookie, newOAuthState('/x').state), null)
  assert.deepEqual(readOAuthState(newOAuthState('https://evil.test/').cookie.replace(/^[^|]+/, 's'), 's'), { returnTo: '/staff' })
  const u = new URL(googleAuthUrl({ clientId: 'cid' }, 'https://robertcgregory.com/api/staff/auth/google/callback', 's'))
  assert.equal(u.searchParams.get('scope'), 'openid email')
  assert.equal(u.searchParams.get('redirect_uri'), 'https://robertcgregory.com/api/staff/auth/google/callback')
})

function fakeGoogle(email: string, verified = true): FetchLike {
  return async (url) => ({
    ok: true,
    status: 200,
    json: async () => (url.includes('token') ? { access_token: 'at' } : { email, email_verified: verified }),
  })
}

test('Google start sets the state cookie and goes to Google; without setup it says so', () => {
  const r = googleStart(req('/api/staff/auth/google/start?returnTo=%2Fstaff%2Fpool'), env)
  assert.equal(r.status, 303)
  assert.match(r.headers.get('location') || '', /^https:\/\/accounts\.google\.com\//)
  assert.match(r.headers.get('set-cookie') || '', new RegExp(`${STATE_COOKIE}=`))
  const off = googleStart(req('/api/staff/auth/google/start'), {})
  assert.match(off.headers.get('location') || '', /\/staff\/sign-in\?error=setup/)
})

test('Google callback: owner gets a session and lands on returnTo; non-owner and bad state get none', async () => {
  const st = newOAuthState('/staff/pool')
  const cb = (q: string, f: FetchLike, cookie = st.cookie) =>
    googleCallback(req(`/api/staff/auth/google/callback?${q}`, { [STATE_COOKIE]: cookie }), env, f)
  const ok = await cb(`code=c&state=${st.state}`, fakeGoogle('rob@example.com'))
  assert.equal(ok.status, 303)
  assert.equal(new URL(ok.headers.get('location')!).pathname, '/staff/pool')
  assert.match(ok.headers.get('set-cookie') || '', new RegExp(`${SESSION_COOKIE}=[^;]+\\.`))
  const no = await cb(`code=c&state=${st.state}`, fakeGoogle('someone@example.com'))
  assert.match(no.headers.get('location') || '', /error=owner/)
  assert.doesNotMatch(no.headers.get('set-cookie') || '', new RegExp(`${SESSION_COOKIE}=[^;]+\\.`))
  const unverified = await cb(`code=c&state=${st.state}`, fakeGoogle('rob@example.com', false))
  assert.match(unverified.headers.get('location') || '', /error=failed/)
  const bad = await cb('code=c&state=wrong', fakeGoogle('rob@example.com'))
  assert.match(bad.headers.get('location') || '', /error=state/)
})

test('sign-out clears the session; a stray password POST goes back to sign-in', () => {
  const out = signOut(req('/api/staff/auth/sign-out'))
  assert.equal(new URL(out.headers.get('location')!).pathname, '/staff/sign-in')
  assert.match(out.headers.get('set-cookie') || '', new RegExp(`${SESSION_COOKIE}=;`))
  assert.match(passwordSignIn(req('/api/staff/auth/password')).headers.get('location') || '', /error=password/)
})
