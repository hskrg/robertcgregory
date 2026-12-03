import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgMessagesDesk } from "@/components/staff/desks/messages-desk";

export const dynamic = "force-dynamic";

/** Messages (PLAT-851): the SHMS-style mailbox over Rob's own mailbox. On when RCG_MAILBOX_EMAIL and RCG_MAILBOX_APP_PASSWORD are set (PLAT-871); Health says which is missing. */
export default function MessagesPage() {
  return (
    <DeskFrame deskId="messages" label="Messages" connecting={false}>
      <RcgMessagesDesk />
    </DeskFrame>
  );
}
