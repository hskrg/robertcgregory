"use client";

/**
 * RCG Nurture sequences desk (PLAT-871): the shared @hskrg/newsletter-staff desk the other brands
 * use, on /api/staff/newsletter. Every step shows the visible preflight checklist with "Fix the
 * gaps for me" (it fills the form and never saves), run with my rules: first person.
 *
 * Around it, so I never have to guess (PLAT-871, Rob 12/4):
 *   - a guide while no sequence is running: the four steps, and one press that starts my welcome
 *     sequence as a draft;
 *   - "Send test to me" on every email (my own address only, no subscriber needed);
 *   - where sign-ups come from, and how many people are waiting for me to start their sequence.
 * The guide and the numbers read the same answers the shared desk loads, so they never disagree.
 */
import { useCallback, useMemo, useRef, useState } from "react";
import { NewsletterStaff, type NewsletterFetcher, type NewsletterPreflightBrand } from "@hskrg/newsletter-staff";
import { optInSourceLabel } from "@/lib/staff/newsletter/optin-copy";

export const RCG_NEWSLETTER_ENDPOINT = "/api/staff/newsletter";
export const RCG_NEWSLETTER_INTRO =
  "Welcome and follow-up emails for people who opted in to hear from me. I write each sequence here, check it, then start it with Save as active. Nothing sends before that.";

type GuideCampaign = { id: string; name: string; status: string; subscriberCount: number; steps: unknown[] };
export type DeskInfo = {
  campaigns: GuideCampaign[];
  me: string;
  mailReady: boolean;
  writerReady: boolean;
  signups: { sources: { source: string; count: number }[]; waiting: number; waitingForStart: number; lastTest: { campaignId: string; stepIndex: number; at: string } | null } | null;
};

