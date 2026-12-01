import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderBlogMarkdown } from "@hskrg/blog-staff/render";
import Link from "next/link";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { formatPostDate, livePost } from "@/lib/blog/public";
import { HUB_PAGES, postPillar } from "@/lib/site/pages";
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

/** One post on robertcgregory.com, canonical https://robertcgregory.com/blog/{slug} (PLAT-551). */
export default async function BlogPostPage({ params }: Props) {
  const post = await livePost((await params).slug);
  if (!post) notFound();
  const url = canonicalUrl(post.slug);
  const pillar = postPillar(post);
  const hub = pillar === "ugc" ? HUB_PAGES.ugc : pillar === "ai-jobs" ? HUB_PAGES.aiTraining : HUB_PAGES.stack;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.date,
    ...(post.dateModified ? { dateModified: post.dateModified } : {}),
    mainEntityOfPage: url,
    url,
    author: { "@type": "Person", name: "Rob Gregory", url: "https://robertcgregory.com" },
    ...(post.featuredImage ? { image: post.featuredImage } : {}),
  };
  return (
    <div className="shell">
      <SiteHeader blogLive />
      <main>
        <article className="post">
          <p className="post-meta">
            {formatPostDate(post.date)} · {post.minutes} min read
          </p>
          <h1 className="hero-title">{post.title}</h1>
          {post.featuredImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="post-hero" src={post.featuredImage} alt={post.featuredImageAlt || ""} />
          ) : null}
          <div className="post-body" dangerouslySetInnerHTML={{ __html: renderBlogMarkdown(post.bodyMarkdown) }} />
        </article>
        <p className="post-next">
          More: <Link href={hub.path}>{hub.h1}</Link> · <Link href="/blog">All posts</Link>
        </p>
      </main>
      <SiteFooter blogLive />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
