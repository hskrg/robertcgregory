import type { NextRequest } from "next/server";
import { referralEmailGet, referralEmailPost } from "@/lib/staff/referral-email-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function GET(req: NextRequest) {
  return referralEmailGet(req, process.env, rcgQuery());
}

/** Draft, check, approve and cancel referral emails. The hskrg.com email tick sends; this never does. */
export function POST(req: NextRequest) {
  return referralEmailPost(req, process.env, rcgQuery());
}
