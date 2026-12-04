import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgNotificationsView } from "@/components/staff/notifications/alerts";
import { rcgQuery } from "@/lib/staff/data/db";
import { rcgAlertState } from "@/lib/staff/notifications-api";

export const metadata = { title: "Notifications" };
export const dynamic = "force-dynamic";

/**
 * Notifications (PLAT-871 line 6), the Business Rocket Notifications desk on RCG's own sources:
 * failing Health rows, open desk log problems, referral email steps that failed or were skipped,
 * social posts that failed and open SEO health alerts. Read live; an item clears when it is fixed.
 */
export default async function NotificationsPage({ searchParams }: { searchParams: Promise<{ filter?: string }> }) {
  const filter = (await searchParams).filter === "muted" ? "muted" : "open";
  const state = await rcgAlertState(rcgQuery());
  return (
    <DeskFrame deskId="admin" label="Notifications" connecting={false}>
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-[#1a2744]">Notifications</h1>
        <p className="mt-2 text-sm text-[#4a5568]">
          What needs me: failing Health checks, desk actions that failed or were skipped, referral emails that did not send, social posts that did not publish and open SEO health alerts. An item clears when the problem is
          fixed. I can mute a known issue with a note: it leaves the banner count, and comes back on its own when the alert changes.
        </p>
        {state.text ? <p className="mt-2 text-sm font-semibold text-[#8a6a3c]">{state.text}</p> : null}
        {!state.mutes.ready && state.mutes.missing.length ? (
          <div role="status" data-mutes-missing className="mt-3 rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-3 text-sm text-[#1a2744]">
            <p className="font-semibold">Mute is not set up yet</p>
            <p className="mt-1 text-[#4a5568]">The list below is live. Muting an alert needs this first:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {state.mutes.missing.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <p className="mt-2 text-sm">
          <a className="font-semibold underline" href="/staff/health">
            Health
          </a>{" "}
          has every check and setting, including the ones that are fine.
        </p>
        <RcgNotificationsView filter={filter} open={state.open} muted={state.muted} />
      </div>
    </DeskFrame>
  );
}
