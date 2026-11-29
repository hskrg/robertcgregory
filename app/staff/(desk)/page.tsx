import { buildStaffShell } from "@hskrg/staff-app";
import { StaffHome } from "@hskrg/staff-app/home";
import { RCG_STAFF } from "@/lib/staff/rcg-brand";

export const dynamic = "force-dynamic";

export default function StaffHomePage() {
  // The layout already checked the owner session; RCG Staff viewers are always owners.
  const model = buildStaffShell(RCG_STAFF, { owner: true });
  return <StaffHome model={model} lead={"RCG Staff for robertcgregory.com.\nThe desks move here from hskrg.com one by one."} />;
}
