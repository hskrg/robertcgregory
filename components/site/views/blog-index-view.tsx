import Link from "next/link";
import { formatPostDate } from "@/lib/blog/format";
import { postPillar } from "@/lib/site/pages";
import { CATEGORY_LABEL, type PlatformCategory } from "@/lib/site/platforms";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

const TABS: { key: PlatformCategory | null; label: string; href: string }[] = [
  { key: null, label: "All posts", href: "/blog" },
  { key: "ai-jobs", label: CATEGORY_LABEL["ai-jobs"], href: "/blog?pillar=ai-jobs" },
  { key: "ugc", label: CATEGORY_LABEL.ugc, href: "/blog?pillar=ugc" },
];

type Props = { posts: RcgBlogPost[]; pillar: PlatformCategory | null };

/** robertcgregory.com/blog (PLAT-551, restyled in PLAT-553): live posts, filterable by pillar. */
export function BlogIndexView({ posts, pillar }: Props) {
  const shown = pillar ? posts.filter((p) => postPillar(p) === pillar) : posts;
  return (
    <div className="shell">
      <SiteHeader blogLive={posts.length > 0} />
      <main>
        <h1 className="hero-title">Blog</h1>
        <p className="lede">
          Guides on AI data-training and UGC creator project work: what the roles are, how to land
          one, and what to expect.
        </p>
        {posts.length ? (
          <nav className="tabs" aria-label="Filter posts">
            {TABS.map((t) => (
              <Link key={t.href} href={t.href} aria-current={t.key === pillar ? "page" : undefined}>
                {t.label}
              </Link>
            ))}
          </nav>
        ) : null}
        {shown.length ? (
          <ul className="post-list">
            {shown.map((p) => (
              <li key={p.id}>
                <p className="post-meta">
                  {formatPostDate(p.date)} · {p.minutes} min read
                </p>
                <h2>
                  <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                </h2>
                <p>{p.excerpt}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="bio">No posts yet.</p>
        )}
      </main>
      <SiteFooter blogLive={posts.length > 0} />
    </div>
  );
}
