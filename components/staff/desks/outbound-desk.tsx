"use client";

/**
 * RCG Outbound desk (PLAT-871 line 4): the Rob Referrals email outbound (PLAT-523), the one outbound
 * engine RCG has. Moved here from the "Referral email" page (PLAT-577 R4) and made whole:
 *   Prospects     (PLAT-871) every Pool row with its outreach angle and whether an email can be
 *                 written yet, and the writer: draft steps for one prospect or the next ready ones.
 *   Sequences     write a step, then each address with its first email and follow-ups. Every draft
 *                 step is editable in place with the shared copy checklist and "Fix the gaps for me"
 *                 (first person; Fix the gaps fills the form and never saves).
 *   Sent          sends, replies, bounces and opt-outs, plus referral link clicks.
 *   Suppressions  the addresses that are never emailed, and why.
 *   Sending       the gate: every setting the sending job checks, the warmup day and today's cap.
 * The sending job on hskrg.com sends approved steps; nothing is sent from this desk.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { OutboundCopyChecklist, OutboundRequirements, type OutboundPreflightBrand } from "@hskrg/outbound-staff";
import { Button } from "../pool/button";
import { ChecklistGlance } from "../outbound/checklist-glance";
import { fillSenderName } from "@/lib/staff/outbound-referral-rows";
import { RcgProspectsPanel, type ProspectsData, type WriteRequest, type WriterInfo } from "../outbound/prospects-panel";

type QueueRow = {
  id: string;
  toEmail: string;
  stepIndex: number;
  delayDays: number;
  subject: string;
  body: string;
  status: string;
  approvedBy: string;
  sentAt: string | null;
  lastError: string;
};
type Counts = { sent: number; reply: number; bounce: number; opt_out: number };
type GateRow = { id: string; label: string; setting: string; state: "ok" | "missing" | "platform" | "optional"; detail: string };
type DeskData = {
  status: {
    mailbox: string;
    authorized: boolean;
    warmupDay: number | null;
    dailyCap: number;
    sendsToday: number;
    lastSentAt: string | null;
    missing: string[];
    platformChecks: string;
    gate: GateRow[];
    rules: string[];
    nextWindow?: { open: boolean; label: string };
  };
  prospects?: ProspectsData | null;
  writer?: WriterInfo;
  /** PLAT-871: my name, for the sign-off Fix the gaps adds (nothing fills a merge tag on RCG). */
  senderName?: string;
  queue: QueueRow[];
  sent: { last7: Counts; last30: Counts; lastSentAt: string | null; recent: { kind: string; email: string; at: string }[] };
  clicks: { total30: number; rows: { asset: string; channel: string; n7: number; n30: number }[] };
  suppressions: { total: number; rows: { email: string; reason: string; at: string }[] };
  preflightBrand?: OutboundPreflightBrand;
};
type Edit = { subject: string; body: string; delayDays: string };

const TABS = [
  ["prospects", "Prospects"],
  ["sequences", "Sequences"],
  ["sent", "Sent"],
  ["suppressions", "Suppressions"],
  ["sending", "Sending"],
] as const;
type Tab = (typeof TABS)[number][0];

const WORKSPACE = "rob-referrals";
const STATUS_LABEL: Record<string, string> = { draft: "Draft", approved: "Approved, waiting to send", sending: "Sending", sent: "Sent", failed: "Failed", skipped: "Skipped", cancelled: "Cancelled" };
const GATE_LABEL: Record<GateRow["state"], string> = { ok: "Set", missing: "Missing", platform: "On hskrg.com", optional: "Optional" };

const when = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("en-US", { timeZone: "America/New_York", dateStyle: "medium", timeStyle: "short" }) + " ET" : "";

const card = "rounded-xl border border-[#e2ddd3] bg-white p-4";
const input = "rounded-lg border border-[#e2ddd3] px-2 py-1";
const muted = "text-[#4a5568]";
const ink = "text-[#1a2744]";

type WriteOutcome = { name: string; ok: boolean; steps?: number; personalised?: boolean; note?: string; reason?: string };

