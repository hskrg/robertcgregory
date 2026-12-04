import type { NextRequest } from "next/server";
import { brandGet, brandPost } from "@/lib/staff/brand-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
/** PLAT-871 line 10b: the writer reads my site, then makes up to two model calls. */
export const maxDuration = 300;

/** RCG kits (workspace rob-referrals only). */
export function GET(req: NextRequest) {
  return brandGet(req, process.env, rcgQuery());
}

/** The writer (step), Save draft (no AI), Fields, presets, approve, remove an upload. Always rob-referrals. */
export function POST(req: NextRequest) {
  return brandPost(req, process.env, rcgQuery());
}
