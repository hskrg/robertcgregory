"use client";

/**
 * RCG Social desk (PLAT-577 R5): the shared @hskrg/social-staff Queue and Accounts screens on the
 * RCG adapter (rcg_staff). Write is the RCG form (link choices and YouTube title, PLAT-581).
 */
import { useMemo } from "react";
import { SocialAccounts, SocialQueue, useSocialStaff } from "@hskrg/social-staff";
import { rcgSocialApi } from "@/lib/staff/social-adapter";

export function RcgSocialDesk({ page }: { page: "queue" | "accounts" }) {
  const api = useMemo(() => rcgSocialApi(), []);
  const state = useSocialStaff(api);
  if (page === "accounts") return <SocialAccounts state={state} admin />;
  return (
    <SocialQueue
      state={state}
      onEditAll={(post) => {
        window.location.assign(`/staff/social/write?post=${encodeURIComponent(post.id)}`);
      }}
    />
  );
}
