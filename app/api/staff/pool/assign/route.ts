import type { NextRequest } from "next/server";
import { poolAssign } from "@/lib/staff/pool-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** PLAT-538: move selected pool rows to another program of the same pool type. Never sends mail. */
export function POST(req: NextRequest) {
  return poolAssign(req, process.env, rcgQuery());
}
