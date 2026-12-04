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
  none: "Google is connected, but that account has no Search Console property for robertcgregory.com. The card below says what it sees and the one step.",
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

type SourceCard = { state: "off" | "ready" | "connected" | "no-property" | "error"; active: boolean; account: string | null; headline: string; sees: string | null; fix: string | null; missing: string[]; note: string | null; hasToken?: boolean };
type Sources = { active: "business-rocket" | "google" | null; siteUrl: string | null; google: SourceCard; businessRocket: SourceCard; error?: string };
type SourceId = "business-rocket" | "google";

/** The button for one source in one state, or null. `do` is the action the route gets. */
export function seoSourceButton(id: SourceId, c: SourceCard, other: SourceCard): { label: string; do: "connect" | "recheck" | "useDirect" } | null {
  if (c.state === "off") return null;
  if (c.state === "error") return { label: "Check again", do: "recheck" };
  if (c.active) return c.state === "no-property" || c.note ? { label: "Check again", do: "recheck" } : null;
  // Not the active source. Business Rocket that cannot see my property is not offered as a switch.
  if (id === "business-rocket") return c.state === "ready" ? { label: other.active ? "Switch to Business Rocket" : "Connect through Business Rocket", do: "connect" } : null;
  if (c.hasToken) return { label: "Use my Google sign-in", do: "useDirect" };
  return { label: other.active ? "Switch to my own Google sign-in" : "Connect Google directly", do: "connect" };
}

/**
 * Where my Search Console and Analytics numbers come from (PLAT-871): my own Google sign-in or
 * Business Rocket's Google connection. Both are shown, the active one is marked, and switching is
 * my click. An account that cannot see robertcgregory.com says so, with what it sees and the one step.
 */
export function SeoGoogleSource() {
  const [src, setSrc] = useState<Sources | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const load = async () => {
    try {
      const r = await fetch(`${RCG_SEO_BASE}?view=source`, { cache: "no-store", credentials: "same-origin" });
      const j = (await r.json().catch(() => ({}))) as Sources;
      if (!r.ok || !j.google) throw new Error(j.error || "I could not check the Google sources just now.");
      setSrc(j);
    } catch (e) {
      setError(e instanceof Error ? e.message : "I could not check the Google sources just now.");
    }
  };
  useEffect(() => {
    void load();
  }, []);
  const run = async (id: SourceId, action: "connect" | "recheck" | "useDirect") => {
    setBusy(true);
    setError(null);
    try {
      const r = await fetch(RCG_SEO_BASE, { method: "POST", cache: "no-store", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, source: id, returnPath: "/staff/seo" }) });
      const j = (await r.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!r.ok) throw new Error(j.error || "That did not work just now.");
      // Connect answers with where to go (Google's consent, or this desk again). A check reloads the desk.
      window.location.href = j.url || "/staff/seo";
    } catch (e) {
      setError(e instanceof Error ? e.message : "That did not work just now.");
      setBusy(false);
      void load();
    }
  };
  const button = "rounded-lg bg-[var(--social-ink,#1a2744)] px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-50";
  const rows: { id: SourceId; name: string; c: SourceCard; other: SourceCard }[] = src
    ? [
        { id: "business-rocket", name: "Through Business Rocket", c: src.businessRocket, other: src.google },
        { id: "google", name: "My own Google sign-in", c: src.google, other: src.businessRocket },
      ]
    : [];
  const problem = src ? rows.some((r) => r.c.active && r.c.state !== "connected") || !src.active : false;
  return (
    <div role="status" data-seo-source={src ? src.active || "none" : "checking"} className={`${card} ${problem ? "border-l-4 border-l-[#b8956a]" : ""}`}>
      <p className="text-sm font-semibold text-[var(--social-ink,#1a2744)]">Where my Search Console and Traffic numbers come from</p>
      {!src && !error ? <p className={`mt-1 ${muted}`}>Checking the Google sources…</p> : null}
      {src && !src.active ? <p className={`mt-1 ${muted}`}>No source is connected yet. I pick one below. Both only read; nothing here can change Search Console.</p> : null}
      {error ? <p role="alert" className="mt-2 text-sm text-red-700">{error}</p> : null}
      <ul className="mt-3 space-y-3">
        {rows.map(({ id, name, c, other }) => {
          const b = seoSourceButton(id, c, other);
          return (
            <li key={id} data-source={id} data-state={c.state} data-active={c.active ? "yes" : "no"} className="rounded-lg border border-[var(--social-line,#e2ddd3)] p-3">
              <p className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-semibold text-[var(--social-ink,#1a2744)]">{name}</span>
                {c.active ? <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-900">Active</span> : null}
                {c.state === "no-property" ? <span className="rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-900">Can&apos;t see my site</span> : null}
              </p>
              <p className="mt-1 text-sm text-[var(--social-ink,#1a2744)]">{c.headline}{c.state === "connected" && src?.siteUrl ? ` · ${src.siteUrl}` : ""}.</p>
              {c.sees ? <p className={`mt-1 ${muted}`}>{c.sees}</p> : null}
              {c.fix ? <p className={`mt-1 ${muted}`}>To fix it: {c.fix} Then I click Check again.</p> : null}
              {c.missing.length ? (
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-[var(--social-muted,#4a5568)]">
                  {c.missing.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              ) : null}
              {c.note ? <p className={`mt-1 ${muted}`}>{c.note}</p> : null}
              <div className="mt-2 flex flex-wrap gap-2">
                {b ? (
                  <button type="button" className={button} disabled={busy} onClick={() => void run(id, b.do)}>
                    {busy ? "Working…" : b.label}
                  </button>
                ) : null}
                {id === "google" && c.active && c.state === "no-property" ? (
                  <button type="button" className="rounded-lg border border-[var(--social-line,#e2ddd3)] px-3 py-1.5 text-sm font-semibold text-[var(--social-ink,#1a2744)] disabled:opacity-50" disabled={busy} onClick={() => void run("google", "connect")}>
                    Sign in with a different Google account
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function RcgSeoDesk({ ready, missing, showSiteCheck }: { ready: boolean; missing: string[]; connectMissing?: string[]; showSiteCheck: boolean }) {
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
      ) : (
        <SeoGoogleSource />
      )}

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
