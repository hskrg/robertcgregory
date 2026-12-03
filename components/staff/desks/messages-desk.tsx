"use client";

/** Messages: the shared SHMS-style mailbox (@hskrg/workspace-mail) in RCG Staff colors. */
import { WorkspaceMailbox } from "@hskrg/workspace-mail";

export function RcgMessagesDesk() {
  return (
    <div className="[--mail-accent:var(--navy,#1a2744)] [--mail-accent-soft:#eef1f6] [--mail-line:#e2ddd3] [--mail-ink:var(--ink,#1a2744)] [--mail-muted:var(--muted,#4a5568)] [--mail-soft:var(--cream,#f7f4ee)]">
      <WorkspaceMailbox endpoint="/api/staff/messages/mail" title="Messages" intro="My mailbox." />
    </div>
  );
}
