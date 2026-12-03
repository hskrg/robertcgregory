import type { NextRequest } from "next/server";
import { seoGoogleCallback } from "@/lib/staff/seo-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 120;

/** Search Console consent return for the RCG SEO desk (PLAT-862). */
export function GET(req: NextRequest) {
  return seoGoogleCallback(req, process.env, rcgQuery());
}
