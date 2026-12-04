import {
  NEWSLETTER_PREFLIGHT_TARGET,
  buildPreflightChecklist,
  catalogRequirements,
  evaluatePreflightChecks,
  newsletterBrandRules,
  newsletterPreflightRegistry,
  preflightCatalog,
  writingFixGaps
} from "./chunk-YTSZ7WEZ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-6UUYMRM4.js";

// src/checklist.ts
var RECIPIENT_ONLY = ["writing.suppression"];
var catalog = null;
function newsletterPreflightCatalog() {
  catalog != null ? catalog : catalog = preflightCatalog(newsletterPreflightRegistry()).filter((e) => !RECIPIENT_ONLY.includes(e.id));
  return catalog;
}
function copyInput(copy, brand) {
  return __spreadValues({
    stage: "approve",
    draft: __spreadProps(__spreadValues({ id: copy.id || "draft", subject: copy.subject || "", body: copy.body || "" }, copy.html ? { html: copy.html } : {}), { fromName: copy.fromName || "Newsletter" }),
    compliance: { requireFooter: false }
  }, brand ? { brand } : {});
}
async function newsletterCopyChecklist(copy, brand) {
  const live = await evaluatePreflightChecks(newsletterPreflightRegistry(), copyInput(copy, brand), NEWSLETTER_PREFLIGHT_TARGET);
  for (const id of RECIPIENT_ONLY) delete live[id];
  return buildPreflightChecklist({ catalog: newsletterPreflightCatalog(), kind: "newsletter", channel: "newsletter", live });
}
function newsletterCopyRequirements(brand) {
  const out = catalogRequirements(newsletterPreflightCatalog(), "newsletter", "newsletter");
  const terms = ((brand == null ? void 0 : brand.bannedTerms) || []).filter(Boolean);
  if (terms.length) out.push({ group: "Brand voice", text: `Never use: ${terms.slice(0, 20).join(", ")}${terms.length > 20 ? " \u2026" : ""}.` });
  if ((brand == null ? void 0 : brand.voice) === "i") out.push({ group: "Brand voice", text: "First person singular: I, my, me (never we, our, us)." });
  return out;
}
async function newsletterFixGaps(copy, opts = {}) {
  const out = await writingFixGaps({ registry: newsletterPreflightRegistry(), input: copyInput(copy, opts.brand), target: NEWSLETTER_PREFLIGHT_TARGET, hooks: opts.hooks, only: opts.only });
  const c = out.changes;
  return {
    changes: __spreadValues(__spreadValues(__spreadValues({}, c.subject !== void 0 ? { subject: c.subject } : {}), c.body !== void 0 ? { body: c.body } : {}), c.html !== void 0 ? { html: c.html } : {}),
    applied: out.applied,
    fixed: out.fixed,
    remaining: out.remaining
  };
}
export {
  NEWSLETTER_PREFLIGHT_TARGET,
  newsletterBrandRules,
  newsletterCopyChecklist,
  newsletterCopyRequirements,
  newsletterFixGaps,
  newsletterPreflightCatalog,
  newsletterPreflightRegistry
};
