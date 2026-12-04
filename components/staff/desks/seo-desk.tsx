"use client";

/**
 * RCG SEO desk (PLAT-862 + PLAT-802): the shared @hskrg/seo-staff desk on the RCG adapters, for
 * the one site robertcgregory.com. Key pages show the visible preflight checklist with "Fix the
 * gaps for me" (text suggestions only), the Google AI search page checks, and the GEO/AEO site
 * check. Everything reads the public site; nothing here writes to it. Copy is first person.
 */
import { useEffect, useMemo, useState } from "react";
import { SeoDeskShell } from "@hskrg/seo-staff";
import { SeoStaff } from "@hskrg/seo/staff";
import { seoSiteChecklist, type SeoSiteInput } from "@hskrg/seo/checklist";
import { RCG_SEO_BASE, rcgSeoDeskApi, rcgSeoStaffApi, rcgSeoWorkspaceApi } from "@/lib/staff/seo-adapter";

const CONNECTED: Record<string, string> = {
  pulled: "Search Console is connected. The latest queries are below.",
  pick: "Search Console is connected. I still need to pick the robertcgregory.com property below.",
  none: "Google is connected, but that account has no Search Console property. I should connect the account that owns robertcgregory.com.",
  pulled_br: "Search Console is connected through Business Rocket. The latest queries are below.",
};

const card = "rounded-xl border border-[var(--social-line,#e2ddd3)] bg-white p-4";
const muted = "text-sm text-[var(--social-muted,#4a5568)]";

type SiteRow = { id: string; title: string; state: string; reason: string; howToPass: string };
const STATE: Record<string, { label: string; tone: string }> = {
  pass: { label: "Pass", tone: "bg-emerald-100 text-emerald-900" },
  fail: { label: "Needs fix", tone: "bg-red-100 text-red-900" },
};

