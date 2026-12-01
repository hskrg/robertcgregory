import Link from "next/link";
import { SHORT_DISCLOSURE, SITE_DISCLOSURE } from "@/lib/site/copy";

/**
 * PLAT-674: the one disclosure component.
 * - "link": the short note right under a referral link (cards, Apply buttons).
 * - "short": the homepage line, with a link to the full rule.
 * - "footer": the short referral and non-affiliation line on every page, linking to the full rule
 *   on /about#disclosure (PLAT-681: one full disclosure, on /about).
 * - "page": a page's own disclosure block, shown once at the top (/find-projects).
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
  return (
    <p className="footer-disclosure">
      {text || SITE_DISCLOSURE} <Link href="/about#disclosure">Full disclosure</Link>
    </p>
  );
}
