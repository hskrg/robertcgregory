'use client'
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

// src/desk.tsx
import { useEffect as useEffect3, useState as useState5 } from "react";

// src/engine.tsx
import { useCallback, useEffect, useState as useState3 } from "react";

// src/hint.tsx
import { jsx } from "react/jsx-runtime";
function Hint({ text }) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      title: text,
      "aria-label": text,
      role: "img",
      className: "ml-1 inline-block cursor-help align-middle text-xs text-[var(--social-muted,#5a6070)]",
      children: "\u24D8"
    }
  );
}

// src/ui.ts
var ui = {
  card: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4 space-y-3",
  input: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm text-[var(--social-ink,#1a1a1a)]",
  primary: "inline-flex items-center rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50",
  secondary: "inline-flex items-center rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)] disabled:opacity-50",
  muted: "text-sm text-[var(--social-muted,#5a6070)]",
  ink: "text-[var(--social-ink,#1a1a1a)]",
  title: "text-lg font-semibold text-[var(--social-ink,#1a1a1a)]",
  subtitle: "text-base font-semibold text-[var(--social-ink,#1a1a1a)]",
  error: "whitespace-pre-line text-sm text-red-700",
  warn: "whitespace-pre-line text-sm text-amber-800",
  soft: "rounded-lg bg-[var(--social-soft,#f3f4f6)] p-3"
};

// src/skeleton.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
function PanelSkeleton({ label = "Loading", rows = 2 }) {
  return /* @__PURE__ */ jsxs("div", { className: "space-y-3", role: "status", "aria-busy": "true", "aria-live": "polite", children: [
    /* @__PURE__ */ jsx2("span", { className: "sr-only", children: label }),
    /* @__PURE__ */ jsx2("div", { className: "h-4 w-40 animate-pulse rounded bg-[var(--social-line,#e5e7eb)]" }),
    /* @__PURE__ */ jsx2("div", { className: "h-3 w-full animate-pulse rounded bg-[var(--social-soft,#f1f5f9)]" }),
    Array.from({ length: Math.max(1, rows) }, (_, i) => /* @__PURE__ */ jsx2("div", { className: "h-9 w-full animate-pulse rounded-lg bg-[var(--social-soft,#f1f5f9)]" }, i))
  ] });
}

// src/link-pass.tsx
import { useState } from "react";
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
function pathOf(url) {
  try {
    const u = new URL(url);
    return `${u.pathname}${u.search}` || "/";
  } catch (e) {
    return url;
  }
}
var STATUS_LABEL = {
  open: "Waiting for approval",
  approved: "Approved, not applied",
  applied: "Applied",
  dismissed: "Dismissed"
};
function LinkPassPanel({
  pass,
  tickets,
  onSetStatus,
  busy = false
}) {
  const [showAll, setShowAll] = useState(false);
  if (!pass) {
    return /* @__PURE__ */ jsxs2("section", { className: ui.card, "aria-label": "Internal link pass", children: [
      /* @__PURE__ */ jsx3("h2", { className: "text-sm font-semibold", children: "Internal link pass" }),
      /* @__PURE__ */ jsx3("p", { className: ui.muted, children: "No link pass yet. It is built with the refresh plan on the next Search Console pull." })
    ] });
  }
  const byId = new Map((tickets || []).map((t2) => [t2.id, t2]));
  const rows = showAll ? pass.rows : pass.rows.slice(0, 20);
  return /* @__PURE__ */ jsxs2("section", { className: ui.card, "aria-label": "Internal link pass", children: [
    /* @__PURE__ */ jsxs2("div", { className: "flex flex-wrap items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ jsxs2("h2", { className: "text-sm font-semibold", children: [
        "Internal link pass \xB7 week ",
        pass.week
      ] }),
      /* @__PURE__ */ jsxs2("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: [
        "Positions from ",
        pass.positions === "recent" ? "the last 28 days" : "the 16-month pull",
        " \xB7 max ",
        pass.limits.maxLinksPerTarget,
        " links per target a week \xB7 each anchor once"
      ] })
    ] }),
    /* @__PURE__ */ jsx3("p", { className: `text-sm ${ui.ink}`, children: pass.note }),
    pass.rows.length ? /* @__PURE__ */ jsxs2("div", { className: "overflow-x-auto", children: [
      /* @__PURE__ */ jsxs2("table", { className: "w-full min-w-[45rem] text-left text-xs", children: [
        /* @__PURE__ */ jsx3("thead", { className: "text-xs uppercase text-[var(--social-muted,#5a6070)]", children: /* @__PURE__ */ jsxs2("tr", { children: [
          /* @__PURE__ */ jsx3("th", { className: "py-1 pr-2", children: "Source page" }),
          /* @__PURE__ */ jsx3("th", { className: "py-1 pr-2", children: "Anchor (real query)" }),
          /* @__PURE__ */ jsx3("th", { className: "py-1 pr-2", children: "Target page" }),
          /* @__PURE__ */ jsx3("th", { className: "py-1 pr-2 text-right", children: "Current position" }),
          /* @__PURE__ */ jsx3("th", { className: "py-1", children: onSetStatus ? "Approve" : "Status" })
        ] }) }),
        /* @__PURE__ */ jsx3("tbody", { children: rows.map((row) => {
          const t2 = byId.get(row.id);
          return /* @__PURE__ */ jsxs2("tr", { className: "border-t border-[var(--social-line,#e5e7eb)] align-top", children: [
            /* @__PURE__ */ jsxs2("td", { className: "py-1 pr-2", children: [
              /* @__PURE__ */ jsx3("a", { href: row.sourcePage, target: "_blank", rel: "noreferrer", className: "underline", children: pathOf(row.sourcePage) }),
              /* @__PURE__ */ jsxs2("span", { className: "block text-xs text-[var(--social-muted,#5a6070)]", children: [
                "ranks ",
                row.sourcePosition,
                " for \u201C",
                row.sourceQuery,
                "\u201D"
              ] })
            ] }),
            /* @__PURE__ */ jsxs2("td", { className: "py-1 pr-2 font-medium", children: [
              "\u201C",
              row.anchor,
              "\u201D"
            ] }),
            /* @__PURE__ */ jsx3("td", { className: "py-1 pr-2", children: /* @__PURE__ */ jsx3("a", { href: row.targetPage, target: "_blank", rel: "noreferrer", className: "underline", children: pathOf(row.targetPage) }) }),
            /* @__PURE__ */ jsxs2("td", { className: "py-1 pr-2 text-right tabular-nums", children: [
              row.targetPosition.toFixed(1),
              /* @__PURE__ */ jsxs2("span", { className: "block text-xs text-[var(--social-muted,#5a6070)]", children: [
                row.targetImpressions.toLocaleString("en-US"),
                " impr."
              ] })
            ] }),
            /* @__PURE__ */ jsx3("td", { className: "py-1", children: t2 && onSetStatus && t2.status === "open" ? /* @__PURE__ */ jsxs2("span", { className: "flex flex-wrap gap-1", children: [
              /* @__PURE__ */ jsx3("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => onSetStatus(t2.id, "approved"), children: "Approve" }),
              /* @__PURE__ */ jsx3("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => onSetStatus(t2.id, "dismissed"), children: "Dismiss" })
            ] }) : /* @__PURE__ */ jsx3("span", { children: t2 ? STATUS_LABEL[t2.status] || t2.status : "Not a ticket yet (Refresh engine)" }) })
          ] }, row.id);
        }) })
      ] }),
      pass.rows.length > 20 ? /* @__PURE__ */ jsx3("button", { type: "button", className: `${ui.secondary} mt-2`, onClick: () => setShowAll((v) => !v), children: showAll ? "Show fewer" : `Show all ${pass.rows.length}` }) : null
    ] }) : null,
    /* @__PURE__ */ jsx3("p", { className: ui.muted, children: "Approve a row before anything changes. Then Apply it (Preview first) or add the link by hand and Mark applied. Applied links are logged and their target position is re-checked next week." }),
    pass.recheck.length ? /* @__PURE__ */ jsxs2("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsx3("h3", { className: "pt-2 text-sm font-semibold", children: "Applied links, re-checked" }),
      /* @__PURE__ */ jsx3("ul", { className: "text-xs", children: pass.recheck.slice(0, 30).map((r) => /* @__PURE__ */ jsxs2("li", { className: "border-t border-[var(--social-line,#e5e7eb)] py-1", children: [
        pathOf(r.sourcePage),
        " \u2192 ",
        pathOf(r.targetPage),
        " \xB7 \u201C",
        r.anchor,
        "\u201D \xB7 position",
        " ",
        r.positionAtApply == null ? "?" : r.positionAtApply.toFixed(1),
        " \u2192 ",
        r.positionNow == null ? "not ranking" : r.positionNow.toFixed(1),
        r.change != null ? ` (${r.change > 0 ? "+" : ""}${r.change.toFixed(1)})` : ""
      ] }, r.id)) })
    ] }) : null
  ] });
}

// src/content-cleanup.tsx
import { SEO_CLEANUP_ACTION_LABELS } from "@hskrg/seo";
import { useState as useState2 } from "react";
import { jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";
var num = (n) => Math.round(n).toLocaleString("en-US");
function pathOf2(url) {
  try {
    const u = new URL(url);
    return `${u.pathname}${u.search}` || "/";
  } catch (e) {
    return url;
  }
}
var STATUS_LABEL2 = {
  open: "Waiting for approval",
  approved: "Approved, not applied",
  applied: "Applied",
  dismissed: "Dismissed"
};
function ContentCleanupPanel({
  cleanup,
  tickets,
  onSetStatus,
  busy = false
}) {
  const [showAll, setShowAll] = useState2(false);
  const [showHits, setShowHits] = useState2(false);
  if (!cleanup) {
    return /* @__PURE__ */ jsxs3("section", { className: ui.card, "aria-label": "Old blog cleanup", children: [
      /* @__PURE__ */ jsx4("h2", { className: "text-sm font-semibold", children: "Old blog cleanup" }),
      /* @__PURE__ */ jsx4("p", { className: ui.muted, children: "No cleanup table yet. It is built with the refresh plan on the next Search Console pull." })
    ] });
  }
  const byId = new Map((tickets || []).map((t2) => [t2.id, t2]));
  const rows = showAll ? cleanup.rows : cleanup.rows.slice(0, 25);
  const status = (id) => {
    const t2 = byId.get(id);
    if (t2 && onSetStatus && t2.status === "open") {
      return /* @__PURE__ */ jsxs3("span", { className: "flex flex-wrap gap-1", children: [
        /* @__PURE__ */ jsx4("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => onSetStatus(t2.id, "approved"), children: "Approve" }),
        /* @__PURE__ */ jsx4("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => onSetStatus(t2.id, "dismissed"), children: "Dismiss" })
      ] });
    }
    return /* @__PURE__ */ jsx4("span", { children: t2 ? STATUS_LABEL2[t2.status] || t2.status : "No ticket (over the weekly cap)" });
  };
  return /* @__PURE__ */ jsxs3("section", { className: ui.card, "aria-label": "Old blog cleanup", children: [
    /* @__PURE__ */ jsxs3("div", { className: "flex flex-wrap items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ jsx4("h2", { className: "text-sm font-semibold", children: "Old blog cleanup" }),
      /* @__PURE__ */ jsxs3("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: [
        "Thin under ",
        num(cleanup.thresholds.thinWords),
        " words \xB7 noindex under ",
        num(cleanup.thresholds.lowValueImpressions),
        " impressions in 16 months \xB7 merge when a stronger page wins ",
        Math.round(cleanup.thresholds.overlapShare * 100),
        "%+"
      ] })
    ] }),
    /* @__PURE__ */ jsx4("p", { className: `text-sm ${ui.ink}`, children: cleanup.note }),
    cleanup.rows.length ? /* @__PURE__ */ jsxs3("div", { className: "overflow-x-auto", children: [
      /* @__PURE__ */ jsxs3("table", { className: "w-full min-w-[53.75rem] text-left text-xs", children: [
        /* @__PURE__ */ jsx4("thead", { className: "text-xs uppercase text-[var(--social-muted,#5a6070)]", children: /* @__PURE__ */ jsxs3("tr", { children: [
          /* @__PURE__ */ jsx4("th", { className: "py-1 pr-2", children: "Post" }),
          /* @__PURE__ */ jsx4("th", { className: "py-1 pr-2 text-right", children: "Words" }),
          /* @__PURE__ */ jsx4("th", { className: "py-1 pr-2 text-right", children: "Clicks" }),
          /* @__PURE__ */ jsx4("th", { className: "py-1 pr-2 text-right", children: "Impressions" }),
          /* @__PURE__ */ jsx4("th", { className: "py-1 pr-2 text-right", children: "Cannibalization" }),
          /* @__PURE__ */ jsx4("th", { className: "py-1 pr-2", children: "Recommendation" }),
          /* @__PURE__ */ jsx4("th", { className: "py-1", children: onSetStatus ? "Approve" : "Status" })
        ] }) }),
        /* @__PURE__ */ jsx4("tbody", { children: rows.map((row) => /* @__PURE__ */ jsxs3("tr", { className: "border-t border-[var(--social-line,#e5e7eb)] align-top", children: [
          /* @__PURE__ */ jsxs3("td", { className: "py-1 pr-2", children: [
            /* @__PURE__ */ jsx4("a", { href: row.page, target: "_blank", rel: "noreferrer", className: "underline", children: pathOf2(row.page) }),
            /* @__PURE__ */ jsxs3("span", { className: "block text-xs text-[var(--social-muted,#5a6070)]", children: [
              row.publishedAt ? `${row.publishedAt.slice(0, 10)} \xB7 ` : "",
              row.topQuery ? `top query \u201C${row.topQuery}\u201D` : "no Search Console rows"
            ] })
          ] }),
          /* @__PURE__ */ jsx4("td", { className: "py-1 pr-2 text-right tabular-nums", children: row.words == null ? "?" : num(row.words) }),
          /* @__PURE__ */ jsx4("td", { className: "py-1 pr-2 text-right tabular-nums", children: num(row.clicks) }),
          /* @__PURE__ */ jsx4("td", { className: "py-1 pr-2 text-right tabular-nums", children: num(row.impressions) }),
          /* @__PURE__ */ jsx4("td", { className: "py-1 pr-2 text-right tabular-nums", title: row.overlaps.map((o) => `\u201C${o.query}\u201D: ${pathOf2(o.otherPage)} at ${o.otherPosition}`).join("\n"), children: row.cannibalizationHits }),
          /* @__PURE__ */ jsxs3("td", { className: "py-1 pr-2", children: [
            /* @__PURE__ */ jsx4("span", { className: "font-medium", children: SEO_CLEANUP_ACTION_LABELS[row.action] }),
            row.mergeInto ? /* @__PURE__ */ jsxs3("span", { children: [
              " into ",
              pathOf2(row.mergeInto)
            ] }) : null,
            /* @__PURE__ */ jsx4("span", { className: "block text-xs text-[var(--social-muted,#5a6070)]", children: row.reason })
          ] }),
          /* @__PURE__ */ jsx4("td", { className: "py-1", children: status(row.id) })
        ] }, row.id)) })
      ] }),
      cleanup.rows.length > 25 ? /* @__PURE__ */ jsx4("button", { type: "button", className: `${ui.secondary} mt-2`, onClick: () => setShowAll((v) => !v), children: showAll ? "Show fewer" : `Show all ${cleanup.rows.length}` }) : null
    ] }) : null,
    cleanup.cannibalization.length ? /* @__PURE__ */ jsxs3("div", { className: "pt-2", children: [
      /* @__PURE__ */ jsxs3("button", { type: "button", className: ui.secondary, onClick: () => setShowHits((v) => !v), children: [
        showHits ? "Hide" : "Show",
        " queries where 2+ pages compete (",
        cleanup.cannibalization.length,
        ")"
      ] }),
      showHits ? /* @__PURE__ */ jsx4("ul", { className: "mt-2 text-xs", children: cleanup.cannibalization.map((h) => /* @__PURE__ */ jsxs3("li", { className: "border-t border-[var(--social-line,#e5e7eb)] py-1", children: [
        /* @__PURE__ */ jsxs3("span", { className: "font-medium", children: [
          "\u201C",
          h.query,
          "\u201D"
        ] }),
        " (",
        h.severity,
        ") \xB7 keep ",
        pathOf2(h.keep),
        " \xB7",
        " ",
        h.pages.map((p) => `${pathOf2(p.url)} pos ${p.position} / ${num(p.impressions)} impr.`).join(" \xB7 "),
        onSetStatus && byId.has(h.id) ? /* @__PURE__ */ jsx4("span", { className: "ml-2 inline-block", children: status(h.id) }) : null
      ] }, h.id)) }) : null
    ] }) : null,
    /* @__PURE__ */ jsx4("p", { className: ui.muted, children: "Approve a row before anything changes. Merges are a 301 written as code in a PR; noindex is set by a person. Nothing is deleted, redirected or noindexed automatically." })
  ] });
}

// src/engine.tsx
import { jsx as jsx5, jsxs as jsxs4 } from "react/jsx-runtime";
function SeoEngine({
  api,
  /** Brand ops desk only. Never show Grok/Rob fleet routing on tenant desks. */
  showFleetOpsHints = false,
  gscLink = null
}) {
  var _a, _b;
  const [meta, setMeta] = useState3({
    hasGsc: false,
    hasAudit: false,
    hasQueryPages: false
  });
  const [engine, setEngine] = useState3(null);
  const [err, setErr] = useState3(null);
  const [busy, setBusy] = useState3(false);
  const [ready, setReady] = useState3(false);
  const load = useCallback(async () => {
    const out = await api.loadEngine();
    setEngine(out.engine);
    setMeta({ hasGsc: out.hasGsc, hasAudit: out.hasAudit, hasQueryPages: out.hasQueryPages });
  }, [api]);
  useEffect(() => {
    let cancelled = false;
    setReady(false);
    void load().catch((e) => {
      if (!cancelled) setErr(e instanceof Error ? e.message : String(e));
    }).finally(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [load]);
  async function run(task) {
    setBusy(true);
    setErr(null);
    try {
      await task();
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }
  const refresh = () => run(async () => {
    const out = await api.runEngine();
    setEngine(out.engine);
    await load();
  });
  const setFix = (id, status) => run(async () => {
    const out = await api.setFixStatus(id, status);
    setEngine(out.engine);
    if (typeof out.notice === "string" && out.notice) {
      setErr(out.notice);
    }
    await load();
  });
  const inLinkTable = (t2) => Boolean(engine == null ? void 0 : engine.linkPass) && t2.issueId === "gsc_internal_link";
  const openFixes = (_a = engine == null ? void 0 : engine.fixTickets.filter((t2) => t2.status === "open" && !inLinkTable(t2))) != null ? _a : [];
  const approvedFixes = (_b = engine == null ? void 0 : engine.fixTickets.filter((t2) => t2.status === "approved")) != null ? _b : [];
  return /* @__PURE__ */ jsxs4("section", { className: "space-y-6", "aria-label": "SEO engine", children: [
    /* @__PURE__ */ jsxs4("div", { className: ui.card, children: [
      /* @__PURE__ */ jsxs4("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxs4("div", { children: [
          /* @__PURE__ */ jsx5("h2", { className: ui.title, children: "SEO engine" }),
          /* @__PURE__ */ jsx5("p", { className: `${ui.muted} whitespace-pre-line`, children: `Fix tickets from the technical crawl.
Refresh after Search Console pull or a site audit.` })
        ] }),
        /* @__PURE__ */ jsx5("button", { type: "button", className: ui.primary, disabled: busy || !ready, onClick: () => void refresh(), children: busy ? "Working" : "Refresh engine" })
      ] }),
      !ready ? /* @__PURE__ */ jsx5(PanelSkeleton, { label: "Loading fix tickets", rows: 1 }) : /* @__PURE__ */ jsxs4("div", { className: `text-xs ${ui.muted}`, children: [
        /* @__PURE__ */ jsx5("ul", { className: "flex flex-wrap gap-x-4 gap-y-1", "aria-label": "Data ready for the engine", children: [
          ["Search Console", meta.hasGsc || (gscLink == null ? void 0 : gscLink.state) === "connected"],
          ["Page data", Boolean(meta.hasQueryPages)],
          ["Site audit", meta.hasAudit]
        ].map(([label, ok]) => /* @__PURE__ */ jsxs4("li", { children: [
          /* @__PURE__ */ jsx5("span", { "aria-hidden": "true", children: ok ? "\u2713" : "\u25CB" }),
          " ",
          label,
          /* @__PURE__ */ jsx5("span", { className: "sr-only", children: ok ? " ready" : " missing" })
        ] }, label)) }),
        /* @__PURE__ */ jsxs4("p", { className: "mt-1", children: [
          `${openFixes.length} open \xB7 ${approvedFixes.length} approved`,
          /* @__PURE__ */ jsx5(
            Hint,
            {
              text: `${openFixes.length} open and ${approvedFixes.length} approved awaiting apply.${(engine == null ? void 0 : engine.refreshedAt) ? ` Last run ${new Date(engine.refreshedAt).toLocaleString()}.` : ""}`
            }
          )
        ] }),
        (gscLink == null ? void 0 : gscLink.state) === "needs_reconnect" ? /* @__PURE__ */ jsx5("p", { className: "mt-1", children: gscLink.reason || "Search Console needs reconnect." }) : (gscLink == null ? void 0 : gscLink.state) === "not_connected" ? /* @__PURE__ */ jsx5("p", { className: "mt-1", children: "Search Console not connected. Map a property, then pull." }) : !meta.hasGsc && !meta.hasAudit ? /* @__PURE__ */ jsx5("p", { className: "mt-1", children: "Search Console is connected. Pull rankings, then refresh the engine." }) : null
      ] }),
      err ? /* @__PURE__ */ jsx5("p", { className: ui.error, children: err }) : null
    ] }),
    /* @__PURE__ */ jsxs4("div", { className: ui.card, children: [
      /* @__PURE__ */ jsx5("h3", { className: ui.subtitle, children: "Approve site fixes" }),
      /* @__PURE__ */ jsxs4("p", { className: ui.muted, children: [
        "Audit issues become fix tickets here.",
        /* @__PURE__ */ jsx5(
          Hint,
          {
            text: showFleetOpsHints ? `SEO-only fixes (titles, meta, canonicals, H1s, links, redirects, schema, indexability): Staff may Approve and apply.
Code changes (CSS, JS, layout, broken assets, server): leave open until an engineer applies the fix, then Mark applied.
Path: Technical, Run technical crawl, then Refresh engine.` : `SEO-only fixes (titles, meta, canonicals, H1s, links, redirects, schema, indexability): Approve when the fix is ready, then Mark applied after it is live.
Code changes (CSS, JS, layout, broken assets, server): leave open until an engineer applies the fix, then Mark applied.
Path: Technical, Run technical crawl, then Refresh engine.`
          }
        )
      ] }),
      !ready ? /* @__PURE__ */ jsx5(PanelSkeleton, { label: "Loading approved and open fix tickets", rows: 2 }) : null,
      ready && !openFixes.length && !approvedFixes.length ? /* @__PURE__ */ jsx5("p", { className: `${ui.muted} whitespace-pre-line`, children: `No fix tickets yet.
1. Open Technical and run Technical crawl.
2. Come back here and click Refresh engine.
3. Approve open tickets. After apply on the live site, Mark applied.` }) : null,
      openFixes.length ? /* @__PURE__ */ jsx5("ul", { className: "space-y-3", children: openFixes.slice(0, 40).map((t2) => /* @__PURE__ */ jsxs4("li", { className: ui.soft, children: [
        /* @__PURE__ */ jsxs4("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsx5("p", { className: `font-medium ${ui.ink}`, children: t2.title }),
          /* @__PURE__ */ jsx5("span", { className: "rounded border border-[var(--social-border,#e5e7eb)] px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-[var(--social-muted,#5a6070)]", children: t2.applyKind === "code_change" ? "Code change" : "SEO-only" })
        ] }),
        /* @__PURE__ */ jsx5("p", { className: `mt-1 whitespace-pre-line ${ui.muted}`, children: t2.proposedFix }),
        /* @__PURE__ */ jsx5("p", { className: "mt-1 truncate text-xs text-[var(--social-muted,#5a6070)]", children: t2.url }),
        /* @__PURE__ */ jsxs4("div", { className: "mt-2 flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsx5("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void setFix(t2.id, "approved"), children: "Approve" }),
          /* @__PURE__ */ jsx5("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void setFix(t2.id, "dismissed"), children: "Dismiss" })
        ] })
      ] }, t2.id)) }) : null,
      approvedFixes.length ? /* @__PURE__ */ jsxs4("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsx5("h4", { className: `text-sm font-semibold ${ui.ink}`, children: `Approved \xB7 ready to apply (${approvedFixes.length}). Mark applied after the live fix.` }),
        /* @__PURE__ */ jsx5("ul", { className: "space-y-3", children: approvedFixes.slice(0, 40).map((t2) => /* @__PURE__ */ jsxs4("li", { className: ui.soft, children: [
          /* @__PURE__ */ jsxs4("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ jsx5("p", { className: `font-medium ${ui.ink}`, children: t2.title }),
            /* @__PURE__ */ jsx5("span", { className: "rounded border border-[var(--social-border,#e5e7eb)] px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-[var(--social-muted,#5a6070)]", children: t2.applyKind === "code_change" ? "Code change" : "SEO-only" })
          ] }),
          /* @__PURE__ */ jsx5("p", { className: `mt-1 whitespace-pre-line ${ui.muted}`, children: t2.proposedFix }),
          /* @__PURE__ */ jsx5("p", { className: "mt-1 truncate text-xs text-[var(--social-muted,#5a6070)]", children: t2.url }),
          /* @__PURE__ */ jsx5("button", { type: "button", className: ui.primary, disabled: busy, onClick: () => void setFix(t2.id, "applied"), children: "Mark applied" })
        ] }, t2.id)) })
      ] }) : null
    ] }),
    (engine == null ? void 0 : engine.linkPass) ? /* @__PURE__ */ jsx5(LinkPassPanel, { pass: engine.linkPass, tickets: engine.fixTickets, busy, onSetStatus: (id, status) => void setFix(id, status) }) : null,
    (engine == null ? void 0 : engine.cleanup) ? /* @__PURE__ */ jsx5(ContentCleanupPanel, { cleanup: engine.cleanup, tickets: engine.fixTickets, busy, onSetStatus: (id, status) => void setFix(id, status) }) : null,
    (engine == null ? void 0 : engine.lastReport) ? /* @__PURE__ */ jsxs4("div", { className: ui.card, children: [
      /* @__PURE__ */ jsx5("h3", { className: ui.subtitle, children: "Report snapshot" }),
      /* @__PURE__ */ jsx5("p", { className: `${ui.muted} whitespace-pre-line`, children: `${engine.lastReport.period}
Clicks ${engine.lastReport.gsc.clicks.toLocaleString()}. Impressions ${engine.lastReport.gsc.impressions.toLocaleString()}. CTR ${(engine.lastReport.gsc.ctr * 100).toFixed(1)}%.
Open ${openFixes.length}. Approved awaiting apply ${approvedFixes.length}.` })
    ] }) : null
  ] });
}

