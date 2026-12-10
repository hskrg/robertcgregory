import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { seoPrLaneCron } from "@/lib/staff/seo/apply-cron";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

/** PLAT-1097: the RCG SEO change loop (seo-pr-lane). Bearer $CRON_SECRET. */
export function GET(req: NextRequest) {
  return seoPrLaneCron(req, process.env, rcgQuery());
}
