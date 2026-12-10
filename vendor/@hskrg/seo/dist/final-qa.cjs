"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key2, value) => key2 in obj ? __defProp(obj, key2, { enumerable: true, configurable: true, writable: true, value }) : obj[key2] = value;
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
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/final-qa-entry.ts
var final_qa_entry_exports = {};
__export(final_qa_entry_exports, {
  SEO_CHECK_ONLY_QA_DEPS: () => SEO_CHECK_ONLY_QA_DEPS,
  SEO_CHECK_ONLY_RERUN_MAX_IDS: () => SEO_CHECK_ONLY_RERUN_MAX_IDS,
  SEO_FINAL_QA_CHECKS: () => SEO_FINAL_QA_CHECKS,
  SEO_FINAL_QA_MODEL: () => SEO_FINAL_QA_MODEL,
  SEO_FINAL_QA_PROMPT_VERSION: () => SEO_FINAL_QA_PROMPT_VERSION,
  SEO_PING_KINDS: () => SEO_PING_KINDS,
  SEO_POST_APPLY_QA_CHECKS: () => SEO_POST_APPLY_QA_CHECKS,
  SEO_PROPOSE_FIELDS: () => SEO_PROPOSE_FIELDS,
  SEO_PROPOSE_H1_MAX: () => SEO_PROPOSE_H1_MAX,
  SEO_PROPOSE_MODEL: () => SEO_PROPOSE_MODEL,
  SEO_PROPOSE_PROMPT_VERSION: () => SEO_PROPOSE_PROMPT_VERSION,
  SEO_QA_VIEWPORTS: () => SEO_QA_VIEWPORTS,
  captureSeoScreenshots: () => captureSeoScreenshots,
  clearSeoFinalQaCache: () => clearSeoFinalQaCache,
  coerceSeoQaResult: () => coerceSeoQaResult,
  handleSeoCheckOnlyRerun: () => handleSeoCheckOnlyRerun,
  isSeoProposeField: () => isSeoProposeField,
  missingSeoViewports: () => missingSeoViewports,
  parseSeoCheckOnlyRerunBody: () => parseSeoCheckOnlyRerunBody,
  parseSeoFinalQaAnswer: () => parseSeoFinalQaAnswer,
  parseSeoProposeAnswer: () => parseSeoProposeAnswer,
  playwrightSeoScreenshotter: () => playwrightSeoScreenshotter,
  proposeSeoValue: () => proposeSeoValue,
  runSeoCheckOnlyRerun: () => runSeoCheckOnlyRerun,
  runSeoCheckOnlyRerunBatch: () => runSeoCheckOnlyRerunBatch,
  runSeoFinalQa: () => runSeoFinalQa,
  runSeoPostApplyQa: () => runSeoPostApplyQa,
  seoAfterTarget: () => seoAfterTarget,
  seoChangeNeedsFinalQa: () => seoChangeNeedsFinalQa,
  seoFinalQaDetail: () => seoFinalQaDetail,
  seoFinalQaPrompt: () => seoFinalQaPrompt,
  seoPostApplyQaPrompt: () => seoPostApplyQaPrompt,
  seoProposalCard: () => seoProposalCard,
  seoProposalProblems: () => seoProposalProblems,
  seoProposePrompt: () => seoProposePrompt,
  seoQaFalsePositiveCards: () => seoQaFalsePositiveCards,
  seoQaPassedFor: () => seoQaPassedFor,
  seoSerpSnippet: () => seoSerpSnippet,
  seoStoredQaFor: () => seoStoredQaFor
});
module.exports = __toCommonJS(final_qa_entry_exports);

