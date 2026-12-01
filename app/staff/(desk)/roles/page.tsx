import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgRolesDesk } from "@/components/staff/roles/roles-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/** RCG Roles desk (@hskrg/rcg module rcg.roles), PLAT-576: the approval queue for robertcgregory.com/find-projects. */
export default function RolesPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="roles" label="Roles" api="roles" connecting={!connected}>
      {connected ? <RcgRolesDesk /> : null}
    </DeskFrame>
  );
}
