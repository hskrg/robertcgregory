import path from "node:path";
import type { NextConfig } from "next";
import { rcgHeaderRules } from "./lib/site/security-headers";

/**
 * PLAT-577 P2: server output so /staff (RCG Staff) can run. The public pages (/, /sitemap.xml)
 * have no dynamic data, so Next still prerenders them as static content at build time.
 * PLAT-649: every response sends the fleet security headers (lib/site/security-headers.ts);
 * /staff and /api/staff also send noindex.
 */
const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
  outputFileTracingRoot: path.join(__dirname),
  serverExternalPackages: ["@resvg/resvg-js", "pg"],
  /** Rob 12/1: the platforms page lives at /platforms. Old /stack links (and ?category=) 308 there. */
  async redirects() {
    return [{ source: "/stack", destination: "/platforms", permanent: true }];
  },
  async headers() {
    return rcgHeaderRules(process.env.NODE_ENV === "development");
  },
};

export default nextConfig;
