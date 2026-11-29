/**
 * Page gate for RCG Staff server components (second check after middleware.ts). Signed out: redirect to sign-in with returnTo.
 * Not an owner: the caller renders the 403 view.
 */
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { signInHref, staffAccess, type StaffAccess } from './access'
import { SESSION_COOKIE } from './session'

export async function requireStaffPage(): Promise<Exclude<StaffAccess, { kind: 'signed-out' }>> {
  const jar = await cookies()
  const a = staffAccess(jar.get(SESSION_COOKIE)?.value)
  if (a.kind === 'signed-out') {
    // Middleware already redirects with the exact path; this is the fallback.
    redirect(signInHref('/staff'))
  }
  return a
}
