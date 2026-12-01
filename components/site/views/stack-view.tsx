import Link from "next/link";
import { HUB_PAGES } from "@/lib/site/pages";
import { activePlatforms, CATEGORY_LABEL, type PlatformCategory } from "@/lib/site/platforms";
import { PlatformList } from "../platform-list";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

const TABS: { key: PlatformCategory | null; label: string; href: string }[] = [
  { key: null, label: "All platforms", href: "/platforms" },
  { key: "ai-jobs", label: CATEGORY_LABEL["ai-jobs"], href: "/platforms?category=ai-jobs" },
  { key: "ugc", label: CATEGORY_LABEL.ugc, href: "/platforms?category=ugc" },
];

/** /platforms ("Platforms" since PLAT-647): every active platform, filterable by category (?category=ai-jobs or ?category=ugc). */
export function StackView({ category }: { category: PlatformCategory | null }) {
  const page = HUB_PAGES.stack;
  const rows = activePlatforms(category || undefined);
  return (
    <div className="shell shell-wide">
      <SiteHeader />
      <main>
        <h1 className="hero-title">{page.h1}</h1>
        <p className="lede">
          The AI data-training and UGC creator platforms I use, in one place. Filter by track,
          then click through to a platform to see its listings and apply.
        </p>
        <aside className="note-box" aria-label="How I pick platforms">
          <h2>How I pick platforms</h2>
          <p>
            I list a platform only after I have joined or applied to it myself. Pay, payout and
            screening details appear only once I have confirmed them on the platform&apos;s own
            page. <Link href="/about#vetting">How I vet platforms</Link>
          </p>
        </aside>
        <nav className="tabs" aria-label="Filter platforms by track">
          {TABS.map((t) => (
            <Link key={t.href} href={t.href} scroll={false} aria-current={t.key === category ? "page" : undefined}>
              {t.label}
            </Link>
          ))}
        </nav>
        <p className="filter-status" role="status">
          Showing {rows.length} {rows.length === 1 ? "platform" : "platforms"}
          {category ? ` for ${CATEGORY_LABEL[category]}` : ""}.
        </p>
        <PlatformList platforms={rows} showCategory />
      </main>
      <SiteFooter />
    </div>
  );
}
