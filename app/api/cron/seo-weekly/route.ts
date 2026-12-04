import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { seoWeeklyCron } from "@/lib/staff/seo/weekly";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

/** PLAT-871 line 9: the Monday SEO run (Search Console pull, health, crawl, tickets). Bearer $CRON_SECRET. */
export function GET(req: NextRequest) {
  return seoWeeklyCron(req, process.env, rcgQuery());
}
