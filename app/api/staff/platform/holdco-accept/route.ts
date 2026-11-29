import type { NextRequest } from "next/server";
import { holdcoAccept } from "@/lib/staff/auth-routes";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function GET(req: NextRequest) {
  return holdcoAccept(req);
}
