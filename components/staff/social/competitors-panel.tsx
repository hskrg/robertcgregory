"use client";

/**
 * RCG Social competitors (PLAT-871 line 10): Business Rocket's notes-only watchlist (its
 * CompetitorsPanel), in RCG's colours and first person, with Remove. Before the table exists the
 * page says what is missing and the form is off. No native dialogs: Remove asks in the row.
 */
// React in scope so the panel also renders under the node test runner (classic JSX there).
import React, { useCallback, useEffect, useState } from "react";
import { COMPETITOR_HANDLE_MAX, COMPETITOR_NOTES_MAX, COMPETITOR_PLATFORMS, COMPETITOR_PLATFORM_LABEL, type Competitor, type CompetitorPlatform } from "@/lib/staff/social-extras/competitor-rules";

const API = "/api/staff/social/competitors";
type Loaded = { ready: boolean; missing: string[]; competitors: Competitor[] };

export function RcgCompetitorsPanel({ initial }: { initial?: Loaded }) {
  const [data, setData] = useState<Loaded | null>(initial ?? null);
  const [platform, setPlatform] = useState<CompetitorPlatform>("linkedin");
  const [handle, setHandle] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState("");
  const [error, setError] = useState("");
  const [removing, setRemoving] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await fetch(API, { cache: "no-store" });
      const j = (await r.json().catch(() => ({}))) as Partial<Loaded> & { error?: string };
      if (!r.ok) throw new Error(j.error || "I could not load the watchlist.");
      setData({ ready: j.ready === true, missing: j.missing || [], competitors: j.competitors || [] });
    } catch (e) {
      setError(e instanceof Error ? e.message : "I could not load the watchlist.");
    }
  }, []);

  useEffect(() => {
    if (!initial) void load();
  }, [initial, load]);

  async function send(init: RequestInit, url = API): Promise<boolean> {
    setBusy(true);
    setError("");
    setSaved("");
    try {
      const r = await fetch(url, { ...init, headers: { "Content-Type": "application/json" } });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(j.error || "I could not save that.");
      await load();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "I could not save that.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function add() {
    if (await send({ method: "POST", body: JSON.stringify({ platform, handle, notes }) })) {
      setHandle("");
      setNotes("");
      setSaved("Saved to my watchlist.");
    }
  }

  const ready = data?.ready === true;
  return (
    <div className="mx-auto max-w-3xl space-y-5 text-[#1a2744]" data-competitors>
      <div>
        <h1 className="text-2xl font-bold">Competitors</h1>
        <p className="mt-2 text-sm text-[#4a5568]">
          Accounts I keep an eye on, with my own notes. Notes only: nothing here reads another account, and I never show a follower or reach number I did not measure.
        </p>
      </div>
      {data && !ready ? (
        <div role="status" data-competitors-missing className="rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm">
          <p className="font-semibold">The watchlist is not set up yet</p>
          <p className="mt-1 text-[#4a5568]">When it is, I can add an account with the platform and my notes, and see the list here. It needs this first:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {data.missing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <form
        className="space-y-3 rounded-xl border border-[#e2ddd3] bg-white p-4"
        onSubmit={(e) => {
          e.preventDefault();
          void add();
        }}
      >
        <div className="grid gap-3 sm:grid-cols-[12rem_1fr]">
          <label className="block text-sm font-semibold">
            Platform
            <select className="mt-1 w-full rounded-lg border border-[#e2ddd3] bg-white px-3 py-2 font-normal" value={platform} disabled={!ready || busy} onChange={(e) => setPlatform(e.target.value as CompetitorPlatform)}>
              {COMPETITOR_PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {COMPETITOR_PLATFORM_LABEL[p]}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Handle or page name
            <input className="mt-1 w-full rounded-lg border border-[#e2ddd3] px-3 py-2 font-normal" value={handle} maxLength={COMPETITOR_HANDLE_MAX} disabled={!ready || busy} onChange={(e) => setHandle(e.target.value)} placeholder="@account" />
          </label>
        </div>
        <label className="block text-sm font-semibold">
          My notes
          <textarea
            className="mt-1 min-h-24 w-full rounded-lg border border-[#e2ddd3] px-3 py-2 font-normal"
            value={notes}
            maxLength={COMPETITOR_NOTES_MAX}
            disabled={!ready || busy}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="What they post, how often, what I can learn from it."
          />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={!ready || busy || !handle.trim()} className="rounded-lg bg-[#1a2744] px-4 py-2 text-sm font-bold text-white disabled:opacity-50">
            {busy ? "Saving…" : "Add to my watchlist"}
          </button>
          {saved ? (
            <p role="status" className="text-sm text-[#276749]">
              {saved}
            </p>
          ) : null}
          {error ? (
            <p role="alert" className="text-sm text-[#9b2c2c]">
              {error}
            </p>
          ) : null}
        </div>
      </form>
      {ready ? (
        <ul className="m-0 list-none space-y-2 p-0" data-competitors-list>
          {data!.competitors.length === 0 ? (
            <li className="text-sm text-[#4a5568]">I am not watching any account yet.</li>
          ) : (
            data!.competitors.map((c) => (
              <li key={c.id} data-competitor={c.id} className="rounded-xl border border-[#e2ddd3] bg-white p-3 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p>
                    <strong>{c.handle}</strong> <span className="text-[#4a5568]">· {COMPETITOR_PLATFORM_LABEL[c.platform] || c.platform}</span>
                  </p>
                  {removing === c.id ? (
                    <span className="flex items-center gap-3 text-xs">
                      <span className="text-[#4a5568]">Take this account off my watchlist?</span>
                      <button
                        type="button"
                        disabled={busy}
                        className="font-semibold text-[#9b2c2c] underline"
                        onClick={() => void send({ method: "DELETE" }, `${API}?id=${encodeURIComponent(c.id)}`).then(() => setRemoving(null))}
                      >
                        Yes, remove
                      </button>
                      <button type="button" className="font-semibold underline" onClick={() => setRemoving(null)}>
                        Keep
                      </button>
                    </span>
                  ) : (
                    <button type="button" className="text-xs font-semibold underline" onClick={() => setRemoving(c.id)}>
                      Remove
                    </button>
                  )}
                </div>
                {c.notes ? <p className="mt-1 whitespace-pre-line text-[#4a5568]">{c.notes}</p> : null}
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
