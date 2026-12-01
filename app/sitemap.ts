import type { MetadataRoute } from "next";
import { livePosts } from "@/lib/blog/public";
import { absoluteUrl, FIND_PROJECTS_PATH, HUB_PAGES } from "@/lib/site/pages";
import { canonicalUrl } from "@/lib/staff/blog-syndication";

/**
 * PLAT-676: only URLs that answer 200. Home, the nav pages (/ai-training, /ugc-work, /find-projects,
 * /platforms, /about), then /blog and every live post once a post is live. Old paths (/ai-jobs,
 * /roles, /stack, /ugc) redirect, so they are never listed. Read per request.
 */
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await livePosts();
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1),
    page(HUB_PAGES.aiTraining.path, 0.9),
    page(HUB_PAGES.ugc.path, 0.9),
    page(FIND_PROJECTS_PATH, 0.8, "daily"),
    page(HUB_PAGES.stack.path, 0.9),
    page(HUB_PAGES.about.path, 0.6),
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
