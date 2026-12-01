import Link from "next/link";
import { footerLinks, type ChromeProps } from "@/lib/site/pages";
import { Disclosure } from "./disclosure";

/**
 * Every public page ends with the nav links, Full disclosure and Contact (PLAT-671), then the plain
 * referral disclosure (PLAT-553).
 */
export function SiteFooter({ blogLive = false }: ChromeProps) {
  return (
    <footer className="site-footer">
      <nav className="footer-nav" aria-label="Footer">
        {footerLinks(blogLive).map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </nav>
      <Disclosure kind="footer" />
      <p>© {new Date().getFullYear()} Rob Gregory</p>
    </footer>
  );
}
