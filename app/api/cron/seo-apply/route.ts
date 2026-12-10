import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { seoApplyCron } from "@/lib/staff/seo/apply-cron";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

/** PLAT-1097: the RCG SEO change loop (seo-apply). Bearer $CRON_SECRET. */
export function GET(req: NextRequest) {
  return seoApplyCron(req, process.env, rcgQuery());
}
