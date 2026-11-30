import assert from 'node:assert/strict'
import test from 'node:test'
import { createHmac } from 'node:crypto'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextRequest } from 'next/server'
import { SignInScreen } from '@hskrg/sign-in'
import { holdcoAccept } from './auth-routes'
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