// src/technical.tsx
import { useCallback as useCallback2, useEffect as useEffect2, useState as useState4 } from "react";

// src/psi.ts
var PSI_ANONYMOUS_PROJECT = "583797351490";
var PSI_AUTH_MISSING_FRIENDLY = "PageSpeed uses the same SEO Google connection as Search Console. Connect Google on SEO \u2192 Dashboard, then Sample PageSpeed again.";
var PSI_QUOTA_FRIENDLY = "PageSpeed daily quota is used up for this SEO Google project. Samples pause until tomorrow UTC.";
function isPsiAnonymousProjectError(msg) {
  if (!msg) return false;
  return new RegExp(PSI_ANONYMOUS_PROJECT).test(msg);
}
function isPsiQuotaError(msg) {
  if (!msg) return false;
  if (isPsiAnonymousProjectError(msg)) return false;
  if (/SEO Google connection|PAGESPEED_API_KEY|anonymous pool|Connect Google/i.test(msg)) return false;
  return /quota|Queries per day|rate.?limit|PageSpeed daily quota/i.test(msg);
}
function formatPsiError(msg) {
  if (!msg) return null;
  if (isPsiAnonymousProjectError(msg) || /SEO Google connection|PAGESPEED_API_KEY|anonymous pool|Connect Google|API key is not set/i.test(msg)) {
    return PSI_AUTH_MISSING_FRIENDLY;
  }
  return isPsiQuotaError(msg) ? PSI_QUOTA_FRIENDLY : msg;
}

// src/technical.tsx
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
var SEVERITY_STYLE = {
  error: "bg-red-100 text-red-800",
  warning: "bg-amber-100 text-amber-900",
  notice: "bg-sky-100 text-sky-900"
};
function healthTone(score) {
  if (score >= 80) return "text-emerald-700";
  if (score >= 50) return "text-amber-700";
  return "text-red-700";
}
function SeoTechnical({ api }) {
  var _a, _b, _c;
  const [view, setView] = useState4(null);
  const [status, setStatus] = useState4("");
  const [busy, setBusy] = useState4(false);
  const [psiBusy, setPsiBusy] = useState4(false);
  const [maxPages, setMaxPages] = useState4(40);
  const [renderJs, setRenderJs] = useState4(false);
  const [open2, setOpen] = useState4(null);
  const load = useCallback2(async () => {
    setView(await api.loadTechnical());
  }, [api]);
  useEffect2(() => {
    void load().catch((err) => setStatus(err instanceof Error ? err.message : "Load failed"));
  }, [load]);
  useEffect2(() => {
    if (!(view == null ? void 0 : view.dfsTask)) return;
    const t2 = setInterval(() => {
      void load().catch(() => void 0);
    }, 15e3);
    return () => clearInterval(t2);
  }, [view == null ? void 0 : view.dfsTask, load]);
  async function runCrawl() {
    var _a2, _b2, _c2;
    setBusy(true);
    setStatus("");
    try {
      const next = await api.runFreeCrawl({ maxPages });
      setView(next);
      setStatus(
        `Technical crawl finished. ${(_c2 = (_b2 = (_a2 = next.overview) == null ? void 0 : _a2.issues) == null ? void 0 : _b2.length) != null ? _c2 : 0} issue groups.
Open Engine \u2192 Refresh engine so Approve site fixes tickets appear.`
      );
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Crawl failed");
    } finally {
      setBusy(false);
    }
  }
  async function runPsi() {
    if (!api.samplePsi) return;
    setPsiBusy(true);
    setStatus("");
    try {
      const out = await api.samplePsi();
      setView((prev) => prev ? __spreadProps(__spreadValues({}, prev), { lastPsi: out.lastPsi }) : prev);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "PageSpeed failed");
    } finally {
      setPsiBusy(false);
    }
  }
  async function startDfs() {
    if (!api.startDfsAudit) return;
    setBusy(true);
    setStatus("");
    try {
      const next = await api.startDfsAudit({ maxPages, renderJs });
      setView(next);
      setStatus("Site crawl started.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Site audit failed");
    } finally {
      setBusy(false);
    }
  }
  const o = view == null ? void 0 : view.overview;
  const psi = view == null ? void 0 : view.lastPsi;
  return /* @__PURE__ */ jsxs5("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxs5("div", { className: ui.card, children: [
      /* @__PURE__ */ jsxs5("div", { className: "flex flex-wrap items-end justify-between gap-3", children: [
        /* @__PURE__ */ jsxs5("div", { children: [
          /* @__PURE__ */ jsx6("h2", { className: ui.title, children: "Quick crawl" }),
          /* @__PURE__ */ jsx6("p", { className: `${ui.muted} whitespace-pre-line`, children: `Crawls your site and saves an issues overview.
Engine uses it to open fix tickets.` })
        ] }),
        /* @__PURE__ */ jsxs5("div", { className: "flex flex-wrap items-center gap-3 text-xs text-[var(--social-muted,#5a6070)]", children: [
          /* @__PURE__ */ jsxs5("label", { className: "flex items-center gap-1", children: [
            "Max pages",
            /* @__PURE__ */ jsx6(
              "input",
              {
                type: "number",
                min: 10,
                max: 80,
                value: maxPages,
                onChange: (e) => setMaxPages(Math.min(80, Math.max(10, Number(e.target.value) || 40))),
                className: `w-20 ${ui.input}`
              }
            )
          ] }),
          /* @__PURE__ */ jsx6("button", { type: "button", className: ui.primary, disabled: busy, onClick: () => void runCrawl(), children: busy ? "Crawling\u2026" : "Run technical crawl" }),
          api.samplePsi ? /* @__PURE__ */ jsx6("button", { type: "button", className: ui.secondary, disabled: psiBusy, onClick: () => void runPsi(), children: psiBusy ? "Sampling\u2026" : "Sample PageSpeed (CWV)" }) : null
        ] })
      ] }),
      status ? /* @__PURE__ */ jsx6("p", { className: ui.warn, children: status }) : null,
      (view == null ? void 0 : view.notice) ? /* @__PURE__ */ jsx6("p", { className: ui.warn, children: view.notice }) : null
    ] }),
    api.samplePsi ? /* @__PURE__ */ jsxs5("div", { className: ui.card, children: [
      /* @__PURE__ */ jsx6("h3", { className: ui.subtitle, children: "Core Web Vitals" }),
      /* @__PURE__ */ jsxs5("p", { className: ui.muted, children: [
        "Core Web Vitals sample",
        /* @__PURE__ */ jsx6(Hint, { text: "Uses the same Google connection as Search Console. The quick crawl does not call PageSpeed." })
      ] }),
      psi ? /* @__PURE__ */ jsxs5("p", { className: ui.muted, children: [
        "Score ",
        /* @__PURE__ */ jsx6("strong", { className: ui.ink, children: (_a = psi.performanceScore) != null ? _a : "\u2014" }),
        " \xB7 ",
        "LCP ",
        /* @__PURE__ */ jsx6("strong", { className: ui.ink, children: psi.lcpMs != null ? `${Math.round(psi.lcpMs)}ms` : "\u2014" }),
        " \xB7 ",
        "CLS ",
        /* @__PURE__ */ jsx6("strong", { className: ui.ink, children: psi.cls != null ? psi.cls.toFixed(3) : "\u2014" }),
        " \xB7 ",
        "INP ",
        /* @__PURE__ */ jsx6("strong", { className: ui.ink, children: psi.inpMs != null ? `${Math.round(psi.inpMs)}ms` : "\u2014" }),
        /* @__PURE__ */ jsx6("br", {}),
        /* @__PURE__ */ jsxs5("span", { className: "text-xs", children: [
          psi.url,
          " \xB7 ",
          new Date(psi.sampledAt).toLocaleString()
        ] }),
        psi.error ? /* @__PURE__ */ jsx6("span", { className: "mt-1 block text-xs text-amber-800", children: formatPsiError(psi.error) }) : null
      ] }) : /* @__PURE__ */ jsx6("p", { className: ui.muted, children: "No sample yet. Connect Google in Settings to sample PageSpeed." })
    ] }) : null,
    api.startDfsAudit && (view == null ? void 0 : view.dfsConfigured) !== false ? /* @__PURE__ */ jsxs5("div", { className: ui.card, children: [
      /* @__PURE__ */ jsx6("h3", { className: ui.subtitle, children: "Site audit" }),
      /* @__PURE__ */ jsxs5("p", { className: ui.muted, children: [
        "Deeper crawl of your pages.",
        /* @__PURE__ */ jsx6(Hint, { text: "Use the quick crawl above for day-to-day fix tickets." })
      ] }),
      /* @__PURE__ */ jsxs5("div", { className: "flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ jsxs5("label", { className: `flex items-center gap-2 text-xs ${ui.muted}`, children: [
          /* @__PURE__ */ jsx6("input", { type: "checkbox", checked: renderJs, onChange: (e) => setRenderJs(e.target.checked) }),
          "Render JavaScript"
        ] }),
        /* @__PURE__ */ jsx6("button", { type: "button", className: ui.secondary, disabled: busy || Boolean(view == null ? void 0 : view.dfsTask), onClick: () => void startDfs(), children: (view == null ? void 0 : view.dfsTask) ? "Crawl running\u2026" : "Start site audit" }),
        (view == null ? void 0 : view.dfsTask) && api.cancelDfs ? /* @__PURE__ */ jsx6(
          "button",
          {
            type: "button",
            className: ui.secondary,
            disabled: busy,
            onClick: () => void (async () => {
              setBusy(true);
              try {
                setView(await api.cancelDfs());
              } finally {
                setBusy(false);
              }
            })(),
            children: "Cancel"
          }
        ) : null
      ] }),
      (view == null ? void 0 : view.dfsTask) ? /* @__PURE__ */ jsxs5("div", { className: ui.muted, children: [
        /* @__PURE__ */ jsx6("p", { children: view.dfsTask.pagesCrawled != null ? `Crawled ${view.dfsTask.pagesCrawled} pages on ${view.dfsTask.domain}.` : `Crawling ${view.dfsTask.domain}\u2026` }),
        view.dfsTask.pagesCrawled != null ? /* @__PURE__ */ jsx6(
          "progress",
          {
            className: "mt-1 h-2 w-full",
            value: view.dfsTask.pagesCrawled,
            max: Math.max(view.dfsTask.pagesCrawled + ((_b = view.dfsTask.pagesInQueue) != null ? _b : 0), maxPages, 1),
            "aria-label": "Site audit progress"
          }
        ) : null
      ] }) : null
    ] }) : null,
    (view == null ? void 0 : view.reportSummary) ? /* @__PURE__ */ jsx6("ul", { className: "grid gap-3 sm:grid-cols-3", children: [
      ["Pages", view.reportSummary.pagesCrawled],
      ["On-page", view.reportSummary.onPageIssues],
      ["3XX", (_c = view.reportSummary.internal3xx) != null ? _c : 0]
    ].map(([label, n]) => /* @__PURE__ */ jsxs5("li", { className: `${ui.soft} text-center`, children: [
      /* @__PURE__ */ jsx6("p", { className: "text-2xl font-bold tabular-nums", children: n }),
      /* @__PURE__ */ jsx6("p", { className: "text-xs uppercase text-[var(--social-muted,#5a6070)]", children: label })
    ] }, String(label))) }) : null,
    o ? /* @__PURE__ */ jsxs5("div", { className: ui.card, children: [
      /* @__PURE__ */ jsxs5("div", { className: "flex flex-wrap items-baseline justify-between gap-2", children: [
        /* @__PURE__ */ jsx6("h3", { className: ui.subtitle, children: "Issues overview" }),
        typeof o.healthScore === "number" ? /* @__PURE__ */ jsxs5("p", { className: `text-sm font-semibold ${healthTone(o.healthScore)}`, children: [
          "Health ",
          o.healthScore
        ] }) : null
      ] }),
      o.generatedAt ? /* @__PURE__ */ jsxs5("p", { className: `text-xs ${ui.muted}`, children: [
        "From ",
        new Date(o.generatedAt).toLocaleString()
      ] }) : null,
      !o.issues.length ? /* @__PURE__ */ jsx6("p", { className: ui.muted, children: "No issue groups in the last crawl." }) : null,
      /* @__PURE__ */ jsx6("ul", { className: "space-y-2", children: o.issues.map((issue) => /* @__PURE__ */ jsxs5("li", { className: ui.soft, children: [
        /* @__PURE__ */ jsxs5("button", { type: "button", className: "flex w-full flex-wrap items-center justify-between gap-2 text-left", onClick: () => setOpen(open2 === issue.id ? null : issue.id), children: [
          /* @__PURE__ */ jsx6("span", { className: `font-medium ${ui.ink}`, children: issue.title }),
          /* @__PURE__ */ jsxs5("span", { className: `rounded px-2 py-0.5 text-xs font-semibold ${SEVERITY_STYLE[issue.severity] || SEVERITY_STYLE.notice}`, children: [
            issue.severity,
            " \xB7 ",
            issue.count
          ] })
        ] }),
        open2 === issue.id ? /* @__PURE__ */ jsxs5("div", { className: "mt-2 space-y-1 text-xs text-[var(--social-muted,#5a6070)]", children: [
          issue.howToFix ? /* @__PURE__ */ jsx6("p", { className: "whitespace-pre-line", children: issue.howToFix }) : null,
          /* @__PURE__ */ jsx6("ul", { className: "max-h-40 space-y-1 overflow-y-auto", children: issue.urls.slice(0, 20).map((url) => /* @__PURE__ */ jsx6("li", { className: "truncate", children: /* @__PURE__ */ jsx6("a", { href: url, target: "_blank", rel: "noreferrer", className: "underline", children: url }) }, url)) })
        ] }) : null
      ] }, issue.id)) })
    ] }) : /* @__PURE__ */ jsx6("p", { className: ui.muted, children: "No crawl saved yet." })
  ] });
}

// src/desk.tsx
import { jsx as jsx7, jsxs as jsxs6 } from "react/jsx-runtime";
function tabFromUrl(ids) {
  if (typeof window === "undefined") return null;
  const raw = new URLSearchParams(window.location.search).get("tab");
  return raw && ids.includes(raw) ? raw : null;
}
function SeoDesk({
  api,
  initialTab = "technical",
  extraTabs = [],
  leadingTabs = []
}) {
  const tabs = [
    ...leadingTabs.map((t2) => [t2.id, t2.label]),
    ["technical", "Technical"],
    ["engine", "Engine"],
    ...extraTabs.map((t2) => [t2.id, t2.label])
  ];
  const [tab, setTab] = useState5(initialTab);
  useEffect3(() => {
    const fromUrl = tabFromUrl(tabs.map(([id]) => id));
    if (fromUrl) setTab(fromUrl);
  }, []);
  function go(id) {
    setTab(id);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", id);
    window.history.replaceState(null, "", url);
  }
  const leading = leadingTabs.find((t2) => t2.id === tab);
  const extra = extraTabs.find((t2) => t2.id === tab);
  return /* @__PURE__ */ jsxs6("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsx7("div", { className: "flex flex-wrap gap-2 border-b border-[var(--social-line,#e5e7eb)] pb-2", role: "tablist", children: tabs.map(([id, text]) => /* @__PURE__ */ jsx7(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": tab === id,
        className: `rounded-lg px-3 py-1.5 text-xs font-semibold ${tab === id ? "bg-[var(--social-accent,#0f172a)] text-white" : `${ui.ink} hover:bg-[var(--social-soft,#f3f4f6)]`}`,
        onClick: () => go(id),
        children: text
      },
      id
    )) }),
    leading ? leading.render() : null,
    tab === "technical" ? /* @__PURE__ */ jsx7(SeoTechnical, { api }) : null,
    tab === "engine" ? /* @__PURE__ */ jsx7(SeoEngine, { api }) : null,
    extra ? extra.render() : null
  ] });
}

// src/desk-shell.tsx
import { useEffect as useEffect9, useState as useState13 } from "react";

// src/connect.ts
function canStartGoogleConnect(api) {
  return Boolean(api.integrationsUrl || api.integrationsPost || api.connectUrl);
}
async function googleConnectUrl(api, tool) {
  try {
    if (api.integrationsPost) {
      const started = await api.integrationsPost("start_auth", { tool, returnPath: api.settingsHref });
      const url = started == null ? void 0 : started.authUrl;
      if (typeof url === "string" && url) return { url };
      const why = typeof (started == null ? void 0 : started.message) === "string" ? started.message : typeof (started == null ? void 0 : started.error) === "string" ? started.error : "";
      if (!api.connectUrl) return { error: why || "Could not start Google sign-in" };
    }
    if (api.connectUrl) {
      const url = await api.connectUrl(tool);
      if (typeof url === "string" && url) return { url };
    }
    return { error: "Google sign-in is not set up on this desk." };
  } catch (err) {
    return { error: err instanceof Error && err.message ? err.message : "Could not start Google sign-in" };
  }
}

// src/connections.tsx
import { linksFromWorkspace } from "@hskrg/seo";
import { jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
var PILL = {
  connected: "bg-emerald-100 text-emerald-900",
  needs_reconnect: "bg-amber-100 text-amber-950",
  not_connected: "bg-neutral-200 text-neutral-700"
};
var PILL_LABEL = {
  connected: "Connected",
  needs_reconnect: "Needs reconnect",
  not_connected: "Not connected"
};
function when(iso) {
  if (!iso) return "";
  const t2 = Date.parse(iso);
  if (!Number.isFinite(t2)) return "";
  return new Date(t2).toLocaleString();
}
function ConnectionsStrip({
  links,
  busy,
  onConnect
}) {
  return /* @__PURE__ */ jsx8("section", { "aria-label": "Connections", className: "grid gap-2 sm:grid-cols-2 xl:grid-cols-5", children: links.map((link) => {
    const pulled = when(link.lastPulled);
    return /* @__PURE__ */ jsxs7("article", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-3", children: [
      /* @__PURE__ */ jsxs7("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsx8("h2", { className: "text-sm font-semibold text-[var(--social-ink,#1a1a1a)]", children: link.label }),
        /* @__PURE__ */ jsx8("span", { className: `rounded-full px-2 py-0.5 text-xs font-semibold ${link.pill ? "bg-neutral-200 text-neutral-800" : PILL[link.state]}`, children: link.pill || PILL_LABEL[link.state] })
      ] }),
      link.action !== "none" && link.state === "connected" ? /* @__PURE__ */ jsx8("p", { className: "mt-2 text-xs text-[var(--social-muted,#5a6070)]", children: [link.account, link.property, pulled ? `Pulled ${pulled}` : ""].filter(Boolean).join(" \xB7 ") || "Connected" }) : null,
      link.action === "none" && link.reason && link.reason !== link.pill ? /* @__PURE__ */ jsx8("p", { className: "mt-2 text-xs text-[var(--social-muted,#5a6070)]", children: link.reason }) : null,
      link.action !== "none" && link.state === "needs_reconnect" ? /* @__PURE__ */ jsxs7("div", { className: "mt-2 space-y-2", children: [
        /* @__PURE__ */ jsx8("p", { className: "text-xs text-amber-950", children: link.reason }),
        /* @__PURE__ */ jsx8(
          "button",
          {
            type: "button",
            disabled: busy,
            className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-2 py-1 text-xs font-bold text-white disabled:opacity-50",
            onClick: () => onConnect(link),
            children: "Reconnect"
          }
        )
      ] }) : null,
      link.action !== "none" && link.state === "not_connected" ? /* @__PURE__ */ jsx8(
        "button",
        {
          type: "button",
          disabled: busy,
          className: "mt-2 rounded-lg border border-[var(--social-line,#e5e7eb)] px-2 py-1 text-xs font-semibold disabled:opacity-50",
          onClick: () => onConnect(link),
          children: "Connect"
        }
      ) : null
    ] }, link.id);
  }) });
}
function emptyDeskLinks(workspaceId) {
  return linksFromWorkspace({}, { workspaceId });
}
async function loadDeskLinks(api) {
  const json = await api.get().catch(() => ({}));
  return { links: linksFromWorkspace(json, { workspaceId: api.workspaceId }), json };
}

// src/panels.tsx
import { useCallback as useCallback3, useEffect as useEffect7, useState as useState9 } from "react";

// src/on-page-score.ts
import { SEO_PAGE_CHECKS, SEO_SCORE_ID } from "@hskrg/seo/checklist";
function scoreOnPage(on, opts) {
  const passed = [];
  const failed = [];
  for (const check of SEO_PAGE_CHECKS) {
    if (check.id === "seo.money-title" && !(opts == null ? void 0 : opts.isMoneyUrl)) continue;
    const r = check.run({ page: on, isMoneyUrl: opts == null ? void 0 : opts.isMoneyUrl });
    (r.pass ? passed : failed).push(SEO_SCORE_ID[check.id] || check.id);
  }
  return { score: passed.length, max: passed.length + failed.length, passed, failed };
}
var CRAWL_CHECK_IDS = ["has_title", "has_meta", "has_canonical", "single_h1", "has_og", "has_twitter"];
function scoreCrawledPage(page, issue) {
  var _a, _b, _c, _d;
  const on = (_a = issue == null ? void 0 : issue.onPage) != null ? _a : page.onPage;
  if (on) return scoreOnPage(on, { isMoneyUrl: true });
  const ok = !page.redirects && ((_b = page.status) != null ? _b : 0) >= 200 && ((_c = page.status) != null ? _c : 0) < 300 && Boolean(page.title);
  if (!ok) return null;
  const passed = [...CRAWL_CHECK_IDS];
  const failed = [];
  if ((((_d = page.title) == null ? void 0 : _d.length) || 0) >= 20) passed.push("money_title_substance");
  else failed.push("money_title_substance");
  return { score: passed.length, max: passed.length + failed.length, passed, failed };
}

// src/seo-checklist-panel.tsx
import { useEffect as useEffect5, useState as useState7 } from "react";

