import type { NextRequest } from "next/server";
import { rolesSyncNow } from "@/lib/staff/roles-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

/** PLAT-576: Run sync now (Mercor and micro1 public sitemaps only). Nothing goes live without Approve. */
export function POST(req: NextRequest) {
  return rolesSyncNow(req, process.env, rcgQuery());
}
