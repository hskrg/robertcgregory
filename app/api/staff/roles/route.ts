import type { NextRequest } from "next/server";
import { rolesAdd, rolesGet, rolesSave } from "@/lib/staff/roles-api";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** PLAT-576: the Roles queue (all statuses), with each role's saved link options and Approve blockers. */
export function GET(req: NextRequest) {
  return rolesGet(req, process.env, rcgQuery());
}

/** PLAT-576: quick add for the manual platforms (Alignerr, Turing, Outlier, UGC). */
export function POST(req: NextRequest) {
  return rolesAdd(req, process.env, rcgQuery());
}

/** PLAT-576: save, approve, archive or restore one role. Approve is the only way a role goes live. */
export function PATCH(req: NextRequest) {
  return rolesSave(req, process.env, rcgQuery());
}
