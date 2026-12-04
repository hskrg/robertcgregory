"use client";

/**
 * Analytics (owners): the shared @hskrg/analytics-workspace on /api/staff/analytics, RCG brand only
 * (PLAT-871 line 5). The numbers are RCG's brand-level facts on HSKRG (PLAT-577 H2); RCG has no client accounts, so
 * the workspace runs with clients off. Until the
 * analytics key is set the desk says what is missing instead of loading.
 */
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { AnalyticsWorkspace, type Fetcher } from "@hskrg/analytics-workspace";
import type { MetricId } from "@hskrg/contracts";

/** RCG reports brand-level facts only: posts published and referral email results. */
const RCG_METRICS: MetricId[] = ["social.posts_published", "outbound.emails_sent", "outbound.replies"];

export function RcgAnalyticsDesk({ missing }: { missing: string[] }) {
  if (missing.length) {
    return (
      <div role="status" data-analytics-missing className="rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm text-[#1a2744]">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="mt-2 font-semibold">This desk is not set up yet</p>
        <p className="mt-1 text-[#4a5568]">
          My numbers are already collected every morning (posts published, referral emails sent, replies). Reading them here needs this first:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {missing.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <NuqsAdapter>
      <RcgAnalyticsWorkspace />
    </NuqsAdapter>
  );
}

/**
 * The workspace as RCG mounts it. `clients={false}`: I have no client accounts, so nothing about
 * clients is shown or asked for (no picker, no grouping, no drill-down). Split out so a test can
 * render it under its own URL adapter.
 */
export function RcgAnalyticsWorkspace({ fetcher, now }: { fetcher?: Fetcher; now?: Date }) {
  return (
    <AnalyticsWorkspace
      title="Analytics"
      subtitle="My own results: posts published, referral emails sent and replies. Owners only."
      endpoint="/api/staff/analytics"
      defaultMetrics={RCG_METRICS}
      brands={[{ id: "rcg", label: "RCG" }]}
      clients={false}
      expectedLevel="brand"
      fetcher={fetcher}
      now={now}
    />
  );
}
