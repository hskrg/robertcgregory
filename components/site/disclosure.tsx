import Link from "next/link";
import { SHORT_DISCLOSURE, SITE_DISCLOSURE } from "@/lib/site/copy";

/**
 * PLAT-674: the one disclosure component.
 * - "link": the short line right under a referral link (platform rows, Apply buttons).
 * - "short": the homepage line, with a link to the full rule.
 * - "footer": the site-wide summary at the bottom of every page.
 * - "page": a page's long disclosure, shown once at the top (/find-projects).
 */
export function Disclosure({ kind, text }: { kind: "link" | "short" | "footer" | "page"; text?: string }) {
  if (kind === "link") return <p className="cta-disclosure">{text}</p>;
  if (kind === "page") return <p className="expectation roles-disclosure">{text}</p>;
  if (kind === "short")
    return (
      <p className="short-disclosure">
        {text || SHORT_DISCLOSURE} <Link href="/about#disclosure">Full disclosure</Link>
      </p>
    );
  return <p className="footer-disclosure">{text || SITE_DISCLOSURE}</p>;
}
