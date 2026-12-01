import Link from "next/link";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { formatPostDate } from "@/lib/blog/format";

/** A short list of blog posts (homepage, hub pages). Renders nothing when there are none. */
export function PostLinks({ posts, heading }: { posts: Pick<RcgBlogPost, "id" | "slug" | "title" | "date" | "excerpt">[]; heading: string }) {
  if (!posts.length) return null;
  return (
    <section className="hub-section">
      <h2>{heading}</h2>
      <ul className="post-list">
        {posts.map((p) => (
          <li key={p.id}>
            <p className="post-meta">{formatPostDate(p.date)}</p>
            <h3>
              <Link href={`/blog/${p.slug}`}>{p.title}</Link>
            </h3>
            <p>{p.excerpt}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
