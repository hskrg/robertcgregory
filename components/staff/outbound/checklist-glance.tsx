"use client";

/**
 * The step checklist at a glance (PLAT-871): one line per check, always on screen, with a green,
 * red or amber mark, the state in words and the measured value. The rows are the shared ones
 * (@hskrg/outbound/checklist, the same registry Approve runs) with my rules; this only shows them.
 * The shared panel under it (OutboundCopyChecklist) keeps the detail and "Fix the gaps for me".
 *
 * Why it exists: the shared panel shows nothing for an empty step and stays closed while every
 * check passes, so on a desk with no drafts there was no red or green anywhere.
 */
// React in scope so this also renders under the node test runner (classic JSX there).
import React, { useEffect, useMemo, useState } from "react";
import { outboundRulesFor, type OutboundPreflightBrand } from "@hskrg/outbound-staff";
import { outboundCopyChecklist } from "@hskrg/outbound/checklist";
import { referralRuleRows } from "@/lib/staff/outbound-referral-rows";

export type GlanceRow = { id: string; title: string; state: "pass" | "fail" | "pending" | "not_applicable"; measured: string | number | boolean | null; limit: string | number | null; reason: string; howToPass: string };

const MARK: Record<GlanceRow["state"], string> = { pass: "bg-[#15803d]", fail: "bg-[#b42318]", pending: "bg-[#d97706]", not_applicable: "bg-[#cbd5e1]" };
const WORD: Record<GlanceRow["state"], string> = { pass: "Pass", fail: "Needs fix", pending: "Not checked yet", not_applicable: "Does not apply" };
const TONE: Record<GlanceRow["state"], string> = { pass: "text-[#15803d]", fail: "text-[#b42318]", pending: "text-[#92400e]", not_applicable: "text-[#4a5568]" };

/** The measured value in words: "found 1, limit 0", "found we, wants I, my, me", or the value alone. */
export function glanceMeasure(r: Pick<GlanceRow, "measured" | "limit">): string {
  if (r.measured == null || typeof r.measured === "boolean" || r.measured === "") return "";
  if (r.limit == null || r.limit === "") return String(r.measured);
  return typeof r.limit === "number" ? `found ${r.measured}, limit ${r.limit}` : `found ${r.measured}, wants ${r.limit}`;
}

export function glanceSummary(rows: readonly GlanceRow[]): { failed: number; pending: number; passed: number; line: string; tone: "red" | "green" } {
  const failed = rows.filter((r) => r.state === "fail").length;
  const pending = rows.filter((r) => r.state === "pending").length;
  const passed = rows.filter((r) => r.state === "pass").length;
  const total = rows.filter((r) => r.state !== "not_applicable").length;
  const line = failed ? `${failed} ${failed === 1 ? "needs" : "need"} a fix · ${passed} of ${total} pass` : pending ? `${passed} of ${total} pass, nothing needs a fix · ${pending} not checked yet` : `All ${total} pass`;
  // Red while anything needs a fix, green otherwise. A row that cannot be checked here keeps its own amber mark.
  return { failed, pending, passed, line, tone: failed ? "red" : "green" };
}

/** The rows, rendered. Split out so a test can render it without the browser. */
export function ChecklistGlanceRows({ rows, empty }: { rows: readonly GlanceRow[]; empty: boolean }) {
  const s = glanceSummary(rows);
  const box = empty ? "border-l-[#cbd5e1]" : s.tone === "red" ? "border-l-[#b42318]" : "border-l-[#15803d]";
  return (
    <div className={`rounded-lg border border-l-4 border-[#e2ddd3] ${box} bg-white p-2 text-xs`} data-checklist-glance data-glance-tone={empty ? "empty" : s.tone}>
      <p className="font-semibold text-[#1a2744]">
        Checklist{" "}
        {empty ? (
          <span className="font-normal text-[#4a5568]">· nothing to check yet. This is what the step will need:</span>
        ) : (
          <span className={s.tone === "red" ? "text-[#b42318]" : "text-[#15803d]"} data-glance-summary>
            · {s.line}
          </span>
        )}
      </p>
      <ul className="m-0 mt-1 grid list-none gap-x-4 gap-y-0.5 p-0 sm:grid-cols-2">
        {rows.map((r) => {
          const state = empty ? "pending" : r.state;
          const measure = empty ? "" : glanceMeasure(r);
          return (
            <li key={r.id} data-glance-check={r.id} data-state={empty ? "not_checked" : r.state} className="flex items-start gap-1.5">
              <span aria-hidden className={`mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-sm ${empty ? "bg-[#cbd5e1]" : MARK[r.state]}`} />
              <span className="min-w-0 text-[#1a2744]">
                {r.title}{" "}
                <span className={empty ? "text-[#4a5568]" : `font-semibold ${TONE[state]}`}>
                  {empty ? "Not checked yet" : WORD[r.state]}
                  {measure ? ` · ${measure}` : ""}
                </span>
                {empty ? <span className="block text-[#4a5568]">{r.howToPass}</span> : r.state === "fail" && r.reason ? <span className="block text-[#b42318]">{r.reason}</span> : null}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ChecklistGlance({ subject, body, stepIndex, brand, workspaceId }: { subject: string; body: string; stepIndex: number; brand?: OutboundPreflightBrand; workspaceId?: string }) {
  const [rows, setRows] = useState<GlanceRow[] | null>(null);
  const rules = useMemo(() => outboundRulesFor(brand, workspaceId), [brand, workspaceId]);
  useEffect(() => {
    let off = false;
    const t = setTimeout(() => {
      outboundCopyChecklist({ subject, body }, rules)
        .then((r) => !off && setRows(r as GlanceRow[]))
        .catch(() => !off && setRows([]));
    }, 250);
    return () => {
      off = true;
      clearTimeout(t);
    };
  }, [subject, body, rules]);
  if (!rows) return <p className="text-xs text-[#4a5568]">Checking…</p>;
  if (!rows.length) return <p className="text-xs text-[#b42318]">The checklist did not run. Reload the page; Approve still runs every check.</p>;
  // My referral rules first (Approve runs them too), then the shared copy checks.
  return <ChecklistGlanceRows rows={[...referralRuleRows({ subject, body, stepIndex }), ...rows]} empty={!subject.trim() && !body.trim()} />;
}
