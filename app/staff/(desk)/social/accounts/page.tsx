import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSocialDesk } from "@/components/staff/desks/social-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/** RCG Accounts: connection status from rcg_staff (no tokens); Connect opens the hskrg.com sign-in for now. */
export default function SocialAccountsPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="social" label="Social: Accounts" api="social" connecting={!connected}>
      {connected ? <RcgSocialDesk page="accounts" /> : null}
    </DeskFrame>
  );
}
