import Link from "next/link";
import { AI_SCREENING_CHECKLIST, PROJECT_EXPECTATIONS } from "@/lib/site/copy";
import { HUB_PAGES } from "@/lib/site/pages";
import { activePlatforms } from "@/lib/site/platforms";
import type { RcgBlogPost } from "@/lib/staff/data/blog";
import { Checklist } from "../checklist";
import { PlatformList } from "../platform-list";
import { PostLinks } from "../post-links";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

type Props = { posts: Pick<RcgBlogPost, "id" | "slug" | "title" | "date" | "excerpt">[] };

/** /ai-jobs: the AI data-training pillar. */
export function AiJobsView({ posts }: Props) {
  const page = HUB_PAGES.aiJobs;
  return (
    <div className="shell shell-wide">
      <SiteHeader />
      <main>
        <h1 className="hero-title">{page.h1}</h1>
        <p className="lede">
          AI companies need people to write, check and rate the examples their models learn from.
          That work is often called data annotation or AI training. I do some of it myself, a few
          hours a day.
        </p>

        <section className="hub-section">
          <h2>How AI training roles work</h2>
          <p>
            Most roles are short-term, remote contract projects. You might rate model answers,
            write example prompts and responses, or check work in your own field, such as code,
            law, medicine or finance. Some projects start with an AI interview. Some pay hourly and
            some pay per task. Each listing states its own terms, so read it before you apply.
          </p>
          <p className="expectation">{PROJECT_EXPECTATIONS}</p>
        </section>

        <section className="hub-section">
          <h2>Platforms I use for AI training work</h2>
          <PlatformList platforms={activePlatforms("ai-jobs")} />
        </section>

        <section className="hub-section">
          <h2>How to prepare for an AI-led screening</h2>
          <Checklist items={AI_SCREENING_CHECKLIST} />
          <p className="next-step">
            <Link className="button button-secondary" href="/platforms?category=ai-jobs">
              Compare the AI training platforms
            </Link>
          </p>
        </section>

        <PostLinks posts={posts} heading="Guides on AI training work" />
      </main>
      <SiteFooter />
    </div>
  );
}
