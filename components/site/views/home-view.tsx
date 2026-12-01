import Link from "next/link";
import { HOME_POSITIONING } from "@/lib/site/copy";
import { FIND_PROJECTS_PATH, HUB_PAGES, type ChromeProps } from "@/lib/site/pages";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { Disclosure } from "../disclosure";
import { PostLinks } from "../post-links";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

type Props = { latest: Pick<RcgBlogPost, "id" | "slug" | "title" | "date" | "excerpt">[] } & ChromeProps;

/**
 * robertcgregory.com home (PLAT-673): the header lockup is the H1 (PLAT-647), then one hero with the
 * three CTAs that match the nav and the short disclosure. The platform cards live only on
 * /platforms, so the home page has one "Compare platforms" link. The bio lives on /about.
 * Email and phone stay public (PLAT-680, Rob 12/1).
 */
export function HomeView({ latest, blogLive = false }: Props) {
  return (
    <div className="shell shell-wide">
      <SiteHeader home blogLive={blogLive} />

      <main>
        <div className="hero">
          <p className="lede">{HOME_POSITIONING}</p>
          <nav className="triage" aria-label="Start here">
            <Link className="button" href={HUB_PAGES.aiTraining.path}>
              {HUB_PAGES.aiTraining.nav}
            </Link>
            <Link className="button" href={HUB_PAGES.ugc.path}>
              {HUB_PAGES.ugc.nav}
            </Link>
            <Link className="button" href={FIND_PROJECTS_PATH}>
              Find projects
            </Link>
          </nav>
          <Disclosure kind="short" />
        </div>

        <p className="next-step">
          <Link className="button button-secondary" href={HUB_PAGES.stack.path}>
            Compare platforms
          </Link>{" "}
          <Link href={HUB_PAGES.about.path}>About me</Link>
        </p>

        <PostLinks posts={latest.slice(0, 3)} heading="Latest guides" />

        <div className="contact">
          <a href="mailto:rob@robertcgregory.com">rob@robertcgregory.com</a>
          <a href="tel:+15716002835">+1 (571) 600-2835</a>
        </div>
      </main>

      <SiteFooter blogLive={blogLive} />
    </div>
  );
}
