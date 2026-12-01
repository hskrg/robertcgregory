import Link from "next/link";
import { HUB_PAGES } from "@/lib/site/pages";
import { activePlatforms, CATEGORY_LABEL, type PlatformCategory } from "@/lib/site/platforms";
import { PlatformList } from "../platform-list";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

const TABS: { key: PlatformCategory | null; label: string; href: string }[] = [
  { key: null, label: "All platforms", href: "/stack" },
  { key: "ai-jobs", label: CATEGORY_LABEL["ai-jobs"], href: "/stack?category=ai-jobs" },
  { key: "ugc", label: CATEGORY_LABEL.ugc, href: "/stack?category=ugc" },
];

/** /stack: every active platform, filterable by category (?category=ai-jobs or ?category=ugc). */
export function StackView({ category }: { category: PlatformCategory | null }) {
  const page = HUB_PAGES.stack;
  return (
    <div className="shell shell-wide">
      <SiteHeader />
      <main>
        <h1 className="hero-title">{page.h1}</h1>
        <p className="lede">
          The AI data-training and UGC creator platforms I use, in one place. Each link is a
          referral link and says so right next to it.
        </p>
        <aside className="note-box" aria-label="How I pick platforms">
          <h2>How I pick platforms</h2>
          <p>
            I list a platform only after I have joined or applied to it myself. Pay, payout and
            screening details appear only once I have confirmed them on the platform&apos;s own
            page. <Link href="/about#vetting">How I vet platforms</Link>
          </p>
        </aside>
        <nav className="tabs" aria-label="Filter platforms">
          {TABS.map((t) => (
            <Link key={t.href} href={t.href} aria-current={t.key === category ? "page" : undefined}>
              {t.label}
            </Link>
          ))}
        </nav>
        <PlatformList platforms={activePlatforms(category || undefined)} showCategory={!category} />
      </main>
      <SiteFooter />
    </div>
  );
}
