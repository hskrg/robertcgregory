/**
 * sign-in.v1
 * One sign-in contract for Pavilion, Business Rocket, AuraFlux, and hskrg.com.
 * Brands own the auth adapter. This file owns the shared rules and the copy.
 *
 * Keep this module free of Superadmin email lists so login client chunks stay clean.
 */
declare const SIGN_IN_CONTRACT: "sign-in.v1";
/** Same session length on every brand. 14 days. Refresh does not rotate sooner. */
declare const SIGN_IN_SESSION_SECONDS: number;
declare const FORGOT_PASSWORD_CONFIRMATION = "If that email has an account, we sent a link to set a new password.";
declare const SESSION_EXPIRED_MESSAGE = "Your session expired. Sign in again to continue.";
declare const SIGN_IN_FAILED_MESSAGE = "Could not sign in. Check the email and password.";
type SignInBrandId = 'pavilion' | 'businessrocket' | 'auraflux' | 'hskrg';
/** Mirrors EnterpriseStaffRole without importing staff-roles (keeps login chunks lean). */
type SignInRole = 'customer' | 'staff' | 'superadmin';
/**
 * Customer sign-in uses the school heading. Staff uses the plain heading.
 * Brand names stay in the server page that picks the face, not in this module.
 */
declare function signInHeading(_brand: SignInBrandId, audience: 'customer' | 'staff'): string;
/** Same-origin path only. Rejects protocol-relative and backslash tricks. */
declare function safeReturnTo(raw: string | null | undefined, fallback?: string): string;
declare function loginPath(returnTo?: string | null, expired?: boolean): string;
/**
 * Customers (level 1) never land on /staff.
 * Staff and superadmin keep a safe returnTo, or /staff when the return is empty.
 */
declare function landingAfterSignIn(role: SignInRole, returnTo?: string | null): string;

export { FORGOT_PASSWORD_CONFIRMATION, SESSION_EXPIRED_MESSAGE, SIGN_IN_CONTRACT, SIGN_IN_FAILED_MESSAGE, SIGN_IN_SESSION_SECONDS, type SignInBrandId, type SignInRole, landingAfterSignIn, loginPath, safeReturnTo, signInHeading };
