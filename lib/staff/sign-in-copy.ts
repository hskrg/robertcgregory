/** Sign-in page notices for RCG Staff. Plain sentences, no internal detail. */
export function signInNotice(error: string | undefined): string | undefined {
  if (error === 'password') return 'RCG Staff signs in with Google only. There is no password to set or reset.'
  if (error === 'owner') return 'That Google account is not an RCG Staff owner.'
  if (error === 'setup') return 'Google sign-in is not set up for RCG Staff yet.'
  if (error === 'state') return 'That sign-in link expired. Try again.'
  return undefined
}
