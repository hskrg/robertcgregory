import { redirect } from "next/navigation";

/** The referral email queue is the Outbound sequences desk now (PLAT-871 line 4). Old links land there. */
export default function ReferralEmailPage() {
  redirect("/staff/outbound-sequences");
}