/** What the writer did, one line per prospect, so nothing it skipped is silent. */
export function writerNotice(outcomes: readonly WriteOutcome[], readyLeft: number): string {
  const written = outcomes.filter((o) => o.ok);
  const skipped = outcomes.filter((o) => !o.ok);
  const steps = written.reduce((n, o) => n + (o.steps || 0), 0);
  const lines = [
    written.length
      ? `Wrote ${steps} draft ${steps === 1 ? "step" : "steps"} for ${written.length} ${written.length === 1 ? "prospect" : "prospects"}. Nothing is approved or sent: I review each step on Sequences.`
      : "The writer wrote nothing.",
    ...written.map((o) => `- ${o.name}: ${o.steps} ${o.steps === 1 ? "step" : "steps"}. ${o.note || ""}`.trim()),
    ...skipped.map((o) => `- Skipped ${o.name}: ${o.reason || "no reason given"}`),
  ];
  if (readyLeft > 0) lines.push(`${readyLeft} ready ${readyLeft === 1 ? "prospect is" : "prospects are"} left for the next run.`);
  return lines.join("\n");
}

/** One address's steps in order, cancelled ones last. */
export function groupSequences<T extends { toEmail: string; stepIndex: number; status: string }>(queue: readonly T[]): { toEmail: string; steps: T[] }[] {
  const by = new Map<string, T[]>();
  for (const q of queue) {
    const key = q.toEmail.toLowerCase();
    by.set(key, [...(by.get(key) || []), q]);
  }
  return [...by.entries()].map(([toEmail, steps]) => ({
    toEmail,
    steps: [...steps].sort((a, b) => Number(a.status === "cancelled") - Number(b.status === "cancelled") || a.stepIndex - b.stepIndex),
  }));
}

