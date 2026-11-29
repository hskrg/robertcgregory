import { buildStaffShell, locateStaffDesk } from "@hskrg/staff-app";
import { RCG_STAFF } from "@/lib/staff/rcg-brand";
import { deskPlaceholder } from "@/lib/staff/placeholder";

export const dynamic = "force-dynamic";

export default async function StaffDeskPage({ params }: { params: Promise<{ desk: string[] }> }) {
  const { desk } = await params;
  const path = `/staff/${desk.join("/")}`;
  const model = buildStaffShell(RCG_STAFF, { owner: true });
  const p = deskPlaceholder(model, path, locateStaffDesk);
  return (
    <section data-desk-placeholder={p.id ?? "unknown"} style={{ padding: "8px 0" }}>
      <h1>{p.title}</h1>
      <p>{p.body}</p>
    </section>
  );
}
