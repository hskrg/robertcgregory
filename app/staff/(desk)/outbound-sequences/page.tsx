import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgOutboundDesk } from "@/components/staff/desks/outbound-desk";

export const dynamic = "force-dynamic";

export default function OutboundSequencesPage() {
  return (
    <DeskFrame deskId="outbound" label="Outbound sequences" api="outbound">
      <RcgOutboundDesk />
    </DeskFrame>
  );
}
