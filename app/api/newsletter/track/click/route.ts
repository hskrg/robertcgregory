import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { trackClick } from "@/lib/staff/newsletter/public-api";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Click redirect for my nurture emails. Follows only a link the signed token binds. */
export function GET(req: NextRequest) {
  return trackClick(req, process.env, rcgQuery());
}
