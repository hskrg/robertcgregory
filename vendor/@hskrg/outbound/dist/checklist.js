import {
  OUTBOUND_PREFLIGHT_TARGET,
  buildPreflightChecklist,
  catalogRequirements,
  evaluatePreflightChecks,
  outboundBrandRules,
  outboundPreflightRegistry,
  preflightCatalog,
  writingFixGaps
} from "./chunk-G23LYPRG.js";
import "./chunk-QOAXTVJE.js";

// src/checklist.ts
var RECIPIENT_ONLY = ["writing.suppression"];
var catalog = null;
function outboundPreflightCatalog() {
  catalog ?? (catalog = preflightCatalog(outboundPreflightRegistry()).filter((e) => !RECIPIENT_ONLY.includes(e.id)));
  return catalog;
}
function copyInput(copy, brand) {
  return {
    stage: "approve",
    draft: { id: copy.id || "draft", subject: copy.subject || "", body: copy.body || "", fromName: copy.fromName || "Sender" },
    compliance: { requireFooter: false },
    ...brand ? { brand } : {}
  };
}
async function outboundCopyChecklist(copy, brand) {
  const live = await evaluatePreflightChecks(outboundPreflightRegistry(), copyInput(copy, brand), OUTBOUND_PREFLIGHT_TARGET);
  for (const id of RECIPIENT_ONLY) delete live[id];
  return buildPreflightChecklist({ catalog: outboundPreflightCatalog(), kind: "email", channel: "outbound", live });
}
function outboundCopyRequirements(brand) {
  const out = catalogRequirements(outboundPreflightCatalog(), "email", "outbound");
  const terms = (brand?.bannedTerms || []).filter(Boolean);
  if (terms.length) out.push({ group: "Brand voice", text: `Never use: ${terms.slice(0, 20).join(", ")}${terms.length > 20 ? " \u2026" : ""}.` });
  if (brand?.voice === "i") out.push({ group: "Brand voice", text: "First person singular: I, my, me (never we, our, us)." });
  return out;
}
async function outboundFixGaps(copy, opts = {}) {
  const out = await writingFixGaps({ registry: outboundPreflightRegistry(), input: copyInput(copy, opts.brand), target: OUTBOUND_PREFLIGHT_TARGET, hooks: opts.hooks, only: opts.only });
  return { changes: { ...out.changes.subject !== void 0 ? { subject: out.changes.subject } : {}, ...out.changes.body !== void 0 ? { body: out.changes.body } : {} }, applied: out.applied, fixed: out.fixed, remaining: out.remaining };
}
export {
  OUTBOUND_PREFLIGHT_TARGET,
  outboundBrandRules,
  outboundCopyChecklist,
  outboundCopyRequirements,
  outboundFixGaps,
  outboundPreflightCatalog,
  outboundPreflightRegistry
};
