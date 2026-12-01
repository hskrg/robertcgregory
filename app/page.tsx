import { HomeView } from "@/components/site/views/home-view";
import { livePosts } from "@/lib/blog/public";

/** Latest guides come from the live blog, so read per request (PLAT-553). */
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await livePosts();
  return <HomeView latest={posts.slice(0, 3)} />;
}
