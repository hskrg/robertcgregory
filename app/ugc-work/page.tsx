import { UgcView } from "@/components/site/views/ugc-view";
import { livePosts } from "@/lib/blog/public";
import { HUB_PAGES, hubMetadata, postPillar } from "@/lib/site/pages";

export const dynamic = "force-dynamic";
export const metadata = hubMetadata(HUB_PAGES.ugc);

/** robertcgregory.com/ugc-work (PLAT-553; moved from /ugc in PLAT-686): the UGC pillar. */
export default async function UgcPage() {
  const all = await livePosts();
  const posts = all.filter((p) => postPillar(p) === "ugc").slice(0, 6);
  return <UgcView posts={posts} blogLive={all.length > 0} />;
}
