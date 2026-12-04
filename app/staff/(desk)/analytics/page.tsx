import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgAnalyticsDesk } from "@/components/staff/desks/analytics-desk";
import { analyticsMissing } from "@/lib/staff/analytics-api";

export const dynamic = "force-dynamic";

/** Analytics (PLAT-871 line 5): RCG's brand-level numbers from HSKRG, or what is missing to read them. */
export default function AnalyticsPage() {
  return (
    <DeskFrame deskId="analytics" label="Analytics" connecting={false}>
      <RcgAnalyticsDesk missing={analyticsMissing(process.env)} />
    </DeskFrame>
  );
}
