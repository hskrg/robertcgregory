"use client";

/**
 * RCG referral email desk (PLAT-577 R4), moved as-is from the hskrg.com Referrals desk Outbound tab
 * (PLAT-523): sending status with the warmup day and daily cap, write and check a draft, the email
 * queue with Approve (review note required) and Cancel, plus the sent and referral-click views.
 * The hskrg.com email tick sends approved drafts; nothing is sent from this desk.
 */
import { useCallback, useEffect, useState } from "react";
import { Button } from "../pool/button";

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
  };
  queue: QueueRow[];
  sent: { last7: Counts; last30: Counts; lastSentAt: string | null; recent: { kind: string; email: string; at: string }[] };
  clicks: { total30: number; rows: { asset: string; channel: string; n7: number; n30: number }[] };
};

const when = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("en-US", { timeZone: "America/New_York", dateStyle: "medium", timeStyle: "short" }) + " ET" : "";

const card = "rounded-xl border border-[#E2E2E2] bg-white p-4";

export function RcgReferralEmailDesk() {
  const [data, setData] = useState<DeskData | null>(null);
  const [err, setErr] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [email, setEmail] = useState({ toEmail: "", country: "US", delayDays: "3", subject: "", emailBody: "" });

  const load = useCallback(async () => {
    const r = await fetch("/api/staff/referral-email", { cache: "no-store" });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) setErr(body.error || "Could not load the referral email desk.");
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
    return { ok: r.ok, data: (await r.json().catch(() => ({}))) as { ok?: boolean; reason?: string; error?: string; warning?: string } };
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

  if (err) return <p className="text-sm text-red-700">{err}</p>;
  if (!data) return <p className="text-sm text-[#5A6070]">Loading the referral email desk…</p>;
  const s = data.status;

  return (
    <div className="space-y-3">
      <div className={`${card} space-y-1 text-sm`}>
        <p className="font-semibold text-[#1A2744]">Email outbound from {s.mailbox}</p>
        {s.missing.length === 0 ? (
          <p className="text-[#5A6070]">
            {`Sending approved drafts, one at a time, Monday to Friday 9 AM to 5 PM Eastern. Warmup day ${s.warmupDay}. Today ${s.sendsToday} of ${s.dailyCap}.`}
          </p>
        ) : (
          <>
            <p className="text-[#5A6070]">Not sending. Approved drafts wait until these are done:</p>
            <ul className="list-disc pl-5 text-[#5A6070]">
              {s.missing.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </>
        )}
        <p className="text-xs text-[#5A6070]">
          Warmup: at most 5 a day for the first 14 days, then the brand ramp. Every email gets the disclosure, the postal address and an
          unsubscribe link. A reply, bounce or unsubscribe stops the rest of that person&apos;s steps. {s.platformChecks}
        </p>
      </div>

      <form
        className={`${card} space-y-3`}
        onSubmit={(e) => {
          e.preventDefault();
          setBusy("email");
          void post({ action: "check-email", ...email }).then((r) => {
            setBusy("");
            setNotice(r.data.ok ? "This email passes every rule. Sends still need your authorization." : r.data.reason || r.data.error || "Not allowed.");
          });
        }}
      >
        <p className="text-sm text-[#5A6070]">
          Write one email. Saving it again for the same address adds the next follow-up step. Leave the follow-up subject empty to reply in
          the same thread.
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <label>
            To{" "}
            <input
              className="w-72 rounded-lg border px-2 py-1"
              placeholder="prospect@company.com (from the Pool)"
              value={email.toEmail}
              onChange={(e) => setEmail({ ...email, toEmail: e.target.value })}
            />
          </label>
          <label>
            Country{" "}
            <input className="w-20 rounded-lg border px-2 py-1" value={email.country} onChange={(e) => setEmail({ ...email, country: e.target.value })} />
          </label>
          <label>
            Days after previous step{" "}
            <input className="w-16 rounded-lg border px-2 py-1" value={email.delayDays} onChange={(e) => setEmail({ ...email, delayDays: e.target.value })} />
          </label>
        </div>
        <input
          className="w-full rounded-lg border border-[#E2E2E2] px-3 py-1.5 text-sm"
          placeholder="Subject (not all lowercase)"
          value={email.subject}
          onChange={(e) => setEmail({ ...email, subject: e.target.value })}
        />
        <textarea
          className="min-h-40 w-full rounded-lg border border-[#E2E2E2] p-3 text-sm"
          placeholder="Body. The disclosure, postal address and unsubscribe link are added when it sends."
          value={email.emailBody}
          onChange={(e) => setEmail({ ...email, emailBody: e.target.value })}
        />
        <div className="flex flex-wrap gap-2">
          <Button type="submit" variant="outline" disabled={busy === "email"}>
            Check this draft
          </Button>
          <Button
            disabled={busy === "save-email"}
            onClick={() =>
              void act(
                "save-email",
                { action: "save-email-draft", toEmail: email.toEmail, subject: email.subject, emailBody: email.emailBody, delayDays: Number(email.delayDays) },
                "Email draft saved. Approve it below to queue it.",
              ).then((ok) => {
                if (ok) setEmail({ ...email, subject: "", emailBody: "" });
              })
            }
          >
            Save email draft
          </Button>
        </div>
        {notice ? <p className="text-sm text-[#1A2744]">{notice}</p> : null}
      </form>

      <div className={card}>
        <p className="font-semibold text-[#1A2744]">Email queue</p>
        {data.queue.length === 0 ? (
          <p className="mt-2 text-sm text-[#5A6070]">No email drafts yet.</p>
        ) : (
          <ul className="mt-2 space-y-2 text-sm">
            {data.queue.map((q) => (
              <li key={q.id} className="rounded-lg border border-[#E2E2E2] p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{q.toEmail}</span>
                  <span className="text-xs text-[#5A6070]">
                    {q.stepIndex === 0 ? "First email" : `Follow-up ${q.stepIndex}, ${q.delayDays} days after the previous step`}
                  </span>
                  <span className="rounded-full border border-[#E2E2E2] px-2 py-0.5 text-[11px] font-semibold text-[#5A6070]">{q.status}</span>
                  {q.sentAt ? <span className="text-xs text-[#5A6070]">Sent {when(q.sentAt)}</span> : null}
                </div>
                <p className="mt-1">{q.subject || "(same thread)"}</p>
                <p className="mt-1 whitespace-pre-line text-[#5A6070]">{q.body}</p>
                {q.lastError ? <p className="mt-1 text-xs text-[#B42318]">{q.lastError}</p> : null}
                {q.status === "draft" || q.status === "approved" ? (
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {q.status === "draft" ? (
                      <>
                        <input
                          className="w-64 rounded-lg border px-2 py-1 text-xs"
                          placeholder="Review note (required to approve)"
                          value={notes[q.id] || ""}
                          onChange={(e) => setNotes({ ...notes, [q.id]: e.target.value })}
                        />
                        <Button
                          size="sm"
                          disabled={busy === `approve:${q.id}`}
                          onClick={() =>
                            void act(`approve:${q.id}`, { action: "approve-email", draftId: q.id, note: notes[q.id] || "" }, "Email approved. It sends when its turn comes and sends are on.")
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
            ))}
          </ul>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className={card} data-view="sent">
          <p className="font-semibold text-[#1A2744]">Sent</p>
          <table className="mt-2 w-full text-left text-sm">
            <thead className="text-xs text-[#5A6070]">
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
                <tr key={label} className="border-t border-[#E2E2E2]">
                  <td className="py-1 text-[#5A6070]">{label}</td>
                  <td className="py-1">{c.sent}</td>
                  <td className="py-1">{c.reply}</td>
                  <td className="py-1">{c.bounce}</td>
                  <td className="py-1">{c.opt_out}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-[#5A6070]">{data.sent.lastSentAt ? `Last send ${when(data.sent.lastSentAt)}.` : "Nothing sent yet."}</p>
          {data.sent.recent.length ? (
            <ul className="mt-2 space-y-1 text-xs text-[#5A6070]">
              {data.sent.recent.map((r, i) => (
                <li key={`${r.at}${i}`}>
                  {when(r.at)} · {r.kind.replace("_", "-")} · {r.email}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className={card} data-view="clicks">
          <p className="font-semibold text-[#1A2744]">Referral link clicks</p>
          {data.clicks.rows.length === 0 ? (
            <p className="mt-2 text-sm text-[#5A6070]">No clicks in the last 30 days.</p>
          ) : (
            <table className="mt-2 w-full text-left text-sm">
              <thead className="text-xs text-[#5A6070]">
                <tr>
                  <th className="py-1 font-semibold">Link</th>
                  <th className="py-1 font-semibold">Channel</th>
                  <th className="py-1 font-semibold">7 days</th>
                  <th className="py-1 font-semibold">30 days</th>
                </tr>
              </thead>
              <tbody>
                {data.clicks.rows.map((r) => (
                  <tr key={`${r.asset}:${r.channel}`} className="border-t border-[#E2E2E2]">
                    <td className="py-1">{r.asset}</td>
                    <td className="py-1">{r.channel}</td>
                    <td className="py-1">{r.n7}</td>
                    <td className="py-1">{r.n30}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="mt-2 text-xs text-[#5A6070]">{`${data.clicks.total30} clicks in the last 30 days.`}</p>
        </div>
      </div>
    </div>
  );
}
