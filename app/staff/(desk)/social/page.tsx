import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSocialDesk } from "@/components/staff/desks/social-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/** RCG Social Queue (PLAT-577 R5): the shared @hskrg/social-staff Queue on the RCG adapter. */
export default function SocialQueuePage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="social" label="Social" api="social" connecting={!connected}>
      {connected ? <RcgSocialDesk page="queue" /> : null}
    </DeskFrame>
  );
}
