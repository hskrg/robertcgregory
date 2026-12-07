"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/checklist.ts
var checklist_exports = {};
__export(checklist_exports, {
  SEO_GUIDE_LIMITS: () => SEO_GUIDE_LIMITS,
  SEO_GUIDE_PAGE_CHECKS: () => SEO_GUIDE_PAGE_CHECKS,
  SEO_GUIDE_SITE_CHECKS: () => SEO_GUIDE_SITE_CHECKS,
  SEO_NO_CRAWL_HOSTS: () => SEO_NO_CRAWL_HOSTS,
  SEO_PAGE_CHECKS: () => SEO_PAGE_CHECKS,
  SEO_PAGE_LIMITS: () => SEO_PAGE_LIMITS,
  SEO_PAGE_TARGET: () => SEO_PAGE_TARGET,
  SEO_SCORE_ID: () => SEO_SCORE_ID,
  geoAiBotsCheck: () => geoAiBotsCheck,
  geoHomeSchemaCheck: () => geoHomeSchemaCheck,
  geoLlmsFullTxtCheck: () => geoLlmsFullTxtCheck,
  geoLlmsTxtCheck: () => geoLlmsTxtCheck,
  geoMdMirrorCheck: () => geoMdMirrorCheck,
  geoSitemapCheck: () => geoSitemapCheck,
  isLocationPage: () => isLocationPage,
  isQuestionPage: () => isQuestionPage,
  measureSeoSite: () => measureSeoSite,
  seoCanonicalCheck: () => seoCanonicalCheck,
  seoGuidePageChecklist: () => seoGuidePageChecklist,
  seoGuidePageFixGaps: () => seoGuidePageFixGaps,
  seoGuidePageRegistry: () => seoGuidePageRegistry,
  seoH1Check: () => seoH1Check,
  seoLocalBusinessCheck: () => seoLocalBusinessCheck,
  seoMetaCheck: () => seoMetaCheck,
  seoMoneyTitleCheck: () => seoMoneyTitleCheck,
  seoOpenGraphCheck: () => seoOpenGraphCheck,
  seoPageCatalog: () => seoPageCatalog,
  seoPageChecklist: () => seoPageChecklist,
  seoPageFixGaps: () => seoPageFixGaps,
  seoPagePreflightRegistry: () => seoPagePreflightRegistry,
  seoPageRequirements: () => seoPageRequirements,
  seoPageResults: () => seoPageResults,
  seoProofCheck: () => seoProofCheck,
  seoScaledQuestionCheck: () => seoScaledQuestionCheck,
  seoSearchConsoleCheck: () => seoSearchConsoleCheck,
  seoSiteChecklist: () => seoSiteChecklist,
  seoSiteRegistry: () => seoSiteRegistry,
  seoSiteRequirements: () => seoSiteRequirements,
  seoThinPageCheck: () => seoThinPageCheck,
  seoTitleCheck: () => seoTitleCheck,
  seoTwitterCheck: () => seoTwitterCheck,
  seoUnsourcedStatsCheck: () => seoUnsourcedStatsCheck,
  suggestMergeTarget: () => suggestMergeTarget
});
module.exports = __toCommonJS(checklist_exports);

