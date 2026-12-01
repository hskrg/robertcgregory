import { NextResponse } from "next/server";
import { rcgHealth } from "@/lib/site/health";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** PLAT-649: GET /api/health for UptimeRobot and the fleet (Pavilion and Business Rocket shape). */
export async function GET() {
  const h = await rcgHealth(rcgQuery());
  return NextResponse.json(h, { status: h.ok ? 200 : 503, headers: { "Cache-Control": "public, max-age=15" } });
}
