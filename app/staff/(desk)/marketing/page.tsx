import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgScorecard } from "@/components/staff/marketing/scorecard-client";
import { rcgQuery } from "@/lib/staff/data/db";
import { goalsReadiness } from "@/lib/staff/marketing/scorecard";

export const metadata = { title: "Scorecard" };
export const dynamic = "force-dynamic";

/**
 * Marketing scorecard (PLAT-871 line 9), the Business Rocket page for the one RCG org. It shows
 * with the default goals before the goals table exists; the panel says what saving a goal needs.
 */
export default async function MarketingScorecardPage() {
  const goals = await goalsReadiness(rcgQuery());
  return (
    <DeskFrame deskId="marketing-scorecard" label="Marketing" connecting={false}>
      <div className="space-y-4">
        {!goals.ready ? (
          <div role="status" data-goals-missing className="rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm text-[#1a2744]">
            <p className="font-semibold">The scorecard shows the default goals. Saving my own targets is not set up yet</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {goals.missing.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <RcgScorecard />
      </div>
    </DeskFrame>
  );
}