export function RcgOutboundDesk() {
  const [data, setData] = useState<DeskData | null>(null);
  const [err, setErr] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  // PLAT-871: with no steps to work on, the desk opens on the prospects and the writer.
  const [tabChoice, setTab] = useState<Tab | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [edits, setEdits] = useState<Record<string, Edit>>({});
  const [fixNote, setFixNote] = useState<Record<string, string>>({});
  const [email, setEmail] = useState({ toEmail: "", country: "US", delayDays: "3", subject: "", emailBody: "" });

  const load = useCallback(async () => {
    const r = await fetch("/api/staff/referral-email", { cache: "no-store" });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) setErr(body.error || "I could not load Outbound.");
    else {
      setErr("");
      setData(body as DeskData);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const post = async (payload: Record<string, unknown>) => {
    const r = await fetch("/api/staff/referral-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return { ok: r.ok, data: (await r.json().catch(() => ({}))) as { ok?: boolean; reason?: string; error?: string; warning?: string; written?: number; readyLeft?: number; outcomes?: WriteOutcome[] } };
  };
  const act = async (key: string, payload: Record<string, unknown>, done: string) => {
    setBusy(key);
    setNotice("");
    try {
      const r = await post(payload);
      if (!r.ok || r.data.error) {
        setNotice(r.data.error || "That did not work.");
        return false;
      }
      setNotice(r.data.warning || done);
      await load();
      return true;
    } finally {
      setBusy("");
    }
  };

  const sequences = useMemo(() => groupSequences(data?.queue || []), [data]);

  /** The writer: draft steps only. The result names every prospect it wrote for or skipped, and why. */
  const write = async (req: WriteRequest, key: string) => {
    setBusy(key);
    setNotice("");
    try {
      const r = await post(req);
      if (!r.ok || r.data.error) {
        setNotice(r.data.error || "The writer did not finish.");
        return;
      }
      setNotice(writerNotice(r.data.outcomes || [], r.data.readyLeft ?? 0));
      await load();
    } finally {
      setBusy("");
    }
  };

  if (err) return <p className="text-sm text-red-700">{err}</p>;
  if (!data) return <p className={`text-sm ${muted}`}>Loading Outbound…</p>;
  const s = data.status;
  const brand = data.preflightBrand || { voice: "i" as const };
  const waiting = data.queue.filter((q) => q.status === "approved").length;
  const drafts = data.queue.filter((q) => q.status === "draft").length;
  const tab: Tab = tabChoice || (waiting + drafts > 0 ? "sequences" : "prospects");
  const named = (text: string | undefined) => (text === undefined ? undefined : fillSenderName(text, data.senderName || "Rob Gregory"));
  const writer: WriterInfo = data.writer || { openai: false, missing: "The writer is not available on this deploy.", batchMax: 10 };

  return (
    <div className="space-y-3" data-outbound-desk>
      <header>
        <h1 className={`text-2xl font-bold ${ink}`}>Outbound sequences</h1>
        <p className={`mt-1 text-sm ${muted}`}>
          My referral emails from {s.mailbox}: a first email and its follow-ups for each address in the Pool. I approve each step; the sending job
          sends it when its turn comes.
        </p>
      </header>

      <div className={`${card} border-l-4 border-l-[#b8956a] text-sm`} role="status" data-outbound-status>
        {s.missing.length === 0 ? (
          <p className={ink}>
            <strong>Sending is on.</strong> Warmup day {s.warmupDay}. Today {s.sendsToday} of {s.dailyCap}. {waiting} approved {waiting === 1 ? "step is" : "steps are"} waiting,{" "}
            {drafts} {drafts === 1 ? "draft needs" : "drafts need"} my approval.{" "}
            {s.nextWindow ? (
              <span data-next-window>
                {waiting
                  ? s.nextWindow.open
                    ? `The next sends go out in today's window, at most ${Math.max(0, s.dailyCap - s.sendsToday)} more today.`
                    : `The next sends go out ${s.nextWindow.label}, at most ${s.dailyCap} a day for now.`
                  : `Once I approve steps, the first sends go out ${s.nextWindow.open ? "in today's window" : s.nextWindow.label} (Monday to Friday, 9 AM to 5 PM Eastern), at most ${s.dailyCap} a day for now.`}
              </span>
            ) : null}
          </p>
        ) : (
          <p className={ink}>
            <strong>Not sending.</strong> {s.missing.length} {s.missing.length === 1 ? "setting is" : "settings are"} not done ({s.missing[0]}) Approved steps wait.{" "}
            <button type="button" className="underline" onClick={() => setTab("sending")}>
              See the sending gate
            </button>
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#e2ddd3] pb-2" role="tablist" aria-label="Outbound">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${tab === id ? "bg-[#1a2744] text-white" : `border border-[#e2ddd3] bg-white ${ink}`}`}
          >
            {label}
            {id === "suppressions" && data.suppressions.total ? ` (${data.suppressions.total})` : ""}
            {id === "prospects" && data.prospects ? ` (${data.prospects.counts.sourced})` : ""}
            {id === "sequences" && drafts ? ` (${drafts} to approve)` : ""}
          </button>
        ))}
      </div>

      {notice ? (
        <p className={`whitespace-pre-line text-sm ${ink}`} role="status">
          {notice}
        </p>
      ) : null}

      {tab === "prospects" ? (
        <RcgProspectsPanel
          data={data.prospects ?? null}
          writer={writer}
          busy={busy}
          onWrite={(req, key) => void write(req, key)}
          onWriteByHand={(to) => {
            setEmail((cur) => ({ ...cur, toEmail: to }));
            setTab("sequences");
            setNotice(`Writing by hand to ${to}: the form on Sequences has the address.`);
          }}
          onOpenSequences={() => setTab("sequences")}
        />
      ) : null}

      {tab === "sequences" ? (
        <>
          <form
            className={`${card} space-y-3`}
            data-outbound-write
            onSubmit={(e) => {
              e.preventDefault();
              setBusy("email");
              void post({ action: "check-email", ...email }).then((r) => {
                setBusy("");
                setNotice(r.data.ok ? "This email passes every sending rule. It still needs my approval." : r.data.reason || r.data.error || "Not allowed.");
              });
            }}
          >
            <p className={`font-semibold ${ink}`}>Write a step</p>
            <p className={`text-sm ${muted}`}>
              One email to one Pool address. Saving again for the same address adds the next follow-up. I leave a follow-up subject empty to reply in
              the same thread.
            </p>
            <OutboundRequirements brand={brand} workspaceId={WORKSPACE} defaultOpen={!email.subject.trim() && !email.emailBody.trim()} />
            <div className="flex flex-wrap gap-3 text-sm">
              <label>
                To{" "}
                <input className={`w-72 ${input}`} placeholder="prospect@company.com (from the Pool)" value={email.toEmail} onChange={(e) => setEmail({ ...email, toEmail: e.target.value })} />
              </label>
              <label>
                Country <input className={`w-20 ${input}`} value={email.country} onChange={(e) => setEmail({ ...email, country: e.target.value })} />
              </label>
              <label>
                Days after previous step{" "}
                <input className={`w-16 ${input}`} value={email.delayDays} onChange={(e) => setEmail({ ...email, delayDays: e.target.value })} />
              </label>
            </div>
            <input
              className="w-full rounded-lg border border-[#e2ddd3] px-3 py-1.5 text-sm"
              placeholder="Subject (not all lowercase)"
              value={email.subject}
              onChange={(e) => setEmail({ ...email, subject: e.target.value })}
            />
            <textarea
              className="min-h-40 w-full rounded-lg border border-[#e2ddd3] p-3 text-sm"
              placeholder="Body. The disclosure, my postal address and the unsubscribe link are added when it sends."
              value={email.emailBody}
              onChange={(e) => setEmail({ ...email, emailBody: e.target.value })}
            />
            <ChecklistGlance subject={email.subject} body={email.emailBody} stepIndex={0} brand={brand} workspaceId={WORKSPACE} />
            <OutboundCopyChecklist
              subject={email.subject}
              body={email.emailBody}
              brand={brand}
              workspaceId={WORKSPACE}
              onFix={(fix) => setEmail((cur) => ({ ...cur, subject: named(fix.subject) ?? cur.subject, emailBody: named(fix.body) ?? cur.emailBody }))}
            />
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="outline" disabled={busy === "email"}>
                Check the sending rules
              </Button>
              <Button
                disabled={busy === "save-email"}
                onClick={() =>
                  void act(
                    "save-email",
                    { action: "save-email-draft", toEmail: email.toEmail, subject: email.subject, emailBody: email.emailBody, delayDays: Number(email.delayDays) },
                    "Draft saved. I approve it below to queue it.",
                  ).then((ok) => {
                    if (ok) setEmail({ ...email, subject: "", emailBody: "" });
                  })
                }
              >
                Save draft step
              </Button>
            </div>
          </form>

          {sequences.length === 0 ? (
            <div className={`${card} text-sm ${ink}`} data-sequences-empty>
              No steps are written yet.{" "}
              {data.prospects?.counts.ready ? (
                <>
                  {data.prospects.counts.ready} {data.prospects.counts.ready === 1 ? "prospect is" : "prospects are"} ready:{" "}
                  <button type="button" className="font-semibold underline" onClick={() => setTab("prospects")}>
                    write their emails from Prospects
                  </button>
                  , or write one by hand above.
                </>
              ) : (
                <>
                  <button type="button" className="font-semibold underline" onClick={() => setTab("prospects")}>
                    Prospects
                  </button>{" "}
                  shows who I can write to and what the others need. I can also write a step by hand above for any Pool address.
                </>
              )}
            </div>
          ) : (
            sequences.map((seq) => (
              <div key={seq.toEmail} className={card} data-sequence={seq.toEmail}>
                <p className={`font-semibold ${ink}`}>
                  {seq.toEmail}{" "}
                  <span className={`text-xs font-normal ${muted}`}>
                    {seq.steps.length} {seq.steps.length === 1 ? "step" : "steps"}
                  </span>
                </p>
                <ol className="mt-2 space-y-2 text-sm">
                  {seq.steps.map((q) => {
                    const edit = edits[q.id];
                    const cur: Edit = edit || { subject: q.subject, body: q.body, delayDays: String(q.delayDays) };
                    const dirty = Boolean(edit) && (edit!.subject !== q.subject || edit!.body !== q.body || Number(edit!.delayDays) !== q.delayDays);
                    const setCur = (patch: Partial<Edit>) => setEdits((all) => ({ ...all, [q.id]: { ...cur, ...patch } }));
                    return (
                      <li key={q.id} className="rounded-lg border border-[#e2ddd3] p-3" data-step-status={q.status}>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold">{q.stepIndex === 0 ? "First email" : `Follow-up ${q.stepIndex}`}</span>
                          {q.stepIndex > 0 ? <span className={`text-xs ${muted}`}>{q.delayDays} days after the previous step</span> : null}
                          <span className={`rounded-full border border-[#e2ddd3] px-2 py-0.5 text-xs font-semibold ${muted}`}>{STATUS_LABEL[q.status] || q.status}</span>
                          {q.sentAt ? <span className={`text-xs ${muted}`}>Sent {when(q.sentAt)}</span> : null}
                        </div>
                        {q.status === "draft" ? (
                          <div className="mt-2 space-y-2">
                            <input
                              className="w-full rounded-lg border border-[#e2ddd3] px-3 py-1.5 text-sm"
                              aria-label="Subject"
                              placeholder={q.stepIndex === 0 ? "Subject (not all lowercase)" : "Subject (empty replies in the same thread)"}
                              value={cur.subject}
                              onChange={(e) => setCur({ subject: e.target.value })}
                            />
                            <textarea className="min-h-32 w-full rounded-lg border border-[#e2ddd3] p-3 text-sm" aria-label="Body" value={cur.body} onChange={(e) => setCur({ body: e.target.value })} />
                            {q.stepIndex > 0 ? (
                              <label className={`block text-xs ${muted}`}>
                                Days after the previous step{" "}
                                <input className={`w-16 ${input}`} value={cur.delayDays} onChange={(e) => setCur({ delayDays: e.target.value })} />
                              </label>
                            ) : null}
                            <ChecklistGlance subject={cur.subject} body={cur.body} stepIndex={q.stepIndex} brand={brand} workspaceId={WORKSPACE} />
                            <OutboundCopyChecklist
                              subject={cur.subject}
                              body={cur.body}
                              brand={brand}
                              workspaceId={WORKSPACE}
                              title="Checklist for this step (live)"
                              onFix={(fix) => {
                                setCur({ ...(fix.subject !== undefined ? { subject: named(fix.subject)! } : {}), ...(fix.body !== undefined ? { body: named(fix.body)! } : {}) });
                                setFixNote((all) => ({ ...all, [q.id]: "Fix the gaps changed the copy above. Nothing is saved until I press Save changes." }));
                              }}
                            />
                            {dirty ? <p className={`text-xs ${ink}`}>{fixNote[q.id] || "Unsaved changes."}</p> : null}
                          </div>
                        ) : (
                          <>
                            <p className="mt-1">{q.subject || "(same thread)"}</p>
                            <p className={`mt-1 whitespace-pre-line ${muted}`}>{q.body}</p>
                          </>
                        )}
                        {q.lastError ? <p className="mt-1 text-xs text-[#B42318]">{q.lastError}</p> : null}
                        {q.status === "draft" || q.status === "approved" ? (
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {q.status === "draft" ? (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={!dirty || busy === `save:${q.id}`}
                                  onClick={() =>
                                    void act(
                                      `save:${q.id}`,
                                      { action: "save-email-draft", draftId: q.id, toEmail: q.toEmail, subject: cur.subject, emailBody: cur.body, delayDays: Number(cur.delayDays) },
                                      "Step saved.",
                                    ).then((ok) => {
                                      if (ok) setEdits(({ [q.id]: _gone, ...rest }) => rest);
                                    })
                                  }
                                >
                                  Save changes
                                </Button>
                                <input
                                  className={`w-64 text-xs ${input}`}
                                  placeholder="Review note (required to approve)"
                                  value={notes[q.id] || ""}
                                  onChange={(e) => setNotes({ ...notes, [q.id]: e.target.value })}
                                />
                                <Button
                                  size="sm"
                                  disabled={dirty || busy === `approve:${q.id}`}
                                  title={dirty ? "Save the changes first." : undefined}
                                  onClick={() =>
                                    void act(`approve:${q.id}`, { action: "approve-email", draftId: q.id, note: notes[q.id] || "" }, "Step approved. It sends when its turn comes and sending is on.")
                                  }
                                >
                                  Approve
                                </Button>
                              </>
                            ) : null}
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={busy === `cancel:${q.id}`}
                              onClick={() => void act(`cancel:${q.id}`, { action: "cancel-email", draftId: q.id }, "Cancelled this step and any later steps for this address.")}
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))
          )}
        </>
      ) : null}

      {tab === "sent" ? (
        <div className="grid gap-3 md:grid-cols-2">
          <div className={card} data-view="sent">
            <p className={`font-semibold ${ink}`}>Sent</p>
            <table className="mt-2 w-full text-left text-sm">
              <thead className={`text-xs ${muted}`}>
                <tr>
                  <th className="py-1 font-semibold" />
                  <th className="py-1 font-semibold">Sent</th>
                  <th className="py-1 font-semibold">Replies</th>
                  <th className="py-1 font-semibold">Bounces</th>
                  <th className="py-1 font-semibold">Opt-outs</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ["Last 7 days", data.sent.last7],
                    ["Last 30 days", data.sent.last30],
                  ] as const
                ).map(([label, c]) => (
                  <tr key={label} className="border-t border-[#e2ddd3]">
                    <td className={`py-1 ${muted}`}>{label}</td>
                    <td className="py-1">{c.sent}</td>
                    <td className="py-1">{c.reply}</td>
                    <td className="py-1">{c.bounce}</td>
                    <td className="py-1">{c.opt_out}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={`mt-2 text-xs ${muted}`}>{data.sent.lastSentAt ? `Last send ${when(data.sent.lastSentAt)}.` : "Nothing sent yet."}</p>
            {data.sent.recent.length ? (
              <ul className={`mt-2 space-y-1 text-xs ${muted}`}>
                {data.sent.recent.map((r, i) => (
                  <li key={`${r.at}${i}`}>
                    {when(r.at)} · {r.kind.replace("_", "-")} · {r.email}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className={card} data-view="clicks">
            <p className={`font-semibold ${ink}`}>Referral link clicks</p>
            {data.clicks.rows.length === 0 ? (
              <p className={`mt-2 text-sm ${muted}`}>No clicks in the last 30 days.</p>
            ) : (
              <table className="mt-2 w-full text-left text-sm">
                <thead className={`text-xs ${muted}`}>
                  <tr>
                    <th className="py-1 font-semibold">Link</th>
                    <th className="py-1 font-semibold">Channel</th>
                    <th className="py-1 font-semibold">7 days</th>
                    <th className="py-1 font-semibold">30 days</th>
                  </tr>
                </thead>
                <tbody>
                  {data.clicks.rows.map((r) => (
                    <tr key={`${r.asset}:${r.channel}`} className="border-t border-[#e2ddd3]">
                      <td className="py-1">{r.asset}</td>
                      <td className="py-1">{r.channel}</td>
                      <td className="py-1">{r.n7}</td>
                      <td className="py-1">{r.n30}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <p className={`mt-2 text-xs ${muted}`}>{`${data.clicks.total30} clicks in the last 30 days.`}</p>
          </div>
        </div>
      ) : null}

      {tab === "suppressions" ? (
        <div className={card} data-view="suppressions">
          <p className={`font-semibold ${ink}`}>Never emailed</p>
          <p className={`mt-1 text-sm ${muted}`}>
            An address lands here when it unsubscribes, bounces or replies. The sending job skips it and cancels its unsent steps. This list is read
            only here.
          </p>
          {data.suppressions.rows.length === 0 ? (
            <p className={`mt-2 text-sm ${muted}`}>No suppressed addresses.</p>
          ) : (
            <table className="mt-2 w-full text-left text-sm">
              <thead className={`text-xs ${muted}`}>
                <tr>
                  <th className="py-1 font-semibold">Address</th>
                  <th className="py-1 font-semibold">Why</th>
                  <th className="py-1 font-semibold">Since</th>
                </tr>
              </thead>
              <tbody>
                {data.suppressions.rows.map((r) => (
                  <tr key={r.email} className="border-t border-[#e2ddd3]">
                    <td className="py-1">{r.email}</td>
                    <td className="py-1">{r.reason}</td>
                    <td className={`py-1 ${muted}`}>{when(r.at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {data.suppressions.total > data.suppressions.rows.length ? (
            <p className={`mt-2 text-xs ${muted}`}>{`Showing the newest ${data.suppressions.rows.length} of ${data.suppressions.total}.`}</p>
          ) : null}
        </div>
      ) : null}

      {tab === "sending" ? (
        <div className="space-y-3" data-view="sending">
          <div className={card}>
            <p className={`font-semibold ${ink}`}>Sending gate</p>
            <p className={`mt-1 text-sm ${muted}`}>
              The sending job checks every line below before it touches the mailbox. The job runs on hskrg.com every 5 minutes; this deploy mirrors the
              settings that are not secrets.
            </p>
            <table className="mt-2 w-full text-left text-sm">
              <tbody>
                {s.gate.map((g) => (
                  <tr key={g.id} className="border-t border-[#e2ddd3] align-top" data-gate={g.id} data-gate-state={g.state}>
                    <td className="py-1.5 pr-3 font-semibold">{g.label}</td>
                    <td className="py-1.5 pr-3">
                      <span
                        className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${g.state === "missing" ? "border-[#B42318] text-[#B42318]" : `border-[#e2ddd3] ${muted}`}`}
                      >
                        {GATE_LABEL[g.state]}
                      </span>
                    </td>
                    <td className={`py-1.5 ${muted}`}>
                      {g.detail} <span className="text-xs">({g.setting})</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={card}>
            <p className={`font-semibold ${ink}`}>Warmup and caps</p>
            <p className={`mt-1 text-sm ${ink}`}>
              {s.warmupDay == null ? "Warmup has not started." : s.warmupDay < 0 ? `Warmup starts in ${-s.warmupDay} ${s.warmupDay === -1 ? "day" : "days"}.` : `Warmup day ${s.warmupDay}.`}{" "}
              Today {s.sendsToday} sent of {s.dailyCap} allowed. {s.lastSentAt ? `Last send ${when(s.lastSentAt)}.` : "Nothing sent yet."}
            </p>
            <ul className={`mt-2 list-disc space-y-1 pl-5 text-sm ${muted}`}>
              {s.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
