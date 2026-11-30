import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgPoolDesk } from "@/components/staff/pool/pool-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/** RCG Pool desk (@hskrg/rcg rcg.pool), moved from the hskrg.com Referrals desk in PLAT-577 R3. */
export default function PoolPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="pool" label="Pool" api="pool" connecting={!connected}>
      {connected ? <RcgPoolDesk /> : null}
    </DeskFrame>
  );
}
