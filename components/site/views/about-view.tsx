import Link from "next/link";
import { ROB_REFERRALS_DISCLOSURE } from "@hskrg/rcg";
import { VETTING_RULES } from "@/lib/site/copy";
import { HUB_PAGES, type ChromeProps } from "@/lib/site/pages";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

/**
 * /about: the full bio (Home no longer repeats it, PLAT-674), how I pick platforms (moved here from
 * /platforms), the referral disclosure and contact.
 */
export function AboutView({ blogLive = false }: ChromeProps = {}) {
  const page = HUB_PAGES.about;
  return (
    <div className="shell">
      <SiteHeader blogLive={blogLive} />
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
          <h2>How I pick platforms</h2>
          <p>
            I list a platform only after I have joined or applied to it myself. Pay, payout and
            screening details appear only once I have confirmed them on the platform&apos;s own
            page.
          </p>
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
      <SiteFooter blogLive={blogLive} />
    </div>
  );
}
