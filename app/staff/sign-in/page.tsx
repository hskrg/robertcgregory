import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { safeReturnTo, signInHeading } from "@hskrg/contracts";
import { SignInScreen } from "@hskrg/sign-in";
import { staffAccess } from "@/lib/staff/access";
import { SESSION_COOKIE } from "@/lib/staff/session";
import { RCG_SIGN_IN_BRAND, RCG_SIGN_IN_FACE } from "@/lib/staff/rcg-brand";
import { signInNotice } from "@/lib/staff/sign-in-copy";

export const dynamic = "force-dynamic";

export default async function StaffSignInPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string; error?: string; expired?: string }>;
}) {
  const params = await searchParams;
  const returnTo = safeReturnTo(params.returnTo, "/staff");
  const jar = await cookies();
  if (staffAccess(jar.get(SESSION_COOKIE)?.value).kind === "ok") redirect(returnTo);
  return (
    <SignInScreen
      brand={RCG_SIGN_IN_FACE}
      heading={signInHeading(RCG_SIGN_IN_BRAND, "staff")}
      lede={"Owners only.\nSign in with your Google account."}
      action="/api/staff/auth/password"
      googleAction={`/api/staff/auth/google/start?returnTo=${encodeURIComponent(returnTo)}`}
      forgotHref="/staff/sign-in?error=password"
      returnTo={returnTo}
      expired={params.expired === "1"}
      failed={params.error === "failed"}
      notice={signInNotice(params.error)}
    />
  );
}
