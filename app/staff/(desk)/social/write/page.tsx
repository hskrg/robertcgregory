import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSocialWrite } from "@/components/staff/social/write-form";
import { rcgDbConfigured } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

/** RCG Write (PLAT-577 R5, PLAT-581 link choices and YouTube title). ?post=<id> edits a draft. */
export default async function SocialWritePage({ searchParams }: { searchParams: Promise<{ post?: string }> }) {
  const { post } = await searchParams;
  const connected = rcgDbConfigured();
  return (
    <DeskFrame deskId="social" label="Social: Write" api="social" connecting={!connected}>
      {connected ? <RcgSocialWrite postId={post || undefined} /> : null}
    </DeskFrame>
  );
}
