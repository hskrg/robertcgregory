import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSocialDesk } from "@/components/staff/desks/social-desk";

export const dynamic = "force-dynamic";

export default function SocialWritePage() {
  return (
    <DeskFrame deskId="social" label="Social" api="social">
      <RcgSocialDesk page="write" />
    </DeskFrame>
  );
}