// ../preflight/dist/index.js
function directivesKey(directives) {
  const one = (d2) => `${d2.kind}{${Object.keys(d2.set).sort().map((k) => `${k}=${JSON.stringify(d2.set[k])}`).join(",")}}`;
  return [...new Set(directives.map(one))].sort().join(";");
}
function assertPreflightCheck(check) {
  var _a, _b, _c, _d, _e;
  const where = `Preflight check ${(check == null ? void 0 : check.id) || "(no id)"}`;
  if (!check || typeof check.id !== "string" || !/^[a-z0-9][a-z0-9.-]*$/.test(check.id)) throw new Error(`${where}: id must be lowercase dotted words.`);
  if (!Number.isInteger(check.version) || check.version < 1) throw new Error(`${where}: version must be a positive integer.`);
  if (!((_a = check.title) == null ? void 0 : _a.trim())) throw new Error(`${where}: needs a title.`);
  if (!((_b = check.howToPass) == null ? void 0 : _b.trim())) throw new Error(`${where}: needs a plain-language howToPass.`);
  if (!((_c = check.manualFix) == null ? void 0 : _c.trim())) throw new Error(`${where}: needs a suggested manualFix.`);
  if (!((_e = (_d = check.appliesTo) == null ? void 0 : _d.kinds) == null ? void 0 : _e.length)) throw new Error(`${where}: appliesTo.kinds is empty.`);
  if (typeof check.run !== "function") throw new Error(`${where}: run is not a function.`);
  if (!Array.isArray(check.ladder) || check.ladder.length !== 3) throw new Error(`${where}: the ladder needs exactly 3 steps.`);
  const keys = check.ladder.map((s, i) => {
    var _a2, _b2;
    if (!((_a2 = s.label) == null ? void 0 : _a2.trim())) throw new Error(`${where}: ladder step ${i + 1} needs a label.`);
    if (!((_b2 = s.directives) == null ? void 0 : _b2.length)) throw new Error(`${where}: ladder step ${i + 1} has no directives.`);
    return directivesKey(s.directives);
  });
  if (new Set(keys).size !== 3) throw new Error(`${where}: the 3 ladder steps must be different.`);
}
function preflightSourceApplies(check, source) {
  const list = check.appliesTo.sources;
  if (!(list == null ? void 0 : list.length)) return true;
  return Boolean(source) && list.includes(String(source));
}
function preflightSourceNotApplicableReason(source, label) {
  const words2 = label ? label(source) : String(source || "unknown source").replace(/-/g, " ");
  return `Not applicable: ${words2}.`;
}
function createPreflightRegistry(checks = [], opts = {}) {
  const byId = /* @__PURE__ */ new Map();
  const scope = (check) => {
    var _a;
    if (!((_a = check.appliesTo.sources) == null ? void 0 : _a.length)) return check;
    if (!opts.sourceOf) throw new Error(`Preflight check ${check.id}: appliesTo.sources needs a registry with sourceOf.`);
    const sourceOf = opts.sourceOf;
    const run = check.run.bind(check);
    return __spreadProps(__spreadValues({}, check), {
      run: (input) => {
        const source = sourceOf(input);
        if (preflightSourceApplies(check, source)) return run(input);
        return { pass: true, notApplicable: true, reason: preflightSourceNotApplicableReason(source, opts.sourceLabel) };
      }
    });
  };
  const registry2 = {
    register(check) {
      assertPreflightCheck(check);
      if (check.appliesTo.sources && (!check.appliesTo.sources.length || check.appliesTo.sources.some((x) => !/^[a-z0-9][a-z0-9-]*$/.test(String(x))))) {
        throw new Error(`Preflight check ${check.id}: appliesTo.sources must be non-empty lowercase ids.`);
      }
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, scope(check));
      return registry2;
    },
    get: (id) => byId.get(id),
    all: () => [...byId.values()],
    forTarget(kind, channel) {
      const ch = String(channel || "").toLowerCase();
      return [...byId.values()].filter(
        (c) => {
          var _a;
          return c.appliesTo.kinds.includes(kind) && (!((_a = c.appliesTo.channels) == null ? void 0 : _a.length) || ch && c.appliesTo.channels.includes(ch));
        }
      );
    }
  };
  for (const c of checks) registry2.register(c);
  return registry2;
}
var K = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var imageDirective = (set) => ({ kind: "image", set });
var IMAGE_DIRECTIVE = {
  addCaption: imageDirective({ addCaption: true }),
  refitAddCaption: imageDirective({ refit: "canvas", addCaption: true }),
  generateAddCaption: imageDirective({ source: "generate", addCaption: true }),
  refitFramed: imageDirective({ refit: "framed" }),
  gallery: imageDirective({ source: "gallery" }),
  generateExact: imageDirective({ source: "generate", exactSize: true }),
  refitCanvas: imageDirective({ refit: "canvas" }),
  galleryExact: imageDirective({ source: "gallery", exactSize: true }),
  galleryReplace: imageDirective({ source: "gallery", replace: "unconfirmed" }),
  generateReplace: imageDirective({ source: "generate", exactSize: true, replace: "unconfirmed" }),
  dropUnconfirmed: imageDirective({ drop: "unconfirmed" })
};
var step = (label, directives, blocker) => ({ label, directives, blocker });
var IMAGE_CAPTION_LADDER = [
  step("Add the caption band to the image (alt text from the nearest heading on a blog or newsletter picture)", [IMAGE_DIRECTIVE.addCaption], "missing-generator-option"),
  step("Refit the image to the canvas, then add the caption", [IMAGE_DIRECTIVE.refitAddCaption], "missing-generator-option"),
  step("Make a new image with the caption", [IMAGE_DIRECTIVE.generateAddCaption], "missing-generator-option")
];
var IMAGE_FRAMED_LADDER = [
  step("Refit to the platform canvas, framed", [IMAGE_DIRECTIVE.refitFramed], "source-material"),
  step("Pick another gallery image", [IMAGE_DIRECTIVE.gallery], "missing-asset"),
  step("Make a new image at the exact channel size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_SIZE_LADDER = [
  step("Refit the media to the channel canvas", [IMAGE_DIRECTIVE.refitCanvas], "source-material"),
  step("Pick another gallery image at the channel size", [IMAGE_DIRECTIVE.galleryExact], "missing-asset"),
  step("Make a new image at the exact size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_GALLERY_LADDER = [
  step("Swap the image for a confirmed pick from the brand gallery", [IMAGE_DIRECTIVE.galleryReplace], "missing-asset"),
  step("Make a new image at the exact size (Staff-made images are confirmed)", [IMAGE_DIRECTIVE.generateReplace], "missing-generator-option"),
  step("Drop the unconfirmed image so a person picks one", [IMAGE_DIRECTIVE.dropUnconfirmed], "missing-asset")
];
var d = (kind, set) => ({ kind, set });
var WRITING_DIRECTIVE = {
  footer: d("email", { repair: "footer" }),
  headers: d("email", { repair: "unsubscribe-headers" }),
  rebuild: d("email", { repair: "rebuild-footer" }),
  refreshSettings: d("email", { refresh: "settings" }),
  refreshSender: d("email", { refresh: "sender" }),
  senderCompany: d("email", { senderFallback: "company" }),
  refreshSuppression: d("publish", { refresh: "suppression" }),
  skipRecipient: d("publish", { skipRecipient: true }),
  stopRecipient: d("publish", { stopRecipient: true }),
  holdSettings: d("publish", { hold: "settings" }),
  unlink: d("link", { repair: "unlink-gone" }),
  rewrite: (target) => d("text", { repair: "rewrite", target }),
  regenerate: d("text", { repair: "regenerate", strict: true }),
  drop: (target) => d("text", { repair: "drop-sentences", target }),
  dashes: d("text", { repair: "dashes" }),
  firstPerson: d("text", { repair: "first-person-singular" }),
  mergeFallbacks: d("text", { repair: "merge-fallbacks" }),
  opener: d("text", { repair: "opener" }),
  placeholderValues: d("text", { repair: "placeholder-values" }),
  doubledWords: d("text", { repair: "doubled-words" }),
  signOff: d("text", { repair: "sign-off" }),
  subjectLength: d("text", { repair: "subject-length" })
};
var PREFLIGHT_GROUPS = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
var GROUP_BY_ID = {
  "text.banned-words": "Brand voice",
  "text.brand-fit": "Brand voice",
  "text.marketing-ban": "Brand voice",
  "text.emoji-policy": "Brand voice",
  "text.word-frequency": "Brand voice",
  "writing.banned-terms": "Brand voice",
  "writing.marketing-ban": "Brand voice",
  "writing.first-person-singular": "Brand voice",
  "writing.dashes": "Brand voice",
  "writing.suppression": "Compliance",
  "writing.unsubscribe": "Compliance",
  "writing.postal-address": "Compliance",
  "writing.sender-name": "Compliance",
  "link.valid-utm": "Channel rules",
  "post.code-fix-keeps-body": "Copy",
  "preflight.target-matches-post": "Media"
};
var GROUP_BY_PREFIX = [
  [/^(text|writing|copy|blog|email|newsletter|seo|page)\./, "Copy"],
  [/^(image|media|video|thumbnail|creative)\./, "Media"],
  [/^(channel|post|link|publish|format)\./, "Channel rules"],
  [/^(schedule|cadence|pacing|month)\./, "Schedule"],
  [/^(voice|brand|kit|tone)\./, "Brand voice"],
  [/^(claims|compliance|legal|consent|privacy)\./, "Compliance"]
];
function preflightGroupOf(check) {
  if (check.group && PREFLIGHT_GROUPS.includes(check.group)) return check.group;
  if (GROUP_BY_ID[check.id]) return GROUP_BY_ID[check.id];
  for (const [re, g] of GROUP_BY_PREFIX) if (re.test(check.id)) return g;
  return null;
}
function preflightCatalog(registry2) {
  const checks = Array.isArray(registry2) ? registry2 : registry2.all();
  return checks.map((c) => {
    var _a, _b, _c;
    return __spreadProps(__spreadValues(__spreadValues({
      id: c.id,
      version: c.version,
      title: c.title,
      group: (_a = preflightGroupOf(c)) != null ? _a : "Channel rules",
      howToPass: c.howToPass,
      manualFix: c.manualFix,
      kinds: [...c.appliesTo.kinds]
    }, ((_b = c.appliesTo.channels) == null ? void 0 : _b.length) ? { channels: [...c.appliesTo.channels] } : {}), ((_c = c.appliesTo.sources) == null ? void 0 : _c.length) ? { sources: [...c.appliesTo.sources] } : {}), {
      ladder: c.ladder.map((s) => s.label)
    });
  });
}
function catalogEntryApplies(entry, kind, channel) {
  var _a;
  const ch = String(channel || "").toLowerCase();
  return entry.kinds.includes(kind) && (!((_a = entry.channels) == null ? void 0 : _a.length) || Boolean(ch) && entry.channels.includes(ch));
}
function lastFailures(record) {
  const last = record.attempts[record.attempts.length - 1];
  return new Map(((last == null ? void 0 : last.failures) || []).map((f) => [f.checkId, f]));
}
function ranIds(record) {
  return new Set(record.checks.map((c) => c.replace(/@\d+$/, "")));
}
function preflightRetryHistory(record, checkId) {
  if (!record) return [];
  const out = [];
  for (const a of record.attempts) {
    if (a.n < 1) continue;
    for (const s of a.steps.filter((x) => x.checkId === checkId)) {
      const still = a.failures.find((f) => f.checkId === checkId);
      out.push(__spreadValues({ n: a.n, changed: s.label, outcome: still ? "failed" : "fixed" }, still ? { reason: still.reason } : {}));
    }
  }
  for (const s of record.skipped || []) {
    if (s.checkId === checkId) out.push({ n: s.step, changed: s.label, outcome: "skipped", reason: s.reason });
  }
  return out.sort((a, b) => a.n - b.n);
}
function buildPreflightChecklist(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const record = input.record || null;
  const fresh = record && !input.recordStale ? record : null;
  const fails = record ? lastFailures(record) : /* @__PURE__ */ new Map();
  const ran = record ? ranIds(record) : /* @__PURE__ */ new Set();
  const rows = [];
  for (const e of input.catalog) {
    const applies = catalogEntryApplies(e, input.kind, input.channel);
    const base = {
      id: e.id,
      version: e.version,
      title: e.title,
      group: e.group,
      howToPass: e.howToPass,
      manualFix: e.manualFix,
      retries: preflightRetryHistory(record, e.id)
    };
    if (!applies) {
      if (input.includeNotApplicable) {
        rows.push(__spreadProps(__spreadValues({}, base), { state: "not_applicable", source: "none", measured: null, limit: null, reason: `Does not apply to this ${kindWords(input.kind)}${input.channel ? ` on ${input.channel}` : ""}.` }));
      }
      continue;
    }
    const f = fails.get(e.id);
    if (fresh && ran.has(e.id) && !((record == null ? void 0 : record.override) && f)) {
      rows.push(
        f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." })
      );
      continue;
    }
    if (fresh && f && (record == null ? void 0 : record.override)) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: f.measured, limit: f.limit, reason: `Passed by an owner: ${record.override.reason}` }));
      continue;
    }
    const l = (_a = input.live) == null ? void 0 : _a[e.id];
    if (l && !l.skipped) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: l.pass ? "pass" : "fail", source: "live", measured: (_b = l.measured) != null ? _b : null, limit: (_c = l.limit) != null ? _c : null, reason: l.reason || (l.pass ? "OK" : `${e.title} failed.`) }));
      continue;
    }
    if (record && !fresh && f) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: "fail", source: "stale-record", measured: f.measured, limit: f.limit, reason: `Last preflight: ${f.reason} Run preflight again after your change.` }));
      continue;
    }
    rows.push(__spreadProps(__spreadValues({}, base), {
      state: "pending",
      source: "none",
      measured: (_d = l == null ? void 0 : l.measured) != null ? _d : null,
      limit: (_e = l == null ? void 0 : l.limit) != null ? _e : null,
      reason: (l == null ? void 0 : l.skipped) ? `Not measured yet: ${l.reason}` : "Not checked yet. Preflight runs it on save, Approve and Publish."
    }));
  }
  if (record && input.includeRecordOnly !== false) {
    const known = new Set(input.catalog.map((e) => e.id));
    for (const id of ran) {
      if (known.has(id)) continue;
      const f = fails.get(id);
      const review = record.review.find((r) => r.checkId === id);
      const version = Number((_f = record.checks.find((c) => c.replace(/@\d+$/, "") === id)) == null ? void 0 : _f.split("@")[1]) || 1;
      const title = (f == null ? void 0 : f.title) || (review == null ? void 0 : review.title) || id;
      const base = { id, version, title, group: (_g = preflightGroupOf({ id })) != null ? _g : "Brand voice", howToPass: (review == null ? void 0 : review.whatItTakes.criteria) || (f ? f.reason : "A brand rule; passed preflight."), manualFix: (review == null ? void 0 : review.whatItTakes.manualFix) || "", retries: preflightRetryHistory(record, id) };
      if (!fresh) rows.push(__spreadProps(__spreadValues({}, base), { state: f ? "fail" : "pending", source: f ? "stale-record" : "none", measured: (_h = f == null ? void 0 : f.measured) != null ? _h : null, limit: (_i = f == null ? void 0 : f.limit) != null ? _i : null, reason: f ? `Last preflight: ${f.reason} Run preflight again after your change.` : "Not checked yet. Preflight runs it on save, Approve and Publish." }));
      else if (f && record.override) rows.push(__spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: f.measured, limit: f.limit, reason: `Passed by an owner: ${record.override.reason}` }));
      else rows.push(f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." }));
    }
  }
  return rows;
}
function kindWords(kind) {
  return kind === "post-text" ? "text post" : kind === "brand-kit" ? "brand kit" : kind;
}
async function evaluatePreflightChecks(registry2, input, target) {
  const out = {};
  for (const c of registry2.forTarget(target.kind, target.channel)) {
    try {
      out[c.id] = await c.run(input);
    } catch (err) {
      out[c.id] = { pass: false, reason: `The check itself errored: ${String(err instanceof Error ? err.message : err).slice(0, 200)}`, blocker: "unknown" };
    }
  }
  return out;
}
function catalogRequirements(catalog2, kind, channel) {
  const rows = catalog2.filter((e) => catalogEntryApplies(e, kind, channel));
  return PREFLIGHT_GROUPS.flatMap((g) => rows.filter((e) => e.group === g).map((e) => ({ group: g, text: `${e.title}: ${e.howToPass}` })));
}

