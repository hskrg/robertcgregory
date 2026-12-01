import { RcgCommunityDesk } from "@/components/staff/community/community-desk";
import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/**
 * RCG By hand desk (@hskrg/rcg module rcg.community), PLAT-539: the community outbound queue Rob
 * posts by hand, with rule-checked drafts and disclosure. Nothing posts automatically.
 */
export default function ByhandPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="community" label="By hand" api="community" connecting={!connected}>
      {connected ? <RcgCommunityDesk /> : null}
    </DeskFrame>
  );
}
