import type { NextRequest } from "next/server";
import { rcgQuery } from "@/lib/staff/data/db";
import { resendWebhook } from "@/lib/staff/newsletter/public-api";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Resend bounce / complaint webhook (Svix signature required). */
export function POST(req: NextRequest) {
  return resendWebhook(req, process.env, rcgQuery());
}
