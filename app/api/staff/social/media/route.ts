import type { NextRequest } from "next/server";
import { socialMedia } from "@/lib/staff/social-api";
import { rcgQuery } from "@/lib/staff/data/db";
import { robMediaR2Config } from "@/lib/staff/data/media-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

/** Upload parts, then check, conform (strict 1:1) and store the file. */
export function POST(req: NextRequest) {
  return socialMedia(req, process.env, rcgQuery(), robMediaR2Config());
}
