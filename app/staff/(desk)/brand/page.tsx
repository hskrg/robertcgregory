import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgBrandDesk } from "@/components/staff/desks/brand-desk";

export const dynamic = "force-dynamic";

export default function BrandKitPage() {
  return (
    <DeskFrame deskId="brand" label="Brand kit" api="brand">
      <RcgBrandDesk />
    </DeskFrame>
  );
}
