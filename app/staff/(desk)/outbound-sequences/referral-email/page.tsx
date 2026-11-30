import { DeskFrame } from "@/components/staff/desks/desk-frame";

export const dynamic = "force-dynamic";

/** Referral email queue (PLAT-523). Moves from the hskrg.com Referrals desk in R4; sending stays on the platform cron. */
export default function ReferralEmailPage() {
  return <DeskFrame deskId="outbound" label="Referral email" api="referral-email" />;
}
