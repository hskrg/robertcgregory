"use client";

/**
 * Prospects on the RCG Outbound desk (PLAT-871): every Pool row with its outreach angle, whether
 * an email can be written to it yet (and if not, why), and the writer. The writer saves DRAFT
 * steps only; I approve each one on Sequences. Nothing here approves or sends.
 */
// React in scope so this also renders under the node test runner (classic JSX there).
import React, { useMemo, useState } from "react";
import { Button } from "../pool/button";

export type ProspectRow = {
  id: string;
  name: string;
  company: string;
  title: string;
  program: string;
  email: string;
  emailState: string;
  verified: boolean;
  angle: string;
  state: "ready" | "drafted" | "sent" | "not_ready";
  reason: string;
  reasonKey: string;
  steps: number;
};
export type ProspectCounts = { sourced: number; ready: number; drafted: number; sent: number; notReady: number; reasons: { key: string; label: string; n: number }[] };
export type ProspectsData = { counts: ProspectCounts; rows: ProspectRow[]; shown: number };
export type WriterInfo = { openai: boolean; missing: string; batchMax: number };
export type WriteRequest = { action: "write-sequence" | "write-batch"; mode: "model" | "starter"; prospectId?: string; limit?: number };

const FILTERS = [
  ["ready", "Ready"],
  ["drafted", "With drafts"],
  ["sent", "Sent"],
  ["not_ready", "Not ready"],
  ["all", "All"],
] as const;
type Filter = (typeof FILTERS)[number][0];

const STATE_LABEL: Record<ProspectRow["state"], string> = { ready: "Ready", drafted: "Has drafts", sent: "Sent", not_ready: "Not ready" };
const STATE_TONE: Record<ProspectRow["state"], string> = {
  ready: "border-[#15803d] text-[#15803d]",
  drafted: "border-[#b8956a] text-[#8a6a3c]",
  sent: "border-[#e2ddd3] text-[#4a5568]",
  not_ready: "border-[#b42318] text-[#b42318]",
};

const card = "rounded-xl border border-[#e2ddd3] bg-white p-4";
const muted = "text-[#4a5568]";
const ink = "text-[#1a2744]";

/** The filter the tab opens on: what I can act on first. */
export function defaultProspectFilter(c: ProspectCounts): Filter {
  return c.ready ? "ready" : c.drafted ? "drafted" : c.notReady ? "not_ready" : "all";
}