// ../preflight/dist/ui.js
import { useEffect as useEffect4, useState as useState6 } from "react";
import { jsx as jsx9, jsxs as jsxs8 } from "react/jsx-runtime";
var PREFLIGHT_GROUPS = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
function preflightChecklistSummary(rows) {
  const applicable = rows.filter((r) => r.state !== "not_applicable");
  const passed = applicable.filter((r) => r.state === "pass").length;
  const failed = applicable.filter((r) => r.state === "fail").length;
  const pending = applicable.filter((r) => r.state === "pending").length;
  const parts = [`${passed}/${applicable.length} passed`];
  if (failed) parts.push(`${failed} ${failed === 1 ? "needs" : "need"} fix`);
  if (pending) parts.push(`${pending} not checked yet`);
  return { total: applicable.length, passed, failed, pending, notApplicable: rows.length - applicable.length, line: parts.join(" \xB7 ") };
}
function groupPreflightRows(rows) {
  const rank = { fail: 0, pending: 1, pass: 2, not_applicable: 3 };
  return PREFLIGHT_GROUPS.map((group) => ({
    group,
    rows: rows.filter((r) => r.group === group).sort((a, b) => rank[a.state] - rank[b.state])
  })).filter((g) => g.rows.length);
}
function measuredVsLimit(row) {
  const m = row.measured;
  const l = row.limit;
  const has = (v) => v !== null && v !== void 0 && v !== "";
  if (!has(m) && !has(l)) return "";
  if (typeof m === "boolean") return has(l) ? `${m ? "yes" : "no"} (needs ${l})` : m ? "yes" : "no";
  if (typeof m === "number" && typeof l === "number") return `${m} / ${l}`;
  if (has(m) && has(l)) return `${m} (limit ${l})`;
  return has(m) ? `measured ${m}` : `limit ${l}`;
}
var t = {
  card: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-3 text-xs",
  ink: "text-[var(--social-ink,#1a1a1a)]",
  muted: "text-[var(--social-muted,#5a6070)]",
  soft: "bg-[var(--social-soft,#f8fafc)]",
  button: "inline-flex items-center rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)] disabled:opacity-50"
};
var DOT = {
  pass: "bg-emerald-600",
  fail: "bg-red-600",
  pending: "bg-amber-400",
  not_applicable: "bg-gray-300"
};
var STATE_LABEL = {
  pass: "Pass",
  fail: "Needs fix",
  pending: "Not checked yet",
  not_applicable: "Skipped (does not apply)"
};
function Row({ row }) {
  const [open2, setOpen] = useState6(row.state === "fail");
  const mv = measuredVsLimit(row);
  return /* @__PURE__ */ jsxs8("li", { className: "rounded-md border border-[var(--social-line,#e5e7eb)] bg-white", "data-preflight-check": row.id, "data-state": row.state, children: [
    /* @__PURE__ */ jsxs8(
      "button",
      {
        type: "button",
        className: "flex w-full items-start gap-2 px-2 py-1.5 text-left",
        "aria-expanded": open2,
        onClick: () => setOpen((v) => !v),
        children: [
          /* @__PURE__ */ jsx9("span", { "aria-hidden": true, className: `mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-sm ${DOT[row.state]}` }),
          /* @__PURE__ */ jsxs8("span", { className: `min-w-0 flex-1 ${t.ink}`, children: [
            /* @__PURE__ */ jsx9("span", { className: "font-semibold", children: row.title }),
            /* @__PURE__ */ jsxs8("span", { className: `ml-1 ${row.state === "fail" ? "text-red-700" : t.muted}`, children: [
              STATE_LABEL[row.state],
              mv ? ` \xB7 ${mv}` : ""
            ] })
          ] })
        ]
      }
    ),
    open2 ? /* @__PURE__ */ jsxs8("div", { className: `space-y-1 border-t border-[var(--social-line,#e5e7eb)] px-2 py-1.5 ${t.ink}`, children: [
      row.state !== "pass" || row.source !== "record" ? /* @__PURE__ */ jsx9("p", { className: row.state === "fail" ? "text-red-800" : t.muted, children: row.reason }) : null,
      /* @__PURE__ */ jsxs8("p", { children: [
        /* @__PURE__ */ jsx9("span", { className: "font-semibold", children: "How to pass:" }),
        " ",
        row.howToPass
      ] }),
      row.state === "fail" && row.manualFix ? /* @__PURE__ */ jsxs8("p", { children: [
        /* @__PURE__ */ jsx9("span", { className: "font-semibold", children: "Suggested fix:" }),
        " ",
        row.manualFix
      ] }) : null,
      row.retries.length ? /* @__PURE__ */ jsxs8("div", { children: [
        /* @__PURE__ */ jsx9("p", { className: "font-semibold", children: "Automatic retries" }),
        /* @__PURE__ */ jsx9("ol", { className: "ml-4 list-decimal space-y-0.5", children: row.retries.map((r, i) => /* @__PURE__ */ jsxs8("li", { children: [
          "Retry ",
          r.n,
          ": ",
          r.changed,
          ".",
          " ",
          /* @__PURE__ */ jsx9("span", { className: r.outcome === "fixed" ? "text-emerald-700" : r.outcome === "failed" ? "text-red-700" : t.muted, children: r.outcome === "fixed" ? "Fixed it." : r.outcome === "failed" ? `Still failed${r.reason ? `: ${r.reason}` : "."}` : `Skipped${r.reason ? `: ${r.reason}` : "."}` })
        ] }, `${r.n}-${i}`)) })
      ] }) : null,
      row.source === "live" ? /* @__PURE__ */ jsx9("p", { className: t.muted, children: "Checked live here; preflight confirms it on save and Approve." }) : null
    ] }) : null
  ] });
}
function PreflightChecklist(props) {
  var _a;
  const summary = preflightChecklistSummary(props.rows);
  const [open2, setOpen] = useState6((_a = props.defaultOpen) != null ? _a : summary.failed > 0);
  const [running, setRunning] = useState6(false);
  const [fixing, setFixing] = useState6(false);
  const groups = groupPreflightRows(props.rows);
  const tone = summary.failed ? "text-red-800" : summary.pending ? "text-amber-900" : "text-emerald-800";
  return /* @__PURE__ */ jsxs8("section", { className: `${t.card} ${props.className || ""}`, "data-preflight-checklist": true, "aria-label": props.title || "Preflight checklist", children: [
    /* @__PURE__ */ jsxs8("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxs8("button", { type: "button", className: "flex min-w-0 flex-1 items-center gap-2 text-left", "aria-expanded": open2, onClick: () => setOpen((v) => !v), children: [
        /* @__PURE__ */ jsx9("span", { "aria-hidden": true, className: `inline-block text-xs ${t.muted}`, children: open2 ? "\u25BE" : "\u25B8" }),
        /* @__PURE__ */ jsx9("span", { className: `font-semibold ${t.ink}`, children: props.title || "Preflight checklist" }),
        props.badge ? /* @__PURE__ */ jsx9("span", { className: "rounded-full border border-[var(--social-line,#e5e7eb)] px-1.5 py-0.5 text-xs font-semibold tracking-wide", "data-preflight-badge": true, children: props.badge }) : null,
        /* @__PURE__ */ jsx9("span", { className: `font-semibold ${tone}`, "data-preflight-summary": true, children: summary.total ? summary.line : "No checks apply" })
      ] }),
      props.onFixGaps && summary.failed > 0 ? /* @__PURE__ */ jsx9(
        "button",
        {
          type: "button",
          className: t.button,
          disabled: props.busy || fixing,
          title: props.fixGapsTitle || "Closes every failing checklist gap and puts the fix in the form. Nothing is saved or published.",
          "data-preflight-fix-gaps": true,
          onClick: () => {
            var _a2;
            setFixing(true);
            Promise.resolve((_a2 = props.onFixGaps) == null ? void 0 : _a2.call(props)).finally(() => setFixing(false));
          },
          children: fixing ? "Fixing the gaps\u2026" : "Fix the gaps for me"
        }
      ) : null,
      props.onRunAgain ? /* @__PURE__ */ jsx9(
        "button",
        {
          type: "button",
          className: t.button,
          disabled: props.busy || running,
          onClick: () => {
            var _a2;
            setRunning(true);
            Promise.resolve((_a2 = props.onRunAgain) == null ? void 0 : _a2.call(props)).finally(() => setRunning(false));
          },
          children: running ? "Running\u2026" : "Run preflight"
        }
      ) : null
    ] }),
    props.note ? /* @__PURE__ */ jsx9("p", { className: `mt-1 ${t.muted}`, children: props.note }) : null,
    open2 ? /* @__PURE__ */ jsx9("div", { className: "mt-2 space-y-2", children: groups.map((g) => /* @__PURE__ */ jsxs8("div", { children: [
      /* @__PURE__ */ jsxs8("p", { className: `mb-1 text-xs font-semibold uppercase tracking-wide ${t.muted}`, children: [
        g.group,
        " ",
        /* @__PURE__ */ jsxs8("span", { className: "normal-case tracking-normal", children: [
          "(",
          g.rows.filter((r) => r.state === "pass").length,
          "/",
          g.rows.filter((r) => r.state !== "not_applicable").length,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsx9("ul", { className: "space-y-1", children: g.rows.map((r) => /* @__PURE__ */ jsx9(Row, { row: r }, r.id)) })
    ] }, g.group)) }) : null
  ] });
}
function PreflightRequirements(props) {
  var _a;
  const [open2, setOpen] = useState6((_a = props.defaultOpen) != null ? _a : true);
  const groups = PREFLIGHT_GROUPS.map((g) => ({ group: g, lines: props.requirements.filter((r) => r.group === g) })).filter((g) => g.lines.length);
  return /* @__PURE__ */ jsxs8("section", { className: `${t.card} ${t.soft} ${props.className || ""}`, "data-preflight-requirements": true, "aria-label": props.title || "What this will need", children: [
    /* @__PURE__ */ jsxs8("button", { type: "button", className: "flex w-full items-center gap-2 text-left", "aria-expanded": open2, onClick: () => setOpen((v) => !v), children: [
      /* @__PURE__ */ jsx9("span", { "aria-hidden": true, className: `inline-block text-xs ${t.muted}`, children: open2 ? "\u25BE" : "\u25B8" }),
      /* @__PURE__ */ jsx9("span", { className: `font-semibold ${t.ink}`, children: props.title || "What this will need" }),
      /* @__PURE__ */ jsxs8("span", { className: t.muted, children: [
        props.requirements.length,
        " requirements"
      ] })
    ] }),
    props.note ? /* @__PURE__ */ jsx9("p", { className: `mt-1 ${t.muted}`, children: props.note }) : null,
    open2 ? /* @__PURE__ */ jsx9("div", { className: "mt-2 space-y-2", children: groups.map((g) => /* @__PURE__ */ jsxs8("div", { children: [
      /* @__PURE__ */ jsx9("p", { className: `mb-0.5 text-xs font-semibold uppercase tracking-wide ${t.muted}`, children: g.group }),
      /* @__PURE__ */ jsx9("ul", { className: `ml-4 list-disc space-y-0.5 ${t.ink}`, children: g.lines.map((l, i) => /* @__PURE__ */ jsx9("li", { children: l.text }, i)) })
    ] }, g.group)) }) : null
  ] });
}

// src/seo-checklist-panel.tsx
import { seoPageChecklist, seoPageFixGaps } from "@hskrg/seo/checklist";
import { jsx as jsx10, jsxs as jsxs9 } from "react/jsx-runtime";
function SeoPageChecklistPanel(props) {
  const [rows, setRows] = useState7(null);
  const [fix, setFix] = useState7(null);
  const key = JSON.stringify([props.page, props.isMoneyUrl]);
  useEffect5(() => {
    let off = false;
    seoPageChecklist({ page: props.page, isMoneyUrl: props.isMoneyUrl }).then((r) => !off && setRows(r)).catch(() => !off && setRows(null));
    return () => {
      off = true;
    };
  }, [key]);
  if (!rows) return null;
  return /* @__PURE__ */ jsxs9("div", { className: "mt-2 space-y-1", children: [
    /* @__PURE__ */ jsx10(
      PreflightChecklist,
      {
        rows,
        title: "On-page checklist",
        defaultOpen: false,
        onFixGaps: async () => setFix(await seoPageFixGaps({ page: props.page, isMoneyUrl: props.isMoneyUrl }, rows.filter((r) => r.state === "fail").map((r) => r.id))),
        fixGapsTitle: "Suggests the fixed title and meta description to paste on the site. Nothing is changed on the site."
      }
    ),
    fix ? /* @__PURE__ */ jsxs9("div", { className: "rounded-md border border-[var(--social-line,#e5e7eb)] bg-white px-2 py-1 text-xs", role: "status", children: [
      fix.suggestions.length ? /* @__PURE__ */ jsx10("ul", { className: "space-y-1", children: fix.suggestions.map((s) => /* @__PURE__ */ jsxs9("li", { children: [
        /* @__PURE__ */ jsxs9("span", { className: "font-semibold", children: [
          s.field === "title" ? "Suggested title" : "Suggested meta description",
          ":"
        ] }),
        " ",
        s.value
      ] }, s.field)) }) : /* @__PURE__ */ jsx10("p", { children: "No gap can be fixed with a suggestion here." }),
      fix.remaining.length ? /* @__PURE__ */ jsxs9("p", { className: "mt-1", children: [
        "Still needs you on the site: ",
        fix.remaining.map((r) => `${r.title} (${r.howToPass})`).join(" ")
      ] }) : null,
      /* @__PURE__ */ jsx10("p", { className: "mt-1", children: "Nothing is changed on the site. Paste the suggestions there, then crawl again." })
    ] }) : null
  ] });
}

// src/seo-ai-guide-panel.tsx
import { useEffect as useEffect6, useState as useState8 } from "react";
import { seoGuidePageChecklist, seoGuidePageFixGaps, seoSiteChecklist, seoSiteRequirements } from "@hskrg/seo/checklist";
import { jsx as jsx11, jsxs as jsxs10 } from "react/jsx-runtime";
function SeoSiteGuideCard({ api }) {
  const [rows, setRows] = useState8(null);
  const [note, setNote] = useState8("");
  useEffect6(() => {
    let off = false;
    void (async () => {
      var _a;
      let input = { facts: { origin: "", skipped: "Not measured on this desk yet." } };
      try {
        const r = await fetch(api.workspaceUrl("?view=geo"));
        if (r.ok) {
          const j = await r.json();
          if ((_a = j.geo) == null ? void 0 : _a.facts) input = j.geo;
        }
      } catch (e) {
      }
      const out = await seoSiteChecklist(input);
      if (off) return;
      setRows(out);
      setNote(input.facts.skipped ? `${input.facts.skipped} Rows wait until the site is measured.` : `Measured on ${input.facts.origin} (read-only). llms.txt and Markdown mirrors are kept for other AI tools; Google ignores them.`);
    })();
    return () => {
      off = true;
    };
  }, [api]);
  return /* @__PURE__ */ jsxs10("div", { className: "space-y-2", children: [
    rows ? /* @__PURE__ */ jsx11(PreflightChecklist, { rows, title: "Google AI search and GEO/AEO (site)", note, defaultOpen: false }) : null,
    /* @__PURE__ */ jsx11(PreflightRequirements, { requirements: seoSiteRequirements(), title: "What Google's AI search guide needs", defaultOpen: false, note: "AEO and GEO are just SEO: no hacks, no invented stats, quotes or offers." })
  ] });
}
function SeoGuidePageChecklist({ page, pages }) {
  const [rows, setRows] = useState8(null);
  const [fix, setFix] = useState8(null);
  const key = JSON.stringify(page);
  useEffect6(() => {
    let off = false;
    seoGuidePageChecklist(page).then((r) => !off && setRows(r));
    return () => {
      off = true;
    };
  }, [key]);
  if (!rows) return null;
  return /* @__PURE__ */ jsxs10("div", { className: "mt-1 space-y-1", children: [
    /* @__PURE__ */ jsx11(
      PreflightChecklist,
      {
        rows,
        title: "Google AI search checks",
        defaultOpen: false,
        onFixGaps: () => setFix(seoGuidePageFixGaps(page, rows.filter((r) => r.state === "fail").map((r) => r.id), pages)),
        fixGapsTitle: "Suggests where to merge or what to add. Nothing on the site is edited or deleted."
      }
    ),
    fix ? /* @__PURE__ */ jsxs10("div", { className: "rounded-md border border-[var(--social-line,#e5e7eb)] bg-white px-2 py-1 text-xs", role: "status", children: [
      fix.suggestions.map((s) => /* @__PURE__ */ jsx11("p", { children: s.text }, s.checkId)),
      fix.remaining.length ? /* @__PURE__ */ jsxs10("p", { className: "mt-1", children: [
        "Still needs you on the site: ",
        fix.remaining.map((r) => `${r.title} (${r.howToPass})`).join(" ")
      ] }) : null,
      /* @__PURE__ */ jsx11("p", { className: "mt-1", children: "Nothing on the site is changed. Do it there, then crawl again." })
    ] }) : null
  ] });
}

// src/in-page-dialog.ts
function open(kind, message, opts) {
  if (typeof document === "undefined" || !document.body) return Promise.resolve(null);
  return new Promise((resolve) => {
    var _a, _b, _c, _d;
    const prevFocus = document.activeElement;
    const overlay = document.createElement("div");
    overlay.setAttribute("data-inpage-dialog", kind);
    overlay.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.45)";
    const panel = document.createElement("div");
    panel.setAttribute("role", kind === "alert" ? "alertdialog" : "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.style.cssText = "width:100%;max-width:28rem;border-radius:12px;background:#fff;color:#1a1a1a;box-shadow:0 20px 50px rgba(0,0,0,.25);padding:20px;font:.875rem/1.5 system-ui,-apple-system,sans-serif";
    if (opts.title) {
      const h = document.createElement("p");
      h.textContent = opts.title;
      h.style.cssText = "margin:0 0 6px;font-weight:700;font-size:.9375rem";
      panel.appendChild(h);
    }
    const p = document.createElement("p");
    p.setAttribute("data-inpage-message", "");
    p.textContent = message;
    p.style.cssText = "margin:0 0 14px;white-space:pre-line";
    panel.appendChild(p);
    let input = null;
    if (kind === "prompt") {
      input = document.createElement(opts.multiline ? "textarea" : "input");
      input.value = (_a = opts.defaultValue) != null ? _a : "";
      if (opts.placeholder) input.placeholder = opts.placeholder;
      input.setAttribute("data-inpage-input", "");
      input.style.cssText = "box-sizing:border-box;width:100%;margin:0 0 14px;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;font:inherit";
      panel.appendChild(input);
    }
    const row = document.createElement("div");
    row.style.cssText = "display:flex;justify-content:flex-end;gap:8px";
    const btn = (label, primary) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = primary ? `padding:7px 14px;border-radius:8px;border:0;font:inherit;font-weight:600;color:#fff;cursor:pointer;background:${opts.danger ? "#b91c1c" : "var(--mail-accent,var(--social-accent,#0f172a))"}` : "padding:7px 14px;border-radius:8px;border:1px solid #d1d5db;background:#fff;font:inherit;font-weight:600;cursor:pointer";
      return b;
    };
    const cancel = kind === "alert" ? null : btn((_b = opts.cancelLabel) != null ? _b : "Cancel", false);
    const ok = btn((_c = opts.confirmLabel) != null ? _c : kind === "alert" ? "OK" : "Confirm", true);
    if (cancel) {
      cancel.setAttribute("data-inpage-cancel", "");
      row.appendChild(cancel);
    }
    ok.setAttribute("data-inpage-confirm", "");
    row.appendChild(ok);
    panel.appendChild(row);
    overlay.appendChild(panel);
    const min = (_d = opts.minLength) != null ? _d : 0;
    const sync = () => {
      if (input) ok.disabled = input.value.trim().length < min;
      ok.style.opacity = ok.disabled ? ".5" : "1";
    };
    sync();
    let done = false;
    const finish = (value) => {
      var _a2;
      if (done) return;
      done = true;
      document.removeEventListener("keydown", onKey, true);
      overlay.remove();
      (_a2 = prevFocus == null ? void 0 : prevFocus.focus) == null ? void 0 : _a2.call(prevFocus);
      resolve(value);
    };
    const accept = () => {
      if (ok.disabled) return;
      finish(kind === "prompt" ? input.value : "ok");
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finish(kind === "alert" ? "ok" : null);
      } else if (e.key === "Enter" && !(input instanceof HTMLTextAreaElement && !e.metaKey && !e.ctrlKey)) {
        e.preventDefault();
        accept();
      }
    };
    input == null ? void 0 : input.addEventListener("input", sync);
    ok.addEventListener("click", accept);
    cancel == null ? void 0 : cancel.addEventListener("click", () => finish(null));
    overlay.addEventListener("mousedown", (e) => {
      if (e.target === overlay && kind !== "alert") finish(null);
    });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(overlay);
    (input != null ? input : ok).focus();
  });
}
async function alertInPage(message, opts = {}) {
  await open("alert", message, opts);
}

