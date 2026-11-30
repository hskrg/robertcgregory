import type { NextRequest } from "next/server";
import { brandAsset } from "@/lib/staff/brand-api";
import { rcgQuery } from "@/lib/staff/data/db";
import { robMediaR2Config } from "@/lib/staff/data/media-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

/** Logo and brand asset upload: parts, then store in R2 (rob-referrals-media/) and add to the kit. */
export function POST(req: NextRequest) {
  return brandAsset(req, process.env, rcgQuery(), robMediaR2Config());
}
