import { llmsResponse } from "@/lib/site/llms-route";

export const dynamic = "force-dynamic";

/** PLAT-649: llms-full.txt, llms.txt plus the referral disclosure and how I pick platforms. */
export function GET() {
  return llmsResponse(true);
}
