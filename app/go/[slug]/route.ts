import { goResponse } from "@/lib/site/go-route";

/**
 * robertcgregory.com/go/<slug> (PLAT-553). Only slugs in GO_LINKS redirect; anything else is a 404,
 * so this can never be used as an open redirect.
 */
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  return goResponse((await params).slug);
}

export async function HEAD(_req: Request, { params }: Ctx) {
  const res = goResponse((await params).slug);
  return new Response(null, { status: res.status, headers: res.headers });
}
