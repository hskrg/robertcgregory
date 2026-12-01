import { llmsResponse } from "@/lib/site/llms-route";

export const dynamic = "force-dynamic";

/** PLAT-649: llms.txt for AI search (the @hskrg/seo builder every brand uses). */
export function GET() {
  return llmsResponse(false);
}
