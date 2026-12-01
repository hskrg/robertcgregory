import type { NextRequest } from "next/server";
import { rolesCron } from "@/lib/staff/roles-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

/** PLAT-576: daily roles sync. Needs `Authorization: Bearer $CRON_SECRET`; no secret set, no run. */
export function GET(req: NextRequest) {
  return rolesCron(req, process.env, rcgQuery());
}
