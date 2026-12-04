import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { nurtureHealthCron } from "@/lib/staff/newsletter/public-api";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

/** PLAT-871 line 8: the daily nurture health check. Reads only; never sends mail. Bearer $CRON_SECRET. */
export function GET(req: NextRequest) {
  return nurtureHealthCron(req, process.env, rcgQuery());
}
