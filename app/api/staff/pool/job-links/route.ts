import type { NextRequest } from "next/server";
import { poolJobLinkActive, poolJobLinkSave } from "@/lib/staff/pool-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** PLAT-538: save a per-job referral link (Alignerr, Turing) exactly as Rob pasted it. */
export function POST(req: NextRequest) {
  return poolJobLinkSave(req, process.env, rcgQuery());
}

/** PLAT-538: retire or restore a per-job link. Links are never deleted. */
export function PATCH(req: NextRequest) {
  return poolJobLinkActive(req, process.env, rcgQuery());
}
