import Image from "next/image";
import Link from "next/link";

/** The robertcgregory.com header for inner pages: crest and name link home, plus the Blog link. */
export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="site-home" aria-label="Rob Gregory home">
        <Image className="crest" src="/mark-512.png" alt="RG crest" width={52} height={52} priority />
        <span className="brand-name">Rob Gregory</span>
      </Link>
      <nav className="site-nav" aria-label="Site">
        <Link href="/blog">Blog</Link>
      </nav>
    </header>
  );
}
