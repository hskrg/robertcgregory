import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgBlogDesk } from "@/components/staff/desks/blog-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/** RCG Blog (PLAT-551): drafts, approve and publish to robertcgregory.com/blog, plus the syndication queue. */
export default function BlogPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="blog" label="Blog" api="blog" connecting={!connected}>
      {connected ? <RcgBlogDesk /> : null}
    </DeskFrame>
  );
}
