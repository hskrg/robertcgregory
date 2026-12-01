import type { Metadata } from "next";
import { BlogIndexView } from "@/components/site/views/blog-index-view";
import { livePosts } from "@/lib/blog/public";
import { absoluteUrl } from "@/lib/site/pages";
import { isPlatformCategory } from "@/lib/site/platforms";

export const dynamic = "force-dynamic";

/** noindex while no post is live, so an empty /blog is never indexed as thin content (PLAT-551). */
export async function generateMetadata(): Promise<Metadata> {
  const posts = await livePosts();
  return {
    title: "Blog",
    description: "Rob Gregory on UGC creator roles and AI data-training project work: what they are, how hiring works, and what to expect.",
    alternates: { canonical: absoluteUrl("/blog") },
    ...(posts.length ? {} : { robots: { index: false, follow: true } }),
  };
}

type Props = { searchParams: Promise<{ pillar?: string | string[] }> };

/** robertcgregory.com/blog: posts published from RCG Staff, filterable by pillar (PLAT-553). */
export default async function BlogIndex({ searchParams }: Props) {
  const [posts, raw] = await Promise.all([livePosts(), searchParams.then((s) => s.pillar)]);
  return <BlogIndexView posts={posts} pillar={isPlatformCategory(raw) ? raw : null} />;
}
