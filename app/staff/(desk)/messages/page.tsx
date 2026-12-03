import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgMessagesDesk } from "@/components/staff/desks/messages-desk";

export const dynamic = "force-dynamic";

/** Messages (PLAT-851): the SHMS-style mailbox over Rob's own mailbox. Off until 'staff.messages' is in RCG_STAFF_MODULES. */
export default function MessagesPage() {
  return (
    <DeskFrame deskId="messages" label="Messages" connecting={false}>
      <RcgMessagesDesk />
    </DeskFrame>
  );
}
