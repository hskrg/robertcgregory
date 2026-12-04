import Link from "next/link";
import { formatPostDate } from "@/lib/blog/format";
import { blogIndexJsonLd } from "@/lib/blog/template";
import { HUB_PAGES, postPillar } from "@/lib/site/pages";
import { CATEGORY_LABEL, type PlatformCategory } from "@/lib/site/platforms";
import { jsonLdScript } from "@/lib/site/seo";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { UpdatesSignup } from "../updates-signup";

const TABS: { key: PlatformCategory | null; label: string; href: string }[] = [
  { key: null, label: "All posts", href: "/blog" },
  { key: "ai-jobs", label: CATEGORY_LABEL["ai-jobs"], href: "/blog?pillar=ai-jobs" },
  { key: "ugc", label: CATEGORY_LABEL.ugc, href: "/blog?pillar=ugc" },
];

/** PLAT-682 empty state (Gemini copy, kept plain). */
export const BLOG_EMPTY_HEADING = "The first guides are coming";
export const BLOG_EMPTY_TEXT = "The first guides are coming: AI data-training screenings, UGC briefs, and contract and pacing realities.";

type Props = { posts: RcgBlogPost[]; pillar: PlatformCategory | null };

type CardPost = Pick<RcgBlogPost, "slug" | "title" | "date" | "minutes" | "excerpt" | "category" | "featuredImage" | "featuredImageAlt">;

/** The category pill, then date and read time (the brand-blog meta row). */
function PostMeta({ post, featured = false }: { post: CardPost; featured?: boolean }) {
  return (
    <p className="post-meta">
      {post.category ? <span className="post-category">{post.category}</span> : null}
      <span>
        {featured ? "Featured · " : ""}
        <time dateTime={post.date.slice(0, 10)}>{formatPostDate(post.date)}</time> · {post.minutes} min read
      </span>
    </p>
  );
}

/**
 * robertcgregory.com/blog (PLAT-682): the brand-blog index (Business Rocket and Pavilion) in the
 * cream editorial skin: hero with eyebrow, H1 and lede; pillar tabs; one featured post, then a
 * two-up grid; Blog + ItemList JSON-LD. Empty: the plain "first guides are coming" note with the
 * hub links. Blog stays out of the header nav until a post is live (PLAT-667); the footer lists it.
 */
export function BlogIndexView({ posts, pillar }: Props) {
  const shown = pillar ? posts.filter((p) => postPillar(p) === pillar) : posts;
  const [featured, ...rest] = shown;
  return (
    <div className="shell shell-wide">
      <SiteHeader blogLive={posts.length > 0} />
      <main className="blog-main">
        <header className="blog-hero">
          <p className="eyebrow">Guides</p>
          <h1 className="hero-title">Blog</h1>
          <p className="lede">
            Guides on AI data-training and UGC project work: what the roles are, how to land one,
            and what to expect.
          </p>
        </header>
        {posts.length ? (
          <nav className="tabs" aria-label="Filter posts">
            {TABS.map((t) => (
              <Link key={t.href} href={t.href} aria-current={t.key === pillar ? "page" : undefined}>
                {t.label}
              </Link>
            ))}
          </nav>
        ) : null}
        {featured ? (
          <>
            <article className="blog-featured">
              {featured.featuredImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="blog-featured-image" src={featured.featuredImage} alt={featured.featuredImageAlt || ""} width={1200} height={630} />
              ) : null}
              <div className="blog-featured-body">
                <PostMeta post={featured} featured />
                <h2>
                  <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                </h2>
                <p>{featured.excerpt}</p>
              </div>
            </article>
            {rest.length ? (
              <ul className="blog-grid">
                {rest.map((p) => (
                  <li key={p.id} className="blog-card">
                    <PostMeta post={p} />
                    <h2>
                      <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                    </h2>
                    <p>{p.excerpt}</p>
                  </li>
                ))}
              </ul>
            ) : null}
          </>
        ) : posts.length ? (
          <p className="bio">No posts in this topic yet.</p>
        ) : (
          <section className="empty-state blog-empty" data-empty="blog">
            <h2>{BLOG_EMPTY_HEADING}</h2>
            <p className="bio">{BLOG_EMPTY_TEXT}</p>
            <p className="empty-actions">
              <Link className="button button-secondary" href={HUB_PAGES.aiTraining.path}>
                {HUB_PAGES.aiTraining.nav}
              </Link>
              <Link className="button button-secondary" href={HUB_PAGES.ugc.path}>
                {HUB_PAGES.ugc.nav}
              </Link>
              <Link className="button button-secondary" href={HUB_PAGES.stack.path}>
                {HUB_PAGES.stack.nav}
              </Link>
            </p>
          </section>
        )}
        <UpdatesSignup source="blog_index" heading="Get my updates by email" />
      </main>
      <SiteFooter blogLive={posts.length > 0} signup={false} />
      {posts.length ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(blogIndexJsonLd(shown)) }} /> : null}
    </div>
  );
}
