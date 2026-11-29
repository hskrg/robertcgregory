/**
 * RCG Staff session (PLAT-577 P2). Same pattern as Business Rocket's portal session: an
 * HMAC-signed cookie with the email and expiry, 14 days (sign-in.v1). No database.
 * Secret: ACCOUNT_SESSION_SECRET (this project's own value). Without it, nobody can sign in.
 */
import { createHmac, timingSafeEqual } from 'node:crypto'
import { SIGN_IN_SESSION_SECONDS } from '@hskrg/contracts'
import { SESSION_COOKIE } from './session-name'

export { SESSION_COOKIE }

export type StaffSession = { email: string; exp: number }

type Env = Record<string, string | undefined>

export function sessionSecret(env: Env = process.env): string | null {
  const s = env.ACCOUNT_SESSION_SECRET?.trim()
  return s && s.length >= 16 ? s : null
}

function hmac(body: string, secret: string): string {
  return createHmac('sha256', secret).update(body).digest('base64url')
}

export function signSession(email: string, now = Date.now(), env: Env = process.env): string {
  const secret = sessionSecret(env)
  if (!secret) throw new Error('ACCOUNT_SESSION_SECRET is not set')
  const payload: StaffSession = { email: email.trim().toLowerCase(), exp: now + SIGN_IN_SESSION_SECONDS * 1000 }
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  return `${body}.${hmac(body, secret)}`
}

export function verifySession(raw: string | null | undefined, now = Date.now(), env: Env = process.env): StaffSession | null {
  const secret = sessionSecret(env)
  if (!secret || !raw) return null
  const [body, sig] = raw.split('.')
  if (!body || !sig) return null
  const a = Buffer.from(sig)
  const b = Buffer.from(hmac(body, secret))
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as StaffSession
    if (typeof p.email !== 'string' || !p.email || typeof p.exp !== 'number' || p.exp < now) return null
    return { email: p.email, exp: p.exp }
  } catch {
    return null
  }
}

export function sessionCookieOptions(env: Env = process.env) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: env.NODE_ENV === 'production',
    path: '/',
    maxAge: SIGN_IN_SESSION_SECONDS,
  }
}
