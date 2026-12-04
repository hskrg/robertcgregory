"use client";

/**
 * RCG Social desk (PLAT-577 R5): the shared @hskrg/social-staff Queue, Calendar, Library, Inbox and Accounts screens on the
 * RCG adapter (rcg_staff). Write is the RCG form (link choices and YouTube title, PLAT-581).
 */
import { useMemo } from "react";
import { SocialAccounts, SocialCalendar, SocialInbox, SocialLibrary, SocialNotice, SocialQueue, useSocialStaff, type StaffPost } from "@hskrg/social-staff";
import { rcgSocialApi } from "@/lib/staff/social-adapter";
import { RcgFillMonthPanel } from "@/components/staff/social/fill-month-panel";

const editOnWrite = (post: StaffPost) => {
  window.location.assign(`/staff/social/write?post=${encodeURIComponent(post.id)}`);
};

export function RcgSocialDesk({ page }: { page: "queue" | "calendar" | "library" | "accounts" | "inbox" }) {
  const api = useMemo(() => rcgSocialApi(), []);
  const state = useSocialStaff(api);
  if (page === "accounts") return <SocialAccounts state={state} admin />;
  // PLAT-871 line 10: the shared Inbox. The RCG adapter has no Sync or Reply, so the screen shows the list (empty, with why) only.
  if (page === "inbox") return <SocialInbox state={state} />;
  // PLAT-871: the shared month / week Calendar (a chip opens the same drawer as a Queue card).
  if (page === "calendar") {
    return (
      <>
        <SocialNotice state={state} />
        <SocialCalendar state={state} onEditAll={editOnWrite} />
      </>
    );
  }
  // PLAT-871: the shared Library, read only (the files already on my posts).
  if (page === "library") {
    return (
      <>
        <SocialNotice state={state} />
        <SocialLibrary
          state={state}
          header={
            <p className="text-sm text-[#4A5568]">
              Every picture and video already on one of my posts, newest first. To add a file, attach it to a post on Write.
            </p>
          }
        />
      </>
    );
  }
  // PLAT-631: SocialNotice shows the Fill result and action errors (RCG mounted the Queue without
  // it, so Fill finished with no message at all).
  return (
    <>
      <SocialNotice state={state} />
      {/* PLAT-774: RCG on the month fill, like the other brands. */}
      <RcgFillMonthPanel />
      <SocialQueue
        state={state}
        onEditAll={editOnWrite}
      />
    </>
  );
}
