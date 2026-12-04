import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgEmptyDesk } from "@/components/staff/mirror/empty-desk";
import { rcgShell } from "@/lib/staff/desks";
import { RCG_MIRROR_DESKS } from "@/lib/staff/mirror-desks";

export const dynamic = "force-dynamic";
export const metadata = { title: "Website chat" };

/** Website chat (PLAT-871 line 10c): the desk the other brands have, with nothing behind it on RCG. It says so. */
export default function Page() {
  const pages = new Set(rcgShell().desks.flatMap((d) => d.pages.map((p) => p.href)));
  return (
    <DeskFrame deskId="chat" label="Website chat" connecting={false}>
      <RcgEmptyDesk desk={RCG_MIRROR_DESKS.chat} on={(href) => pages.has(href)} />
    </DeskFrame>
  );
}
