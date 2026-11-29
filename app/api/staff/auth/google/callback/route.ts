import type { NextRequest } from "next/server";
import { googleCallback } from "@/lib/staff/auth-routes";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  return googleCallback(req);
}
