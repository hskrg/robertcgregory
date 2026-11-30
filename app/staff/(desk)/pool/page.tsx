import { DeskFrame } from "@/components/staff/desks/desk-frame";

export const dynamic = "force-dynamic";

/** RCG Pool desk (@hskrg/rcg module). Built or moved in PLAT-577 R3. */
export default function PoolPage() {
  return <DeskFrame deskId="pool" label="Pool" api="pool" />;
}
