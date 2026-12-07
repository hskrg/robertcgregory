import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { nurtureHealthCron } from "@/lib/staff/newsletter/public-api";
import { initBoardNotifySink } from "@/lib/ops/board-notify-init";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

/** PLAT-871 line 8: the daily nurture health check. Reads only; never sends mail. Bearer $CRON_SECRET. */
export async function GET(req: NextRequest) {
  initBoardNotifySink();
  const res = await nurtureHealthCron(req, process.env, rcgQuery());
  return res;
}
