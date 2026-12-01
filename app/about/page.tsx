import { AboutView } from "@/components/site/views/about-view";
import { livePosts } from "@/lib/blog/public";
import { HUB_PAGES, hubMetadata } from "@/lib/site/pages";

/** Read per request so the nav shows Blog once a post is live (PLAT-671). */
export const dynamic = "force-dynamic";
export const metadata = hubMetadata(HUB_PAGES.about);

/** robertcgregory.com/about (PLAT-553): bio, how I pick platforms, the referral disclosure and contact. */
export default async function AboutPage() {
  const posts = await livePosts();
  return <AboutView blogLive={posts.length > 0} />;
}
