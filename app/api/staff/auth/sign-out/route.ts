import type { NextRequest } from "next/server";
import { signOut } from "@/lib/staff/auth-routes";

export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  return signOut(req);
}

export function POST(req: NextRequest) {
  return signOut(req);
}
