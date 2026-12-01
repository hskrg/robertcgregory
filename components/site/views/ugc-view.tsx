import Link from "next/link";
import { UGC_PORTFOLIO_CHECKLIST } from "@/lib/site/copy";
import { FIND_PROJECTS_PATH, HUB_PAGES, type ChromeProps } from "@/lib/site/pages";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { Checklist } from "../checklist";
import { PostLinks } from "../post-links";
import { ProjectNotice } from "../project-notice";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

type Props = { posts: Pick<RcgBlogPost, "id" | "slug" | "title" | "date" | "excerpt">[] } & ChromeProps;

/** /ugc-work (PLAT-686, was /ugc): the UGC pillar. The creator app cards live on /platforms only (PLAT-672). */
export function UgcView({ posts, blogLive = false }: Props) {
  const page = HUB_PAGES.ugc;
  return (
    <div className="shell shell-wide">
      <SiteHeader blogLive={blogLive} />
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
          <ProjectNotice />
        </section>

        <section className="hub-section">
          <h2>Where to start</h2>
          <p>
            I keep the creator apps I use, with notes and referral links, on one page, and the open
            projects I have checked on another.
          </p>
          <p className="next-step">
            <Link className="button button-secondary" href="/platforms?category=ugc">
              Compare the UGC creator apps
            </Link>{" "}
            <Link className="button button-secondary" href={`${FIND_PROJECTS_PATH}?type=ugc`}>
              Find UGC projects
            </Link>
          </p>
        </section>

        <section className="hub-section">
          <h2>Portfolio and brief checklist</h2>
          <Checklist items={UGC_PORTFOLIO_CHECKLIST} />
        </section>

        <PostLinks posts={posts} heading="Guides on UGC work" />
      </main>
      <SiteFooter blogLive={blogLive} />
    </div>
  );
}
