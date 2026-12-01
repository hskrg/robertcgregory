import type { NextRequest } from "next/server";
import { communityAdd, communityGet, communitySave } from "@/lib/staff/community-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** PLAT-539: the By hand queue (communities, drafts with their preflight, today's tasks). */
export function GET(req: NextRequest) {
  return communityGet(req, process.env, rcgQuery());
}

/** PLAT-539: add a community or a draft. */
export function POST(req: NextRequest) {
  return communityAdd(req, process.env, rcgQuery());
}

/** PLAT-539: save, fix in code, approve, mark posted, skip or restore. Nothing posts. */
export function PATCH(req: NextRequest) {
  return communitySave(req, process.env, rcgQuery());
}
