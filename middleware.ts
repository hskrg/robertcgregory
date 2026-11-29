import { NextResponse, type NextRequest } from "next/server";
import { staffEdgeDecision } from "@/lib/staff/edge-gate";
import { SESSION_COOKIE } from "@/lib/staff/session-name";

/** RCG Staff pages: owners only (PLAT-577 P2). Public pages never run this. */
export async function middleware(req: NextRequest) {
  const path = `${req.nextUrl.pathname}${req.nextUrl.search}`;
  const d = await staffEdgeDecision(path, req.cookies.get(SESSION_COOKIE)?.value, process.env);
  if (d.kind === "redirect") return NextResponse.redirect(new URL(d.to, req.nextUrl.origin), 307);
  if (d.kind === "forbidden") {
    return new NextResponse(
      '<!doctype html><meta charset="utf-8"><title>RCG Staff</title><main style="font-family:system-ui;max-width:560px;margin:15vh auto;padding:0 16px"><h1>RCG Staff is owners only</h1><p>This account is not an RCG Staff owner. <a href="/api/staff/auth/sign-out">Sign out</a></p></main>',
      { status: 403, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex, nofollow" } },
    );
  }
  return NextResponse.next();
}

export const config = { matcher: ["/staff", "/staff/:path*"] };
