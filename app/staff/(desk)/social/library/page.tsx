import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSocialDesk } from "@/components/staff/desks/social-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/** RCG Social Library (PLAT-871): the shared @hskrg/social-staff Library on the RCG adapter. */
export default function SocialLibraryPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="social" label="Social: Library" api="social" connecting={!connected}>
      {connected ? <RcgSocialDesk page="library" /> : null}
    </DeskFrame>
  );
}
