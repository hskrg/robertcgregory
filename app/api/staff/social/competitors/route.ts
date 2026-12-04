import type { NextRequest } from "next/server";
import { competitorsDelete, competitorsGet, competitorsPost } from "@/lib/staff/social-extras/api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** My competitors watchlist (PLAT-871 line 10). Notes only. */
export function GET(req: NextRequest) {
  return competitorsGet(req, process.env, rcgQuery());
}

/** Add or update one: { platform, handle, notes }. */
export function POST(req: NextRequest) {
  return competitorsPost(req, process.env, rcgQuery());
}

/** Take one off the list: ?id=<id>. Stored as an UPDATE; rcg_staff has no DELETE. */
export function DELETE(req: NextRequest) {
  return competitorsDelete(req, process.env, rcgQuery());
}
