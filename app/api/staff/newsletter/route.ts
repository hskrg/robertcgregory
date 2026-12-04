import type { NextRequest } from "next/server";
import { newsletterGet, newsletterPost } from "@/lib/staff/newsletter-api";
import { rcgQuery } from "@/lib/staff/data/db";
import { fillDripAction } from "@/lib/staff/newsletter/drip-fill";
import { sendTestAction } from "@/lib/staff/newsletter/public-api";

/** Write emails for me fills the form and never saves or sends. Send test is my press, to a subscriber of the sequence. */
const deps = { actions: { fillDrip: fillDripAction, sendTest: sendTestAction } };

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Nurture sequences (PLAT-871 line 8): sequences, overview and what is missing. */
export function GET(req: NextRequest) {
  return newsletterGet(req, process.env, rcgQuery());
}

/** The shared desk's actions: { action, ... }. Nothing here sends mail. */
export function POST(req: NextRequest) {
  return newsletterPost(req, process.env, rcgQuery(), deps);
}
