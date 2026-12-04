import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgOutboundDesk } from "@/components/staff/desks/outbound-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";
import { rcgStaffModules } from "@/lib/staff/rcg-brand";
import { OUTBOUND_NO_DATABASE } from "@/lib/staff/referral-email-api";

export const dynamic = "force-dynamic";

/**
 * Outbound sequences (PLAT-871 line 4): the Rob Referrals email outbound (PLAT-523), RCG's one
 * outbound engine. The sending job on hskrg.com sends; this desk reads and updates the queue.
 * Without a database the page says what is missing.
 */
export default function OutboundSequencesPage() {
  return (
    <DeskFrame deskId="outbound" label="Outbound sequences" connecting={false}>
      {!rcgStaffModules(process.env).includes("rcg.email_outbound") ? (
        <div role="status" data-outbound-off className="text-sm text-[#1a2744]">
          <h1 className="text-2xl font-bold">Outbound sequences</h1>
          <p className="mt-2">Referral email is turned off for RCG Staff, so there are no sequences to show.</p>
        </div>
      ) : rcgDbConfigured() ? (
        <RcgOutboundDesk />
      ) : (
        <div role="status" data-outbound-missing className="rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm text-[#1a2744]">
          <h1 className="text-2xl font-bold">Outbound sequences</h1>
          <p className="mt-2 font-semibold">This desk is not set up yet</p>
          <ul className="mt-1 list-disc pl-5">
            <li>{OUTBOUND_NO_DATABASE}</li>
          </ul>
        </div>
      )}
    </DeskFrame>
  );
}
