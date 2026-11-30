import { DeskFrame } from "@/components/staff/desks/desk-frame";

export const dynamic = "force-dynamic";

/** RCG Roles desk (@hskrg/rcg module). Built or moved in PLAT-577 R11. */
export default function RolesPage() {
  return <DeskFrame deskId="roles" label="Roles" api="roles" />;
}
