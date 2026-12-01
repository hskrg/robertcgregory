import Link from "next/link";
import { ROB_REFERRALS_DISCLOSURE } from "@hskrg/rcg";
import { VETTING_RULES } from "@/lib/site/copy";
import { HUB_PAGES } from "@/lib/site/pages";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

/** /about: full bio, how platforms get listed, and the referral disclosure. */
export function AboutView() {
  const page = HUB_PAGES.about;
  return (
    <div className="shell">
      <SiteHeader />
      <main className="about-main">
        <h1 className="hero-title">{page.h1}</h1>
        <p className="role">Founder</p>
        <p className="bio">
          I spent more than ten years at GoDaddy and Media Temple, including as VP of Customer
          Support. Now I run HSKRG and Business Rocket.
        </p>
        <p>
          I also do AI training work myself, a few hours a day, and I am documenting my own start
          in paid UGC creator work. This site shares what I learn about both: what the roles are,
          how to land a project, how to do well once you are in, and what to expect.
        </p>

        <section className="hub-section" id="vetting">
          <h2>How I vet platforms</h2>
          <ul className="checklist">
            {VETTING_RULES.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section className="hub-section" id="disclosure">
          <h2>Referral disclosure</h2>
          <p>
            Links that start with robertcgregory.com/go/ are referral links. If you join a platform
            through one, I may earn a referral bonus. I do not work for these platforms and cannot
            influence who they accept or what they offer you.
          </p>
          <ul className="disclosure-groups">
            <li>
              <strong>micro1 and Mercor:</strong> {ROB_REFERRALS_DISCLOSURE}
            </li>
            <li>
              <strong>SideShift and Launchpoint:</strong> creator app referral links, covered by
              the rule above.
            </li>
          </ul>
        </section>

        <section className="hub-section" id="contact">
          <h2>Contact</h2>
          <div className="triage">
            <a className="button button-secondary" href="mailto:rob@robertcgregory.com">
              Email rob@robertcgregory.com
            </a>
            <Link className="button" href={HUB_PAGES.stack.path}>
              See the platforms I use
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
