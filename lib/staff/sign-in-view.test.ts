import assert from 'node:assert/strict'
import test from 'node:test'
import { createHmac } from 'node:crypto'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextRequest } from 'next/server'
import { SignInScreen } from '@hskrg/sign-in'
import { holdcoAccept } from './auth-routes'
import { rcgWarpSecret, verifyStaffWarpToken } from './holdco'
import { RCG_SIGN_IN_FACE } from './rcg-brand'
import { verifySession } from './session'
import { rcgSignInView, signInNotice } from './sign-in-copy'

// PLAT-595: RCG Staff goes live with the HSKRG Staff warp only (no Google client).
const warpOnly = {
  ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef',
  RCG_STAFF_OWNERS: 'robert@hskrg.com,gregory.robert.c@gmail.com',
  STAFF_WARP_SECRET: 'warp-secret-0123456789abcdef',
}
const withGoogle = { ...warpOnly, GOOGLE_CLIENT_ID: 'id.apps.googleusercontent.com', GOOGLE_CLIENT_SECRET: 'gsecret' }

const render = (env: Record<string, string>, error?: string) => {
  const v = rcgSignInView('/staff/pool', error, env)
  return renderToStaticMarkup(
    createElement(SignInScreen, {
      brand: RCG_SIGN_IN_FACE,
      heading: 'Sign in',
      lede: v.lede,
      action: '/api/staff/auth/password',
      googleAction: v.googleAction,
      forgotHref: '/staff/sign-in?error=password',
      returnTo: '/staff/pool',
      notice: v.notice,
    }),
  )
}

test('no Google client: the Google button is hidden and the page points to HSKRG Staff', () => {
  const v = rcgSignInView('/staff/pool', undefined, warpOnly)
  assert.equal(v.google, false)
  assert.equal(v.googleAction, undefined)
  assert.match(v.lede, /HSKRG Staff/)
  const html = render(warpOnly)
  assert.doesNotMatch(html, /Continue with Google/)
  assert.doesNotMatch(html, /google\/start/)
  assert.match(html, /brand switcher and choose RCG/)
  // Half a Google client counts as none.
  assert.equal(rcgSignInView('/staff', undefined, { ...warpOnly, GOOGLE_CLIENT_ID: 'x' }).google, false)
})

test('no Google client: notices never mention Google', () => {
  for (const e of ['password', 'owner', 'setup', 'state']) {
    const n = signInNotice(e, false) || ''
    assert.ok(n, e)
    assert.doesNotMatch(n, /Google/, e)
  }
  assert.match(render(warpOnly, 'password'), /no password\. Enter from HSKRG Staff/)
})

test('with a Google client the button comes back, carrying returnTo', () => {
  const v = rcgSignInView('/staff/pool', undefined, withGoogle)
  assert.equal(v.google, true)
  assert.equal(v.googleAction, '/api/staff/auth/google/start?returnTo=%2Fstaff%2Fpool')
  assert.match(render(withGoogle), /Continue with Google/)
  assert.match(signInNotice('password') || '', /Google only/)
})

test('the warp alone signs an owner in (no GOOGLE_* set)', () => {
  const now = Date.now()
  const body = Buffer.from(
    JSON.stringify({ v: 1, email: 'robert@hskrg.com', organizationId: 'x', host: 'robertcgregory.com', exp: now + 60_000 }),
  ).toString('base64url')
  const t = `${body}.${createHmac('sha256', warpOnly.STAFF_WARP_SECRET).update(body).digest('base64url')}`
  const req = new NextRequest(new URL(`/api/staff/platform/holdco-accept?t=${t}`, 'https://robertcgregory.com'), {
    headers: { host: 'robertcgregory.com' },
  })
  const r = holdcoAccept(req, warpOnly, now)
  assert.equal(new URL(r.headers.get('location')!).pathname, '/staff')
  const cookie = /rcg_staff_session=([^;]+)/.exec(r.headers.get('set-cookie') || '')?.[1]
  assert.equal(verifySession(cookie, now, warpOnly)?.email, 'robert@hskrg.com')
})

