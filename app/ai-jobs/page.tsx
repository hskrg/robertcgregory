import { AiJobsView } from "@/components/site/views/ai-jobs-view";
import { livePosts } from "@/lib/blog/public";
import { HUB_PAGES, hubMetadata, postPillar } from "@/lib/site/pages";

export const dynamic = "force-dynamic";
export const metadata = hubMetadata(HUB_PAGES.aiJobs);

/** robertcgregory.com/ai-jobs (PLAT-553): the AI data-training pillar. */
export default async function AiJobsPage() {
  const posts = (await livePosts()).filter((p) => postPillar(p) === "ai-jobs").slice(0, 6);
  return <AiJobsView posts={posts} />;
}
