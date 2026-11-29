/**
 * Enterprise Superadmin emails — server-only consumers.
 *
 * Do not import this module from client login/sign-in bundles.
 * Use `@hskrg/contracts/staff-roles-emails` (or server auth helpers) instead.
 */
declare const ENTERPRISE_SUPERADMIN_EMAILS: readonly ["robert@onpavilion.com", "robert@businessrocket.ai", "robert@auraflux.co", "robert@hskrg.com"];
type EnterpriseSuperadminEmail = (typeof ENTERPRISE_SUPERADMIN_EMAILS)[number];
declare function normalizeEmail(email: string | null | undefined): string;
declare function isEnterpriseSuperadminEmail(email: string | null | undefined): boolean;
/** Parse a comma list of emails (env overrides). */
declare function parseEmailList(raw: string | null | undefined): string[];
/**
 * Superadmin allowlist: env may ADD emails, never remove Robert's enterprise set.
 * Empty/unset keeps ENTERPRISE_SUPERADMIN_EMAILS only.
 */
declare function parseSuperadminEmails(raw?: string | null): string[];
declare function isSuperadminEmail(email: string | null | undefined, envRaw?: string | null): boolean;

export { ENTERPRISE_SUPERADMIN_EMAILS, type EnterpriseSuperadminEmail, isEnterpriseSuperadminEmail, isSuperadminEmail, normalizeEmail, parseEmailList, parseSuperadminEmails };
