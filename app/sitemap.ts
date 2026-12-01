import type { MetadataRoute } from "next";
import { livePosts } from "@/lib/blog/public";
import { absoluteUrl, HUB_PAGES } from "@/lib/site/pages";
import { canonicalUrl } from "@/lib/staff/blog-syndication";

/** Homepage, the hub pages (PLAT-553), /blog and every live post (PLAT-551). Read per request. */
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await livePosts();
  const now = new Date();
  return [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...Object.values(HUB_PAGES).map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p.path === "/about" ? 0.6 : 0.9,
    })),
    // An empty /blog is thin content: list it only once a post is live.
    ...(posts.length
      ? [
          {
            url: absoluteUrl("/blog"),
            lastModified: posts[0]?.updatedAt ? new Date(posts[0].updatedAt) : now,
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
