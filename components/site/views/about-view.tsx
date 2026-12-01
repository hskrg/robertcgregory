import Link from "next/link";
import { VETTING_RULES } from "@/lib/site/copy";
import { CONTACT_EMAIL, HUB_PAGES, type ChromeProps } from "@/lib/site/pages";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

/**
 * /about: the full bio (Home no longer repeats it, PLAT-674), how I pick platforms (moved here from
 * /platforms), the one full referral disclosure (PLAT-685: each point once, the footer links here)
 * and contact, with real button styling and 44px targets.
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

        {/* PLAT-685: the one full disclosure. The footer and every referral note link here. */}
        <section className="hub-section" id="disclosure">
          <h2>Referral disclosure</h2>
          <dl className="disclosure-list">
            <div>
              <dt>Which links</dt>
              <dd>
                Links that start with robertcgregory.com/go/, and the Apply links on Find projects,
                are my referral links. Each one has a short note right next to it.
              </dd>
            </div>
            <div>
              <dt>What I may get</dt>
              <dd>If you join a platform through one, I may earn a referral bonus.</dd>
            </div>
            <div>
              <dt>micro1 and Mercor</dt>
              <dd>I am an independent referral partner for both.</dd>
            </div>
            <div>
              <dt>What I do not do</dt>
              <dd>
                I do not work for these platforms and I am not hiring. I cannot influence who they
                accept or what they offer you.
              </dd>
            </div>
          </dl>
        </section>

        <section className="hub-section" id="contact">
          <h2>Contact</h2>
          <p>Questions about a platform or something on this site? Email is the best way to reach me.</p>
          <div className="contact-actions">
            <a className="button" href={`mailto:${CONTACT_EMAIL}`}>
              Email {CONTACT_EMAIL}
            </a>
            <Link className="button button-secondary" href={HUB_PAGES.stack.path}>
              See the platforms I use
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter blogLive={blogLive} />
    </div>
  );
}
