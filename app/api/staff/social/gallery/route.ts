import type { NextRequest } from "next/server";
import { socialGallery } from "@/lib/staff/social-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** My gallery (PLAT-871 line 7): ?network=&format=&date=&post=. Read only. */
export function GET(req: NextRequest) {
  return socialGallery(req, process.env, rcgQuery());
}
