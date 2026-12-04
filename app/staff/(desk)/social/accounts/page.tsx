import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

/**
 * PLAT-871 line 10: Accounts is the first half of Settings now, like Business Rocket. Old links
 * (bookmarks, Help, the hskrg.com Connect callback) land on Settings with their query kept.
 */
export default async function SocialAccountsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(await searchParams)) for (const one of Array.isArray(v) ? v : v === undefined ? [] : [v]) qs.append(k, one);
  const tail = qs.toString();
  redirect(`/staff/social/settings${tail ? `?${tail}` : ""}`);
}
