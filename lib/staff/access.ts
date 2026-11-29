/**
 * Who may open RCG Staff (PLAT-577 P2). Signed out: pages redirect to sign-in, APIs answer 401.
 * Signed in but not an owner: 403. Owners (RCG_STAFF_OWNERS) only.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { isStaffOwner } from './owners'
import { SESSION_COOKIE, verifySession } from './session'

type Env = Record<string, string | undefined>

export type StaffAccess = { kind: 'signed-out' } | { kind: 'forbidden'; email: string } | { kind: 'ok'; email: string }

export function staffAccess(cookie: string | null | undefined, env: Env = process.env, now = Date.now()): StaffAccess {
  const session = verifySession(cookie, now, env)
  if (!session) return { kind: 'signed-out' }
  if (!isStaffOwner(session.email, env)) return { kind: 'forbidden', email: session.email }
  return { kind: 'ok', email: session.email }
}

export const SIGN_IN_PATH = '/staff/sign-in'

export function signInHref(returnTo: string): string {
  return `${SIGN_IN_PATH}?returnTo=${encodeURIComponent(returnTo)}`
}

/** API gate: a NextResponse to return, or the owner's email. */
export function staffApiGate(req: NextRequest, env: Env = process.env): { email: string } | { response: NextResponse } {
  const a = staffAccess(req.cookies.get(SESSION_COOKIE)?.value, env)
  if (a.kind === 'signed-out') return { response: NextResponse.json({ error: 'Sign in to RCG Staff.' }, { status: 401 }) }
  if (a.kind === 'forbidden') return { response: NextResponse.json({ error: 'RCG Staff is owners only.' }, { status: 403 }) }
  return { email: a.email }
}
