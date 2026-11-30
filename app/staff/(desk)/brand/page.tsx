import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgBrandDesk } from "@/components/staff/desks/brand-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/** RCG Brand kit (PLAT-554): hand entry, uploads and Approve, workspace rob-referrals only. */
export default function BrandKitPage() {
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="brand" label="Brand kit" api="brand" connecting={!connected}>
      {connected ? <RcgBrandDesk /> : null}
    </DeskFrame>
  );
}
