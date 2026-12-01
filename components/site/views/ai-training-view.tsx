import Link from "next/link";
import { AI_SCREENING_CHECKLIST } from "@/lib/site/copy";
import { FIND_PROJECTS_PATH, HUB_PAGES, type ChromeProps } from "@/lib/site/pages";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { Checklist } from "../checklist";
import { PostLinks } from "../post-links";
import { ProjectNotice } from "../project-notice";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

type Props = { posts: Pick<RcgBlogPost, "id" | "slug" | "title" | "date" | "excerpt">[] } & ChromeProps;

/**
 * /ai-training (PLAT-670, was /ai-jobs): the AI data-training pillar. The platform cards live on
 * /platforms only (PLAT-672), so this page links there with ?category=ai-jobs.
 */
export function AiTrainingView({ posts, blogLive = false }: Props) {
  const page = HUB_PAGES.aiTraining;
  return (
    <div className="shell shell-wide">
      <SiteHeader blogLive={blogLive} />
      <main>
        <h1 className="hero-title">{page.h1}</h1>
        <p className="lede">
          AI companies need people to write, check and rate the examples their models learn from.
          That work is often called data annotation or AI training. I do some of it myself, a few
          hours a day.
        </p>

        <section className="hub-section">
          <h2>How AI training projects work</h2>
          <p>
            Most projects are short-term, remote contract work. You might rate model answers,
            write example prompts and responses, or check work in your own field, such as code,
            law, medicine or finance. Some projects start with an AI interview. Some pay hourly and
            some pay per task. Each listing states its own terms, so read it before you apply.
          </p>
          <ProjectNotice />
        </section>

        <section className="hub-section">
          <h2>Where to start</h2>
          <p>
            I keep the platforms I use, with notes and referral links, on one page, and the open
            projects I have checked on another.
          </p>
          <p className="next-step">
            <Link className="button button-secondary" href="/platforms?category=ai-jobs">
              Compare the AI training platforms
            </Link>{" "}
            <Link className="button button-secondary" href={`${FIND_PROJECTS_PATH}?type=data_training`}>
              Find AI training projects
            </Link>
          </p>
        </section>

        <section className="hub-section">
          <h2>How to prepare for an AI-led screening</h2>
          <Checklist items={AI_SCREENING_CHECKLIST} />
        </section>

        <PostLinks posts={posts} heading="Guides on AI training work" />
      </main>
      <SiteFooter blogLive={blogLive} />
    </div>
  );
}
