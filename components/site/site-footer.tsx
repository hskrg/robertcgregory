import Link from "next/link";
import { SITE_DISCLOSURE } from "@/lib/site/copy";

/** Every public page ends with the plain referral disclosure (PLAT-553). */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p className="footer-disclosure">
        {SITE_DISCLOSURE} <Link href="/about#disclosure">Full disclosure</Link>
      </p>
      <p>© {new Date().getFullYear()} Rob Gregory</p>
    </footer>
  );
}