// src/panels.tsx
import { Fragment, jsx as jsx12, jsxs as jsxs11 } from "react/jsx-runtime";
function guidePage(p) {
  var _a, _b, _c;
  return { url: p.url, title: (_a = p.title) != null ? _a : null, wordCount: (_b = p.wordCount) != null ? _b : null, mediaCount: (_c = p.mediaCount) != null ? _c : null, noindex: p.noindex };
}
function change(now, before, days) {
  if (!before) return now ? `none in the prior ${days} days` : "no change";
  const pct2 = Math.round((now - before) / before * 100);
  return `${pct2 >= 0 ? "+" : ""}${pct2}% vs prior ${days} days`;
}
function formatPsiError2(msg) {
  if (!msg) return null;
  if (/583797351490|API key is not set|PAGESPEED_API_KEY|anonymous pool|SEO Google connection|Connect Google/i.test(
    msg
  )) {
    return "PageSpeed uses the SEO Google connection (same OAuth as Search Console). Connect Google on SEO \u2192 Settings, then Sample PageSpeed again.";
  }
  if (/quota|Queries per day|rate.?limit|PageSpeed daily quota/i.test(msg)) {
    return "PageSpeed daily quota is used up for the SEO Google project. Samples pause until tomorrow UTC.";
  }
  return msg;
}
function Ga4Summary({
  snap,
  organicChannelSessions
}) {
  if (!(snap == null ? void 0 : snap.totals) || !snap.previous) return null;
  const days = Number(snap.days) || 28;
  const stats = [
    { label: "Sessions", now: Number(snap.totals.sessions) || 0, before: Number(snap.previous.sessions) || 0 },
    { label: "Users", now: Number(snap.totals.users) || 0, before: Number(snap.previous.users) || 0 },
    { label: "Key events", now: Number(snap.totals.keyEvents) || 0, before: Number(snap.previous.keyEvents) || 0 }
  ];
  return /* @__PURE__ */ jsxs11("section", { className: "space-y-3 rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4", children: [
    /* @__PURE__ */ jsxs11("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: [
      "All traffic (health check), last ",
      days,
      " days vs the ",
      days,
      " before. Checked",
      " ",
      snap.importedAt ? new Date(snap.importedAt).toLocaleString() : "n/a",
      ".",
      organicChannelSessions != null ? ` Organic Search channel in that window: ${(Number(organicChannelSessions) || 0).toLocaleString()} sessions.` : ""
    ] }),
    /* @__PURE__ */ jsx12("ul", { className: "grid gap-3 sm:grid-cols-3", children: stats.map((s) => /* @__PURE__ */ jsxs11("li", { className: "rounded-lg bg-[var(--social-soft,#f3f4f6)] p-3", children: [
      /* @__PURE__ */ jsx12("p", { className: "text-xs font-semibold uppercase text-[var(--social-muted,#5a6070)]", children: s.label }),
      /* @__PURE__ */ jsx12("p", { className: "text-2xl font-bold tabular-nums", children: s.now.toLocaleString() }),
      /* @__PURE__ */ jsx12("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: change(s.now, s.before, days) })
    ] }, s.label)) }),
    Array.isArray(snap.channels) && snap.channels.length ? /* @__PURE__ */ jsx12("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: snap.channels.slice(0, 6).map((c) => `${c.channel}: ${(Number(c.sessions) || 0).toLocaleString()}`).join(" \xB7 ") }) : null,
    /* @__PURE__ */ jsx12(AiReferralsBlock, { snap })
  ] });
}
function AiReferralsBlock({ snap }) {
  var _a, _b;
  const ai = snap == null ? void 0 : snap.aiReferrals;
  if (!(ai == null ? void 0 : ai.ai) || !ai.aiPrevious) {
    return /* @__PURE__ */ jsx12("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: "AI assistants: not measured yet. Pull Analytics again to split ChatGPT, Perplexity, Gemini, Copilot and Claude visits out of Referral." });
  }
  const share = ((_a = ai.site) == null ? void 0 : _a.sessions) ? Math.round(ai.ai.sessions / ai.site.sessions * 1e3) / 10 : 0;
  const stats = [
    { label: "AI assistant sessions", now: Number(ai.ai.sessions) || 0, before: Number(ai.aiPrevious.sessions) || 0 },
    { label: "AI assistant key events", now: Number(ai.ai.keyEvents) || 0, before: Number(ai.aiPrevious.keyEvents) || 0 }
  ];
  return /* @__PURE__ */ jsxs11("div", { className: "space-y-2 border-t border-[var(--social-line,#e5e7eb)] pt-3", "data-testid": "ai-referrals", children: [
    /* @__PURE__ */ jsxs11("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: [
      "AI assistants, its own channel (not Organic Search or Referral): ",
      ai.week.start,
      " to ",
      ai.week.end,
      " vs the 7 days before.",
      ` ${share}% of all sessions.`
    ] }),
    /* @__PURE__ */ jsx12("ul", { className: "grid gap-3 sm:grid-cols-2", children: stats.map((s) => /* @__PURE__ */ jsxs11("li", { className: "rounded-lg bg-[var(--social-soft,#f3f4f6)] p-3", children: [
      /* @__PURE__ */ jsx12("p", { className: "text-xs font-semibold uppercase text-[var(--social-muted,#5a6070)]", children: s.label }),
      /* @__PURE__ */ jsx12("p", { className: "text-2xl font-bold tabular-nums", children: s.now.toLocaleString() }),
      /* @__PURE__ */ jsx12("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: change(s.now, s.before, 7) })
    ] }, s.label)) }),
    ((_b = ai.assistants) == null ? void 0 : _b.length) ? /* @__PURE__ */ jsxs11("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsx12("thead", { children: /* @__PURE__ */ jsxs11("tr", { className: "text-left text-xs uppercase text-[var(--social-muted,#5a6070)]", children: [
        /* @__PURE__ */ jsx12("th", { className: "py-1", children: "Assistant" }),
        /* @__PURE__ */ jsx12("th", { className: "py-1 text-right", children: "Sessions" }),
        /* @__PURE__ */ jsx12("th", { className: "py-1 text-right", children: "Prior 7 days" }),
        /* @__PURE__ */ jsx12("th", { className: "py-1 text-right", children: "Key events" })
      ] }) }),
      /* @__PURE__ */ jsx12("tbody", { children: ai.assistants.map((a) => /* @__PURE__ */ jsxs11("tr", { className: "border-t border-[var(--social-line,#e5e7eb)]", children: [
        /* @__PURE__ */ jsx12("td", { className: "py-1", children: a.label }),
        /* @__PURE__ */ jsx12("td", { className: "py-1 text-right tabular-nums", children: a.sessions.toLocaleString() }),
        /* @__PURE__ */ jsx12("td", { className: "py-1 text-right tabular-nums", children: a.previousSessions.toLocaleString() }),
        /* @__PURE__ */ jsx12("td", { className: "py-1 text-right tabular-nums", children: a.keyEvents.toLocaleString() })
      ] }, a.id)) })
    ] }) : /* @__PURE__ */ jsx12("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: "No AI assistant visits in either week." })
  ] });
}
async function wsGet(api, query = "") {
  return api.getRaw(query);
}
async function wsPost(api, action, payload) {
  return api.post(action, payload);
}
function RankingsPanel({
  api,
  gscLink = null
}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const [geo, setGeo] = useState9("all");
  const [demo, setDemo] = useState9(false);
  const [data, setData] = useState9(null);
  const [csv, setCsv] = useState9("");
  const [err, setErr] = useState9(null);
  const [busy, setBusy] = useState9(false);
  const load = useCallback3(async () => {
    const qs = new URLSearchParams({ view: "rankings", geo });
    if (demo) qs.set("demo", "1");
    const res = await fetch(api.workspaceUrl(`?${qs}`));
    setData(await res.json());
  }, [api, geo, demo]);
  useEffect7(() => {
    void load();
  }, [load]);
  useEffect7(() => {
    var _a2;
    if (((_a2 = data == null ? void 0 : data.pullStatus) == null ? void 0 : _a2.status) !== "running") return;
    const t2 = window.setInterval(() => void load(), 4e3);
    return () => window.clearInterval(t2);
  }, [(_a = data == null ? void 0 : data.pullStatus) == null ? void 0 : _a.status, load]);
  async function importCsv() {
    setBusy(true);
    setErr(null);
    try {
      await wsPost(api, "import_gsc_csv", { csv });
      setCsv("");
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Import failed");
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxs11("div", { className: "space-y-6", children: [
    (data == null ? void 0 : data.label) ? /* @__PURE__ */ jsx12("p", { className: "rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950", children: data.label }) : /* @__PURE__ */ jsx12(PanelSkeleton, { label: "Loading", rows: 1 }),
    /* @__PURE__ */ jsxs11("p", { className: "rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950", children: [
      /* @__PURE__ */ jsx12("strong", { children: "Search Console" }),
      " shows live rankings and clicks.",
      /* @__PURE__ */ jsx12(Hint, { text: "Keyword research data is kept separate and is never mixed into this table." })
    ] }),
    /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap gap-3", children: [
      api.createDraftReport ? /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: busy,
          className: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50",
          onClick: () => {
            void (async () => {
              var _a2, _b2, _c2, _d2, _e2, _f2, _g2, _h2, _i2;
              setBusy(true);
              setErr(null);
              try {
                let brandBlurb = "";
                try {
                  const bj = api.loadBrandKit ? await api.loadBrandKit() : null;
                  if ((_a2 = bj == null ? void 0 : bj.kit) == null ? void 0 : _a2.outputJson) {
                    const s = bj.kit.outputJson;
                    brandBlurb = [
                      "",
                      "## Brand kit summary",
                      ((_b2 = s.positioning) == null ? void 0 : _b2.statement) || "",
                      ((_c2 = s.icp) == null ? void 0 : _c2.summary) ? `ICP: ${s.icp.summary}` : "",
                      Array.isArray((_e2 = (_d2 = s.growth) == null ? void 0 : _d2.seo) == null ? void 0 : _e2.pillars) ? `SEO pillars: ${s.growth.seo.pillars.map((p) => p.name).filter(Boolean).join(", ")}` : ""
                    ].filter(Boolean).join("\n");
                  }
                } catch (e) {
                }
                if (!api.createDraftReport) return;
                let siteName = api.brandLabel;
                try {
                  const ws = await wsGet(api);
                  siteName = ((_g2 = (_f2 = ws == null ? void 0 : ws.bundle) == null ? void 0 : _f2.config) == null ? void 0 : _g2.name) || ((_i2 = (_h2 = ws == null ? void 0 : ws.bundle) == null ? void 0 : _h2.config) == null ? void 0 : _i2.domain) || siteName;
                } catch (e) {
                }
                const readableDate = (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                });
                const j = await api.createDraftReport({
                  title: `${siteName} SEO report, ${readableDate}`,
                  bodyMd: [
                    `# SEO report`,
                    "",
                    `Site: ${siteName}`,
                    `Date: ${readableDate}`,
                    "",
                    (data == null ? void 0 : data.totals) ? `Queries ${data.totals.queries} \xB7 clicks ${data.totals.clicks} \xB7 impressions ${data.totals.impressions}` : "No totals yet. Connect Search Console or import a CSV.",
                    brandBlurb,
                    "",
                    "Draft from the SEO desk. Edit before sending."
                  ].join("\n")
                });
                if (j.error) {
                  setErr(j.error);
                  return;
                }
                setErr(null);
                await alertInPage(j.id ? `Draft report created (${j.id})` : "Draft report submitted.");
              } catch (e) {
                setErr(e instanceof Error ? e.message : "Report draft failed");
              } finally {
                setBusy(false);
              }
            })();
          },
          children: "Draft portal report"
        }
      ) : null,
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: busy || ((_b = data == null ? void 0 : data.pullStatus) == null ? void 0 : _b.status) === "running",
          className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-2 text-sm font-bold text-white disabled:opacity-50",
          onClick: () => {
            void (async () => {
              setBusy(true);
              setErr(null);
              try {
                if (api.integrationsUrl) {
                  const res = await fetch(api.integrationsUrl(), {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ action: "pull_gsc", async: false })
                  });
                  const j = await res.json().catch(() => ({}));
                  if (!res.ok) throw new Error(j.error || "Search Console pull failed");
                } else {
                  await wsPost(api, "pull_gsc", { async: false });
                }
                await load();
              } catch (e) {
                setErr(e instanceof Error ? e.message : "Search Console pull failed");
              } finally {
                setBusy(false);
              }
            })();
          },
          children: ((_c = data == null ? void 0 : data.pullStatus) == null ? void 0 : _c.status) === "running" ? "Pull in progress\u2026" : busy ? "Pulling\u2026" : "Pull Search Console"
        }
      ),
      ["all", "local", "regional", "national"].map((g) => /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          onClick: () => setGeo(g),
          className: `rounded-lg px-3 py-2 text-sm font-semibold ${geo === g ? "bg-[var(--social-accent,#0f172a)] text-white" : "border border-[var(--social-line,#e5e7eb)]"}`,
          children: g
        },
        g
      )),
      api.workspaceKind === "brand" ? /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          onClick: () => setDemo((d) => !d),
          className: `rounded-lg px-3 py-2 text-sm font-semibold ${demo ? "bg-amber-700 text-white" : "border border-[var(--social-line,#e5e7eb)]"}`,
          children: demo ? "Sample data on" : "Load sample data"
        }
      ) : null
    ] }),
    data ? /* @__PURE__ */ jsxs11("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: [
      data.label || data.dateRangeLabel || `Last ${(_d = data.days) != null ? _d : 28} days`,
      data.importedAt ? ` \xB7 pulled ${new Date(data.importedAt).toLocaleString()}` : "",
      ((_e = data.pullStatus) == null ? void 0 : _e.status) === "running" ? " \xB7 pull in progress\u2026" : "",
      data.totals ? /* @__PURE__ */ jsxs11(Fragment, { children: [
        " \xB7 ",
        data.totals.queries,
        " queries \xB7 ",
        data.totals.clicks,
        " clicks \xB7 ",
        data.totals.impressions,
        " ",
        "impressions"
      ] }) : null,
      /* @__PURE__ */ jsx12(Hint, { text: "Each pull adds a daily snapshot to rank history. Earlier days stay." })
    ] }) : null,
    data && !(((_f = data.rows) == null ? void 0 : _f.length) || ((_g = data.movement) == null ? void 0 : _g.length)) && data.source !== "fixture" ? /* @__PURE__ */ jsx12("div", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4 text-sm", children: ((gscLink == null ? void 0 : gscLink.state) || (data.liveGoogle ? "connected" : "not_connected")) === "connected" ? /* @__PURE__ */ jsxs11(Fragment, { children: [
      /* @__PURE__ */ jsx12("p", { className: "font-semibold", children: "No rankings in this window" }),
      /* @__PURE__ */ jsx12("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: "Search Console is connected. Pull here to refresh queries, or widen the date window after the next pull." })
    ] }) : ((gscLink == null ? void 0 : gscLink.state) || "not_connected") === "needs_reconnect" ? /* @__PURE__ */ jsxs11(Fragment, { children: [
      /* @__PURE__ */ jsx12("p", { className: "font-semibold", children: "Search Console needs reconnect" }),
      /* @__PURE__ */ jsx12("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: (gscLink == null ? void 0 : gscLink.reason) || "Saved access needs a new consent. Reconnect from the strip above." })
    ] }) : /* @__PURE__ */ jsxs11(Fragment, { children: [
      /* @__PURE__ */ jsx12("p", { className: "font-semibold", children: "Search Console not connected" }),
      /* @__PURE__ */ jsx12("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: (gscLink == null ? void 0 : gscLink.property) ? `No access to ${gscLink.property}` : "Map a Search Console property for this desk, then pull rankings." }),
      /* @__PURE__ */ jsx12("a", { href: api.settingsHref, className: "mt-2 inline-block font-semibold underline", children: "Open Settings" })
    ] }) }) : null,
    ((_h = data == null ? void 0 : data.winners) == null ? void 0 : _h.length) || ((_i = data == null ? void 0 : data.losers) == null ? void 0 : _i.length) ? /* @__PURE__ */ jsxs11("div", { className: "grid gap-4 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxs11("section", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4 text-sm", children: [
        /* @__PURE__ */ jsx12("h3", { className: "font-semibold", children: "Winners (improved vs prior snapshot)" }),
        /* @__PURE__ */ jsx12("ul", { className: "mt-2 space-y-1", children: (data.winners || []).map((w) => {
          var _a2, _b2;
          return /* @__PURE__ */ jsxs11("li", { className: "flex justify-between gap-2", children: [
            /* @__PURE__ */ jsx12("span", { className: "truncate font-medium", children: w.query }),
            /* @__PURE__ */ jsxs11("span", { className: "shrink-0 tabular-nums text-emerald-700", children: [
              (_a2 = w.previous) == null ? void 0 : _a2.toFixed(1),
              " \u2192 ",
              w.position.toFixed(1),
              " (+",
              (_b2 = w.delta) == null ? void 0 : _b2.toFixed(1),
              ")"
            ] })
          ] }, w.query);
        }) })
      ] }),
      /* @__PURE__ */ jsxs11("section", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4 text-sm", children: [
        /* @__PURE__ */ jsx12("h3", { className: "font-semibold", children: "Losers (dropped vs prior snapshot)" }),
        /* @__PURE__ */ jsx12("ul", { className: "mt-2 space-y-1", children: (data.losers || []).map((w) => {
          var _a2, _b2;
          return /* @__PURE__ */ jsxs11("li", { className: "flex justify-between gap-2", children: [
            /* @__PURE__ */ jsx12("span", { className: "truncate font-medium", children: w.query }),
            /* @__PURE__ */ jsxs11("span", { className: "shrink-0 tabular-nums text-red-700", children: [
              (_a2 = w.previous) == null ? void 0 : _a2.toFixed(1),
              " \u2192 ",
              w.position.toFixed(1),
              " (",
              (_b2 = w.delta) == null ? void 0 : _b2.toFixed(1),
              ")"
            ] })
          ] }, w.query);
        }) })
      ] })
    ] }) : null,
    /* @__PURE__ */ jsx12("div", { className: "overflow-x-auto rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white", children: /* @__PURE__ */ jsxs11("table", { className: "min-w-full text-left text-sm", children: [
      /* @__PURE__ */ jsx12("thead", { className: "border-b text-xs uppercase text-[var(--social-muted,#5a6070)]", children: /* @__PURE__ */ jsxs11("tr", { children: [
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Query" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Clicks" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Impr" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "CTR" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Pos" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "\u0394" })
      ] }) }),
      /* @__PURE__ */ jsx12("tbody", { children: ((data == null ? void 0 : data.movement) || (data == null ? void 0 : data.rows) || []).map((r) => {
        var _a2, _b2, _c2, _d2, _e2;
        const row = r;
        const full = (_a2 = data == null ? void 0 : data.rows) == null ? void 0 : _a2.find((x) => x.query === row.query);
        return /* @__PURE__ */ jsxs11("tr", { className: "border-b border-[var(--social-line,#e5e7eb)]/50", children: [
          /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 font-medium", children: row.query }),
          /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: (_c2 = (_b2 = full == null ? void 0 : full.clicks) != null ? _b2 : row.clicks) != null ? _c2 : "\u2014" }),
          /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: (_e2 = (_d2 = full == null ? void 0 : full.impressions) != null ? _d2 : row.impressions) != null ? _e2 : "\u2014" }),
          /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: full ? `${(full.ctr * 100).toFixed(1)}%` : "\u2014" }),
          /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: row.position.toFixed(1) }),
          /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: row.delta == null ? "\u2014" : row.delta > 0 ? `+${row.delta.toFixed(1)}` : row.delta.toFixed(1) })
        ] }, row.query);
      }) })
    ] }) }),
    /* @__PURE__ */ jsxs11("div", { children: [
      /* @__PURE__ */ jsx12("h3", { className: "font-semibold", children: "Import GSC Queries CSV" }),
      /* @__PURE__ */ jsx12(
        "textarea",
        {
          className: "mt-2 min-h-28 w-full rounded-lg border border-[var(--social-line,#e5e7eb)] p-3 font-mono text-xs",
          value: csv,
          onChange: (e) => setCsv(e.target.value),
          placeholder: "Query,Clicks,Impressions,CTR,Position"
        }
      ),
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: busy || !csv.trim(),
          onClick: () => void importCsv(),
          className: "mt-2 rounded-lg bg-[var(--social-accent,#0f172a)] px-4 py-2 text-sm font-bold text-white disabled:opacity-50",
          children: busy ? "Importing\u2026" : "Import CSV"
        }
      ),
      err ? /* @__PURE__ */ jsx12("p", { className: "mt-2 text-sm text-red-700", children: err }) : null
    ] })
  ] });
}
function TrafficPanel({
  api,
  gscLink: _gscLink = null
}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  void _gscLink;
  const [data, setData] = useState9(null);
  const [busy, setBusy] = useState9(false);
  const [err, setErr] = useState9(null);
  const load = useCallback3(async () => {
    try {
      const res = await fetch(api.workspaceUrl("?view=ga4"));
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErr(typeof json.error === "string" ? json.error : "Could not load Analytics");
        setData({
          label: "Analytics could not load",
          connected: false,
          source: null,
          importedAt: null,
          totals: { landings: 0, sessions: 0, users: 0 },
          rows: [],
          summary: null,
          error: typeof json.error === "string" ? json.error : "load failed"
        });
        return;
      }
      setErr(null);
      setData(__spreadProps(__spreadValues({}, json), {
        rows: Array.isArray(json.rows) ? json.rows : [],
        totals: json.totals && typeof json.totals === "object" ? json.totals : { landings: 0, sessions: 0, users: 0 }
      }));
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Could not load Analytics");
      setData({
        label: "Analytics could not load",
        connected: false,
        source: null,
        importedAt: null,
        totals: { landings: 0, sessions: 0, users: 0 },
        rows: [],
        summary: null
      });
    }
  }, [api]);
  useEffect7(() => {
    void load();
  }, [load]);
  useEffect7(() => {
    var _a2;
    if (((_a2 = data == null ? void 0 : data.pullStatus) == null ? void 0 : _a2.status) !== "running") return;
    const t2 = window.setInterval(() => void load(), 4e3);
    return () => window.clearInterval(t2);
  }, [(_a = data == null ? void 0 : data.pullStatus) == null ? void 0 : _a.status, load]);
  async function pull() {
    setBusy(true);
    setErr(null);
    try {
      await wsPost(api, "pull_ga4", { async: false });
      await wsPost(api, "check_health");
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "GA4 pull failed");
    } finally {
      setBusy(false);
    }
  }
  const totals = (data == null ? void 0 : data.totals) || { landings: 0, sessions: 0, users: 0 };
  const win7 = (_b = data == null ? void 0 : data.windows) == null ? void 0 : _b.days7;
  const win28 = (_c = data == null ? void 0 : data.windows) == null ? void 0 : _c.days28;
  return /* @__PURE__ */ jsxs11("div", { className: "space-y-6", children: [
    (data == null ? void 0 : data.label) ? /* @__PURE__ */ jsxs11("p", { className: "rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950", children: [
      data.label,
      (data == null ? void 0 : data.dateRangeLabel) ? ` ${data.dateRangeLabel}.` : ""
    ] }) : /* @__PURE__ */ jsx12(PanelSkeleton, { label: "Loading", rows: 1 }),
    win7 || win28 ? /* @__PURE__ */ jsxs11("ul", { className: "grid gap-3 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxs11("li", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4 text-sm", children: [
        /* @__PURE__ */ jsx12("p", { className: "text-xs font-semibold uppercase text-[var(--social-muted,#5a6070)]", children: "7-day window" }),
        /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-2xl font-bold tabular-nums", children: [
          (Number(win7 == null ? void 0 : win7.sessions) || 0).toLocaleString(),
          " sessions"
        ] }),
        /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: [
          (win7 == null ? void 0 : win7.label) || "Last 7 complete days ending yesterday",
          (win7 == null ? void 0 : win7.pulledAt) ? ` \xB7 pulled ${new Date(win7.pulledAt).toLocaleString()}` : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxs11("li", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4 text-sm", children: [
        /* @__PURE__ */ jsx12("p", { className: "text-xs font-semibold uppercase text-[var(--social-muted,#5a6070)]", children: "28-day window" }),
        /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-2xl font-bold tabular-nums", children: [
          (Number((_d = win28 == null ? void 0 : win28.sessions) != null ? _d : totals.sessions) || 0).toLocaleString(),
          " sessions"
        ] }),
        /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: [
          (win28 == null ? void 0 : win28.label) || "Last 28 complete days ending yesterday",
          (win28 == null ? void 0 : win28.pulledAt) ? ` \xB7 pulled ${new Date(win28.pulledAt).toLocaleString()}` : (data == null ? void 0 : data.importedAt) ? ` \xB7 pulled ${new Date(data.importedAt).toLocaleString()}` : ""
        ] })
      ] })
    ] }) : null,
    /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: busy || !(data == null ? void 0 : data.connected) || ((_e = data == null ? void 0 : data.pullStatus) == null ? void 0 : _e.status) === "running",
          onClick: () => void pull(),
          className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-4 py-2 text-sm font-bold text-white disabled:opacity-50",
          children: ((_f = data == null ? void 0 : data.pullStatus) == null ? void 0 : _f.status) === "running" ? "Pull in progress\u2026" : busy ? "Pulling\u2026" : "Pull GA4 organic"
        }
      ),
      !(data == null ? void 0 : data.connected) ? /* @__PURE__ */ jsx12(
        "a",
        {
          href: api.settingsHref,
          className: "inline-flex items-center rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-4 py-2 text-sm font-semibold",
          children: "Connect Analytics"
        }
      ) : null
    ] }),
    err ? /* @__PURE__ */ jsx12("p", { className: "text-sm text-red-700", children: err }) : null,
    ((_g = data == null ? void 0 : data.summary) == null ? void 0 : _g.totals) ? /* @__PURE__ */ jsx12(Ga4Summary, { snap: data.summary, organicChannelSessions: data.organicChannelSessions }) : null,
    data ? /* @__PURE__ */ jsxs11("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: [
      "Organic Search landings",
      data.dateRangeLabel ? ` \xB7 ${data.dateRangeLabel}` : ` \xB7 last ${(_h = data.days) != null ? _h : 28} days`,
      data.importedAt ? ` \xB7 last pulled ${new Date(data.importedAt).toLocaleString()}` : "",
      ((_i = data.pullStatus) == null ? void 0 : _i.status) === "running" ? " \xB7 pull running in background" : "",
      ((_j = data.pullStatus) == null ? void 0 : _j.status) === "error" && data.pullStatus.error ? ` \xB7 last pull error: ${data.pullStatus.error}` : "",
      " \xB7 ",
      totals.landings,
      " landings \xB7 ",
      totals.sessions,
      " sessions \xB7 ",
      totals.users,
      " users",
      data.allTrafficSessions != null ? ` \xB7 all-traffic health: ${(Number(data.allTrafficSessions) || 0).toLocaleString()} sessions` : "",
      data.organicChannelSessions != null ? ` \xB7 Organic Search channel (health): ${(Number(data.organicChannelSessions) || 0).toLocaleString()} sessions` : "",
      /* @__PURE__ */ jsx12(Hint, { text: "The table lists the top Organic Search landing pages. The channel total can be higher than the sum of the rows shown." })
    ] }) : null,
    /* @__PURE__ */ jsx12("div", { className: "overflow-x-auto rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white", children: /* @__PURE__ */ jsxs11("table", { className: "min-w-full text-left text-sm", children: [
      /* @__PURE__ */ jsx12("thead", { className: "border-b text-xs uppercase text-[var(--social-muted,#5a6070)]", children: /* @__PURE__ */ jsxs11("tr", { children: [
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Landing path" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Sessions" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Users" })
      ] }) }),
      /* @__PURE__ */ jsx12("tbody", { children: (Array.isArray(data == null ? void 0 : data.rows) ? data.rows : []).length === 0 ? /* @__PURE__ */ jsx12("tr", { children: /* @__PURE__ */ jsx12("td", { className: "px-3 py-4 text-[var(--social-muted,#5a6070)]", colSpan: 3, children: "No organic landing rows yet." }) }) : (Array.isArray(data == null ? void 0 : data.rows) ? data.rows : []).map((r) => /* @__PURE__ */ jsxs11("tr", { className: "border-b border-[var(--social-line,#e5e7eb)]/50", children: [
        /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 font-medium", children: r.path }),
        /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: r.sessions }),
        /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: r.users })
      ] }, r.path)) })
    ] }) })
  ] });
}
function OnPagePanel({ api }) {
  const [report, setReport] = useState9(null);
  const [money, setMoney] = useState9([]);
  const [gscPages, setGscPages] = useState9([]);
  const [loaded, setLoaded] = useState9(false);
  useEffect7(() => {
    void (async () => {
      var _a, _b, _c, _d, _e, _f;
      const [a, b] = await Promise.all([
        fetch(api.workspaceUrl("?view=audit")).then((r) => r.json()),
        fetch(api.workspaceUrl()).then((r) => r.json())
      ]);
      setReport(a.report || null);
      setMoney(((_b = (_a = b.bundle) == null ? void 0 : _a.config) == null ? void 0 : _b.moneyUrls) || []);
      const pages = (_d = (_c = b.bundle) == null ? void 0 : _c.metrics) == null ? void 0 : _d.pages;
      let next = [];
      if (Array.isArray(pages) && pages.length) {
        next = pages.map(
          (p) => ({
            page: String(p.page || p.url || ""),
            clicks: Number(p.clicks || 0),
            impressions: Number(p.impressions || 0),
            ctr: Number(p.ctr || 0),
            position: Number(p.position || 0)
          })
        );
      } else if (Array.isArray((_f = (_e = b.bundle) == null ? void 0 : _e.metrics) == null ? void 0 : _f.queryPages) && b.bundle.metrics.queryPages.length) {
        const byPage = /* @__PURE__ */ new Map();
        for (const qp of b.bundle.metrics.queryPages) {
          const page = String(qp.page || "");
          if (!page) continue;
          const cur = byPage.get(page) || {
            page,
            clicks: 0,
            impressions: 0,
            positionSum: 0,
            n: 0
          };
          cur.clicks += Number(qp.clicks || 0);
          cur.impressions += Number(qp.impressions || 0);
          cur.positionSum += Number(qp.position || 0);
          cur.n += 1;
          byPage.set(page, cur);
        }
        next = [...byPage.values()].map((p) => ({
          page: p.page,
          clicks: p.clicks,
          impressions: p.impressions,
          ctr: p.impressions ? p.clicks / p.impressions : 0,
          position: p.n ? p.positionSum / p.n : 0
        })).sort((a2, b2) => b2.clicks - a2.clicks);
      }
      setGscPages(next.filter((p) => p.page));
      setLoaded(true);
    })();
  }, [api]);
  const rows = (report == null ? void 0 : report.sitemapOrCrawled.filter((p) => money.some((m) => p.url.endsWith(m) || p.url.includes(m))).slice(0, 40)) || [];
  const issueMap = new Map((report == null ? void 0 : report.onPageIssues.map((i) => [i.url, i])) || []);
  const scorecard = gscPages.slice(0, 40).map((g) => {
    var _a;
    const crawled = (_a = report == null ? void 0 : report.sitemapOrCrawled) == null ? void 0 : _a.find((p) => {
      try {
        return p.url === g.page || p.url.endsWith(g.page) || g.page.endsWith(new URL(p.url, "https://x").pathname);
      } catch (e) {
        return p.url === g.page;
      }
    });
    const scored = crawled ? scoreCrawledPage(crawled, issueMap.get(crawled.url)) : null;
    return __spreadProps(__spreadValues({}, g), { scored });
  });
  if (loaded && !report && !gscPages.length) {
    return /* @__PURE__ */ jsx12("div", { className: "space-y-4", children: /* @__PURE__ */ jsxs11("p", { className: "rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950", children: [
      "Run a technical crawl and pull Search Console first.",
      /* @__PURE__ */ jsx12(Hint, { text: "The scorecard combines crawl signals with Search Console clicks, impressions, position and CTR. Open Technical, run a crawl, then pull on Rankings." })
    ] }) });
  }
  if (!loaded) {
    return /* @__PURE__ */ jsx12(PanelSkeleton, { label: "Loading on-page scorecard", rows: 3 });
  }
  return /* @__PURE__ */ jsxs11("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx12(SeoSiteGuideCard, { api }),
    /* @__PURE__ */ jsxs11("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: [
      "Page scorecard",
      /* @__PURE__ */ jsx12(Hint, { text: "Search Console clicks, impressions, position and CTR for each page, plus the on-page checklist when the page was in the last crawl." })
    ] }),
    scorecard.length ? /* @__PURE__ */ jsx12("div", { className: "overflow-x-auto rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white", children: /* @__PURE__ */ jsxs11("table", { className: "min-w-full text-left text-sm", children: [
      /* @__PURE__ */ jsx12("thead", { className: "border-b text-xs uppercase text-[var(--social-muted,#5a6070)]", children: /* @__PURE__ */ jsxs11("tr", { children: [
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Page" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Clicks" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Impr" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "CTR" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "Pos" }),
        /* @__PURE__ */ jsx12("th", { className: "px-3 py-2", children: "On-page" })
      ] }) }),
      /* @__PURE__ */ jsx12("tbody", { children: scorecard.map((r) => /* @__PURE__ */ jsxs11("tr", { className: "border-b border-[var(--social-line,#e5e7eb)]/50", children: [
        /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 font-medium", children: /* @__PURE__ */ jsx12("a", { href: r.page, className: "text-[var(--social-accent,#0f172a)] hover:underline", target: "_blank", rel: "noreferrer", children: r.page }) }),
        /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: r.clicks }),
        /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: r.impressions }),
        /* @__PURE__ */ jsxs11("td", { className: "px-3 py-2 tabular-nums", children: [
          (r.ctr * 100).toFixed(1),
          "%"
        ] }),
        /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: r.position ? r.position.toFixed(1) : "\u2014" }),
        /* @__PURE__ */ jsx12("td", { className: "px-3 py-2 tabular-nums", children: r.scored ? `${r.scored.score}/${r.scored.max}` : "\u2014" })
      ] }, r.page)) })
    ] }) }) : null,
    /* @__PURE__ */ jsxs11("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: [
      "Key pages",
      /* @__PURE__ */ jsx12(Hint, { text: "Key pages from the latest crawl. A page is missing here when it was not in the crawl sample." })
    ] }),
    /* @__PURE__ */ jsx12("ul", { className: "space-y-2", children: rows.map((p) => {
      var _a, _b;
      const scored = scoreCrawledPage(p, issueMap.get(p.url));
      return /* @__PURE__ */ jsxs11("li", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white px-4 py-3 text-sm", children: [
        /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap items-baseline justify-between gap-2", children: [
          /* @__PURE__ */ jsx12("a", { href: p.url, className: "font-medium text-[var(--social-accent,#0f172a)] hover:underline", target: "_blank", rel: "noreferrer", children: p.url }),
          /* @__PURE__ */ jsx12("span", { className: "tabular-nums font-bold", children: scored ? `${scored.score}/${scored.max}` : null })
        ] }),
        !scored ? /* @__PURE__ */ jsx12("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: "Not scored. The last crawl got a redirect, an error, or no HTML here." }) : scored.failed.length ? /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: [
          "Failed: ",
          scored.failed.map((f) => f.replace(/^money_/, "")).join(", ")
        ] }) : /* @__PURE__ */ jsx12("p", { className: "mt-1 text-emerald-700", children: "Checklist pass" }),
        ((_a = issueMap.get(p.url)) == null ? void 0 : _a.onPage) || p.onPage ? /* @__PURE__ */ jsx12(SeoPageChecklistPanel, { page: ((_b = issueMap.get(p.url)) == null ? void 0 : _b.onPage) || p.onPage, isMoneyUrl: true }) : null,
        /* @__PURE__ */ jsx12(SeoGuidePageChecklist, { page: guidePage(p), pages: rows.map(guidePage) })
      ] }, p.url);
    }) }),
    !rows.length && !scorecard.length ? /* @__PURE__ */ jsx12("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: "No key pages in the last crawl. Run a crawl in Technical first." }) : null
  ] });
}
function CompetitorsPanel({ api }) {
  const [competitors, setCompetitors] = useState9([]);
  const [snapshots, setSnapshots] = useState9([]);
  const [shareOfVoice, setShareOfVoice] = useState9([]);
  const [domain, setDomain] = useState9("");
  const [busy, setBusy] = useState9(false);
  const [msg, setMsg] = useState9(null);
  const reload = useCallback3(async () => {
    var _a;
    const j = await wsGet(api);
    setCompetitors(j.bundle.competitors || []);
    setSnapshots(j.bundle.snapshots || []);
    const ranked = ((_a = j.bundle.paidPoll) == null ? void 0 : _a.competitorRanked) || [];
    if (Array.isArray(ranked) && ranked.length) {
      setShareOfVoice(
        ranked.slice(0, 12).map((row) => ({
          domain: row.domain,
          rows: Array.isArray(row.rows) ? row.rows.length : Number(row.rows) || 0,
          cost: row.cost
        }))
      );
    }
    return j;
  }, [api]);
  useEffect7(() => {
    void (async () => {
      var _a, _b;
      const j = await reload();
      const comps = ((_a = j == null ? void 0 : j.bundle) == null ? void 0 : _a.competitors) || [];
      if (comps.length) return;
      setBusy(true);
      try {
        const seeded = await wsPost(api, "seed_competitors_from_poll");
        if (Array.isArray(seeded.shareOfVoice)) {
          setShareOfVoice(
            seeded.shareOfVoice.slice(0, 12).map((row) => ({
              domain: row.domain,
              rows: Array.isArray(row.rows) ? row.rows.length : Number(row.rows) || 0,
              cost: row.cost
            }))
          );
        }
        if (Number((_b = seeded.added) != null ? _b : 0) > 0) setMsg(`Added ${seeded.added} competitors`);
        await reload();
      } catch (e) {
        setMsg(e instanceof Error ? e.message : "Could not find competitors");
      } finally {
        setBusy(false);
      }
    })();
  }, [reload, api]);
  return /* @__PURE__ */ jsxs11("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs11("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: [
      "Competitor watchlist",
      /* @__PURE__ */ jsx12(Hint, { text: "Public sitemap and title snapshots for the sites you track. Find competitors to fill the list from search results, or add domains yourself." })
    ] }),
    !competitors.length ? /* @__PURE__ */ jsx12("p", { className: "rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950", children: "No competitors yet. Click Find competitors or add one below." }) : null,
    /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsx12(
        "input",
        {
          className: "rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2 text-sm",
          placeholder: "competitor.com",
          value: domain,
          onChange: (e) => setDomain(e.target.value)
        }
      ),
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          className: "rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2 text-sm font-semibold",
          onClick: async () => {
            await wsPost(api, "add_competitor", { domain });
            setDomain("");
            await reload();
          },
          children: "Add"
        }
      ),
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: busy,
          className: "rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2 text-sm font-semibold disabled:opacity-50",
          onClick: async () => {
            var _a;
            setBusy(true);
            setMsg(null);
            try {
              const j = await wsPost(api, "seed_competitors_from_poll");
              setMsg(`Added ${(_a = j.added) != null ? _a : 0} competitors`);
              if (Array.isArray(j.shareOfVoice)) setShareOfVoice(j.shareOfVoice);
              await reload();
            } catch (e) {
              setMsg(e instanceof Error ? e.message : "Could not find competitors");
            } finally {
              setBusy(false);
            }
          },
          children: "Find competitors"
        }
      ),
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: busy || !competitors.length,
          className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-2 text-sm font-bold text-white disabled:opacity-50",
          onClick: async () => {
            setBusy(true);
            try {
              await wsPost(api, "snapshot_competitors");
              await reload();
            } finally {
              setBusy(false);
            }
          },
          children: busy ? "Working\u2026" : "Snapshot now"
        }
      )
    ] }),
    msg ? /* @__PURE__ */ jsx12("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: msg }) : null,
    shareOfVoice.length ? /* @__PURE__ */ jsxs11("section", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4 text-sm", children: [
      /* @__PURE__ */ jsx12("h3", { className: "font-semibold", children: "Share of voice" }),
      /* @__PURE__ */ jsx12("ul", { className: "mt-2 space-y-1", children: shareOfVoice.map((row, i) => /* @__PURE__ */ jsxs11("li", { className: "flex justify-between gap-2", children: [
        /* @__PURE__ */ jsx12("span", { className: "font-medium", children: row.domain || "\u2014" }),
        /* @__PURE__ */ jsx12("span", { className: "tabular-nums text-[var(--social-muted,#5a6070)]", children: row.rows != null ? `${row.rows} shared results` : "tracked" })
      ] }, `${row.domain || i}`)) })
    ] }) : null,
    /* @__PURE__ */ jsx12("ul", { className: "space-y-2", children: competitors.map((c) => /* @__PURE__ */ jsxs11("li", { className: "flex items-center justify-between rounded-lg border bg-white px-3 py-2 text-sm", children: [
      /* @__PURE__ */ jsx12("span", { className: "font-medium", children: c.domain }),
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          className: "text-red-700",
          onClick: async () => {
            await wsPost(api, "remove_competitor", { id: c.id });
            await reload();
          },
          children: "Remove"
        }
      )
    ] }, c.id)) }),
    /* @__PURE__ */ jsxs11("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsx12("h3", { className: "font-semibold", children: "Recent snapshots" }),
      competitors.map((c) => {
        const forC = snapshots.filter((s) => s.competitorId === c.id);
        const latest = forC[0];
        const prev = forC[1];
        const delta = latest && prev ? latest.sitemapUrlCount - prev.sitemapUrlCount : null;
        return /* @__PURE__ */ jsxs11("div", { className: "rounded-xl border bg-white p-3 text-sm", children: [
          /* @__PURE__ */ jsx12("p", { className: "font-medium", children: c.domain }),
          latest ? /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: [
            "Latest: ",
            latest.sitemapUrlCount,
            " sitemap URLs \xB7",
            " ",
            new Date(latest.capturedAt).toLocaleString(),
            delta != null ? /* @__PURE__ */ jsxs11(Fragment, { children: [
              " \xB7 vs previous: ",
              /* @__PURE__ */ jsx12("strong", { className: "text-[var(--social-ink,#1a1a1a)]", children: delta > 0 ? `+${delta}` : delta }),
              " URLs"
            ] }) : " \xB7 no previous snapshot yet"
          ] }) : /* @__PURE__ */ jsx12("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: "No snapshot yet. Click Snapshot now." }),
          latest ? /* @__PURE__ */ jsxs11("details", { className: "mt-2", children: [
            /* @__PURE__ */ jsx12("summary", { className: "cursor-pointer text-xs font-semibold uppercase tracking-wide text-[var(--social-muted,#5a6070)]", children: "Sample pages" }),
            /* @__PURE__ */ jsx12("ul", { className: "mt-2 space-y-1", children: latest.sample.map((row) => /* @__PURE__ */ jsxs11("li", { children: [
              /* @__PURE__ */ jsx12("span", { className: "text-[var(--social-muted,#5a6070)]", children: row.title || "(no title)" }),
              " ",
              "\xB7 ",
              row.url
            ] }, row.url)) })
          ] }) : null
        ] }, c.id);
      })
    ] })
  ] });
}
function BacklinksPanel({ api }) {
  var _a, _b, _c, _d;
  const [outreach, setOutreach] = useState9([]);
  const [liveGoogle, setLiveGoogle] = useState9(false);
  const [refreshing, setRefreshing] = useState9(false);
  const [paidPoll, setPaidPoll] = useState9(null);
  const [form, setForm] = useState9({ prospect: "", assetUrl: "/", channel: "local_citation", notes: "" });
  const reload = useCallback3(async () => {
    var _a2, _b2, _c2, _d2, _e;
    const j = await wsGet(api);
    setOutreach(j.bundle.outreach || []);
    setLiveGoogle(Boolean((_e = (_a2 = j.connection) == null ? void 0 : _a2.liveGoogle) != null ? _e : (_d2 = (_c2 = (_b2 = j.bundle) == null ? void 0 : _b2.config) == null ? void 0 : _c2.connection) == null ? void 0 : _d2.liveGoogle));
    setPaidPoll(j.bundle.paidPoll || null);
    return j;
  }, [api]);
  useEffect7(() => {
    void reload();
  }, [reload]);
  const won = outreach.filter((t2) => t2.status === "won" && t2.liveUrl).length;
  return /* @__PURE__ */ jsxs11("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs11("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: [
      "Backlinks and outreach. Referring domains count only when a task is ",
      /* @__PURE__ */ jsx12("strong", { children: "won" }),
      " with a verified live URL."
    ] }),
    /* @__PURE__ */ jsxs11("section", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f3f4f6)] p-4 text-sm", children: [
      /* @__PURE__ */ jsx12("h3", { className: "font-sans font-bold", children: "Backlink data" }),
      /* @__PURE__ */ jsx12("p", { className: "mt-1 text-xs text-[var(--social-muted,#5a6070)]", children: (paidPoll == null ? void 0 : paidPoll.pulledAt) ? `Updated weekly. Last update ${new Date(paidPoll.pulledAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "long",
        day: "numeric"
      })}.` : "Not updated yet" }),
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: refreshing,
          className: "mt-2 rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-1.5 text-xs font-semibold disabled:opacity-50",
          onClick: async () => {
            setRefreshing(true);
            try {
              await wsPost(api, "refresh_backlinks");
              await reload();
            } catch (e) {
            } finally {
              setRefreshing(false);
            }
          },
          children: refreshing ? "Refreshing\u2026" : "Refresh"
        }
      ),
      paidPoll ? /* @__PURE__ */ jsxs11("div", { className: "mt-2 space-y-2 text-[var(--social-muted,#5a6070)]", children: [
        paidPoll.backlinks ? /* @__PURE__ */ jsxs11("p", { children: [
          "Backlinks ",
          (_a = paidPoll.backlinks.totalBacklinks) != null ? _a : "n/a",
          " \xB7 ",
          "Referring domains ",
          (_b = paidPoll.backlinks.referringDomains) != null ? _b : "n/a",
          " \xB7 ",
          "Rank ",
          (_c = paidPoll.backlinks.rank) != null ? _c : "n/a"
        ] }) : null,
        paidPoll.referringDomains.length > 0 ? /* @__PURE__ */ jsx12("ul", { className: "max-h-40 overflow-y-auto text-xs", children: paidPoll.referringDomains.slice(0, 25).map((d) => /* @__PURE__ */ jsxs11("li", { children: [
          d.domain,
          d.backlinks != null ? ` \xB7 ${d.backlinks} links` : "",
          d.rank != null ? ` \xB7 rank ${d.rank}` : ""
        ] }, d.domain)) }) : /* @__PURE__ */ jsx12("p", { className: "text-xs", children: "No referring domains in the last update." }),
        paidPoll.rankedKeywords.length > 0 ? /* @__PURE__ */ jsxs11("p", { className: "text-xs", children: [
          "Ranked keywords sample:",
          " ",
          paidPoll.rankedKeywords.slice(0, 5).map((k) => {
            var _a2;
            return `${k.keyword} (#${(_a2 = k.rankAbsolute) != null ? _a2 : "?"})`;
          }).join(" \xB7 ")
        ] }) : null,
        ((_d = paidPoll.errors) == null ? void 0 : _d.length) ? /* @__PURE__ */ jsx12("p", { className: "text-xs text-amber-900", children: "Some backlink data could not be updated." }) : null
      ] }) : null
    ] }),
    liveGoogle ? null : /* @__PURE__ */ jsx12("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: "Connect Search Console in Settings to see rankings." }),
    /* @__PURE__ */ jsxs11("p", { className: "text-sm", children: [
      "Open: ",
      outreach.filter((t2) => t2.status === "prospect" || t2.status === "pitched").length,
      " \xB7 Won with URL: ",
      won
    ] }),
    /* @__PURE__ */ jsxs11("div", { className: "grid gap-2 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsx12(
        "input",
        {
          className: "rounded-lg border px-3 py-2 text-sm",
          placeholder: "Prospect (site or contact)",
          value: form.prospect,
          onChange: (e) => setForm(__spreadProps(__spreadValues({}, form), { prospect: e.target.value }))
        }
      ),
      /* @__PURE__ */ jsx12(
        "input",
        {
          className: "rounded-lg border px-3 py-2 text-sm",
          placeholder: "Asset URL to promote",
          value: form.assetUrl,
          onChange: (e) => setForm(__spreadProps(__spreadValues({}, form), { assetUrl: e.target.value }))
        }
      ),
      /* @__PURE__ */ jsxs11(
        "select",
        {
          className: "rounded-lg border px-3 py-2 text-sm",
          value: form.channel,
          onChange: (e) => setForm(__spreadProps(__spreadValues({}, form), { channel: e.target.value })),
          children: [
            /* @__PURE__ */ jsx12("option", { value: "local_citation", children: "Local citation" }),
            /* @__PURE__ */ jsx12("option", { value: "partner", children: "Partner" }),
            /* @__PURE__ */ jsx12("option", { value: "pr", children: "Digital PR" }),
            /* @__PURE__ */ jsx12("option", { value: "guest", children: "Guest" }),
            /* @__PURE__ */ jsx12("option", { value: "other", children: "Other" })
          ]
        }
      ),
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-2 text-sm font-bold text-white",
          onClick: async () => {
            await wsPost(api, "upsert_outreach", form);
            setForm({ prospect: "", assetUrl: "/", channel: "local_citation", notes: "" });
            await reload();
          },
          children: "Add prospect"
        }
      )
    ] }),
    /* @__PURE__ */ jsx12("ul", { className: "space-y-2", children: outreach.map((t2) => /* @__PURE__ */ jsxs11("li", { className: "rounded-xl border bg-white p-3 text-sm", children: [
      /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsx12("span", { className: "font-semibold", children: t2.prospect }),
        /* @__PURE__ */ jsx12(
          "select",
          {
            className: "rounded border px-2 py-1",
            value: t2.status,
            onChange: async (e) => {
              await wsPost(api, "upsert_outreach", __spreadProps(__spreadValues({}, t2), { status: e.target.value }));
              await reload();
            },
            children: ["prospect", "pitched", "won", "lost", "nurture"].map((s) => /* @__PURE__ */ jsx12("option", { value: s, children: s }, s))
          }
        )
      ] }),
      /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: [
        t2.channel,
        " \xB7 asset ",
        t2.assetUrl
      ] }),
      /* @__PURE__ */ jsx12(
        "input",
        {
          className: "mt-2 w-full rounded border px-2 py-1 text-xs",
          placeholder: "Live URL when won",
          defaultValue: t2.liveUrl || "",
          onBlur: async (e) => {
            await wsPost(api, "upsert_outreach", __spreadProps(__spreadValues({}, t2), { liveUrl: e.target.value || null }));
            await reload();
          }
        }
      )
    ] }, t2.id)) }),
    /* @__PURE__ */ jsxs11("details", { className: "rounded-xl border bg-[var(--social-soft,#f3f4f6)] p-4 text-sm", children: [
      /* @__PURE__ */ jsx12("summary", { className: "font-semibold", children: "Local citation outreach template" }),
      /* @__PURE__ */ jsx12("pre", { className: "mt-2 whitespace-pre-wrap text-xs", children: `Hi {{name}},

We work with {{client}} serving {{geo}}. Could you add or update our listing?

Business: {{business}}
URL: {{url}}
Phone: {{phone}}
Category: {{category}}

Happy to reciprocate with a local resource link where appropriate.

Thanks,
{{sender}}
` })
    ] })
  ] });
}
function ContentPanel({ api }) {
  const [ideas, setIdeas] = useState9([]);
  const [busy, setBusy] = useState9(false);
  const [msg, setMsg] = useState9(null);
  const [brandPillars, setBrandPillars] = useState9(null);
  const reload = useCallback3(async () => {
    const j = await wsGet(api);
    setIdeas(j.bundle.ideas || []);
  }, [api]);
  useEffect7(() => {
    void reload();
  }, [reload]);
  useEffect7(() => {
    var _a;
    void ((_a = api.loadBrandPillars) == null ? void 0 : _a.call(api).then((pillars) => {
      if (pillars == null ? void 0 : pillars.length) setBrandPillars(pillars);
    }).catch(() => {
    }));
  }, [api]);
  return /* @__PURE__ */ jsxs11("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs11("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: [
      "Turn Search Console gaps into planned content ideas.",
      /* @__PURE__ */ jsx12(Hint, { text: "Nothing publishes automatically." })
    ] }),
    brandPillars ? /* @__PURE__ */ jsxs11("div", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f3f4f6)] px-4 py-3 text-sm", children: [
      /* @__PURE__ */ jsx12("p", { className: "font-semibold text-[var(--social-ink,#1a1a1a)]", children: "Use brand kit pillars" }),
      /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: [
        "Approved kit suggests: ",
        brandPillars.join(" \xB7 "),
        ". Align content ideas to these topical pillars when planning."
      ] }),
      /* @__PURE__ */ jsxs11("div", { className: "mt-2 flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsx12(
          "button",
          {
            type: "button",
            disabled: busy,
            className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-1.5 text-sm font-bold text-white disabled:opacity-50",
            onClick: async () => {
              setBusy(true);
              setMsg(null);
              try {
                await wsPost(api, "propose_content", {
                  seedQueries: brandPillars,
                  brandPillars
                });
                setMsg("Seeded content ideas from brand kit SEO pillars.");
                await reload();
              } catch (e) {
                setMsg(e instanceof Error ? e.message : "Failed");
              } finally {
                setBusy(false);
              }
            },
            children: "Seed ideas from brand pillars"
          }
        ),
        api.brandHref ? /* @__PURE__ */ jsx12(
          "a",
          {
            href: api.brandHref,
            className: "inline-flex items-center text-sm font-semibold text-[var(--social-accent,#0f172a)] underline",
            children: "Open Brand kits"
          }
        ) : null
      ] })
    ] }) : null,
    /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: busy,
          className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-4 py-2 text-sm font-bold text-white disabled:opacity-50",
          onClick: async () => {
            setBusy(true);
            setMsg(null);
            try {
              await wsPost(api, "propose_content");
              setMsg("Ideas added from Search Console.");
              await reload();
            } catch (e) {
              const err = e instanceof Error ? e.message : "Failed";
              setMsg(err);
            } finally {
              setBusy(false);
            }
          },
          children: busy ? "Finding ideas\u2026" : "Find content ideas"
        }
      ),
      api.workspaceKind === "brand" ? null : /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: busy,
          className: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50",
          onClick: async () => {
            setBusy(true);
            setMsg(null);
            try {
              await wsPost(api, "propose_content", { demoMode: true });
              setMsg("Sample ideas added.");
              await reload();
            } catch (e) {
              setMsg(e instanceof Error ? e.message : "Failed");
            } finally {
              setBusy(false);
            }
          },
          children: "Sample ideas"
        }
      ),
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          disabled: busy || !ideas.length,
          className: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50",
          onClick: async () => {
            setBusy(true);
            setMsg(null);
            try {
              await wsPost(api, "clear_ideas");
              setMsg("Ideas cleared.");
              await reload();
            } catch (e) {
              setMsg(e instanceof Error ? e.message : "Failed");
            } finally {
              setBusy(false);
            }
          },
          children: "Clear ideas"
        }
      )
    ] }),
    msg ? /* @__PURE__ */ jsx12("p", { className: "text-sm text-emerald-800", children: msg }) : null,
    /* @__PURE__ */ jsx12("ul", { className: "space-y-2", children: ideas.map((idea) => /* @__PURE__ */ jsx12("li", { className: "rounded-xl border bg-white p-3 text-sm", children: /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [
      /* @__PURE__ */ jsxs11("div", { children: [
        /* @__PURE__ */ jsx12("p", { className: "font-semibold", children: idea.query }),
        /* @__PURE__ */ jsxs11("p", { className: "text-[var(--social-muted,#5a6070)]", children: [
          idea.reason,
          " \xB7 pos ",
          idea.position.toFixed(1),
          " \xB7 impr ",
          idea.impressions,
          " \xB7",
          " ",
          idea.status,
          idea.calendarSlug ? ` \xB7 slug ${idea.calendarSlug}` : ""
        ] })
      ] }),
      idea.status === "idea" ? /* @__PURE__ */ jsxs11(Fragment, { children: [
        /* @__PURE__ */ jsx12(
          "button",
          {
            type: "button",
            className: "rounded-lg border px-3 py-1.5 font-semibold",
            onClick: async () => {
              const j = await wsPost(api, "plan_content", { id: idea.id, targetHub: "/blog" });
              setMsg(`Added to calendar as ${j.result.slug}`);
              await reload();
            },
            children: "Add to calendar"
          }
        ),
        /* @__PURE__ */ jsx12(
          "button",
          {
            type: "button",
            className: "rounded-lg border px-3 py-1.5 font-semibold",
            onClick: async () => {
              setBusy(true);
              setMsg(null);
              try {
                const j = await wsPost(api, "draft_to_social", { id: idea.id });
                setMsg(j.note || `Social draft ${j.postId}`);
              } catch (e) {
                setMsg(e instanceof Error ? e.message : "Failed");
              } finally {
                setBusy(false);
              }
            },
            children: "Draft to Social"
          }
        )
      ] }) : null
    ] }) }, idea.id)) })
  ] });
}
function SettingsPanel({
  api,
  showFleetOpsHints = false,
  links = null
}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const [config, setConfig] = useState9(null);
  const [saved, setSaved] = useState9(false);
  const [integrations, setIntegrations] = useState9([]);
  const [health, setHealth] = useState9(null);
  const [oauthMsg, setOauthMsg] = useState9(null);
  const [psi, setPsi] = useState9(null);
  const [busy, setBusy] = useState9(false);
  const [inviteUrl, setInviteUrl] = useState9(null);
  const [pickToken, setPickToken] = useState9(null);
  const [pickTool, setPickTool] = useState9("gsc");
  const [pickOptions, setPickOptions] = useState9([]);
  const [pickSelected, setPickSelected] = useState9("");
  const isClient = api.workspaceKind === "client";
  const canConnect = Boolean(api.integrationsUrl);
  const canSignIn = canConnect || canStartGoogleConnect(api);
  const loadIntegrations = useCallback3(async () => {
    if (!api.integrationsUrl) return;
    const res = await fetch(api.integrationsUrl());
    const j = await res.json();
    setIntegrations(j.integrations || []);
    setHealth(j.health || null);
  }, [api]);
  const loadPickOptions = useCallback3(
    async (tool, pick) => {
      var _a2, _b2;
      if (!api.integrationsUrl) return;
      const res = await fetch(api.integrationsUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "list_properties", tool, pick: pick || void 0 })
      });
      const j = await res.json();
      if (!res.ok) {
        setOauthMsg(j.error || "Could not list properties");
        return;
      }
      setPickTool(tool);
      setPickOptions(j.options || []);
      if (typeof j.matched === "string" && j.matched) setPickSelected(j.matched);
      else if (((_a2 = j.options) == null ? void 0 : _a2.length) === 1 && ((_b2 = j.options[0]) == null ? void 0 : _b2.id)) setPickSelected(j.options[0].id);
      else setPickSelected("");
    },
    [api]
  );
  useEffect7(() => {
    var _a2;
    void wsGet(api).then((j) => setConfig(j.bundle.config));
    void loadIntegrations();
    const q = new URLSearchParams(window.location.search);
    if (q.get("oauth") === "connected") {
      setOauthMsg(
        q.get("tool") === "ga4" ? "Analytics connected. Health check and data pulls started in the background." : "Search Console connected. Health check and data pulls started in the background."
      );
      const pick = q.get("pick");
      const tool = q.get("tool") || "gsc";
      if (pick) {
        setPickToken(pick);
        void loadPickOptions(tool, pick);
      } else {
        void loadPickOptions(tool);
      }
      void ((_a2 = api.afterGoogleConnect) == null ? void 0 : _a2.call(api).then((r) => {
        var _a3;
        if ((_a3 = r == null ? void 0 : r.errors) == null ? void 0 : _a3.length) {
          setOauthMsg((prev) => `${prev || "Connected."} ${r.errors.join(" ")}`);
        } else {
          setOauthMsg(
            q.get("tool") === "ga4" ? "Analytics connected. Health check and data pulls finished." : "Search Console connected. Health check and data pulls finished."
          );
        }
        const url = new URL(window.location.href);
        if (url.searchParams.get("oauth") === "connected") {
          url.searchParams.delete("oauth");
          url.searchParams.delete("tool");
          url.searchParams.delete("pick");
          window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
        }
        void loadIntegrations();
      }).catch(() => {
        setOauthMsg("Connected. Open Rankings and pull if data looks stale.");
      }));
    } else if (q.get("oauth") === "error" || q.get("oauth") === "partial") {
      setOauthMsg(q.get("oauth_error") || "Could not connect Google");
    }
  }, [api, loadIntegrations, loadPickOptions]);
  async function connect(tool) {
    setBusy(true);
    setOauthMsg(null);
    try {
      if (!api.integrationsUrl) {
        const started = await googleConnectUrl(api, tool);
        if ("url" in started) window.location.href = started.url;
        else setOauthMsg(started.error);
        return;
      }
      const res = await fetch(api.integrationsUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start_auth", tool })
      });
      const j = await res.json();
      if (j.authUrl) {
        window.location.href = j.authUrl;
        return;
      }
      setOauthMsg(j.message || j.error || "Could not start Google sign-in");
    } finally {
      setBusy(false);
    }
  }
  if (!config) return /* @__PURE__ */ jsx12(PanelSkeleton, { label: "Loading", rows: 3 });
  return /* @__PURE__ */ jsxs11("div", { className: "max-w-2xl space-y-8", children: [
    /* @__PURE__ */ jsxs11("section", { className: "space-y-4 rounded-2xl border border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f3f4f6)] p-5", children: [
      /* @__PURE__ */ jsxs11("div", { children: [
        /* @__PURE__ */ jsx12("h2", { className: "font-sans text-lg font-bold", children: "Google" }),
        /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-sm text-[var(--social-muted,#5a6070)]", children: [
          "Search Console and Analytics for this site.",
          /* @__PURE__ */ jsx12(Hint, { text: "Connect the Google account that owns this property. The saved property stays selected." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs11("div", { className: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white p-3 text-sm space-y-2", children: [
        /* @__PURE__ */ jsx12("p", { className: "font-semibold", children: "Google Business Profile" }),
        /* @__PURE__ */ jsxs11("label", { className: "block text-xs", children: [
          "Paste your Google Business Profile link",
          /* @__PURE__ */ jsx12(
            "input",
            {
              className: "mt-1 w-full rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2 text-sm",
              value: ((_a = config.gbp) == null ? void 0 : _a.mapsUrl) || "",
              onChange: (e) => {
                var _a2, _b2, _c2;
                return setConfig(__spreadProps(__spreadValues({}, config), {
                  gbp: {
                    placeId: ((_a2 = config.gbp) == null ? void 0 : _a2.placeId) || null,
                    mapsUrl: e.target.value,
                    checklist: ((_b2 = config.gbp) == null ? void 0 : _b2.checklist) || null,
                    lastVerifiedAt: ((_c2 = config.gbp) == null ? void 0 : _c2.lastVerifiedAt) || null
                  }
                }));
              },
              placeholder: "https://maps.google.com/\u2026"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs11("label", { className: "block text-xs", children: [
          "Place ID (optional)",
          /* @__PURE__ */ jsx12(
            "input",
            {
              className: "mt-1 w-full rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2 text-sm",
              value: ((_b = config.gbp) == null ? void 0 : _b.placeId) || "",
              onChange: (e) => {
                var _a2, _b2, _c2;
                return setConfig(__spreadProps(__spreadValues({}, config), {
                  gbp: {
                    placeId: e.target.value,
                    mapsUrl: ((_a2 = config.gbp) == null ? void 0 : _a2.mapsUrl) || null,
                    checklist: ((_b2 = config.gbp) == null ? void 0 : _b2.checklist) || null,
                    lastVerifiedAt: ((_c2 = config.gbp) == null ? void 0 : _c2.lastVerifiedAt) || null
                  }
                }));
              },
              placeholder: "ChIJ\u2026"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs11("label", { className: "block text-xs", children: [
          "Checklist (one item per line)",
          /* @__PURE__ */ jsx12(
            "textarea",
            {
              className: "mt-1 w-full rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2 text-sm",
              rows: 3,
              value: ((_c = config.gbp) == null ? void 0 : _c.checklist) || "",
              onChange: (e) => {
                var _a2, _b2, _c2;
                return setConfig(__spreadProps(__spreadValues({}, config), {
                  gbp: {
                    placeId: ((_a2 = config.gbp) == null ? void 0 : _a2.placeId) || null,
                    mapsUrl: ((_b2 = config.gbp) == null ? void 0 : _b2.mapsUrl) || null,
                    checklist: e.target.value,
                    lastVerifiedAt: ((_c2 = config.gbp) == null ? void 0 : _c2.lastVerifiedAt) || null
                  }
                }));
              },
              placeholder: "Hours updated\nCategories set\nPhotos uploaded\nQ&A reviewed"
            }
          )
        ] }),
        (() => {
          var _a2;
          const lines = String(((_a2 = config.gbp) == null ? void 0 : _a2.checklist) || "").split("\n").map((l) => l.trim()).filter(Boolean);
          const done = lines.filter((l) => /^\[x\]/i.test(l) || l.endsWith("\u2713")).length;
          const pct2 = lines.length ? Math.round(done / lines.length * 100) : 0;
          return lines.length ? /* @__PURE__ */ jsxs11("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: [
            "Checklist completion: ",
            /* @__PURE__ */ jsxs11("strong", { children: [
              pct2,
              "%"
            ] }),
            " (",
            done,
            "/",
            lines.length,
            " done)",
            /* @__PURE__ */ jsx12(Hint, { text: "Start a line with [x] or add \u2713 at the end to mark it done." })
          ] }) : null;
        })(),
        ((_d = config.gbp) == null ? void 0 : _d.lastVerifiedAt) ? /* @__PURE__ */ jsxs11("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: [
          "Last verified: ",
          new Date(config.gbp.lastVerifiedAt).toLocaleString()
        ] }) : null,
        /* @__PURE__ */ jsx12(
          "button",
          {
            type: "button",
            className: "rounded-lg border px-3 py-1.5 text-xs font-semibold",
            onClick: () => {
              var _a2, _b2, _c2;
              return setConfig(__spreadProps(__spreadValues({}, config), {
                gbp: {
                  placeId: ((_a2 = config.gbp) == null ? void 0 : _a2.placeId) || null,
                  mapsUrl: ((_b2 = config.gbp) == null ? void 0 : _b2.mapsUrl) || null,
                  checklist: ((_c2 = config.gbp) == null ? void 0 : _c2.checklist) || null,
                  lastVerifiedAt: (/* @__PURE__ */ new Date()).toISOString()
                }
              }));
            },
            children: "Mark verified now"
          }
        ),
        ((_e = config.gbp) == null ? void 0 : _e.mapsUrl) || ((_f = config.gbp) == null ? void 0 : _f.placeId) ? /* @__PURE__ */ jsx12(
          "a",
          {
            className: "inline-block text-sm font-semibold text-[var(--social-accent,#0f172a)] underline",
            href: ((_g = config.gbp) == null ? void 0 : _g.mapsUrl) || `https://www.google.com/maps/search/?api=1&query_place_id=${encodeURIComponent(
              ((_h = config.gbp) == null ? void 0 : _h.placeId) || ""
            )}`,
            target: "_blank",
            rel: "noreferrer",
            children: "Open in Google Maps / Business"
          }
        ) : null
      ] }),
      health && !health.googleDirect ? /* @__PURE__ */ jsx12("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: "Google sign-in is not set up yet. You can still import a CSV on Rankings." }) : null,
      (() => {
        var _a2;
        const gsc = links == null ? void 0 : links.find((l) => l.id === "gsc");
        const ga4 = links == null ? void 0 : links.find((l) => l.id === "ga4");
        const worst = (gsc == null ? void 0 : gsc.state) === "needs_reconnect" || (ga4 == null ? void 0 : ga4.state) === "needs_reconnect" ? "needs_reconnect" : (gsc == null ? void 0 : gsc.state) === "connected" || (ga4 == null ? void 0 : ga4.state) === "connected" || ((_a2 = config.connection) == null ? void 0 : _a2.liveGoogle) ? "connected" : "not_connected";
        if (worst === "connected") {
          return /* @__PURE__ */ jsx12("p", { className: "text-sm font-semibold text-emerald-800", children: "Connected" });
        }
        if (worst === "needs_reconnect") {
          return /* @__PURE__ */ jsx12("p", { className: "text-sm text-amber-950", children: (gsc == null ? void 0 : gsc.reason) || (ga4 == null ? void 0 : ga4.reason) || "Needs reconnect. The saved property is still shown below." });
        }
        return /* @__PURE__ */ jsx12("p", { className: "text-sm text-neutral-600", children: "Not connected" });
      })(),
      (health == null ? void 0 : health.permissionsCopy) ? /* @__PURE__ */ jsx12("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: health.permissionsCopy }) : null,
      oauthMsg ? /* @__PURE__ */ jsx12("p", { className: "text-sm text-emerald-800", children: oauthMsg }) : null,
      isClient && canConnect ? /* @__PURE__ */ jsxs11("div", { className: "space-y-2 rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white p-4", children: [
        /* @__PURE__ */ jsx12("p", { className: "text-sm font-semibold", children: "Invite the client" }),
        /* @__PURE__ */ jsx12("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: "Sends a link (valid 3 days). Clients use the mapped property from the brand Google connection." }),
        /* @__PURE__ */ jsx12(
          "button",
          {
            type: "button",
            disabled: busy,
            className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-2 text-sm font-bold text-white disabled:opacity-50",
            onClick: async () => {
              setBusy(true);
              try {
                const res = await fetch(api.integrationsUrl(), {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ action: "create_invite" })
                });
                const j = await res.json();
                if (!res.ok) {
                  setOauthMsg(j.error || "Invite failed");
                  return;
                }
                setInviteUrl(j.url);
                setOauthMsg("Invite link ready \u2014 copy and send to the client.");
              } finally {
                setBusy(false);
              }
            },
            children: "Create invite link"
          }
        ),
        inviteUrl ? /* @__PURE__ */ jsx12("p", { className: "break-all rounded border bg-[var(--social-soft,#f3f4f6)] px-2 py-1 font-mono text-xs", children: inviteUrl }) : null
      ] }) : null,
      canSignIn ? /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap gap-2", children: [
        /* @__PURE__ */ jsx12(
          "button",
          {
            type: "button",
            disabled: busy,
            className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-2 text-sm font-bold text-white disabled:opacity-50",
            onClick: () => void connect("gsc"),
            children: "Connect Search Console"
          }
        ),
        /* @__PURE__ */ jsx12(
          "button",
          {
            type: "button",
            disabled: busy,
            className: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50",
            onClick: () => void connect("ga4"),
            children: "Connect Analytics"
          }
        ),
        canConnect ? /* @__PURE__ */ jsx12(
          "button",
          {
            type: "button",
            disabled: busy,
            className: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50",
            onClick: async () => {
              var _a2, _b2, _c2, _d2, _e2;
              setBusy(true);
              try {
                const res = await fetch(api.integrationsUrl(), {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ action: "psi_sample" })
                });
                const j = await res.json();
                setPsi(
                  ((_a2 = j.result) == null ? void 0 : _a2.error) ? formatPsiError2(j.result.error) || j.result.error : j.note && j.skippedCall ? j.note : `PageSpeed ${(_b2 = j.result) == null ? void 0 : _b2.url}: score ${(_d2 = (_c2 = j.result) == null ? void 0 : _c2.performanceScore) != null ? _d2 : "\u2014"} \xB7 LCP ${((_e2 = j.result) == null ? void 0 : _e2.lcpMs) != null ? Math.round(j.result.lcpMs) + "ms" : "\u2014"}`
                );
              } finally {
                setBusy(false);
              }
            },
            children: "Check PageSpeed"
          }
        ) : null
      ] }) : null,
      psi ? /* @__PURE__ */ jsx12("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: psi }) : null,
      pickOptions.length > 0 ? /* @__PURE__ */ jsxs11("div", { className: "space-y-2 rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white p-4", children: [
        /* @__PURE__ */ jsxs11("p", { className: "text-sm font-semibold", children: [
          "Choose ",
          pickTool === "gsc" ? "Search Console" : "Analytics",
          " property"
        ] }),
        /* @__PURE__ */ jsx12(
          "select",
          {
            className: "w-full rounded-lg border px-3 py-2 text-sm",
            value: pickSelected,
            onChange: (e) => setPickSelected(e.target.value),
            children: pickOptions.map((o) => /* @__PURE__ */ jsx12("option", { value: o.id, children: o.label }, o.id))
          }
        ),
        /* @__PURE__ */ jsxs11("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsx12(
            "button",
            {
              type: "button",
              disabled: busy || !pickSelected,
              className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-2 text-sm font-bold text-white disabled:opacity-50",
              onClick: async () => {
                setBusy(true);
                try {
                  const res = await fetch(api.integrationsUrl(), {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      action: "set_property",
                      tool: pickTool,
                      propertyId: pickSelected,
                      pick: pickToken || void 0
                    })
                  });
                  const j = await res.json();
                  if (!res.ok) {
                    setOauthMsg(j.error || "Could not save property");
                    return;
                  }
                  setIntegrations(j.integrations || []);
                  setConfig(
                    (c) => c ? __spreadProps(__spreadValues({}, c), {
                      connection: __spreadValues(__spreadValues({}, c.connection), pickTool === "gsc" ? { gscSiteUrl: pickSelected } : { ga4PropertyId: pickSelected })
                    }) : c
                  );
                  if (pickTool === "ga4") {
                    await wsPost(api, "check_health");
                    await wsPost(api, "pull_ga4", { async: false });
                    setOauthMsg(
                      "Analytics property saved. Health check updated; organic pull finished."
                    );
                  } else {
                    const pull = await fetch(api.integrationsUrl(), {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ action: "pull_gsc", async: true })
                    });
                    if (pull.ok) {
                      setOauthMsg("Search Console property saved. Rankings pull started in the background.");
                    } else {
                      setOauthMsg("Search Console property saved.");
                    }
                  }
                } finally {
                  setBusy(false);
                }
              },
              children: "Save property"
            }
          ),
          /* @__PURE__ */ jsxs11(
            "button",
            {
              type: "button",
              className: "text-sm font-semibold underline",
              onClick: () => void loadPickOptions(pickTool === "gsc" ? "ga4" : "gsc", pickToken),
              children: [
                "Switch to ",
                pickTool === "gsc" ? "Analytics" : "Search Console"
              ]
            }
          )
        ] })
      ] }) : null,
      /* @__PURE__ */ jsx12("ul", { className: "space-y-2", children: integrations.length === 0 ? /* @__PURE__ */ jsx12("li", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: "Nothing connected yet." }) : integrations.map((i) => /* @__PURE__ */ jsxs11(
        "li",
        {
          className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2 text-sm",
          children: [
            /* @__PURE__ */ jsxs11("span", { children: [
              /* @__PURE__ */ jsx12("strong", { children: i.tool === "ga4" ? "Analytics" : "Search Console" }),
              i.status === "connected" ? "" : i.status === "needsAuth" ? " \xB7 reconnect needed" : ` \xB7 ${i.status}`,
              /* @__PURE__ */ jsx12("br", {}),
              /* @__PURE__ */ jsx12("span", { className: "text-[var(--social-muted,#5a6070)]", children: (() => {
                const label = String(i.accountLabel || "");
                const clean = /manager:br|business\s*rocket\s*manager|manager\s*account/i.test(label) ? null : label;
                const prop = i.propertyId || null;
                return [clean, prop].filter(Boolean).join(" \xB7 ") || "\u2014";
              })() })
            ] }),
            /* @__PURE__ */ jsxs11("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsx12(
                "button",
                {
                  type: "button",
                  className: "text-sm font-semibold underline",
                  onClick: () => void loadPickOptions(i.tool),
                  children: "Change"
                }
              ),
              /* @__PURE__ */ jsx12(
                "button",
                {
                  type: "button",
                  className: "text-sm text-red-700",
                  onClick: async () => {
                    await fetch(api.integrationsUrl(), {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ action: "disconnect", tool: i.tool })
                    });
                    await loadIntegrations();
                  },
                  children: "Disconnect"
                }
              )
            ] })
          ]
        },
        i.tool
      )) })
    ] }),
    /* @__PURE__ */ jsxs11("section", { className: "space-y-4", children: [
      /* @__PURE__ */ jsx12("h2", { className: "font-sans text-lg font-bold", children: "Site settings" }),
      /* @__PURE__ */ jsxs11("label", { className: "block text-sm", children: [
        "Domain",
        /* @__PURE__ */ jsx12(
          "input",
          {
            className: "mt-1 w-full rounded-lg border px-3 py-2",
            value: config.domain,
            onChange: (e) => setConfig(__spreadProps(__spreadValues({}, config), { domain: e.target.value }))
          }
        )
      ] }),
      /* @__PURE__ */ jsxs11("label", { className: "block text-sm", children: [
        "Google Workspace domain",
        /* @__PURE__ */ jsx12(
          "input",
          {
            className: "mt-1 w-full rounded-lg border px-3 py-2",
            value: config.googleHd || "",
            onChange: (e) => setConfig(__spreadProps(__spreadValues({}, config), { googleHd: e.target.value.trim() || null })),
            placeholder: "acme.com \u2014 leave blank to allow any Google account"
          }
        ),
        /* @__PURE__ */ jsx12("span", { className: "mt-1 block text-xs text-[var(--social-muted,#5a6070)]", children: "Sign-in will prefer accounts on this domain." })
      ] }),
      /* @__PURE__ */ jsxs11("label", { className: "block text-sm", children: [
        "Allowed Google emails (optional)",
        /* @__PURE__ */ jsx12(
          "input",
          {
            className: "mt-1 w-full rounded-lg border px-3 py-2",
            value: (config.allowedGoogleEmails || []).join(", "),
            onChange: (e) => setConfig(__spreadProps(__spreadValues({}, config), {
              allowedGoogleEmails: e.target.value.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean)
            })),
            placeholder: "owner@acme.com"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs11("label", { className: "block text-sm", children: [
        "Focus",
        /* @__PURE__ */ jsxs11(
          "select",
          {
            className: "mt-1 w-full rounded-lg border px-3 py-2",
            value: config.geoMode,
            onChange: (e) => setConfig(__spreadProps(__spreadValues({}, config), { geoMode: e.target.value })),
            children: [
              /* @__PURE__ */ jsx12("option", { value: "local", children: "Local" }),
              /* @__PURE__ */ jsx12("option", { value: "regional", children: "Regional" }),
              /* @__PURE__ */ jsx12("option", { value: "national", children: "National" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs11("label", { className: "block text-sm", children: [
        "Locations (comma-separated)",
        /* @__PURE__ */ jsx12(
          "input",
          {
            className: "mt-1 w-full rounded-lg border px-3 py-2",
            value: (config.locations || []).join(", "),
            onChange: (e) => setConfig(__spreadProps(__spreadValues({}, config), {
              locations: e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
            }))
          }
        )
      ] }),
      /* @__PURE__ */ jsxs11("label", { className: "block text-sm", children: [
        "Hidden search queries (one phrase per line)",
        /* @__PURE__ */ jsx12(
          "textarea",
          {
            className: "mt-1 min-h-24 w-full rounded-lg border px-3 py-2 font-mono text-xs",
            value: (config.queryExclusions || []).join("\n"),
            onChange: (e) => setConfig(__spreadProps(__spreadValues({}, config), {
              queryExclusions: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean)
            })),
            placeholder: "spam phrases to hide from Rankings and reports"
          }
        ),
        /* @__PURE__ */ jsx12("span", { className: "mt-1 block text-xs text-[var(--social-muted,#5a6070)]", children: "Matching queries are hidden from dashboards and reports. Brand defaults still apply." })
      ] }),
      /* @__PURE__ */ jsxs11("label", { className: "block text-sm", children: [
        "Search Console property",
        /* @__PURE__ */ jsx12(
          "input",
          {
            className: "mt-1 w-full rounded-lg border px-3 py-2",
            value: ((_i = config.connection) == null ? void 0 : _i.gscSiteUrl) || "",
            onChange: (e) => setConfig(__spreadProps(__spreadValues({}, config), {
              connection: __spreadProps(__spreadValues({}, config.connection), { gscSiteUrl: e.target.value || null })
            })),
            placeholder: `sc-domain:${String(config.domain || "yourdomain.com").replace(/^www\./i, "")}`
          }
        )
      ] }),
      /* @__PURE__ */ jsxs11("label", { className: "block text-sm", children: [
        "Analytics property ID",
        /* @__PURE__ */ jsx12(
          "input",
          {
            className: "mt-1 w-full rounded-lg border px-3 py-2",
            value: ((_j = config.connection) == null ? void 0 : _j.ga4PropertyId) || "",
            onChange: (e) => setConfig(__spreadProps(__spreadValues({}, config), {
              connection: __spreadProps(__spreadValues({}, config.connection), { ga4PropertyId: e.target.value || null })
            }))
          }
        )
      ] }),
      /* @__PURE__ */ jsxs11("label", { className: "block text-sm", children: [
        "Key pages (one per line)",
        /* @__PURE__ */ jsx12(
          "textarea",
          {
            className: "mt-1 min-h-32 w-full rounded-lg border px-3 py-2 font-mono text-xs",
            value: (config.moneyUrls || []).join("\n"),
            onChange: (e) => setConfig(__spreadProps(__spreadValues({}, config), {
              moneyUrls: e.target.value.split("\n").map((s) => s.trim()).filter(Boolean)
            }))
          }
        )
      ] }),
      /* @__PURE__ */ jsx12(
        "button",
        {
          type: "button",
          className: "rounded-lg bg-[var(--social-accent,#0f172a)] px-4 py-2 text-sm font-bold text-white",
          onClick: async () => {
            await wsPost(api, "save_settings", config);
            setSaved(true);
          },
          children: "Save settings"
        }
      ),
      saved ? /* @__PURE__ */ jsx12("p", { className: "text-sm text-emerald-800", children: "Saved." }) : null
    ] })
  ] });
}
function DiagnosticsPanel({ api }) {
  var _a;
  const [paidPoll, setPaidPoll] = useState9(null);
  useEffect7(() => {
    if (!api.loadPaidPoll) return;
    void api.loadPaidPoll().then((j) => {
      if (j == null ? void 0 : j.plan) setPaidPoll(j);
    }).catch(() => null);
  }, [api]);
  if (!api.loadPaidPoll) {
    return /* @__PURE__ */ jsx12("p", { className: "text-sm text-[var(--social-muted,#5a6070)]", children: "Diagnostics for this desk live on the platform Staff Diagnostics page." });
  }
  if (!paidPoll) {
    return /* @__PURE__ */ jsx12(PanelSkeleton, { label: "Loading diagnostics", rows: 3 });
  }
  return /* @__PURE__ */ jsxs11("div", { className: "max-w-2xl space-y-4", children: [
    /* @__PURE__ */ jsxs11("div", { children: [
      /* @__PURE__ */ jsx12("h2", { className: "font-sans text-lg font-bold", children: "SEO diagnostics" }),
      /* @__PURE__ */ jsx12("p", { className: "mt-1 text-sm text-[var(--social-muted,#5a6070)]", children: "Platform owner only. Spend, provider, and job runs stay off working desks." })
    ] }),
    /* @__PURE__ */ jsxs11("div", { className: "rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white p-4 text-sm", children: [
      /* @__PURE__ */ jsx12("p", { className: "font-semibold", children: "Weekly keyword poll" }),
      /* @__PURE__ */ jsx12("p", { className: "mt-1 text-[var(--social-muted,#5a6070)]", children: paidPoll.plan.note }),
      /* @__PURE__ */ jsxs11("p", { className: "mt-1 text-xs text-[var(--social-muted,#5a6070)]", children: [
        "Client cap ",
        paidPoll.plan.cap,
        " (live clients ",
        paidPoll.plan.liveClients,
        ")",
        paidPoll.plan.overrideActive ? " \xB7 override on" : "",
        paidPoll.dataForSeoConfigured ? " \xB7 provider on" : " \xB7 provider off"
      ] }),
      paidPoll.monthSpend ? /* @__PURE__ */ jsxs11("p", { className: "mt-2", children: [
        "This month (",
        paidPoll.monthSpend.month,
        "):",
        " ",
        /* @__PURE__ */ jsxs11("strong", { children: [
          "$",
          paidPoll.monthSpend.costUsd.toFixed(2)
        ] }),
        paidPoll.monthSpend.capUsd != null ? ` / cap $${paidPoll.monthSpend.capUsd.toFixed(2)}` : "",
        paidPoll.monthSpend.overCap ? /* @__PURE__ */ jsx12("span", { className: "text-amber-900", children: " \xB7 cap hit, polls paused" }) : null
      ] }) : null,
      ((_a = paidPoll.cronRuns) == null ? void 0 : _a.length) ? /* @__PURE__ */ jsx12("ul", { className: "mt-2 space-y-1 text-xs text-[var(--social-muted,#5a6070)]", children: paidPoll.cronRuns.slice(0, 8).map((r) => /* @__PURE__ */ jsxs11("li", { children: [
        r.job,
        ": ",
        new Date(r.at).toLocaleString(),
        " \xB7 ",
        r.ok ? "ok" : "failed",
        r.note ? ` \xB7 ${r.note}` : ""
      ] }, `${r.job}-${r.at}`)) }) : null
    ] })
  ] });
}

// src/ai-visibility.tsx
import { emptyAiVisibilityState } from "@hskrg/seo";
import { useCallback as useCallback4, useEffect as useEffect8, useState as useState11 } from "react";

// src/buyer-questions.tsx
import {
  AI_VISIBILITY_EMPTY_COPY,
  BUYER_ENGINES,
  BUYER_ENGINE_LABELS,
  BUYER_QUESTION_LIMIT,
  buyerWeekOverWeek,
  buyerWorkQueue
} from "@hskrg/seo";
import { useMemo, useState as useState10 } from "react";
import { jsx as jsx13, jsxs as jsxs12 } from "react/jsx-runtime";
var STATUS_LABEL3 = {
  recommended: "Recommended",
  cited: "Cited",
  named: "Named",
  missing: "Missing"
};
var STATUS_CLASS = {
  recommended: "bg-emerald-100 text-emerald-900",
  cited: "bg-sky-100 text-sky-900",
  named: "bg-amber-100 text-amber-900",
  missing: "bg-red-100 text-red-900"
};
var UNCHECKED_LABEL = {
  not_configured: "Not checked",
  error: "Not checked (error)",
  skipped_cap: "Not checked (cap)",
  skipped_time: "Not checked (time)",
  no_answer: "No AI answer"
};
var KIND_LABEL = {
  own: "Our page",
  reddit: "Reddit",
  review: "Review",
  listicle: "Listicle",
  other: "Other"
};
function Cell({ row, before }) {
  var _a;
  if (!row) return /* @__PURE__ */ jsx13("span", { className: ui.muted, children: "\u2014" });
  if (!row.status) {
    return /* @__PURE__ */ jsx13("span", { className: "text-xs text-[var(--social-muted,#5a6070)]", title: row.note || "", children: UNCHECKED_LABEL[(_a = row.unchecked) != null ? _a : "not_configured"] });
  }
  const changed = before && before !== row.status;
  return /* @__PURE__ */ jsxs12("span", { className: "inline-flex flex-col gap-0.5", children: [
    /* @__PURE__ */ jsx13("span", { className: `rounded px-1.5 py-0.5 text-xs font-semibold ${STATUS_CLASS[row.status]}`, title: row.excerpt, children: STATUS_LABEL3[row.status] }),
    changed ? /* @__PURE__ */ jsxs12("span", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: [
      "was ",
      STATUS_LABEL3[before].toLowerCase()
    ] }) : null,
    row.flags.length ? /* @__PURE__ */ jsxs12("span", { className: "text-xs font-semibold text-red-700", children: [
      row.flags.length,
      " fact flag",
      row.flags.length === 1 ? "" : "s"
    ] }) : null
  ] });
}
function BuyerQuestionPanel({ state, actions }) {
  var _a, _b, _c;
  const buyer = state.buyer;
  const tracker = state.tracker;
  const editable = Boolean((tracker == null ? void 0 : tracker.editable) && (actions == null ? void 0 : actions.saveQuestions));
  const [editing, setEditing] = useState10(false);
  const [draft, setDraft] = useState10("");
  const [names, setNames] = useState10("");
  const [domain, setDomain] = useState10("");
  const [prices, setPrices] = useState10("");
  const [notOffered, setNotOffered] = useState10("");
  const [busy, setBusy] = useState10(false);
  const [msg, setMsg] = useState10(null);
  const [selected, setSelected] = useState10(null);
  const [kind, setKind] = useState10("all");
  const latestByKey = useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const r of (buyer == null ? void 0 : buyer.latest) || []) m.set(`${r.questionId}:${r.engine}`, r);
    return m;
  }, [buyer == null ? void 0 : buyer.latest]);
  const queue = useMemo(() => buyer ? buyerWorkQueue(buyer) : [], [buyer]);
  const lastRun = (_a = buyer == null ? void 0 : buyer.runs) == null ? void 0 : _a[0];
  const urls = ((buyer == null ? void 0 : buyer.citedUrls) || []).filter((u) => kind === "all" || u.kind === kind);
  const startEdit = () => {
    setDraft(((buyer == null ? void 0 : buyer.questions) || []).map((q) => q.text).join("\n"));
    setNames(((buyer == null ? void 0 : buyer.facts.names) || []).join(", "));
    setDomain((buyer == null ? void 0 : buyer.facts.domain) || "");
    setPrices(((buyer == null ? void 0 : buyer.facts.prices) || []).join(", "));
    setNotOffered(((buyer == null ? void 0 : buyer.facts.notOffered) || []).join(", "));
    setEditing(true);
  };
  const split = (s) => s.split(",").map((x) => x.trim()).filter(Boolean);
  const save = async () => {
    if (!(actions == null ? void 0 : actions.saveQuestions)) return;
    setBusy(true);
    setMsg(null);
    try {
      const res = await actions.saveQuestions({
        questions: draft.split("\n").map((l) => l.trim()).filter(Boolean),
        facts: {
          names: split(names),
          domain: domain.trim(),
          prices: split(prices).map((p) => Number(p.replace(/[$,]/g, ""))).filter((n) => Number.isFinite(n) && n > 0),
          notOffered: split(notOffered)
        }
      });
      if (res && res.error) setMsg(res.error);
      else setEditing(false);
    } finally {
      setBusy(false);
    }
  };
  const run = async () => {
    if (!(actions == null ? void 0 : actions.runNow)) return;
    setBusy(true);
    setMsg(null);
    try {
      const res = await actions.runNow();
      if (res && res.error) setMsg(res.error);
    } finally {
      setBusy(false);
    }
  };
  const draftCount = draft.split("\n").filter((l) => l.trim()).length;
  const detail = selected ? ((buyer == null ? void 0 : buyer.latest) || []).filter((r) => r.questionId === selected) : [];
  return /* @__PURE__ */ jsxs12("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxs12("div", { children: [
      /* @__PURE__ */ jsx13("h2", { className: ui.title, children: AI_VISIBILITY_EMPTY_COPY.title }),
      /* @__PURE__ */ jsx13("p", { className: `mt-1 ${ui.muted}`, children: AI_VISIBILITY_EMPTY_COPY.lead })
    ] }),
    tracker ? /* @__PURE__ */ jsxs12("section", { className: ui.card, "aria-label": "Tracker status", children: [
      /* @__PURE__ */ jsxs12("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxs12("p", { className: "text-sm font-semibold", children: [
          "Runs:",
          " ",
          /* @__PURE__ */ jsx13("span", { className: tracker.enabled ? "text-emerald-800" : "text-amber-800", children: tracker.enabled ? "on" : "off" }),
          /* @__PURE__ */ jsx13("span", { className: `ml-2 font-normal ${ui.muted}`, children: tracker.schedule })
        ] }),
        (actions == null ? void 0 : actions.runNow) ? /* @__PURE__ */ jsx13("button", { type: "button", className: ui.primary, disabled: busy || !tracker.enabled || !(buyer == null ? void 0 : buyer.questions.length), onClick: run, children: busy ? "Working\u2026" : "Run now" }) : null
      ] }),
      !tracker.enabled && tracker.disabledReason ? /* @__PURE__ */ jsx13("p", { className: ui.warn, children: tracker.disabledReason }) : null,
      /* @__PURE__ */ jsx13("ul", { className: "flex flex-wrap gap-2 text-xs", children: tracker.engines.map((e) => /* @__PURE__ */ jsxs12(
        "li",
        {
          className: `rounded-md border px-2 py-1 ${e.configured ? "border-emerald-200 bg-emerald-50" : "border-[var(--social-line,#e5e7eb)] bg-[var(--social-soft,#f3f4f6)]"}`,
          title: e.note || "",
          children: [
            BUYER_ENGINE_LABELS[e.engine],
            ": ",
            e.configured ? `~$${e.estUsdPerCall.toFixed(3)}/question` : "not configured"
          ]
        },
        e.engine
      )) }),
      /* @__PURE__ */ jsxs12("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: [
        "Cap $",
        tracker.capUsdPerRun.toFixed(2),
        " per run. A full run with the saved questions is about $",
        tracker.estRunUsd.toFixed(2),
        ".",
        lastRun ? ` Last run ${lastRun.at.slice(0, 10)}: ${lastRun.checked} checked, ${lastRun.unchecked} not checked, $${lastRun.costUsd.toFixed(2)}${lastRun.stoppedByCap ? ", stopped at the cap" : ""}.` : " No run yet."
      ] })
    ] }) : null,
    msg ? /* @__PURE__ */ jsx13("p", { className: ui.error, children: msg }) : null,
    /* @__PURE__ */ jsxs12("section", { className: ui.card, "aria-label": "Buyer questions", children: [
      /* @__PURE__ */ jsxs12("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxs12("h3", { className: ui.subtitle, children: [
          "Buyer questions (",
          (_b = buyer == null ? void 0 : buyer.questions.length) != null ? _b : 0,
          "/",
          BUYER_QUESTION_LIMIT,
          ")"
        ] }),
        editable && !editing ? /* @__PURE__ */ jsx13("button", { type: "button", className: ui.secondary, onClick: startEdit, children: "Edit questions" }) : null
      ] }),
      editing ? /* @__PURE__ */ jsxs12("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxs12("label", { className: "block text-xs font-semibold", children: [
          "One question per line (",
          draftCount,
          "/",
          BUYER_QUESTION_LIMIT,
          ")",
          /* @__PURE__ */ jsx13("textarea", { className: `${ui.input} mt-1 h-48 w-full`, value: draft, onChange: (e) => setDraft(e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs12("div", { className: "grid gap-2 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxs12("label", { className: "text-xs font-semibold", children: [
            "Brand names (comma separated)",
            /* @__PURE__ */ jsx13("input", { className: `${ui.input} mt-1 w-full`, value: names, onChange: (e) => setNames(e.target.value) })
          ] }),
          /* @__PURE__ */ jsxs12("label", { className: "text-xs font-semibold", children: [
            "Our domain",
            /* @__PURE__ */ jsx13("input", { className: `${ui.input} mt-1 w-full`, value: domain, onChange: (e) => setDomain(e.target.value) })
          ] }),
          /* @__PURE__ */ jsxs12("label", { className: "text-xs font-semibold", children: [
            "Real prices in $ (comma separated, used to flag wrong prices)",
            /* @__PURE__ */ jsx13("input", { className: `${ui.input} mt-1 w-full`, value: prices, onChange: (e) => setPrices(e.target.value) })
          ] }),
          /* @__PURE__ */ jsxs12("label", { className: "text-xs font-semibold", children: [
            "Things we do not offer (flags invented features)",
            /* @__PURE__ */ jsx13("input", { className: `${ui.input} mt-1 w-full`, value: notOffered, onChange: (e) => setNotOffered(e.target.value) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs12("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsx13("button", { type: "button", className: ui.primary, disabled: busy || draftCount > BUYER_QUESTION_LIMIT, onClick: save, children: "Save" }),
          /* @__PURE__ */ jsx13("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setEditing(false), children: "Cancel" })
        ] })
      ] }) : !(buyer == null ? void 0 : buyer.questions.length) ? /* @__PURE__ */ jsxs12("p", { className: ui.muted, children: [
        "No buyer questions saved yet.",
        editable ? " Add up to 30 with Edit questions." : ""
      ] }) : /* @__PURE__ */ jsx13("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs12("table", { className: "w-full min-w-[40rem] text-left text-sm", children: [
        /* @__PURE__ */ jsx13("thead", { children: /* @__PURE__ */ jsxs12("tr", { className: "text-xs uppercase text-[var(--social-muted,#5a6070)]", children: [
          /* @__PURE__ */ jsx13("th", { className: "py-1 pr-2", children: "Question" }),
          BUYER_ENGINES.map((e) => /* @__PURE__ */ jsx13("th", { className: "py-1 pr-2", children: BUYER_ENGINE_LABELS[e] }, e))
        ] }) }),
        /* @__PURE__ */ jsx13("tbody", { children: buyer.questions.map((q) => /* @__PURE__ */ jsxs12("tr", { className: "border-t border-[var(--social-line,#e5e7eb)] align-top", children: [
          /* @__PURE__ */ jsxs12("td", { className: "py-2 pr-2", children: [
            /* @__PURE__ */ jsx13("button", { type: "button", className: "text-left hover:underline", onClick: () => setSelected(selected === q.id ? null : q.id), children: q.text }),
            q.branded ? /* @__PURE__ */ jsx13("span", { className: "ml-1 text-xs font-semibold uppercase text-[var(--social-muted,#5a6070)]", children: "branded" }) : null
          ] }),
          BUYER_ENGINES.map((e) => /* @__PURE__ */ jsx13("td", { className: "py-2 pr-2", children: /* @__PURE__ */ jsx13(Cell, { row: latestByKey.get(`${q.id}:${e}`), before: buyerWeekOverWeek(buyer, q.id, e).before }) }, e))
        ] }, q.id)) })
      ] }) }),
      detail.length ? /* @__PURE__ */ jsx13("ul", { className: "space-y-2", children: detail.map((r) => {
        var _a2;
        return /* @__PURE__ */ jsxs12("li", { className: ui.soft, children: [
          /* @__PURE__ */ jsxs12("p", { className: "text-xs font-semibold", children: [
            BUYER_ENGINE_LABELS[r.engine],
            " \xB7 ",
            r.at.slice(0, 10),
            r.model ? ` \xB7 ${r.model}` : "",
            r.webSearch === false ? " \xB7 no web search" : ""
          ] }),
          r.status ? /* @__PURE__ */ jsx13("p", { className: "mt-1 whitespace-pre-line text-sm", children: r.excerpt || "(no excerpt)" }) : /* @__PURE__ */ jsxs12("p", { className: ui.muted, children: [
            UNCHECKED_LABEL[(_a2 = r.unchecked) != null ? _a2 : "not_configured"],
            r.note ? `: ${r.note}` : ""
          ] }),
          r.flags.map((f) => /* @__PURE__ */ jsx13("p", { className: "text-xs font-semibold text-red-700", children: f }, f))
        ] }, r.engine);
      }) }) : null
    ] }),
    /* @__PURE__ */ jsxs12("section", { className: ui.card, "aria-label": "Work queue", children: [
      /* @__PURE__ */ jsxs12("h3", { className: ui.subtitle, children: [
        "Work queue (",
        queue.length,
        ")"
      ] }),
      queue.length === 0 ? /* @__PURE__ */ jsx13("p", { className: ui.muted, children: (buyer == null ? void 0 : buyer.latest.length) ? "Nothing missing or flagged in the latest run." : "Filled by the first run." }) : /* @__PURE__ */ jsx13("ul", { className: "space-y-2 text-sm", children: queue.map((w) => /* @__PURE__ */ jsxs12("li", { className: "border-t border-[var(--social-line,#e5e7eb)] pt-2", children: [
        /* @__PURE__ */ jsxs12("p", { className: "font-semibold", children: [
          w.kind === "wrong_facts" ? "Wrong facts: " : "Missing: ",
          w.question
        ] }),
        /* @__PURE__ */ jsxs12("p", { className: ui.muted, children: [
          w.engines.map((e) => BUYER_ENGINE_LABELS[e]).join(", "),
          w.kind === "missing" && w.weeksMissing > 1 ? ` \xB7 missing ${w.weeksMissing} runs in a row` : ""
        ] }),
        w.flags.map((f) => /* @__PURE__ */ jsx13("p", { className: "text-xs text-red-700", children: f }, f))
      ] }, `${w.kind}:${w.questionId}`)) })
    ] }),
    /* @__PURE__ */ jsxs12("section", { className: ui.card, "aria-label": "Cited URLs", children: [
      /* @__PURE__ */ jsxs12("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxs12("h3", { className: ui.subtitle, children: [
          "Cited URLs (",
          (_c = buyer == null ? void 0 : buyer.citedUrls.length) != null ? _c : 0,
          ")"
        ] }),
        /* @__PURE__ */ jsxs12("select", { className: ui.input, value: kind, onChange: (e) => setKind(e.target.value), "aria-label": "Filter cited URLs", children: [
          /* @__PURE__ */ jsx13("option", { value: "all", children: "All sources" }),
          Object.keys(KIND_LABEL).map((k) => /* @__PURE__ */ jsx13("option", { value: k, children: KIND_LABEL[k] }, k))
        ] })
      ] }),
      urls.length === 0 ? /* @__PURE__ */ jsx13("p", { className: ui.muted, children: AI_VISIBILITY_EMPTY_COPY.empty }) : /* @__PURE__ */ jsx13("ul", { className: "space-y-1 text-sm", children: urls.slice(0, 150).map((u) => /* @__PURE__ */ jsxs12("li", { className: "flex flex-wrap items-baseline gap-2 border-t border-[var(--social-line,#e5e7eb)] pt-1", children: [
        /* @__PURE__ */ jsx13("span", { className: "rounded bg-[var(--social-soft,#f3f4f6)] px-1.5 text-xs font-semibold uppercase", children: KIND_LABEL[u.kind] }),
        /* @__PURE__ */ jsx13("a", { href: u.url, target: "_blank", rel: "noreferrer noopener", className: "break-all hover:underline", children: u.url }),
        /* @__PURE__ */ jsxs12("span", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: [
          u.count,
          "\xD7 \xB7 ",
          u.engines.map((e) => BUYER_ENGINE_LABELS[e]).join(", "),
          " \xB7 last ",
          u.lastSeen.slice(0, 10),
          u.mentionsBrand ? " \xB7 names us" : ""
        ] })
      ] }, u.url)) })
    ] })
  ] });
}

