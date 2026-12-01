import Link from "next/link";
import { PROJECT_EXPECTATIONS, UGC_PORTFOLIO_CHECKLIST } from "@/lib/site/copy";
import { HUB_PAGES } from "@/lib/site/pages";
import { activePlatforms } from "@/lib/site/platforms";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { Checklist } from "../checklist";
import { PlatformList } from "../platform-list";
import { PostLinks } from "../post-links";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

type Props = { posts: Pick<RcgBlogPost, "id" | "slug" | "title" | "date" | "excerpt">[] };

/** /ugc: the UGC creator pillar. */
export function UgcView({ posts }: Props) {
  const page = HUB_PAGES.ugc;
  return (
    <div className="shell shell-wide">
      <SiteHeader />
      <main>
        <h1 className="hero-title">{page.h1}</h1>
        <p className="lede">
          UGC means user-generated content: short, natural videos that brands use in ads and on
          their own channels. I am documenting my own start in paid creator work, so this page
          covers how the apps work, not results.
        </p>

        <section className="hub-section">
          <h2>How UGC creator apps work</h2>
          <p>
            Brands post paid campaigns on creator apps and creators apply. Joining can be free,
            though free accounts may have a daily cap on applications. Each campaign has its own
            brief and its own contract. Some pay a flat fee for a set number of videos, some pay a
            base fee plus a view bonus, and some pay only after a video passes a view minimum.
            Some briefs ask you to post on your own accounts; others only want the video file.
          </p>
          <p className="expectation">{PROJECT_EXPECTATIONS}</p>
        </section>

        <section className="hub-section">
          <h2>Creator apps I use</h2>
          <PlatformList platforms={activePlatforms("ugc")} />
        </section>

        <section className="hub-section">
          <h2>Portfolio and brief checklist</h2>
          <Checklist items={UGC_PORTFOLIO_CHECKLIST} />
          <p className="next-step">
            <Link className="button button-secondary" href="/platforms?category=ugc">
              Compare the UGC creator apps
            </Link>
          </p>
        </section>

        <PostLinks posts={posts} heading="Guides on UGC creator work" />
      </main>
      <SiteFooter />
    </div>
  );
}
