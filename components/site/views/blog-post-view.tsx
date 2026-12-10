import Link from "next/link";
import { formatPostDate } from "@/lib/blog/format";
import { blogPostJsonLd, renderPostBody } from "@/lib/blog/template";
import { HUB_PAGES, postPillar } from "@/lib/site/pages";
import { jsonLdScript } from "@/lib/site/seo";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { UpdatesSignup } from "../updates-signup";

/**
 * One post (PLAT-682), on the brand-blog post template (Pavilion BlogPostTemplate, Business Rocket
 * article): back link, category and meta row, byline, H1, excerpt, featured image, body, author box
 * and next links, plus BlogPosting, BreadcrumbList and FAQPage JSON-LD. Every referral link in the
 * body carries the short note right after it.
 */
export function BlogPostView({ post }: { post: RcgBlogPost }) {
  const pillar = postPillar(post);
  const hub = pillar === "ugc" ? HUB_PAGES.ugc : pillar === "ai-jobs" ? HUB_PAGES.aiTraining : HUB_PAGES.stack;
  return (
    <div className="shell shell-wide">
      <SiteHeader blogLive />
      <main>
        <article className="post">
          <header className="post-header">
            <p className="post-back">
              <Link href="/blog">← All posts</Link>
            </p>
            <p className="post-meta">
              {post.category ? <span className="post-category">{post.category}</span> : null}
              <span>
                <time dateTime={post.date.slice(0, 10)}>{formatPostDate(post.date)}</time>
                {post.dateModified ? (
                  <>
                    {" "}· Updated <time dateTime={post.dateModified.slice(0, 10)}>{formatPostDate(post.dateModified)}</time>
                  </>
                ) : null}{" "}
                · {post.minutes} min read
              </span>
            </p>
            <h1 className="hero-title">{post.seo?.h1 || post.title}</h1>
            <p className="post-byline">
              By <Link href="/about">Rob Gregory</Link>
            </p>
            {post.excerpt ? <p className="lede">{post.excerpt}</p> : null}
            {post.featuredImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="post-hero" src={post.featuredImage} alt={post.featuredImageAlt || ""} width={1200} height={630} />
            ) : null}
          </header>
          <div className="post-body" dangerouslySetInnerHTML={{ __html: renderPostBody(post.bodyMarkdown) }} />
          <aside className="post-author" aria-label="About the author">
            <p className="post-author-name">Rob Gregory</p>
            <p>
              I do AI training work myself and I am documenting my own start in paid UGC work. I write
              these guides from what I learn. <Link href="/about">More about me</Link>
            </p>
          </aside>
        </article>
        <UpdatesSignup source="blog_post" heading="Get my next guide by email" />
        <nav className="post-next" aria-label="More">
          <Link className="button button-secondary" href={hub.path}>
            {hub.nav}
          </Link>
          <Link className="button button-secondary" href="/blog">
            All posts
          </Link>
        </nav>
      </main>
      <SiteFooter blogLive signup={false} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(blogPostJsonLd(post)) }} />
    </div>
  );
}
