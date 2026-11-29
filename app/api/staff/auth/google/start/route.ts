import type { NextRequest } from "next/server";
import { googleStart } from "@/lib/staff/auth-routes";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  return googleStart(req);
}

export function POST(req: NextRequest) {
  return googleStart(req);
}
