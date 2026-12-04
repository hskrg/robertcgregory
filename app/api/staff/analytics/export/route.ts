import type { NextRequest } from "next/server";
import { rcgAnalyticsProxy } from "@/lib/staff/analytics-api";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 30;

/** RCG analytics read (PLAT-871 line 5): owners only, forwarded to HSKRG as brand rcg. GET only. */
export function GET(req: NextRequest) {
  return rcgAnalyticsProxy(req, "export");
}
