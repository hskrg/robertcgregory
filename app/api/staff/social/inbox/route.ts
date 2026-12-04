import type { NextRequest } from "next/server";
import { inboxGet } from "@/lib/staff/social-extras/api";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Social inbox (PLAT-871 line 10): empty until comments are collected for RCG, and it says what that needs. */
export function GET(req: NextRequest) {
  return inboxGet(req, process.env);
}
