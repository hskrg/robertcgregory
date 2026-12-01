import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/site/pages";

/** The robertcgregory.com header: crest and name link home, plus the hub nav (PLAT-553). */
export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="site-home" aria-label="Rob Gregory home">
        <Image className="crest" src="/mark-512.png" alt="RG crest" width={52} height={52} priority />
        <span className="brand-name">Rob Gregory</span>
      </Link>
      <nav className="site-nav" aria-label="Site">
        {NAV_LINKS.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
