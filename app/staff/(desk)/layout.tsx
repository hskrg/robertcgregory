import { Suspense } from "react";
import { RcgStaffChrome } from "@/components/staff/rcg-staff-chrome";
import { RcgAlertBanner } from "@/components/staff/notifications/alerts";
import { rcgQuery } from "@/lib/staff/data/db";
import { rcgBannerState } from "@/lib/staff/notifications-api";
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
  const modules = [...rcgStaffModules()];
  // PLAT-871 line 6: the Staff-wide alert banner (open, unmuted alerts), when Health is on.
  const alerts = modules.includes("staff.health") ? await rcgBannerState(rcgQuery()) : null;
  return (
    <Suspense>
      <RcgStaffChrome
        person={access.email}
        brands={holdcoBrandSwitcherItems()}
        modules={modules}
        banner={alerts?.text ? <RcgAlertBanner text={alerts.text} open={alerts.open} muted={alerts.muted} /> : undefined}
      >
        {children}
      </RcgStaffChrome>
    </Suspense>
  );
}
