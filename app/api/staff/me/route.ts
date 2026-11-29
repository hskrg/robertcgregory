import { NextResponse, type NextRequest } from "next/server";
import { staffApiGate } from "@/lib/staff/access";

export const dynamic = "force-dynamic";

/** Who is signed in to RCG Staff. 401 signed out, 403 not an owner. */
export function GET(req: NextRequest) {
  const g = staffApiGate(req);
  if ("response" in g) return g.response;
  return NextResponse.json({ email: g.email });
}