/** The GEO/AEO and Google AI search site check, from ?view=geo. Needs no database: it only reads the public site. */
export function SeoSiteCheck() {
  const [rows, setRows] = useState<SiteRow[] | null>(null);
  const [note, setNote] = useState("Reading robertcgregory.com…");
  useEffect(() => {
    let off = false;
    void (async () => {
      try {
        const r = await fetch(`${RCG_SEO_BASE}?view=geo`, { cache: "no-store", credentials: "same-origin" });
        const j = (await r.json().catch(() => ({}))) as { geo?: SeoSiteInput; error?: string };
        if (!r.ok || !j.geo?.facts) throw new Error(j.error || "I could not measure the site just now.");
        const out = (await seoSiteChecklist(j.geo)) as unknown as SiteRow[];
        if (off) return;
        setRows(out);
        setNote(
          j.geo.facts.skipped
            ? j.geo.facts.skipped
            : `Measured on ${j.geo.facts.origin} just now, read-only. I keep llms.txt and the Markdown mirror for other AI tools; Google ignores them.`,
        );
      } catch (e) {
        if (!off) setNote(e instanceof Error ? e.message : "I could not measure the site just now.");
      }
    })();
    return () => {
      off = true;
    };
  }, []);
  const failed = rows?.filter((r) => r.state === "fail").length ?? 0;
  const passed = rows?.filter((r) => r.state === "pass").length ?? 0;
  return (
    <details className={card} data-seo-site-check open>
      <summary className="cursor-pointer text-sm font-semibold text-[var(--social-ink,#1a2744)]">
        Google AI search and GEO/AEO, site check
        {rows ? <span className="ml-2 font-normal text-[var(--social-muted,#4a5568)]">{`${passed}/${rows.length} passed${failed ? ` · ${failed} ${failed === 1 ? "needs" : "need"} a fix` : ""}`}</span> : null}
      </summary>
      <p className={`mt-2 ${muted}`}>{note}</p>
      {rows ? (
        <ul className="mt-3 space-y-2">
          {rows.map((r) => {
            const s = STATE[r.state] || { label: r.state === "not_applicable" ? "Does not apply" : "Not checked yet", tone: "bg-neutral-200 text-neutral-800" };
            return (
              <li key={r.id} className="flex flex-wrap items-start gap-2 text-sm" data-state={r.state}>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${s.tone}`}>{s.label}</span>
                <span className="min-w-0 flex-1">
                  <span className="font-medium text-[var(--social-ink,#1a2744)]">{r.title}</span>
                  {r.reason ? <span className="text-[var(--social-muted,#4a5568)]">{` ${r.reason}`}</span> : null}
                  {r.state === "fail" && r.howToPass ? <span className="block text-[var(--social-muted,#4a5568)]">How to pass: {r.howToPass}</span> : null}
                </span>
              </li>
            );
          })}
        </ul>
      ) : null}
    </details>
  );
}

type Source = { via?: string; ok?: boolean; connected?: boolean; account?: string | null; siteUrl?: string | null; ga4PropertyId?: string | null; missing?: string[]; ga4Note?: string | null; error?: string };

/**
 * Where my Search Console and Analytics numbers come from (PLAT-871): Business Rocket's Google
 * connection. Checked live from ?view=source, so the card says exactly what is missing and the one
 * step that fixes it. There is no Google sign-in on this desk.
 */
export function SeoGoogleSource() {
  const [src, setSrc] = useState<Source | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const load = async () => {
    try {
      const r = await fetch(`${RCG_SEO_BASE}?view=source`, { cache: "no-store", credentials: "same-origin" });
      const j = (await r.json().catch(() => ({}))) as Source;
      if (!r.ok) throw new Error(j.error || "I could not check the Business Rocket connection just now.");
      setSrc(j);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "I could not check the Business Rocket connection just now.");
    }
  };
  useEffect(() => {
    void load();
  }, []);
  const connect = async () => {
    setBusy(true);
    setError(null);
    try {
      const r = await fetch(RCG_SEO_BASE, { method: "POST", cache: "no-store", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "connect", returnPath: "/staff/seo" }) });
      const j = (await r.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!r.ok || !j.url) throw new Error(j.error || "Business Rocket did not connect just now.");
      window.location.href = j.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Business Rocket did not connect just now.");
      setBusy(false);
      void load();
    }
  };
  const who = src?.account ? ` (${src.account})` : "";
  const state = !src ? "checking" : src.connected && src.ok ? "connected" : src.ok ? "ready" : "missing";
  const button = "rounded-lg bg-[var(--social-ink,#1a2744)] px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-50";
  return (
    <div role="status" data-seo-source={state} className={`${card} ${state === "connected" ? "" : "border-l-4 border-l-[#b8956a]"}`}>
      <p className="text-sm font-semibold text-[var(--social-ink,#1a2744)]">
        {state === "checking"
          ? "Checking the Business Rocket connection…"
          : state === "connected"
            ? `Connected through Business Rocket${who}`
            : state === "ready"
              ? `Business Rocket${who} can read robertcgregory.com`
              : "Search Console through Business Rocket is not ready"}
      </p>
      {state === "connected" ? (
        <p className={`mt-1 ${muted}`}>
          {`I read Search Console${src?.ga4PropertyId ? " and Analytics" : ""} for ${src?.siteUrl || "robertcgregory.com"} through Business Rocket's Google connection. Read-only: nothing here can change Search Console.`}
        </p>
      ) : null}
      {state === "ready" ? <p className={`mt-1 ${muted}`}>Nothing to sign in to. One click and I start reading Search Console through Business Rocket.</p> : null}
      {state === "missing" ? (
        <>
          <p className={`mt-1 ${muted}`}>The crawl, the checklists and the site check work now. Search Console and Traffic need this first:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--social-ink,#1a2744)]">
            {(src?.missing || []).map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </>
      ) : null}
      {src?.ga4Note && state !== "missing" ? <p className={`mt-2 ${muted}`}>{`Traffic: ${src.ga4Note}`}</p> : null}
      {error ? <p role="alert" className="mt-2 text-sm text-red-700">{error}</p> : null}
      {state === "ready" || (state === "connected" && src?.ga4Note) ? (
        <button type="button" className={`mt-3 ${button}`} disabled={busy} onClick={() => void connect()}>
          {busy ? "Connecting…" : state === "ready" ? "Connect through Business Rocket" : "Check Analytics again"}
        </button>
      ) : null}
      {state === "missing" ? (
        <button type="button" className={`mt-3 ${button}`} disabled={busy} onClick={() => { setSrc(null); void load(); }}>
          Check again
        </button>
      ) : null}
    </div>
  );
}

export function RcgSeoDesk({ ready, missing, connectMissing, showSiteCheck, throughBr = false }: { ready: boolean; missing: string[]; connectMissing: string[]; showSiteCheck: boolean; throughBr?: boolean }) {
  const staffApi = useMemo(() => rcgSeoStaffApi(), []);
  const deskApi = useMemo(() => rcgSeoDeskApi(), []);
  const workspaceApi = useMemo(() => rcgSeoWorkspaceApi(), []);
  const [result, setResult] = useState<{ notice: string | null; error: string | null } | null>(null);
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const connected = p.get("seo_connected");
    const notice = [connected ? CONNECTED[connected] || null : null, p.get("seo_note")].filter(Boolean).join("\n") || null;
    setTab(p.get("tab") || "overview");
    setResult({ notice, error: p.get("seo_error") });
    if (connected || p.get("seo_error") || p.get("seo_note")) {
      const url = new URL(window.location.href);
      for (const k of ["seo_connected", "seo_error", "seo_note"]) url.searchParams.delete(k);
      window.history.replaceState(null, "", url.toString());
    }
  }, []);

  return (
    <section className="space-y-4 pb-24" data-seo-ready={ready ? "yes" : "no"}>
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--social-muted,#4a5568)]">SEO</p>
        <h1 className="mt-1 text-2xl font-bold text-[var(--social-ink,#1a2744)]">robertcgregory.com</h1>
        <p className={`mt-1 whitespace-pre-line ${muted}`}>
          {`How my site shows up in Google search and in AI answers.
This desk only reads the site. Every fix is a suggestion I paste in myself; nothing here edits a page.`}
        </p>
        {result?.notice ? <p role="status" className="mt-2 whitespace-pre-line text-sm text-emerald-800">{result.notice}</p> : null}
        {result?.error ? <p role="alert" className="mt-2 text-sm text-red-700">{result.error}</p> : null}
      </header>

      {!ready ? (
        <div role="status" data-seo-missing className={`${card} border-l-4 border-l-[#b8956a]`}>
          <p className="text-sm font-semibold text-[var(--social-ink,#1a2744)]">This desk is not set up yet</p>
          <p className={`mt-1 ${muted}`}>I can read the site check below now. Saving a crawl, tickets and Search Console needs this first:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--social-ink,#1a2744)]">
            {missing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      ) : throughBr ? (
        <SeoGoogleSource />
      ) : connectMissing.length ? (
        <div role="status" data-seo-connect-missing className={`${card} border-l-4 border-l-[#b8956a]`}>
          <p className="text-sm font-semibold text-[var(--social-ink,#1a2744)]">Search Console cannot connect yet</p>
          <p className={`mt-1 ${muted}`}>The crawl, the checklists and the site check work now. Connect needs these settings on this deploy:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--social-ink,#1a2744)]">
            {connectMissing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {showSiteCheck ? <SeoSiteCheck /> : null}

      {result ? (
        <SeoDeskShell
          deskApi={deskApi}
          workspaceApi={workspaceApi}
          initialTab={tab}
          managed
          dashboard={<SeoStaff api={staffApi} />}
        />
      ) : null}
    </section>
  );
}
