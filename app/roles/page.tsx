import type { Metadata } from "next";
import { RolesView } from "@/components/site/views/roles-view";
import { ROLES_PAGE } from "@/lib/roles/copy";
import { liveRoles, parseRoleFilters } from "@/lib/roles/public";
import { absoluteUrl } from "@/lib/site/pages";

export const dynamic = "force-dynamic";

/** noindex while no role is live, so an empty /roles is never indexed as thin content. */
export async function generateMetadata(): Promise<Metadata> {
  const roles = await liveRoles();
  const url = absoluteUrl(ROLES_PAGE.path);
  return {
    title: ROLES_PAGE.title,
    description: ROLES_PAGE.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "Rob Gregory", title: ROLES_PAGE.title, description: ROLES_PAGE.description, images: [{ url: "/og.png", width: 1024, height: 1024, alt: "RG crest" }] },
    ...(roles.length ? {} : { robots: { index: false, follow: true } }),
  };
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** robertcgregory.com/roles (PLAT-576): roles Rob approved in RCG Staff, with his referral links. */
export default async function RolesPage({ searchParams }: Props) {
  const [roles, sp] = await Promise.all([liveRoles(), searchParams]);
  return <RolesView roles={roles} filters={parseRoleFilters(sp)} />;
}
