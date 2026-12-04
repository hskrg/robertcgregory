import type { NextRequest } from "next/server";
import { scorecardGet, scorecardPatch } from "@/lib/staff/marketing-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Marketing scorecard (PLAT-871 line 9): goals against what happened, read from RCG's own data. */
export function GET(req: NextRequest) {
  return scorecardGet(req, process.env, rcgQuery());
}

/** Save the goal targets I changed: { orgId: "rcg", goals }. */
export function PATCH(req: NextRequest) {
  return scorecardPatch(req, process.env, rcgQuery());
}
