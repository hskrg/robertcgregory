"use client";

/**
 * PLAT-774: "Fill the rest of my month" on the RCG Queue, like Business Rocket's Fill rest of month.
 * Runs on hskrg.com: every open slot through the date in my voice, gallery stills first, Shorts on
 * the render queue (they approve when their render passes), approved only on a pass.
 */
import { useState } from "react";

type Row = { network: string; format: string; scheduledAt: string; outcome: string; reason?: string };

function monthEnd(): string {
  const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const [y, m] = ymd.split("-").map(Number);
  return `${y}-${String(m).padStart(2, "0")}-${String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, "0")}`;
}

export function RcgFillMonthPanel() {
  const [through, setThrough] = useState(monthEnd());
  const [mode, setMode] = useState("mix");
  const [busy, setBusy] = useState<"" | "plan" | "fill">("");
  const [line, setLine] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");

  const run = async (dryRun: boolean) => {
    setBusy(dryRun ? "plan" : "fill");
    setError("");
    try {
      const res = await fetch("/api/staff/social", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "fill-month", scheduledAt: through, mode, ...(dryRun ? { weeks: 0 } : {}) }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; line?: string; rows?: Row[] };
      if (!res.ok) throw new Error(data.error || `The month fill failed (${res.status}).`);
      setLine(data.line || "");
      setRows(data.rows || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The month fill failed.");
    } finally {
      setBusy("");
    }
  };

  const held = rows.filter((r) => r.outcome === "held" || r.outcome === "flagged");
  return (
    <div className="mb-4 rounded-lg border border-[#E2E2E2] bg-white p-4 text-sm">
      <p className="font-semibold">Fill the rest of my month</p>
      <p className="mt-1 text-[#5A6070]">
        Every open slot through the date, in my voice. Image posts use my gallery stills first. Shorts go on the render queue and are
        approved when their render passes its checks. Only posts that pass are approved.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label>
          Through{" "}
          <input type="date" value={through} onChange={(e) => setThrough(e.target.value)} className="rounded border px-2 py-1" />
        </label>
        <label>
          Source{" "}
          <select value={mode} onChange={(e) => setMode(e.target.value)} className="rounded border px-2 py-1">
            <option value="mix">Mix</option>
            <option value="referral">Referrals</option>
            <option value="ugc">UGC</option>
          </select>
        </label>
        <button type="button" disabled={Boolean(busy)} onClick={() => void run(true)} className="rounded border px-3 py-1 font-semibold disabled:opacity-50">
          {busy === "plan" ? "Planning…" : "Plan"}
        </button>
        <button type="button" disabled={Boolean(busy)} onClick={() => void run(false)} className="rounded bg-[#1A2744] px-3 py-1 font-semibold text-white disabled:opacity-50">
          {busy === "fill" ? "Filling…" : "Fill rest of month"}
        </button>
      </div>
      {error ? <p className="mt-2 text-red-700">{error}</p> : null}
      {line ? <p className="mt-2 font-semibold">{line}</p> : null}
      {held.length ? (
        <ul className="mt-2 list-disc pl-5">
          {held.slice(0, 20).map((r) => (
            <li key={`${r.network}-${r.scheduledAt}-${r.format}`}>
              {r.scheduledAt.slice(0, 10)} {r.network} {r.format}: {r.reason || r.outcome}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
