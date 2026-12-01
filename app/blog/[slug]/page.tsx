import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostView } from "@/components/site/views/blog-post-view";
import { livePost } from "@/lib/blog/public";
import { canonicalUrl } from "@/lib/staff/blog-syndication";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await livePost((await params).slug);
  if (!post) return { title: "Not found", robots: { index: false } };
  const description = post.seoDescription || post.excerpt;
  const url = canonicalUrl(post.slug);
  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description,
      publishedTime: post.publishedAt || post.date,
      ...(post.featuredImage ? { images: [{ url: post.featuredImage, alt: post.featuredImageAlt || post.title }] } : {}),
    },
  };
}

/** One post on robertcgregory.com, canonical https://robertcgregory.com/blog/{slug} (PLAT-551), on the brand template (PLAT-682). */
export default async function BlogPostPage({ params }: Props) {
  const post = await livePost((await params).slug);
  if (!post) notFound();
  return <BlogPostView post={post} />;
}
