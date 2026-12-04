import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { optInPost } from "@/lib/staff/newsletter/optin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** The public "Get my updates" sign-up (PLAT-871). No session; see lib/staff/newsletter/optin.ts. */
export function POST(req: NextRequest) {
  return optInPost(req, process.env, rcgQuery());
}
