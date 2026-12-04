import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgCompetitorsPanel } from "@/components/staff/social/competitors-panel";
import { rcgQuery } from "@/lib/staff/data/db";
import { competitorsReadiness, listCompetitors } from "@/lib/staff/social-extras/competitors";

export const dynamic = "force-dynamic";
export const metadata = { title: "Social: Competitors" };

/** RCG Social Competitors (PLAT-871 line 10): Business Rocket's notes-only watchlist on RCG's database. */
export default async function SocialCompetitorsPage() {
  const q = rcgQuery();
  const readiness = await competitorsReadiness(q);
  const competitors = readiness.ready && q ? await listCompetitors(q).catch(() => []) : [];
  return (
    <DeskFrame deskId="social" label="Social: Competitors" connecting={false}>
      <RcgCompetitorsPanel initial={{ ...readiness, competitors }} />
    </DeskFrame>
  );
}
