import Image from "next/image";
import Link from "next/link";
import { HOME_POSITIONING } from "@/lib/site/copy";
import { HUB_PAGES, NAV_LINKS } from "@/lib/site/pages";
import { featuredPlatforms } from "@/lib/site/platforms";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { PlatformList } from "../platform-list";
import { PostLinks } from "../post-links";
import { SiteFooter } from "../site-footer";

type Props = { latest: Pick<RcgBlogPost, "id" | "slug" | "title" | "date" | "excerpt">[] };

/** robertcgregory.com home: the existing bio, then the hub CTAs, featured platforms and latest posts. */
export function HomeView({ latest }: Props) {
  return (
    <div className="shell shell-wide">
      <header className="site-header">
        <Image className="crest" src="/mark-512.png" alt="RG crest" width={52} height={52} priority />
        <p className="brand-name">Rob Gregory</p>
        <nav className="site-nav" aria-label="Site">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </header>

      <main>
        <h1 className="hero-title">Rob Gregory</h1>
        <p className="role">Founder</p>
        <p className="bio">
          More than ten years at GoDaddy and Media Temple, including VP of
          Customer Support. Now runs HSKRG and Business Rocket.
        </p>
        <p className="companies">HSKRG, Business Rocket</p>
        <p className="lede">{HOME_POSITIONING}</p>
        <div className="triage">
          <Link className="button" href={HUB_PAGES.aiJobs.path}>
            Explore AI data-training roles
          </Link>
          <Link className="button" href={HUB_PAGES.ugc.path}>
            Explore UGC creator work
          </Link>
          <Link className="text-link" href={HUB_PAGES.stack.path}>
            See every platform I use
          </Link>
        </div>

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