export function RcgProspectsPanel({
  data,
  writer,
  busy,
  onWrite,
  onWriteByHand,
  onOpenSequences,
}: {
  data: ProspectsData | null;
  writer: WriterInfo;
  busy: string;
  onWrite: (req: WriteRequest, key: string) => void;
  onWriteByHand: (email: string) => void;
  onOpenSequences: () => void;
}) {
  const [filter, setFilter] = useState<Filter | null>(null);
  const [confirm, setConfirm] = useState<"model" | "starter" | null>(null);
  const counts = data?.counts;
  const active: Filter = filter || (counts ? defaultProspectFilter(counts) : "all");
  const rows = useMemo(() => (data?.rows || []).filter((r) => active === "all" || r.state === active), [data, active]);

  if (!data || !counts) {
    return (
      <div className={`${card} text-sm ${ink}`} role="status" data-prospects-missing>
        <p className="font-semibold">I could not read my Pool just now</p>
        <p className={`mt-1 ${muted}`}>The prospects and the writer need the Pool. Reload in a minute. Sequences, Sent and Sending still work.</p>
      </div>
    );
  }

  const next = Math.min(counts.ready, writer.batchMax);
  const working = busy.startsWith("write");
  return (
    <div className="space-y-3" data-view="prospects">
      <div className={card} data-prospect-counts>
        <p className={`font-semibold ${ink}`}>
          {counts.sourced} sourced · <span className={counts.ready ? "text-[#15803d]" : ink}>{counts.ready} ready</span> · {counts.drafted} with drafts · {counts.sent} sent
        </p>
        <p className={`mt-1 text-sm ${muted}`}>
          Ready means a verified address, not suppressed, inside the country rules, with no steps written yet. These are the same rules the sending job checks.
        </p>
        {counts.notReady ? (
          <ul className={`mt-2 list-disc space-y-0.5 pl-5 text-sm ${ink}`} data-prospect-reasons>
            {counts.reasons.map((r) => (
              <li key={r.key} data-reason={r.key}>
                {r.n} not ready: {r.label.toLowerCase()}.
                {r.key === "no_email" || r.key === "not_verified" || r.key === "no_country" ? (
                  <>
                    {" "}
                    <a className="font-semibold underline" href="/staff/pool">
                      Add the contact in Pool
                    </a>{" "}
                    (name, address and the public page it is on; the free email check then marks it verified).
                  </>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className={`${card} space-y-2`} data-prospect-writer>
        <p className={`font-semibold ${ink}`}>Write emails for me</p>
        <p className={`text-sm ${muted}`}>
          For each ready prospect: the first email and its follow-ups from that program&apos;s starter sequence, with my referral link and the disclosure. The writer opens the first email from the
          prospect&apos;s outreach angle, in my voice. Everything lands as draft steps on Sequences. Nothing is approved and nothing is sent.
        </p>
        {!writer.openai ? (
          <p className={`text-sm ${ink}`} role="status" data-writer-missing>
            {writer.missing}
          </p>
        ) : null}
        {counts.ready === 0 ? (
          <p className={`text-sm ${ink}`} role="status" data-writer-none>
            No prospect is ready yet, so there is nothing for the writer to write.{" "}
            {counts.notReady ? "The list below says what each one needs." : counts.sourced ? "Every prospect already has steps." : "My Pool is empty."}
          </p>
        ) : confirm ? (
          <div className="flex flex-wrap items-center gap-2 text-sm" role="group" aria-label="Confirm writing">
            <span className={ink}>
              {confirm === "model" ? "Write" : "Use my starter sequence for"} {next} {next === 1 ? "prospect" : "prospects"} now ({counts.ready} ready, at most {writer.batchMax} at a time)? Draft steps
              only.
            </span>
            <Button
              disabled={working}
              data-writer-confirm
              onClick={() => {
                onWrite({ action: "write-batch", mode: confirm, limit: next }, `write:batch:${confirm}`);
                setConfirm(null);
              }}
            >
              Yes, write {next}
            </Button>
            <Button variant="outline" onClick={() => setConfirm(null)}>
              Not now
            </Button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <Button disabled={working || !writer.openai} title={writer.openai ? undefined : writer.missing} data-writer-batch="model" onClick={() => setConfirm("model")}>
              {busy === "write:batch:model" ? "Writing…" : `Write emails for the next ${next} ready`}
            </Button>
            <Button variant="outline" disabled={working} data-writer-batch="starter" onClick={() => setConfirm("starter")}>
              {busy === "write:batch:starter" ? "Writing…" : `Use my starter sequence for the next ${next}`}
            </Button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Prospects filter">
        {FILTERS.map(([id, label]) => {
          const n = id === "all" ? counts.sourced : id === "ready" ? counts.ready : id === "drafted" ? counts.drafted : id === "sent" ? counts.sent : counts.notReady;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active === id}
              data-prospect-filter={id}
              onClick={() => setFilter(id)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${active === id ? "bg-[#1a2744] text-white" : `border border-[#e2ddd3] bg-white ${ink}`}`}
            >
              {label} ({n})
            </button>
          );
        })}
      </div>

      {rows.length === 0 ? (
        <div className={`${card} text-sm ${muted}`}>No prospects in this view.</div>
      ) : (
        <ul className="m-0 list-none space-y-2 p-0" data-prospect-list>
          {rows.map((p) => (
            <li key={p.id} className={card} data-prospect={p.id} data-prospect-state={p.state}>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className={`font-semibold ${ink}`}>{p.name}</span>
                {p.company ? <span className={`text-sm ${muted}`}>{p.company}</span> : null}
                {p.title ? <span className={`text-sm ${muted}`}>· {p.title}</span> : null}
                <span className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${STATE_TONE[p.state]}`}>{STATE_LABEL[p.state]}</span>
                <span className={`text-xs ${muted}`}>{p.program}</span>
              </div>
              <p className={`mt-1 text-sm ${ink}`}>
                <span className="font-semibold">Address:</span> {p.email || "none"}{" "}
                <span className={p.verified ? "font-semibold text-[#15803d]" : "font-semibold text-[#b42318]"}>({p.emailState})</span>
              </p>
              <p className={`mt-1 text-sm ${ink}`}>
                <span className="font-semibold">Outreach angle:</span> {p.angle || <span className={muted}>none on the Pool row</span>}
              </p>
              <p className={`mt-1 text-sm ${p.state === "not_ready" ? "text-[#b42318]" : muted}`} data-prospect-reason>
                {p.reason}
              </p>
              {p.state === "ready" ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button size="sm" disabled={working || !writer.openai} title={writer.openai ? undefined : writer.missing} data-write-one="model" onClick={() => onWrite({ action: "write-sequence", mode: "model", prospectId: p.id }, `write:${p.id}:model`)}>
                    {busy === `write:${p.id}:model` ? "Writing…" : "Write the email"}
                  </Button>
                  <Button size="sm" variant="outline" disabled={working} data-write-one="starter" onClick={() => onWrite({ action: "write-sequence", mode: "starter", prospectId: p.id }, `write:${p.id}:starter`)}>
                    {busy === `write:${p.id}:starter` ? "Writing…" : "Use my starter sequence"}
                  </Button>
                  <Button size="sm" variant="outline" disabled={working} data-write-one="hand" onClick={() => onWriteByHand(p.email)}>
                    Write by hand
                  </Button>
                </div>
              ) : p.state === "drafted" || p.state === "sent" ? (
                <div className="mt-2">
                  <Button size="sm" variant="outline" onClick={onOpenSequences}>
                    Open its steps on Sequences
                  </Button>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      {data.shown < counts.sourced ? <p className={`text-xs ${muted}`}>{`Showing ${data.shown} of ${counts.sourced} (ready first). The rest are in Pool.`}</p> : null}
    </div>
  );
}
