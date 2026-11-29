"use client";

/** Analytics (owners): the shared @hskrg/analytics-workspace on /api/staff/analytics, RCG brand only. */
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { AnalyticsWorkspace } from "@hskrg/analytics-workspace";
import type { MetricId } from "@hskrg/contracts";

/** RCG reports brand-level facts only (PLAT-577 H2): posts published and referral email results. */
const RCG_METRICS: MetricId[] = ["social.posts_published", "outbound.replies"];

export function RcgAnalyticsDesk() {
  return (
    <NuqsAdapter>
      <AnalyticsWorkspace
        title="Analytics"
        subtitle="RCG brand-level results. Owners only."
        endpoint="/api/staff/analytics"
        defaultMetrics={RCG_METRICS}
        brands={[{ id: "rcg", label: "RCG" }]}
      />
    </NuqsAdapter>
  );
}
