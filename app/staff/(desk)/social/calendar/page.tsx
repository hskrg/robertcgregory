import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSocialDesk } from "@/components/staff/desks/social-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/** RCG Social Calendar (PLAT-871): the shared @hskrg/social-staff Calendar on the RCG adapter. */
export default function SocialCalendarPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="social" label="Social: Calendar" api="social" connecting={!connected}>
      {connected ? <RcgSocialDesk page="calendar" /> : null}
    </DeskFrame>
  );
}
