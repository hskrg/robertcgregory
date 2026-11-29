import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSocialDesk } from "@/components/staff/desks/social-desk";

export const dynamic = "force-dynamic";

export default function SocialQueuePage() {
  return (
    <DeskFrame deskId="social" label="Social">
      <RcgSocialDesk page="queue" />
    </DeskFrame>
  );
}
