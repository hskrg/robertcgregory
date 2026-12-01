/**
 * Sign-in page for RCG Staff (PLAT-648). RCG Staff is mine alone, so there is no RCG password and
 * no Google sign-in: the only way in is "Continue with HSKRG Staff", which starts HSKRG's existing
 * brand handoff (PLAT-577 H2). HSKRG checks its own session (or sends me to HSKRG sign-in first),
 * mints the short-lived signed warp token, and holdco-accept here checks it against RCG_STAFF_OWNERS.
 * Copy is first person singular (RCG voice rule). Supersedes PLAT-595 (Google sign-in).
 */
import { safeReturnTo } from '@hskrg/contracts'

type Env = Record<string, string | undefined>

export const STAFF_HOME = '/staff'

/**
 * Where to land after sign-in: a same-site path only (starts with "/", not "//", no scheme, host or
 * backslash). Anything else falls back to /staff.
 */
export function rcgReturnTo(raw: string | null | undefined): string {
  return safeReturnTo(raw, STAFF_HOME)
}

export function hskrgOrigin(env: Env = process.env): string {
  return (env.NEXT_PUBLIC_HSKRG_ORIGIN || env.HSKRG_ORIGIN || 'https://hskrg.com').trim().replace(/\/$/, '')
}

/** The "Continue with HSKRG Staff" link: HSKRG's RCG brand handoff, carrying returnTo. */
export function hskrgHandoffHref(returnTo: string, env: Env = process.env): string {
  const u = new URL('/api/staff/platform/brand-handoff', `${hskrgOrigin(env)}/`)
  u.searchParams.set('product', 'rcg')
  u.searchParams.set('view', 'home')
  u.searchParams.set('returnTo', rcgReturnTo(returnTo))
  return u.toString()
}

export const SIGN_IN_TITLE = 'Sign in to my Staff'
export const CONTINUE_LABEL = 'Continue with HSKRG Staff'
const LEDE = 'Only I can open my Staff. I sign in through HSKRG Staff, so there is no separate password here.'

export function signInNotice(error: string | undefined): string | undefined {
  if (error === 'password') return 'My Staff has no password. I use Continue with HSKRG Staff.'
  if (error === 'owner') return 'That account is not on my Staff owner list.'
  if (error === 'setup') return 'My Staff sign-in is not set up yet.'
  if (error === 'state' || error === 'failed') return 'That sign-in link expired. I can try again.'
  return undefined
}

export type RcgSignInView = {
  title: string
  lede: string
  continueLabel: string
  /** HSKRG brand handoff URL, with returnTo. */
  continueHref: string
  notice?: string
}

export function rcgSignInView(returnTo: string, error: string | undefined, env: Env = process.env): RcgSignInView {
  return {
    title: SIGN_IN_TITLE,
    lede: LEDE,
    continueLabel: CONTINUE_LABEL,
    continueHref: hskrgHandoffHref(returnTo, env),
    notice: signInNotice(error),
  }
}
