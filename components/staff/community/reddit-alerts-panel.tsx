"use client";

/**
 * PLAT-658: Reddit keyword alerts on the By hand desk. I pick keywords and subreddits, click
 * Check now, and matching posts show here as suggestions (title, subreddit, link, time). Read only:
 * nothing posts and nothing replies. Make a draft turns one into a comment draft on the Drafts tab,
 * which goes through the same rules checks before Approve.
 */
import { useCallback, useEffect, useState } from "react";
import { Button } from "../pool/button";

type Match = {
  id: string;
  subreddit: string;
  title: string;
  url: string;
  publishedAt: string;
  keywords: string[];
  fresh: boolean;
  status: "new" | "drafted" | "dismissed";
  draftId: string;
};
type AlertsData = {
  ready: boolean;
  note?: string;
  saved: boolean;
  settings: { keywords: string[]; subreddits: string[]; lastCheckedAt: string | null; lastNote: string };
  suggested: { keywords: string[]; subreddits: string[] };
  matches: Match[];
  scheduled: boolean;
};

const input = "w-full rounded-lg border px-2 py-1 text-sm";
const API = "/api/staff/community/alerts";

async function call(method: "POST" | "PATCH", body: object) {
  const r = await fetch(API, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const out = await r.json().catch(() => ({}));
  return { ok: r.ok && out.ok !== false, out } as { ok: boolean; out: { error?: string; note?: string; matches?: Match[] } };
}

function ago(iso: string) {
  const m = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (!Number.isFinite(m)) return "";
  if (m < 60) return `${Math.max(m, 0)} min ago`;
  if (m < 48 * 60) return `${Math.round(m / 60)} h ago`;
  return new Date(iso).toLocaleDateString();
}

export function RedditAlertsPanel({ onDrafted }: { onDrafted: () => void }) {
  const [data, setData] = useState<AlertsData | null>(null);
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [keywords, setKeywords] = useState("");
  const [subreddits, setSubreddits] = useState("");
  const [unsaved, setUnsaved] = useState<Match[]>([]);

  const load = useCallback(async () => {
    const r = await fetch(API, { cache: "no-store" });
    const out = await r.json().catch(() => ({}));
    if (!r.ok) setErr(out.error || "Could not load keyword alerts.");
    else {
      const d = out as AlertsData;
      setData(d);
      setKeywords((k) => k || d.settings.keywords.join("\n"));
      setSubreddits((s) => s || d.settings.subreddits.join("\n"));
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const lines = (s: string) => s.split(/\n|,/).map((x) => x.trim()).filter(Boolean);
  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setErr("");
    try {
      await fn();
    } finally {
      setBusy(false);
    }
  };
  const save = () =>
    run(async () => {
      const { ok, out } = await call("PATCH", { type: "settings", keywords: lines(keywords), subreddits: lines(subreddits) });
      if (!ok) setErr(out.error || "Could not save.");
      else {
        setNote("Saved.");
        await load();
      }
    });
  const check = () =>
    run(async () => {
      setNote("Checking. I wait a few seconds between feeds, so this takes a moment.");
      const { ok, out } = await call("POST", { keywords: lines(keywords), subreddits: lines(subreddits) });
      if (!ok) {
        setNote("");
        setErr(out.error || "Check failed.");
        return;
      }
      setNote(out.note || "Checked.");
      if (data && !data.ready) setUnsaved(out.matches || []);
      await load();
    });
  const act = (m: Match, action: "draft" | "dismiss" | "restore") =>
    run(async () => {
      const { ok, out } = await call("PATCH", { type: "match", id: m.id, action });
      if (!ok) setErr(out.error || "Could not save.");
      else {
        if (action === "draft") {
          setNote(`Draft made for r/${m.subreddit}. Open the Drafts tab, write the reply in my own words, and run the checks.`);
          onDrafted();
        }
        await load();
      }
    });

  if (!data) return err ? <p className="text-red-700">{err}</p> : <p>Loading keyword alerts…</p>;
  const matches = data.ready ? data.matches : unsaved;

  return (
    <div className="space-y-3 text-sm">
      {!data.ready ? <p className="rounded-lg border border-amber-300 bg-amber-50 p-2 text-amber-900">{data.note}</p> : null}
      <p className="text-xs text-[#5A6070]">
        Read only. I check Reddit&apos;s public search feeds when I click Check now, a few seconds apart, with no sign-in. Nothing posts and nothing replies. Fresh means posted in the last hour. Not
        scheduled: it runs only when I click Check now.
      </p>
      <div className="grid gap-2 rounded-lg border bg-white p-3 md:grid-cols-2">
        <label>
          Keywords (one per line, up to 20)
          <textarea className={input} rows={6} value={keywords} onChange={(e) => setKeywords(e.target.value)} />
        </label>
        <label>
          Subreddits (one per line, up to 10, without r/)
          <textarea className={input} rows={6} value={subreddits} onChange={(e) => setSubreddits(e.target.value)} />
        </label>
        <div className="flex flex-wrap items-center gap-2 md:col-span-2">
          <Button size="sm" variant="outline" disabled={busy || !data.ready} onClick={() => void save()}>
            Save keywords
          </Button>
          <Button size="sm" disabled={busy} onClick={() => void check()}>
            Check now
          </Button>
          {!keywords && !subreddits ? (
            <Button
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => {
                setKeywords(data.suggested.keywords.join("\n"));
                setSubreddits(data.suggested.subreddits.join("\n"));
              }}
            >
              Fill in the PLAT-539 watch list
            </Button>
          ) : null}
          {data.settings.lastCheckedAt ? <span className="text-xs text-[#5A6070]">Last checked {ago(data.settings.lastCheckedAt)}: {data.settings.lastNote}</span> : null}
        </div>
        {note ? <p className="text-xs text-[#1a2744] md:col-span-2">{note}</p> : null}
        {err ? <p className="text-red-700 md:col-span-2">{err}</p> : null}
      </div>
      {matches.length === 0 ? <p className="text-[#5A6070]">No suggestions yet.</p> : null}
      <ul className="divide-y rounded-lg border bg-white">
        {matches.map((m) => (
          <li key={m.id} className="flex flex-wrap items-center gap-2 p-2">
            <span className="font-semibold">r/{m.subreddit}</span>
            <a className="min-w-0 flex-1 truncate underline" href={m.url} target="_blank" rel="noreferrer">
              {m.title || "(no title)"}
            </a>
            <span className="text-[#5A6070]">{ago(m.publishedAt)}</span>
            {m.fresh ? <span className="rounded bg-green-100 px-1 text-xs text-green-900">fresh</span> : null}
            <span className="text-xs text-[#5A6070]">{m.keywords.join(", ")}</span>
            {data.ready ? (
              m.status === "drafted" ? (
                <span className="text-xs text-green-800">Draft made (Drafts tab)</span>
              ) : (
                <>
                  <Button size="sm" variant="outline" disabled={busy} onClick={() => void act(m, "draft")}>
                    Make a draft
                  </Button>
                  <Button size="sm" variant="outline" disabled={busy} onClick={() => void act(m, "dismiss")}>
                    Dismiss
                  </Button>
                </>
              )
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
