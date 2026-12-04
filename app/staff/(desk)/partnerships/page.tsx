import Link from "next/link";
import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { rcgQuery } from "@/lib/staff/data/db";
import { loadRcgPartnerships } from "@/lib/staff/partnerships";

export const dynamic = "force-dynamic";
export const metadata = { title: "Partnerships and Affiliates" };

/**
 * Partnerships and Affiliates (PLAT-871 line 10c). On the other brands this desk is their own
 * affiliate program: partners who promote them, with codes, commissions and payouts. RCG is the
 * other way round: I am the referral partner. So this page shows the programs I refer for, from
 * the same catalog and Pool numbers as Pool > Programs (read only), and says plainly that nobody
 * promotes me and there are no codes, commissions or payouts here.
 */
export default async function PartnershipsPage() {
  const view = await loadRcgPartnerships(rcgQuery());
  return (
    <DeskFrame deskId="partnerships" label="Partnerships and Affiliates" connecting={false}>
      <div className="mx-auto max-w-4xl space-y-4 text-[#1a2744]" data-partnerships>
        <div>
          <h1 className="text-2xl font-bold">Partnerships and Affiliates</h1>
          <p className="mt-2 text-sm text-[#4a5568]">The programs I am a referral partner for. I refer people to them; each one tracks and pays any bonus on its own site, not here.</p>
        </div>
        {view.problem ? (
          <div role="status" data-partnerships-missing className="rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm">
            <p className="font-semibold">The Pool numbers are not shown</p>
            <p className="mt-1 text-[#4a5568]">{view.problem} The programs and their links below come from my catalog and are still right.</p>
          </div>
        ) : null}
        <div className="overflow-x-auto rounded-xl border border-[#e2ddd3] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-[#4a5568]">
              <tr>
                <th className="px-3 py-2">Program</th>
                <th className="px-3 py-2">My referral link</th>
                <th className="px-3 py-2 text-right">In my Pool</th>
                <th className="px-3 py-2 text-right">Ready</th>
                <th className="px-3 py-2 text-right">Emailed</th>
                <th className="px-3 py-2 text-right">Replies</th>
              </tr>
            </thead>
            <tbody>
              {view.programs.map((p) => (
                <tr key={p.id} data-program={p.id} className="border-t border-[#e2ddd3] align-top">
                  <td className="px-3 py-2">
                    <span className="font-semibold">{p.label}</span>
                    <span className="block text-xs text-[#4a5568]">{p.audience}</span>
                  </td>
                  <td className="px-3 py-2">
                    <span className={p.linkOk ? "font-semibold text-[#15803d]" : "font-semibold text-[#8a6a3c]"}>{p.linkState}</span>
                    {p.linkNote ? <span className="block text-xs text-[#4a5568]">{p.linkNote}</span> : null}
                    {p.goUrl ? (
                      <a className="block text-xs underline" href={p.goUrl} target="_blank" rel="noreferrer">
                        {p.goUrl.replace(/^https:\/\//, "")}
                      </a>
                    ) : null}
                  </td>
                  {(["poolSize", "ready", "sent", "replies"] as const).map((k) => (
                    <td key={k} className="px-3 py-2 text-right tabular-nums">
                      {p.stats ? p.stats[k] : <span className="text-[#4a5568]">n/a</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm">
          <Link className="font-semibold underline" href="/staff/pool">
            Pool
          </Link>{" "}
          has each program&apos;s rules, starter emails and per-job links.
        </p>
        <div className="rounded-xl border border-[#e2ddd3] bg-white p-4 text-sm">
          <p className="font-semibold">Not here, and why</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[#4a5568]">
            <li>Bonuses earned and payouts: each program shows these in its own partner dashboard. Nothing reads them into RCG Staff, so I show no amount.</li>
            <li>My own affiliates, codes and commissions (what this desk is on the other brands): nobody promotes me, because I sell nothing. That would need something to sell and a checkout first.</li>
            <li>Sponsorships and brand collabs: none on record. There is no table for them on RCG.</li>
          </ul>
        </div>
      </div>
    </DeskFrame>
  );
}
