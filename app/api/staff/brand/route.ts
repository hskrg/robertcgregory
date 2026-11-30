import type { NextRequest } from "next/server";
import { brandGet, brandPost } from "@/lib/staff/brand-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** RCG kits (workspace rob-referrals only). */
export function GET(req: NextRequest) {
  return brandGet(req, process.env, rcgQuery());
}

/** Save draft (no AI), Fields, presets, approve, remove an upload. Always rob-referrals. */
export function POST(req: NextRequest) {
  return brandPost(req, process.env, rcgQuery());
}
