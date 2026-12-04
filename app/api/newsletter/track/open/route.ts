import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { trackOpen } from "@/lib/staff/newsletter/public-api";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Open pixel for my nurture emails (signed token; always answers the pixel). */
export function GET(req: NextRequest) {
  return trackOpen(req, process.env, rcgQuery());
}
