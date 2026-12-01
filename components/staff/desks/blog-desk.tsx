"use client";

/**
 * Blog (PLAT-551): the shared @hskrg/blog-staff screen on /api/staff/blog. Drafts, approve to a
 * Tuesday slot or publish now, straight to robertcgregory.com/blog (no WordPress path). Below it,
 * the labeled by-hand syndication queue.
 */
import { BlogStaff } from "@hskrg/blog-staff";
import { RCG_BLOG_HOSTS_CLIENT, RCG_BLOG_OFFER_URLS_CLIENT } from "@/lib/staff/blog-sites";
import { BlogSyndicationQueue } from "./blog-syndication";

const INTRO =
  "Rob Referrals posts for robertcgregory.com/blog. Write by hand, then Approve to a Tuesday slot or publish now. Every post needs a referral disclosure, and no bonus amounts or income claims.";

export function RcgBlogDesk() {
  return (
    <>
      <BlogStaff
        endpoint="/api/staff/blog"
        intro={INTRO}
        publishNote="Published posts go live on robertcgregory.com/blog right away. Then work the syndication queue below."
        siteHosts={RCG_BLOG_HOSTS_CLIENT}
        offerUrls={RCG_BLOG_OFFER_URLS_CLIENT}
        canRunPreflight
        canOverridePreflight
      />
      <BlogSyndicationQueue />
    </>
  );
}
