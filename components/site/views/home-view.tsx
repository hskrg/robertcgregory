import Link from "next/link";
import { HOME_POSITIONING } from "@/lib/site/copy";
import { HUB_PAGES } from "@/lib/site/pages";
import { featuredPlatforms } from "@/lib/site/platforms";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { PlatformList } from "../platform-list";
import { PostLinks } from "../post-links";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

type Props = { latest: Pick<RcgBlogPost, "id" | "slug" | "title" | "date" | "excerpt">[] };

/** robertcgregory.com home: the header lockup is the H1 (PLAT-647), then the bio, the hub CTAs, featured platforms and latest posts. */
export function HomeView({ latest }: Props) {
  return (
    <div className="shell shell-wide">
      <SiteHeader home />

      <main>
        <div className="hero">
          <p className="role">Founder, HSKRG and Business Rocket</p>
          <p className="bio">
            I spent more than ten years at GoDaddy and Media Temple, including as VP of Customer
            Support.
          </p>
          <p className="lede">{HOME_POSITIONING}</p>
        </div>
        <nav className="triage" aria-label="Start here">
          <Link className="button" href={HUB_PAGES.aiJobs.path}>
            Explore AI data-training roles
          </Link>
          <Link className="button" href={HUB_PAGES.ugc.path}>
            Explore UGC creator work
          </Link>
          <Link className="button button-secondary" href={HUB_PAGES.stack.path}>
            See every platform I use
          </Link>
        </nav>

        <section className="hub-section">
          <h2>Platforms I use</h2>
          <PlatformList platforms={featuredPlatforms()} showCategory />
        </section>

        <PostLinks posts={latest.slice(0, 3)} heading="Latest guides" />

        <div className="contact">
          <a href="mailto:rob@robertcgregory.com">rob@robertcgregory.com</a>
          <a href="tel:+15716002835">+1 (571) 600-2835</a>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
