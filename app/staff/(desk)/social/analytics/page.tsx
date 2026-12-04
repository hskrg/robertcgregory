import Link from "next/link";
import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { rcgQuery } from "@/lib/staff/data/db";
import { deskOn } from "@/lib/staff/desks";
import { RCG_SOCIAL_ANALYTICS_HREF, rcgSocialSummary, type RcgSocialSummary } from "@/lib/staff/social-extras/summary";

export const dynamic = "force-dynamic";
export const metadata = { title: "Social: Analytics" };

/**
 * RCG Social Analytics (PLAT-871 line 10). Business Rocket's page opens its Analytics desk on the
 * Social preset. Here: the counts from my own posts (one read-only SELECT), then the same link to
 * Analytics for the daily chart. Numbers nobody collects for RCG are named, never shown as 0.
 */
export default async function SocialAnalyticsPage() {
  const q = rcgQuery();
  let summary: RcgSocialSummary | null = null;
  let problem = "";
  if (!q) problem = "RCG_DATABASE_URL is not set on this deploy, so I cannot read my posts.";
  else {
    try {
      summary = await rcgSocialSummary(q);
    } catch {
      problem = "The RCG database did not answer. Try again in a minute.";
    }
  }
  const cols: Array<[keyof RcgSocialSummary["total"], string]> = [
    ["published7", "Published, last 7 days"],
    ["published30", "Published, last 30 days"],
    ["scheduled", "Scheduled ahead"],
    ["awaitingOk", "Waiting for my OK"],
    ["failed30", "Failed, last 30 days"],
  ];
  return (
    <DeskFrame deskId="social" label="Social: Analytics" connecting={false}>
      <div className="mx-auto max-w-4xl space-y-5 text-[#1a2744]" data-social-analytics>
        <div>
          <h1 className="text-2xl font-bold">Social analytics</h1>
          <p className="mt-2 text-sm text-[#4a5568]">What went out and what is waiting, per channel, counted from my own posts right now.</p>
        </div>
        {summary ? (
          <div className="overflow-x-auto rounded-xl border border-[#e2ddd3] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-[#4a5568]">
                <tr>
                  <th className="px-3 py-2">Channel</th>
                  {cols.map(([k, label]) => (
                    <th key={k} className="px-3 py-2 text-right">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {summary.rows.map((r) => (
                  <tr key={r.channel} data-channel={r.channel} className="border-t border-[#e2ddd3]">
                    <td className="px-3 py-2 font-semibold">{r.label}</td>
                    {cols.map(([k]) => (
                      <td key={k} className={`px-3 py-2 text-right tabular-nums ${k === "failed30" && r[k] > 0 ? "font-semibold text-[#9b2c2c]" : ""}`}>
                        {r[k]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t-2 border-[#e2ddd3] font-semibold" data-channel="all">
                  <td className="px-3 py-2">All channels</td>
                  {cols.map(([k]) => (
                    <td key={k} className="px-3 py-2 text-right tabular-nums">
                      {summary.total[k]}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div role="status" data-social-analytics-missing className="rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm">
            <p className="font-semibold">I cannot show the counts yet</p>
            <p className="mt-1 text-[#4a5568]">{problem}</p>
          </div>
        )}
        <div className="rounded-xl border border-[#e2ddd3] bg-white p-4 text-sm">
          <p className="font-semibold">Not collected for my accounts</p>
          <p className="mt-1 text-[#4a5568]">
            Likes, comments, reach, views and followers. Nothing reads them from LinkedIn, YouTube or Buffer for RCG today, so I do not show them. Collecting them needs each network&apos;s insights permission and a daily job on hskrg.com.
          </p>
        </div>
        {deskOn("analytics") ? (
          <p className="text-sm">
            <Link className="font-semibold underline" href={RCG_SOCIAL_ANALYTICS_HREF}>
              Open posts published per day in Analytics
            </Link>
          </p>
        ) : null}
      </div>
    </DeskFrame>
  );
}
