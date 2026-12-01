import Image from "next/image";
import Link from "next/link";
import { navLinks, type ChromeProps } from "@/lib/site/pages";

/**
 * The robertcgregory.com header: crest and name, plus the 6-item nav (PLAT-667). Blog is left out
 * until a post is live. On the homepage the name in the lockup is the page's one H1 (PLAT-647).
 * On phones the nav drops to its own full-width row of large tap targets (globals.css).
 */
export function SiteHeader({ home = false, blogLive = false }: { home?: boolean } & ChromeProps) {
  return (
    <header className="site-header">
      {home ? (
        <div className="site-home">
          <Image className="crest" src="/mark-512.png" alt="RG crest" width={52} height={52} priority />
          <h1 className="brand-name">Rob Gregory</h1>
        </div>
      ) : (
        <Link href="/" className="site-home" aria-label="Rob Gregory home">
          <Image className="crest" src="/mark-512.png" alt="RG crest" width={52} height={52} priority />
          <span className="brand-name">Rob Gregory</span>
        </Link>
      )}
      <nav className="site-nav" aria-label="Site">
        {navLinks(blogLive).map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
