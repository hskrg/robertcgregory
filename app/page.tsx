import { HomeView } from "@/components/site/views/home-view";
import { livePosts } from "@/lib/blog/public";
import { jsonLdScript, personJsonLd, websiteJsonLd } from "@/lib/site/seo";

/** Latest guides come from the live blog, so read per request (PLAT-553). */
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await livePosts();
  return (
    <>
      <HomeView latest={posts.slice(0, 3)} blogLive={posts.length > 0} />
      {/* PLAT-649: who runs this site, for search and AI answers. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([personJsonLd(), websiteJsonLd()]) }} />
    </>
  );
}
