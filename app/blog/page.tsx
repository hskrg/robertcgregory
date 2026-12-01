import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { formatPostDate, livePosts } from "@/lib/blog/public";

export const dynamic = "force-dynamic";

/** noindex while no post is live, so an empty /blog is never indexed as thin content. */
export async function generateMetadata(): Promise<Metadata> {
  const posts = await livePosts();
  return {
    title: "Blog",
    description: "Rob Gregory on UGC creator roles and AI data-training project work: what they are, how hiring works, and what to expect.",
    alternates: { canonical: "/blog" },
    ...(posts.length ? {} : { robots: { index: false, follow: true } }),
  };
}

/** robertcgregory.com/blog (PLAT-551): posts published from RCG Staff. */
export default async function BlogIndex() {
  const posts = await livePosts();
  return (
    <div className="shell">
      <SiteHeader />
      <main>
        <h1 className="hero-title">Blog</h1>
        {posts.length ? (
          <ul className="post-list">
            {posts.map((p) => (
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
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Rob Gregory</p>
      </footer>
    </div>
  );
}
