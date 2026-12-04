import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { unsubscribeGet, unsubscribePost } from "@/lib/staff/newsletter/public-api";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Public unsubscribe for my nurture emails (PLAT-871 line 8). GET confirms; POST unsubscribes. */
export function GET(req: NextRequest) {
  return unsubscribeGet(req, process.env);
}

export function POST(req: NextRequest) {
  return unsubscribePost(req, process.env, rcgQuery());
}
