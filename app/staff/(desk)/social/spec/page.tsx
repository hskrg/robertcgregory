import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DeskFrame } from "@/components/staff/desks/desk-frame";

export const dynamic = "force-dynamic";
export const metadata = { title: "Creative QA spec" };

/**
 * RCG Social Spec (PLAT-871): the fleet Creative QA spec, read only, the same text the other
 * brands show at /staff/social/spec. Source: hskrg/platform docs/CREATIVE-QA-SPEC.md.
 */
export default function SocialSpecPage() {
  const markdown = readFileSync(join(process.cwd(), "content/creative-qa-spec.md"), "utf8");
  return (
    <DeskFrame deskId="social" label="Social: Spec" connecting={false}>
      <div className="mx-auto max-w-3xl rounded-xl border border-[#E2DDD3] bg-white p-5 text-[#1A2744]">
        <p className="mb-4 text-sm text-[#4A5568]">Read only. This page does not approve or publish.</p>
        <article className="whitespace-pre-wrap font-sans text-sm leading-6">{markdown}</article>
      </div>
    </DeskFrame>
  );
}
