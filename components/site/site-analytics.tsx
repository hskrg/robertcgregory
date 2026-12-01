"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * PLAT-649: GA4 page analytics, the Business Rocket SiteAnalytics pattern, but off until
 * NEXT_PUBLIC_GA_MEASUREMENT_ID is set on the robertcgregory Vercel project (no default id).
 * Never on /staff.
 */
export function SiteAnalytics() {
  const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
  const path = usePathname() || "/";
  if (!/^G-[A-Z0-9]+$/.test(ga) || path === "/staff" || path.startsWith("/staff/")) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
      <Script id="rcg-ga4" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${ga}');
      `}</Script>
    </>
  );
}