// src/ai-guide.ts
var step2 = (label, set) => ({ label, directives: [{ kind: "post", set }], blocker: "source-material" });
var ok = (reason = "OK") => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
var SEO_GUIDE_LIMITS = { thinWords: 300, questionPageWords: 800 };
var QUESTION = /^(what|how|why|when|where|who|which|can|do|does|is|are|should|will)\b.*\?*$/i;
function isQuestionPage(p) {
  let path = "";
  try {
    path = new URL(p.url, "https://x.example").pathname.toLowerCase();
  } catch (e) {
    path = String(p.url || "").toLowerCase();
  }
  if (/\/(answers|questions|ask|faq)\/[^/]+/.test(path)) return true;
  const head = String(p.h1 || p.title || "").trim();
  return Boolean(head) && (head.endsWith("?") || QUESTION.test(head.split(/[|–-]/)[0].trim()));
}
function isLocationPage(url) {
  return /\/(locations?|areas?|service-areas?|cities|near-me)\//i.test(url);
}
var PAGES = { kinds: ["page"], channels: ["seo-guide"] };
var seoScaledQuestionCheck = {
  id: "seo.scaled-question-page",
  version: 1,
  title: "Not a one-question page",
  group: "Copy",
  appliesTo: PAGES,
  run: ({ page }) => {
    if (page.noindex) return skip("The page is not indexed.");
    if (!isQuestionPage(page)) return ok("Not built around one question.");
    const words2 = page.wordCount;
    if (words2 == null) return skip("Word count not measured.");
    if (words2 >= SEO_GUIDE_LIMITS.questionPageWords) return ok("A question page with a full answer.");
    return { pass: false, measured: words2, limit: SEO_GUIDE_LIMITS.questionPageWords, reason: `A page built around one question with ${words2} words. Google names one page per AI prompt as scaled content.` };
  },
  howToPass: "A page answers one real topic in depth (800 words or more when it is built around a single question), never one page per AI-engine question.",
  manualFix: "Merge the answer into the deeper topic page and 301 redirect this address to it, or expand it into a genuinely distinct guide.",
  ladder: [step2("Suggest the deeper page on the same topic to merge into", { suggest: "merge-target" }), step2("Suggest expanding it into a full topic guide", { suggest: "expand" }), step2("Suggest removing it with a 301 redirect", { suggest: "remove" })]
};
var seoThinPageCheck = {
  id: "seo.thin-page",
  version: 1,
  title: "Enough words to be useful",
  group: "Copy",
  appliesTo: PAGES,
  run: ({ page }) => {
    if (page.noindex) return skip("The page is not indexed.");
    if (page.wordCount == null) return skip("Word count not measured.");
    if (page.wordCount >= SEO_GUIDE_LIMITS.thinWords) return ok();
    return { pass: false, measured: page.wordCount, limit: SEO_GUIDE_LIMITS.thinWords, reason: `${isLocationPage(page.url) ? "A location page" : "The page"} has ${page.wordCount} words; thin pages like this are what Google's guide warns about.` };
  },
  howToPass: "An indexed page has at least 300 words of real, specific content.",
  manualFix: "Add first-hand detail (what you do there, real photos, real examples), or merge the page into a deeper one and redirect it.",
  ladder: [step2("Suggest the deeper page to merge into", { suggest: "merge-target" }), step2("Suggest the first-hand detail to add", { suggest: "expand" }), step2("Suggest noindex until it is expanded", { suggest: "noindex" })]
};
var seoProofCheck = {
  id: "seo.proof-present",
  version: 1,
  title: "First-hand proof on the page",
  group: "Media",
  appliesTo: PAGES,
  run: ({ page }) => {
    if (page.noindex) return skip("The page is not indexed.");
    if (page.mediaCount == null) return skip("Pictures and video not measured.");
    if (page.mediaCount >= 1) return ok();
    return { pass: false, measured: 0, limit: 1, reason: "The page has no real picture or video; Google values first-hand, non-commodity proof." };
  },
  howToPass: "The page shows at least one real picture or video of the work, with descriptive alt text.",
  manualFix: "Add a real photo, a short walkthrough video or a screenshot of the product, with alt text that says what it shows.",
  ladder: [step2("Suggest a real gallery photo for this page", { suggest: "gallery-photo" }), step2("Suggest a product screenshot for this page", { suggest: "screenshot" }), step2("Suggest a short walkthrough video", { suggest: "video" })]
};
var NUMBER_CLAIM = /\b\d+(?:\.\d+)?\s?%|\b\d+(?:\.\d+)?x\b|\b\d+\s+times\b|\$\s?\d[\d,]*(?:\.\d+)?\s?(?:k|m|million|billion)?\b/i;
var seoUnsourcedStatsCheck = {
  id: "seo.no-unsourced-stats",
  version: 1,
  title: "No number claims without a source",
  group: "Compliance",
  appliesTo: PAGES,
  run: ({ page }) => {
    if (!page.text) return skip("Page text not kept by the crawl.");
    const m = page.text.match(NUMBER_CLAIM);
    if (!m) return ok("No number claims.");
    if (page.sourceLinks == null) return skip("Source links not measured.");
    if (page.sourceLinks > 0) return ok("Number claims with a source link on the page.");
    return { pass: false, measured: m[0], limit: "a source link", reason: `The page claims "${m[0]}" with no source link. Never invent stats; link the real source or remove the number.` };
  },
  howToPass: "Every percentage, multiple or money figure on the page comes from real data with a source link, or is removed.",
  manualFix: "Link the real source next to the number, or take the number out.",
  ladder: [step2("Suggest linking the source of the number", { suggest: "cite" }), step2("Suggest rewording without the number", { suggest: "reword" }), step2("Hold the page for a person to check the claim", { suggest: "hold" })]
};
var SEO_GUIDE_PAGE_CHECKS = [seoScaledQuestionCheck, seoThinPageCheck, seoProofCheck, seoUnsourcedStatsCheck];
var SITE = { kinds: ["page"], channels: ["seo-site"] };
var measured = (f) => !f.skipped;
var digits = (s) => String(s || "").replace(/\D/g, "").slice(-10);
var seoLocalBusinessCheck = {
  id: "seo.local-business",
  version: 1,
  title: "Local business details are real",
  group: "Compliance",
  appliesTo: SITE,
  run: (i) => {
    var _a, _b;
    if (!i.local) return skip("Not a local business.");
    if (!measured(i.facts) || i.facts.localBusiness === void 0) return skip(i.facts.skipped || "Home page not measured.");
    const lb = i.facts.localBusiness;
    if (!lb) return { pass: false, measured: "none", limit: "LocalBusiness", reason: "The home page has no LocalBusiness data." };
    const bad = [];
    if (((_a = i.nap) == null ? void 0 : _a.name) && lb.name && lb.name.trim().toLowerCase() !== i.nap.name.trim().toLowerCase()) bad.push(`name "${lb.name}"`);
    if (((_b = i.nap) == null ? void 0 : _b.telephone) && digits(lb.telephone) !== digits(i.nap.telephone)) bad.push(`phone "${lb.telephone || "none"}"`);
    if (bad.length) return { pass: false, measured: bad.join(", "), limit: "the real name and phone", reason: `LocalBusiness does not match the real business: ${bad.join(", ")}.` };
    return ok();
  },
  howToPass: "A local business publishes LocalBusiness data with its real name and phone (and street only once it is confirmed).",
  manualFix: "Correct the LocalBusiness data in the site schema to the real name, phone and confirmed address.",
  ladder: [step2("Suggest the LocalBusiness data from the brand facts", { suggest: "local-business" }), step2("Suggest matching the Google Business Profile details", { suggest: "gbp-match" }), step2("Hold for a person to confirm the address", { suggest: "hold" })]
};
var seoSearchConsoleCheck = {
  id: "seo.search-console",
  version: 1,
  title: "Search Console measured",
  group: "Channel rules",
  appliesTo: SITE,
  run: (i) => {
    var _a;
    const gsc = i.searchConsole;
    if (!gsc) return skip("Search Console status not given.");
    if (!gsc.connected) return { pass: false, measured: "not connected", limit: "connected", reason: "Search Console is not connected, so AI Overviews and AI Mode clicks are not measured." };
    const at = gsc.lastPulledAt ? Date.parse(gsc.lastPulledAt) : NaN;
    const days = Number.isFinite(at) ? Math.floor((((_a = i.now) != null ? _a : Date.now()) - at) / 864e5) : null;
    if (days == null || days > 7) return { pass: false, measured: days == null ? "never pulled" : `${days} days ago`, limit: "7 days", reason: "Search Console has not been pulled in the last 7 days." };
    return ok();
  },
  howToPass: "Search Console is connected and pulled at least once a week (it is the scorecard for AI Overviews and AI Mode).",
  manualFix: "Connect Google on SEO, Settings, then pull on Rankings.",
  ladder: [step2("Suggest connecting Search Console in Settings", { suggest: "connect" }), step2("Suggest pulling Rankings now", { suggest: "pull" }), step2("Suggest adding the platform properties", { suggest: "properties" })]
};
function fileCheck(id, title, get, howToPass, manualFix, note) {
  return {
    id,
    version: 1,
    title,
    group: "Channel rules",
    appliesTo: SITE,
    run: (i) => {
      if (!measured(i.facts)) return skip(i.facts.skipped || "Not measured.");
      const r = get(i.facts);
      if (r === void 0) return skip("Not measured.");
      if (r && r.status >= 200 && r.status < 300) return ok(note);
      return { pass: false, measured: r ? r.status : "missing", limit: "200", reason: `${title}: not found on the public site.` };
    },
    howToPass,
    manualFix,
    ladder: [step2(`Suggest publishing ${title.toLowerCase()} from the brand build`, { suggest: "publish", id }), step2(`Suggest regenerating ${title.toLowerCase()}`, { suggest: "regenerate", id }), step2(`Note ${title.toLowerCase()} as not used on this site`, { suggest: "not-used", id })]
  };
}
var geoLlmsTxtCheck = fileCheck("geo.llms-txt", "llms.txt", (f) => f.llmsTxt, "The site publishes /llms.txt (kept for other AI tools; Google ignores it).", "Publish /llms.txt from the brand site build.", "Kept for other AI tools; Google ignores it.");
var geoLlmsFullTxtCheck = fileCheck("geo.llms-full-txt", "llms-full.txt", (f) => f.llmsFullTxt, "The site publishes /llms-full.txt (kept for other AI tools; Google ignores it).", "Publish /llms-full.txt from the brand site build.", "Kept for other AI tools; Google ignores it.");
var geoMdMirrorCheck = fileCheck("geo.md-mirror", "Markdown mirror", (f) => f.mdMirror, "Key pages have a Markdown mirror (kept for other AI tools; Google ignores it).", "Publish the .md mirror of the key pages from the site build.", "Kept for other AI tools; Google ignores it.");
var geoSitemapCheck = fileCheck("geo.sitemap", "Sitemap", (f) => f.sitemap, "The site publishes a sitemap with its pages.", "Publish /sitemap.xml and list it in robots.txt.", "Google reads it.");
var geoAiBotsCheck = {
  id: "geo.ai-bots-allowed",
  version: 1,
  title: "AI search bots allowed",
  group: "Channel rules",
  appliesTo: SITE,
  run: (i) => {
    if (!measured(i.facts) || i.facts.robots === void 0) return skip(i.facts.skipped || "robots.txt not measured.");
    const r = i.facts.robots;
    if (!r) return { pass: false, measured: "missing", limit: "robots.txt", reason: "The site has no robots.txt." };
    if (r.aiSearchBotsBlocked.length) return { pass: false, measured: r.aiSearchBotsBlocked.join(", "), limit: "none blocked", reason: `robots.txt blocks AI search bots: ${r.aiSearchBotsBlocked.join(", ")}.` };
    return ok();
  },
  howToPass: "robots.txt lets the search bots (Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot) read the public pages.",
  manualFix: "Remove the Disallow for those bots from robots.txt (keep the private app paths blocked).",
  ladder: [step2("Suggest the robots.txt rules from the shared helper", { suggest: "robots" }), step2("Suggest allowing only the search bots", { suggest: "robots-search-only" }), step2("Hold for a person to check the hosting robots", { suggest: "hold" })]
};
var geoHomeSchemaCheck = {
  id: "geo.home-schema",
  version: 1,
  title: "Home page structured data",
  group: "Channel rules",
  appliesTo: SITE,
  run: (i) => {
    if (!measured(i.facts) || i.facts.homeSchema === void 0) return skip(i.facts.skipped || "Home page not measured.");
    const t = i.facts.homeSchema || [];
    if (t.some((x) => /^(Organization|LocalBusiness|Corporation|SoftwareApplication|WebSite|ProfessionalService|AutoDealer|Store|HomeAndConstructionBusiness)$/.test(x))) return ok(`Types: ${t.join(", ")}.`);
    return { pass: false, measured: t.join(", ") || "none", limit: "Organization or LocalBusiness", reason: "The home page has no Organization or LocalBusiness structured data." };
  },
  howToPass: "The home page has Organization (or LocalBusiness) structured data that matches the visible page.",
  manualFix: "Add Organization or LocalBusiness JSON-LD to the home page from the shared schema helper.",
  ladder: [step2("Suggest Organization JSON-LD from the brand facts", { suggest: "organization" }), step2("Suggest LocalBusiness JSON-LD for a local business", { suggest: "local-business" }), step2("Hold for a person to check the template", { suggest: "hold" })]
};
var SEO_GUIDE_SITE_CHECKS = [seoLocalBusinessCheck, seoSearchConsoleCheck, geoLlmsTxtCheck, geoLlmsFullTxtCheck, geoMdMirrorCheck, geoAiBotsCheck, geoSitemapCheck, geoHomeSchemaCheck];
var pageReg = null;
var siteReg = null;
function seoGuidePageRegistry() {
  pageReg != null ? pageReg : pageReg = createPreflightRegistry(SEO_GUIDE_PAGE_CHECKS);
  return pageReg;
}
function seoSiteRegistry() {
  siteReg != null ? siteReg : siteReg = createPreflightRegistry(SEO_GUIDE_SITE_CHECKS);
  return siteReg;
}
var STOP = /* @__PURE__ */ new Set(["the", "a", "an", "and", "or", "for", "to", "of", "in", "on", "is", "are", "what", "how", "why", "do", "does", "can", "your", "you", "my", "with"]);
var words = (s) => new Set(String(s || "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)));
function suggestMergeTarget(page, pages) {
  var _a, _b, _c;
  const mine = words(`${page.title || ""} ${page.h1 || ""} ${page.url}`);
  let best = null;
  for (const p of pages) {
    if (p.url === page.url || p.noindex || isQuestionPage(p) || ((_a = p.wordCount) != null ? _a : 0) < Math.max(SEO_GUIDE_LIMITS.questionPageWords, ((_b = page.wordCount) != null ? _b : 0) * 2)) continue;
    const theirs = words(`${p.title || ""} ${p.h1 || ""} ${p.url}`);
    const shared = [...mine].filter((w) => theirs.has(w)).length;
    if (!shared) continue;
    const score = shared * 1e3 + ((_c = p.wordCount) != null ? _c : 0);
    if (!best || score > best.score) best = { p, score };
  }
  return best ? { url: best.p.url, title: String(best.p.title || best.p.url), why: `Same topic, ${best.p.wordCount} words.` } : null;
}
function seoGuidePageFixGaps(page, failing, pages) {
  const out = { suggestions: [], remaining: [] };
  for (const id of failing) {
    const check = seoGuidePageRegistry().get(id);
    if (!check) continue;
    if (id === "seo.scaled-question-page" || id === "seo.thin-page") {
      const t = suggestMergeTarget(page, pages);
      if (t) {
        out.suggestions.push({ checkId: id, mergeInto: t.url, text: `Merge this into "${t.title}" (${t.url}) and 301 redirect this address there. ${t.why}` });
        continue;
      }
    }
    out.remaining.push({ id, title: check.title, howToPass: check.howToPass });
  }
  return out;
}
var SEO_NO_CRAWL_HOSTS = ["flooringclearancewarehouse.com", "www.flooringclearancewarehouse.com"];
function robotsBlocked(text) {
  const bots = ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot"];
  const groups = [];
  let cur = null;
  let lastWasAgent = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const m = line.match(/^([a-z-]+)\s*:\s*(.*)$/i);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const val = m[2].trim();
    if (key === "user-agent") {
      if (!cur || !lastWasAgent) {
        cur = { agents: [], disallowAll: false };
        groups.push(cur);
      }
      cur.agents.push(val.toLowerCase());
      lastWasAgent = true;
    } else {
      lastWasAgent = false;
      if (cur && key === "disallow" && val === "/") cur.disallowAll = true;
    }
  }
  return bots.filter((b) => {
    const own = groups.find((g2) => g2.agents.includes(b.toLowerCase()));
    const g = own || groups.find((x) => x.agents.includes("*"));
    return Boolean(g == null ? void 0 : g.disallowAll);
  });
}
function ldTypesAndLocal(html) {
  var _a, _b, _c;
  const types = /* @__PURE__ */ new Set();
  let local = null;
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    const b = m[1];
    for (const t of b.matchAll(/"@type"\s*:\s*"([^"]+)"/g)) types.add(t[1]);
    for (const t of b.matchAll(/"@type"\s*:\s*\[([^\]]*)\]/g)) for (const x of t[1].matchAll(/"([^"]+)"/g)) types.add(x[1]);
    if (/"@type"\s*:\s*"LocalBusiness"/.test(b) && !local) {
      local = { name: (_a = b.match(/"name"\s*:\s*"([^"]+)"/)) == null ? void 0 : _a[1], telephone: (_b = b.match(/"telephone"\s*:\s*"([^"]+)"/)) == null ? void 0 : _b[1], address: (_c = b.match(/"streetAddress"\s*:\s*"([^"]+)"/)) == null ? void 0 : _c[1] };
    }
  }
  return { types: [...types], local };
}
async function measureSeoSite(origin, opts = {}) {
  const base = origin.replace(/\/$/, "");
  let host = "";
  try {
    host = new URL(base).hostname.toLowerCase();
  } catch (e) {
    return { origin: base, skipped: "Not a site address." };
  }
  if (SEO_NO_CRAWL_HOSTS.includes(host)) return { origin: base, skipped: "No Staff crawl on this site (Rob, PLAT-802)." };
  const f = opts.fetch || fetch;
  const get = async (path) => {
    var _a;
    try {
      const r = await f(`${base}${path}`, { redirect: "follow", signal: AbortSignal.timeout((_a = opts.timeoutMs) != null ? _a : 12e3), headers: { "user-agent": "HSKRG-SEO-desk/1 (read-only)" } });
      const text = r.ok ? await r.text() : "";
      return { status: r.status, text };
    } catch (e) {
      return { status: 0, text: "" };
    }
  };
  const [llms, full, md, robots, sitemap, home] = await Promise.all([get("/llms.txt"), get("/llms-full.txt"), get("/index.md"), get("/robots.txt"), get("/sitemap.xml"), get("/")]);
  const looksText = (r) => r.status >= 200 && r.status < 300 && !/^\s*<(!doctype|html)/i.test(r.text);
  const ld = ldTypesAndLocal(home.text);
  return {
    origin: base,
    llmsTxt: looksText(llms) ? { status: llms.status, bytes: llms.text.length } : { status: llms.status || 404, bytes: 0 },
    llmsFullTxt: looksText(full) ? { status: full.status, bytes: full.text.length } : { status: full.status || 404, bytes: 0 },
    mdMirror: looksText(md) ? { url: `${base}/index.md`, status: md.status } : { url: `${base}/index.md`, status: md.status || 404 },
    robots: robots.status >= 200 && robots.status < 300 ? { status: robots.status, aiSearchBotsBlocked: robotsBlocked(robots.text), hasSitemap: /^sitemap\s*:/im.test(robots.text) } : null,
    sitemap: sitemap.status >= 200 && sitemap.status < 300 ? { status: sitemap.status, urls: (sitemap.text.match(/<loc>/g) || []).length } : { status: sitemap.status || 404, urls: 0 },
    homeSchema: home.status ? ld.types : null,
    localBusiness: home.status ? ld.local : void 0
  };
}