// src/ai-visibility.tsx
import { jsx as jsx14, jsxs as jsxs13 } from "react/jsx-runtime";
function AiVisibilityPanel({ api }) {
  var _a;
  const [state, setState] = useState11(() => emptyAiVisibilityState());
  const [error, setError] = useState11(null);
  const load = useCallback4(async () => {
    try {
      const url = api.workspaceUrl("?view=ai-visibility");
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) {
        setState(emptyAiVisibilityState());
        return;
      }
      const json = await res.json();
      setState(json.aiVisibility || emptyAiVisibilityState());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load AI visibility");
      setState(emptyAiVisibilityState());
    }
  }, [api]);
  useEffect8(() => {
    void load();
  }, [load]);
  const actions = ((_a = state.tracker) == null ? void 0 : _a.editable) ? {
    saveQuestions: async (payload) => {
      const res = await api.post("buyer_questions_save", payload);
      if (res == null ? void 0 : res.error) return { error: String(res.error) };
      await load();
    },
    runNow: async () => {
      const res = await api.post("buyer_questions_run");
      if (res == null ? void 0 : res.error) return { error: String(res.error) };
      await load();
    }
  } : void 0;
  return /* @__PURE__ */ jsxs13("div", { className: "space-y-4", children: [
    error ? /* @__PURE__ */ jsx14("p", { className: ui.error, children: error }) : null,
    /* @__PURE__ */ jsx14(BuyerQuestionPanel, { state, actions })
  ] });
}

