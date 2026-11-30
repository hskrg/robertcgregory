import { DeskFrame } from "@/components/staff/desks/desk-frame";

export const dynamic = "force-dynamic";

/** RCG By hand desk (@hskrg/rcg module). Built or moved in PLAT-577 R10. */
export default function ByhandPage() {
  return <DeskFrame deskId="community" label="By hand" api="community" />;
}