// src/checklist.ts
var SEO_PAGE_TARGET = { kind: "page", channel: "seo" };
var SEO_PAGE_LIMITS = { titleMin: 15, titleMax: 60, metaMin: 50, metaMax: 160, moneyTitleMin: 20 };
var APPLIES = { kinds: ["page"], channels: ["seo"] };
var ok2 = (reason = "OK") => ({ pass: true, reason });
var step3 = (label, set) => ({ label, directives: [{ kind: "text", set }], blocker: "source-material" });
var seoTitleCheck = {
  id: "seo.title-length",
  version: 1,
  title: "Page title length",
  group: "Copy",
  appliesTo: APPLIES,
  run: ({ page }) => {
    const n = page.title ? page.titleLength : 0;
    if (page.title && n >= SEO_PAGE_LIMITS.titleMin && n <= SEO_PAGE_LIMITS.titleMax) return ok2();
    return { pass: false, measured: n, limit: `${SEO_PAGE_LIMITS.titleMin} to ${SEO_PAGE_LIMITS.titleMax}`, reason: page.title ? `The title is ${n} characters; it needs ${SEO_PAGE_LIMITS.titleMin} to ${SEO_PAGE_LIMITS.titleMax}.` : "The page has no title." };
  },
  howToPass: "The page has a title of 15 to 60 characters.",
  manualFix: "Edit the page title on the site: lead with what the page is for, 60 characters or fewer.",
  ladder: [step3("Cut the title at a word to 60 characters", { repair: "truncate", field: "title", max: 60 }), step3("Rewrite the title from the page heading", { repair: "rewrite", field: "title" }), step3("Write a new title from the main search phrase", { repair: "regenerate", field: "title" })]
};
var seoMetaCheck = {
  id: "seo.meta-description",
  version: 1,
  title: "Meta description length",
  group: "Copy",
  appliesTo: APPLIES,
  run: ({ page }) => {
    const n = page.metaDescription ? page.metaDescriptionLength : 0;
    if (page.metaDescription && n >= SEO_PAGE_LIMITS.metaMin && n <= SEO_PAGE_LIMITS.metaMax) return ok2();
    return { pass: false, measured: n, limit: `${SEO_PAGE_LIMITS.metaMin} to ${SEO_PAGE_LIMITS.metaMax}`, reason: page.metaDescription ? `The meta description is ${n} characters; it needs ${SEO_PAGE_LIMITS.metaMin} to ${SEO_PAGE_LIMITS.metaMax}.` : "The page has no meta description." };
  },
  howToPass: "The page has a meta description of 50 to 160 characters.",
  manualFix: "Edit the meta description on the site: say what the page answers in one or two sentences.",
  ladder: [step3("Cut the meta description at a word to 160 characters", { repair: "truncate", field: "meta", max: 160 }), step3("Rewrite the meta description from the opening paragraph", { repair: "rewrite", field: "meta" }), step3("Write a new meta description from the main search phrase", { repair: "regenerate", field: "meta" })]
};
var seoCanonicalCheck = {
  id: "seo.canonical",
  version: 1,
  title: "Canonical link",
  group: "Channel rules",
  appliesTo: APPLIES,
  run: ({ page }) => page.canonical ? ok2() : { pass: false, measured: false, limit: "set", reason: "The page has no canonical link." },
  howToPass: "The page names its own address as the canonical link.",
  manualFix: "Add a canonical link tag that points at this page in the site settings or page template.",
  ladder: [step3("Point the canonical link at the page itself", { repair: "canonical", mode: "self" }), step3("Use the address from the sitemap as canonical", { repair: "canonical", mode: "sitemap" }), step3("Ask the site template to add canonical links", { repair: "canonical", mode: "template" })]
};
var seoH1Check = {
  id: "seo.single-h1",
  version: 1,
  title: "One main heading",
  group: "Copy",
  appliesTo: APPLIES,
  run: ({ page }) => page.h1Count === 1 ? ok2() : { pass: false, measured: page.h1Count, limit: 1, reason: page.h1Count ? `The page has ${page.h1Count} main headings; it needs exactly 1.` : "The page has no main heading." },
  howToPass: "The page has exactly one main heading.",
  manualFix: "Keep one main heading at the top of the page and make the others section headings.",
  ladder: [step3("Turn the extra main headings into section headings", { repair: "headings", mode: "demote" }), step3("Use the page title as the main heading", { repair: "headings", mode: "from-title" }), step3("Ask the page template to render one main heading", { repair: "headings", mode: "template" })]
};
var seoOpenGraphCheck = {
  id: "seo.open-graph",
  version: 1,
  title: "Share card title",
  group: "Channel rules",
  appliesTo: APPLIES,
  run: ({ page }) => page.ogTitle ? ok2() : { pass: false, measured: false, limit: "set", reason: "The page has no share card title, so links to it show a bare address." },
  howToPass: "The page has a share card title for Facebook and LinkedIn links.",
  manualFix: "Add the share card title in the page or site settings (usually the page title).",
  ladder: [step3("Use the page title as the share card title", { repair: "og", from: "title" }), step3("Use the main heading as the share card title", { repair: "og", from: "h1" }), step3("Ask the site template to add share card tags", { repair: "og", from: "template" })]
};
var seoTwitterCheck = {
  id: "seo.twitter-card",
  version: 1,
  title: "X card",
  group: "Channel rules",
  appliesTo: APPLIES,
  run: ({ page }) => page.twitterCard ? ok2() : { pass: false, measured: false, limit: "set", reason: "The page has no X card, so links to it show no preview on X." },
  howToPass: "The page has an X card for link previews.",
  manualFix: "Add the X card setting (summary with a large image) in the page or site settings.",
  ladder: [step3("Add a large image X card", { repair: "twitter", card: "summary_large_image" }), step3("Add a plain summary X card", { repair: "twitter", card: "summary" }), step3("Ask the site template to add X card tags", { repair: "twitter", card: "template" })]
};
var seoMoneyTitleCheck = {
  id: "seo.money-title",
  version: 1,
  title: "Key page title has substance",
  group: "Copy",
  appliesTo: APPLIES,
  run: ({ page, isMoneyUrl }) => {
    var _a;
    if (!isMoneyUrl) return { pass: true, skipped: true, reason: "Only key pages need this." };
    const n = ((_a = page.title) == null ? void 0 : _a.length) || 0;
    return n >= SEO_PAGE_LIMITS.moneyTitleMin ? ok2() : { pass: false, measured: n, limit: SEO_PAGE_LIMITS.moneyTitleMin, reason: `A key page title is ${n} characters; it needs at least ${SEO_PAGE_LIMITS.moneyTitleMin}.` };
  },
  howToPass: "A key page title is at least 20 characters and says what the page offers.",
  manualFix: "Rewrite the key page title around what the page sells or answers.",
  ladder: [step3("Add the offer to the key page title", { repair: "rewrite", field: "title", add: "offer" }), step3("Add the main search phrase to the key page title", { repair: "rewrite", field: "title", add: "phrase" }), step3("Write a new key page title", { repair: "regenerate", field: "title", key: true })]
};
var SEO_PAGE_CHECKS = [seoTitleCheck, seoMetaCheck, seoCanonicalCheck, seoH1Check, seoOpenGraphCheck, seoTwitterCheck, seoMoneyTitleCheck];
var SEO_SCORE_ID = {
  "seo.title-length": "has_title",
  "seo.meta-description": "has_meta",
  "seo.canonical": "has_canonical",
  "seo.single-h1": "single_h1",
  "seo.open-graph": "has_og",
  "seo.twitter-card": "has_twitter",
  "seo.money-title": "money_title_substance"
};
var registry = null;
function seoPagePreflightRegistry() {
  registry != null ? registry : registry = createPreflightRegistry(SEO_PAGE_CHECKS);
  return registry;
}
var catalog = null;
function seoPageCatalog() {
  catalog != null ? catalog : catalog = preflightCatalog(seoPagePreflightRegistry());
  return catalog;
}
async function seoPageResults(input) {
  return evaluatePreflightChecks(seoPagePreflightRegistry(), input, SEO_PAGE_TARGET);
}
async function seoPageChecklist(input) {
  const live = await seoPageResults(input);
  return buildPreflightChecklist({ catalog: seoPageCatalog(), kind: "page", channel: "seo", live }).filter((r) => input.isMoneyUrl || r.id !== "seo.money-title");
}
function seoPageRequirements() {
  return catalogRequirements(seoPageCatalog(), "page", "seo");
}
function cutAtWord(text, max) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  const at = cut.lastIndexOf(" ");
  return (at > max * 0.5 ? cut.slice(0, at) : t.slice(0, max)).replace(/[\s,;:\-|/]+$/, "").trim();
}
async function seoPageFixGaps(input, only = []) {
  const res = await seoPageResults(input);
  const red = Object.entries(res).filter(([id, r]) => !r.pass && !r.skipped && (!only.length || only.includes(id))).map(([id]) => id);
  const out = { suggestions: [], fixed: [], applied: [], remaining: [] };
  for (const id of red) {
    const check = seoPagePreflightRegistry().get(id);
    const p = input.page;
    if (id === "seo.title-length" && p.title && p.titleLength > SEO_PAGE_LIMITS.titleMax) {
      out.suggestions.push({ field: "title", value: cutAtWord(p.title, SEO_PAGE_LIMITS.titleMax) });
      out.fixed.push(id);
      out.applied.push(check.ladder[0].label);
    } else if (id === "seo.meta-description" && p.metaDescription && p.metaDescriptionLength > SEO_PAGE_LIMITS.metaMax) {
      out.suggestions.push({ field: "meta", value: cutAtWord(p.metaDescription, SEO_PAGE_LIMITS.metaMax) });
      out.fixed.push(id);
      out.applied.push(check.ladder[0].label);
    } else out.remaining.push({ id, title: check.title, howToPass: check.howToPass });
  }
  return out;
}
var guideCatalog = null;
var siteCatalog = null;
async function seoGuidePageChecklist(page) {
  guideCatalog != null ? guideCatalog : guideCatalog = preflightCatalog(SEO_GUIDE_PAGE_CHECKS);
  const live = await evaluatePreflightChecks(seoGuidePageRegistry(), { page }, { kind: "page", channel: "seo-guide" });
  return buildPreflightChecklist({ catalog: guideCatalog, kind: "page", channel: "seo-guide", live });
}
async function seoSiteChecklist(input) {
  siteCatalog != null ? siteCatalog : siteCatalog = preflightCatalog(SEO_GUIDE_SITE_CHECKS);
  const live = await evaluatePreflightChecks(seoSiteRegistry(), input, { kind: "page", channel: "seo-site" });
  return buildPreflightChecklist({ catalog: siteCatalog, kind: "page", channel: "seo-site", live });
}
function seoSiteRequirements() {
  siteCatalog != null ? siteCatalog : siteCatalog = preflightCatalog(SEO_GUIDE_SITE_CHECKS);
  guideCatalog != null ? guideCatalog : guideCatalog = preflightCatalog(SEO_GUIDE_PAGE_CHECKS);
  return [...catalogRequirements(guideCatalog, "page", "seo-guide"), ...catalogRequirements(siteCatalog, "page", "seo-site")];
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SEO_GUIDE_LIMITS,
  SEO_GUIDE_PAGE_CHECKS,
  SEO_GUIDE_SITE_CHECKS,
  SEO_NO_CRAWL_HOSTS,
  SEO_PAGE_CHECKS,
  SEO_PAGE_LIMITS,
  SEO_PAGE_TARGET,
  SEO_SCORE_ID,
  geoAiBotsCheck,
  geoHomeSchemaCheck,
  geoLlmsFullTxtCheck,
  geoLlmsTxtCheck,
  geoMdMirrorCheck,
  geoSitemapCheck,
  isLocationPage,
  isQuestionPage,
  measureSeoSite,
  seoCanonicalCheck,
  seoGuidePageChecklist,
  seoGuidePageFixGaps,
  seoGuidePageRegistry,
  seoH1Check,
  seoLocalBusinessCheck,
  seoMetaCheck,
  seoMoneyTitleCheck,
  seoOpenGraphCheck,
  seoPageCatalog,
  seoPageChecklist,
  seoPageFixGaps,
  seoPagePreflightRegistry,
  seoPageRequirements,
  seoPageResults,
  seoProofCheck,
  seoScaledQuestionCheck,
  seoSearchConsoleCheck,
  seoSiteChecklist,
  seoSiteRegistry,
  seoSiteRequirements,
  seoThinPageCheck,
  seoTitleCheck,
  seoTwitterCheck,
  seoUnsourcedStatsCheck,
  suggestMergeTarget
});