// PLAT-595: RCG_WARP_SECRET is RCG's own handoff secret; STAFF_WARP_SECRET only when it is unset.
const tokenFor = (secret: string, now: number, email = 'robert@hskrg.com') => {
  const body = Buffer.from(JSON.stringify({ v: 1, email, organizationId: 'x', host: 'robertcgregory.com', exp: now + 60_000 })).toString('base64url')
  return `${body}.${createHmac('sha256', secret).update(body).digest('base64url')}`
}
const accept = (t: string, env: Record<string, string>, now: number) =>
  holdcoAccept(
    new NextRequest(new URL(`/api/staff/platform/holdco-accept?t=${t}`, 'https://robertcgregory.com'), { headers: { host: 'robertcgregory.com' } }),
    env,
    now,
  )

test('RCG_WARP_SECRET: tokens signed with it are accepted; STAFF_WARP_SECRET tokens are not once it is set', () => {
  const now = Date.now()
  const rcgOnly = { ACCOUNT_SESSION_SECRET: warpOnly.ACCOUNT_SESSION_SECRET, RCG_STAFF_OWNERS: warpOnly.RCG_STAFF_OWNERS, RCG_WARP_SECRET: 'rcg-warp-0123456789abcdef' }
  assert.equal(rcgWarpSecret(rcgOnly), 'rcg-warp-0123456789abcdef')
  assert.equal(verifyStaffWarpToken(tokenFor('rcg-warp-0123456789abcdef', now), rcgOnly, now)?.email, 'robert@hskrg.com')
  assert.equal(new URL(accept(tokenFor('rcg-warp-0123456789abcdef', now), rcgOnly, now).headers.get('location')!).pathname, '/staff')
  // Both set: RCG_WARP_SECRET wins, a STAFF_WARP_SECRET token is refused.
  const both = { ...rcgOnly, STAFF_WARP_SECRET: warpOnly.STAFF_WARP_SECRET }
  assert.equal(rcgWarpSecret(both), 'rcg-warp-0123456789abcdef')
  assert.equal(verifyStaffWarpToken(tokenFor(warpOnly.STAFF_WARP_SECRET, now), both, now), null)
  assert.match(accept(tokenFor(warpOnly.STAFF_WARP_SECRET, now), both, now).headers.get('location') || '', /error=state/)
  assert.equal(verifyStaffWarpToken(tokenFor('rcg-warp-0123456789abcdef', now), both, now)?.email, 'robert@hskrg.com')
})

test('RCG_WARP_SECRET unset or blank: falls back to STAFF_WARP_SECRET; neither set means setup', () => {
  const now = Date.now()
  assert.equal(rcgWarpSecret({ ...warpOnly, RCG_WARP_SECRET: '  ' }), warpOnly.STAFF_WARP_SECRET)
  assert.equal(verifyStaffWarpToken(tokenFor(warpOnly.STAFF_WARP_SECRET, now), warpOnly, now)?.email, 'robert@hskrg.com')
  assert.equal(rcgWarpSecret({}), null)
  assert.equal(rcgWarpSecret({ RCG_WARP_SECRET: 'short' }), null)
  const none = { ACCOUNT_SESSION_SECRET: warpOnly.ACCOUNT_SESSION_SECRET, RCG_STAFF_OWNERS: warpOnly.RCG_STAFF_OWNERS }
  assert.match(accept(tokenFor('rcg-warp-0123456789abcdef', now), none, now).headers.get('location') || '', /error=setup/)
  // A non-owner with a valid RCG token still gets no session.
  const rcg = { ...none, RCG_WARP_SECRET: 'rcg-warp-0123456789abcdef' }
  assert.match(accept(tokenFor('rcg-warp-0123456789abcdef', now, 'ops@hskrg.com'), rcg, now).headers.get('location') || '', /error=owner/)
})