// src/refresh-plan.tsx
import { SEO_FRESHNESS_KIND_LABELS, SEO_REFRESH_REASON_LABELS, formatContentDate } from "@hskrg/seo";
import { useState as useState12 } from "react";
import { jsx as jsx15, jsxs as jsxs14 } from "react/jsx-runtime";
var pct = (n) => `${(n * 100).toFixed(1)}%`;
var num2 = (n) => Math.round(n).toLocaleString("en-US");
function pathOf3(url) {
  try {
    const u = new URL(url);
    return `${u.pathname}${u.search}` || "/";
  } catch (e) {
    return url;
  }
}
function RefreshPlanPanel({ plan }) {
  const [showAll, setShowAll] = useState12(false);
  const [showLegacy, setShowLegacy] = useState12(false);
  if (!(plan == null ? void 0 : plan.stage)) {
    return /* @__PURE__ */ jsxs14("section", { className: ui.card, children: [
      /* @__PURE__ */ jsx15("h2", { className: "text-sm font-semibold", children: "SEO stage" }),
      /* @__PURE__ */ jsx15("p", { className: ui.muted, children: "No refresh plan yet. It is built on the next Search Console pull (16 months of query and page data)." })
    ] });
  }
  const { stage } = plan;
  const queue = showAll ? plan.queue : plan.queue.slice(0, 15);
  return /* @__PURE__ */ jsxs14("section", { className: ui.card, "aria-label": "SEO stage and refresh queue", children: [
    /* @__PURE__ */ jsxs14("div", { className: "flex flex-wrap items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ jsxs14("h2", { className: "text-sm font-semibold", children: [
        "SEO stage:",
        " ",
        /* @__PURE__ */ jsx15(
          "span",
          {
            className: `rounded-md px-2 py-0.5 text-xs font-bold uppercase ${stage.mode === "refresh" ? "bg-emerald-100 text-emerald-900" : "bg-sky-100 text-sky-900"}`,
            children: stage.mode === "refresh" ? "Refresh mode" : "Build mode"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs14("p", { className: "text-xs text-[var(--social-muted,#5a6070)]", children: [
        "Search Console ",
        plan.window.startDate,
        " to ",
        plan.window.endDate,
        " (",
        plan.window.months,
        " months,",
        " ",
        num2(plan.window.rows),
        " query/page rows",
        plan.window.truncated ? ", capped" : "",
        ")"
      ] })
    ] }),
    /* @__PURE__ */ jsx15("p", { className: `text-sm ${ui.ink}`, children: stage.reason }),
    /* @__PURE__ */ jsxs14("ul", { className: "grid gap-3 text-sm sm:grid-cols-3", children: [
      /* @__PURE__ */ jsxs14("li", { children: [
        /* @__PURE__ */ jsx15("p", { className: "text-xs font-semibold uppercase text-[var(--social-muted,#5a6070)]", children: "Non-blog impressions, 28 days" }),
        /* @__PURE__ */ jsxs14("p", { className: "font-bold tabular-nums", children: [
          num2(stage.nonBlogMonthlyImpressions),
          " ",
          /* @__PURE__ */ jsxs14("span", { className: "font-normal text-[var(--social-muted,#5a6070)]", children: [
            "/ ",
            num2(stage.thresholds.minMonthlyNonBlogImpressions),
            " needed"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs14("li", { children: [
        /* @__PURE__ */ jsx15("p", { className: "text-xs font-semibold uppercase text-[var(--social-muted,#5a6070)]", children: "Site age in Search Console" }),
        /* @__PURE__ */ jsxs14("p", { className: "font-bold tabular-nums", children: [
          stage.siteAgeDays == null ? "Unknown" : `${stage.siteAgeDays} days`,
          " ",
          /* @__PURE__ */ jsxs14("span", { className: "font-normal text-[var(--social-muted,#5a6070)]", children: [
            "/ ",
            stage.thresholds.minSiteAgeDays,
            " needed"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs14("li", { children: [
        /* @__PURE__ */ jsx15("p", { className: "text-xs font-semibold uppercase text-[var(--social-muted,#5a6070)]", children: "Blog impressions (not counted)" }),
        /* @__PURE__ */ jsx15("p", { className: "font-bold tabular-nums", children: num2(stage.blogMonthlyImpressions) })
      ] })
    ] }),
    /* @__PURE__ */ jsx15("p", { className: ui.muted, children: stage.mode === "refresh" ? "Refresh first: improve these non-blog pages. The weekly writer only starts a new post for a query no page answers yet." : "Build mode: the weekly writer keeps adding narrow use-case and question posts. The queue below is for reference." }),
    /* @__PURE__ */ jsx15("h3", { className: "pt-2 text-sm font-semibold", children: "Refresh queue (non-blog pages)" }),
    plan.queue.length ? /* @__PURE__ */ jsxs14("div", { className: "overflow-x-auto", children: [
      /* @__PURE__ */ jsxs14("table", { className: "w-full min-w-[40rem] text-left text-xs", children: [
        /* @__PURE__ */ jsx15("thead", { className: "text-xs uppercase text-[var(--social-muted,#5a6070)]", children: /* @__PURE__ */ jsxs14("tr", { children: [
          /* @__PURE__ */ jsx15("th", { className: "py-1 pr-2", children: "Page" }),
          /* @__PURE__ */ jsx15("th", { className: "py-1 pr-2", children: "Query" }),
          /* @__PURE__ */ jsx15("th", { className: "py-1 pr-2 text-right", children: "Impressions" }),
          /* @__PURE__ */ jsx15("th", { className: "py-1 pr-2 text-right", children: "CTR" }),
          /* @__PURE__ */ jsx15("th", { className: "py-1 pr-2 text-right", children: "Position" }),
          /* @__PURE__ */ jsx15("th", { className: "py-1", children: "Why" })
        ] }) }),
        /* @__PURE__ */ jsx15("tbody", { children: queue.map((row) => /* @__PURE__ */ jsxs14("tr", { className: "border-t border-[var(--social-line,#e5e7eb)] align-top", children: [
          /* @__PURE__ */ jsx15("td", { className: "py-1 pr-2", children: /* @__PURE__ */ jsx15("a", { href: row.page, target: "_blank", rel: "noreferrer", className: "underline", children: pathOf3(row.page) }) }),
          /* @__PURE__ */ jsx15("td", { className: "py-1 pr-2", children: row.query }),
          /* @__PURE__ */ jsx15("td", { className: "py-1 pr-2 text-right tabular-nums", children: num2(row.impressions) }),
          /* @__PURE__ */ jsx15("td", { className: "py-1 pr-2 text-right tabular-nums", children: pct(row.ctr) }),
          /* @__PURE__ */ jsx15("td", { className: "py-1 pr-2 text-right tabular-nums", children: row.position.toFixed(1) }),
          /* @__PURE__ */ jsx15("td", { className: "py-1", children: row.reasons.map((r) => SEO_REFRESH_REASON_LABELS[r] || r).join(", ") })
        ] }, `${row.page}|${row.query}`)) })
      ] }),
      plan.queue.length > 15 ? /* @__PURE__ */ jsx15("button", { type: "button", className: `${ui.secondary} mt-2`, onClick: () => setShowAll((v) => !v), children: showAll ? "Show fewer" : `Show all ${plan.queue.length}` }) : null
    ] }) : /* @__PURE__ */ jsx15("p", { className: ui.muted, children: "No non-blog page matches the refresh rules yet." }),
    plan.freshness ? /* @__PURE__ */ jsx15(FreshnessReminders, { freshness: plan.freshness }) : null,
    /* @__PURE__ */ jsxs14("div", { className: "pt-2", children: [
      /* @__PURE__ */ jsxs14("button", { type: "button", className: ui.secondary, onClick: () => setShowLegacy((v) => !v), children: [
        showLegacy ? "Hide" : "Show",
        " old blog posts for cleanup (",
        plan.legacyBlog.length,
        ")"
      ] }),
      showLegacy ? /* @__PURE__ */ jsxs14("div", { className: "mt-2 space-y-1", children: [
        /* @__PURE__ */ jsxs14("p", { className: ui.muted, children: [
          "Published before the new blog creator (",
          plan.newCreatorSince,
          "). Not refreshed and not counted; the cleanup card decides improve, merge or delete."
        ] }),
        /* @__PURE__ */ jsx15("ul", { className: "text-xs", children: plan.legacyBlog.map((row) => /* @__PURE__ */ jsxs14("li", { className: "border-t border-[var(--social-line,#e5e7eb)] py-1", children: [
          /* @__PURE__ */ jsx15("a", { href: row.page, target: "_blank", rel: "noreferrer", className: "underline", children: pathOf3(row.page) }),
          " ",
          "\xB7 ",
          num2(row.impressions),
          " impressions \xB7 position ",
          row.position.toFixed(1),
          " \xB7 top query \u201C",
          row.topQuery,
          "\u201D"
        ] }, row.page)) })
      ] }) : null
    ] })
  ] });
}
function FreshnessReminders({ freshness }) {
  const [showAll, setShowAll] = useState12(false);
  const rows = showAll ? freshness.rows : freshness.rows.slice(0, 15);
  return /* @__PURE__ */ jsxs14("div", { className: "space-y-1 pt-2", "aria-label": "Refresh reminders", children: [
    /* @__PURE__ */ jsxs14("h3", { className: "text-sm font-semibold", children: [
      "Refresh reminders (not updated in ",
      freshness.days.page,
      " days; pricing and comparison ",
      freshness.days.pricing,
      ")"
    ] }),
    !freshness.ok ? /* @__PURE__ */ jsxs14("p", { className: ui.muted, children: [
      "Could not read ",
      freshness.sitemapUrl || "the sitemap",
      freshness.error ? ` (${freshness.error})` : "",
      ". Reminders come from the sitemap lastmod dates."
    ] }) : freshness.rows.length ? /* @__PURE__ */ jsxs14("div", { className: "overflow-x-auto", children: [
      /* @__PURE__ */ jsxs14("p", { className: ui.muted, children: [
        freshness.checked,
        " non-blog pages checked from ",
        freshness.sitemapUrl,
        ". Refresh the content, then let its date move with the edit."
      ] }),
      /* @__PURE__ */ jsxs14("table", { className: "w-full min-w-[35rem] text-left text-xs", children: [
        /* @__PURE__ */ jsx15("thead", { className: "text-xs uppercase text-[var(--social-muted,#5a6070)]", children: /* @__PURE__ */ jsxs14("tr", { children: [
          /* @__PURE__ */ jsx15("th", { className: "py-1 pr-2", children: "Page" }),
          /* @__PURE__ */ jsx15("th", { className: "py-1 pr-2", children: "Type" }),
          /* @__PURE__ */ jsx15("th", { className: "py-1 pr-2", children: "Last updated" }),
          /* @__PURE__ */ jsx15("th", { className: "py-1 pr-2 text-right", children: "Age (days)" }),
          /* @__PURE__ */ jsx15("th", { className: "py-1 text-right", children: "Overdue (days)" })
        ] }) }),
        /* @__PURE__ */ jsx15("tbody", { children: rows.map((row) => {
          var _a, _b;
          return /* @__PURE__ */ jsxs14("tr", { className: "border-t border-[var(--social-line,#e5e7eb)] align-top", children: [
            /* @__PURE__ */ jsx15("td", { className: "py-1 pr-2", children: /* @__PURE__ */ jsx15("a", { href: row.page, target: "_blank", rel: "noreferrer", className: "underline", children: pathOf3(row.page) }) }),
            /* @__PURE__ */ jsx15("td", { className: "py-1 pr-2", children: SEO_FRESHNESS_KIND_LABELS[row.kind] }),
            /* @__PURE__ */ jsx15("td", { className: "py-1 pr-2", children: row.modifiedAt ? formatContentDate(row.modifiedAt) : "No lastmod in sitemap" }),
            /* @__PURE__ */ jsx15("td", { className: "py-1 pr-2 text-right tabular-nums", children: (_a = row.ageDays) != null ? _a : "-" }),
            /* @__PURE__ */ jsx15("td", { className: "py-1 text-right tabular-nums", children: (_b = row.overdueDays) != null ? _b : "-" })
          ] }, row.page);
        }) })
      ] }),
      freshness.rows.length > 15 ? /* @__PURE__ */ jsx15("button", { type: "button", className: `${ui.secondary} mt-2`, onClick: () => setShowAll((v) => !v), children: showAll ? "Show fewer" : `Show all ${freshness.rows.length}` }) : null
    ] }) : /* @__PURE__ */ jsxs14("p", { className: ui.muted, children: [
      "All ",
      freshness.checked,
      " non-blog pages in the sitemap were updated inside their refresh window."
    ] })
  ] });
}

// src/desk-shell.tsx
import { Fragment as Fragment2, jsx as jsx16, jsxs as jsxs15 } from "react/jsx-runtime";
var SEO_DESK_TAB_IDS = [
  "overview",
  "rankings",
  "traffic",
  "reports",
  "tickets",
  "settings"
];
var LEGACY_TAB = {
  dashboard: "overview",
  technical: "settings",
  "on-page": "settings",
  competitors: "settings",
  backlinks: "settings",
  content: "reports",
  engine: "tickets",
  diagnostics: "settings"
};
var TAB_LABELS = {
  overview: "Overview",
  rankings: "Rankings",
  traffic: "Traffic",
  reports: "Reports",
  tickets: "Tickets",
  settings: "Settings"
};
function normalizeTab(raw) {
  if (!raw) return null;
  if (SEO_DESK_TAB_IDS.includes(raw)) return raw;
  return LEGACY_TAB[raw] || null;
}
function tabFromUrl2() {
  if (typeof window === "undefined") return null;
  return normalizeTab(new URLSearchParams(window.location.search).get("tab"));
}
function SeoDeskShell({
  deskApi,
  workspaceApi,
  dashboard,
  initialTab = "overview",
  showFleetOpsHints = false,
  managed = true,
  managedNote = null
}) {
  var _a, _b, _c, _d, _e, _f;
  const [tab, setTab] = useState13(normalizeTab(initialTab) || "overview");
  const [links, setLinks] = useState13(() => emptyDeskLinks(workspaceApi.workspaceId));
  const [overview, setOverview] = useState13(null);
  const [settingsPart, setSettingsPart] = useState13("main");
  const [connectBusy, setConnectBusy] = useState13(false);
  useEffect9(() => {
    const fromUrl = tabFromUrl2();
    if (fromUrl) setTab(fromUrl);
    let cancel = false;
    void loadDeskLinks(workspaceApi).then((loaded) => {
      if (!cancel) {
        setLinks(loaded.links);
        setOverview(loaded.json);
      }
    });
    const refresh = () => {
      void loadDeskLinks(workspaceApi).then((loaded) => {
        if (!cancel) {
          setLinks(loaded.links);
          setOverview(loaded.json);
        }
      });
    };
    window.addEventListener("hskrg:seo-refreshed", refresh);
    return () => {
      cancel = true;
      window.removeEventListener("hskrg:seo-refreshed", refresh);
    };
  }, [workspaceApi]);
  async function connect(link) {
    if (link.action === "none") return;
    if (link.id === "google_ads" || link.id === "meta_ads") {
      const platform = link.id === "google_ads" ? "google_ads" : "meta";
      window.location.href = `/api/staff/social/oauth/${platform}/start?workspaceId=${encodeURIComponent(workspaceApi.workspaceId)}&returnPath=${encodeURIComponent(workspaceApi.settingsHref)}`;
      return;
    }
    if (link.id === "gbp") {
      setTab("settings");
      return;
    }
    setConnectBusy(true);
    try {
      const tool = link.id === "ga4" ? "ga4" : "gsc";
      const started = await googleConnectUrl(workspaceApi, tool);
      if ("url" in started) window.location.href = started.url;
      else setTab("settings");
    } finally {
      setConnectBusy(false);
    }
  }
  function go(id) {
    setTab(id);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", id);
    window.history.replaceState(null, "", url);
  }
  return /* @__PURE__ */ jsxs15("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsx16(ConnectionsStrip, { links, busy: connectBusy, onConnect: (link) => void connect(link) }),
    /* @__PURE__ */ jsx16(
      "div",
      {
        className: "flex flex-wrap gap-2 border-b border-[var(--social-line,#e5e7eb)] pb-2",
        role: "tablist",
        children: SEO_DESK_TAB_IDS.map((id) => /* @__PURE__ */ jsx16(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": tab === id,
            className: `rounded-lg px-3 py-1.5 text-xs font-semibold ${tab === id ? "bg-[var(--social-accent,#0f172a)] text-white" : `${ui.ink} hover:bg-[var(--social-soft,#f3f4f6)]`}`,
            onClick: () => go(id),
            children: TAB_LABELS[id]
          },
          id
        ))
      }
    ),
    tab === "overview" ? /* @__PURE__ */ jsxs15(Fragment2, { children: [
      /* @__PURE__ */ jsx16(OverviewNumbers, { json: overview }),
      /* @__PURE__ */ jsx16(RefreshPlanPanel, { plan: (_b = (_a = overview == null ? void 0 : overview.bundle) == null ? void 0 : _a.refreshPlan) != null ? _b : null }),
      ((_d = (_c = overview == null ? void 0 : overview.bundle) == null ? void 0 : _c.refreshPlan) == null ? void 0 : _d.linkPass) ? /* @__PURE__ */ jsx16(LinkPassPanel, { pass: overview.bundle.refreshPlan.linkPass }) : null,
      ((_f = (_e = overview == null ? void 0 : overview.bundle) == null ? void 0 : _e.refreshPlan) == null ? void 0 : _f.cleanup) ? /* @__PURE__ */ jsx16(ContentCleanupPanel, { cleanup: overview.bundle.refreshPlan.cleanup }) : null,
      dashboard
    ] }) : null,
    tab === "rankings" ? /* @__PURE__ */ jsx16(RankingsPanel, { api: workspaceApi, gscLink: links.find((l) => l.id === "gsc") || null }) : null,
    tab === "traffic" ? /* @__PURE__ */ jsx16(TrafficPanel, { api: workspaceApi, gscLink: links.find((l) => l.id === "gsc") || null }) : null,
    tab === "reports" ? /* @__PURE__ */ jsx16(ContentPanel, { api: workspaceApi }) : null,
    tab === "tickets" ? managed ? /* @__PURE__ */ jsx16(
      SeoEngine,
      {
        api: deskApi,
        showFleetOpsHints,
        gscLink: links.find((l) => l.id === "gsc") || null
      }
    ) : /* @__PURE__ */ jsx16("p", { className: ui.muted, children: managedNote || "Tickets require managed marketing." }) : null,
    tab === "settings" ? /* @__PURE__ */ jsxs15("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsx16("div", { className: "flex flex-wrap gap-2", children: [
        ["main", "Connections"],
        ["technical", "Technical"],
        ["on-page", "On-page"],
        ["competitors", "Competitors"],
        ["backlinks", "Backlinks"],
        ["ai-visibility", "AI visibility"]
      ].map(([id, label]) => /* @__PURE__ */ jsx16(
        "button",
        {
          type: "button",
          className: `rounded-lg px-3 py-1.5 text-xs font-semibold ${settingsPart === id ? "bg-[var(--social-accent,#0f172a)] text-white" : ui.ink}`,
          onClick: () => setSettingsPart(id),
          children: label
        },
        id
      )) }),
      settingsPart === "main" ? /* @__PURE__ */ jsxs15(Fragment2, { children: [
        /* @__PURE__ */ jsx16(
          SettingsPanel,
          {
            api: workspaceApi,
            showFleetOpsHints: false,
            links
          }
        ),
        showFleetOpsHints ? /* @__PURE__ */ jsx16(DiagnosticsPanel, { api: workspaceApi }) : null
      ] }) : null,
      settingsPart === "technical" ? managed ? /* @__PURE__ */ jsx16(SeoTechnical, { api: deskApi }) : /* @__PURE__ */ jsx16("p", { className: ui.muted, children: managedNote || "Technical SEO requires managed marketing." }) : null,
      settingsPart === "on-page" ? /* @__PURE__ */ jsx16(OnPagePanel, { api: workspaceApi }) : null,
      settingsPart === "competitors" ? /* @__PURE__ */ jsx16(CompetitorsPanel, { api: workspaceApi }) : null,
      settingsPart === "backlinks" ? /* @__PURE__ */ jsx16(BacklinksPanel, { api: workspaceApi }) : null,
      settingsPart === "ai-visibility" ? /* @__PURE__ */ jsx16(AiVisibilityPanel, { api: workspaceApi }) : null
    ] }) : null
  ] });
}
function OverviewNumbers({ json }) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
  const metrics = ((_b = (_a = json == null ? void 0 : json.bundle) == null ? void 0 : _a.metrics) == null ? void 0 : _b.source) === "fixture" ? null : (_c = json == null ? void 0 : json.bundle) == null ? void 0 : _c.metrics;
  const rows = Array.isArray(metrics == null ? void 0 : metrics.rows) ? metrics.rows : [];
  const top10 = rows.filter((row) => Number(row.position) > 0 && Number(row.position) <= 10).length;
  const pulled = (metrics == null ? void 0 : metrics.importedAt) ? Date.parse(metrics.importedAt) : NaN;
  const stale = Number.isFinite(pulled) && Date.now() - pulled > 3 * 864e5;
  const ga4 = (_f = (_e = (_d = json == null ? void 0 : json.bundle) == null ? void 0 : _d.ga4Metrics) == null ? void 0 : _e.totals) == null ? void 0 : _f.sessions;
  const sessions28 = (_k = (_j = (_i = (_h = (_g = json == null ? void 0 : json.bundle) == null ? void 0 : _g.health) == null ? void 0 : _h.ga4) == null ? void 0 : _i.totals) == null ? void 0 : _j.sessions) != null ? _k : ga4;
  const daily = (_n = (_m = (_l = json == null ? void 0 : json.bundle) == null ? void 0 : _l.health) == null ? void 0 : _m.ga4) == null ? void 0 : _n.daily;
  const sessions7 = Array.isArray(daily) ? daily.slice(-7).reduce((sum, day) => sum + (Number(day.sessions) || 0), 0) : null;
  const cells = [
    ["Clicks", (_o = metrics == null ? void 0 : metrics.totals) == null ? void 0 : _o.clicks],
    ["Impressions", (_p = metrics == null ? void 0 : metrics.totals) == null ? void 0 : _p.impressions],
    ["Sessions, 7 days", sessions7],
    ["Sessions, 28 days", sessions28],
    ["Top-10 keywords", rows.length ? top10 : null],
    ["Last pulled", Number.isFinite(pulled) ? new Date(pulled).toLocaleString() : null]
  ];
  return /* @__PURE__ */ jsxs15("section", { className: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4", children: [
    /* @__PURE__ */ jsx16("h2", { className: "text-sm font-semibold", children: "Overview" }),
    /* @__PURE__ */ jsx16("ul", { className: "mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-6", children: cells.map(([label, value]) => /* @__PURE__ */ jsxs15("li", { children: [
      /* @__PURE__ */ jsx16("p", { className: "text-xs font-semibold uppercase text-[var(--social-muted,#5a6070)]", children: label }),
      /* @__PURE__ */ jsx16("p", { className: "mt-1 text-lg font-bold tabular-nums", children: value == null || value === "" ? "None" : String(value) })
    ] }, String(label))) }),
    stale ? /* @__PURE__ */ jsx16("p", { className: "mt-3 text-sm text-amber-950", children: "Data is older than 3 days. Reconnect if a pull does not refresh it." }) : null
  ] });
}

// src/workspace-api.ts
async function readJson(res) {
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.error || `Request failed (${res.status})`);
  }
  return json;
}
function joinUrlQuery(base, query = "") {
  if (!query) return base;
  const raw = query.startsWith("?") || query.startsWith("&") ? query.slice(1) : query;
  if (!raw) return base;
  return base.includes("?") ? `${base}&${raw}` : `${base}?${raw}`;
}
function createFetchWorkspaceApi(opts) {
  const workspaceUrl = (query = "") => joinUrlQuery(opts.workspaceBase, query);
  return {
    workspaceId: opts.workspaceId,
    workspaceKind: opts.workspaceKind,
    brandLabel: opts.brandLabel,
    settingsHref: opts.settingsHref,
    brandHref: opts.brandHref,
    workspaceUrl,
    integrationsUrl: opts.integrationsBase ? () => opts.integrationsBase : void 0,
    async get(q) {
      const qs = new URLSearchParams();
      if (q == null ? void 0 : q.view) qs.set("view", q.view);
      if (q == null ? void 0 : q.geo) qs.set("geo", q.geo);
      if (q == null ? void 0 : q.demo) qs.set("demo", "1");
      const suffix = qs.toString() ? `?${qs}` : "";
      return readJson(await fetch(workspaceUrl(suffix), { cache: "no-store", credentials: "same-origin" }));
    },
    async getRaw(query = "") {
      return readJson(await fetch(workspaceUrl(query), { cache: "no-store", credentials: "same-origin" }));
    },
    async post(action, payload) {
      return readJson(
        await fetch(opts.workspaceBase, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ action, payload })
        })
      );
    },
    integrationsGet: opts.integrationsBase ? () => fetch(opts.integrationsBase, { cache: "no-store", credentials: "same-origin" }) : void 0,
    integrationsPost: opts.integrationsBase ? async (action, payload) => readJson(
      await fetch(opts.integrationsBase, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(__spreadValues({ action }, payload))
      })
    ) : void 0,
    loadPaidPoll: opts.loadPaidPoll,
    loadBrandPillars: opts.loadBrandPillars,
    loadBrandKit: opts.loadBrandKit,
    afterGoogleConnect: opts.afterGoogleConnect,
    createDraftReport: opts.createDraftReport
  };
}
export {
  AiVisibilityPanel,
  BacklinksPanel,
  BuyerQuestionPanel,
  CompetitorsPanel,
  ConnectionsStrip,
  ContentCleanupPanel,
  ContentPanel,
  DiagnosticsPanel,
  FreshnessReminders,
  LinkPassPanel,
  OnPagePanel,
  PSI_ANONYMOUS_PROJECT,
  PSI_AUTH_MISSING_FRIENDLY,
  PSI_QUOTA_FRIENDLY,
  RankingsPanel,
  RefreshPlanPanel,
  SEO_DESK_TAB_IDS,
  SeoDesk,
  SeoDeskShell,
  SeoEngine,
  SeoTechnical,
  SettingsPanel,
  TrafficPanel,
  createFetchWorkspaceApi,
  formatPsiError,
  isPsiAnonymousProjectError,
  isPsiQuotaError,
  scoreCrawledPage,
  scoreOnPage,
  ui as seoStaffUi
};
