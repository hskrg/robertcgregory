import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { nurtureDripCron } from "@/lib/staff/newsletter/public-api";
import { initBoardNotifySink } from "@/lib/ops/board-notify-init";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 60;

/** PLAT-871 line 8: the daily drip run. Needs Authorization: Bearer $CRON_SECRET. Sends only sequences I started. */
export function GET(req: NextRequest) {
  initBoardNotifySink();
  return nurtureDripCron(req, process.env, rcgQuery());
}
