import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSocialDesk } from "@/components/staff/desks/social-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";
import { RCG_INBOX_EMPTY_NOTE } from "@/lib/staff/social-extras/inbox";

export const dynamic = "force-dynamic";
export const metadata = { title: "Social: Inbox" };

/**
 * RCG Social Inbox (PLAT-871 line 10): the shared @hskrg/social-staff Inbox screen. Comments are
 * not collected for RCG yet, so it shows what it would list and what that needs. No thread is made up.
 */
export default function SocialInboxPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="social" label="Social: Inbox" connecting={false}>
      <div className="mx-auto max-w-4xl space-y-4 text-[#1a2744]">
        <div>
          <h1 className="text-2xl font-bold">Inbox</h1>
          <p className="mt-2 text-sm text-[#4a5568]">Comments on my posts, from every channel, in one place.</p>
        </div>
        {connected ? (
          <RcgSocialDesk page="inbox" />
        ) : (
          <p data-inbox-empty className="whitespace-pre-line text-sm text-[#4a5568]">
            {RCG_INBOX_EMPTY_NOTE}
          </p>
        )}
      </div>
    </DeskFrame>
  );
}
