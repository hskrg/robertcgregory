import type { MetadataRoute } from "next";
import { livePosts } from "@/lib/blog/public";
import { canonicalUrl } from "@/lib/staff/blog-syndication";

/** Homepage, /blog and every live post (PLAT-551). Read per request so a new post shows at once. */
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await livePosts();
  return [
    {
      url: "https://robertcgregory.com/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    // An empty /blog is thin content: list it only once a post is live.
    ...(posts.length
      ? [
          {
            url: "https://robertcgregory.com/blog",
            lastModified: posts[0]?.updatedAt ? new Date(posts[0].updatedAt) : new Date(),
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
        ]
      : []),
    ...posts.map((p) => ({
      url: canonicalUrl(p.slug),
      lastModified: new Date(p.updatedAt || p.dateModified || p.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
