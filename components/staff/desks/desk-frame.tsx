import { DESK_STEPS } from "@/lib/staff/connecting";
import { rcgDbConfigured } from "@/lib/staff/data/db";
import { deskOn } from "@/lib/staff/desks";
import { ConnectingSoon, ReadOnly } from "./connecting-soon";

/**
 * Server wrapper for one RCG desk page. A desk whose module is off says so (nothing mounts).
 * `api` is the desk API id: with RCG_DATABASE_URL set and reads wired (R2) the banner says
 * read-only; otherwise "Connecting soon". `connecting={false}` shows no banner (Help).
 */
export function DeskFrame({
  deskId,
  label,
  api,
  connecting = true,
  children,
}: {
  deskId: string;
  label: string;
  api?: string;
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
  const step = api ? DESK_STEPS[api] : undefined;
  const live = Boolean(step?.reads) && rcgDbConfigured();
  return (
    <section data-desk={deskId}>
      {!connecting ? null : live && step ? <ReadOnly desk={label} step={step.step} /> : <ConnectingSoon desk={label} />}
      {children}
    </section>
  );
}
