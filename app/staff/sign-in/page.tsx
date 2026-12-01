import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { RcgSignInScreen } from "@/components/staff/rcg-sign-in-screen";
import { staffAccess } from "@/lib/staff/access";
import { SESSION_COOKIE } from "@/lib/staff/session";
import { RCG_SIGN_IN_FACE } from "@/lib/staff/rcg-brand";
import { rcgReturnTo, rcgSignInView } from "@/lib/staff/sign-in-copy";

export const dynamic = "force-dynamic";

/** PLAT-648: one way in, "Continue with HSKRG Staff" (HSKRG brand handoff). No password, no Google. */
export default async function StaffSignInPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string; error?: string; expired?: string }>;
}) {
  const params = await searchParams;
  const returnTo = rcgReturnTo(params.returnTo);
  const jar = await cookies();
  if (staffAccess(jar.get(SESSION_COOKIE)?.value).kind === "ok") redirect(returnTo);
  return <RcgSignInScreen brand={RCG_SIGN_IN_FACE} view={rcgSignInView(returnTo, params.error)} expired={params.expired === "1"} />;
}
