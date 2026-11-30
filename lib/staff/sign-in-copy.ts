/**
 * Sign-in page copy for RCG Staff. Plain sentences, no internal detail.
 *
 * PLAT-595: RCG Staff is entered from HSKRG Staff (brand switcher, "Enter Brand Staff", via the
 * holdco warp). A Google client is optional: without GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET the
 * Google button is hidden and the page points to HSKRG Staff instead of a sign-in that can't work.
 */
import { googleApp } from './google'

type Env = Record<string, string | undefined>

const ENTER_FROM_HSKRG = 'Enter from HSKRG Staff: open the brand switcher and choose RCG.'

export function signInNotice(error: string | undefined, google = true): string | undefined {
  if (error === 'password') {
    return google
      ? 'RCG Staff signs in with Google only. There is no password to set or reset.'
      : `RCG Staff has no password. ${ENTER_FROM_HSKRG}`
  }
  if (error === 'owner') return google ? 'That Google account is not an RCG Staff owner.' : 'That account is not an RCG Staff owner.'
  if (error === 'setup') return google ? 'Google sign-in is not set up for RCG Staff yet.' : 'RCG Staff sign-in is not set up yet.'
  if (error === 'state') return 'That sign-in link expired. Try again.'
  return undefined
}

export type RcgSignInView = {
  /** True when the Google client is set; otherwise the only way in is the HSKRG Staff warp. */
  google: boolean
  lede: string
  /** Undefined hides the "Continue with Google" button. */
  googleAction?: string
  notice?: string
}

export function rcgSignInView(returnTo: string, error: string | undefined, env: Env = process.env): RcgSignInView {
  const google = Boolean(googleApp(env))
  return {
    google,
    lede: google ? 'Owners only.\nSign in with your Google account.' : `Owners only.\n${ENTER_FROM_HSKRG}`,
    googleAction: google ? `/api/staff/auth/google/start?returnTo=${encodeURIComponent(returnTo)}` : undefined,
    notice: signInNotice(error, google),
  }
}
