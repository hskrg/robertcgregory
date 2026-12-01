import { indexNowKeyFileBody } from "@hskrg/seo";
import { indexNowKeyFromEnv } from "@/lib/site/indexnow";

export const dynamic = "force-dynamic";

/** PLAT-649: the IndexNow key file, served only when INDEXNOW_KEY is a 32-hex value. */
export function GET() {
  const key = indexNowKeyFromEnv();
  if (!key) return new Response("IndexNow key not configured.\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(indexNowKeyFileBody(key), {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
