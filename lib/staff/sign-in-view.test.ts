import assert from 'node:assert/strict'
import test from 'node:test'
import { createHmac } from 'node:crypto'
import '../../test/react-global'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextRequest } from 'next/server'
import { RcgSignInScreen } from '../../components/staff/rcg-sign-in-screen'
import { holdcoAccept } from './auth-routes'
import { rcgWarpSecret, verifyStaffWarpToken } from './holdco'
import { RCG_SIGN_IN_FACE } from './rcg-brand'
import { verifySession } from './session'
import { hskrgHandoffHref, rcgReturnTo, rcgSignInView, signInNotice } from './sign-in-copy'

// RCG Staff goes live with the HSKRG Staff warp only (no Google client, no password).
const warpOnly = {
  ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef',
  RCG_STAFF_OWNERS: 'robert@hskrg.com,gregory.robert.c@gmail.com',
  STAFF_WARP_SECRET: 'warp-secret-0123456789abcdef',
}
const withGoogle = { ...warpOnly, GOOGLE_CLIENT_ID: 'id.apps.googleusercontent.com', GOOGLE_CLIENT_SECRET: 'gsecret' }

const render = (env: Record<string, string>, error?: string, returnTo = '/staff/pool') =>
  renderToStaticMarkup(createElement(RcgSignInScreen, { brand: RCG_SIGN_IN_FACE, view: rcgSignInView(returnTo, error, env) }))

// PLAT-648: one button, "Continue with HSKRG Staff", that starts HSKRG's RCG brand handoff.
test('PLAT-648: the button starts the HSKRG brand handoff and carries returnTo', () => {
  assert.equal(
    hskrgHandoffHref('/staff/blog', {}),
    'https://hskrg.com/api/staff/platform/brand-handoff?product=rcg&view=home&returnTo=%2Fstaff%2Fblog',
  )
  assert.equal(
    rcgSignInView('/staff/pool?tab=a', undefined, { HSKRG_ORIGIN: 'https://staging.hskrg.com/' }).continueHref,
    'https://staging.hskrg.com/api/staff/platform/brand-handoff?product=rcg&view=home&returnTo=%2Fstaff%2Fpool%3Ftab%3Da',
  )
  const html = render(warpOnly)
  assert.match(html, /<a href="https:\/\/hskrg\.com\/api\/staff\/platform\/brand-handoff\?product=rcg&amp;view=home&amp;returnTo=%2Fstaff%2Fpool"/)
  assert.match(html, />Continue with HSKRG Staff</)
  assert.match(html, /Sign in to my Staff/)
})

test('PLAT-648: returnTo is a same-site path only, else /staff', () => {
  assert.equal(rcgReturnTo('/staff/blog'), '/staff/blog')
  assert.equal(rcgReturnTo('/staff/pool?tab=a'), '/staff/pool?tab=a')
  for (const bad of ['https://evil.com', '//evil.com', '/\\evil', '/%2fevil.com', 'evil.com', 'javascript:alert(1)', '', undefined, null]) {
    assert.equal(rcgReturnTo(bad), '/staff', String(bad))
  }
  // A bad returnTo never reaches the button either.
  assert.match(hskrgHandoffHref('https://evil.com', {}), /returnTo=%2Fstaff$/)
  assert.match(hskrgHandoffHref('//evil.com', {}), /returnTo=%2Fstaff$/)
})

test('PLAT-648: the email and password form is gone, and so is Google, even with a Google client', () => {
  for (const env of [warpOnly, withGoogle]) {
    const html = render(env)
    assert.doesNotMatch(html, /<form/)
    assert.doesNotMatch(html, /type="password"|type="email"|name="password"/)
    assert.doesNotMatch(html, /api\/staff\/auth\/password/)
    assert.doesNotMatch(html, /Google/)
  }
})

test('PLAT-648: copy is first person singular and notices never mention Google', () => {
  const texts = [render(warpOnly), ...['password', 'owner', 'setup', 'state', 'failed'].map((e) => signInNotice(e) || '')]
  for (const t of texts) {
    assert.ok(t)
    assert.doesNotMatch(t, /\b(we|our|us|ours)\b/i, t)
    assert.doesNotMatch(t, /Google/, t)
  }
  assert.match(render(warpOnly, 'password'), /My Staff has no password/)
  assert.equal(signInNotice(undefined), undefined)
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

test('PLAT-648: holdco-accept lands on the returnTo path; a bad returnTo lands on /staff', () => {
  const now = Date.now()
  const t = tokenFor(warpOnly.STAFF_WARP_SECRET, now)
  const go = (rt: string) => {
    const r = holdcoAccept(
      new NextRequest(new URL(`/api/staff/platform/holdco-accept?t=${t}&returnTo=${encodeURIComponent(rt)}`, 'https://robertcgregory.com'), {
        headers: { host: 'robertcgregory.com' },
      }),
      warpOnly,
      now,
    )
    return new URL(r.headers.get('location')!)
  }
  const blog = go('/staff/blog')
  assert.equal(blog.origin + blog.pathname, 'https://robertcgregory.com/staff/blog')
  for (const bad of ['https://evil.com', '//evil.com', '/\\evil']) {
    const u = go(bad)
    assert.equal(u.origin, 'https://robertcgregory.com', bad)
    assert.equal(u.pathname + u.search, '/staff?holdco=1', bad)
  }
  // A non-owner still gets no session, and is sent back with the returnTo kept.
  const other = holdcoAccept(
    new NextRequest(new URL(`/api/staff/platform/holdco-accept?t=${tokenFor(warpOnly.STAFF_WARP_SECRET, now, 'ops@hskrg.com')}&returnTo=%2Fstaff%2Fblog`, 'https://robertcgregory.com'), {
      headers: { host: 'robertcgregory.com' },
    }),
    warpOnly,
    now,
  )
  assert.match(other.headers.get('location') || '', /error=owner&returnTo=%2Fstaff%2Fblog/)
  assert.doesNotMatch(other.headers.get('set-cookie') || '', /rcg_staff_session=[^;]/)
})
