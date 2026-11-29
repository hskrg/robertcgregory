import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgHelpDesk } from "@/components/staff/desks/help-desk";
import { rcgHelpLinks } from "@/lib/staff/desks";

export const dynamic = "force-dynamic";

/** Help needs no data: the shared guides, linked to the RCG desks that are on. */
export default function HelpPage() {
  return (
    <DeskFrame deskId="help" label="Help" connecting={false}>
      <RcgHelpDesk links={rcgHelpLinks()} />
    </DeskFrame>
  );
}
