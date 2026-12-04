import assert from 'node:assert/strict'
import test from 'node:test'
import { createHmac } from 'node:crypto'
import { NextRequest } from 'next/server'
import { stubDeskApi } from './stub-api'
import { disconnectedBrandKitApi, disconnectedSocialApi } from './disconnected-adapters'
import { ConnectingSoonError } from './connecting'
import { holdcoAccept } from './auth-routes'
import { holdcoBrandSwitcherItems, verifyStaffWarpToken } from './holdco'
import { SESSION_COOKIE, signSession, verifySession } from './session'

const env = {
  ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef',
  RCG_STAFF_OWNERS: 'rob@example.com, grok-qa@example.com',
  STAFF_WARP_SECRET: 'warp-secret-0123456789abcdef',
}
const req = (path: string, cookies: Record<string, string> = {}, host = 'robertcgregory.com') =>
  new NextRequest(new URL(path, `https://${host}`), {
    headers: { host, cookie: Object.entries(cookies).map(([k, v]) => `${k}=${v}`).join('; ') },
  })

test('desk APIs without a database: 401 signed out, 403 non-owner, 503 Connecting soon for a desk, 404 otherwise; never rows', async () => {
  assert.equal((await stubDeskApi(req('/api/staff/blog'), ['blog'], env)).status, 401)
  const other = signSession('someone@example.com', Date.now(), env)
  assert.equal((await stubDeskApi(req('/api/staff/blog', { [SESSION_COOKIE]: other }), ['blog'], env)).status, 403)
  const owner = signSession('rob@example.com', Date.now(), env)
  for (const desk of ['blog', 'social', 'brand', 'pool', 'roles', 'community', 'referral-email']) {
    const r = await stubDeskApi(req(`/api/staff/${desk}`, { [SESSION_COOKIE]: owner }), [desk, 'query'], env)
    assert.equal(r.status, 503, desk)
    const body = (await r.json()) as Record<string, unknown>
    assert.deepEqual(Object.keys(body).sort(), ['connected', 'error'])
    assert.match(String(body.error), /not connected to RCG data yet/)
  }
  assert.equal((await stubDeskApi(req('/api/staff/nope', { [SESSION_COOKIE]: owner }), ['nope'], env)).status, 404)
  // PLAT-871: Analytics has its own routes (/api/staff/analytics/query and /export); the stub no longer knows it.
  assert.equal((await stubDeskApi(req('/api/staff/analytics', { [SESSION_COOKIE]: owner }), ['analytics'], env)).status, 404)
})

test('disconnected adapters reject with Connecting soon and expose no optional features', async () => {
  const social = disconnectedSocialApi()
  assert.deepEqual(Object.keys(social).sort(), ['approve', 'load', 'saveDraft'])
  await assert.rejects(social.load(), (e) => e instanceof ConnectingSoonError && /Social is not connected/.test(e.message))
  const kit = disconnectedBrandKitApi()
  assert.deepEqual(Object.keys(kit).sort(), ['list', 'step'])
  await assert.rejects(kit.list(), ConnectingSoonError)
})

function warpToken(payload: Record<string, unknown>, secret = env.STAFF_WARP_SECRET) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  return `${body}.${createHmac('sha256', secret).update(body).digest('base64url')}`
}

test('holdco accept: owner gets an RCG session; non-owner, wrong host, bad or expired token get none', () => {
  const now = Date.now()
  const ok = warpToken({ v: 1, email: 'rob@example.com', organizationId: 'rcg', host: 'robertcgregory.com', exp: now + 60_000 })
  assert.equal(verifyStaffWarpToken(ok, env, now)?.email, 'rob@example.com')
  const r = holdcoAccept(req(`/api/staff/platform/holdco-accept?t=${ok}`), env, now)
  assert.equal(new URL(r.headers.get('location')!).pathname, '/staff')
  const cookie = /rcg_staff_session=([^;]+)/.exec(r.headers.get('set-cookie') || '')?.[1]
  assert.equal(verifySession(cookie, now, env)?.email, 'rob@example.com')
  const notOwner = warpToken({ v: 1, email: 'ops@hskrg.com', organizationId: 'x', host: 'robertcgregory.com', exp: now + 60_000 })
  assert.match(holdcoAccept(req(`/api/staff/platform/holdco-accept?t=${notOwner}`), env, now).headers.get('location') || '', /error=owner/)
  const wrongHost = warpToken({ v: 1, email: 'rob@example.com', organizationId: 'x', host: 'businessrocket.ai', exp: now + 60_000 })
  assert.match(holdcoAccept(req(`/api/staff/platform/holdco-accept?t=${wrongHost}`), env, now).headers.get('location') || '', /error=state/)
  const expired = warpToken({ v: 1, email: 'rob@example.com', organizationId: 'x', host: 'robertcgregory.com', exp: now - 1 })
  assert.equal(verifyStaffWarpToken(expired, env, now), null)
  assert.equal(verifyStaffWarpToken(warpToken({ v: 1, email: 'rob@example.com', host: 'robertcgregory.com', exp: now + 60_000 }, 'other-secret-0123456789'), env, now), null)
  assert.match(holdcoAccept(req('/api/staff/platform/holdco-accept?t=x'), {}, now).headers.get('location') || '', /error=setup/)
})

test('holdco switcher lists the four brands plus HSKRG, with RCG current', () => {
  const items = holdcoBrandSwitcherItems({})
  assert.deepEqual(items.map((i) => i.id), ['hskrg', 'pavilion', 'businessrocket', 'auraflux', 'rcg'])
  assert.equal(items.find((i) => i.current)?.id, 'rcg')
  assert.match(items[2].href, /^https:\/\/hskrg\.com\/api\/staff\/platform\/brand-handoff\?product=businessrocket/)
})