// ../preflight/dist/index.js
var PREFLIGHT_BLOCKER_LABEL = {
  "source-material": "source material",
  "missing-asset": "missing asset",
  "channel-or-brand-rule": "a channel or brand rule",
  "account-or-connection": "an account or connection problem",
  "missing-generator-option": "a missing generator option",
  unknown: "an unknown cause"
};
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
  const words = label ? label(source) : String(source || "unknown source").replace(/-/g, " ");
  return `Not applicable: ${words}.`;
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
var PREFLIGHT_CAUSE_MAX = 30;
var PREFLIGHT_CAUSE_ATTEMPTS_MAX = 20;
var INPUT_KEYS_MAX = 12;
function cut(text2, max) {
  return String(text2 != null ? text2 : "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[email]").slice(0, max);
}
function safeCauseInputs(raw) {
  const out = {};
  for (const [k, v] of Object.entries(raw || {})) {
    if (Object.keys(out).length >= INPUT_KEYS_MAX) break;
    const key2 = String(k).slice(0, 40);
    if (v === null || typeof v === "boolean") out[key2] = v;
    else if (typeof v === "number") {
      if (Number.isFinite(v)) out[key2] = Math.round(v * 100) / 100;
    } else if (typeof v === "string") {
      if (v.length <= 40 && !v.includes("@") && !/\d{7,}/.test(v)) out[key2] = v;
    }
  }
  return out;
}
function safeCauseMeasured(v) {
  if (v === null || v === void 0) return null;
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v !== "string") return null;
  if (v.length > 40 || v.includes("@") || /\d{7,}/.test(v)) return null;
  return cut(v, 40);
}
function safeCauseLimit(v) {
  const out = safeCauseMeasured(v);
  return typeof out === "boolean" ? String(out) : out;
}
function scrubCause(c) {
  return __spreadProps(__spreadValues({}, c), {
    title: cut(c.title, 120),
    desk: cut(c.desk, 40),
    brand: cut(c.brand, 60),
    workspace: cut(c.workspace, 80),
    itemId: cut(c.itemId, 120),
    generator: safeGenerator(c.generator),
    inputs: safeCauseInputs(c.inputs),
    measured: safeCauseMeasured(c.measured),
    limit: safeCauseLimit(c.limit),
    reason: cut(c.reason, 200),
    attempts: (c.attempts || []).map((s) => {
      const out = __spreadProps(__spreadValues({}, s), { changed: cut(s.changed, 200) });
      if ("measured" in s) out.measured = safeCauseMeasured(s.measured);
      if ("reason" in s) out.reason = cut(s.reason, 200);
      return out;
    })
  });
}
function safeGenerator(g) {
  if (!g || typeof g !== "object") return null;
  const r = g;
  const fn = cut(r.fn, 80).trim();
  if (!fn) return null;
  const opt = (k, max = 80) => typeof r[k] === "string" && String(r[k]).trim() ? { [k]: cut(r[k], max).trim() } : {};
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({ fn }, opt("pkg")), opt("version", 40)), opt("template")), opt("promptHash", 64)), opt("model", 60));
}
function preflightCausesFromAttempts(opts) {
  var _a;
  const ctx = opts.context || {};
  const causes = /* @__PURE__ */ new Map();
  for (const a of opts.attempts) {
    const failing = new Map(a.failures.map((f) => [f.checkId, f]));
    for (const [id, cause] of causes) {
      const step3 = a.steps.find((s) => s.checkId === id);
      const still = failing.get(id);
      cause.attempts.push(__spreadValues(__spreadValues({
        via: "retry",
        n: a.n,
        at: a.at,
        changed: a.error ? "The retry errored; nothing changed." : step3 ? `Step ${step3.step}: ${step3.label}` : "Nothing for this check (another check was being fixed).",
        passed: !still
      }, still ? { measured: safeCauseMeasured(still.measured), reason: cut(still.reason, 200) } : {}), a.error ? { reason: cut(a.error, 200) } : {}));
    }
    for (const f of a.failures) {
      if (causes.has(f.checkId)) continue;
      const input = opts.inputAt ? opts.inputAt(a.n) : void 0;
      const gen = typeof ctx.generator === "function" ? input !== void 0 ? ctx.generator(f.checkId, input) : null : (_a = ctx.generator) != null ? _a : null;
      let inputs = {};
      try {
        inputs = ctx.inputs && input !== void 0 ? safeCauseInputs(ctx.inputs(input, f.checkId)) : {};
      } catch (e) {
        inputs = {};
      }
      causes.set(f.checkId, __spreadProps(__spreadValues({
        checkId: f.checkId,
        version: f.version,
        title: cut(f.title, 120),
        desk: cut(ctx.desk || "", 40),
        brand: cut(ctx.brand || "", 60),
        workspace: cut(ctx.workspace || "", 80),
        itemId: cut(ctx.itemId || "", 120),
        kind: opts.target.kind
      }, opts.target.channel ? { channel: opts.target.channel } : {}), {
        generator: safeGenerator(gen),
        inputs,
        measured: safeCauseMeasured(f.measured),
        limit: safeCauseLimit(f.limit),
        reason: cut(f.reason, 200),
        blocker: f.blocker,
        at: a.at,
        attempts: [
          {
            via: a.n === 0 ? opts.recheck ? "recheck" : "create" : "retry",
            n: a.n,
            at: a.at,
            changed: a.n === 0 ? opts.recheck ? "Checked again." : "First check." : "A retry for another check brought this one in.",
            passed: false,
            measured: safeCauseMeasured(f.measured),
            reason: cut(f.reason, 200)
          }
        ]
      }));
    }
  }
  return [...causes.values()].slice(0, PREFLIGHT_CAUSE_MAX);
}
var stepKey = (s) => `${s.via}|${s.n}|${s.at}`;
function capSteps(steps) {
  if (steps.length <= PREFLIGHT_CAUSE_ATTEMPTS_MAX) return steps;
  return [steps[0], ...steps.slice(steps.length - (PREFLIGHT_CAUSE_ATTEMPTS_MAX - 1))];
}
function mergePreflightCauses(previous, next, at) {
  const prev = (previous || []).filter((c) => c && typeof c === "object" && c.checkId);
  if (!prev.length) return next.map((c) => __spreadProps(__spreadValues({}, c), { attempts: capSteps([...c.attempts]) }));
  const out = prev.map(scrubCause);
  const byId = new Map(out.map((c) => [c.checkId, c]));
  const seenNow = /* @__PURE__ */ new Set();
  for (const n of next) {
    seenNow.add(n.checkId);
    const old = byId.get(n.checkId);
    if (!old) {
      out.push(__spreadProps(__spreadValues({}, n), { attempts: [...n.attempts] }));
      byId.set(n.checkId, out[out.length - 1]);
      continue;
    }
    const have = new Set(old.attempts.map(stepKey));
    for (const s of n.attempts) if (!have.has(stepKey(s))) old.attempts.push(s);
    if (!old.generator && n.generator) old.generator = n.generator;
    if (!Object.keys(old.inputs || {}).length && Object.keys(n.inputs).length) old.inputs = n.inputs;
    for (const k of ["desk", "brand", "workspace", "itemId"]) if (!old[k] && n[k]) old[k] = n[k];
  }
  for (const c of out) {
    if (seenNow.has(c.checkId)) continue;
    const last = c.attempts[c.attempts.length - 1];
    if (last && last.passed) continue;
    if (c.attempts.some((s) => s.at === at && s.via === "recheck")) continue;
    c.attempts.push({ via: "recheck", n: 0, at, changed: "Checked again.", passed: true });
  }
  return out.map((c) => __spreadProps(__spreadValues({}, c), { attempts: capSteps(c.attempts) })).slice(-PREFLIGHT_CAUSE_MAX);
}
var PREFLIGHT_MAX_RETRIES = 3;
function safePreflightText(text2, max = 500) {
  return String(text2 || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").slice(0, max);
}
async function runPreflight(registry2, input, target, opts = {}) {
  const checks = registry2.forTarget(target.kind, target.channel);
  const failures = [];
  const requiredPassed = [];
  for (const check of checks) {
    const f = await runOne(check, input, opts, requiredPassed);
    if (f) failures.push(f);
  }
  return { pass: failures.length === 0, checks: checks.map((c) => `${c.id}@${c.version}`), failures, requiredPassed };
}
async function runOne(check, input, opts = {}, requiredPassed = []) {
  var _a, _b, _c, _d;
  try {
    const r = await check.run(input);
    if (r.notApplicable) {
      if (check.required) requiredPassed.push(check.id);
      return null;
    }
    if (r.skipped && (r.missingFact && check.requireFacts && opts.requireFacts || check.required)) {
      return {
        checkId: check.id,
        version: check.version,
        title: check.title,
        measured: "not measured",
        limit: "measured",
        reason: `Not measured, so not passed: ${r.reason || "the fact this check needs is missing."} This check must be measured before approve or publish.`,
        blocker: check.required ? (_a = r.blocker) != null ? _a : check.ladder[0].blocker : "unknown"
      };
    }
    if (r.pass && !r.skipped && check.required) requiredPassed.push(check.id);
    if (r.pass || r.skipped) return null;
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: (_b = r.measured) != null ? _b : null,
      limit: (_c = r.limit) != null ? _c : null,
      reason: r.reason || `${check.title} failed.`,
      blocker: (_d = r.blocker) != null ? _d : check.ladder[0].blocker
    };
  } catch (err) {
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: null,
      limit: null,
      reason: `The check itself errored: ${safePreflightText(err instanceof Error ? err.message : String(err), 300)}`,
      blocker: "unknown"
    };
  }
}
function nextDirectives(registry2, failures, n, tried, usedSteps, skip2) {
  var _a, _b;
  for (let bump = 0; bump < PREFLIGHT_MAX_RETRIES; bump++) {
    const steps = [];
    const directives = [];
    const skipped = [];
    for (const f of failures) {
      const check = registry2.get(f.checkId);
      if (!check) continue;
      const floor = ((_a = usedSteps.get(f.checkId)) != null ? _a : 0) + 1;
      let idx = Math.max(n, floor) + bump;
      while (idx <= 3 && skip2) {
        const why = skip2(f.checkId, idx, check.ladder[idx - 1]);
        if (!why) break;
        skipped.push({ checkId: f.checkId, step: idx, label: check.ladder[idx - 1].label, reason: why.reason, blocker: (_b = why.blocker) != null ? _b : "missing-generator-option" });
        idx++;
      }
      if (idx > 3) continue;
      const step3 = check.ladder[idx - 1];
      steps.push({ checkId: f.checkId, step: idx, label: step3.label });
      directives.push(...step3.directives);
    }
    if (!directives.length) return skipped.length ? { directives, steps, key: "", skipped } : null;
    const key2 = directivesKey(directives);
    if (!tried.has(key2)) return { directives, steps, key: key2, skipped };
  }
  return null;
}
async function runPreflightWithRetries(opts) {
  var _a, _b, _c, _d;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const max = Math.min((_b = opts.maxRetries) != null ? _b : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  let input = opts.input;
  const inputs = [input];
  let run = await runPreflight(opts.registry, input, opts.target, { requireFacts: opts.requireFacts });
  const attempts = [{ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures }];
  const tried = /* @__PURE__ */ new Set();
  const usedSteps = /* @__PURE__ */ new Map();
  const skipped = /* @__PURE__ */ new Map();
  const skip2 = opts.regenerate && opts.supports ? (_checkId, _step, ladderStep) => {
    var _a2;
    const why = ladderStep.directives.map((d2) => opts.supports(d2, input));
    if (why.some((w) => !w)) return null;
    return { directive: ladderStep.directives[0], reason: why.map((w) => w.reason).join(" "), blocker: (_a2 = why[0].blocker) != null ? _a2 : "missing-generator-option" };
  } : void 0;
  for (let n = 1; n <= max && !run.pass && opts.regenerate; n++) {
    const pick = nextDirectives(opts.registry, run.failures, n, tried, usedSteps, skip2);
    if (!pick) break;
    for (const s of pick.skipped) {
      skipped.set(`${s.checkId}:${s.step}`, s);
      usedSteps.set(s.checkId, Math.max((_c = usedSteps.get(s.checkId)) != null ? _c : 0, s.step));
    }
    if (!pick.directives.length) break;
    tried.add(pick.key);
    for (const s of pick.steps) usedSteps.set(s.checkId, s.step);
    const attempt = { n, at: now().toISOString(), directives: pick.directives, steps: pick.steps, failures: [] };
    try {
      const out = await opts.regenerate(pick.directives, run.failures, { attempt: n, input, steps: pick.steps });
      input = out.input;
      if ((_d = out.unsupported) == null ? void 0 : _d.length) {
        attempt.unsupported = out.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
      }
      run = await runPreflight(opts.registry, input, opts.target, { requireFacts: opts.requireFacts });
    } catch (err) {
      attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
    }
    attempt.failures = run.failures;
    attempts.push(attempt);
    inputs[n] = input;
  }
  const fingerprint = opts.fingerprint ? opts.fingerprint(input) : "";
  const record = buildPreflightRecord({
    registry: opts.registry,
    target: opts.target,
    attempts,
    checks: run.checks,
    pass: run.pass,
    fingerprint,
    at: now(),
    skipped: [...skipped.values()],
    requiredPassed: run.requiredPassed,
    cause: { context: opts.cause, inputAt: (n) => inputs[n], previous: opts.previous }
  });
  return { record, input };
}
function plainValue(v) {
  if (v === null || v === void 0 || v === "") return "";
  return typeof v === "number" ? String(Math.round(v * 100) / 100) : String(v);
}
function whyFailedText(f) {
  const m = plainValue(f.measured);
  const l = plainValue(f.limit);
  const reason = f.reason.trim();
  if (!m && !l) return reason;
  if (m && reason.includes(m) || l && reason.includes(l)) return reason;
  return `${reason} (measured ${m || "unknown"}, limit ${l || "unknown"}).`;
}
function reviewItem(registry2, last, attempts, allSkipped = []) {
  var _a, _b, _c, _d, _e, _f;
  const check = registry2.get(last.checkId);
  const retries = [];
  for (const a of attempts) {
    if (a.n === 0) continue;
    const step3 = a.steps.find((s) => s.checkId === last.checkId);
    const stillFailing = a.failures.find((f) => f.checkId === last.checkId);
    const unsupported2 = (a.unsupported || []).filter((u) => {
      var _a2;
      return !step3 || ((_a2 = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _a2.directives.some((d2) => directivesKey([d2]) === directivesKey([u.directive])));
    });
    let blocker2 = (_a = stillFailing == null ? void 0 : stillFailing.blocker) != null ? _a : last.blocker;
    let stillFailed;
    if (a.error) {
      blocker2 = "unknown";
      stillFailed = `The retry errored: ${a.error}`;
    } else if (unsupported2.length) {
      blocker2 = (_b = unsupported2[0].blocker) != null ? _b : "missing-generator-option";
      stillFailed = unsupported2.map((u) => u.reason).join(" ");
    } else if (stillFailing) {
      blocker2 = step3 ? stillFailing.blocker !== last.blocker ? stillFailing.blocker : (_d = (_c = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _c.blocker) != null ? _d : stillFailing.blocker : stillFailing.blocker;
      stillFailed = whyFailedText(stillFailing);
    } else {
      stillFailed = "Passed on this retry, but a later retry for another check brought it back.";
    }
    retries.push({ n: a.n, changed: step3 ? `Step ${step3.step}: ${step3.label}` : "Nothing for this check (another check was being fixed).", stillFailed, blocker: blocker2 });
  }
  const skipped = allSkipped.filter((s) => s.checkId === last.checkId).sort((a, b) => a.step - b.step);
  const blocker = retries.length ? retries[retries.length - 1].blocker : skipped.length ? skipped[skipped.length - 1].blocker : last.blocker;
  const skippedText = skipped.length ? ` Skipped for a missing generator option: ${skipped.map((s) => `step ${s.step} (${s.label})`).join(", ")}.` : "";
  const summary = retries.length ? `${retries.length} automatic ${retries.length === 1 ? "retry" : "retries"} did not fix it.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : skipped.length ? `No automatic retry could run: every remaining step needs a generator option this desk does not have.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : `No automatic retry was available here (the generator was not called). The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.`;
  return {
    checkId: last.checkId,
    version: last.version,
    title: last.title,
    whyFailed: whyFailedText(last),
    measured: last.measured,
    limit: last.limit,
    whyNotAutomatic: __spreadValues({ blocker, summary, retries }, skipped.length ? { skipped } : {}),
    whatItTakes: { criteria: (_e = check == null ? void 0 : check.howToPass) != null ? _e : last.reason, manualFix: (_f = check == null ? void 0 : check.manualFix) != null ? _f : "" }
  };
}
function buildPreflightRecord(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const last = opts.attempts[opts.attempts.length - 1];
  const review = opts.pass ? [] : last.failures.map((f) => reviewItem(opts.registry, f, opts.attempts, opts.skipped));
  const at = ((_a = opts.at) != null ? _a : /* @__PURE__ */ new Date()).toISOString();
  const prevCauses = (_c = (_b = opts.cause) == null ? void 0 : _b.previous) == null ? void 0 : _c.causes;
  let causes = [];
  try {
    const fresh = preflightCausesFromAttempts({
      attempts: opts.attempts,
      target: opts.target,
      context: (_d = opts.cause) == null ? void 0 : _d.context,
      inputAt: (_e = opts.cause) == null ? void 0 : _e.inputAt,
      recheck: Boolean((_f = opts.cause) == null ? void 0 : _f.previous)
    });
    causes = mergePreflightCauses(prevCauses, fresh, ((_g = opts.attempts[0]) == null ? void 0 : _g.at) || at);
  } catch (e) {
    causes = prevCauses ? [...prevCauses] : [];
  }
  return __spreadValues(__spreadValues(__spreadValues({
    schema: 1,
    status: opts.pass ? "passed" : "needs_review",
    target: opts.target,
    fingerprint: opts.fingerprint,
    checks: opts.checks,
    attempts: opts.attempts,
    review,
    howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`),
    at
  }, ((_h = opts.skipped) == null ? void 0 : _h.length) ? { skipped: [...opts.skipped] } : {}), opts.requiredPassed ? { requiredPassed: [...opts.requiredPassed] } : {}), (causes == null ? void 0 : causes.length) ? { causes } : {});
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
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
var MODEL_QA_DEFAULT_TRIES = 3;
var MODEL_QA_TIMEOUT_MS = 45e3;
var MODEL_QA_MAX_OUTPUT_TOKENS = 4096;
var GEMINI_QA_DEFAULT_MODEL = "gemini-2.5-flash";
function modelQaResult(status, failures, model, now) {
  return { status, failures, model, at: (now ? now() : /* @__PURE__ */ new Date()).toISOString() };
}
async function withModelQaTimeout(p, ms) {
  let timer;
  try {
    return await Promise.race([
      p,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`timed out after ${ms} ms`)), ms);
      })
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
var errText = (err) => err instanceof Error ? err.message.slice(0, 200) : "error";
function geminiQaApiKey(apiKey) {
  var _a;
  return apiKey !== void 0 ? apiKey : String(typeof process !== "undefined" && ((_a = process.env) == null ? void 0 : _a.GEMINI_API_KEY) || "").trim();
}
function askHookCaller(ask, input, timeoutMs, errorPrefix = "The final QA could not run") {
  return async () => {
    try {
      return { text: await withModelQaTimeout(ask(input), timeoutMs) };
    } catch (err) {
      return { error: `${errorPrefix}: ${errText(err)}`, retry: true };
    }
  };
}
function geminiGenerateCaller(o) {
  var _a;
  const fetchImpl = o.fetchImpl || fetch;
  const body = JSON.stringify({
    contents: [{ role: "user", parts: o.parts }],
    generationConfig: { temperature: 0, maxOutputTokens: (_a = o.maxOutputTokens) != null ? _a : MODEL_QA_MAX_OUTPUT_TOKENS, responseMimeType: "application/json", thinkingConfig: { thinkingBudget: 0 } }
  });
  return async () => {
    var _a2, _b, _c, _d, _e;
    try {
      const res = await withModelQaTimeout(
        fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${o.model}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": o.apiKey }, body }),
        o.timeoutMs
      );
      if (!res.ok) return { error: `The model answered HTTP ${(_a2 = res.status) != null ? _a2 : "?"}.`, retry: res.status === 429 || res.status === 408 || ((_b = res.status) != null ? _b : 500) >= 500 };
      const json = await res.json();
      return { text: (((_e = (_d = (_c = json.candidates) == null ? void 0 : _c[0]) == null ? void 0 : _d.content) == null ? void 0 : _e.parts) || []).map((p) => p.text || "").join("") };
    } catch (err) {
      return { error: `${o.errorPrefix || "The final QA could not run"}: ${errText(err)}`, retry: true };
    }
  };
}
function modelQaTries(modelTries, maxTries = MODEL_QA_DEFAULT_TRIES) {
  return Math.max(1, Math.min(maxTries, Math.floor(modelTries != null ? modelTries : maxTries)));
}
async function runModelQaTries(askModel, parse, o) {
  var _a;
  let error = "The final QA could not run.";
  const tries = Math.max(1, Math.floor(o.tries));
  for (let attempt = 0; attempt < tries; attempt++) {
    const got = await askModel();
    if ("error" in got) {
      error = got.error;
      if (!got.retry) break;
      continue;
    }
    if (!String((_a = got.text) != null ? _a : "").trim()) {
      error = "The model gave an empty answer.";
      continue;
    }
    const value = parse(String(got.text));
    if (value === null || value === void 0) {
      error = o.unreadable || "The model answer could not be read (not the required JSON).";
      continue;
    }
    return { ok: true, value };
  }
  return { ok: false, reason: `${error} (after ${tries} ${tries === 1 ? "try" : "tries at most"})`.slice(0, 300) };
}
function modelQaJson(text2) {
  const raw = String(text2 != null ? text2 : "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const j = JSON.parse(raw.slice(start, end + 1));
    return j && typeof j === "object" && !Array.isArray(j) ? j : null;
  } catch (e) {
    return null;
  }
}
function parseModelQaBooleans(j, keys) {
  if (!j) return null;
  const reasons = j.reasons && typeof j.reasons === "object" ? j.reasons : {};
  const out = [];
  for (const [key2, check] of Object.entries(keys)) {
    if (typeof j[key2] !== "boolean") return null;
    if (j[key2] === false) out.push({ check, reason: String(reasons[key2] || "failed").slice(0, 300) });
  }
  return out;
}
var qaModelError = (reason) => ({ status: "error", failures: [{ check: "qa.model", reason: reason.slice(0, 300) }], model: "", at: (/* @__PURE__ */ new Date()).toISOString() });
function coerceModelQaResult(r) {
  if (!r || typeof r !== "object") return qaModelError("The final QA gave no answer.");
  const x = r;
  const failures = Array.isArray(x.failures) ? x.failures.filter((f) => f && typeof f.check === "string").map((f) => ({ check: f.check, reason: String(f.reason || "").slice(0, 300) })) : null;
  if (!failures) return qaModelError("The final QA answer had no failure list.");
  if (x.status === "passed" && !failures.length) return { status: "passed", failures: [], model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()) };
  if (x.status === "failed" && failures.length) return { status: "failed", failures, model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()) };
  if (x.status === "error") return { status: "error", failures: failures.length ? failures : [{ check: "qa.model", reason: "The final QA could not run." }], model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()) };
  return qaModelError(`The final QA answer could not be read (status ${String(x.status).slice(0, 40)}).`);
}
function modelQaCacheKey(versionHash, scope, cacheSalt) {
  return versionHash ? `${versionHash}|${scope}${cacheSalt ? `|${cacheSalt}` : ""}` : "";
}
function createModelQaCache(max = 500) {
  const map = /* @__PURE__ */ new Map();
  return {
    get: (key2) => key2 ? map.get(key2) : void 0,
    remember(key2, r) {
      if (key2 && (r.status === "passed" || r.status === "failed")) {
        if (map.size >= max) map.delete(map.keys().next().value);
        map.set(key2, r);
      }
      return r;
    },
    clear: () => map.clear()
  };
}
var MODEL_QA_NOT_A_FALSE_POSITIVE = /* @__PURE__ */ new Set(["qa.model", "qa.opening-quote"]);
function modelQaFalsePositiveCodes(r, filed, versionHash = "") {
  if (r.status !== "failed") return [];
  const seen = filed && typeof filed === "object" ? filed : {};
  return [...new Set(r.failures.map((f) => f.check).filter((c) => !MODEL_QA_NOT_A_FALSE_POSITIVE.has(c)))].filter((c) => !(versionHash && seen[c] === versionHash));
}
function modelQaFalsePositiveBody(input) {
  const passed = input.preflightPassed.length ? input.preflightPassed.slice(0, 60).join(", ") : "(no required-pass list on the record)";
  return [
    `Preflight false positive: Gemini final QA failed **${input.qaCode}** on a ${input.itemNoun} that passed preflight 100% (${input.brandLabel}, ${input.desk}).`,
    "",
    `Why it failed: ${input.reason}`.slice(0, 400),
    `Item: ${input.itemNoun} id ${input.itemId} (${input.title}). Version ${input.versionHash.slice(0, 12)}.`,
    `Preflight checks that passed this version: ${passed}.`,
    "",
    "Review why preflight passed it (a missing or weak check) and fix the check or the generator, not the item. The item goes back through the pipeline on its own."
  ].join("\n");
}

// src/cannibalization.ts
var key = (query) => query.trim().toLowerCase();
function mergePages(rows) {
  var _a;
  const acc = /* @__PURE__ */ new Map();
  for (const r of rows) {
    const cur = (_a = acc.get(r.page)) != null ? _a : { clicks: 0, impressions: 0, weighted: 0 };
    cur.clicks += r.clicks;
    cur.impressions += r.impressions;
    cur.weighted += r.position * Math.max(r.impressions, 1);
    acc.set(r.page, cur);
  }
  return [...acc.entries()].map(([url, v]) => ({
    url,
    clicks: v.clicks,
    impressions: v.impressions,
    position: Math.round(v.weighted / Math.max(v.impressions, 1) * 10) / 10
  }));
}
function cannibalizationSeverity(pages) {
  var _a, _b;
  const total = pages.reduce((n, p) => n + p.impressions, 0);
  const second = (_b = (_a = pages[1]) == null ? void 0 : _a.impressions) != null ? _b : 0;
  const share = total > 0 ? second / total : 0;
  if (pages.length >= 3 || share >= 0.35) return "high";
  if (share >= 0.2) return "medium";
  return "low";
}
function detectCannibalization(rows, opts = {}) {
  var _a, _b, _c;
  const minImpressions = (_a = opts.minImpressions) != null ? _a : 20;
  const maxGap = (_b = opts.maxPositionGap) != null ? _b : 15;
  const groups = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (!r.query || !r.page) continue;
    const g = (_c = groups.get(key(r.query))) != null ? _c : { query: r.query.trim(), rows: [] };
    g.rows.push(r);
    groups.set(key(r.query), g);
  }
  const hits = [];
  for (const g of groups.values()) {
    const eligible = mergePages(g.rows).filter((p) => p.impressions >= minImpressions).sort((a, b) => b.impressions - a.impressions || a.url.localeCompare(b.url));
    if (eligible.length < 2) continue;
    const anchor = eligible[0];
    const pages = eligible.filter((p) => Math.abs(p.position - anchor.position) <= maxGap);
    if (pages.length < 2) continue;
    hits.push({ query: g.query, pages, severity: cannibalizationSeverity(pages) });
  }
  const total = (h) => h.pages.reduce((n, p) => n + p.impressions, 0);
  return hits.sort((a, b) => total(b) - total(a) || a.query.localeCompare(b.query));
}

// src/facts-sourced.ts
function kitApprovedFacts(kit) {
  if (!kit) return [];
  const proof = (kit.proof || []).map((p) => String(p || "").trim()).filter(Boolean);
  const offers = (kit.offers || []).flatMap((o) => [o == null ? void 0 : o.label, o == null ? void 0 : o.terms].map((t) => String(t || "").trim()).filter(Boolean));
  return [...proof, ...offers];
}
var normClaimText = (s) => String(s || "").toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
function claimProse(text2) {
  return String(text2 || "").replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]+>/g, " ").replace(/\bhttps?:\/\/\S+/gi, " ").replace(/\bwww\.\S+/gi, " ").replace(/^[ \t]*#{1,6}[ \t]+/gm, "").replace(/^[ \t]*(?:\d+[.)]|[-*+])[ \t]+/gm, "");
}
var NUMBER = new RegExp("(?<![A-Za-z0-9_$\xA3\u20AC.,])[$\xA3\u20AC]?\\s?\\d(?:[\\d,]*\\d)?(?:\\.\\d+)?(?:\\s?(?:%|percent\\b))?", "gi");
var QUOTED = /["“]([^"“”\n]{3,}?)["”]/g;
var OFFER = /\b(?:free\s+(?:trial|month|months|week|weeks|setup|set-up|consultation|consult|demo|plan|forever|for\s+life)|(?:\d+\s?%|\$\s?\d+)\s+off|discount(?:ed|s)?|coupon(?:s)?|promo(?:tion(?:al)?)?\s+code|money[- ]back|no\s+credit\s+card(?:\s+required)?|first\s+month\s+free)\b/gi;
var LABEL_BEFORE = /\b(?:step|tip|part|phase|stage|chapter|section|lesson|item|no\.?|number)\s*#?\s*$/i;
function exemptNumber(raw, before) {
  const token = raw.trim();
  if (/^(?:19|20)\d\d$/.test(token)) return true;
  if (/^\d+$/.test(token) && LABEL_BEFORE.test(before)) return true;
  return false;
}
var NUM_WORD = "(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?(?:\\s+hundred)?";
var WORD_UNIT = "(?:percent|per\\s?cent|%|x\\b|times|hours?|hrs?|minutes?|mins?|days?|weeks?|months?|years?|dollars?|bucks|stars|customers|users|schools|clients|families|parents|members|teams|ptos|ptas|organizations|groups|districts|volunteers|donors|reviews|events|signups|sign-ups)";
var NUMBER_WORDS = new RegExp(
  [
    `\\b${NUM_WORD}\\s*${WORD_UNIT}\\b`,
    `\\b(?:a\\s+)?dozens?\\s+(?:of\\s+)?${WORD_UNIT}\\b`,
    `\\b(?:hundreds|thousands|millions)\\s+of\\s+${WORD_UNIT}\\b`,
    `\\bhalf\\s+(?:of\\s+)?(?:the\\s+|all\\s+|their\\s+|your\\s+)?(?:time|${WORD_UNIT})\\b`,
    `\\b(?:double|triple|quadruple|twice|halve)[sd]?\\s+(?:the\\s+|their\\s+|your\\s+)?(?:time|speed|revenue|funds|donations|participation|results|${WORD_UNIT})\\b`,
    `\\bcut\\s+(?:\\w+\\s+){0,3}in\\s+half\\b`
  ].join("|"),
  "gi"
);
function numberToken(raw) {
  return normClaimText(raw).replace(/\s+/g, "").replace(/percent$/, "%");
}
function numberSourced(raw, factsText) {
  var _a;
  const token = numberToken(raw);
  const facts = normClaimText(factsText);
  const digits = token.replace(/^[$£€]/, "").replace(/%$/, "");
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const sign = (_a = token.match(/^[$£€]/)) == null ? void 0 : _a[0];
  const pct = token.endsWith("%");
  const re = new RegExp(`(^|[^\\d.,])${sign ? `${esc(sign)}\\s?` : ""}${esc(digits)}(?![\\d]|[.,]\\d)${pct ? "\\s?(?:%|percent\\b)" : ""}`, "i");
  return re.test(facts);
}
var claimKey = (c) => `${c.kind}:${normClaimText(c.text)}`;
function findClaims(text2) {
  var _a, _b;
  const prose = claimProse(text2);
  const claims = [];
  for (const m of prose.matchAll(NUMBER)) {
    if (exemptNumber(m[0], prose.slice(Math.max(0, ((_a = m.index) != null ? _a : 0) - 24), (_b = m.index) != null ? _b : 0))) continue;
    claims.push({ kind: "number", text: m[0].trim() });
  }
  for (const m of prose.matchAll(NUMBER_WORDS)) claims.push({ kind: "number-word", text: m[0].trim() });
  for (const m of prose.matchAll(QUOTED)) {
    const inner = m[1].trim();
    if (inner.split(/\s+/).length >= 3) claims.push({ kind: "quote", text: inner });
  }
  for (const line of prose.split("\n")) {
    const q = line.match(/^[ \t]*>[ \t]?(.*)$/);
    if (q && q[1].trim().split(/\s+/).length >= 3) claims.push({ kind: "quote", text: q[1].trim() });
  }
  for (const m of prose.match(OFFER) || []) claims.push({ kind: "offer", text: m.trim() });
  const seen = /* @__PURE__ */ new Set();
  return claims.filter((c) => {
    const k = claimKey(c);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
function claimSourced(claim, approved) {
  const facts = normClaimText(approved.join(" \n "));
  if (!facts) return false;
  if (claim.kind === "number") return numberSourced(claim.text, facts);
  return facts.includes(normClaimText(claim.text));
}
function introducedClaims(before, after) {
  const had = new Set(findClaims(before).map(claimKey));
  return findClaims(after).filter((c) => !had.has(claimKey(c)));
}

// src/refresh-plan.ts
function seoPageKey(url) {
  const raw = String(url || "").trim();
  try {
    const u = new URL(raw.includes("://") ? raw : `https://x.invalid${raw.startsWith("/") ? "" : "/"}${raw}`);
    const path = (u.pathname.replace(/\/+$/, "") || "/").toLowerCase();
    return raw.includes("://") ? `${u.host.replace(/^www\./, "").toLowerCase()}${path}` : path;
  } catch (e) {
    return raw.toLowerCase();
  }
}

// src/sha256.ts
var K2 = new Uint32Array([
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
function sha256Hex(text2) {
  const bytes = new TextEncoder().encode(String(text2 != null ? text2 : ""));
  const bitLen = bytes.length * 8;
  const total = Math.ceil((bytes.length + 9) / 64) * 64;
  const msg = new Uint8Array(total);
  msg.set(bytes);
  msg[bytes.length] = 128;
  const view = new DataView(msg.buffer);
  view.setUint32(total - 8, Math.floor(bitLen / 4294967296));
  view.setUint32(total - 4, bitLen >>> 0);
  const h = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
  const w = new Uint32Array(64);
  const rotr = (x, n) => x >>> n | x << 32 - n;
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
      w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
    }
    let [a, b, c, d2, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = e & f ^ ~e & g;
      const t1 = hh + S1 + ch + K2[i] + w[i] >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = a & b ^ a & c ^ b & c;
      const t2 = S0 + maj >>> 0;
      hh = g;
      g = f;
      f = e;
      e = d2 + t1 >>> 0;
      d2 = c;
      c = b;
      b = a;
      a = t1 + t2 >>> 0;
    }
    h[0] = h[0] + a >>> 0;
    h[1] = h[1] + b >>> 0;
    h[2] = h[2] + c >>> 0;
    h[3] = h[3] + d2 >>> 0;
    h[4] = h[4] + e >>> 0;
    h[5] = h[5] + f >>> 0;
    h[6] = h[6] + g >>> 0;
    h[7] = h[7] + hh >>> 0;
  }
  return [...h].map((x) => x.toString(16).padStart(8, "0")).join("");
}

// src/preflight.ts
var SEO_CHANGE_HASH_VERSION = "seo-change-v2";
function seoChangePayloadHash(change) {
  var _a;
  return sha256Hex(JSON.stringify([change.kind, String((_a = change.after) != null ? _a : "")]));
}
function seoChangeVersionHash(change) {
  return sha256Hex(JSON.stringify([SEO_CHANGE_HASH_VERSION, change.siteId, change.objectType, change.objectId, change.field, change.liveBeforeHash, seoChangePayloadHash(change)]));
}
var SEO_CHANGE_TARGET = { kind: "page", channel: "seo-change" };
var SEO_POST_APPLY_TARGET = { kind: "page", channel: "seo-post-apply" };
var seoPreflightTarget = (stage) => stage === "post-apply" ? SEO_POST_APPLY_TARGET : SEO_CHANGE_TARGET;
var SEO_CHANGE_LIMITS = { titleMin: 30, titleMax: 60, metaMin: 110, metaMax: 160, maxRemoval: 0.05, maxAvgSentenceWords: 25, maxSentenceWords: 40 };
var PRE = { kinds: ["page"], channels: [SEO_CHANGE_TARGET.channel] };
var POST = { kinds: ["page"], channels: [SEO_POST_APPLY_TARGET.channel] };
var ok = (reason = "OK", measured) => __spreadValues({ pass: true, reason }, measured !== void 0 ? { measured } : {});
var na = (reason) => ({ pass: true, notApplicable: true, reason: `Not applicable: ${reason}` });
var cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
var notMeasured = (reason) => ({ pass: true, skipped: true, missingFact: true, reason: cap(reason) });
var fail = (reason, measured, limit, blocker = "source-material") => ({ pass: false, reason, measured, limit, blocker });
var isTitle = (c) => c.kind === "meta" && /^(title|meta_title|seo_title)$/i.test(c.field);
var isMetaDescription = (c) => c.kind === "meta" && /description/i.test(c.field);
var isContent = (c) => c.kind === "content_refresh" || c.kind === "internal_link";
var COPY_KINDS = /* @__PURE__ */ new Set(["meta", "h1", "content_refresh", "internal_link"]);
var text = (s) => String(s != null ? s : "");
function changeLadder(id, what, codeRepair) {
  return [
    { label: `Ask the writer again with the failure note (${what})`, directives: [{ kind: "text", set: { repair: "reask", check: id } }], blocker: "source-material" },
    { label: `Ask the writer again, stricter: change only the ${what}, nothing it cannot source`, directives: [{ kind: "text", set: { repair: "reask-strict", check: id } }], blocker: "source-material" },
    {
      label: `Repair in code (${codeRepair}); still failing files a system-fix card and the change re-plans after the fix ships, never by hand`,
      directives: [{ kind: "text", set: { repair: "code", check: id, systemFix: true } }],
      blocker: "unknown"
    }
  ];
}
function postApplyLadder(id) {
  return [
    { label: "Re-check the live page with the failure note (cache purged)", directives: [{ kind: "publish", set: { recheck: true, check: id } }], blocker: "account-or-connection" },
    { label: "Re-apply the change from the undo snapshot, stricter (exact value only)", directives: [{ kind: "publish", set: { reapply: "strict", check: id } }], blocker: "account-or-connection" },
    {
      label: "Undo in code from the snapshot; file a system-fix card and the change re-plans after the fix ships, never by hand",
      directives: [{ kind: "publish", set: { undo: true, check: id, systemFix: true } }],
      blocker: "unknown"
    }
  ];
}
var NO_MANUAL = "No manual step: the writer is asked again with the note, then stricter, then the change is repaired in code; if it still fails a system-fix card is filed and the change re-plans after the fix ships.";
var NO_MANUAL_POST = "No manual step: the live page is re-checked, the change re-applied from its snapshot, then undone in code; if it still fails a system-fix card is filed.";
function absUrl(href, base) {
  try {
    const u = new URL(href, base);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    u.hash = "";
    return u.toString();
  } catch (e) {
    return null;
  }
}
function fetchFor(fetches, url) {
  var _a;
  if (!fetches) return null;
  if (fetches[url]) return fetches[url];
  const alt = url.endsWith("/") ? url.slice(0, -1) : `${url}/`;
  return (_a = fetches[alt]) != null ? _a : null;
}
var hostOf = (url) => {
  try {
    return new URL(url).host.toLowerCase();
  } catch (e) {
    return "";
  }
};
function seoContentLinks(content) {
  const out = [];
  const s = text(content);
  for (const m of s.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) out.push({ href: m[1].trim(), anchor: m[2].replace(/<[^>]+>/g, "").trim() });
  for (const m of s.matchAll(new RegExp('(?<!!)\\[([^\\]]*)\\]\\(\\s*<?([^)\\s>]+)>?(?:\\s+"[^"]*")?\\s*\\)', "g"))) out.push({ href: m[2].trim(), anchor: m[1].trim() });
  return out;
}
var SKIP_HREF = /^(?:#|mailto:|tel:|javascript:|data:|sms:)/i;
function countH1(content) {
  const s = text(content);
  const html = (s.match(/<h1\b/gi) || []).length;
  const md = (s.match(/^[ \t]{0,3}#(?!#)[ \t]+\S/gm) || []).length;
  const setext = (s.match(/^[^\n#>\-*\s][^\n]*\n=+[ \t]*$/gm) || []).length;
  return html + md + setext;
}
var DASH = /[—–]/g;
var PLACEHOLDER = /\[[^\]\n]*\](?!\()|lorem ipsum|\{\{[^}]*\}\}|\bTODO\b|\bTBD\b|\bXXX\b/gi;
var countOf = (s, re) => (text(s).match(re) || []).length;
function introducedPlaceholders(before, after) {
  const had = new Set((text(before).match(PLACEHOLDER) || []).map((m) => m.toLowerCase()));
  return (text(after).match(PLACEHOLDER) || []).filter((m) => !had.has(m.toLowerCase()));
}
function plainText(content) {
  return decodeEntities(
    text(content).replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<\/(p|div|h[1-6]|li|br)>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/^[ \t]*#{1,6}[ \t]+/gm, "")
  );
}
function decodeEntities(s) {
  return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
}
function addedText(before, after) {
  const blocks = (s) => plainText(s).split(/\n+/).map((b) => b.replace(/\s+/g, " ").trim()).filter(Boolean);
  const had = new Set(blocks(before).map((b) => b.toLowerCase()));
  return blocks(after).filter((b) => !had.has(b.toLowerCase())).join("\n");
}
function sentences(s) {
  return (text(s).replace(/\s+/g, " ").match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || []).map((x) => x.trim()).filter((x) => /\w/.test(x));
}
var wordCount = (s) => (s.match(/[A-Za-z0-9'’]+/g) || []).length;
var normTitle = (s) => decodeEntities(text(s)).toLowerCase().replace(/\s+/g, " ").trim();
function queriesForPage(rows, url) {
  const key2 = seoPageKey(url);
  return new Set(rows.filter((r) => seoPageKey(r.page) === key2).map((r) => normClaimText(r.query)));
}
var seoContentNotEmptyCheck = {
  id: "seo.content-not-empty",
  version: 1,
  title: "The new value is written",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => text(change.after).trim() ? ok() : fail("The value to write is empty.", 0, "some text"),
  howToPass: "The change has a value to write; an SEO change never writes an empty title, description, heading, schema or post.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.content-not-empty", "empty value", "restore the live value and drop the change")
};
var seoContentChangedCheck = {
  id: "seo.content-changed",
  version: 1,
  title: "The change changes something",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => text(change.after) !== text(change.before) ? ok() : fail("The write would not change anything (the new value equals the live value).", "unchanged", "changed"),
  howToPass: "The new value differs from the live value it was planned against.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.content-changed", "unchanged value", "re-read the live value and re-plan")
};
var seoNoLargeRemovalCheck = {
  id: "seo.no-large-removal",
  version: 1,
  title: "No large removal of body copy",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!isContent(change)) return na("only content edits remove body copy.");
    const was = text(change.before).length;
    if (!was) return ok("Nothing was live to remove.", 0);
    const shrink = 1 - text(change.after).length / was;
    const pct = Math.round(Math.max(0, shrink) * 1e3) / 10;
    if (shrink <= SEO_CHANGE_LIMITS.maxRemoval) return ok(`Removes ${pct}% of the post.`, pct);
    return fail(`The write would remove ${pct}% of the post (limit 5%).`, pct, 5);
  },
  howToPass: "A content edit removes at most 5% of the live post; an SEO change adds or swaps, never cuts body copy.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.no-large-removal", "removed copy", "restore the removed blocks from the live value")
};
var seoRequiredLinkCheck = {
  id: "seo.required-link",
  version: 1,
  title: "Required link is in the content",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!isContent(change)) return na("only content edits carry links.");
    if (!facts.links) return notMeasured("the links this content must contain were not given.");
    const must = (facts.links.mustLinkTo || []).filter(Boolean);
    const hrefs = new Set(seoContentLinks(change.after).flatMap((l) => [l.href, absUrl(l.href, change.url) || l.href]));
    const missing = must.filter((h) => !hrefs.has(h) && !hrefs.has(absUrl(h, change.url) || h));
    if (!missing.length) return ok(must.length ? `Links to ${must.join(", ")}.` : "No link is required.", must.length);
    return fail(`The written content does not contain the link to ${missing.join(", ")}.`, missing.join(", "), "every required link");
  },
  howToPass: "Every link the change must add is in the content to write.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.required-link", "missing link", "insert the required link on its anchor")
};
var seoNoDashesCheck = {
  id: "seo.no-dashes",
  version: 1,
  title: "No long dashes",
  group: "Brand voice",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!COPY_KINDS.has(change.kind)) return na("this change writes no copy.");
    const added = countOf(change.after, DASH) - (isContent(change) ? countOf(change.before, DASH) : 0);
    return added > 0 ? fail(`Uses ${added} long dash${added > 1 ? "es" : ""}: use a comma, period or "and" instead.`, added, 0, "channel-or-brand-rule") : ok();
  },
  howToPass: 'The new copy has no long dashes; it uses a comma, a period or "and".',
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.no-dashes", "dashes", "replace each long dash with a comma")
};
var seoNoPlaceholderCheck = {
  id: "seo.no-placeholder",
  version: 1,
  title: "No placeholder text",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (change.kind === "code_change") return na("a code change is checked by its pull request.");
    const hits = introducedPlaceholders(isContent(change) ? change.before : "", change.after);
    return hits.length ? fail(`Has a placeholder (${hits.slice(0, 3).join(", ")}): write the real text.`, hits.length, 0) : ok();
  },
  howToPass: "The change is real text, with no square-bracket notes, filler text, TODO marks or merge tags.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.no-placeholder", "placeholder", "drop the placeholder and the sentence it sits in")
};
var seoTitleLengthCheck = {
  id: "seo.title-length",
  version: 1,
  title: "Title length",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!isTitle(change)) return na("only a page title change.");
    const n = text(change.after).trim().length;
    const { titleMin: lo, titleMax: hi } = SEO_CHANGE_LIMITS;
    return n >= lo && n <= hi ? ok(`${n} characters.`, n) : fail(`title is ${n} characters: keep it ${lo} to ${hi}`, n, `${lo} to ${hi}`);
  },
  howToPass: `A page title is ${SEO_CHANGE_LIMITS.titleMin} to ${SEO_CHANGE_LIMITS.titleMax} characters.`,
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.title-length", "title length", "cut the title at a word to 60 characters")
};
var seoMetaLengthCheck = {
  id: "seo.meta-length",
  version: 1,
  title: "Meta description length",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!isMetaDescription(change)) return na("only a meta description change.");
    const n = text(change.after).trim().length;
    const { metaMin: lo, metaMax: hi } = SEO_CHANGE_LIMITS;
    return n >= lo && n <= hi ? ok(`${n} characters.`, n) : fail(`description is ${n} characters: keep it ${lo} to ${hi}`, n, `${lo} to ${hi}`);
  },
  howToPass: `A meta description is ${SEO_CHANGE_LIMITS.metaMin} to ${SEO_CHANGE_LIMITS.metaMax} characters.`,
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.meta-length", "description length", "cut the description at a word to 160 characters")
};
var seoTitleUniqueCheck = {
  id: "seo.title-unique",
  version: 1,
  title: "Title is unique on the site",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!isTitle(change)) return na("only a page title change.");
    if (!facts.siteTitles) return notMeasured("the site's other page titles (crawl) were not loaded.");
    const mine = seoPageKey(change.url);
    const t = normTitle(change.after);
    const dup = facts.siteTitles.filter((p) => seoPageKey(p.url) !== mine && normTitle(p.title) === t).map((p) => p.url);
    if (!dup.length) return ok(`Unique among ${facts.siteTitles.length} titles.`, 0);
    return fail(`The title is already used by ${dup.slice(0, 3).join(", ")}.`, dup.length, 0);
  },
  howToPass: "The new title is used by no other page on the site, and by no other change in the same batch.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.title-unique", "duplicate title", "append the page's own heading to the title")
};
var seoCanonicalValidCheck = {
  id: "seo.canonical-valid",
  version: 1,
  title: "Canonical resolves on the same host",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (change.kind !== "canonical") return na("only a canonical change.");
    const target = absUrl(text(change.after).trim(), change.url);
    if (!target || !/^https?:\/\//i.test(text(change.after).trim())) return fail(`The canonical "${text(change.after).trim()}" is not an absolute URL.`, text(change.after).trim(), "absolute URL");
    if (hostOf(target) !== hostOf(change.url)) return fail(`The canonical points to another host (${hostOf(target)}, page is on ${hostOf(change.url)}).`, hostOf(target), hostOf(change.url), "channel-or-brand-rule");
    const f = fetchFor(facts.fetches, target);
    if (!f) return notMeasured(`${target} was not fetched.`);
    if (f.status >= 300 && f.status < 400) return fail(`The canonical ${target} is a redirect (${f.status}${f.location ? ` to ${f.location}` : ""}).`, f.status, 200);
    if (f.status !== 200) return fail(`The canonical ${target} answers ${f.status}.`, f.status, 200);
    return ok(`${target} answers 200 on the same host.`, 200);
  },
  howToPass: "The canonical is an absolute URL on the same host that answers 200 itself (not a redirect).",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.canonical-valid", "canonical", "set the canonical to the page's own final URL")
};
var seoH1SingleCheck = {
  id: "seo.h1-single",
  version: 1,
  title: "One H1 on the page",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (change.kind === "h1") {
      if (!facts.page) return notMeasured("the live page's H1 count (crawl) was not loaded.");
      if (!text(change.after).trim()) return fail("The new H1 is empty.", 0, 1);
      const n2 = Math.max(1, facts.page.h1Count);
      return n2 === 1 ? ok("One H1.", 1) : fail(`The page has ${n2} H1s; replacing one leaves ${n2}.`, n2, 1);
    }
    if (change.kind !== "content_refresh") return na("only an H1 or content change.");
    if (!facts.page) return notMeasured("whether the template prints its own H1 (crawl) was not loaded.");
    const n = countH1(change.after) + (facts.page.templateH1 ? 1 : 0);
    if (n === 1) return ok("One H1.", 1);
    return fail(n === 0 ? "The page would have no H1." : `The page would have ${n} H1s.`, n, 1);
  },
  howToPass: "After the change the page has exactly one H1 (the template H1 plus any in the body).",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.h1-single", "H1", "demote every extra H1 to an H2")
};
var SEO_SCHEMA_REQUIRED_PROPS = {
  Organization: ["name", "url"],
  LocalBusiness: ["name", "address"],
  ProfessionalService: ["name", "address"],
  Store: ["name", "address"],
  WebSite: ["name", "url"],
  WebPage: ["name"],
  AboutPage: ["name"],
  ContactPage: ["name"],
  Article: ["headline"],
  BlogPosting: ["headline"],
  NewsArticle: ["headline"],
  FAQPage: ["mainEntity"],
  Question: ["name", "acceptedAnswer"],
  Answer: ["text"],
  BreadcrumbList: ["itemListElement"],
  ListItem: ["position"],
  Product: ["name"],
  Service: ["name"],
  HowTo: ["name", "step"],
  HowToStep: ["text"],
  Person: ["name"],
  Event: ["name", "startDate", "location"],
  Offer: ["price"],
  AggregateRating: ["ratingValue"],
  Review: ["reviewRating", "author"],
  Rating: ["ratingValue"],
  PostalAddress: ["addressLocality"],
  ImageObject: ["url"],
  VideoObject: ["name", "thumbnailUrl", "uploadDate"],
  SoftwareApplication: ["name"]
};
function schemaNodes(value, out = []) {
  if (Array.isArray(value)) for (const v of value) schemaNodes(v, out);
  else if (value && typeof value === "object") {
    const node = value;
    if ("@type" in node) out.push(node);
    for (const [k, v] of Object.entries(node)) if (k !== "@context") schemaNodes(v, out);
  }
  return out;
}
var typesOf = (n) => (Array.isArray(n["@type"]) ? n["@type"] : [n["@type"]]).map((t) => String(t != null ? t : ""));
function schemaClaims(schema) {
  const out = [];
  for (const n of schemaNodes(schema)) {
    const types = typesOf(n);
    if (types.includes("AggregateRating") || types.includes("Rating")) {
      for (const k of ["ratingValue", "reviewCount", "ratingCount"]) if (n[k] != null && n[k] !== "") out.push({ path: `${types[0]}.${k}`, claim: { kind: "number", text: String(n[k]) } });
    }
    if (types.includes("Offer") || types.includes("AggregateOffer")) {
      for (const k of ["price", "lowPrice", "highPrice"]) if (n[k] != null && n[k] !== "") out.push({ path: `${types[0]}.${k}`, claim: { kind: "number", text: String(n[k]) } });
    }
    if (types.includes("Review") && typeof n.reviewBody === "string" && n.reviewBody.trim()) out.push({ path: "Review.reviewBody", claim: { kind: "quote", text: n.reviewBody.trim() } });
  }
  return out;
}
var seoSchemaValidCheck = {
  id: "seo.schema-valid",
  version: 1,
  title: "Schema is valid and claims only kit facts",
  group: "Compliance",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (change.kind !== "schema") return na("only a schema change.");
    let parsed;
    try {
      parsed = JSON.parse(text(change.after).replace(/^\s*<script[^>]*>|<\/script>\s*$/gi, ""));
    } catch (err) {
      return fail(`The schema is not valid JSON (${err instanceof Error ? err.message.slice(0, 80) : "parse error"}).`, "invalid JSON", "JSON-LD");
    }
    const nodes = schemaNodes(parsed);
    if (!nodes.length) return fail("The schema has no @type.", 0, "a known @type");
    const problems = [];
    for (const n of nodes) {
      const types = typesOf(n);
      const known = types.filter((t) => SEO_SCHEMA_REQUIRED_PROPS[t]);
      if (!known.length) {
        problems.push(`unknown @type ${types.join("/") || "(empty)"}`);
        continue;
      }
      for (const t of known) for (const p of SEO_SCHEMA_REQUIRED_PROPS[t]) if (n[p] == null || n[p] === "" || Array.isArray(n[p]) && !n[p].length) problems.push(`${t} needs ${p}`);
    }
    if (problems.length) return fail(`The schema is incomplete: ${problems.slice(0, 5).join("; ")}.`, problems.length, 0);
    const claims = schemaClaims(parsed);
    if (!claims.length) return ok(`${nodes.length} schema node(s), no rating, price or review claim.`, 0);
    const approved = kitApprovedFacts(facts.kit);
    if (!facts.kit || !approved.length) return notMeasured(`the schema claims ${claims.map((c) => c.path).join(", ")}, and the brand kit's proof and offers were not loaded (or are empty).`);
    const bad = claims.filter((c) => !claimSourced(c.claim, approved));
    if (!bad.length) return ok(`All ${claims.length} rating, price and review claim(s) come from the kit.`, 0);
    return fail(`The schema claims ${bad.map((c) => `${c.path} ${c.claim.text}`).join(", ")}, which the brand kit's proof and offers do not list.`, bad.length, 0, "source-material");
  },
  howToPass: "The schema parses, every node has a known type with its required properties, and every rating, review count, price or review quote is word for word in the brand kit's proof or offers.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.schema-valid", "schema", "drop unsourced ratings, reviews and prices and fill required properties from the page")
};
var seoLinksResolveCheck = {
  id: "seo.links-resolve",
  version: 1,
  title: "Every link resolves (200, no redirect)",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    var _a;
    if (!isContent(change) && change.kind !== "redirect") return na("this change adds no link.");
    const hrefs = change.kind === "redirect" ? [text(change.after).trim()] : seoContentLinks(change.after).map((l) => l.href).filter((h) => !SKIP_HREF.test(h));
    const banned = new Set((((_a = facts.links) == null ? void 0 : _a.mustNotLinkTo) || []).map((h) => absUrl(h, change.url) || h));
    const problems = [];
    const missing = [];
    for (const h of [...new Set(hrefs)]) {
      const u = absUrl(h, change.url);
      if (!u) {
        problems.push(`${h} is not a web URL`);
        continue;
      }
      if (banned.has(u) || banned.has(u.endsWith("/") ? u.slice(0, -1) : `${u}/`)) {
        problems.push(`${u} is on the must-not-link list`);
        continue;
      }
      const f = fetchFor(facts.fetches, u);
      if (!f) missing.push(u);
      else if (f.status >= 300 && f.status < 400) problems.push(`${u} redirects (${f.status}${f.location ? ` to ${f.location}` : ""})`);
      else if (f.status !== 200) problems.push(`${u} answers ${f.status}`);
    }
    if (problems.length) return fail(`${problems.slice(0, 5).join("; ")}.`, problems.length, 0);
    if (missing.length) return notMeasured(`${missing.slice(0, 5).join(", ")} ${missing.length === 1 ? "was" : "were"} not fetched.`);
    return ok(`${hrefs.length} link(s) answer 200 with no redirect.`, 0);
  },
  howToPass: "Every link in the new content (and a redirect target) answers 200 itself, with no redirect, and none is on the must-not-link list.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.links-resolve", "links", "point each redirecting link at its final URL and unlink the rest")
};
var seoNoCannibalizationCheck = {
  id: "seo.no-cannibalization",
  version: 1,
  title: "No keyword cannibalization",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!(isTitle(change) || change.kind === "h1" || isContent(change))) return na("this change targets no query.");
    if (!facts.gsc) return notMeasured("the Search Console query and page rows were not loaded.");
    const hits = detectCannibalization([...facts.gsc.rows]);
    const byQuery = new Map(hits.map((h) => [normClaimText(h.query), h]));
    const problems = [];
    const q = normClaimText(facts.primaryQuery || "");
    if (q && (isTitle(change) || change.kind === "h1" || change.kind === "content_refresh")) {
      const hit = byQuery.get(q);
      if (hit && seoPageKey(hit.pages[0].url) !== seoPageKey(change.url)) problems.push(`"${facts.primaryQuery}" belongs to ${hit.pages[0].url}, which ranks above this page for it`);
    }
    if (isContent(change)) {
      const was = new Set(seoContentLinks(change.before).map((l) => `${l.href}|${normClaimText(l.anchor)}`));
      for (const l of seoContentLinks(change.after)) {
        if (was.has(`${l.href}|${normClaimText(l.anchor)}`)) continue;
        const hit = byQuery.get(normClaimText(l.anchor));
        const target = absUrl(l.href, change.url);
        if (hit && target && seoPageKey(hit.pages[0].url) !== seoPageKey(target)) problems.push(`the anchor "${l.anchor}" points to ${target}, but ${hit.pages[0].url} owns that query`);
      }
    }
    if (!q && !isContent(change)) return notMeasured("the change names no primary query.");
    if (problems.length) return fail(`${problems.slice(0, 4).join("; ")}.`, problems.length, 0);
    return ok("No other page owns the targeted queries.", 0);
  },
  howToPass: "The query the change targets (and every new link anchor) is not one another page on the site already ranks for ahead of it.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.no-cannibalization", "targeted query", "retarget the change to the page's own top query")
};
var seoKeywordIntentCheck = {
  id: "seo.keyword-intent",
  version: 1,
  title: "Targets a real Search Console query",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!(change.kind === "meta" || change.kind === "h1" || isContent(change))) return na("this change targets no query.");
    if (!facts.gsc) return notMeasured("the Search Console query and page rows were not loaded.");
    const problems = [];
    if (change.kind !== "internal_link") {
      const q = String(facts.primaryQuery || "").trim();
      if (!q) return notMeasured("the change names no primary query.");
      if (!queriesForPage(facts.gsc.rows, change.url).has(normClaimText(q))) problems.push(`"${q}" is not a Search Console query for ${change.url}`);
    }
    if (isContent(change)) {
      const was = new Set(seoContentLinks(change.before).map((l) => `${l.href}|${normClaimText(l.anchor)}`));
      const added = seoContentLinks(change.after).filter((l) => !SKIP_HREF.test(l.href) && !was.has(`${l.href}|${normClaimText(l.anchor)}`));
      for (const l of added) {
        const target = absUrl(l.href, change.url);
        if (!target || hostOf(target) !== hostOf(change.url)) continue;
        if (!queriesForPage(facts.gsc.rows, target).has(normClaimText(l.anchor))) problems.push(`the anchor "${l.anchor}" is not a Search Console query for ${target}`);
      }
      if (change.kind === "internal_link" && !added.length) return fail("The internal link change adds no link.", 0, 1);
    }
    if (problems.length) return fail(`${problems.slice(0, 4).join("; ")}.`, problems.length, 0);
    return ok("The primary query and every new anchor are real Search Console queries.", 0);
  },
  howToPass: "The primary query is one the page really gets in Search Console, and every new internal link's anchor is a real query for the page it links to.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.keyword-intent", "query and anchors", "swap each anchor for the target page's top Search Console query")
};
var seoFactsSourcedCheck = {
  id: "seo.facts-sourced",
  version: 1,
  title: "Numbers, quotes and offers come from the brand kit",
  group: "Compliance",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!(COPY_KINDS.has(change.kind) || change.kind === "schema")) return na("this change writes no copy.");
    if (!facts.kit) return notMeasured("the brand kit's approved proof and offers were not loaded.");
    const approved = kitApprovedFacts(facts.kit);
    if (change.kind === "content_refresh" && !approved.length) return notMeasured("the brand kit lists no proof and no offers, so the refresh has no sourced fact to add.");
    const claims = change.kind === "schema" ? [] : introducedClaims(change.before, change.after);
    if (!claims.length) return ok("Adds no number, quote or offer.", 0);
    if (!approved.length) return notMeasured(`the brand kit lists no proof and no offers, so ${claims.length} number(s), quote(s) or offer(s) cannot be sourced (${claims.slice(0, 4).map((c) => `"${c.text}"`).join(", ")}).`);
    const unsourced = claims.filter((c) => !claimSourced(c, approved));
    if (!unsourced.length) return ok(`All ${claims.length} number(s), quote(s) and offer(s) come from the kit.`, 0);
    return fail(
      `Adds ${unsourced.length} number(s), quote(s) or offer(s) not in the brand kit's proof or offers: ${unsourced.slice(0, 8).map((c) => `"${c.text}"`).join(", ")}. Never invent stats, quotes or offers.`,
      unsourced.length,
      0
    );
  },
  howToPass: "Every number, statistic, quote and offer the change adds is word for word in the brand kit's approved proof or offers (a year or a step label is not a claim).",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.facts-sourced", "unsourced facts", "drop every sentence with an unsourced number, quote or offer")
};
var seoReadabilityCheck = {
  id: "seo.readability",
  version: 1,
  title: "Reads easily",
  group: "Brand voice",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!(isMetaDescription(change) || change.kind === "content_refresh")) return na("only a description or content change.");
    const added = change.kind === "content_refresh" ? addedText(change.before, change.after) : plainText(change.after);
    const list = sentences(added);
    if (!list.length) return na("the change adds no sentences.");
    const words = list.map(wordCount);
    const avg = Math.round(words.reduce((a, b) => a + b, 0) / list.length * 10) / 10;
    const longest = Math.max(...words);
    const { maxAvgSentenceWords: maxAvg, maxSentenceWords: maxOne } = SEO_CHANGE_LIMITS;
    if (avg > maxAvg) return fail(`Sentences average ${avg} words (limit ${maxAvg}).`, avg, maxAvg, "channel-or-brand-rule");
    if (longest > maxOne) return fail(`One sentence runs ${longest} words (limit ${maxOne}).`, longest, maxOne, "channel-or-brand-rule");
    return ok(`Sentences average ${avg} words; the longest is ${longest}.`, avg);
  },
  howToPass: `The new copy's sentences average ${SEO_CHANGE_LIMITS.maxAvgSentenceWords} words or fewer and none runs past ${SEO_CHANGE_LIMITS.maxSentenceWords} words.`,
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.readability", "long sentences", 'split long sentences at a comma or "and"')
};
function renderedHas(change, html) {
  var _a, _b, _c, _d, _e, _f;
  const page = decodeEntities(html);
  const want = decodeEntities(text(change.after)).trim();
  const norm2 = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
  if (isTitle(change)) return norm2(((_a = page.match(/<title[^>]*>([\s\S]*?)<\/title>/i)) == null ? void 0 : _a[1]) || "") === norm2(want);
  if (isMetaDescription(change)) {
    const m = ((_b = page.match(/<meta[^>]+name=["']description["'][^>]*>/i)) == null ? void 0 : _b[0]) || "";
    return norm2(((_c = m.match(/content=["']([^"']*)["']/i)) == null ? void 0 : _c[1]) || "") === norm2(want);
  }
  if (change.kind === "h1") return [...page.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].some((m) => norm2(m[1].replace(/<[^>]+>/g, "")) === norm2(want));
  if (change.kind === "canonical") return norm2(((_f = (_e = (_d = page.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)) == null ? void 0 : _d[0]) == null ? void 0 : _e.match(/href=["']([^"']+)["']/i)) == null ? void 0 : _f[1]) || "") === norm2(want);
  if (change.kind === "schema") {
    try {
      const types = new Set(schemaNodes(JSON.parse(want)).flatMap(typesOf));
      const blocks = [...page.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].flatMap((m) => {
        try {
          return schemaNodes(JSON.parse(m[1])).flatMap(typesOf);
        } catch (e) {
          return [];
        }
      });
      return [...types].every((t) => blocks.includes(t));
    } catch (e) {
      return false;
    }
  }
  if (isContent(change)) {
    const added = addedText(change.before, change.after).split("\n").filter(Boolean);
    const body = norm2(plainText(page));
    return added.every((b) => body.includes(norm2(b)));
  }
  return true;
}
var seoRenderOkCheck = {
  id: "seo.render-ok",
  version: 1,
  title: "Live page renders the change",
  group: "Channel rules",
  appliesTo: POST,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    const p = facts.postApply;
    if (!p) return notMeasured("the live page was not fetched after the write.");
    if (change.kind === "redirect") {
      const target = absUrl(text(change.after).trim(), change.url);
      const loc = p.location ? absUrl(p.location, change.url) : null;
      if ((p.status === 301 || p.status === 308) && loc && target && loc === target) return ok(`${change.url} answers ${p.status} to ${target}.`, p.status);
      return fail(`${change.url} answers ${p.status}${p.location ? ` to ${p.location}` : ""}; expected a 301 to ${target}.`, p.status, 301);
    }
    if (p.status !== 200) return fail(`The live page answers ${p.status}.`, p.status, 200, "account-or-connection");
    if (!text(p.html).trim()) return fail("The live page is empty.", 0, "rendered HTML", "account-or-connection");
    if (!renderedHas(change, p.html)) return fail(`The live page does not show the new ${change.field}.`, "missing", "the written value", "account-or-connection");
    return ok("The live page answers 200 and shows the change.", 200);
  },
  howToPass: "After the write the live page answers 200 (a redirect answers 301 to its target) and shows the exact new value.",
  manualFix: NO_MANUAL_POST,
  ladder: postApplyLadder("seo.render-ok")
};
var seoIndexableCheck = {
  id: "seo.indexable",
  version: 1,
  title: "Live page is indexable",
  group: "Channel rules",
  appliesTo: POST,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    var _a, _b, _c;
    if (change.kind === "redirect") return na("a redirected URL is not meant to be indexed.");
    const p = facts.postApply;
    if (!p) return notMeasured("the live page was not fetched after the write.");
    if (typeof p.robotsAllowed !== "boolean") return notMeasured("robots.txt was not read.");
    const problems = [];
    if (p.status !== 200) problems.push(`answers ${p.status}`);
    if (!p.robotsAllowed) problems.push("robots.txt blocks it");
    if (/noindex|\bnone\b/i.test(text(p.xRobotsTag))) problems.push(`X-Robots-Tag: ${p.xRobotsTag}`);
    for (const m of text(p.html).matchAll(/<meta[^>]+name=["'](?:robots|googlebot)["'][^>]*>/gi)) if (/noindex|\bnone\b/i.test(m[0])) problems.push("meta robots noindex");
    const canonical = (_c = (_b = (_a = text(p.html).match(/<link[^>]+rel=["']canonical["'][^>]*>/i)) == null ? void 0 : _a[0]) == null ? void 0 : _b.match(/href=["']([^"']+)["']/i)) == null ? void 0 : _c[1];
    const expect = change.kind === "canonical" ? absUrl(text(change.after).trim(), change.url) : change.url;
    if (canonical && expect && seoPageKey(absUrl(canonical, change.url) || canonical) !== seoPageKey(expect)) problems.push(`canonical points to ${canonical}`);
    if (problems.length) return fail(`The live page is not indexable: ${problems.join("; ")}.`, problems.length, 0, "account-or-connection");
    return ok("200, crawlable, no noindex, canonical to itself.", 0);
  },
  howToPass: "After the write the page answers 200, robots.txt allows it, nothing sets noindex and its canonical points to itself.",
  manualFix: NO_MANUAL_POST,
  ladder: postApplyLadder("seo.indexable")
};
var SEO_PREFLIGHT_CHECKS = [
  seoContentNotEmptyCheck,
  seoContentChangedCheck,
  seoNoLargeRemovalCheck,
  seoRequiredLinkCheck,
  seoNoDashesCheck,
  seoNoPlaceholderCheck,
  seoTitleLengthCheck,
  seoMetaLengthCheck,
  seoTitleUniqueCheck,
  seoCanonicalValidCheck,
  seoH1SingleCheck,
  seoSchemaValidCheck,
  seoLinksResolveCheck,
  seoNoCannibalizationCheck,
  seoKeywordIntentCheck,
  seoFactsSourcedCheck,
  seoReadabilityCheck,
  seoRenderOkCheck,
  seoIndexableCheck
];
var registry = null;
function seoPreflightRegistry() {
  registry != null ? registry : registry = createPreflightRegistry(SEO_PREFLIGHT_CHECKS);
  return registry;
}
var seoStageRequiresFacts = (stage) => stage !== "draft";
function cutAtWord(s, max) {
  if (s.length <= max) return s;
  const cut2 = s.slice(0, max + 1);
  const at = cut2.lastIndexOf(" ");
  return (at > max * 0.5 ? cut2.slice(0, at) : s.slice(0, max)).replace(/[\s,;:\-|/]+$/, "").trim();
}
function seoCodeRepair(input, failing) {
  var _a, _b;
  const c = __spreadValues({}, input.change);
  const f = input.facts;
  const applied = [];
  const red = new Set(failing);
  let after = text(c.after);
  if (red.has("seo.no-dashes")) {
    after = after.replace(/\s*[—–]\s*/g, ", ");
    applied.push("Long dashes replaced with commas");
  }
  if (red.has("seo.no-placeholder")) {
    const hits = new Set(introducedPlaceholders(isContent(c) ? c.before : "", after));
    for (const h of hits) after = after.split(h).join("");
    after = after.replace(/[ \t]{2,}/g, " ").trim();
    applied.push("Placeholders dropped");
  }
  if (red.has("seo.title-length") && isTitle(c) && after.length > SEO_CHANGE_LIMITS.titleMax) {
    after = cutAtWord(after, SEO_CHANGE_LIMITS.titleMax);
    applied.push(`Title cut at a word to ${SEO_CHANGE_LIMITS.titleMax} characters`);
  }
  if (red.has("seo.meta-length") && isMetaDescription(c) && after.length > SEO_CHANGE_LIMITS.metaMax) {
    after = cutAtWord(after, SEO_CHANGE_LIMITS.metaMax);
    applied.push(`Description cut at a word to ${SEO_CHANGE_LIMITS.metaMax} characters`);
  }
  if (red.has("seo.h1-single") && c.kind === "content_refresh") {
    let keep = ((_a = f.page) == null ? void 0 : _a.templateH1) ? 0 : 1;
    after = after.replace(/<h1(\b[^>]*)>([\s\S]*?)<\/h1>/gi, (m, attrs, inner) => keep-- > 0 ? m : `<h2${attrs}>${inner}</h2>`);
    after = after.replace(/^([ \t]{0,3})#(?!#)([ \t]+\S)/gm, (m, sp, rest) => keep-- > 0 ? m : `${sp}##${rest}`);
    applied.push("Extra H1s demoted to H2");
  }
  if (red.has("seo.facts-sourced") && c.kind !== "schema") {
    const approved = kitApprovedFacts(f.kit);
    const bad = introducedClaims(c.before, after).filter((cl) => !approved.length || !claimSourced(cl, approved));
    if (bad.length) {
      const had = new Set(sentences(plainText(c.before)).map((s) => s.toLowerCase()));
      after = after.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => had.has(s.trim().toLowerCase()) || !bad.some((b) => s.toLowerCase().includes(b.text.toLowerCase()))).join(" ");
      applied.push("Sentences with unsourced numbers, quotes or offers dropped");
    }
  }
  if ((red.has("seo.links-resolve") || red.has("seo.keyword-intent") || red.has("seo.no-cannibalization")) && isContent(c)) {
    const banned = new Set((((_b = f.links) == null ? void 0 : _b.mustNotLinkTo) || []).map((h) => absUrl(h, c.url) || h));
    const bad = (href) => {
      const u = absUrl(href, c.url);
      if (!u) return false;
      const ft = fetchFor(f.fetches, u);
      return banned.has(u) || Boolean(ft && ft.status !== 200);
    };
    after = after.replace(/<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (m, href, inner) => bad(href) ? inner : m);
    after = after.replace(new RegExp("(?<!!)\\[([^\\]]*)\\]\\(\\s*<?([^)\\s>]+)>?\\s*\\)", "g"), (m, anchor, href) => bad(href) ? anchor : m);
    applied.push("Redirecting, broken and must-not links unlinked");
  }
  if (red.has("seo.schema-valid") && c.kind === "schema") {
    try {
      const approved = kitApprovedFacts(f.kit);
      const strip = (v) => {
        if (Array.isArray(v)) return v.map(strip);
        if (!v || typeof v !== "object") return v;
        const out = {};
        for (const [k, val] of Object.entries(v)) {
          if ((k === "aggregateRating" || k === "review" || k === "offers") && schemaClaims(val).some((cl) => !approved.length || !claimSourced(cl.claim, approved))) continue;
          out[k] = strip(val);
        }
        return out;
      };
      after = JSON.stringify(strip(JSON.parse(after)));
      applied.push("Unsourced ratings, reviews and prices removed from the schema");
    } catch (e) {
    }
  }
  return { change: __spreadProps(__spreadValues({}, c), { after }), applied };
}
function seoSystemFixCards(change, failures) {
  return failures.map((f) => ({
    marker: `seo-preflight:${change.siteId}:${f.checkId}`,
    checkId: f.checkId,
    title: `SEO preflight: "${f.title}" still fails after 3 automatic fixes`,
    body: [
      `Change: ${change.kind} ${change.field} on ${change.url} (version ${seoChangeVersionHash(change).slice(0, 12)}).`,
      `Why: ${f.reason}`,
      "The change is held and re-plans after the fix ships. No manual step: fix the planner, writer or check in code."
    ].join("\n")
  }));
}
async function preflightSeoChange(opts) {
  var _a;
  const regenerate = opts.regenerate ? async (directives, failures, ctx) => {
    const code = directives.filter((d2) => d2.set.repair === "code");
    if (code.length && code.length === directives.length) {
      const fixed = seoCodeRepair(ctx.input, code.map((d2) => String(d2.set.check)));
      return { input: __spreadProps(__spreadValues({}, ctx.input), { change: fixed.change }) };
    }
    return opts.regenerate(directives, failures, ctx);
  } : void 0;
  const { record, input } = await runPreflightWithRetries({
    registry: seoPreflightRegistry(),
    input: opts.input,
    target: seoPreflightTarget(opts.stage),
    fingerprint: (i) => seoChangeVersionHash(i.change),
    regenerate,
    requireFacts: seoStageRequiresFacts(opts.stage),
    previous: opts.previous,
    now: opts.now,
    cause: { desk: "seo", generator: { fn: "seo-change", pkg: "@hskrg/seo" }, inputs: (i) => ({ kind: i.change.kind, field: i.change.field, url: i.change.url }) }
  });
  const last = record.attempts[record.attempts.length - 1];
  const systemFix = record.status === "passed" ? [] : seoSystemFixCards(input.change, (_a = last == null ? void 0 : last.failures) != null ? _a : []);
  return { record, input, systemFix };
}
function seoPreflightPassedFor(record, change, stage) {
  if (!record || record.status !== "passed" || record.fingerprint !== seoChangeVersionHash(change)) return false;
  const target = seoPreflightTarget(stage);
  const required = seoPreflightRegistry().forTarget(target.kind, target.channel).filter((c) => c.required).map((c) => c.id);
  const passed = new Set(record.requiredPassed || []);
  return required.every((id) => passed.has(id));
}

// src/final-qa.ts
var SEO_FINAL_QA_PROMPT_VERSION = "seo-final-qa/v1";
var SEO_FINAL_QA_MODEL = GEMINI_QA_DEFAULT_MODEL;
var SEO_FINAL_QA_CHECKS = ["qa.matches-intent", "qa.reads-naturally", "qa.no-invented-claims", "qa.correct-brand", "qa.no-wrong-branding", "qa.renders", "qa.snippet-fit"];
var SEO_POST_APPLY_QA_CHECKS = ["qa.live-matches-staged", "qa.renders"];
var SEO_QA_VIEWPORTS = [
  { name: "1280", width: 1280, height: 800 },
  { name: "1440", width: 1440, height: 900 },
  { name: "1920", width: 1920, height: 1080 },
  { name: "mobile", width: 390, height: 844, mobile: true }
];
function seoAfterTarget(lane, src) {
  const url = (u) => u && /^https?:\/\//i.test(u.trim()) ? u.trim() : "";
  if (lane === "staging") return url(src.stagingUrl) ? { kind: "url", url: url(src.stagingUrl) } : null;
  if (lane === "pr") return url(src.previewUrl) ? { kind: "url", url: url(src.previewUrl) } : null;
  return src.templateHtml && String(src.templateHtml).trim() && url(src.baseUrl) ? { kind: "html", html: String(src.templateHtml), baseUrl: url(src.baseUrl) } : null;
}
function missingSeoViewports(shots, viewports = SEO_QA_VIEWPORTS) {
  const have = new Set((shots || []).filter((s) => s && typeof s.base64 === "string" && s.base64.trim().length > 0).map((s) => s.viewport));
  return viewports.map((v) => v.name).filter((n) => !have.has(n));
}
async function captureSeoScreenshots(shooter, target, viewports = SEO_QA_VIEWPORTS) {
  if (!shooter || !target) return [];
  try {
    const shots = await shooter.capture(target, viewports);
    return Array.isArray(shots) ? shots.filter((s) => s && typeof s.base64 === "string" && s.base64.trim()) : [];
  } catch (e) {
    return [];
  }
}
function playwrightSeoScreenshotter(o = {}) {
  return {
    async capture(target, viewports) {
      var _a, _b, _c, _d, _e, _f, _g;
      const spec = "playwright-core";
      const mod = await import(
        /* webpackIgnore: true */
        spec
      ).catch(() => null);
      if (!(mod == null ? void 0 : mod.chromium)) throw new Error("playwright-core is not installed");
      const executablePath = (_b = o.executablePath) != null ? _b : typeof process !== "undefined" ? (_a = process.env) == null ? void 0 : _a.CHROME_PATH : void 0;
      const browser = await mod.chromium.launch(__spreadValues({ headless: true }, executablePath ? { executablePath } : {}));
      try {
        const out = [];
        for (const v of viewports) {
          const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, isMobile: Boolean(v.mobile), deviceScaleFactor: 1 });
          try {
            const page = await ctx.newPage();
            if (target.kind === "url") {
              const res = await page.goto(target.url, { waitUntil: "networkidle", timeout: (_c = o.timeoutMs) != null ? _c : 45e3 });
              if (!res || res.status() >= 400) throw new Error(`HTTP ${res ? res.status() : "?"} for ${target.url.slice(0, 120)}`);
            } else {
              await page.goto(target.baseUrl, { waitUntil: "domcontentloaded", timeout: (_d = o.timeoutMs) != null ? _d : 45e3 }).catch(() => null);
              await page.setContent(target.html, { waitUntil: "networkidle", timeout: (_e = o.timeoutMs) != null ? _e : 45e3 });
            }
            await page.waitForTimeout((_f = o.settleMs) != null ? _f : 1500);
            const buf = await page.screenshot({ type: "png", fullPage: (_g = o.fullPage) != null ? _g : false });
            out.push({ viewport: v.name, mimeType: "image/png", base64: toBase64(buf) });
          } finally {
            await ctx.close().catch(() => void 0);
          }
        }
        return out;
      } finally {
        await browser.close().catch(() => void 0);
      }
    }
  };
}
function toBase64(bytes) {
  const B = globalThis.Buffer;
  if (B) return B.from(bytes).toString("base64");
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}
function seoSerpSnippet(change, live) {
  const f = String(change.field || "").toLowerCase();
  return {
    title: f === "title" || f === "seo_title" ? String(change.after || "") : String(live.title || ""),
    url: String(change.url || ""),
    meta: f === "meta_description" || f === "description" ? String(change.after || "") : String(live.meta || "")
  };
}
var SEO_PING_KINDS = /* @__PURE__ */ new Set(["indexnow", "sitemap", "ping", "sitemap_submit"]);
function seoChangeNeedsFinalQa(kind) {
  return !SEO_PING_KINDS.has(String(kind || "").toLowerCase());
}
var clip = (t, n) => {
  const s = String(t != null ? t : "");
  return s.length > n ? `${s.slice(0, n)}
[... ${s.length - n} more characters]` : s;
};
function brandLines(brand) {
  var _a, _b;
  return [
    `Brand kit: name "${brand.name}"; colors ${((_a = brand.palette) == null ? void 0 : _a.length) ? brand.palette.join(", ") : "(not given)"}; logo ${brand.logo || "(not described)"}.`,
    `These names must NEVER appear on the page (wrong brand): ${(brand.otherFleetBrands || []).join(", ") || "(none listed)"}.`,
    `The only facts the copy may state (the kit's proof and offers): ${((_b = brand.facts) == null ? void 0 : _b.length) ? brand.facts.slice(0, 40).map((f) => `"${clip(f, 200)}"`).join("; ") : "(none: any number, rating, price, quote or offer the before value does not already have is invented)"}.`
  ];
}
function mediaOrder(before, after, beforeLabel, afterLabel, viewports) {
  const pick = (shots, label) => viewports.map((v) => shots.find((s) => s.viewport === v.name)).filter((s) => Boolean(s)).map((s) => ({ label: `${label} ${s.viewport}`, mimeType: s.mimeType, data: s.base64 }));
  return [...pick(before, beforeLabel), ...pick(after, afterLabel)];
}
function seoFinalQaPrompt(input, media) {
  const c = input.change;
  const queries = input.gscQueries.slice(0, 25).map((q) => `- "${q.query}"${q.impressions !== void 0 ? ` (${q.impressions} impressions${q.position !== void 0 ? `, position ${Number(q.position).toFixed(1)}` : ""})` : ""}`);
  return [
    `You are the final quality check (${SEO_FINAL_QA_PROMPT_VERSION}) for ONE SEO change on ${c.url} for the brand "${input.brand.name}" before it is applied. It already passed every automatic check. Be strict: when unsure, fail.`,
    "",
    ...brandLines(input.brand),
    "",
    `The change: ${c.kind}, field "${c.field}", lane ${input.lane}.`,
    "BEFORE (live value):",
    '"""',
    clip(c.before, 4e3),
    '"""',
    "AFTER (value to write):",
    '"""',
    clip(c.after, 4e3),
    '"""',
    "",
    "The page's Search Console queries (what searchers typed to find it):",
    ...queries.length ? queries : ["- (none)"],
    "",
    "SERP snippet after the change:",
    `  Title: ${input.serp.title}`,
    `  URL: ${input.serp.url}`,
    `  Meta: ${input.serp.meta}`,
    "",
    `Images, in order: ${media.map((m) => m.label).join(", ")}. BEFORE = the live page now; AFTER = the page with the change.`,
    "",
    "Answer in JSON only, every key required:",
    "- matchesIntent (boolean): the AFTER copy answers what the Search Console queries are looking for, at least as well as BEFORE.",
    "- readsNaturally (boolean): the AFTER copy reads like a person wrote it (no keyword stuffing, no broken sentences, no robotic repetition).",
    "- noInventedClaims (boolean): the AFTER copy states no number, rating, price, quote, award or offer that is not in BEFORE or in the kit facts above.",
    `- correctBrand (boolean): the name, colors and logo on the AFTER page are ${input.brand.name}'s.`,
    "- noWrongBranding (boolean): none of the never-appear names, and no other company's logo or name, are on the AFTER page or in the AFTER copy.",
    '- renders (boolean): every AFTER screenshot renders cleanly at its size: layout intact; navigation not clipped or overlapping; no raw HTML, markdown or shortcodes ([...]) showing as text; no empty "No products were found" or other empty blocks; header, footer and forms present (when BEFORE had them). false when any AFTER screenshot is broken, blank or cut off.',
    "- snippetFit (boolean): the SERP title and meta read well, fit (title about 60 characters, meta about 160) without being cut mid-word, and match the page and the queries.",
    "- reasons (object): for every false key, a short reason keyed by the same name."
  ].join("\n");
}
function seoPostApplyQaPrompt(input, media) {
  return [
    `You are the post-apply check (${SEO_FINAL_QA_PROMPT_VERSION}) for ONE SEO change on ${input.change.url} for the brand "${input.brand.name}". The change was written to the live site. Be strict: when unsure, fail.`,
    "",
    `The change: ${input.change.kind}, field "${input.change.field}".`,
    `Images, in order: ${media.map((m) => m.label).join(", ")}. APPROVED = the after page that was approved before the write; LIVE = the live page now.`,
    "",
    "Answer in JSON only, every key required:",
    "- liveMatchesStaged (boolean): at every size, the LIVE page shows the same content and layout as the APPROVED page (dynamic parts like dates or rotating banners aside). false when content is missing, different, or laid out differently.",
    '- renders (boolean): every LIVE screenshot renders cleanly: layout intact; navigation not clipped; no raw HTML or shortcodes showing; no empty "No products were found" blocks; header, footer and forms present.',
    "- reasons (object): for every false key, a short reason keyed by the same name."
  ].join("\n");
}
var PRE_KEYS = {
  matchesIntent: "qa.matches-intent",
  readsNaturally: "qa.reads-naturally",
  noInventedClaims: "qa.no-invented-claims",
  correctBrand: "qa.correct-brand",
  noWrongBranding: "qa.no-wrong-branding",
  renders: "qa.renders",
  snippetFit: "qa.snippet-fit"
};
var POST_KEYS = { liveMatchesStaged: "qa.live-matches-staged", renders: "qa.renders" };
function parseSeoFinalQaAnswer(text2, variant = "pre-apply") {
  return parseModelQaBooleans(modelQaJson(text2), variant === "post-apply" ? POST_KEYS : PRE_KEYS);
}
var SEO_QA_CACHE = createModelQaCache(500);
function clearSeoFinalQaCache() {
  SEO_QA_CACHE.clear();
}
function seoResult(status, failures, model, versionHash, variant, now) {
  return __spreadProps(__spreadValues({}, modelQaResult(status === "not-run" ? "error" : status, failures, model, now)), { status, versionHash, promptVersion: SEO_FINAL_QA_PROMPT_VERSION, variant });
}
var wordHit = (text2, name) => {
  const n = name.trim();
  if (n.length < 3) return false;
  return new RegExp(`(^|[^\\p{L}\\p{N}])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}\\p{N}])`, "iu").test(text2);
};
async function askSeoModel(prompt, media, variant, deps, model) {
  var _a;
  const timeoutMs = (_a = deps.timeoutMs) != null ? _a : MODEL_QA_TIMEOUT_MS;
  let askModel;
  if (deps.ask) {
    askModel = askHookCaller(deps.ask, { prompt, media }, timeoutMs);
  } else {
    const apiKey = geminiQaApiKey(deps.apiKey);
    if (!apiKey) return { ok: false, reason: "GEMINI_API_KEY is not set on this deploy, so the SEO final QA could not run." };
    const parts = media.flatMap((m) => [{ text: m.label }, { inlineData: { mimeType: m.mimeType, data: m.data } }]);
    parts.push({ text: prompt });
    askModel = geminiGenerateCaller({ fetchImpl: deps.fetchImpl, apiKey, model, parts, timeoutMs });
  }
  return runModelQaTries(askModel, (text2) => parseSeoFinalQaAnswer(text2, variant), { tries: modelQaTries(deps.modelTries, MODEL_QA_DEFAULT_TRIES) });
}
async function runSeoFinalQa(input, deps = {}) {
  var _a;
  const model = deps.model || SEO_FINAL_QA_MODEL;
  const vh = seoChangeVersionHash(input.change);
  const r = (status, failures) => seoResult(status, failures, model, vh, "pre-apply", deps.now);
  if (!seoChangeNeedsFinalQa(input.change.kind)) return r("not-run", [{ check: "qa.preflight", reason: `${input.change.kind} is a ping or submit: preflight only, no Gemini step.` }]);
  if (!seoPreflightPassedFor(input.preflight, input.change, (_a = input.preflightStage) != null ? _a : "approve")) {
    return r("not-run", [{ check: "qa.preflight", reason: `Preflight is not all green on version ${vh.slice(0, 12)}, so the final QA does not run.` }]);
  }
  const key2 = modelQaCacheKey(vh, `${SEO_FINAL_QA_PROMPT_VERSION}|pre-apply|${input.lane}|${input.brand.name}`, input.cacheSalt);
  const hit = SEO_QA_CACHE.get(key2);
  if (hit) return hit;
  return SEO_QA_CACHE.remember(key2, await runSeoFinalQaUncached(input, deps, model, r));
}
async function runSeoFinalQaUncached(input, deps, model, r) {
  try {
    const viewports = deps.viewports || SEO_QA_VIEWPORTS;
    const missBefore = missingSeoViewports(input.before, viewports);
    const missAfter = missingSeoViewports(input.after, viewports);
    if (missBefore.length || missAfter.length) {
      return r("error", [{ check: "qa.model", reason: `Missing screenshot(s): ${[...missBefore.map((v) => `before ${v}`), ...missAfter.map((v) => `after ${v}`)].join(", ")}. The final QA cannot look without them.` }]);
    }
    if (!String(input.brand.name || "").trim()) return r("error", [{ check: "qa.correct-brand", reason: "No brand kit name was given to the SEO final QA." }]);
    const copy = `${input.change.after}
${input.serp.title}
${input.serp.meta}`;
    const wrong = (input.brand.otherFleetBrands || []).filter((n) => wordHit(copy, n) && !wordHit(`${input.change.before}`, n));
    if (wrong.length) return r("failed", [{ check: "qa.no-wrong-branding", reason: `The new copy names ${wrong.join(", ")}.` }]);
    const media = mediaOrder(input.before, input.after, "BEFORE", "AFTER", viewports);
    const got = await askSeoModel(seoFinalQaPrompt(input, media), media, "pre-apply", deps, model);
    if (got.ok) return r(got.value.length ? "failed" : "passed", got.value);
    return r("error", [{ check: "qa.model", reason: got.reason }]);
  } catch (err) {
    return r("error", [{ check: "qa.model", reason: `The SEO final QA could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}` }]);
  }
}
async function runSeoPostApplyQa(input, deps = {}) {
  const model = deps.model || SEO_FINAL_QA_MODEL;
  const vh = seoChangeVersionHash(input.change);
  const r = (status, failures) => seoResult(status, failures, model, vh, "post-apply", deps.now);
  if (!seoChangeNeedsFinalQa(input.change.kind)) return r("not-run", [{ check: "qa.preflight", reason: `${input.change.kind} is a ping or submit: preflight only, no Gemini step.` }]);
  if (!seoPreflightPassedFor(input.preflight, input.change, "post-apply")) {
    return r("not-run", [{ check: "qa.preflight", reason: `Post-apply preflight is not all green on version ${vh.slice(0, 12)}, so the post-apply QA does not run.` }]);
  }
  const key2 = modelQaCacheKey(vh, `${SEO_FINAL_QA_PROMPT_VERSION}|post-apply|${input.brand.name}`, input.cacheSalt);
  const hit = SEO_QA_CACHE.get(key2);
  if (hit) return hit;
  let out;
  try {
    const viewports = deps.viewports || SEO_QA_VIEWPORTS;
    const missA = missingSeoViewports(input.approvedAfter, viewports);
    const missL = missingSeoViewports(input.liveAfter, viewports);
    if (missA.length || missL.length) {
      out = r("error", [{ check: "qa.model", reason: `Missing screenshot(s): ${[...missA.map((v) => `approved ${v}`), ...missL.map((v) => `live ${v}`)].join(", ")}. The post-apply QA cannot look without them.` }]);
    } else {
      const media = mediaOrder(input.approvedAfter, input.liveAfter, "APPROVED", "LIVE", viewports);
      const got = await askSeoModel(seoPostApplyQaPrompt(input, media), media, "post-apply", deps, model);
      out = got.ok ? r(got.value.length ? "failed" : "passed", got.value) : r("error", [{ check: "qa.model", reason: got.reason }]);
    }
  } catch (err) {
    out = r("error", [{ check: "qa.model", reason: `The post-apply QA could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}` }]);
  }
  return SEO_QA_CACHE.remember(key2, out);
}
function coerceSeoQaResult(r, versionHash, variant = "pre-apply") {
  const x = r && typeof r === "object" ? r : {};
  if (x.status === "not-run") return { status: "not-run", failures: Array.isArray(x.failures) ? x.failures : [], model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()), versionHash: String(x.versionHash || versionHash), promptVersion: SEO_FINAL_QA_PROMPT_VERSION, variant };
  const base = coerceModelQaResult(r);
  const bound = typeof x.versionHash === "string" && x.versionHash ? x.versionHash : versionHash;
  return __spreadProps(__spreadValues({}, base), { failures: base.failures, versionHash: bound, promptVersion: SEO_FINAL_QA_PROMPT_VERSION, variant: x.variant === "post-apply" ? "post-apply" : variant });
}
function seoStoredQaFor(stored, change, variant = "pre-apply") {
  if (!stored || typeof stored !== "object") return null;
  const s = stored;
  if (s.versionHash !== seoChangeVersionHash(change) || s.promptVersion !== SEO_FINAL_QA_PROMPT_VERSION || (s.variant || "pre-apply") !== variant) return null;
  return coerceSeoQaResult(stored, s.versionHash, variant);
}
function seoQaPassedFor(stored, change, variant = "pre-apply") {
  var _a;
  if (!seoChangeNeedsFinalQa(change.kind)) return true;
  return ((_a = seoStoredQaFor(stored, change, variant)) == null ? void 0 : _a.status) === "passed";
}
function seoFinalQaDetail(r) {
  return r.failures.map((f) => `${f.check}: ${f.reason}`).join("; ").slice(0, 500) || r.status;
}
function seoQaFalsePositiveCards(r, change, o) {
  if (r.status !== "failed") return [];
  const codes = modelQaFalsePositiveCodes({ status: "failed", failures: r.failures }, o.filed, r.versionHash);
  return codes.map((qaCode) => ({
    marker: `seo-final-qa:${change.siteId}:${qaCode}`,
    qaCode,
    title: `SEO preflight false positive: Gemini final QA failed ${qaCode}`,
    body: modelQaFalsePositiveBody({
      desk: "SEO",
      itemNoun: "change",
      qaCode,
      reason: r.failures.filter((f) => f.check === qaCode).map((f) => f.reason).join("; ") || "failed",
      itemId: change.objectId,
      title: `${change.kind} ${change.field} on ${change.url}`,
      brandLabel: o.brandLabel,
      versionHash: r.versionHash,
      preflightPassed: o.preflightPassed
    })
  }));
}

// src/check-only-rerun.ts
var SEO_CHECK_ONLY_RERUN_MAX_IDS = 10;
var SEO_CHECK_ONLY_QA_DEPS = { modelTries: 1 };
function parseSeoCheckOnlyRerunBody(body) {
  if (!body || typeof body !== "object") return { ok: false, error: "Body must be JSON: { ids: string[], cacheSalt: string }." };
  const b = body;
  if (!Array.isArray(b.ids) || !b.ids.length) return { ok: false, error: "ids must be a non-empty array of SEO change ids." };
  if (b.ids.length > SEO_CHECK_ONLY_RERUN_MAX_IDS) return { ok: false, error: `At most ${SEO_CHECK_ONLY_RERUN_MAX_IDS} ids per call (got ${b.ids.length}).` };
  const ids = [];
  for (const v of b.ids) {
    const id = typeof v === "string" ? v.trim() : "";
    if (!id || id.length > 200 || !/^[\w.:-]+$/.test(id)) return { ok: false, error: "Every id must be an SEO change id (letters, digits, _ . : -)." };
    if (!ids.includes(id)) ids.push(id);
  }
  const cacheSalt = typeof b.cacheSalt === "string" ? b.cacheSalt.trim() : "";
  if (!cacheSalt || cacheSalt.length > 100) return { ok: false, error: "cacheSalt must be a non-empty string (at most 100 characters), fresh for this run." };
  return { ok: true, ids, cacheSalt };
}
async function runSeoCheckOnlyRerun(io, id, o) {
  var _a, _b;
  const cacheSalt = String(o.cacheSalt || "").trim();
  if (!cacheSalt) throw new Error("seoCheckOnlyRerun: a fresh cacheSalt is required.");
  const row = await io.load(id);
  if (!row) return { id, found: false, preflight: "not-found", preflightFailing: [], gemini: "not-run", geminiFailures: [], card: "none" };
  const base = { id, found: true, status: row.status };
  const stage = (_a = row.stage) != null ? _a : "approve";
  const vh = seoChangeVersionHash(row.change);
  const pf = await preflightSeoChange({ input: { change: row.change, facts: row.facts }, stage });
  await io.savePreflight(row, pf.record, vh);
  if (pf.record.status !== "passed") {
    const last = pf.record.attempts[pf.record.attempts.length - 1];
    const failures = (_b = last == null ? void 0 : last.failures) != null ? _b : [];
    const checks2 = failures.length ? failures.map((f) => f.checkId) : ["preflight.required-checks"];
    const sys = seoSystemFixCards(row.change, failures);
    const card2 = await io.fileCard(row, {
      marker: sys.length === 1 ? sys[0].marker : `seo-preflight:${row.change.siteId}:${[...checks2].sort().join("+")}`.slice(0, 300),
      title: sys.length === 1 ? sys[0].title : `SEO preflight: ${checks2.length} checks fail on a check-only rerun`,
      body: [`Check-only rerun (${cacheSalt}): preflight failed on ${row.change.url}.`, "", ...sys.map((s) => s.body)].join("\n").slice(0, 4e3),
      stage: "preflight",
      checks: checks2,
      versionHash: vh
    });
    return __spreadProps(__spreadValues({}, base), { preflight: "failed", preflightFailing: checks2, gemini: "not-run", geminiFailures: [], version: vh.slice(0, 12), card: card2 });
  }
  const [before, after] = [await captureSeoScreenshots(io.screenshotter, row.targets.before, SEO_QA_VIEWPORTS), await captureSeoScreenshots(io.screenshotter, row.targets.after, SEO_QA_VIEWPORTS)];
  const shotsMissing = missingSeoViewports(before, SEO_QA_VIEWPORTS).length + missingSeoViewports(after, SEO_QA_VIEWPORTS).length > 0;
  const input = { change: row.change, preflight: pf.record, preflightStage: stage, lane: row.lane, before, after, serp: row.serp, brand: row.brand, gscQueries: row.gscQueries, cacheSalt };
  let r;
  try {
    r = coerceSeoQaResult(await (io.finalQa ? io.finalQa(input, SEO_CHECK_ONLY_QA_DEPS) : runSeoFinalQa(input, SEO_CHECK_ONLY_QA_DEPS)), vh);
  } catch (err) {
    r = coerceSeoQaResult({ status: "error", failures: [{ check: "qa.model", reason: `The SEO final QA could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}` }], model: "" }, vh);
  }
  r = __spreadProps(__spreadValues({}, r), { versionHash: vh });
  await io.saveQa(row, r);
  const result = __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, base), { preflight: "passed", preflightFailing: [], gemini: r.status === "not-run" ? "not-run" : r.status, geminiFailures: r.status === "passed" ? [] : r.failures }), r.model ? { geminiModel: r.model } : {}), { version: vh.slice(0, 12) });
  if (r.status === "error") return __spreadValues(__spreadProps(__spreadValues({}, result), { card: "none" }), shotsMissing ? {} : { vendorError: true });
  if (r.status !== "failed") return __spreadProps(__spreadValues({}, result), { card: "none" });
  const cards = seoQaFalsePositiveCards(r, row.change, { brandLabel: row.brandLabel, preflightPassed: pf.record.requiredPassed || [], filed: row.filed });
  if (!cards.length) return __spreadProps(__spreadValues({}, result), { card: "already-filed" });
  const checks = [...new Set(r.failures.map((f) => f.check))];
  const card = await io.fileCard(row, {
    marker: cards.length === 1 ? cards[0].marker : `seo-final-qa:${row.change.siteId}:${checks.sort().join("+")}`.slice(0, 300),
    title: cards.length === 1 ? cards[0].title : `SEO preflight false positive: Gemini final QA failed ${checks.join(", ")}`,
    body: [`Check-only rerun (${cacheSalt}): Gemini final QA failed: ${seoFinalQaDetail(r)}`, "", ...cards.map((c) => c.body)].join("\n").slice(0, 4e3),
    stage: "gemini",
    checks,
    versionHash: vh
  });
  return __spreadProps(__spreadValues({}, result), { card });
}
async function runSeoCheckOnlyRerunBatch(ids, run, o = {}) {
  var _a;
  const results = [];
  let stoppedAfter = "";
  for (const id of ids) {
    if (stoppedAfter) {
      results.push({ id, found: false, preflight: "not-run", preflightFailing: [], gemini: "not-run", geminiFailures: [], card: "none", stopped: `vendor error on ${stoppedAfter}` });
      continue;
    }
    try {
      const out = await run(id);
      results.push(out);
      if (out.vendorError) stoppedAfter = id;
    } catch (err) {
      (_a = o.onThrow) == null ? void 0 : _a.call(o, id, err);
      results.push({ id, found: false, preflight: "not-run", preflightFailing: [], gemini: "not-run", geminiFailures: [], card: "none", vendorError: true, error: "Could not run the check-only rerun for this change." });
      stoppedAfter = id;
    }
  }
  return __spreadValues({ results }, stoppedAfter ? { stoppedAfter } : {});
}
async function handleSeoCheckOnlyRerun(body, io, o = {}) {
  const parsed = parseSeoCheckOnlyRerunBody(body);
  if (!parsed.ok) return { status: 400, body: { ok: false, error: parsed.error } };
  const { results, stoppedAfter } = await runSeoCheckOnlyRerunBatch(parsed.ids, (id) => runSeoCheckOnlyRerun(io, id, { cacheSalt: parsed.cacheSalt }), o);
  return { status: 200, body: __spreadProps(__spreadValues({ ok: true, checkOnly: true, cacheSalt: parsed.cacheSalt }, stoppedAfter ? { stoppedAfter } : {}), { results }) };
}

// src/propose.ts
var SEO_PROPOSE_PROMPT_VERSION = "seo-propose/v1";
var SEO_PROPOSE_MODEL = GEMINI_QA_DEFAULT_MODEL;
var SEO_PROPOSE_FIELDS = ["title", "meta_description", "h1"];
var isSeoProposeField = (v) => typeof v === "string" && SEO_PROPOSE_FIELDS.includes(v);
var SEO_PROPOSE_H1_MAX = 70;
var DASH2 = /[—–]/;
var PLACEHOLDER2 = /\[[^\]\n]*\](?!\()|lorem ipsum|\{\{[^}]*\}\}|\bTODO\b|\bTBD\b|\bXXX\b/i;
var norm = (s) => String(s != null ? s : "").replace(/\s+/g, " ").trim();
var clip2 = (s, n) => {
  const t = String(s != null ? s : "");
  return t.length > n ? `${t.slice(0, n)}
[... ${t.length - n} more characters]` : t;
};
var FIELD_RULE = {
  title: `the page <title>: ${SEO_CHANGE_LIMITS.titleMin} to ${SEO_CHANGE_LIMITS.titleMax} characters including any " | Brand" ending; leads with the query's words where they read naturally`,
  meta_description: `the meta description: ${SEO_CHANGE_LIMITS.metaMin} to ${SEO_CHANGE_LIMITS.metaMax} characters, one or two plain sentences that say what the page gives the searcher`,
  h1: `the page's one H1 heading: one line, at most ${SEO_PROPOSE_H1_MAX} characters, no brand ending`
};
function seoProposePrompt(input) {
  const facts = (input.brand.facts || []).filter(Boolean);
  return [
    `${SEO_PROPOSE_PROMPT_VERSION}: write ${FIELD_RULE[input.field]}.`,
    `Page: ${input.url}${input.issueId ? ` (audit issue: ${input.issueId})` : ""}.`,
    `Brand: ${input.brand.name}.`,
    `Search query to target (the page's top Search Console query): "${input.primaryQuery}".`,
    `Current ${input.field}: ${input.currentValue ? `"${norm(input.currentValue)}"` : "(none)"}.`,
    "",
    "Use ONLY what the page itself says. Do not add any number, statistic, price, rating, quote, guarantee or offer unless it is word for word in the current value or in these approved brand facts:",
    facts.length ? facts.slice(0, 30).map((f) => `- ${clip2(f, 200)}`).join("\n") : "- (none: add no number, quote or offer at all)",
    'No long dashes (use a comma, a period or "and"), no square-bracket notes, no placeholders, no emoji, no other brand names.',
    "",
    "The page:",
    `Title: ${norm(input.page.title)}`,
    input.page.h1 ? `H1: ${norm(input.page.h1)}` : "",
    input.page.metaDescription ? `Description: ${norm(input.page.metaDescription)}` : "",
    input.page.excerpt ? `Excerpt: ${norm(input.page.excerpt)}` : "",
    `Body:
${clip2(input.page.body, 6e3)}`,
    "",
    'Answer with JSON only: {"value": "<the new text>"}. If the page does not support a good one, answer {"value": ""}.'
  ].filter((l) => l !== "").join("\n");
}
function seoProposalProblems(input, draft) {
  const v = norm(draft);
  const out = [];
  if (!v) return ["the draft is empty"];
  const { titleMin, titleMax, metaMin, metaMax } = SEO_CHANGE_LIMITS;
  if (input.field === "title" && (v.length < titleMin || v.length > titleMax)) out.push(`the title is ${v.length} characters (limit ${titleMin} to ${titleMax})`);
  if (input.field === "meta_description" && (v.length < metaMin || v.length > metaMax)) out.push(`the description is ${v.length} characters (limit ${metaMin} to ${metaMax})`);
  if (input.field === "h1" && v.length > SEO_PROPOSE_H1_MAX) out.push(`the H1 is ${v.length} characters (limit ${SEO_PROPOSE_H1_MAX})`);
  if (/[\r\n]/.test(String(draft).trim())) out.push("the draft has more than one line");
  if (DASH2.test(v)) out.push("the draft uses a long dash");
  if (PLACEHOLDER2.test(v)) out.push("the draft has a placeholder");
  if (v.toLowerCase() === norm(input.currentValue).toLowerCase()) out.push("the draft equals the current value");
  if (input.field === "title") {
    const dup = (input.otherTitles || []).find((t) => norm(t).toLowerCase() === v.toLowerCase());
    if (dup) out.push(`the title is already used by another page ("${norm(dup)}")`);
  }
  const facts = (input.brand.facts || []).filter(Boolean);
  const bad = introducedClaims(input.currentValue, v).filter((c) => !facts.length || !claimSourced(c, facts));
  if (bad.length) out.push(`the draft adds ${bad.map((c) => `"${c.text}"`).join(", ")}, which the brand kit's approved facts do not list (no invented stats, quotes or offers)`);
  return out;
}
function parseSeoProposeAnswer(text2) {
  const j = modelQaJson(text2);
  if (!j || typeof j.value !== "string") return null;
  return j.value;
}
async function proposeSeoValue(input, deps = {}) {
  var _a;
  const model = deps.model || SEO_PROPOSE_MODEL;
  const at = (deps.now ? deps.now() : /* @__PURE__ */ new Date()).toISOString();
  const base = { field: input.field, model, promptVersion: SEO_PROPOSE_PROMPT_VERSION, at };
  const refuse = (stage, reason, draft2) => __spreadValues(__spreadProps(__spreadValues({ ok: false }, base), { stage, reason }), draft2 !== void 0 ? { draft: draft2 } : {});
  if (!isSeoProposeField(input.field)) return refuse("input", `${String(input.field)} is not a field the proposer writes`);
  const query = norm(input.primaryQuery);
  if (!query) return refuse("input", `${input.url} has no Search Console query to target, so no ${input.field} is proposed (not measured)`);
  if (!norm(input.page.title) && !norm(input.page.body)) return refuse("input", `${input.url} has no page text to ground a ${input.field} in`);
  if (!norm(input.brand.name)) return refuse("input", "no brand name was given to the proposer");
  const prompt = seoProposePrompt(__spreadProps(__spreadValues({}, input), { primaryQuery: query }));
  const timeoutMs = (_a = deps.timeoutMs) != null ? _a : MODEL_QA_TIMEOUT_MS;
  let ask;
  if (deps.ask) {
    ask = askHookCaller(deps.ask, { prompt, media: [] }, timeoutMs);
  } else {
    const apiKey = geminiQaApiKey(deps.apiKey);
    if (!apiKey) return refuse("model", "GEMINI_API_KEY is not set on this deploy, so no value was proposed");
    ask = geminiGenerateCaller({ fetchImpl: deps.fetchImpl, apiKey, model, parts: [{ text: prompt }], timeoutMs, maxOutputTokens: 512, errorPrefix: "The SEO proposer could not run" });
  }
  const got = await runModelQaTries(ask, parseSeoProposeAnswer, { tries: 1 });
  if (!got.ok) return refuse("model", got.reason);
  const draft = norm(got.value);
  if (!draft) return refuse("checks", `the model found nothing on ${input.url} to support a ${input.field}`, "");
  const problems = seoProposalProblems(input, draft);
  if (problems.length) return refuse("checks", problems.join("; "), draft);
  return __spreadProps(__spreadValues({ ok: true }, base), { value: draft, query });
}
function seoProposalCard(p, ctx) {
  return {
    marker: `seo-propose:${ctx.siteId}:${ctx.ticketId}:${p.field}`,
    title: `SEO proposal refused: ${p.field} for ${ctx.url}`,
    body: [
      `The proposer (${p.promptVersion}, ${p.model}) did not produce a writable ${p.field} for ${ctx.url} (stage: ${p.stage}).`,
      `Why: ${p.reason}`,
      p.draft ? `Draft: "${p.draft}"` : "",
      "Nothing was planned or written. The change re-plans when the ticket or the page changes. No manual step: fix the proposer, its inputs or the page in code."
    ].filter(Boolean).join("\n")
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SEO_CHECK_ONLY_QA_DEPS,
  SEO_CHECK_ONLY_RERUN_MAX_IDS,
  SEO_FINAL_QA_CHECKS,
  SEO_FINAL_QA_MODEL,
  SEO_FINAL_QA_PROMPT_VERSION,
  SEO_PING_KINDS,
  SEO_POST_APPLY_QA_CHECKS,
  SEO_PROPOSE_FIELDS,
  SEO_PROPOSE_H1_MAX,
  SEO_PROPOSE_MODEL,
  SEO_PROPOSE_PROMPT_VERSION,
  SEO_QA_VIEWPORTS,
  captureSeoScreenshots,
  clearSeoFinalQaCache,
  coerceSeoQaResult,
  handleSeoCheckOnlyRerun,
  isSeoProposeField,
  missingSeoViewports,
  parseSeoCheckOnlyRerunBody,
  parseSeoFinalQaAnswer,
  parseSeoProposeAnswer,
  playwrightSeoScreenshotter,
  proposeSeoValue,
  runSeoCheckOnlyRerun,
  runSeoCheckOnlyRerunBatch,
  runSeoFinalQa,
  runSeoPostApplyQa,
  seoAfterTarget,
  seoChangeNeedsFinalQa,
  seoFinalQaDetail,
  seoFinalQaPrompt,
  seoPostApplyQaPrompt,
  seoProposalCard,
  seoProposalProblems,
  seoProposePrompt,
  seoQaFalsePositiveCards,
  seoQaPassedFor,
  seoSerpSnippet,
  seoStoredQaFor
});
