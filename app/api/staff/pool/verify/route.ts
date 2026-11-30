import type { NextRequest } from "next/server";
import { mxChecker } from "@hskrg/rcg/server";
import { poolVerify } from "@/lib/staff/pool-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Verify (dry run) or Verify and save for selected pool rows. Free MX check only; never sends mail. */
export function POST(req: NextRequest) {
  return poolVerify(req, process.env, rcgQuery(), mxChecker());
}
