"use client";

/**
 * PLAT-551: the by-hand syndication queue under the RCG Blog desk. One group per destination label
 * (Medium, Quora answer, Reddit profile pinned post, LinkedIn article, Substack). Each row says who
 * publishes it, carries copy-ready text and posting notes, and is marked published only with the
 * live URL. Nothing here posts anywhere.
 */
import { useCallback, useEffect, useState } from "react";
import { ui } from "@hskrg/social-staff";
import type { Publisher, SyndicationGroup, SyndicationRow, SyndicationStatus } from "@/lib/staff/blog-syndication";

const ENDPOINT = "/api/staff/blog";

const STATUS_LABEL: Record<SyndicationStatus, string> = {
  ready: "Ready",
  waiting: "Waiting for the robertcgregory.com post",
  published: "Published",
  skipped: "Skipped",
};

const STATUS_CLASS: Record<SyndicationStatus, string> = {
  ready: "border-sky-200 bg-sky-50 text-sky-800",
  waiting: "border-gray-200 bg-gray-50 text-gray-700",
  published: "border-emerald-200 bg-emerald-50 text-emerald-800",
  skipped: "border-gray-200 bg-white text-gray-500",
};

export function BlogSyndicationQueue() {
  const [groups, setGroups] = useState<SyndicationGroup[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const r = await fetch(`${ENDPOINT}?view=syndication`, { cache: "no-store" });
      const data = (await r.json().catch(() => ({}))) as { groups?: SyndicationGroup[]; error?: string };
      if (!r.ok) throw new Error(data.error || "Could not load the syndication queue.");
      setGroups(data.groups || []);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  useEffect(() => {
    void load();
    // The Blog editor above saves on its own; pick up its changes when Staff comes back to the tab.
    const onFocus = () => void load();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [load]);

  const act = async (row: SyndicationRow, body: Record<string, unknown>, done: string) => {
    setBusy(true);
    setNote(null);
    setError(null);
    try {
      const r = await fetch(ENDPOINT, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "syndication", id: row.postId, target: row.target, ...body }),
      });
      const data = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(data.error || "That did not save.");
      setNote(done);
      await load();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      return false;
    } finally {
      setBusy(false);
    }
  };

  const total = groups?.reduce((n, g) => n + g.rows.length, 0) ?? 0;

  return (
    <section className={`${ui.card} mt-6 space-y-4`} data-testid="rcg-blog-syndication">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className={`text-base font-semibold ${ui.ink}`}>Syndication queue (by hand)</h2>
        <button type="button" className={ui.secondary} disabled={busy} onClick={() => void load()}>
          Refresh
        </button>
      </div>
      <p className={`text-sm ${ui.muted}`}>
        robertcgregory.com is the original and publishes from the editor above. Every other site is posted by hand by
        the person on its label. A row counts as published only after you paste its live URL. Nothing here posts on its own.
      </p>
      {note ? <p className={ui.notice}>{note}</p> : null}
      {error ? <p className={ui.error}>{error}</p> : null}
      {groups === null && !error ? <p className={`text-sm ${ui.muted}`}>Loading…</p> : null}
      {groups && total === 0 ? <p className={`text-sm ${ui.muted}`}>No posts yet. Each new post gets a row per site here.</p> : null}
      {groups && total > 0
        ? groups.map((g) => (
            <div key={g.target} className="space-y-2" data-syndication-target={g.target}>
              <h3 className={`text-sm font-semibold ${ui.ink}`}>{g.label}</h3>
              <ul className="space-y-2">
                {g.rows.map((row) => (
                  <QueueRow key={`${row.postId}:${row.target}`} row={row} busy={busy} act={act} />
                ))}
              </ul>
            </div>
          ))
        : null}
    </section>
  );
}

function QueueRow({
  row,
  busy,
  act,
}: {
  row: SyndicationRow;
  busy: boolean;
  act: (row: SyndicationRow, body: Record<string, unknown>, done: string) => Promise<boolean>;
}) {
  const [liveUrl, setLiveUrl] = useState("");
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(row.copy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setOpen(true);
    }
  };

  return (
    <li className="rounded-lg border border-[var(--social-line,#e5e7eb)] p-3 text-sm" data-syndication-row={row.status}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`font-medium ${ui.ink}`}>{row.postTitle}</span>
        <span className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${STATUS_CLASS[row.status]}`}>{STATUS_LABEL[row.status]}</span>
        <label className="ml-auto flex items-center gap-1 text-xs">
          <span className={ui.muted}>Label</span>
          <select
            className="rounded border border-[var(--social-line,#e5e7eb)] bg-white px-2 py-1 text-xs"
            value={row.who}
            disabled={busy || row.status === "published"}
            onChange={(e) =>
              void act(row, { op: "who", who: e.target.value as Publisher }, `${row.targetLabel}: ${e.target.value === "rob" ? "Rob" : "Grok"} publishes.`)
            }
          >
            <option value="rob">Rob publishes</option>
            <option value="grok">Grok publishes</option>
          </select>
        </label>
      </div>
      <p className={`mt-1 text-xs ${ui.muted}`}>
        Original:{" "}
        {row.canonicalLive ? (
          <a className="underline" href={row.canonicalUrl} target="_blank" rel="noreferrer">
            {row.canonicalUrl}
          </a>
        ) : (
          <span>{row.canonicalUrl} (not live yet)</span>
        )}
      </p>
      {row.status === "published" && row.liveUrl ? (
        <p className="mt-1 text-xs">
          Live:{" "}
          <a className="underline" href={row.liveUrl} target="_blank" rel="noreferrer">
            {row.liveUrl}
          </a>
          {row.by ? <span className={ui.muted}> · marked by {row.by}</span> : null}
        </p>
      ) : null}
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={ui.secondary} onClick={() => setOpen((v) => !v)}>
          {open ? "Hide copy and notes" : "Copy and notes"}
        </button>
        <button type="button" className={ui.secondary} onClick={() => void copy()}>
          {copied ? "Copied" : "Copy text"}
        </button>
        {row.status === "skipped" || row.status === "published" ? (
          <button type="button" className={ui.secondary} disabled={busy} onClick={() => void act(row, { op: "reopen" }, `${row.targetLabel} reopened.`)}>
            Reopen
          </button>
        ) : (
          <button type="button" className={ui.secondary} disabled={busy} onClick={() => void act(row, { op: "skip" }, `${row.targetLabel} skipped for this post.`)}>
            Skip
          </button>
        )}
      </div>
      {open ? (
        <div className="mt-2 space-y-2">
          <ul className={`list-disc space-y-0.5 pl-5 text-xs ${ui.muted}`}>
            {row.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <textarea className={`${ui.input} font-mono text-xs`} rows={7} readOnly value={row.copy} />
        </div>
      ) : null}
      {row.status === "ready" ? (
        <form
          className="mt-2 flex flex-wrap items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void act(row, { op: "publish", liveUrl }, `${row.targetLabel} marked published.`).then((ok) => ok && setLiveUrl(""));
          }}
        >
          <label className={`${ui.label} min-w-[16rem] flex-1`}>
            <span>Live URL on {row.targetLabel}</span>
            <input className={ui.input} type="url" placeholder="https://" value={liveUrl} onChange={(e) => setLiveUrl(e.target.value)} />
          </label>
          <button type="submit" className={ui.primary} disabled={busy || !liveUrl.trim()}>
            Mark published
          </button>
        </form>
      ) : null}
    </li>
  );
}
