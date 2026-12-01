import { AiTrainingView } from "@/components/site/views/ai-training-view";
import { livePosts } from "@/lib/blog/public";
import { HUB_PAGES, hubMetadata, postPillar } from "@/lib/site/pages";

export const dynamic = "force-dynamic";
export const metadata = hubMetadata(HUB_PAGES.aiTraining);

/** robertcgregory.com/ai-training (PLAT-670, was /ai-jobs): the AI data-training pillar. */
export default async function AiTrainingPage() {
  const all = await livePosts();
  const posts = all.filter((p) => postPillar(p) === "ai-jobs").slice(0, 6);
  return <AiTrainingView posts={posts} blogLive={all.length > 0} />;
}
