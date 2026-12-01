/**
 * Route handlers for RCG Staff sign-in (PLAT-577 P2), kept here so tests can call them with an
 * injected env and fetch. app/api/staff/auth/* only wires them up.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { safeReturnTo } from '@hskrg/contracts'
import {
  CALLBACK_PATH,
  googleApp,
  googleAuthUrl,
  googleEmailFromCode,
  newOAuthState,
  readOAuthState,
  STATE_COOKIE,
  STATE_SECONDS,
  type FetchLike,
} from './google'
import { isStaffOwner } from './owners'
import { SESSION_COOKIE, sessionCookieOptions, sessionSecret, signSession } from './session'
import { SIGN_IN_PATH } from './access'
import { rcgWarpSecret, verifyStaffWarpToken, warpHostMatches } from './holdco'

type Env = Record<string, string | undefined>

const back = (req: NextRequest, error: string, returnTo = '/staff') =>
  NextResponse.redirect(new URL(`${SIGN_IN_PATH}?error=${error}&returnTo=${encodeURIComponent(returnTo)}`, req.nextUrl.origin), 303)

export function googleStart(req: NextRequest, env: Env = process.env): NextResponse {
  const returnTo = safeReturnTo(req.nextUrl.searchParams.get('returnTo'), '/staff')
  const app = googleApp(env)
  if (!app || !sessionSecret(env)) return back(req, 'setup', returnTo)
  const { state, cookie } = newOAuthState(returnTo)
  const res = NextResponse.redirect(googleAuthUrl(app, `${req.nextUrl.origin}${CALLBACK_PATH}`, state), 303)
  res.cookies.set(STATE_COOKIE, cookie, { ...sessionCookieOptions(env), maxAge: STATE_SECONDS, path: CALLBACK_PATH })
  return res
}

export async function googleCallback(req: NextRequest, env: Env = process.env, fetchImpl: FetchLike = fetch as unknown as FetchLike): Promise<NextResponse> {
  const app = googleApp(env)
  if (!app || !sessionSecret(env)) return back(req, 'setup')
  const st = readOAuthState(req.cookies.get(STATE_COOKIE)?.value, req.nextUrl.searchParams.get('state'))
  const code = req.nextUrl.searchParams.get('code') || ''
  if (!st || !code) return back(req, 'state')
  const email = await googleEmailFromCode({ code, redirectUri: `${req.nextUrl.origin}${CALLBACK_PATH}`, app, fetchImpl })
  if (!email) return back(req, 'failed', st.returnTo)
  if (!isStaffOwner(email, env)) {
    const res = back(req, 'owner', st.returnTo)
    res.cookies.delete({ name: STATE_COOKIE, path: CALLBACK_PATH })
    return res
  }
  const res = NextResponse.redirect(new URL(st.returnTo, req.nextUrl.origin), 303)
  res.cookies.set(SESSION_COOKIE, signSession(email, Date.now(), env), sessionCookieOptions(env))
  res.cookies.delete({ name: STATE_COOKIE, path: CALLBACK_PATH })
  return res
}

export function signOut(req: NextRequest): NextResponse {
  const res = NextResponse.redirect(new URL(SIGN_IN_PATH, req.nextUrl.origin), 303)
  res.cookies.delete({ name: SESSION_COOKIE, path: '/' })
  return res
}

/** RCG Staff has no password (PLAT-648): a stray POST goes back to sign-in with a note. */
export function passwordSignIn(req: NextRequest): NextResponse {
  return back(req, 'password')
}

/**
 * Holdco switch into RCG Staff: HSKRG's brand-handoff mints a short-lived warp token; this redeems
 * it into an RCG Staff session. Owners only: a holdco operator not on RCG_STAFF_OWNERS gets no session.
 */
export function holdcoAccept(req: NextRequest, env: Env = process.env, now = Date.now()): NextResponse {
  // PLAT-648: HSKRG passes back the page I asked for. Same-site path only, else /staff.
  const returnTo = safeReturnTo(req.nextUrl.searchParams.get('returnTo'), '/staff')
  if (!rcgWarpSecret(env) || !sessionSecret(env)) return back(req, 'setup', returnTo)
  const payload = verifyStaffWarpToken(req.nextUrl.searchParams.get('t')?.trim() || '', env, now)
  if (!payload) return back(req, 'state', returnTo)
  const host = (req.headers.get('x-forwarded-host') || req.headers.get('host') || req.nextUrl.host).split(',')[0].trim().split(':')[0]
  if (!warpHostMatches(payload.host, host)) return back(req, 'state', returnTo)
  if (!isStaffOwner(payload.email, env)) return back(req, 'owner', returnTo)
  const res = NextResponse.redirect(new URL(returnTo === '/staff' ? '/staff?holdco=1' : returnTo, req.nextUrl.origin), 303)
  res.cookies.set(SESSION_COOKIE, signSession(payload.email, now, env), sessionCookieOptions(env))
  return res
}
