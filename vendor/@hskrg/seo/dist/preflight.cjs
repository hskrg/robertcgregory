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

// src/preflight.ts
var preflight_exports = {};
__export(preflight_exports, {
  SEO_CHANGE_HASH_VERSION: () => SEO_CHANGE_HASH_VERSION,
  SEO_CHANGE_KINDS: () => SEO_CHANGE_KINDS,
  SEO_CHANGE_LIMITS: () => SEO_CHANGE_LIMITS,
  SEO_CHANGE_TARGET: () => SEO_CHANGE_TARGET,
  SEO_POST_APPLY_TARGET: () => SEO_POST_APPLY_TARGET,
  SEO_PREFLIGHT_CHECKS: () => SEO_PREFLIGHT_CHECKS,
  SEO_SCHEMA_REQUIRED_PROPS: () => SEO_SCHEMA_REQUIRED_PROPS,
  addedText: () => addedText,
  countH1: () => countH1,
  findClaims: () => findClaims,
  introducedClaims: () => introducedClaims,
  kitApprovedFacts: () => kitApprovedFacts,
  numberSourced: () => numberSourced,
  preflightSeoChange: () => preflightSeoChange,
  refreshDraftChange: () => refreshDraftChange,
  runSeoPreflight: () => runSeoPreflight,
  schemaClaims: () => schemaClaims,
  seoCanonicalValidCheck: () => seoCanonicalValidCheck,
  seoChangePayloadHash: () => seoChangePayloadHash,
  seoChangeUrlsToFetch: () => seoChangeUrlsToFetch,
  seoChangeVersionHash: () => seoChangeVersionHash,
  seoCodeRepair: () => seoCodeRepair,
  seoContentChangedCheck: () => seoContentChangedCheck,
  seoContentLinks: () => seoContentLinks,
  seoContentNotEmptyCheck: () => seoContentNotEmptyCheck,
  seoFactsSourcedCheck: () => seoFactsSourcedCheck,
  seoH1SingleCheck: () => seoH1SingleCheck,
  seoIndexableCheck: () => seoIndexableCheck,
  seoKeywordIntentCheck: () => seoKeywordIntentCheck,
  seoKitFactsFromGeneration: () => seoKitFactsFromGeneration,
  seoLinksResolveCheck: () => seoLinksResolveCheck,
  seoLiveValueHash: () => seoLiveValueHash,
  seoMetaLengthCheck: () => seoMetaLengthCheck,
  seoNoCannibalizationCheck: () => seoNoCannibalizationCheck,
  seoNoDashesCheck: () => seoNoDashesCheck,
  seoNoLargeRemovalCheck: () => seoNoLargeRemovalCheck,
  seoNoPlaceholderCheck: () => seoNoPlaceholderCheck,
  seoPreflightPassedFor: () => seoPreflightPassedFor,
  seoPreflightRegistry: () => seoPreflightRegistry,
  seoPreflightTarget: () => seoPreflightTarget,
  seoReadabilityCheck: () => seoReadabilityCheck,
  seoRenderOkCheck: () => seoRenderOkCheck,
  seoRequiredLinkCheck: () => seoRequiredLinkCheck,
  seoSchemaValidCheck: () => seoSchemaValidCheck,
  seoStageRequiresFacts: () => seoStageRequiresFacts,
  seoSystemFixCards: () => seoSystemFixCards,
  seoTitleLengthCheck: () => seoTitleLengthCheck,
  seoTitleUniqueCheck: () => seoTitleUniqueCheck,
  sha256Hex: () => sha256Hex,
  unsourcedClaims: () => unsourcedClaims
});
module.exports = __toCommonJS(preflight_exports);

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
function seoKitFactsFromGeneration(gen) {
  if (!gen) return null;
  return {
    proof: (gen.proof || []).map((p) => String(p != null ? p : "").trim()).filter(Boolean),
    offers: (gen.offers || []).filter(Boolean).map((o) => ({ label: (o == null ? void 0 : o.label) == null ? null : String(o.label), terms: (o == null ? void 0 : o.terms) == null ? null : String(o.terms) }))
  };
}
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
function unsourcedClaims(text2, approved) {
  const claims = findClaims(text2);
  return { claims, unsourced: claims.filter((c) => !claimSourced(c, approved)) };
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
var SEO_CHANGE_KINDS = ["meta", "h1", "canonical", "schema", "internal_link", "content_refresh", "redirect", "code_change"];
var SEO_CHANGE_HASH_VERSION = "seo-change-v2";
function seoChangePayloadHash(change) {
  var _a;
  return sha256Hex(JSON.stringify([change.kind, String((_a = change.after) != null ? _a : "")]));
}
function seoChangeVersionHash(change) {
  return sha256Hex(JSON.stringify([SEO_CHANGE_HASH_VERSION, change.siteId, change.objectType, change.objectId, change.field, change.liveBeforeHash, seoChangePayloadHash(change)]));
}
var seoLiveValueHash = (live) => sha256Hex(String(live != null ? live : ""));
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
function seoChangeUrlsToFetch(change) {
  const urls = /* @__PURE__ */ new Set();
  if (change.kind === "canonical" || change.kind === "redirect") {
    const u = absUrl(text(change.after).trim(), change.url);
    if (u) urls.add(u);
  }
  if (isContent(change)) {
    for (const l of seoContentLinks(change.after)) {
      if (SKIP_HREF.test(l.href)) continue;
      const u = absUrl(l.href, change.url);
      if (u) urls.add(u);
    }
  }
  return [...urls];
}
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
  const norm = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
  if (isTitle(change)) return norm(((_a = page.match(/<title[^>]*>([\s\S]*?)<\/title>/i)) == null ? void 0 : _a[1]) || "") === norm(want);
  if (isMetaDescription(change)) {
    const m = ((_b = page.match(/<meta[^>]+name=["']description["'][^>]*>/i)) == null ? void 0 : _b[0]) || "";
    return norm(((_c = m.match(/content=["']([^"']*)["']/i)) == null ? void 0 : _c[1]) || "") === norm(want);
  }
  if (change.kind === "h1") return [...page.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].some((m) => norm(m[1].replace(/<[^>]+>/g, "")) === norm(want));
  if (change.kind === "canonical") return norm(((_f = (_e = (_d = page.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)) == null ? void 0 : _d[0]) == null ? void 0 : _e.match(/href=["']([^"']+)["']/i)) == null ? void 0 : _f[1]) || "") === norm(want);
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
    const body = norm(plainText(page));
    return added.every((b) => body.includes(norm(b)));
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
function runSeoPreflight(input, stage) {
  return runPreflight(seoPreflightRegistry(), input, seoPreflightTarget(stage), { requireFacts: seoStageRequiresFacts(stage) });
}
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
function refreshDraftChange(draft, live) {
  const block = live.format === "html" ? `
<h2>${draft.question}</h2>
<p>${draft.answer}</p>` : `

## ${draft.question}

${draft.answer}`;
  return {
    siteId: live.siteId,
    url: draft.page,
    objectType: live.objectType,
    objectId: live.objectId,
    kind: "content_refresh",
    field: "content",
    before: live.content,
    after: draft.answer.trim() ? `${live.content.replace(/\s+$/, "")}${block}` : live.content,
    liveBeforeHash: seoLiveValueHash(live.content)
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SEO_CHANGE_HASH_VERSION,
  SEO_CHANGE_KINDS,
  SEO_CHANGE_LIMITS,
  SEO_CHANGE_TARGET,
  SEO_POST_APPLY_TARGET,
  SEO_PREFLIGHT_CHECKS,
  SEO_SCHEMA_REQUIRED_PROPS,
  addedText,
  countH1,
  findClaims,
  introducedClaims,
  kitApprovedFacts,
  numberSourced,
  preflightSeoChange,
  refreshDraftChange,
  runSeoPreflight,
  schemaClaims,
  seoCanonicalValidCheck,
  seoChangePayloadHash,
  seoChangeUrlsToFetch,
  seoChangeVersionHash,
  seoCodeRepair,
  seoContentChangedCheck,
  seoContentLinks,
  seoContentNotEmptyCheck,
  seoFactsSourcedCheck,
  seoH1SingleCheck,
  seoIndexableCheck,
  seoKeywordIntentCheck,
  seoKitFactsFromGeneration,
  seoLinksResolveCheck,
  seoLiveValueHash,
  seoMetaLengthCheck,
  seoNoCannibalizationCheck,
  seoNoDashesCheck,
  seoNoLargeRemovalCheck,
  seoNoPlaceholderCheck,
  seoPreflightPassedFor,
  seoPreflightRegistry,
  seoPreflightTarget,
  seoReadabilityCheck,
  seoRenderOkCheck,
  seoRequiredLinkCheck,
  seoSchemaValidCheck,
  seoStageRequiresFacts,
  seoSystemFixCards,
  seoTitleLengthCheck,
  seoTitleUniqueCheck,
  sha256Hex,
  unsourcedClaims
});
