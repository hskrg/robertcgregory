import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSeoDesk } from "@/components/staff/desks/seo-desk";
import { rcgQuery } from "@/lib/staff/data/db";
import { seoThroughBr } from "@/lib/staff/seo/br-google";
import { seoConnectMissing } from "@/lib/staff/seo/google";
import { getSeoRow, seoReadiness } from "@/lib/staff/seo/store";

export const dynamic = "force-dynamic";

/**
 * SEO (PLAT-862 + PLAT-802): the full shared SEO desk for robertcgregory.com. Safe before the
 * table exists: the page says what is missing and still shows the read-only site check.
 */
export default async function SeoPage() {
  const q = rcgQuery();
  const state = await seoReadiness(q);
  // The site check sits on top until a crawl is saved; after that the On-page tab carries it.
  const crawled = state.ready && q ? await getSeoRow(q).then((r) => Boolean(r.auditReport)).catch(() => false) : false;
  return (
    <DeskFrame deskId="seo" label="SEO" connecting={false}>
      <RcgSeoDesk ready={state.ready} missing={state.missing} connectMissing={seoConnectMissing(process.env)} showSiteCheck={!crawled} throughBr={seoThroughBr(process.env)} />
    </DeskFrame>
  );
}
