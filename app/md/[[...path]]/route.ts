import type { NextRequest } from "next/server";
import { pagePathFromRewrite, serveMarkdownForPage } from "@hskrg/seo";
import { markdownOrigin, markdownPageAllowed } from "@/lib/site/markdown";

export const dynamic = "force-dynamic";

const notFound = () => new Response("Not found.\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });

/** PLAT-871: the Markdown version of a public page. next.config rewrites /index.md and /<path>.md here. */
export async function GET(req: NextRequest, ctx: { params: Promise<{ path?: string[] }> }) {
  const page = pagePathFromRewrite((await ctx.params).path);
  if (!markdownPageAllowed(page)) return notFound();
  return serveMarkdownForPage({ origin: markdownOrigin(req.nextUrl.hostname, req.nextUrl.origin), path: page });
}
