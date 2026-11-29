import type { NextRequest } from "next/server";
import { passwordSignIn } from "@/lib/staff/auth-routes";

export const dynamic = "force-dynamic";

export function POST(req: NextRequest) {
  return passwordSignIn(req);
}
