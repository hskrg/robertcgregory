/**
 * Names that must never appear in Pavilion marketing posts or footage.
 * Riverside / demo-tenant captures are allowed only on demo.onpavilion.com pages.
 * SHMS / Stone Hill (and the rest of this list) are never allowed in marketing.
 */
declare const PAVILION_MARKETING_BANNED_TERMS: readonly ["Stone Hill", "SHMS", "shmspto.org", "shmspto", "Spring Hill", "Panthers", "The Cove", "Bank of America", "Riverside", "The Perch", "Fairhaven", "Cove Digital Card"];
/** Case-insensitive matcher for any banned marketing name in a haystack. */
declare const PAVILION_MARKETING_BANNED_RE: RegExp;
type BannedTermHit = {
    term: string;
    excerpt: string;
};
/**
 * Scan filenames, URLs, alts, captions, overlay text, or OCR-able strings
 * for banned Pavilion marketing names.
 */
/**
 * Screenshots captured in the Riverside demo workspace. Every frame shows the
 * "Demo: Riverside Elementary PTO" banner, so the file path counts as a Riverside hit.
 */
declare const PAVILION_DEMO_CAPTURE_RE: RegExp;
/**
 * Pavilion Brand Staff screenshots that show internal data: Customers lists "VIP SHMS" and
 * prospect school names, Social says "by hand", SEO shows a personal inbox and analytics,
 * Home shows internal counts. Never used as marketing footage until they are recaptured.
 */
declare const PAVILION_INTERNAL_CAPTURE_RE: RegExp;
/**
 * SHMS PTO captures Rob approved as Pavilion footage (reviewed: no student names, no money, no
 * Cove or bank names on screen). Only these paths are exempt; "SHMS" anywhere else still fails.
 */
declare const PAVILION_APPROVED_SHMS_CAPTURE_RE: RegExp;
declare function findBannedPavilionMarketingTerms(text: string): BannedTermHit[];
declare function isBannedPavilionMarketingSource(text: string): boolean;
/**
 * True only for the demo tenant origin. Marketing hosts (www, staff, apex)
 * must never use Riverside / demo-tenant captures.
 */
declare function isPavilionDemoTenantHost(urlOrHost: string): boolean;

export { type BannedTermHit as B, PAVILION_APPROVED_SHMS_CAPTURE_RE as P, PAVILION_DEMO_CAPTURE_RE as a, PAVILION_INTERNAL_CAPTURE_RE as b, PAVILION_MARKETING_BANNED_RE as c, PAVILION_MARKETING_BANNED_TERMS as d, isPavilionDemoTenantHost as e, findBannedPavilionMarketingTerms as f, isBannedPavilionMarketingSource as i };
