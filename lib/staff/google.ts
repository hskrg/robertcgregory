/**
 * Google sign-in for RCG Staff (PLAT-577 P2): OAuth 2.0 authorization code flow, scopes openid
 * and email only. The state value is random, kept in a short-lived httpOnly cookie and compared on
 * the callback. Only a verified Google email is accepted. Env: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET.
 */
import { randomBytes, timingSafeEqual } from 'node:crypto'
import { safeReturnTo } from '@hskrg/contracts'

export const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth'
export const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token'
export const GOOGLE_USERINFO_URL = 'https://openidconnect.googleapis.com/v1/userinfo'
export const STATE_COOKIE = 'rcg_staff_oauth'
export const STATE_SECONDS = 600
export const CALLBACK_PATH = '/api/staff/auth/google/callback'

type Env = Record<string, string | undefined>
export type FetchLike = (url: string, init?: { method?: string; headers?: Record<string, string>; body?: string }) => Promise<{
  ok: boolean
  status: number
  json: () => Promise<unknown>
}>

export function googleApp(env: Env = process.env): { clientId: string; clientSecret: string } | null {
  const clientId = env.GOOGLE_CLIENT_ID?.trim() || ''
  const clientSecret = env.GOOGLE_CLIENT_SECRET?.trim() || ''
  return clientId && clientSecret ? { clientId, clientSecret } : null
}

/** Cookie value: state and the page to return to, joined. returnTo is same-origin only. */
export function newOAuthState(returnTo: string | null | undefined): { state: string; cookie: string } {
  const state = randomBytes(24).toString('base64url')
  return { state, cookie: `${state}|${safeReturnTo(returnTo, '/staff')}` }
}

export function readOAuthState(cookie: string | null | undefined, state: string | null | undefined): { returnTo: string } | null {
  const [want, returnTo] = String(cookie || '').split('|')
  const got = String(state || '')
  if (!want || !got || want.length !== got.length) return null
  if (!timingSafeEqual(Buffer.from(want), Buffer.from(got))) return null
  return { returnTo: safeReturnTo(returnTo, '/staff') }
}

export function googleAuthUrl(app: { clientId: string }, redirectUri: string, state: string): string {
  const u = new URL(GOOGLE_AUTH_URL)
  u.searchParams.set('client_id', app.clientId)
  u.searchParams.set('redirect_uri', redirectUri)
  u.searchParams.set('response_type', 'code')
  u.searchParams.set('scope', 'openid email')
  u.searchParams.set('state', state)
  u.searchParams.set('prompt', 'select_account')
  return u.toString()
}

/** Code -> verified email, or null on any failure. */
export async function googleEmailFromCode(args: {
  code: string
  redirectUri: string
  app: { clientId: string; clientSecret: string }
  fetchImpl: FetchLike
}): Promise<string | null> {
  try {
    const tok = await args.fetchImpl(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: args.code,
        client_id: args.app.clientId,
        client_secret: args.app.clientSecret,
        redirect_uri: args.redirectUri,
        grant_type: 'authorization_code',
      }).toString(),
    })
    if (!tok.ok) return null
    const access = String(((await tok.json()) as { access_token?: unknown }).access_token || '')
    if (!access) return null
    const me = await args.fetchImpl(GOOGLE_USERINFO_URL, { headers: { authorization: `Bearer ${access}` } })
    if (!me.ok) return null
    const info = (await me.json()) as { email?: unknown; email_verified?: unknown }
    if (info.email_verified !== true || typeof info.email !== 'string') return null
    return info.email.trim().toLowerCase()
  } catch {
    return null
  }
}
