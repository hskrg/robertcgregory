import Link from "next/link";
import { CONTACT_EMAIL, footerLinks, type ChromeProps } from "@/lib/site/pages";
import { Disclosure } from "./disclosure";
import { UpdatesSignup } from "./updates-signup";

/**
 * PLAT-681: the site-wide footer on every public page. A tinted cream band with a gold rule, in
 * five parts: the name, the six page links (Blog always listed, so /blog stays reachable while the
 * header hides it, PLAT-682), Contact (email; the phone stays on home, PLAT-680) and the short
 * referral and non-affiliation disclosure with its "Full disclosure" link, and (PLAT-871) the
 * "Get my updates" sign-up, left out on the blog pages, which show their own. The full rule lives once,
 * on /about#disclosure. Stacks to one column on phones.
 */
export function SiteFooter({ signup = true }: ChromeProps = {}) {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <p className="footer-name">Rob Gregory</p>
          <p className="footer-tagline">Plain guides to AI training and UGC project work.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <h2 className="footer-heading">Pages</h2>
          <ul>
            {footerLinks().map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <section className="footer-contact" aria-labelledby="footer-contact-heading" id="footer-contact">
          <h2 className="footer-heading" id="footer-contact-heading">
            Contact
          </h2>
          <p>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <p>
            <Link href="/about#contact">More ways to reach me</Link>
          </p>
        </section>
      </div>
      {signup ? (
        <div className="footer-signup">
          <UpdatesSignup source="site_footer" />
        </div>
      ) : null}
      <Disclosure kind="footer" />
      <p className="footer-copy">© {new Date().getFullYear()} Rob Gregory</p>
    </footer>
  );
}
