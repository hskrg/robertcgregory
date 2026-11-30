import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgAnalyticsDesk } from "@/components/staff/desks/analytics-desk";

export const dynamic = "force-dynamic";

export default function AnalyticsPage() {
  return (
    <DeskFrame deskId="analytics" label="Analytics" api="analytics">
      <RcgAnalyticsDesk />
    </DeskFrame>
  );
}
