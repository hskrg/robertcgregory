import path from "node:path";
import type { NextConfig } from "next";
import { rcgMarkdownRewrites } from "./lib/site/markdown";
import { rcgRedirects } from "./lib/site/redirects";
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
  /**
   * PLAT-667: Next's built-in "strip the trailing slash" redirect runs before ours, so /roles/ would
   * go /roles/ -> /roles -> /find-projects (a chain). We skip it and do the same strip ourselves as
   * the last rule in lib/site/redirects.ts, after the old paths are sent straight to their new home.
   */
  skipTrailingSlashRedirect: true,
  /**
   * PLAT-871: always send <title>, description and canonical inside <head>. Next otherwise streams
   * them into the body for a page rendered on request, and the Markdown mirror (and any reader
   * that only parses <head>) then finds no title: /index.md and /about.md lost their header lines.
   */
  htmlLimitedBots: /.*/,
  outputFileTracingRoot: path.join(__dirname),
  serverExternalPackages: ["@resvg/resvg-js", "pg", "ffmpeg-static", "playwright-core", "@sparticuz/chromium"],
  /**
   * Rob 12/6: an uploaded video has no render stamp, so Run preflight / Approve measure the file with
   * ffmpeg (Vercel has no ffprobe). scripts/stage-ffmpeg-bin.mjs copies ffmpeg-static to bin/ffmpeg at build
   * and file tracing ships it with every /api/staff function (same as Pavilion's Generate video).
   */
  /** PLAT-871: the Social Spec page reads this file at request time. */
  outputFileTracingIncludes: {
    "/staff/social/spec": ["./content/creative-qa-spec.md"],
    "/api/staff/**": ["./bin/ffmpeg"],
    // PLAT-1097: the SEO QA screenshotter's packed browser (@sparticuz/chromium reads bin/*.br at run time).
    "/api/cron/seo-apply": ["./node_modules/@sparticuz/chromium/bin/**"],
    "/api/cron/seo-pr-lane": ["./node_modules/@sparticuz/chromium/bin/**"],
  },
  /** Old paths 308 in one hop (lib/site/redirects.ts). Next carries the query string. */
  async redirects() {
    return rcgRedirects();
  },
  /** PLAT-871: /index.md and /<page>.md serve the Markdown version of that page (app/md). */
  async rewrites() {
    return { beforeFiles: rcgMarkdownRewrites(), afterFiles: [], fallback: [] };
  },
  async headers() {
    return rcgHeaderRules(process.env.NODE_ENV === "development");
  },
};

export default nextConfig;
