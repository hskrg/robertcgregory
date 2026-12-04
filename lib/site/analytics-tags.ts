/**
 * PLAT-871: which Google tag the public site renders. Ids come only from env
 * (NEXT_PUBLIC_GTM_ID, NEXT_PUBLIC_GA_MEASUREMENT_ID); there is no default id in code.
 * Never on /staff or /staff/*.
 */
export const GTM_ID_RE = /^GTM-[A-Z0-9]+$/;
export const GA_ID_RE = /^G-[A-Z0-9]+$/;

export function validGtmId(raw: string | undefined | null): string {
  const id = (raw ?? "").trim();
  return GTM_ID_RE.test(id) ? id : "";
}

export function validGaId(raw: string | undefined | null): string {
  const id = (raw ?? "").trim();
  return GA_ID_RE.test(id) ? id : "";
}

export function isStaffPath(path: string): boolean {
  return path === "/staff" || path.startsWith("/staff/");
}

export type AnalyticsTags = { src: string; inline: string };

const BASE_INLINE = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`;

/**
 * GTM id set: the snippet Google gave me (gtm.js?id=GTM-… then dataLayer / gtag('js')),
 * plus gtag('config', G-…) when the GA4 id is also set.
 * Only the GA4 id set: gtag/js?id=G-… and gtag('config', G-…), as before.
 * Neither valid, or a staff path: null.
 */
export function analyticsTags(input: {
  gtmId?: string | null;
  gaId?: string | null;
  path: string;
}): AnalyticsTags | null {
  if (isStaffPath(input.path || "/")) return null;
  const gtm = validGtmId(input.gtmId);
  const ga = validGaId(input.gaId);
  if (!gtm && !ga) return null;
  const src = gtm
    ? `https://www.googletagmanager.com/gtm.js?id=${gtm}`
    : `https://www.googletagmanager.com/gtag/js?id=${ga}`;
  const inline = ga ? `${BASE_INLINE}  gtag('config', '${ga}');\n` : BASE_INLINE;
  return { src, inline };
}

/**
 * PLAT-871: optional Search Console fallback. NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION (letters, digits,
 * - and _ only) becomes <meta name="google-site-verification"> through the root metadata; unset or
 * invalid emits nothing.
 */
export const SITE_VERIFICATION_RE = /^[A-Za-z0-9_-]+$/;

export function googleSiteVerification(raw: string | undefined | null): { google: string } | undefined {
  const token = (raw ?? "").trim();
  return SITE_VERIFICATION_RE.test(token) ? { google: token } : undefined;
}
