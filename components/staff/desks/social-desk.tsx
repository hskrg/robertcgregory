"use client";

/**
 * RCG Social desk (PLAT-577 R5): the shared @hskrg/social-staff Queue and Accounts screens on the
 * RCG adapter (rcg_staff). Write is the RCG form (link choices and YouTube title, PLAT-581).
 */
import { useMemo } from "react";
import { SocialAccounts, SocialNotice, SocialQueue, useSocialStaff } from "@hskrg/social-staff";
import { rcgSocialApi } from "@/lib/staff/social-adapter";
import { RcgFillMonthPanel } from "@/components/staff/social/fill-month-panel";

export function RcgSocialDesk({ page }: { page: "queue" | "accounts" }) {
  const api = useMemo(() => rcgSocialApi(), []);
  const state = useSocialStaff(api);
  if (page === "accounts") return <SocialAccounts state={state} admin />;
  // PLAT-631: SocialNotice shows the Fill result and action errors (RCG mounted the Queue without
  // it, so Fill finished with no message at all).
  return (
    <>
      <SocialNotice state={state} />
      {/* PLAT-774: RCG on the month fill, like the other brands. */}
      <RcgFillMonthPanel />
      <SocialQueue
        state={state}
        onEditAll={(post) => {
          window.location.assign(`/staff/social/write?post=${encodeURIComponent(post.id)}`);
        }}
      />
    </>
  );
}
