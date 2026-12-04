import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgSocialDesk } from "@/components/staff/desks/social-desk";
import { rcgDbConfigured } from "@/lib/staff/data/db";
import { rcgChannelSettings, rcgSocialRules } from "@/lib/staff/social-extras/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "Social: Settings" };

/**
 * RCG Social Settings (PLAT-871 line 10), the Business Rocket Settings page: Accounts first
 * (connection status from rcg_staff, no tokens; Connect opens the hskrg.com sign-in), then the
 * rules my posts run on. Business Rocket's second half is its ad accounts, pixel and add-on; RCG
 * has none of those, so the second half is read only.
 */
export default function SocialSettingsPage() {
  const connected = rcgDbConfigured();
  const channels = rcgChannelSettings();
  return (
    <DeskFrame deskId="social" label="Social: Settings" api="social" connecting={!connected}>
      <div className="space-y-8">
        {connected ? <RcgSocialDesk page="accounts" /> : null}
        <section data-social-settings className="space-y-4 text-[#1a2744]">
          <div>
            <h2 className="text-lg font-bold">How my posts run</h2>
            <p className="mt-1 text-sm text-[#4a5568]">Read only. These are the rules the desk already enforces on Write, Fill and Approve; they are set in code, so this page can never disagree with what happens.</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-[#e2ddd3] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-[#4a5568]">
                <tr>
                  <th className="px-3 py-2">Channel</th>
                  <th className="px-3 py-2">How it sends</th>
                  <th className="px-3 py-2">Takes</th>
                  <th className="px-3 py-2">Weekly limit</th>
                  <th className="px-3 py-2">Shorts</th>
                  <th className="px-3 py-2">Long videos</th>
                </tr>
              </thead>
              <tbody>
                {channels.map((c) => (
                  <tr key={c.channel} data-channel-setting={c.channel} className="border-t border-[#e2ddd3]">
                    <td className="px-3 py-2 font-semibold">{c.label}</td>
                    <td className="px-3 py-2">{c.route}</td>
                    <td className="px-3 py-2">{c.formats}</td>
                    <td className="px-3 py-2">{c.weeklyCap}</td>
                    <td className="px-3 py-2">{c.shortsCap}</td>
                    <td className="px-3 py-2">{c.longCap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <dl className="grid gap-3 md:grid-cols-2">
            {rcgSocialRules().map((r) => (
              <div key={r.label} className="rounded-xl border border-[#e2ddd3] bg-white p-3 text-sm">
                <dt className="font-semibold">{r.label}</dt>
                <dd className="m-0 mt-1 text-[#4a5568]">{r.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </DeskFrame>
  );
}
