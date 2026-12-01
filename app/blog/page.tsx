import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { formatPostDate, livePosts } from "@/lib/blog/public";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description: "Rob Gregory on UGC creator roles and AI data-training project work: what they are, how hiring works, and what to expect.",
  alternates: { canonical: "/blog" },
};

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
