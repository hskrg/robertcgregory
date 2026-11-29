import { StaffHome } from "@hskrg/staff-app/home";
import { rcgShell } from "@/lib/staff/desks";

export const dynamic = "force-dynamic";

export default function StaffHomePage() {
  // The layout already checked the owner session; RCG Staff viewers are always owners.
  return (
    <StaffHome
      model={rcgShell()}
      lead={"RCG Staff for robertcgregory.com.\nEach desk connects to RCG data as it moves here from hskrg.com."}
    />
  );
}
