import type { Metadata } from "next";
import { FindProjectsView } from "@/components/site/views/find-projects-view";
import { livePosts } from "@/lib/blog/public";
import { ROLES_PAGE } from "@/lib/roles/copy";
import { liveRoles, parseRoleFilters } from "@/lib/roles/public";
import { absoluteUrl } from "@/lib/site/pages";

export const dynamic = "force-dynamic";

/**
 * PLAT-669 metadata. The page is a nav item with its own intro, disclosure and notice, so it is
 * indexable and in the sitemap even while it shows "No open projects right now" (PLAT-676).
 */
export async function generateMetadata(): Promise<Metadata> {
  const url = absoluteUrl(ROLES_PAGE.path);
  return {
    title: { absolute: ROLES_PAGE.title },
    description: ROLES_PAGE.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "Rob Gregory", title: ROLES_PAGE.title, description: ROLES_PAGE.description, images: [{ url: "/og.png", width: 1024, height: 1024, alt: "RG crest" }] },
    twitter: { card: "summary", title: ROLES_PAGE.title, description: ROLES_PAGE.description, images: ["/og.png"] },
  };
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** robertcgregory.com/find-projects (PLAT-669, was /roles): roles Rob approved in RCG Staff, with his referral links. */
export default async function FindProjectsPage({ searchParams }: Props) {
  const [roles, posts, sp] = await Promise.all([liveRoles(), livePosts(), searchParams]);
  return <FindProjectsView roles={roles} filters={parseRoleFilters(sp)} blogLive={posts.length > 0} />;
}
