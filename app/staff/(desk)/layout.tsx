import { Suspense } from "react";
import { RcgStaffChrome } from "@/components/staff/rcg-staff-chrome";
import { requireStaffPage } from "@/lib/staff/page-gate";
import { holdcoBrandSwitcherItems } from "@/lib/staff/holdco";
import { rcgStaffModules } from "@/lib/staff/rcg-brand";
import "./staff.css";

export const dynamic = "force-dynamic";

export default async function StaffDeskLayout({ children }: { children: React.ReactNode }) {
  const access = await requireStaffPage();
  if (access.kind === "forbidden") {
    return (
      <main id="main-content" style={{ maxWidth: 560, margin: "15vh auto", padding: "0 16px" }}>
        <h1>RCG Staff is owners only</h1>
        <p>
          {access.email} is signed in but is not an RCG Staff owner. <a href="/api/staff/auth/sign-out">Sign out</a>
        </p>
      </main>
    );
  }
  return (
    <Suspense>
      <RcgStaffChrome person={access.email} brands={holdcoBrandSwitcherItems()} modules={[...rcgStaffModules()]}>{children}</RcgStaffChrome>
    </Suspense>
  );
}
