import type { NextRequest } from "next/server";
import { alertsCheck, alertsGet, alertsSave } from "@/lib/staff/community-alerts-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
// Check now waits a few seconds between feed requests (and longer on a 429).
export const maxDuration = 120;

/** PLAT-658: saved keywords and subreddits, and the Reddit suggestions. */
export function GET(req: NextRequest) {
  return alertsGet(req, process.env, rcgQuery());
}

/** PLAT-658: Check now (read-only Reddit search feeds). Nothing posts. */
export function POST(req: NextRequest) {
  return alertsCheck(req, process.env, rcgQuery());
}

/** PLAT-658: save keywords, make a draft from a suggestion, dismiss or restore. */
export function PATCH(req: NextRequest) {
  return alertsSave(req, process.env, rcgQuery());
}
