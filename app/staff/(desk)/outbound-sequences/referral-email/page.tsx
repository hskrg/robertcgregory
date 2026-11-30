import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgReferralEmailDesk } from "@/components/staff/referral-email/referral-email-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/**
 * Referral email queue (PLAT-523), moved from the hskrg.com Referrals desk in PLAT-577 R4, under the
 * shared Outbound desk. Sending stays on the platform cron; this desk only reads and updates the queue.
 */
export default function ReferralEmailPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="outbound" label="Referral email" api="referral-email" connecting={!connected}>
      {connected ? <RcgReferralEmailDesk /> : null}
    </DeskFrame>
  );
}
