"use client";

/** Outbound sequences: the shared @hskrg/outbound-staff screen on /api/staff/outbound. */
import { OutboundStaff } from "@hskrg/outbound-staff";

export function RcgOutboundDesk() {
  return <OutboundStaff endpoint="/api/staff/outbound" databaseLabel="RCG" intro="Cold email sequences from the RCG mailbox." />;
}
