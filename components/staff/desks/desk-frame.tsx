import { deskOn } from "@/lib/staff/desks";
import { ConnectingSoon } from "./connecting-soon";

/**
 * Server wrapper for one RCG desk page. A desk whose module is off says so (nothing mounts).
 * `connecting` shows the Connecting soon banner above the shared desk screen until R2.
 */
export function DeskFrame({
  deskId,
  label,
  connecting = true,
  children,
}: {
  deskId: string;
  label: string;
  connecting?: boolean;
  children?: React.ReactNode;
}) {
  if (!deskOn(deskId)) {
    return (
      <section data-desk-off={deskId}>
        <h1>{label}</h1>
        <p>This desk is turned off for RCG Staff.</p>
      </section>
    );
  }
  return (
    <section data-desk={deskId}>
      {connecting ? <ConnectingSoon desk={label} /> : null}
      {children}
    </section>
  );
}
