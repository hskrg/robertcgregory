import { ROB_REFERRAL_ASSETS, ROB_REFERRALS_WRITER_RULES } from "@hskrg/rcg";
import { DeskFrame } from "@/components/staff/desks/desk-frame";

export const dynamic = "force-dynamic";

/**
 * RCG Assets (PLAT-577 R5), moved from the hskrg.com Referrals desk Assets tab: the referral links
 * and the writer rules. Media is uploaded on Write. The HSKRG gallery runs panel stays on hskrg.com.
 */
export default function SocialAssetsPage() {
  return (
    <DeskFrame deskId="social" label="Social: Assets" connecting={false}>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-[#E2E2E2] bg-white p-4">
          <p className="font-semibold text-[#1A2744]">Link assets</p>
          <ul className="mt-2 space-y-1 text-sm">
            {Object.entries(ROB_REFERRAL_ASSETS).map(([id, a]) => (
              <li key={id}>
                {a.label} <span className="text-xs text-[#5A6070]">({id})</span>
              </li>
            ))}
            <li>
              robertcgregory.com <span className="text-xs text-[#5A6070]">(site)</span>
            </li>
          </ul>
        </div>
        <div className="rounded-xl border border-[#E2E2E2] bg-white p-4">
          <p className="font-semibold text-[#1A2744]">Writer rules</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {ROB_REFERRALS_WRITER_RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </DeskFrame>
  );
}
