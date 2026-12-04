import { ADS_OFF_LABEL, googleAdsSurface, metaAdsSurface } from "@hskrg/contracts";
import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RCG_WORKSPACE } from "@/lib/staff/data/query";

export const dynamic = "force-dynamic";
export const metadata = { title: "Ads" };

/**
 * Ads (PLAT-871 line 10d): present but off, the way it is on the other company brands. The state
 * comes from the shared @hskrg/contracts ad surfaces (Rob's company brands have Ads off), and the
 * panel is the one Business Rocket shows for a brand that does not run paid ads. Nothing connects,
 * nothing spends, and no ads package is vendored for a desk that is off.
 */
export default function AdsPage() {
  const google = googleAdsSurface(RCG_WORKSPACE);
  const meta = metaAdsSurface(RCG_WORKSPACE);
  const off = google.label === ADS_OFF_LABEL && meta.label === ADS_OFF_LABEL;
  return (
    <DeskFrame deskId="ads" label="Ads" connecting={false}>
      <div className="mx-auto max-w-3xl space-y-4 text-[#1a2744]" data-ads={off ? "off" : "on"}>
        <div>
          <h1 className="text-2xl font-bold">Ads</h1>
          <p className="mt-2 text-sm text-[#4a5568]">Google Ads and Meta campaigns. Off for RCG, as for every HSKRG company brand.</p>
        </div>
        <section className="space-y-3 rounded-xl border border-[#e2ddd3] bg-white p-4">
          <h2 className="text-lg font-bold">Ad accounts</h2>
          <p className="text-sm text-[#4a5568]">I do not run paid ads. There is no ad account to connect, no campaign and no spend.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <p className="rounded-xl border border-[#e2ddd3] px-4 py-3 text-sm" data-ads-surface="google">
              <span className="font-bold">Google Ads</span>
              <span className="mt-1 block text-[#4a5568]">{google.label}</span>
            </p>
            <p className="rounded-xl border border-[#e2ddd3] px-4 py-3 text-sm" data-ads-surface="meta">
              <span className="font-bold">Meta Ads</span>
              <span className="mt-1 block text-[#4a5568]">{meta.label}</span>
            </p>
          </div>
        </section>
        <div className="rounded-xl border border-[#e2ddd3] bg-white p-4 text-sm">
          <p className="font-semibold">What turning it on would take</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[#4a5568]">
            <li>The fleet rule changing: ads are off for every company brand by policy, and spend needs my yes.</li>
            <li>A Google Ads or Meta ad account for RCG and its sign-in.</li>
            <li>The shared Ads desk (@hskrg/ads and @hskrg/ads-staff, not vendored on RCG) and its spend rules.</li>
          </ol>
        </div>
      </div>
    </DeskFrame>
  );
}
