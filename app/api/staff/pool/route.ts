import type { NextRequest } from "next/server";
import { mxChecker } from "@hskrg/rcg/server";
import { poolAdd, poolGet } from "@/lib/staff/pool-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function GET(req: NextRequest) {
  return poolGet(req, process.env, rcgQuery());
}

export function POST(req: NextRequest) {
  return poolAdd(req, process.env, rcgQuery(), mxChecker());
}