const panel = "rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm text-[#1a2744]";
const muted = "text-[#4a5568]";
const people = (n: number) => `${n} ${n === 1 ? "person" : "people"}`;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function day(at: string): string {
  const d = new Date(at);
  return Number.isNaN(d.getTime()) ? "" : `${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

/**
 * The guide: shown until a sequence is running. Four steps in my own words; step 1 is one press.
 * Pure: everything comes in as props, so it renders the same in a test.
 */
export function NurtureGuide({ info, busy, note, error, testedNow, onStart }: { info: DeskInfo; busy: boolean; note: string; error: string; testedNow: boolean; onStart: () => void }) {
  const { campaigns, signups } = info;
  if (campaigns.some((c) => c.status === "active")) return null;
  const first = campaigns[0];
  const tested = testedNow || Boolean(signups?.lastTest);
  const waiting = signups?.waitingForStart ?? 0;
  const steps: { title: string; done: boolean; body: string; state: string }[] = [
    {
      title: "Start a sequence",
      done: Boolean(first),
      body: first
        ? `"${first.name}" is here as a draft. I can also add another under Campaigns.`
        : `One press makes my welcome sequence as a draft with three starter emails${info.writerReady ? ", written for me" : ""}. A draft sends nothing.`,
      state: first ? "Done" : "Not started",
    },
    {
      title: "Write or generate the emails",
      done: false,
      body: "On the Campaigns tab I edit each email, or press Write emails for me to draft them all. Every email shows its checklist; Fix the gaps for me repairs what it can.",
      state: first ? `${first.steps.length} ${first.steps.length === 1 ? "email" : "emails"} drafted, mine to edit` : "After step 1",
    },
    {
      title: "Send a test to myself",
      done: tested,
      body: `Under each email, Send test to me sends that email to ${info.me || "my own address"} and to nobody else. It needs no subscriber.${info.mailReady ? "" : " Sending is not set up yet, so the button is off."}`,
      state: tested ? (testedNow || !signups?.lastTest ? "Test sent" : `Last test ${day(signups.lastTest.at)}`) : "No test yet",
    },
    {
      title: "Save as active",
      done: false,
      body: 'When the emails read right, I tick "Sending is on" and press Save as active. Only that press starts mail: the people waiting get the first email with the next daily run, and new sign-ups get it right away.',
      state: waiting ? `${people(waiting)} waiting for this` : "Not active yet",
    },
  ];
  return (
    <section data-nurture-guide className={panel} aria-labelledby="nurture-guide-title">
      <h2 id="nurture-guide-title" className="text-base font-bold">
        {first ? "My sequence is a draft. Here is what is left" : "No sequence yet. Here is how I start one"}
      </h2>
      <p className={`mt-1 ${muted}`}>Nothing sends to anyone until step 4.</p>
      <ol className="mt-3 space-y-3">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-3" data-guide-step={i + 1} data-done={s.done ? "yes" : "no"}>
            <span
              aria-hidden
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${s.done ? "border-[#1a2744] bg-[#1a2744] text-white" : "border-[#b8956a] text-[#1a2744]"}`}
            >
              {s.done ? "✓" : i + 1}
            </span>
            <div className="min-w-0">
              <p className="font-semibold">
                {i + 1}. {s.title} <span className={`ml-1 text-xs font-normal ${muted}`}>({s.state})</span>
              </p>
              <p className={muted}>{s.body}</p>
              {i === 0 && !first ? (
                <button type="button" disabled={busy} onClick={onStart} className="mt-2 min-h-11 rounded-xl bg-[#1a2744] px-4 text-sm font-bold text-white disabled:opacity-50">
                  {busy ? "Starting…" : "Start my welcome sequence"}
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      {note ? (
        <p role="status" className="mt-3 text-sm font-semibold text-emerald-800">
          {note}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="mt-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </section>
  );
}

/** Where sign-ups come from, and who is waiting for me to start their sequence. */
export function SignupSources({ signups }: { signups: DeskInfo["signups"] }) {
  if (!signups) return null;
  const later = signups.waiting - signups.waitingForStart;
  return (
    <section data-signup-sources className={panel} aria-labelledby="signup-sources-title">
      <h2 id="signup-sources-title" className="text-base font-bold">
        Where my sign-ups come from
      </h2>
      {signups.sources.length ? (
        <ul className="mt-2 flex flex-wrap gap-2">
          {signups.sources.map((s) => (
            <li key={s.source} className="rounded-full border border-[#e2ddd3] bg-[#f7f4ee] px-3 py-1 text-sm">
              {optInSourceLabel(s.source)} <span className="font-bold">{s.count}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`mt-1 ${muted}`}>No sign-ups yet. The Get my updates form is in my site footer and on the blog pages.</p>
      )}
      <p className="mt-2" data-waiting={signups.waitingForStart}>
        {signups.waitingForStart
          ? `${people(signups.waitingForStart)} signed up and ${signups.waitingForStart === 1 ? "is" : "are"} waiting for me to start the sequence. They get the first email after I press Save as active.`
          : "Nobody is waiting for a sequence to start."}
      </p>
      {later > 0 ? <p className={`mt-1 ${muted}`}>{people(later)} added to a running sequence by import will start at my next Save as active.</p> : null}
    </section>
  );
}

const asInfo = (data: Record<string, unknown>): DeskInfo => ({
  campaigns: Array.isArray(data.campaigns) ? (data.campaigns as GuideCampaign[]) : [],
  me: typeof data.me === "string" ? data.me : "",
  mailReady: Boolean(data.mailReady),
  writerReady: Boolean(data.writerReady),
  signups: (data.signups as DeskInfo["signups"]) ?? null,
});

export function RcgNewsletterDesk({ preflightBrand }: { preflightBrand?: NewsletterPreflightBrand }) {
  const [info, setInfo] = useState<DeskInfo | null>(null);
  const [deskKey, setDeskKey] = useState(0);
  const [tab, setTab] = useState<"overview" | "campaigns">("overview");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [testedNow, setTestedNow] = useState(false);
  const meRef = useRef("");

  /** The shared desk's own requests, watched: its loads feed the guide; a sent test ticks step 3. */
  const fetcher: NewsletterFetcher = useCallback(async (input, init) => {
    const res = await fetch(input, init);
    const isPost = (init?.method || "GET").toUpperCase() === "POST";
    if (!isPost && res.ok) {
      const data = (await res.clone().json().catch(() => null)) as Record<string, unknown> | null;
      if (data && data.ok !== false) {
        const next = asInfo(data);
        meRef.current = next.me;
        setInfo(next);
      }
    } else if (isPost && res.ok && typeof init?.body === "string" && init.body.includes('"sendTestToMe"')) {
      const data = (await res.clone().json().catch(() => null)) as { ok?: boolean } | null;
      if (data?.ok) setTestedNow(true);
    }
    return res;
  }, []);

  const start = useCallback(async () => {
    setBusy(true);
    setNote("");
    setError("");
    try {
      const res = await fetch(RCG_NEWSLETTER_ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "startWelcome" }) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; note?: string; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "I could not start the sequence.");
      setNote(`${data.note || "My welcome sequence is a draft."} It is open below on the Campaigns tab.`);
      // Remount the shared desk on Campaigns: it reloads and opens the new sequence.
      setTab("campaigns");
      setDeskKey((k) => k + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "I could not start the sequence.");
    } finally {
      setBusy(false);
    }
  }, []);

  const selfTest = useMemo(() => (info?.me ? { email: info.me } : undefined), [info?.me]);

  return (
    <div className="space-y-4">
      {info ? <NurtureGuide info={info} busy={busy} note={note} error={error} testedNow={testedNow} onStart={() => void start()} /> : null}
      {info ? <SignupSources signups={info.signups} /> : null}
      <NewsletterStaff
        key={deskKey}
        endpoint={RCG_NEWSLETTER_ENDPOINT}
        fetcher={fetcher}
        intro={RCG_NEWSLETTER_INTRO}
        analyticsHref="/staff/analytics"
        preflightBrand={preflightBrand}
        initialTab={tab}
        selfTest={selfTest}
        activeSaveLabel="Save as active"
      />
    </div>
  );
}
