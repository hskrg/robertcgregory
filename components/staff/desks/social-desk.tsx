"use client";

/** Social desk: the shared @hskrg/social-staff Queue and Write screens with the RCG adapter. */
import { useMemo } from "react";
import { SocialQueue, SocialWrite, useSocialStaff } from "@hskrg/social-staff";
import { disconnectedSocialApi } from "@/lib/staff/disconnected-adapters";

export function RcgSocialDesk({ page }: { page: "queue" | "write" }) {
  const api = useMemo(() => disconnectedSocialApi(), []);
  const state = useSocialStaff(api);
  return page === "write" ? <SocialWrite state={state} /> : <SocialQueue state={state} />;
}
