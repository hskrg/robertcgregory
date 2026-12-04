import type { NextRequest } from "next/server";
import { mutesDelete, mutesGet, mutesPost } from "@/lib/staff/notifications-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Muted RCG Staff alerts (PLAT-871 line 6). */
export function GET(req: NextRequest) {
  return mutesGet(req, process.env, rcgQuery());
}

/** Mute an open alert: { id, note, until? }. */
export function POST(req: NextRequest) {
  return mutesPost(req, process.env, rcgQuery());
}

/** Unmute: ?id=<alert id>. Stored as an UPDATE; rcg_staff has no DELETE. */
export function DELETE(req: NextRequest) {
  return mutesDelete(req, process.env, rcgQuery());
}
