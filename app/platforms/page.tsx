import { StackView } from "@/components/site/views/stack-view";
import { livePosts } from "@/lib/blog/public";
import { HUB_PAGES, hubMetadata } from "@/lib/site/pages";
import { isPlatformCategory } from "@/lib/site/platforms";

export const metadata = hubMetadata(HUB_PAGES.stack);

type Props = { searchParams: Promise<{ category?: string | string[] }> };

/**
 * robertcgregory.com/platforms (PLAT-553). The canonical is /platforms for every filter. The filter
 * keeps its internal key ?category=ai-jobs (a query value, not a URL path; PLAT-667 decision), so
 * old links and the hub links keep working.
 */
export default async function StackPage({ searchParams }: Props) {
  const [raw, posts] = await Promise.all([searchParams.then((s) => s.category), livePosts()]);
  const category = isPlatformCategory(raw) ? raw : null;
  return <StackView category={category} blogLive={posts.length > 0} />;
}
