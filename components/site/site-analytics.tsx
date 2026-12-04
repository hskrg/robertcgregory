"use client";

import { usePathname } from "next/navigation";
import { analyticsTags } from "@/lib/site/analytics-tags";

/**
 * PLAT-871: the Google tag for robertcgregory.com, in the server-rendered HTML of every public
 * page (Google's tag and verification checks read the raw HTML, so no next/script afterInteractive).
 * - NEXT_PUBLIC_GTM_ID (GTM-…): the snippet Google gave me, gtm.js?id=<id> then dataLayer / gtag('js').
 * - NEXT_PUBLIC_GA_MEASUREMENT_ID (G-…, PLAT-649): adds gtag('config', <id>); on its own it loads gtag/js.
 * Off until one of them is set on the robertcgregory Vercel project (no default id in code).
 * Never on /staff or /staff/*.
 */
export function SiteAnalyticsTags({ gtmId, gaId, path }: { gtmId?: string; gaId?: string; path: string }) {
  const tags = analyticsTags({ gtmId, gaId, path });
  if (!tags) return null;
  return (
    <>
      <script async src={tags.src} />
      <script id="rcg-google-tag" dangerouslySetInnerHTML={{ __html: tags.inline }} />
    </>
  );
}

export function SiteAnalytics() {
  const path = usePathname() || "/";
  return (
    <SiteAnalyticsTags
      gtmId={process.env.NEXT_PUBLIC_GTM_ID}
      gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
      path={path}
    />
  );
}
