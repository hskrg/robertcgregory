import type { NextRequest } from "next/server";
import { seoGet, seoPost } from "@/lib/staff/seo-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 120;

/** RCG SEO desk views (PLAT-862): Overview state, workspace, rankings, ga4, audit, geo. */
export function GET(req: NextRequest) {
  return seoGet(req, process.env, rcgQuery());
}

/** RCG SEO desk actions: connect, pull, crawl (read-only), tickets, settings. */
export function POST(req: NextRequest) {
  return seoPost(req, process.env, rcgQuery());
}
