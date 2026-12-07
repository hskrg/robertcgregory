import type { NextRequest } from "next/server";
import { socialGet, socialPost } from "@/lib/staff/social-api";
import { rcgQuery } from "@/lib/staff/data/db";
import { robMediaR2Config } from "@/lib/staff/data/media-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
/** Run preflight and Approve measure an uploaded video with ffmpeg (45 s budget) on top of the media fetch. */
export const maxDuration = 300;

export function GET(req: NextRequest) {
  return socialGet(req, process.env, rcgQuery());
}

/** Write, edit, approve, cancel and Fill. Approve schedules; the hskrg.com cron publishes when due. */
export function POST(req: NextRequest) {
  return socialPost(req, process.env, rcgQuery(), robMediaR2Config());
}
