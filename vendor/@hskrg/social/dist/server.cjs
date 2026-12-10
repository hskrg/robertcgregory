"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj3, key, value) => key in obj3 ? __defProp(obj3, key, { enumerable: true, configurable: true, writable: true, value }) : obj3[key] = value;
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
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../preflight/dist/index.js
function directivesKey(directives) {
  const one = (d2) => `${d2.kind}{${Object.keys(d2.set).sort().map((k) => `${k}=${JSON.stringify(d2.set[k])}`).join(",")}}`;
  return [...new Set(directives.map(one))].sort().join(";");
}
function assertPreflightCheck(check) {
  var _a2, _b, _c, _d, _e;
  const where = `Preflight check ${(check == null ? void 0 : check.id) || "(no id)"}`;
  if (!check || typeof check.id !== "string" || !/^[a-z0-9][a-z0-9.-]*$/.test(check.id)) throw new Error(`${where}: id must be lowercase dotted words.`);
  if (!Number.isInteger(check.version) || check.version < 1) throw new Error(`${where}: version must be a positive integer.`);
  if (!((_a2 = check.title) == null ? void 0 : _a2.trim())) throw new Error(`${where}: needs a title.`);
  if (!((_b = check.howToPass) == null ? void 0 : _b.trim())) throw new Error(`${where}: needs a plain-language howToPass.`);
  if (!((_c = check.manualFix) == null ? void 0 : _c.trim())) throw new Error(`${where}: needs a suggested manualFix.`);
  if (!((_e = (_d = check.appliesTo) == null ? void 0 : _d.kinds) == null ? void 0 : _e.length)) throw new Error(`${where}: appliesTo.kinds is empty.`);
  if (typeof check.run !== "function") throw new Error(`${where}: run is not a function.`);
  if (!Array.isArray(check.ladder) || check.ladder.length !== 3) throw new Error(`${where}: the ladder needs exactly 3 steps.`);
  const keys = check.ladder.map((s, i) => {
    var _a3, _b2;
    if (!((_a3 = s.label) == null ? void 0 : _a3.trim())) throw new Error(`${where}: ladder step ${i + 1} needs a label.`);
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
    var _a2;
    if (!((_a2 = check.appliesTo.sources) == null ? void 0 : _a2.length)) return check;
    if (!opts.sourceOf) throw new Error(`Preflight check ${check.id}: appliesTo.sources needs a registry with sourceOf.`);
    const sourceOf = opts.sourceOf;
    const run2 = check.run.bind(check);
    return __spreadProps(__spreadValues({}, check), {
      run: (input) => {
        const source = sourceOf(input);
        if (preflightSourceApplies(check, source)) return run2(input);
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
          var _a2;
          return c.appliesTo.kinds.includes(kind) && (!((_a2 = c.appliesTo.channels) == null ? void 0 : _a2.length) || ch && c.appliesTo.channels.includes(ch));
        }
      );
    }
  };
  for (const c of checks) registry2.register(c);
  return registry2;
}
function cut(text3, max) {
  return String(text3 != null ? text3 : "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[email]").slice(0, max);
}
function safeCauseInputs(raw) {
  const out = {};
  for (const [k, v] of Object.entries(raw || {})) {
    if (Object.keys(out).length >= INPUT_KEYS_MAX) break;
    const key = String(k).slice(0, 40);
    if (v === null || typeof v === "boolean") out[key] = v;
    else if (typeof v === "number") {
      if (Number.isFinite(v)) out[key] = Math.round(v * 100) / 100;
    } else if (typeof v === "string") {
      if (v.length <= 40 && !v.includes("@") && !/\d{7,}/.test(v)) out[key] = v;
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
  var _a2;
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
      const gen = typeof ctx.generator === "function" ? input !== void 0 ? ctx.generator(f.checkId, input) : null : (_a2 = ctx.generator) != null ? _a2 : null;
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
function appendPreflightCauseAttempts(record, attempts, context = {}) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  if (!attempts.length) return record;
  const causes = (record.causes || []).map(scrubCause);
  const byId = new Map(causes.map((c) => [c.checkId, c]));
  for (const a of attempts) {
    const at = a.at || (/* @__PURE__ */ new Date()).toISOString();
    const step3 = __spreadValues({
      via: a.via,
      n: a.n,
      at,
      changed: cut(a.changed, 200) || "Nothing changed.",
      passed: a.passed
    }, a.passed ? {} : __spreadValues({ measured: safeCauseMeasured((_c = (_b = a.measured) != null ? _b : (_a2 = a.failure) == null ? void 0 : _a2.measured) != null ? _c : null) }, a.reason ? { reason: cut(a.reason, 200) } : {}));
    let c = byId.get(a.checkId);
    if (!c) {
      c = __spreadProps(__spreadValues({
        checkId: a.checkId,
        version: (_d = a.version) != null ? _d : 1,
        title: cut(a.title || a.checkId, 120),
        desk: cut(context.desk || "", 40),
        brand: cut(context.brand || "", 60),
        workspace: cut(context.workspace || "", 80),
        itemId: cut(context.itemId || "", 120),
        kind: ((_e = record.target) == null ? void 0 : _e.kind) || "post-text"
      }, ((_f = record.target) == null ? void 0 : _f.channel) ? { channel: record.target.channel } : {}), {
        generator: safeGenerator(context.generator),
        inputs: safeCauseInputs(context.inputs),
        measured: safeCauseMeasured((_g = a.failure) == null ? void 0 : _g.measured),
        limit: safeCauseLimit((_h = a.failure) == null ? void 0 : _h.limit),
        reason: cut(((_i = a.failure) == null ? void 0 : _i.reason) || a.reason || "", 200),
        blocker: ((_j = a.failure) == null ? void 0 : _j.blocker) || "unknown",
        at,
        attempts: []
      });
      causes.push(c);
      byId.set(a.checkId, c);
    }
    if (!c.attempts.some((s) => stepKey(s) === stepKey(step3))) c.attempts.push(step3);
    c.attempts = capSteps(c.attempts);
  }
  return __spreadProps(__spreadValues({}, record), { causes: causes.slice(-PREFLIGHT_CAUSE_MAX) });
}
function readPreflightCauses(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((c) => Boolean(c && typeof c === "object" && typeof c.checkId === "string" && Array.isArray(c.attempts)));
}
function safePreflightText(text3, max = 500) {
  return String(text3 || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").slice(0, max);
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
  var _a2, _b, _c, _d;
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
        blocker: check.required ? (_a2 = r.blocker) != null ? _a2 : check.ladder[0].blocker : "unknown"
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
function nextDirectives(registry2, failures, n, tried, usedSteps, skip22) {
  var _a2, _b;
  for (let bump = 0; bump < PREFLIGHT_MAX_RETRIES; bump++) {
    const steps = [];
    const directives = [];
    const skipped = [];
    for (const f of failures) {
      const check = registry2.get(f.checkId);
      if (!check) continue;
      const floor = ((_a2 = usedSteps.get(f.checkId)) != null ? _a2 : 0) + 1;
      let idx = Math.max(n, floor) + bump;
      while (idx <= 3 && skip22) {
        const why = skip22(f.checkId, idx, check.ladder[idx - 1]);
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
    const key = directivesKey(directives);
    if (!tried.has(key)) return { directives, steps, key, skipped };
  }
  return null;
}
async function runPreflightWithRetries(opts) {
  var _a2, _b, _c, _d;
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
  const max = Math.min((_b = opts.maxRetries) != null ? _b : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  let input = opts.input;
  const inputs = [input];
  let run2 = await runPreflight(opts.registry, input, opts.target, { requireFacts: opts.requireFacts });
  const attempts = [{ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run2.failures }];
  const tried = /* @__PURE__ */ new Set();
  const usedSteps = /* @__PURE__ */ new Map();
  const skipped = /* @__PURE__ */ new Map();
  const skip22 = opts.regenerate && opts.supports ? (_checkId, _step, ladderStep) => {
    var _a3;
    const why = ladderStep.directives.map((d2) => opts.supports(d2, input));
    if (why.some((w) => !w)) return null;
    return { directive: ladderStep.directives[0], reason: why.map((w) => w.reason).join(" "), blocker: (_a3 = why[0].blocker) != null ? _a3 : "missing-generator-option" };
  } : void 0;
  for (let n = 1; n <= max && !run2.pass && opts.regenerate; n++) {
    const pick2 = nextDirectives(opts.registry, run2.failures, n, tried, usedSteps, skip22);
    if (!pick2) break;
    for (const s of pick2.skipped) {
      skipped.set(`${s.checkId}:${s.step}`, s);
      usedSteps.set(s.checkId, Math.max((_c = usedSteps.get(s.checkId)) != null ? _c : 0, s.step));
    }
    if (!pick2.directives.length) break;
    tried.add(pick2.key);
    for (const s of pick2.steps) usedSteps.set(s.checkId, s.step);
    const attempt = { n, at: now().toISOString(), directives: pick2.directives, steps: pick2.steps, failures: [] };
    try {
      const out = await opts.regenerate(pick2.directives, run2.failures, { attempt: n, input, steps: pick2.steps });
      input = out.input;
      if ((_d = out.unsupported) == null ? void 0 : _d.length) {
        attempt.unsupported = out.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
      }
      run2 = await runPreflight(opts.registry, input, opts.target, { requireFacts: opts.requireFacts });
    } catch (err) {
      attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
    }
    attempt.failures = run2.failures;
    attempts.push(attempt);
    inputs[n] = input;
  }
  const fingerprint = opts.fingerprint ? opts.fingerprint(input) : "";
  const record = buildPreflightRecord({
    registry: opts.registry,
    target: opts.target,
    attempts,
    checks: run2.checks,
    pass: run2.pass,
    fingerprint,
    at: now(),
    skipped: [...skipped.values()],
    requiredPassed: run2.requiredPassed,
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
  var _a2, _b, _c, _d, _e, _f;
  const check = registry2.get(last.checkId);
  const retries = [];
  for (const a of attempts) {
    if (a.n === 0) continue;
    const step3 = a.steps.find((s) => s.checkId === last.checkId);
    const stillFailing = a.failures.find((f) => f.checkId === last.checkId);
    const unsupported2 = (a.unsupported || []).filter((u) => {
      var _a3;
      return !step3 || ((_a3 = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _a3.directives.some((d2) => directivesKey([d2]) === directivesKey([u.directive])));
    });
    let blocker2 = (_a2 = stillFailing == null ? void 0 : stillFailing.blocker) != null ? _a2 : last.blocker;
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
  var _a2, _b, _c, _d, _e, _f, _g, _h;
  const last = opts.attempts[opts.attempts.length - 1];
  const review = opts.pass ? [] : last.failures.map((f) => reviewItem(opts.registry, f, opts.attempts, opts.skipped));
  const at = ((_a2 = opts.at) != null ? _a2 : /* @__PURE__ */ new Date()).toISOString();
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
function sha256Hex(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  const len = bytes.length;
  const padded = new Uint8Array(len + 9 + 63 >> 6 << 6);
  padded.set(bytes);
  padded[len] = 128;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor(len * 8 / 4294967296));
  view.setUint32(padded.length - 4, len * 8 >>> 0);
  const h = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
  const w = new Uint32Array(64);
  const rotr = (x, n) => x >>> n | x << 32 - n;
  for (let off = 0; off < padded.length; off += 64) {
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
      const t1 = hh + S1 + ch + K[i] + w[i] >>> 0;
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
  return Array.from(h, (x) => x.toString(16).padStart(8, "0")).join("");
}
function preflightHash(text3) {
  return sha256Hex(text3);
}
function readPreflightRecord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const r = raw;
  if (r.schema !== 1 || r.status !== "passed" && r.status !== "needs_review") return null;
  const arr = (v) => Array.isArray(v) ? v : [];
  const o = r.override && typeof r.override === "object" ? r.override : null;
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues({
    schema: 1,
    status: r.status,
    target: r.target && typeof r.target === "object" ? r.target : { kind: "post-text" },
    fingerprint: String(r.fingerprint || ""),
    checks: arr(r.checks).map(String),
    attempts: arr(r.attempts),
    review: arr(r.review),
    howToPass: arr(r.howToPass).map(String),
    at: String(r.at || "")
  }, Array.isArray(r.skipped) && r.skipped.length ? { skipped: r.skipped } : {}), Array.isArray(r.requiredPassed) ? { requiredPassed: r.requiredPassed.map(String) } : {}), Array.isArray(r.causes) && r.causes.length ? { causes: readPreflightCauses(r.causes) } : {}), o && typeof o.reason === "string" && typeof o.by === "string" ? { override: { by: o.by, at: String(o.at || ""), reason: o.reason, fingerprint: String(o.fingerprint || "") } } : {});
}
function preflightGate(record, fingerprint) {
  if (!record) return { ok: false, reason: "No preflight record. Run preflight before approving or publishing.", stale: true };
  if (record.fingerprint && fingerprint && record.fingerprint !== fingerprint) {
    return { ok: false, reason: "The post changed after its preflight ran. Run preflight again.", stale: true };
  }
  if (record.status === "passed") return { ok: true, via: "passed" };
  const failed = record.review.map((r) => r.checkId).join(", ") || "a check";
  return { ok: false, reason: `Preflight failed (${failed}) after ${Math.max(0, record.attempts.length - 1)} retries and needs review. ${record.howToPass.join(" ")}`.trim() };
}
function renderPreflightMarkdown(record, item) {
  var _a2;
  const lines = [
    `Preflight needs review: **${item.title || item.id}**${item.brand ? ` (${item.brand}${item.desk ? `, ${item.desk}` : ""})` : ""}.`,
    "",
    item.url ? `Item: ${item.url} (post id ${item.id})` : `Item: post id ${item.id}`,
    `Target: ${record.target.kind}${record.target.channel ? ` on ${record.target.channel}` : ""}. Attempts: ${record.attempts.length} (1 check + ${Math.max(0, record.attempts.length - 1)} retries).`,
    ""
  ];
  for (const r of record.review) {
    lines.push(`### ${r.title} (${r.checkId} v${r.version})`, "");
    lines.push(`**1. Why it failed:** ${r.whyFailed}`, "");
    lines.push(`**2. Why it can't pass automatically:** ${r.whyNotAutomatic.summary}`);
    for (const t of r.whyNotAutomatic.retries) {
      lines.push(`- Retry ${t.n}: ${t.changed}. Still failed: ${t.stillFailed} Blocker: ${(_a2 = PREFLIGHT_BLOCKER_LABEL[t.blocker]) != null ? _a2 : t.blocker}.`);
    }
    lines.push("", `**3. What it takes to pass:** ${r.whatItTakes.criteria}`);
    if (r.whatItTakes.manualFix) lines.push(`Suggested manual fix: ${r.whatItTakes.manualFix}`);
    lines.push("");
  }
  return lines.join("\n").trim();
}
function isPng(buf) {
  return buf.length >= 8 && PNG_SIG.every((b, i) => buf[i] === b);
}
function readPngText(png, key) {
  if (!isPng(png)) return null;
  let at = 8;
  while (at + 8 <= png.length) {
    const len = (png[at] << 24 | png[at + 1] << 16 | png[at + 2] << 8 | png[at + 3]) >>> 0;
    const type = String.fromCharCode(png[at + 4], png[at + 5], png[at + 6], png[at + 7]);
    if (type === "IDAT" || type === "IEND") return null;
    if (type === "tEXt" && at + 8 + len <= png.length) {
      const body = png.subarray(at + 8, at + 8 + len);
      const zero = body.indexOf(0);
      if (zero > 0 && String.fromCharCode(...body.subarray(0, zero)) === key) {
        return String.fromCharCode(...body.subarray(zero + 1)).replace(/\\u([0-9a-f]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
      }
    }
    at += 12 + len;
  }
  return null;
}
function readStillFit(png) {
  const raw = readPngText(png, FIT_PNG_KEY);
  if (!raw) return null;
  try {
    const j = JSON.parse(raw);
    return { fit: String(j.fit || ""), ratio: j.ratio, screenshot: j.screenshot === true };
  } catch (e) {
    return null;
  }
}
function isScreenshotStill(aiMeta) {
  const meta = aiMeta && typeof aiMeta === "object" ? aiMeta : {};
  return meta.screenshot === true || meta.imageSource === "site" || meta.imageSource === "gallery";
}
function stillFramingProblem(input) {
  const meta = input.aiMeta && typeof input.aiMeta === "object" ? input.aiMeta : {};
  const fitRec = meta.imageFit;
  if (fitRec && fitRec.url && fitRec.url === input.imageUrl) return null;
  if (input.mark) return input.mark.screenshot && input.mark.fit === "cover" ? STILL_CROPPED_MESSAGE : null;
  return isScreenshotStill(meta) ? STILL_UNVERIFIED_MESSAGE : null;
}
function imageSizeFromBytes(buf) {
  const u8 = buf;
  const be16 = (i) => u8[i] << 8 | u8[i + 1];
  const be32 = (i) => (u8[i] << 24 >>> 0) + (u8[i + 1] << 16 | u8[i + 2] << 8 | u8[i + 3]);
  const le16 = (i) => u8[i] | u8[i + 1] << 8;
  if (u8.length >= 24 && u8[0] === 137 && u8[1] === 80 && u8[2] === 78 && u8[3] === 71) {
    return { width: be32(16), height: be32(20), mime: "image/png" };
  }
  if (u8.length >= 10 && u8[0] === 71 && u8[1] === 73 && u8[2] === 70) {
    return { width: le16(6), height: le16(8), mime: "image/gif" };
  }
  if (u8.length >= 30 && u8[0] === 82 && u8[1] === 73 && u8[2] === 70 && u8[3] === 70 && u8[8] === 87 && u8[9] === 69) {
    const chunk = String.fromCharCode(u8[12], u8[13], u8[14], u8[15]);
    if (chunk === "VP8X") return { width: 1 + (u8[24] | u8[25] << 8 | u8[26] << 16), height: 1 + (u8[27] | u8[28] << 8 | u8[29] << 16), mime: "image/webp" };
    if (chunk === "VP8 ") return { width: le16(26) & 16383, height: le16(28) & 16383, mime: "image/webp" };
    if (chunk === "VP8L") {
      const b = (i) => u8[21 + i];
      return { width: 1 + ((b(1) & 63) << 8 | b(0)), height: 1 + ((b(3) & 15) << 10 | b(2) << 2 | (b(1) & 192) >> 6), mime: "image/webp" };
    }
    return null;
  }
  if (u8.length >= 4 && u8[0] === 255 && u8[1] === 216) {
    let i = 2;
    while (i + 9 < u8.length) {
      if (u8[i] !== 255) {
        i += 1;
        continue;
      }
      const marker = u8[i + 1];
      if (marker === 216 || marker === 1 || marker >= 208 && marker <= 215) {
        i += 2;
        continue;
      }
      const len = be16(i + 2);
      const sof = marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204;
      if (sof) return { width: be16(i + 7), height: be16(i + 5), mime: "image/jpeg" };
      i += 2 + len;
    }
    return null;
  }
  return null;
}
function galleryPickConfirmed(meta) {
  const m = meta && typeof meta === "object" ? meta : {};
  if (m.galleryConfirmed === true) return true;
  const attached = typeof m.imageSourceUrl === "string" ? m.imageSourceUrl.trim() : "";
  return attached.startsWith("https://");
}
function fold(verdicts, none, unmeasured, fail) {
  if (!verdicts.length) return pass(none);
  const bad = verdicts.filter((v) => typeof v.problem === "string" && v.problem !== "");
  if (bad.length) return __spreadValues({ pass: false }, fail(bad));
  if (verdicts.every((v) => v.problem === null || v.problem === void 0)) return skip(unmeasured);
  return pass("Passed.");
}
function imageCaptionCheck(o) {
  return {
    id: "image.caption-required",
    version: 1,
    title: "Caption on the image",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.caption === "overlay" || s.caption === "alt");
      if (!subjects.length) return pass("Not required here.");
      const verdicts = subjects.map((s) => {
        if (s.caption === "alt") return { subject: s, problem: String(s.alt || "").trim().length >= 3 ? "" : `The ${s.label} has no alt text (its caption for readers and search).` };
        if (s.overlay === null || s.overlay === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.overlay ? "" : `The ${s.label} has no on-screen caption.` };
      });
      return fold(verdicts, "Not required here.", "Could not read the image marker.", (bad) => ({
        measured: bad.length === 1 ? bad[0].subject.caption === "alt" ? "no alt text" : "no caption" : `${bad.length} images without a caption`,
        limit: bad.every((b) => b.subject.caption === "alt") ? "alt text" : "caption band",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image that needs a caption has one: the first image of a text+image social post carries our on-screen caption band, and every blog or newsletter picture has alt text of 3 or more characters.",
    manualFix: "Use Add caption on a social post (or pick a gallery image and add the caption to it); on a blog or newsletter picture, write its alt text.",
    ladder: IMAGE_CAPTION_LADDER
  };
}
function imageFramedStillCheck(o) {
  return {
    id: "image.framed-still",
    version: 1,
    title: "Screenshot stills framed, not cropped",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.framed);
      return fold(
        subjects.map((s) => ({ subject: s, problem: s.stillProblem })),
        "Not required here.",
        "Framing not measured.",
        (bad) => ({ measured: "cover-cropped", limit: "framed", reason: joinReasons(bad), blocker: "source-material" })
      );
    },
    howToPass: "A screenshot still is framed on the brand background with nothing cropped.",
    manualFix: "Use Refit to platform canvas (framed) or Replace image.",
    ladder: IMAGE_FRAMED_LADDER
  };
}
function imageGalleryConfirmedCheck(o) {
  return {
    id: "image.gallery-confirmed",
    version: 1,
    title: "Image confirmed from the gallery",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.gallery);
      const verdicts = subjects.map((s) => {
        if (s.confirmed === null || s.confirmed === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.confirmed ? "" : `The ${s.label} is not confirmed from the gallery${s.confirmProblem ? ` (${s.confirmProblem})` : ""}.` };
      });
      return fold(verdicts, "Not required here.", "Image source not known.", (bad) => ({
        measured: bad.length === 1 ? "unconfirmed" : `${bad.length} unconfirmed images`,
        limit: "gallery pick or confirmed source",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image was picked from the brand gallery or its Fill suggestion was confirmed by a person, or it comes from a source the desk confirms (the brand's own storage or site, or its picture library), never a file hot-linked from another site.",
    manualFix: "Open the item and use Gallery (or Confirm on the suggested image); on a blog or newsletter, replace the picture with one from the gallery.",
    ladder: IMAGE_GALLERY_LADDER
  };
}
function preflightGroupOf(check) {
  if (check.group && PREFLIGHT_GROUPS.includes(check.group)) return check.group;
  if (GROUP_BY_ID[check.id]) return GROUP_BY_ID[check.id];
  for (const [re, g] of GROUP_BY_PREFIX) if (re.test(check.id)) return g;
  return null;
}
function preflightCatalog(registry2) {
  const checks = Array.isArray(registry2) ? registry2 : registry2.all();
  return checks.map((c) => {
    var _a2, _b, _c;
    return __spreadProps(__spreadValues(__spreadValues({
      id: c.id,
      version: c.version,
      title: c.title,
      group: (_a2 = preflightGroupOf(c)) != null ? _a2 : "Channel rules",
      howToPass: c.howToPass,
      manualFix: c.manualFix,
      kinds: [...c.appliesTo.kinds]
    }, ((_b = c.appliesTo.channels) == null ? void 0 : _b.length) ? { channels: [...c.appliesTo.channels] } : {}), ((_c = c.appliesTo.sources) == null ? void 0 : _c.length) ? { sources: [...c.appliesTo.sources] } : {}), {
      ladder: c.ladder.map((s) => s.label)
    });
  });
}
function catalogEntryApplies(entry, kind, channel) {
  var _a2;
  const ch = String(channel || "").toLowerCase();
  return entry.kinds.includes(kind) && (!((_a2 = entry.channels) == null ? void 0 : _a2.length) || Boolean(ch) && entry.channels.includes(ch));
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
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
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
    if (fresh && ran.has(e.id)) {
      rows.push(
        f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." })
      );
      continue;
    }
    const l = (_a2 = input.live) == null ? void 0 : _a2[e.id];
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
function checkOutputResolution(size, { vertical } = {}) {
  const id = "af.output.resolution";
  if (!size || !(size.width > 0) || !(size.height > 0)) return afResult(id, false, "blocker", "Output size could not be read.");
  const isVertical = vertical != null ? !!vertical : size.height > size.width;
  if (!isVertical) return afResult(id, true, "blocker", `Landscape output ${size.width}x${size.height}.`, { size });
  const ok = size.width === AF_EXPECTED_VERTICAL.width && size.height === AF_EXPECTED_VERTICAL.height;
  return afResult(
    id,
    ok,
    "blocker",
    ok ? "Vertical output is 1080x1920." : `Vertical output is ${size.width}x${size.height}; it must be 1080x1920.`,
    { size, expected: AF_EXPECTED_VERTICAL }
  );
}
function checkFeaturesDelivered(summary) {
  const id = "af.output.features";
  const s = summary || {};
  const ordered = s.featuresOrdered || [];
  if (!ordered.length) return afResult(id, true, "blocker", "No add-on features ordered.");
  if (s.manifestPresent === false) return afResult(id, false, "blocker", "Features were ordered but assembly recorded nothing.", { ordered });
  const missing3 = s.featuresNotApplied || [];
  return afResult(
    id,
    missing3.length === 0,
    "blocker",
    missing3.length ? `Ordered but not applied: ${missing3.join(", ")}.` : `All ${ordered.length} ordered features applied.`,
    { ordered, applied: s.featuresApplied || [], missing: missing3 }
  );
}
function checkCaptionsSafeZone({ captionsOrdered, captionsApplied, placement, nameBarShare = AF_NAME_BAR_BOTTOM_SHARE } = {}) {
  const id = "af.output.captions_safe";
  if (!captionsOrdered) return afResult(id, true, "blocker", "Captions not ordered.");
  if (!captionsApplied) return afResult(id, false, "blocker", "Captions were ordered and are not burned in.");
  if (!placement) return afResult(id, false, "blocker", "Captions are burned in but their placement was not recorded.");
  if (!placement.vertical) return afResult(id, true, "blocker", "Landscape captions (no platform-UI zone).", { placement });
  const problems = [];
  if (placement.bottomShare < AF_PLATFORM_UI_BOTTOM_SHARE)
    problems.push(`caption bottom at ${(placement.bottomShare * 100).toFixed(0)}% is inside the bottom ${AF_PLATFORM_UI_BOTTOM_SHARE * 100}% platform-UI zone`);
  if (placement.bottomShare <= nameBarShare) problems.push("captions overlap the name bar");
  if (nameBarShare > AF_NAME_BAR_MAX_SHARE) problems.push(`name bar is ${(nameBarShare * 100).toFixed(1)}% of the frame (max ${AF_NAME_BAR_MAX_SHARE * 100}%)`);
  return afResult(id, problems.length === 0, "blocker", problems.length ? problems.join("; ") : "Captions sit in the safe zone above the name bar.", {
    placement,
    nameBarShare
  });
}
function checkCropUpscale(panels) {
  const id = "af.output.crop_upscale";
  const list = panels || [];
  if (!list.length) return afResult(id, true, "blocker", "No crop recorded.");
  const over = [];
  list.forEach((p, i) => {
    const sw = Math.max(2, Number(p.srcW) || 2);
    const sh = Math.max(2, Number(p.srcH) || 2);
    const fill = Math.max(p.slotW / sw, p.slotH / sh);
    if (fill > AF_MAX_UPSCALE_RATIO + AF_UPSCALE_SLACK) over.push({ label: p.label || `panel ${i + 1}`, fill: Math.round(fill * 100) / 100 });
  });
  return afResult(
    id,
    over.length === 0,
    "blocker",
    over.length ? `${over.map((o) => `${o.label} is scaled ${o.fill}x`).join("; ")}; the most a crop may be scaled is ${AF_MAX_UPSCALE_RATIO}x.` : `Every crop is scaled ${AF_MAX_UPSCALE_RATIO}x or less.`,
    { over, max: AF_MAX_UPSCALE_RATIO }
  );
}
function checkAvSync(d2, toleranceSec = AF_AV_SYNC_TOLERANCE_SEC) {
  const id = "af.output.av_sync";
  if (!d2 || d2.v == null || d2.a == null) return afResult(id, true, "blocker", "Stream durations not measured.");
  const gap = Math.abs(d2.v - d2.a);
  const ok = gap <= toleranceSec;
  return afResult(
    id,
    ok,
    "blocker",
    ok ? "Audio and video end together." : `Audio and video lengths differ by ${gap.toFixed(2)}s (max ${toleranceSec}s).`,
    { video: d2.v, audio: d2.a, gap, tolerance: toleranceSec }
  );
}
function otherBrandStems(text3) {
  return (String(text3 || "").toLowerCase().replace(/https?:\/\/\S+/g, " ").replace(/[’']s\b/g, "").match(/[\p{L}\p{N}]+/gu) || []).filter((w) => !STOP.has(w)).map((w) => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("es") && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  });
}
function otherBrandUnits(text3) {
  return String(text3 || "").split("\n").flatMap((l) => l.split(new RegExp("(?<=[.!?\u2026])\\s+"))).map((x) => x.trim()).filter(Boolean);
}
function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function nameIn(text3, name) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escape(name)}($|[^\\p{L}\\p{N}])`, "iu").test(text3);
}
function contains(hay, needle) {
  if (!needle.length || needle.length > hay.length) return false;
  for (let i = 0; i + needle.length <= hay.length; i++) if (needle.every((w, j) => hay[i + j] === w)) return true;
  return false;
}
function longestRun(a, b) {
  let best = 0;
  const prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let diag = 0;
    for (let j = 1; j <= b.length; j++) {
      const up = prev[j];
      prev[j] = a[i - 1] === b[j - 1] ? diag + 1 : 0;
      if (prev[j] > best) best = prev[j];
      diag = up;
    }
  }
  return best;
}
function unitCarriesLine(unit, line) {
  const l = otherBrandStems(line);
  if (!l.length) return false;
  const u = otherBrandStems(unit);
  if (l.length === 1) return u.length === 1 && u[0] === l[0];
  if (l.length <= 4) return contains(u, l);
  return longestRun(u, l) >= Math.min(l.length, OTHER_BRAND_RUN_MIN);
}
function findOtherBrandLines(text3, others, own = {}) {
  const units = (Array.isArray(text3) ? text3 : [text3]).flatMap((t) => otherBrandUnits(t));
  const ownNames = new Set((own.names || []).map((n) => String(n || "").trim().toLowerCase()).filter(Boolean));
  const ownLines = new Set((own.lines || []).map((l) => otherBrandStems(l).join(" ")).filter(Boolean));
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (h) => {
    const k = `${h.brand}|${h.kind}|${h.term.toLowerCase()}`;
    if (!seen.has(k)) seen.add(k), hits.push(h);
  };
  for (const o of others) {
    for (const raw of o.names) {
      const name = String(raw || "").trim();
      if (name.length < 3 || ownNames.has(name.toLowerCase())) continue;
      const unit = units.find((u) => nameIn(u, name));
      if (unit) add({ brand: o.brand, kind: "name", term: name, excerpt: unit.slice(0, 160) });
    }
    for (const raw of o.lines) {
      const line = String(raw || "").trim();
      const key = otherBrandStems(line).join(" ");
      if (!key || ownLines.has(key)) continue;
      const unit = units.find((u) => unitCarriesLine(u, line));
      if (unit) add({ brand: o.brand, kind: "line", term: line.slice(0, 160), excerpt: unit.slice(0, 160) });
    }
  }
  return hits;
}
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
function geminiQaApiKey(apiKey) {
  var _a2;
  return apiKey !== void 0 ? apiKey : String(typeof process !== "undefined" && ((_a2 = process.env) == null ? void 0 : _a2.GEMINI_API_KEY) || "").trim();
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
  var _a2;
  const fetchImpl = o.fetchImpl || fetch;
  const body = JSON.stringify({
    contents: [{ role: "user", parts: o.parts }],
    generationConfig: { temperature: 0, maxOutputTokens: (_a2 = o.maxOutputTokens) != null ? _a2 : MODEL_QA_MAX_OUTPUT_TOKENS, responseMimeType: "application/json", thinkingConfig: { thinkingBudget: 0 } }
  });
  return async () => {
    var _a3, _b, _c, _d, _e;
    try {
      const res = await withModelQaTimeout(
        fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${o.model}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": o.apiKey }, body }),
        o.timeoutMs
      );
      if (!res.ok) return { error: `The model answered HTTP ${(_a3 = res.status) != null ? _a3 : "?"}.`, retry: res.status === 429 || res.status === 408 || ((_b = res.status) != null ? _b : 500) >= 500 };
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
  var _a2;
  let error = "The final QA could not run.";
  const tries = Math.max(1, Math.floor(o.tries));
  for (let attempt = 0; attempt < tries; attempt++) {
    const got = await askModel();
    if ("error" in got) {
      error = got.error;
      if (!got.retry) break;
      continue;
    }
    if (!String((_a2 = got.text) != null ? _a2 : "").trim()) {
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
function modelQaJson(text3) {
  const raw = String(text3 != null ? text3 : "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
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
  for (const [key, check] of Object.entries(keys)) {
    if (typeof j[key] !== "boolean") return null;
    if (j[key] === false) out.push({ check, reason: String(reasons[key] || "failed").slice(0, 300) });
  }
  return out;
}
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
    get: (key) => key ? map.get(key) : void 0,
    remember(key, r) {
      if (key && (r.status === "passed" || r.status === "failed")) {
        if (map.size >= max) map.delete(map.keys().next().value);
        map.set(key, r);
      }
      return r;
    },
    clear: () => map.clear()
  };
}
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
var PREFLIGHT_BLOCKER_LABEL, PREFLIGHT_CAUSE_MAX, PREFLIGHT_CAUSE_ATTEMPTS_MAX, INPUT_KEYS_MAX, stepKey, PREFLIGHT_MAX_RETRIES, K, OVERLAY_PNG_KEY, FIT_PNG_KEY, PNG_SIG, STILL_CROPPED_MESSAGE, STILL_UNVERIFIED_MESSAGE, pass, skip, joinReasons, imageDirective, IMAGE_DIRECTIVE, step, IMAGE_CAPTION_LADDER, IMAGE_FRAMED_LADDER, IMAGE_SIZE_LADDER, IMAGE_GALLERY_LADDER, appliesTo, d, WRITING_DIRECTIVE, PREFLIGHT_GROUPS, GROUP_BY_ID, GROUP_BY_PREFIX, AF_EXPECTED_VERTICAL, AF_PLATFORM_UI_BOTTOM_SHARE, AF_NAME_BAR_BOTTOM_SHARE, AF_NAME_BAR_MAX_SHARE, AF_MAX_UPSCALE_RATIO, AF_UPSCALE_SLACK, AF_AV_SYNC_TOLERANCE_SEC, afResult, OTHER_BRAND_RUN_MIN, STOP, MODEL_QA_DEFAULT_TRIES, MODEL_QA_TIMEOUT_MS, MODEL_QA_MAX_OUTPUT_TOKENS, errText, qaModelError, MODEL_QA_NOT_A_FALSE_POSITIVE;
var init_dist = __esm({
  "../preflight/dist/index.js"() {
    "use strict";
    PREFLIGHT_BLOCKER_LABEL = {
      "source-material": "source material",
      "missing-asset": "missing asset",
      "channel-or-brand-rule": "a channel or brand rule",
      "account-or-connection": "an account or connection problem",
      "missing-generator-option": "a missing generator option",
      unknown: "an unknown cause"
    };
    PREFLIGHT_CAUSE_MAX = 30;
    PREFLIGHT_CAUSE_ATTEMPTS_MAX = 20;
    INPUT_KEYS_MAX = 12;
    stepKey = (s) => `${s.via}|${s.n}|${s.at}`;
    PREFLIGHT_MAX_RETRIES = 3;
    K = new Uint32Array([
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
    OVERLAY_PNG_KEY = "hskrg:overlay";
    FIT_PNG_KEY = "hskrg:fit";
    PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
    STILL_CROPPED_MESSAGE = "Screenshot is cover-cropped, so part of the page is cut off at the edges. Use Refit to platform canvas (framed on the brand background, nothing cropped) or Replace image.";
    STILL_UNVERIFIED_MESSAGE = "Screenshot has no framing record, so it may be cover-cropped (cut off at the edges). Use Refit to platform canvas or Replace image.";
    pass = (reason) => ({ pass: true, reason });
    skip = (reason) => ({ pass: true, skipped: true, reason });
    joinReasons = (bad) => bad.length === 1 ? String(bad[0].problem) : bad.map((b) => `${b.subject.label}: ${b.problem}`).join(" ");
    imageDirective = (set) => ({ kind: "image", set });
    IMAGE_DIRECTIVE = {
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
    step = (label, directives, blocker) => ({ label, directives, blocker });
    IMAGE_CAPTION_LADDER = [
      step("Add the caption band to the image (alt text from the nearest heading on a blog or newsletter picture)", [IMAGE_DIRECTIVE.addCaption], "missing-generator-option"),
      step("Refit the image to the canvas, then add the caption", [IMAGE_DIRECTIVE.refitAddCaption], "missing-generator-option"),
      step("Make a new image with the caption", [IMAGE_DIRECTIVE.generateAddCaption], "missing-generator-option")
    ];
    IMAGE_FRAMED_LADDER = [
      step("Refit to the platform canvas, framed", [IMAGE_DIRECTIVE.refitFramed], "source-material"),
      step("Pick another gallery image", [IMAGE_DIRECTIVE.gallery], "missing-asset"),
      step("Make a new image at the exact channel size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
    ];
    IMAGE_SIZE_LADDER = [
      step("Refit the media to the channel canvas", [IMAGE_DIRECTIVE.refitCanvas], "source-material"),
      step("Pick another gallery image at the channel size", [IMAGE_DIRECTIVE.galleryExact], "missing-asset"),
      step("Make a new image at the exact size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
    ];
    IMAGE_GALLERY_LADDER = [
      step("Swap the image for a confirmed pick from the brand gallery", [IMAGE_DIRECTIVE.galleryReplace], "missing-asset"),
      step("Make a new image at the exact size (Staff-made images are confirmed)", [IMAGE_DIRECTIVE.generateReplace], "missing-generator-option"),
      step("Drop the unconfirmed image so a person picks one", [IMAGE_DIRECTIVE.dropUnconfirmed], "missing-asset")
    ];
    appliesTo = (o) => __spreadValues({ kinds: o.kinds }, o.channels ? { channels: o.channels } : {});
    d = (kind, set) => ({ kind, set });
    WRITING_DIRECTIVE = {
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
    PREFLIGHT_GROUPS = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
    GROUP_BY_ID = {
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
    GROUP_BY_PREFIX = [
      [/^(text|writing|copy|blog|email|newsletter|seo|page)\./, "Copy"],
      [/^(image|media|video|thumbnail|creative)\./, "Media"],
      [/^(channel|post|link|publish|format)\./, "Channel rules"],
      [/^(schedule|cadence|pacing|month)\./, "Schedule"],
      [/^(voice|brand|kit|tone)\./, "Brand voice"],
      [/^(claims|compliance|legal|consent|privacy)\./, "Compliance"]
    ];
    AF_EXPECTED_VERTICAL = { width: 1080, height: 1920 };
    AF_PLATFORM_UI_BOTTOM_SHARE = 0.25;
    AF_NAME_BAR_BOTTOM_SHARE = 0.05520833333333333;
    AF_NAME_BAR_MAX_SHARE = 0.07;
    AF_MAX_UPSCALE_RATIO = 1.75;
    AF_UPSCALE_SLACK = 1e-3;
    AF_AV_SYNC_TOLERANCE_SEC = 0.25;
    afResult = (id, ok, severity, message, details = {}) => ({
      id,
      ok,
      severity,
      message,
      details
    });
    OTHER_BRAND_RUN_MIN = 6;
    STOP = new Set(
      "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
    );
    MODEL_QA_DEFAULT_TRIES = 3;
    MODEL_QA_TIMEOUT_MS = 45e3;
    MODEL_QA_MAX_OUTPUT_TOKENS = 4096;
    errText = (err) => err instanceof Error ? err.message.slice(0, 200) : "error";
    qaModelError = (reason) => ({ status: "error", failures: [{ check: "qa.model", reason: reason.slice(0, 300) }], model: "", at: (/* @__PURE__ */ new Date()).toISOString() });
    MODEL_QA_NOT_A_FALSE_POSITIVE = /* @__PURE__ */ new Set(["qa.model", "qa.opening-quote"]);
  }
});

// src/creative-specs.ts
function gbp4x3Enabled(env = process.env) {
  return !/^(0|false|no|off)$/i.test(String(env.SOCIAL_GBP_4X3 || "").trim());
}
function creativePresetFor(input) {
  const byId = (id) => CREATIVE_PRESETS.find((p) => p.id === id) || null;
  const fmt = String(input.format || "feed");
  if (input.thumbnail) return input.channel === "youtube" ? byId("youtube-thumbnail") : null;
  if (input.channel === "linkedin" && input.kind === "image") {
    return input.linkUrl ? byId("linkedin-link") : byId("linkedin-image");
  }
  if (input.channel === "google_business") {
    if (input.kind !== "image") return null;
    return gbp4x3Enabled(input.env) ? byId("gbp-photo-4x3") : byId("gbp-photo");
  }
  if (input.channel === "youtube") {
    if (input.kind !== "video") return null;
    return fmt === "short" ? byId("youtube-short") : byId("youtube-long");
  }
  if (input.channel === "instagram") {
    if (fmt === "story") return input.kind === "video" ? byId("instagram-story-video") : byId("instagram-story-image");
    if (input.kind === "video") return byId("instagram-reel");
    return byId("instagram-feed");
  }
  if (input.channel === "tiktok") return input.kind === "video" ? byId("tiktok-video") : null;
  if (input.channel === "facebook") return input.kind === "image" ? byId("facebook-feed") : null;
  return null;
}
function safeBox(preset, width, height) {
  const z = preset.safeZone;
  const x = Math.round(width * z.left);
  const y = Math.round(height * z.top);
  return { x, y, w: Math.round(width * (1 - z.left - z.right)), h: Math.round(height * (1 - z.top - z.bottom)) };
}
function within(inner, outer) {
  return inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.w <= outer.x + outer.w && inner.y + inner.h <= outer.y + outer.h;
}
function mb(n) {
  return n >= MB ? `${Math.round(n / MB * 10) / 10} MB` : `${Math.round(n / 1024)} KB`;
}
function validateCreative(input) {
  var _a2, _b, _c;
  const { media, stage } = input;
  const preset = creativePresetFor(__spreadProps(__spreadValues({}, input), { kind: media.kind }));
  const errors = [];
  const warnings = [];
  const unchecked = [];
  let fallback;
  if (!preset) {
    return { ok: true, preset: null, errors, warnings, unchecked: ["preset"] };
  }
  const presetIssue = (issue) => (stage === "approve" ? errors : warnings).push(issue);
  const strict = stage === "approve" && input.strict === true && preset.verified !== false;
  const aspectIssue = (issue) => (stage === "approve" && (strict || preset.rendererWired !== false) ? errors : warnings).push(issue);
  const cap = preset.caps;
  if (media.mime) {
    const mime = media.mime.toLowerCase().split(";")[0].trim();
    if (!preset.mimes.includes(mime)) {
      errors.push({ field: "mime", code: "type_not_allowed", message: `${preset.label} needs ${preset.mimes.join(", ")} (got ${mime}).` });
    } else if (stage === "approve" && media.newRender && preset.id === "instagram-feed" && mime !== "image/jpeg") {
      warnings.push({ field: "mime", code: "prefer_jpeg", message: "Instagram documents JPEG. PNG is accepted after transcode." });
    }
  } else unchecked.push("mime");
  if (typeof media.bytes === "number") {
    if (cap.maxBytes && media.bytes > cap.maxBytes) {
      if (preset.id === "youtube-thumbnail") {
        warnings.push({ field: "bytes", code: "recompress_on_upload", message: `${preset.label} is ${mb(media.bytes)}. It is recompressed under ${mb(cap.maxBytes)} at upload.` });
      } else {
        errors.push({ field: "bytes", code: "too_large", message: `${preset.label} is ${mb(media.bytes)}. The limit is ${mb(cap.maxBytes)}.` });
      }
    }
    if (cap.minBytes && media.bytes < cap.minBytes) {
      errors.push({ field: "bytes", code: "too_small", message: `${preset.label} is ${mb(media.bytes)}. The minimum is ${mb(cap.minBytes)}.` });
    }
    if (preset.id === "facebook-feed" && media.mime === "image/png" && media.bytes > MB) {
      warnings.push({ field: "bytes", code: "png_over_1mb", message: "Meta recommends PNG under 1 MB or it may look pixelated." });
    }
  } else unchecked.push("bytes");
  if (typeof media.width === "number" && typeof media.height === "number" && media.width > 0 && media.height > 0) {
    const { width: w, height: h } = media;
    if (cap.minWidth && w < cap.minWidth) errors.push({ field: "width", code: "below_min", message: `${preset.label} is ${w}px wide. The minimum is ${cap.minWidth}px.` });
    if (cap.minHeight && h < cap.minHeight) errors.push({ field: "height", code: "below_min", message: `${preset.label} is ${h}px tall. The minimum is ${cap.minHeight}px.` });
    if (cap.maxWidth && w > cap.maxWidth) errors.push({ field: "width", code: "above_max", message: `${preset.label} is ${w}px wide. The maximum is ${cap.maxWidth}px.` });
    if (cap.maxSide && Math.max(w, h) > cap.maxSide) errors.push({ field: "width", code: "above_max", message: `${preset.label} is ${w}x${h}. The maximum side is ${cap.maxSide}px.` });
    const exact = w === preset.width && h === preset.height;
    const alt = (preset.accept || []).find((a) => a.width === w && a.height === h);
    if (alt) fallback = alt.note;
    if (!exact && !alt) {
      const want = preset.width / preset.height;
      const got = w / h;
      if (Math.abs(got - want) / want > ASPECT_TOLERANCE) {
        aspectIssue({ field: "aspect", code: "wrong_aspect", message: `${preset.label} needs ${preset.aspect} (${preset.width}x${preset.height}). This is ${w}x${h}.` });
      } else {
        if (strict) {
          errors.push({
            field: "width",
            code: "not_exact_size",
            message: `${preset.label} must be exactly ${preset.width}x${preset.height}. This is ${w}x${h}. Use Conform in Write or upload it again so Staff conforms it.`
          });
        } else {
          warnings.push({ field: "width", code: "wrong_size", message: `${preset.label} renders at ${preset.width}x${preset.height}. This is ${w}x${h}.` });
        }
      }
    }
  } else unchecked.push("pixels");
  if (media.kind === "video") {
    if (typeof media.durationSec === "number") {
      const d2 = media.durationSec;
      if (cap.maxDurationSec && d2 > cap.maxDurationSec) errors.push({ field: "duration", code: "above_platform_cap", message: `${preset.label} is ${d2.toFixed(1)}s. The platform limit is ${cap.maxDurationSec}s.` });
      if (cap.minDurationSec && d2 < cap.minDurationSec) errors.push({ field: "duration", code: "below_platform_min", message: `${preset.label} is ${d2.toFixed(1)}s. The platform minimum is ${cap.minDurationSec}s.` });
      if (preset.house && (d2 < preset.house.minDurationSec || d2 > preset.house.maxDurationSec)) {
        presetIssue({ field: "duration", code: "outside_house_band", message: `${preset.label} is ${d2.toFixed(1)}s. The house band is ${preset.house.minDurationSec} to ${preset.house.maxDurationSec}s.` });
      }
    } else unchecked.push("duration");
    if (typeof media.fps === "number") {
      if (cap.minFps && media.fps < cap.minFps || cap.maxFps && media.fps > cap.maxFps) {
        errors.push({ field: "fps", code: "fps_out_of_range", message: `${preset.label} is ${media.fps} fps. Allowed is ${(_a2 = cap.minFps) != null ? _a2 : 1} to ${(_b = cap.maxFps) != null ? _b : 120} fps.` });
      }
    }
    if (media.burnedCaptions === true) presetIssue({ field: "captions", code: "burned_captions", message: "Burned-in captions are not allowed. Re-render without captions." });
    if (media.newRender && media.hasEndCard === false) presetIssue({ field: "end_card", code: "missing_end_card", message: "A new render needs the brand end card in the last 2 to 3 seconds." });
    if (media.newRender && media.hasEndCard === void 0) unchecked.push("end_card");
  }
  if (((_c = media.overlays) == null ? void 0 : _c.length) && typeof media.width === "number" && typeof media.height === "number") {
    const box = safeBox(preset, media.width, media.height);
    for (const o of media.overlays) {
      if (o.kind === "logo" && media.historical) continue;
      if (!within(o, box)) {
        presetIssue({
          field: "safe_zone",
          code: `${o.kind}_outside_safe_box`,
          message: `The ${o.kind.replace("_", " ")} sits outside the safe area for ${preset.label} (${preset.safeZone.note}).`
        });
      }
    }
  }
  return { ok: errors.length === 0, preset, errors, warnings, fallback, unchecked };
}
async function probeRemoteMedia(url, kind, fetchImpl = fetch) {
  try {
    const signal = AbortSignal.timeout(5e3);
    if (kind === "video") {
      const res2 = await fetchImpl(url, { method: "HEAD", signal });
      if (!res2.ok) return {};
      const len2 = Number(res2.headers.get("content-length") || 0);
      return { mime: res2.headers.get("content-type") || void 0, bytes: len2 > 0 ? len2 : void 0 };
    }
    const res = await fetchImpl(url, { headers: { range: "bytes=0-65535" }, signal });
    if (!res.ok && res.status !== 206) return {};
    const buf = new Uint8Array(await res.arrayBuffer());
    const size = imageSizeFromBytes(buf);
    const range = res.headers.get("content-range") || "";
    const total = Number(range.split("/")[1] || 0);
    const len = res.status === 206 ? total : Number(res.headers.get("content-length") || buf.length);
    return {
      mime: (size == null ? void 0 : size.mime) || res.headers.get("content-type") || void 0,
      bytes: len > 0 ? len : void 0,
      width: size == null ? void 0 : size.width,
      height: size == null ? void 0 : size.height
    };
  } catch (e) {
    return {};
  }
}
async function approveCreativeProblems(row, fetchImpl = fetch, opts = {}) {
  const errors = [];
  const warnings = [];
  const strict = opts.strict === true;
  const channel = String(row.channel);
  const format = String(row.format || (row.videoUrl ? channel === "youtube" ? "video" : "short" : "feed"));
  const meta = row.aiMeta || {};
  const push = (c) => {
    errors.push(...c.errors);
    warnings.push(...c.warnings);
  };
  if (row.videoUrl && /^https:\/\//i.test(row.videoUrl)) {
    const probed = await probeRemoteMedia(row.videoUrl, "video", fetchImpl);
    const aspect = typeof meta.videoAspectRatio === "string" ? meta.videoAspectRatio : "";
    const storedW = Number(meta.videoWidth || 0);
    const storedH = Number(meta.videoHeight || 0);
    const dims = storedW > 0 && storedH > 0 ? { width: storedW, height: storedH } : probed.width && probed.height ? { width: probed.width, height: probed.height } : ASPECT_SIZES[aspect];
    const durationMs = Number(meta.videoDurationMs || 0);
    const fmt = channel === "youtube" && aspect === "16:9" ? "video" : format;
    push(
      validateCreative({
        channel,
        format: fmt,
        stage: "approve",
        strict,
        media: __spreadProps(__spreadValues(__spreadValues({
          kind: "video"
        }, probed), dims || {}), {
          durationSec: durationMs > 0 ? durationMs / 1e3 : void 0,
          // Our renderer never burns captions (renderSocialVideo passes empty captions).
          burnedCaptions: typeof meta.videoCaptionsBurned === "boolean" ? meta.videoCaptionsBurned : void 0,
          hasEndCard: typeof meta.videoEndCard === "boolean" ? meta.videoEndCard : void 0,
          newRender: meta.videoEndCard !== void 0
        })
      })
    );
  }
  for (const url of (row.imageUrls || []).slice(0, 10)) {
    if (!/^https:\/\//i.test(url)) continue;
    if (row.videoUrl) break;
    const probed = await probeRemoteMedia(url, "image", fetchImpl);
    push(validateCreative({ channel, format, linkUrl: row.linkUrl, stage: "approve", strict, media: __spreadValues({ kind: "image", url }, probed) }));
  }
  if (row.thumbnailUrl && channel === "youtube" && format === "video" && /^https:\/\//i.test(row.thumbnailUrl)) {
    const probed = await probeRemoteMedia(row.thumbnailUrl, "image", fetchImpl);
    push(validateCreative({ channel, format, thumbnail: true, stage: "approve", strict, media: __spreadValues({ kind: "image" }, probed) }));
  }
  return { errors, warnings };
}
var MB, GB, SHORT_FORM_SAFE_ZONE, FEED_SAFE_ZONE, GBP_SQUARE_SAFE_ZONE, HOUSE_SHORT, HOUSE_LONG, VERTICAL_720_FALLBACK, CREATIVE_PRESETS, ASPECT_TOLERANCE, ASPECT_SIZES;
var init_creative_specs = __esm({
  "src/creative-specs.ts"() {
    "use strict";
    init_dist();
    MB = 1024 * 1024;
    GB = 1024 * MB;
    SHORT_FORM_SAFE_ZONE = {
      top: 0.125,
      bottom: 0.34,
      left: 0.11,
      right: 0.28,
      note: "Ads-template figures (TikTok In-Feed, Meta Reels). Organic help publishes no pixels."
    };
    FEED_SAFE_ZONE = { top: 0.04, bottom: 0.04, left: 0.04, right: 0.04, note: "HOUSE edge inset." };
    GBP_SQUARE_SAFE_ZONE = {
      top: 0.125,
      bottom: 0.125,
      left: 0.04,
      right: 0.04,
      note: "HOUSE centered 4:3 box (a 1:1 to 4:3 center crop removes 12.5% top and bottom). Live crop unconfirmed."
    };
    HOUSE_SHORT = { minDurationSec: 25, maxDurationSec: 62 };
    HOUSE_LONG = { minDurationSec: 55, maxDurationSec: 95 };
    VERTICAL_720_FALLBACK = { width: 720, height: 1280, note: "720x1280 OOM fallback (video/layout.ts)" };
    CREATIVE_PRESETS = [
      {
        id: "tiktok-video",
        label: "TikTok video",
        channel: "tiktok",
        formats: ["short", "reel"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        accept: [VERTICAL_720_FALLBACK],
        // https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide
        mimes: ["video/mp4", "video/quicktime", "video/webm"],
        caps: { maxBytes: 4 * GB, minWidth: 360, minHeight: 360, maxSide: 4096, minFps: 23, maxFps: 60, maxDurationSec: 600 },
        house: HOUSE_SHORT,
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "TikTok Content Posting API media guide. 1080x1920 is the usual full-screen target, not a cited organic rule."
      },
      {
        id: "instagram-reel",
        label: "Instagram Reel",
        channel: "instagram",
        formats: ["reel", "short"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        accept: [VERTICAL_720_FALLBACK],
        // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
        // https://help.instagram.com/1038071743007909 (min 30 fps, min 720 px)
        mimes: ["video/mp4", "video/quicktime"],
        caps: { maxBytes: 300 * MB, minWidth: 720, maxWidth: 1920, minFps: 23, maxFps: 60, minDurationSec: 3, maxDurationSec: 900 },
        house: HOUSE_SHORT,
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "Instagram Graph API Reels: MP4/MOV, 3s to 15 min, 300 MB, max width 1920."
      },
      {
        id: "instagram-story-video",
        label: "Instagram Story video",
        channel: "instagram",
        formats: ["story"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        accept: [VERTICAL_720_FALLBACK],
        // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
        mimes: ["video/mp4", "video/quicktime"],
        caps: { maxBytes: 100 * MB, maxWidth: 1920, minDurationSec: 3, maxDurationSec: 60 },
        house: HOUSE_SHORT,
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "Instagram Graph API Stories video: 3 to 60s, 100 MB, max width 1920."
      },
      {
        id: "instagram-story-image",
        label: "Instagram Story image",
        channel: "instagram",
        formats: ["story"],
        kind: "image",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
        mimes: ["image/jpeg"],
        caps: { maxBytes: 8 * MB },
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "Instagram Graph API Stories image: JPEG, 8 MB, 9:16 recommended."
      },
      {
        id: "instagram-feed",
        label: "Instagram feed image",
        channel: "instagram",
        formats: ["feed", "carousel"],
        kind: "image",
        width: 1080,
        height: 1350,
        aspect: "4:5",
        // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
        // JPEG, 8 MB, aspect 4:5 to 1.91:1, width 320 to 1440. PNG is accepted at publish (platform
        // transcodes) but the API documents JPEG, so approve asks for JPEG on new renders.
        mimes: ["image/jpeg", "image/png"],
        caps: { maxBytes: 8 * MB, minWidth: 320, maxWidth: 1440 },
        safeZone: FEED_SAFE_ZONE,
        source: "Instagram Graph API image: JPEG, 8 MB, 4:5 to 1.91:1, width 320 to 1440."
      },
      {
        id: "youtube-short",
        label: "YouTube Short",
        channel: "youtube",
        formats: ["short"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        accept: [VERTICAL_720_FALLBACK],
        // https://support.google.com/youtube/answer/15424877 (up to 3 min), /10059070 (1080p app cap)
        mimes: ["video/mp4", "video/quicktime", "video/webm"],
        caps: { maxDurationSec: 180 },
        house: HOUSE_SHORT,
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "YouTube Shorts: square or vertical, up to 3 min. Shorts player safe pixels are unknown."
      },
      {
        id: "youtube-long",
        label: "YouTube video",
        channel: "youtube",
        formats: ["video", "feed"],
        kind: "video",
        width: 1920,
        height: 1080,
        aspect: "16:9",
        accept: [{ width: 1280, height: 720, note: "1280x720 RAM fallback (official 720p size)" }],
        // https://support.google.com/youtube/answer/6375112 (16:9, 1920x1080 and 1280x720 listed)
        mimes: ["video/mp4", "video/quicktime", "video/webm"],
        caps: {},
        house: HOUSE_LONG,
        safeZone: FEED_SAFE_ZONE,
        source: "YouTube upload: 16:9, 1920x1080 recommended, 1280x720 listed. Max duration not limiting here."
      },
      {
        id: "youtube-thumbnail",
        label: "YouTube thumbnail",
        channel: "youtube",
        // Selected with `thumbnail: true`, not by format.
        formats: ["video"],
        kind: "image",
        width: 1920,
        height: 1080,
        aspect: "16:9",
        accept: [
          { width: 1280, height: 720, note: "official minimum 1280x720 for the Staff check" },
          { width: 1600, height: 900, note: "current 16:9 canvas" }
        ],
        // https://support.google.com/youtube/answer/72431 (JPG/PNG, 50 MB desktop, min width 640)
        // HOUSE: Staff keeps a 2 MB cap (youtube-staff.ts) until storage allows more.
        mimes: ["image/jpeg", "image/png"],
        // Official minimum width 640. The 1280x720 floor is the existing HOUSE Staff check (youtube-staff.ts).
        caps: { maxBytes: 2 * MB, minWidth: 640 },
        safeZone: FEED_SAFE_ZONE,
        source: "YouTube thumbnail: JPG/PNG, 50 MB official, 2 MB HOUSE Staff cap, min width 640 (HOUSE 1280x720)."
      },
      {
        id: "facebook-feed",
        label: "Facebook feed image",
        channel: "facebook",
        formats: ["feed", "carousel"],
        kind: "image",
        width: 1080,
        height: 1080,
        aspect: "1:1",
        accept: [
          { width: 1080, height: 1350, note: "4:5 option (Meta Feed ads recommend 4:5)" },
          { width: 1440, height: 1800, note: "4:5 option at the ads-guide size" }
        ],
        // https://developers.facebook.com/docs/graph-api/reference/page/photos/ (10 MB; PNG under 1 MB recommended)
        mimes: ["image/jpeg", "image/png", "image/gif", "image/bmp", "image/tiff"],
        caps: { maxBytes: 10 * MB },
        safeZone: FEED_SAFE_ZONE,
        source: "Facebook Page photos: JPEG/PNG/GIF/BMP/TIFF, 10 MB. No organic aspect rule; 1:1 and 4:5 both valid."
      },
      {
        id: "linkedin-image",
        label: "LinkedIn image",
        channel: "linkedin",
        formats: ["feed"],
        kind: "image",
        width: 1080,
        height: 1080,
        aspect: "1:1",
        accept: [{ width: 1080, height: 1350, note: "4:5 option" }],
        // https://www.linkedin.com/help/linkedin/answer/a527229 (5 MB, min 552x276, aspect 3:1 to 4:5)
        mimes: ["image/jpeg", "image/png", "image/gif"],
        caps: { maxBytes: 5 * MB, minWidth: 552, minHeight: 276 },
        safeZone: FEED_SAFE_ZONE,
        source: "LinkedIn photo post: 5 MB, min 552x276, aspect 3:1 to 4:5."
      },
      {
        id: "linkedin-link",
        label: "LinkedIn link preview",
        channel: "linkedin",
        formats: ["feed"],
        kind: "image",
        width: 1200,
        height: 627,
        aspect: "1.91:1",
        // https://www.linkedin.com/help/linkedin/answer/a563309 and /a521928 (1.91:1, 1200x627, 5 MB)
        mimes: ["image/jpeg", "image/png"],
        caps: { maxBytes: 5 * MB, minWidth: 200 },
        safeZone: FEED_SAFE_ZONE,
        source: "LinkedIn link preview: 1.91:1 at 1200x627, 5 MB. Used when the post has a linkUrl."
      },
      {
        id: "gbp-photo",
        label: "Google Business photo",
        channel: "google_business",
        formats: ["feed"],
        kind: "image",
        width: 1080,
        height: 1080,
        aspect: "1:1",
        // https://support.google.com/business/answer/6103862 (JPG/PNG, 10 KB to 5 MB, rec 720x720, min 250x250)
        // The posts API publishes no post aspect. A 4:3 crop is observed by third parties, not official.
        mimes: ["image/jpeg", "image/png"],
        // Official hard minimum is 250x250; 720x720 is Google's recommendation (the preset target covers it).
        caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
        safeZone: GBP_SQUARE_SAFE_ZONE,
        source: "Google Business photos: JPG/PNG, 10 KB to 5 MB, min 250x250, 720x720 recommended."
      },
      {
        id: "gbp-photo-4x3",
        label: "Google Business photo (4:3)",
        channel: "google_business",
        formats: ["feed"],
        kind: "image",
        width: 1200,
        height: 900,
        aspect: "4:3",
        // Same official file rules as gbp-photo. 4:3 is the default (SOCIAL_GBP_4X3=0 falls back to 1:1); a 1:1 post letterboxed live.
        mimes: ["image/jpeg", "image/png"],
        caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
        safeZone: FEED_SAFE_ZONE,
        source: "Google Business photos file rules; 4:3 canvas is the default."
      },
      // PLAT-476: listed so Staff can name these types. No official numbers were cited yet, so caps are
      // empty and verified is false. Fill them in only from the platform's own page.
      {
        id: "linkedin-video",
        label: "LinkedIn video (unverified)",
        channel: "linkedin",
        formats: ["video"],
        kind: "video",
        width: 1080,
        height: 1080,
        aspect: "1:1",
        mimes: ["video/mp4"],
        caps: {},
        safeZone: FEED_SAFE_ZONE,
        source: "UNVERIFIED: no LinkedIn page cited yet. 1080x1080 is the HOUSE render target.",
        rendererWired: false,
        verified: false
      },
      {
        id: "facebook-reel",
        label: "Facebook Reel (unverified)",
        channel: "facebook",
        formats: ["reel", "short"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        mimes: ["video/mp4"],
        caps: {},
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "UNVERIFIED: no Facebook Reels publishing page cited yet. 1080x1920 is the HOUSE 9:16 target.",
        rendererWired: false,
        verified: false
      },
      {
        id: "gbp-video",
        label: "Google Business video (unverified)",
        channel: "google_business",
        formats: ["video"],
        kind: "video",
        width: 1920,
        height: 1080,
        aspect: "16:9",
        mimes: ["video/mp4"],
        caps: {},
        safeZone: FEED_SAFE_ZONE,
        source: "UNVERIFIED: no Google Business video page cited yet. 16:9 1920x1080 is the HOUSE target.",
        rendererWired: false,
        verified: false
      }
    ];
    ASPECT_TOLERANCE = 0.02;
    ASPECT_SIZES = {
      "9:16": { width: 1080, height: 1920 },
      "16:9": { width: 1920, height: 1080 },
      "1:1": { width: 1080, height: 1080 },
      "4:5": { width: 1080, height: 1350 }
    };
  }
});

// ../brand-kit/src/known.ts
function cloneIntake(known) {
  return __spreadProps(__spreadValues({}, known), { competitors: known.competitors.map((c) => __spreadValues({}, c)) });
}
function companyBrandIntake(product) {
  return cloneIntake(COMPANY_BRAND_INTAKES[product]);
}
var HOUSE_TONE, COMPANY_BRAND_INTAKES, LEGACY_CUSTOMER_INTAKES;
var init_known = __esm({
  "../brand-kit/src/known.ts"() {
    "use strict";
    HOUSE_TONE = "Plain words. No em or en dashes. Answer first. No invented stats or offers.";
    COMPANY_BRAND_INTAKES = {
      pavilion: {
        brandName: "Pavilion",
        websiteUrl: "https://onpavilion.com",
        pitch: [
          "Operating system for PTOs, Booster Clubs, and School Organizations.",
          "One build gives a school group its public site, a family login for parents, and Staff for volunteers.",
          "$2,000 to build. $75/mo care."
        ].join("\n"),
        competitors: [
          { name: "MemberHub", url: "https://www.memberhub.com" },
          { name: "Membership Toolkit", url: "https://www.membershiptoolkit.com" },
          { name: "Givebacks", url: "https://www.givebacks.com" }
        ],
        vibePreset: "Warm & Community-led",
        vibeNotes: HOUSE_TONE
      },
      businessrocket: {
        brandName: "Business Rocket",
        websiteUrl: "https://businessrocket.ai",
        pitch: [
          "Custom 3-surface web systems: public site, client portal, and staff dispatch, built for Northern Virginia trade contractors.",
          "Serving Loudoun, Fairfax, and Prince William.",
          "We win on one product with website, member portal, and staff portal, not on price."
        ].join("\n"),
        competitors: [{ name: "Bytes WebWorks" }, { name: "Worthey Websites" }, { name: "Occoquan Digital" }],
        vibePreset: "Professional & Trustworthy",
        vibeNotes: HOUSE_TONE
      },
      auraflux: {
        brandName: "AuraFlux",
        websiteUrl: "https://auraflux.co",
        pitch: [
          "We record your live viewers while you stream and turn the peaks into Shorts.",
          "For streamers on YouTube, Twitch, and Kick, and the agencies that run their channels.",
          "Clips publish to YouTube Shorts, TikTok, and Reels."
        ].join("\n"),
        competitors: [
          { name: "Opus Clip", url: "https://www.opus.pro" },
          { name: "Klap", url: "https://klap.app" },
          { name: "Vidyo.ai", url: "https://vidyo.ai" }
        ],
        vibePreset: "Bold & Disruptive",
        vibeNotes: HOUSE_TONE
      },
      // PLAT-871: Rob Gregory's personal brand. Only what robertcgregory.com states about him.
      rcg: {
        brandName: "Rob Gregory",
        websiteUrl: "https://robertcgregory.com",
        pitch: [
          "I am Rob Gregory, founder of HSKRG and Business Rocket.",
          "On robertcgregory.com I document AI data-training and creator platforms, how their screening works, and which projects are open.",
          "I am an independent referral partner for some of those platforms and say so wherever I link to one."
        ].join("\n"),
        competitors: [],
        vibePreset: "Professional & Trustworthy",
        vibeNotes: `${HOUSE_TONE} First person singular: I, my, me. Never we, our or us.`
      }
    };
    LEGACY_CUSTOMER_INTAKES = {
      flooringclearancewarehouse: {
        brandName: "Flooring Clearance Warehouse",
        websiteUrl: "https://flooringclearancewarehouse.com",
        pitch: [
          "Calgary flooring showroom for laminate, hardwood, LVP, and clearance stock.",
          "Shop samples under real light, then buy what is on the rack.",
          "Showroom: #106, 1135-64th Ave SE. Call (403) 724-2516."
        ].join("\n"),
        competitors: [
          { name: "Flooring Superstores" },
          { name: "The Home Depot (flooring)" },
          { name: "Carpet One Floor & Home" }
        ],
        vibePreset: "Warm & Community-led",
        vibeNotes: HOUSE_TONE
      },
      cashforjunkcarscalgary: {
        brandName: "Cash for Junk Cars Calgary",
        websiteUrl: "https://cashforjunkcarscalgary.ca",
        pitch: [
          "Cash for junk and scrap cars in Calgary with free tow.",
          "High-intent local lead gen: call or form for a quote, then we pick up.",
          "Same-day removal when the car is ready."
        ].join("\n"),
        competitors: [
          { name: "CashForCars" },
          { name: "Pick-n-Pull" },
          { name: "Local scrap and tow cash buyers" }
        ],
        vibePreset: "Professional & Trustworthy",
        vibeNotes: HOUSE_TONE
      }
    };
  }
});

// ../brand-kit/src/types.ts
var BRAND_PRODUCTS;
var init_types = __esm({
  "../brand-kit/src/types.ts"() {
    "use strict";
    BRAND_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
  }
});

// src/brand-identity.ts
function brandDisplayName(product) {
  const key = String(product || "").trim().toLowerCase();
  return BRAND_PRODUCTS.includes(key) ? companyBrandIntake(key).brandName : "";
}
function brandHost(product) {
  try {
    return new URL(companyBrandIntake(product).websiteUrl || "").hostname.replace(/^www\./, "").toLowerCase();
  } catch (e) {
    return "";
  }
}
function brandIdentityNames(product) {
  const host = brandHost(product);
  const label = host.split(".")[0] || "";
  return [...new Set([brandDisplayName(product), label, host].filter(Boolean))];
}
function brandProductOf(text3) {
  const raw = String(text3 || "").toLowerCase();
  const flat = norm(raw);
  if (!flat) return null;
  for (const p of BRAND_PRODUCTS) {
    const label = brandHost(p).split(".")[0] || "";
    const names = [p, norm(companyBrandIntake(p).brandName), norm(label)].filter((n) => n.length >= 3);
    if (names.some((n) => flat.includes(n))) return p;
  }
  return null;
}
var norm;
var init_brand_identity = __esm({
  "src/brand-identity.ts"() {
    "use strict";
    init_known();
    init_types();
    norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  }
});

// src/geo-hashtags.ts
function normalizeHashtag(raw) {
  const cleaned = String(raw || "").trim().replace(/^#+/, "").replace(/[\s-]+/g, "").replace(/[^\p{L}\p{N}_]/gu, "");
  if (!cleaned) return null;
  const tag = `#${cleaned}`;
  return TAG_RE.test(tag) ? tag : null;
}
function geoHashtagPolicyForBrand(brandName) {
  const brand = brandName.toLowerCase();
  if (brand.includes("junk") || brand.includes("cfjc") || brand.includes("cash for") || brand.includes("flooring") || brand.includes("fcw")) {
    return { mode: "calgary", allowedStems: ["calgary"] };
  }
  if (brand.includes("pavilion") || brand.includes("business rocket") || brand.includes("businessrocket") || brand.includes("auraflux") || brand === "br" || brand.includes("aura flux")) {
    return { mode: "none", allowedStems: [] };
  }
  return { mode: "open", allowedStems: [] };
}
function isLocationHashtag(tag) {
  const original = String(tag || "").replace(/^#/, "");
  const raw = original.toLowerCase();
  if (!raw) return false;
  if (LOCATION_STEMS.some((stem) => raw.includes(stem))) return true;
  if (original.length >= 5 && /[A-Za-z]{3,}(VA|AB|ON|BC|TX|FL|CA|NY|MD|DC|NC|SC|GA|IL|OH|PA|NJ|WA|OR|AZ|CO|NV)$/.test(original)) {
    return true;
  }
  return false;
}
function serviceAreaStems(serviceArea) {
  const words2 = String(serviceArea || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 3);
  const joined = words2.join("");
  return [...words2, ...joined ? [joined] : []];
}
function applyGeoHashtagPolicy(tags, opts) {
  const net = (opts.network || "").toLowerCase();
  if (net.includes("google")) return [];
  const policy = geoHashtagPolicyForBrand(opts.brandName);
  const localOk = Boolean(opts.local) && Boolean(String(opts.serviceArea || "").trim());
  const localStems = localOk ? serviceAreaStems(opts.serviceArea) : [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of tags) {
    const tag = normalizeHashtag(raw);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    if (isLocationHashtag(tag)) {
      if (policy.mode === "open") {
      } else if (policy.mode === "calgary") {
        const body = tag.replace(/^#/, "").toLowerCase();
        if (!policy.allowedStems.some((stem) => body.includes(stem))) continue;
      } else if (policy.mode === "none") {
        if (!localOk) continue;
        const body = tag.replace(/^#/, "").toLowerCase();
        if (!localStems.some((stem) => body.includes(stem))) continue;
      }
    }
    seen.add(key);
    out.push(tag);
  }
  return out;
}
function applyGeoHashtagsToCaption(text3, opts) {
  if (isGbpChannel(opts.network)) return { text: stripGbpHashtags(String(text3 || ""), "google_business"), hashtags: [] };
  const sourceTags = opts.hashtags && opts.hashtags.length ? opts.hashtags : Array.from(String(text3 || "").match(/#[\p{L}\p{N}_]+/gu) || []);
  const hashtags = applyGeoHashtagPolicy(sourceTags, opts);
  const keep = new Set(hashtags.map((t) => t.toLowerCase()));
  let next = String(text3 || "").replace(/#[\p{L}\p{N}_]+/gu, (tag) => keep.has(tag.toLowerCase()) ? tag : "");
  next = next.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
  if (hashtags.length && !/#[\p{L}\p{N}_]/u.test(next)) {
    next = `${next}

${hashtags.join(" ")}`.trim();
  }
  return { text: next, hashtags };
}
function isGbpChannel(channel) {
  return String(channel || "").toLowerCase().includes("google");
}
function outsideUrls(text3, fn) {
  var _a2;
  let out = "";
  let at = 0;
  for (const m of text3.matchAll(URL_TOKEN)) {
    out += fn(text3.slice(at, m.index)) + m[0];
    at = ((_a2 = m.index) != null ? _a2 : 0) + m[0].length;
  }
  return out + fn(text3.slice(at));
}
function stripGbpHashtags(text3, channel) {
  const src = String(text3 != null ? text3 : "");
  if (!isGbpChannel(channel)) return src;
  return outsideUrls(src, (part) => part.replace(GBP_HASHTAG, "")).replace(/\(\s*\)/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
}
function gbpHashtagsLeft(text3) {
  const found = [];
  outsideUrls(String(text3 != null ? text3 : ""), (part) => {
    for (const m of part.matchAll(new RegExp("[#\uFF03][\\p{L}\\p{N}_]*\\p{L}[\\p{L}\\p{N}_]*", "gu"))) found.push(m[0]);
    return part;
  });
  return found;
}
function gbpSendText(text3) {
  const next = stripGbpHashtags(text3, "google_business");
  const tags = gbpHashtagsLeft(next);
  return tags.length ? { ok: false, text: next, tags } : { ok: true, text: next };
}
function gbpHashtagMessage(tags) {
  return `Google Business Profile posts cannot carry hashtags. Remove ${tags.join(" ")} from the caption.`;
}
function brandNameForGeoPolicy(workspaceOrBrand) {
  const id = workspaceOrBrand.toLowerCase();
  if (id === "br") return brandDisplayName("businessrocket");
  const product = brandProductOf(id);
  if (product && product !== "rcg") return brandDisplayName(product);
  if (id.includes("flooring") || id === "fcw") return "Flooring Clearance Warehouse";
  if (id.includes("junk") || id === "cfjc" || id.includes("cashforjunk") || id.includes("cash for")) {
    return "Cash for Junk Cars Calgary";
  }
  return workspaceOrBrand;
}
var TAG_RE, LOCATION_STEMS, URL_TOKEN, GBP_HASHTAG;
var init_geo_hashtags = __esm({
  "src/geo-hashtags.ts"() {
    "use strict";
    init_brand_identity();
    TAG_RE = /^#[\p{L}\p{N}_]+$/u;
    LOCATION_STEMS = [
      "calgary",
      "ashburn",
      "virginia",
      "northernvirginia",
      "nova",
      "alberta",
      "toronto",
      "ottawa",
      "vancouver",
      "montreal",
      "edmonton",
      "texas",
      "florida",
      "california",
      "newyork",
      "nyc",
      "maryland",
      "washington",
      "district"
    ];
    URL_TOKEN = /\bhttps?:\/\/[^\s<>"]+|\bwww\.[^\s<>"]+/giu;
    GBP_HASHTAG = new RegExp("(?<![\\p{L}\\p{N}_&])[#\uFF03](?=[\\p{L}\\p{N}_]*\\p{L})[\\p{L}\\p{N}_]+", "gu");
  }
});

// src/policy.ts
function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch (e) {
    return false;
  }
}
function youtubeTitle(post) {
  return (post.title || "").replace(/[<>]/g, "").trim().slice(0, SOCIAL_CHANNEL_RULES.youtube.titleMax);
}
function findYoutubeInternalPageName(text3) {
  const lower2 = String(text3 || "").toLowerCase();
  const direct = YOUTUBE_INTERNAL_PAGE_NAMES.find((name) => lower2.includes(name));
  if (direct) return direct;
  const hits = [];
  for (const label of YOUTUBE_STAFF_NAV_SECTION_LABELS) {
    if (label.includes(" ")) {
      if (lower2.includes(label)) hits.push(label);
    } else if (new RegExp(`\\b${label}\\b`, "i").test(text3)) {
      hits.push(label);
    }
  }
  const unique = [...new Set(hits)];
  const multi = unique.filter((h) => h.includes(" "));
  const short = unique.filter((h) => !h.includes(" "));
  if (multi.length >= 1 && short.length >= 2) return unique.slice(0, 3).join(", ");
  if (short.length >= 4) return unique.slice(0, 3).join(", ");
  return null;
}
function normTitle(value) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}
function sameBrief(title, brief) {
  const a = normTitle(title).replace(/[.?!]+$/g, "");
  const b = normTitle(brief).replace(/[.?!]+$/g, "");
  if (!a || !b) return false;
  if (a === b) return true;
  return a.length >= 24 && (b.startsWith(a) || a.startsWith(b));
}
function youtubeTitleBlocked(title, context) {
  const text3 = title.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (!text3) return null;
  if (text3.length > YOUTUBE_TITLE_MAX) return "YouTube title is over 70 characters.";
  if (/[.?!]$/.test(text3) || PAIN_TITLE.test(text3)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.topic) && sameBrief(text3, context.topic)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.brief) && sameBrief(text3, context.brief)) return "YouTube title repeats the topic brief.";
  if (findYoutubeInternalPageName(text3)) {
    return "YouTube title uses an internal page name.";
  }
  const key = normTitle(text3);
  if (((context == null ? void 0 : context.queuedTitles) || []).some((other) => normTitle(other) === key)) {
    return "YouTube title duplicates another queued video.";
  }
  return null;
}
function scriptSentences(text3) {
  return text3.replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").split(new RegExp("(?<=[.!?])\\s+")).map((s) => s.trim()).filter((s) => s.length > 0);
}
function stamp(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function chapterLabel(text3) {
  const words2 = text3.replace(/[<>]/g, "").split(/\s+/).filter(Boolean).slice(0, 8);
  return words2.join(" ").replace(/[.!?]+$/, "").slice(0, 48).trim();
}
function youtubeChapterLines(script, durationSeconds) {
  if (!Number.isFinite(durationSeconds) || durationSeconds < 60) return null;
  const source = script.replace(/\s+/g, " ").trim();
  if (!source) return null;
  const sentences = scriptSentences(source);
  const units = sentences.length >= 3 ? sentences : chunkWords(source, 3);
  if (units.length < 3) return null;
  const weights = units.map((u) => u.split(/\s+/).filter(Boolean).length || 1);
  const total = weights.reduce((a, b) => a + b, 0);
  let t = 0;
  const raw = units.map((unit, i) => {
    const at = t;
    t += weights[i] / total * durationSeconds;
    return [at, chapterLabel(unit)];
  });
  const kept = [[0, raw[0][1]]];
  for (let i = 1; i < raw.length; i++) {
    const last = kept[kept.length - 1];
    if (raw[i][0] - last[0] >= 10) kept.push([raw[i][0], raw[i][1]]);
    else last[1] = chapterLabel(`${last[1]} ${raw[i][1]}`);
  }
  while (kept.length > 3 && durationSeconds - kept[kept.length - 1][0] < 10) {
    const dropped = kept.pop();
    if (dropped) kept[kept.length - 1][1] = chapterLabel(`${kept[kept.length - 1][1]} ${dropped[1]}`);
  }
  if (kept.length < 3) return null;
  if (durationSeconds - kept[kept.length - 1][0] < 10) return null;
  return kept.map(([at, label]) => `${stamp(at)} ${label}`);
}
function chunkWords(text3, n) {
  const words2 = text3.split(/\s+/).filter(Boolean);
  if (words2.length < n) return [];
  const size = Math.ceil(words2.length / n);
  const out = [];
  for (let i = 0; i < n; i++) {
    const slice = words2.slice(i * size, (i + 1) * size);
    if (slice.length) out.push(slice.join(" "));
  }
  return out;
}
function normFiller(text3) {
  return String(text3 || "").toLowerCase().replace(/[’']/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim();
}
function knownFillerHookIn(line) {
  const text3 = normFiller(line);
  if (!text3) return "";
  for (const hook of KNOWN_FILLER_HOOKS) {
    const h = normFiller(hook);
    if (h && text3.startsWith(h)) return hook;
  }
  return "";
}
function youtubeSeoFromAiMeta(aiMeta) {
  if (!aiMeta || typeof aiMeta !== "object") return {};
  const draft = aiMeta.post && typeof aiMeta.post === "object" ? aiMeta.post : null;
  const tags = Array.isArray(draft == null ? void 0 : draft.hashtags) ? draft.hashtags.map((tag) => String(tag)) : [];
  const cover = typeof aiMeta.coverUrl === "string" ? aiMeta.coverUrl.trim() : "";
  const categoryId = typeof aiMeta.youtubeCategoryId === "string" ? aiMeta.youtubeCategoryId.trim() : "";
  return __spreadValues(__spreadValues(__spreadValues({}, tags.length ? { tags } : {}), categoryId ? { categoryId } : {}), cover.startsWith("https://") ? { thumbnailUrl: cover } : {});
}
function validateSocialPost(post) {
  var _a2, _b;
  const rule = SOCIAL_CHANNEL_RULES[post.channel];
  if (!rule) return [`Unknown channel ${String(post.channel)}.`];
  const problems = [];
  const images = (_a2 = post.imageUrls) != null ? _a2 : [];
  const video = ((_b = post.videoUrl) == null ? void 0 : _b.trim()) || "";
  if (!rule.available) problems.push(`${rule.label} publishing is not available yet.`);
  if (!rule.formats.includes(post.format)) {
    problems.push(`${rule.label} does not support ${post.format} posts. Use ${rule.formats.join(", ")}.`);
  }
  if (post.caption.length > rule.captionMax) {
    problems.push(`${rule.label} captions are limited to ${rule.captionMax} characters.`);
  }
  const coverBesideVideo = rule.media === "video" && Boolean(video);
  if (!coverBesideVideo && images.length > rule.maxImages) {
    problems.push(
      rule.maxImages === 0 ? `${rule.label} posts take a video, not images.` : `${rule.label} takes at most ${rule.maxImages} image${rule.maxImages === 1 ? "" : "s"}.`
    );
  }
  for (const url of [...images, ...video ? [video] : [], ...post.linkUrl ? [post.linkUrl] : []]) {
    if (!isHttpsUrl(url)) problems.push(`${url} is not a public https URL.`);
  }
  if (rule.media === "video" && !video) problems.push(`${rule.label} needs a video.`);
  if (rule.media === "image_or_video" && !video && images.length === 0) {
    problems.push(`${rule.label} needs an image or a video.`);
  }
  if (post.format === "carousel" && images.length < 2) problems.push("A carousel needs at least 2 images.");
  if (post.format === "reel" && !video) problems.push("A reel needs a video.");
  if (post.format === "story" && images.length + (video ? 1 : 0) !== 1) {
    problems.push("A story takes exactly one image or one video.");
  }
  if (post.channel === "instagram" && video && post.format !== "reel" && post.format !== "story") {
    problems.push("Instagram videos post as a reel or a story.");
  }
  if (post.channel === "youtube" && !youtubeTitle(post)) problems.push("YouTube needs a title.");
  if (post.channel === "youtube" && post.title) {
    const reason = youtubeTitleBlocked(post.title, {
      topic: post.topic,
      brief: post.brief,
      queuedTitles: post.queuedTitles
    });
    if (reason) problems.push(reason);
  }
  if (post.channel === "youtube" && !post.caption.trim()) problems.push("YouTube needs a description.");
  if (post.channel === "youtube" && post.format !== "short" && post.format !== "reel" && !post.thumbnailUrl) {
    problems.push("YouTube needs a thumbnail.");
  }
  if (post.channel === "youtube" && post.thumbnailUrl && !isHttpsUrl(post.thumbnailUrl)) {
    problems.push("YouTube thumbnail must be a public https URL.");
  }
  if (post.channel === "google_business" && !post.caption.trim()) {
    problems.push("Google Business Profile posts need text.");
  }
  if (post.channel === "facebook" && !post.caption.trim() && images.length === 0 && !post.linkUrl) {
    problems.push("Facebook posts need text, a link, or an image.");
  }
  if (post.channel === "linkedin" && !post.caption.trim()) problems.push("LinkedIn posts need text.");
  if (post.visibility === "private" && !rule.supportsPrivate) {
    problems.push(`${rule.label} has no private posts. Publish publicly and delete it afterwards.`);
  }
  return problems;
}
function withSocialUtm(url, opts) {
  let u;
  try {
    u = new URL(url);
  } catch (e) {
    return url;
  }
  u.searchParams.set("utm_source", opts.channel);
  u.searchParams.set("utm_medium", "social");
  u.searchParams.set("utm_campaign", opts.campaign);
  if (opts.content) u.searchParams.set("utm_content", opts.content);
  return u.toString();
}
var SOCIAL_CHANNEL_RULES, YOUTUBE_TITLE_MAX, PAIN_TITLE, YOUTUBE_INTERNAL_PAGE_NAMES, YOUTUBE_STAFF_NAV_SECTION_LABELS, TAG_STOP, KNOWN_FILLER_HOOKS, UNPUBLISHED_SOCIAL_WORKSPACES;
var init_policy = __esm({
  "src/policy.ts"() {
    "use strict";
    init_brand_identity();
    SOCIAL_CHANNEL_RULES = {
      facebook: {
        label: "Facebook",
        provider: "meta",
        formats: ["feed", "carousel"],
        captionMax: 63206,
        maxImages: 10,
        media: "none",
        supportsPrivate: true,
        canDelete: true,
        available: true
      },
      instagram: {
        label: "Instagram",
        provider: "meta",
        formats: ["feed", "carousel", "story", "reel"],
        captionMax: 2200,
        maxImages: 10,
        media: "image_or_video",
        supportsPrivate: false,
        canDelete: false,
        available: true
      },
      youtube: {
        label: "YouTube",
        provider: "youtube",
        formats: ["video", "short"],
        captionMax: 5e3,
        titleMax: 100,
        maxImages: 0,
        media: "video",
        supportsPrivate: true,
        canDelete: true,
        available: true
      },
      tiktok: {
        label: "TikTok",
        provider: "tiktok",
        formats: ["video"],
        captionMax: 2200,
        maxImages: 0,
        media: "video",
        supportsPrivate: true,
        canDelete: false,
        available: true
      },
      google_business: {
        label: "Google Business Profile",
        provider: "google_business",
        formats: ["feed"],
        captionMax: 1500,
        maxImages: 1,
        media: "none",
        supportsPrivate: false,
        canDelete: true,
        available: true
      },
      linkedin: {
        label: "LinkedIn",
        provider: "linkedin",
        formats: ["feed"],
        captionMax: 3e3,
        maxImages: 1,
        media: "none",
        supportsPrivate: false,
        canDelete: true,
        available: true
      }
    };
    YOUTUBE_TITLE_MAX = 70;
    PAIN_TITLE = /^(stop|tired of|are you|discover|demonstrate|showcase|educate|transform|see how|show how|difficulty|lack of|struggling|fragmented)\b/i;
    YOUTUBE_INTERNAL_PAGE_NAMES = [
      "school client staff",
      "client staff home",
      "client staff",
      "family member hub",
      "member hub",
      "customer video home",
      "create video job",
      "peaks discovery",
      "staff workspace",
      "client member portal",
      "customer marketing website",
      "pto membership roster",
      // Staff home section labels (multi-word; safe for substring match)
      "day to day",
      "staff home",
      "programs & events",
      "comms & marketing",
      "the store"
    ];
    YOUTUBE_STAFF_NAV_SECTION_LABELS = [
      "day to day",
      "families",
      "programs",
      "programs & events",
      "money",
      "the store",
      "comms & marketing",
      "website",
      "site",
      "help",
      "staff home"
    ];
    TAG_STOP = new Set(
      "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had dont don\u2019t it\u2019s that\u2019s youre you\u2019re lets let\u2019s".split(" ")
    );
    KNOWN_FILLER_HOOKS = [
      "Rosters and payments stay together for the PTO.",
      "The board can see who joined and who paid.",
      "Account, children, calendar, shop, and surveys stay together.",
      "Parents stop opening a different app for each one.",
      "School activities, the calendar, and the shop stay in one parent place.",
      "One account covers what the school needs next.",
      "School calendars and payments stay in one parent place.",
      "Families see what is due without a second login.",
      "Unsure which Staff tool to open first?",
      `${brandDisplayName("pavilion")} puts the school day in one clear place.`,
      "Dispatch updates land while the crew is still on the job.",
      "The office and the field see the same status.",
      "Customers get a portal they will actually use.",
      "Job updates and requests stay in one place.",
      "The website does the daily work, not just the brochure.",
      "Leads get a next step instead of a dead page.",
      "A working site answers leads while the team is on a job.",
      "Customers and the office share one live conversation.",
      "Customers see job status as it changes.",
      "They open one portal instead of calling the office.",
      "Quotes, scheduling, and the customer portal share one system.",
      "A static page cannot do that work.",
      "Client messages and job status live in one place.",
      "Nothing sits in a second inbox the crew never sees.",
      "Customers see job status and can send a service request.",
      "A missed call does not have to become a lost lead.",
      "The site is built to bring in the next client.",
      "It does more than sit there looking finished.",
      "Customers open the job and see where it stands.",
      "They are not left waiting for a callback.",
      "Leads, jobs, and follow-up stay in one connected system.",
      "Work does not fall between separate tools.",
      "Jobs and the customers you serve stay in one desk.",
      "The office sees the same work the field sees.",
      "The site and the jobs run in one system.",
      "Leads do not die on a page that cannot reply.",
      "The next Short starts from a brief, not a blank page.",
      "The plan and the job stay on one path.",
      "Peaks, jobs, and channels stay in one creator hub.",
      "You stop keeping a tab open for each step.",
      "See what viewers are watching while you are still live.",
      "Post that moment instead of guessing later.",
      "See which live moments people watch again.",
      "Those are the clips worth posting.",
      "Catch the peak moment while the stream is still live.",
      "Turn that moment into something people can share.",
      "Live engagement becomes a Short people can share.",
      "You do not wait until the stream is over to start.",
      "Share the peak before a long edit gets in the way.",
      "The moment is still the moment people came for.",
      "The best minutes of a live stream become a Short you can post.",
      "You are not hunting through the whole recording.",
      "Here is the walkthrough.",
      "The work is on one page.",
      "Quotes, jobs, and follow-up stay in one system.",
      "The crew and the office see the same work.",
      "Quotes, jobs, and follow-up share one desk.",
      "Nothing waits in a tool the crew does not open.",
      "The best minute of a live stream is ready to post.",
      "You do not scrub the whole recording to find it.",
      "A shorter cut of the live stream is ready to share.",
      "The moment people stayed for is the moment you post.",
      "The school week stays in one place for parents.",
      "Dates, payments, and updates are on the same page.",
      "School news and payments stay together.",
      "Parents see what is next without another login.",
      "See the site, the portal, and the staff desk.",
      "The walkthrough covers the marketing site, the customer portal, and the staff desk."
    ];
    UNPUBLISHED_SOCIAL_WORKSPACES = ["riverside", "northline"];
  }
});

// src/preflight/visual-checks.ts
function hex2(n) {
  return Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
}
function rgbToHex(r, g, b) {
  return `#${hex2(r)}${hex2(g)}${hex2(b)}`;
}
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function toLab(r, g, b) {
  const lin = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const R = lin(r);
  const G = lin(g);
  const B = lin(b);
  const x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t) => t > 8856e-6 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}
function deltaE(a, b) {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  if (!x || !y) return Infinity;
  const p = toLab(...x);
  const q = toLab(...y);
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}
function isChromatic(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max < 40) return false;
  const sat = max === 0 ? 0 : (max - min) / max;
  return sat > 0.25 && max - min > 30;
}
function imageColorStats(px, top = 8) {
  const buckets = /* @__PURE__ */ new Map();
  const step2 = Math.max(1, Math.floor(px.width * px.height / 4e4));
  let total = 0;
  for (let i = 0; i < px.width * px.height; i += step2) {
    const o = i * 4;
    if (px.data[o + 3] !== void 0 && px.data[o + 3] < 128) continue;
    const r = px.data[o];
    const g = px.data[o + 1];
    const b = px.data[o + 2];
    const key = r >> 4 << 8 | g >> 4 << 4 | b >> 4;
    const e = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 };
    e.n++;
    e.r += r;
    e.g += g;
    e.b += b;
    buckets.set(key, e);
    total++;
  }
  const all = [...buckets.values()].map((e) => ({ hex: rgbToHex(e.r / e.n, e.g / e.n, e.b / e.n), n: e.n, chroma: isChromatic(e.r / e.n, e.g / e.n, e.b / e.n) }));
  const chromN = all.filter((c) => c.chroma).reduce((s, c) => s + c.n, 0);
  all.sort((a, b) => b.n - a.n);
  return { colors: all.slice(0, top).map((c) => ({ hex: c.hex, share: total ? c.n / total : 0, chroma: c.chroma })), chromaticShare: total ? chromN / total : 0 };
}
function paletteProblem(stats, palette) {
  const pal = palette.filter((h) => hexToRgb(h));
  if (!pal.length) return "";
  const chrom = stats.colors.filter((c) => c.chroma);
  const chromTotal = chrom.reduce((s, c) => s + c.share, 0);
  if (!chromTotal) return "";
  let off = 0;
  const offColors = [];
  for (const c of chrom) {
    const share = c.share / chromTotal;
    if (share < PALETTE_MIN_SHARE) continue;
    const best = Math.min(...pal.map((p) => deltaE(c.hex, p)));
    if (best > PALETTE_MAX_DELTA_E) {
      off += share;
      offColors.push(`${c.hex} (${Math.round(share * 100)}%, \u0394E ${Math.round(best)})`);
    }
  }
  if (off <= PALETTE_MAX_OFF_SHARE) return "";
  return `The main colors are not the brand palette (${pal.join(", ")}): ${offColors.join(", ")} make up ${Math.round(off * 100)}% of the colored area.`;
}
function estimateTextLineHeightPx(px) {
  const { width: w, height: h, data } = px;
  if (w < 50 || h < 20) return null;
  const lum = (x, y) => {
    const o = (y * w + x) * 4;
    return 0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2];
  };
  const rowText = [];
  for (let y = 0; y < h; y++) {
    let edges = 0;
    for (let x = 1; x < w; x++) if (Math.abs(lum(x, y) - lum(x - 1, y)) > 60) edges++;
    rowText.push(edges / w > 0.02);
  }
  const bands = [];
  let run2 = 0;
  for (let y = 0; y <= h; y++) {
    if (y < h && rowText[y]) run2++;
    else {
      if (run2 >= 3 && run2 <= h / 4) bands.push(run2);
      run2 = 0;
    }
  }
  if (!bands.length) return null;
  bands.sort((a, b) => a - b);
  return bands[Math.floor(bands.length / 2)];
}
function feedTextHeightPx(lineHeightSourcePx, imageWidthPx) {
  return imageWidthPx > 0 ? lineHeightSourcePx * FEED_DISPLAY_WIDTH_PX / imageWidthPx : 0;
}
function isScreenshotImage(meta) {
  const m = meta || {};
  const src = String(m.imageSource || m.source || "").toLowerCase();
  return m.screenshot === true || /screen|capture/.test(src);
}
var PALETTE_MAX_DELTA_E, PALETTE_MIN_SHARE, PALETTE_MAX_OFF_SHARE, FEED_DISPLAY_WIDTH_PX, SCREENSHOT_MIN_FEED_TEXT_PX, pass2, skip2, brandPaletteCheck, screenshotReadableCheck, VISUAL_PREFLIGHT_CHECKS;
var init_visual_checks = __esm({
  "src/preflight/visual-checks.ts"() {
    "use strict";
    PALETTE_MAX_DELTA_E = 25;
    PALETTE_MIN_SHARE = 0.12;
    PALETTE_MAX_OFF_SHARE = 0.5;
    FEED_DISPLAY_WIDTH_PX = 375;
    SCREENSHOT_MIN_FEED_TEXT_PX = 9;
    pass2 = (reason = "Passed.") => ({ pass: true, reason });
    skip2 = (reason) => ({ pass: true, skipped: true, reason });
    brandPaletteCheck = {
      id: "image.brand-palette",
      // v2 (PLAT-927 D1, Rob 12/5): no palette configured is not measured (fails at approve / publish).
      version: 2,
      title: "Image colors are the brand's palette",
      appliesTo: { kinds: ["image"] },
      run(input) {
        var _a2, _b;
        const palette = ((_a2 = input.brand) == null ? void 0 : _a2.palette) || [];
        if (!palette.length && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No brand palette configured yet (checked at Approve)." };
        if (!palette.length) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: the brand kit has no palette configured." };
        const stats = (_b = input.facts) == null ? void 0 : _b.imageColors;
        if (!stats) return skip2("Colors not measured.");
        const problem = paletteProblem(stats, palette);
        if (!problem) return pass2();
        return { pass: false, measured: stats.colors.filter((c) => c.chroma).slice(0, 3).map((c) => c.hex).join(", "), limit: palette.join(", "), reason: problem, blocker: "source-material" };
      },
      howToPass: "The image's main colored areas are the brand kit's colors (within \u0394E 25); neutrals do not count.",
      manualFix: "Pick a gallery image in the brand's colors, or make a new image from the brand kit.",
      ladder: [
        { label: "Pick a gallery image in the brand's colors", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "off-palette" } }], blocker: "missing-asset" },
        { label: "Make a new image from the brand kit", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" },
        { label: "Make a new image again from the brand kit", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
      ]
    };
    screenshotReadableCheck = {
      id: "image.screenshot-readable",
      version: 1,
      title: "App screenshot readable at feed size",
      appliesTo: { kinds: ["image"] },
      run(input) {
        var _a2;
        const t = (_a2 = input.facts) == null ? void 0 : _a2.screenshotText;
        if (t === void 0) return { pass: true, notApplicable: true, reason: "Not an app screenshot." };
        if (t === null) return skip2("No text found to measure.");
        const feed = feedTextHeightPx(t.lineHeightPx, t.imageWidth);
        if (feed >= SCREENSHOT_MIN_FEED_TEXT_PX) return pass2();
        return {
          pass: false,
          measured: `${feed.toFixed(1)} px`,
          limit: `${SCREENSHOT_MIN_FEED_TEXT_PX} px at ${FEED_DISPLAY_WIDTH_PX} px wide`,
          reason: `The screenshot's text is about ${feed.toFixed(1)} px tall in the feed (${t.lineHeightPx} px lines on a ${t.imageWidth} px wide image); it needs ${SCREENSHOT_MIN_FEED_TEXT_PX} px to read on a phone.`,
          blocker: "source-material"
        };
      },
      howToPass: `Screenshot text shows at least ${SCREENSHOT_MIN_FEED_TEXT_PX} px tall when the image is ${FEED_DISPLAY_WIDTH_PX} px wide: crop to the part that matters, or capture at phone width.`,
      manualFix: "Capture the screen at a phone or narrow width, or crop to one card or button, then refit it to the channel canvas.",
      ladder: [
        { label: "Refit the screenshot onto the canvas (fills more of the frame)", directives: [{ kind: "image", set: { refit: "canvas" } }], blocker: "source-material" },
        { label: "Pick another gallery image (a closer capture)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "small-text" } }], blocker: "missing-asset" },
        { label: "Make a new image with large text", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
      ]
    };
    VISUAL_PREFLIGHT_CHECKS = [brandPaletteCheck, screenshotReadableCheck];
  }
});

// ../contracts/dist/chunk-ORMEWXMH.js
var __defProp2, __defProps2, __getOwnPropDescs2, __getOwnPropSymbols2, __hasOwnProp2, __propIsEnum2, __defNormalProp2, __spreadValues2, __spreadProps2;
var init_chunk_ORMEWXMH = __esm({
  "../contracts/dist/chunk-ORMEWXMH.js"() {
    "use strict";
    __defProp2 = Object.defineProperty;
    __defProps2 = Object.defineProperties;
    __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
    __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
    __hasOwnProp2 = Object.prototype.hasOwnProperty;
    __propIsEnum2 = Object.prototype.propertyIsEnumerable;
    __defNormalProp2 = (obj3, key, value) => key in obj3 ? __defProp2(obj3, key, { enumerable: true, configurable: true, writable: true, value }) : obj3[key] = value;
    __spreadValues2 = (a, b) => {
      for (var prop in b || (b = {}))
        if (__hasOwnProp2.call(b, prop))
          __defNormalProp2(a, prop, b[prop]);
      if (__getOwnPropSymbols2)
        for (var prop of __getOwnPropSymbols2(b)) {
          if (__propIsEnum2.call(b, prop))
            __defNormalProp2(a, prop, b[prop]);
        }
      return a;
    };
    __spreadProps2 = (a, b) => __defProps2(a, __getOwnPropDescs2(b));
  }
});

// ../contracts/dist/index.js
function defaultSurfaces(group) {
  if (group === "website") return ["website"];
  if (group === "portal") return ["portal"];
  if (group === "connect") return ["connect"];
  if (group === "platform") return ["platform"];
  return ["staff"];
}
function store() {
  const g = globalThis;
  let s = g[STORE_KEY];
  if (!s) {
    s = { config: { orgs: [], reservedDomainRoots: [] }, listeners: /* @__PURE__ */ new Set() };
    g[STORE_KEY] = s;
  }
  return s;
}
function cleanId(value) {
  return String(value || "").replace(/^www\./i, "").trim().toLowerCase();
}
function cleanProfile(p) {
  return __spreadProps2(__spreadValues2({}, p), {
    id: cleanId(p.id),
    aliases: (p.aliases || []).map(cleanId).filter(Boolean),
    aliasFragments: (p.aliasFragments || []).map(cleanId).filter(Boolean),
    bufferWorkspaces: (p.bufferWorkspaces || []).map(cleanId).filter(Boolean)
  });
}
function configuredClientOrgs() {
  return store().config.orgs;
}
function onClientOrgsChange(listener) {
  store().listeners.add(listener);
}
function resolveClientOrgs(clients) {
  return clients ? clients.map(cleanProfile) : configuredClientOrgs();
}
function def(label, unit, direction, desk, source, staleDays, window) {
  return { label, unit, direction, desk, source, staleDays, window };
}
function scorecardClients(clients) {
  return resolveClientOrgs(clients).filter((p) => p.scorecard !== false);
}
function marketingOrgIds(clients) {
  const ids = [...MARKETING_BRAND_ORG_IDS];
  for (const p of scorecardClients(clients)) if (!ids.includes(p.id)) ids.push(p.id);
  return ids;
}
function marketingOrgLabel(orgId, clients) {
  var _a2;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a2 = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a2.label) || orgId;
}
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
function socialSlotDayKey(at, timeZone = SOCIAL_DAY_SLOT_TIME_ZONE) {
  if (at === null || at === void 0 || at === "") return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function networkOf(value) {
  const n = value.trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  return n;
}
function socialSlotNetworks(channel2) {
  return String(channel2 || "").split("+").map(networkOf).filter(Boolean);
}
function socialSlotChannelsOverlap(a, b) {
  const left2 = socialSlotNetworks(a);
  if (!left2.length) return false;
  const right = new Set(socialSlotNetworks(b));
  return left2.some((n) => right.has(n));
}
function socialChannelDayClash(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const day = socialSlotDayKey(candidate.scheduledAt, tz);
  if (!day) return null;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    if (socialSlotDayKey(row.scheduledAt, tz) === day) return row;
  }
  return null;
}
function socialChannelDaysTaken(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  const out = /* @__PURE__ */ new Set();
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    const day = socialSlotDayKey(row.scheduledAt, tz);
    if (day) out.add(day);
  }
  return out;
}
var PROGRAM_MODULE_CONTRACT_VERSION, PROGRAM_MODULE_CAPABILITY, PROGRAM_MODULE_CONTRACTS, MODULE_PRODUCTS, MODULE_GROUPS, PRODUCT_MODULE_IDS, ALL, PAVILION, PAVILION_BR, BR, AF, RCG, MODULE_DEFINITIONS, MODULE_CATALOG, MODULE_PRESET_PAVILION_DEMO, CUSTOMER_EXCLUDED_MODULES, MODULE_PRESET_PAVILION_CUSTOMER, MODULE_PRESET_DEDICATED_SCHOOL, MODULE_PRESET_BR_STARTER, MODULE_PRESET_AF_STARTER, MODULE_PRESET_FLIPPA_LEAD_SITE, MODULE_PRESET_FLIPPA_TRADES_OS, MODULE_PRESET_FLIPPA_MEMBERSHIP, MODULE_PRESET_FLIPPA_PROGRAMS, MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER, MODULE_PRESET_FLIPPA_RETAIL, MODULE_PRESET_FLIPPA_FUNDRAISING, MODULE_PRESET_FLIPPA_SCHOOL_FULL, MODULE_PRESET_CEDAR_GROVE, MODULE_PRESET_FIELDLANE, LISTING_BASELINE_PRESETS, FLIPPA_MARKETPLACE_PRESETS, MODULE_PRESETS, productSet, moduleSet, groupSet, SOCIAL_HASHTAGS_MAX, SOCIAL_HASHTAG_LIMITS, BLOG_TITLE_BENEFIT_VERBS, BRIEF_IMPERATIVES, BRIEF_PAIN_LEADS, BRIEF_LEAD_RE, BENEFIT_VERB_RE, STORE_KEY, GSC_STALE_DAYS, GA4_STALE_DAYS, ADS_STALE_DAYS, KPI_METRICS, EXTRA_METRICS, METRICS, METRIC_IDS, BANNED_MARKETING_PHRASES, HOUSE_STYLE_SYSTEM_LINES, BANNED_RE, BR_DEMO_URL, PAV_DEMO_URL, BR_DEMO_LINE, PAV_DEMO_LINE, BR_COLD_BODY, AF_COLD_BODY, AF_COLD_BODY_B, AF_DP_COLD_BODY, AF_DP_COLD_BODY_B, OP_COLD_BODY, BR_BACKLINK_BODY, OP_BACKLINK_BODY, AF_BACKLINK_BODY, AF_DESIGN_PARTNER_STARTER_ID, OUTBOUND_COLD_STARTERS, PAV_FU_DEFAULT, PAV_FU_ENGAGED, PAV_BYE, BR_FU_DEFAULT, BR_FU_ENGAGED, BR_BYE, AF_FU_DEFAULT, AF_FU_ENGAGED, AF_BYE, OUTBOUND_BRAND_SEQUENCES, MARKETING_BRAND_ORG_IDS, MARKETING_BRAND_LABELS, MARKETING_ORG_IDS, MARKETING_ORG_LABELS, ORDER_PRODUCTS, labelPattern, ORDER_BILLING_EVENTS, productSet2, eventSet, AF_LONG_FORM_MIN_SECONDS, AF_TWITCH_AVG_STREAM_MIN_SECONDS, NOVA_PROSPECT_COUNTIES, MIDATLANTIC_PROSPECT_COUNTIES, SITE_BUILDER_LABEL, PAVILION_JUNK_EMAIL, NOISE_DOMAINS, SEO_FIX_CODE_CHANGE_ISSUE_IDS, CODE_CHANGE_SET, SOCIAL_DAY_SLOT_TIME_ZONE, SOCIAL_DAY_SLOT_STATUSES, ENTERPRISE_ROLES, ENTERPRISE_ROLE_LEVEL, BRAND_STAFF_ALLOWLIST_SOURCE;
var init_dist2 = __esm({
  "../contracts/dist/index.js"() {
    "use strict";
    init_chunk_ORMEWXMH();
    PROGRAM_MODULE_CONTRACT_VERSION = "programs.v1";
    PROGRAM_MODULE_CAPABILITY = {
      catalog: "programs.catalog",
      rollingEnrollment: "programs.rolling_enrollment",
      expressCheckout: "programs.express_checkout",
      roster: "programs.roster"
    };
    PROGRAM_MODULE_CONTRACTS = {
      "site.programs": {
        version: PROGRAM_MODULE_CONTRACT_VERSION,
        capabilities: [
          PROGRAM_MODULE_CAPABILITY.catalog,
          PROGRAM_MODULE_CAPABILITY.rollingEnrollment
        ]
      },
      "portal.programs": {
        version: PROGRAM_MODULE_CONTRACT_VERSION,
        capabilities: [PROGRAM_MODULE_CAPABILITY.expressCheckout]
      },
      "staff.programs": {
        version: PROGRAM_MODULE_CONTRACT_VERSION,
        capabilities: [PROGRAM_MODULE_CAPABILITY.roster]
      }
    };
    MODULE_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
    MODULE_GROUPS = [
      "website",
      "portal",
      "staff",
      "commerce",
      "comms",
      "finance",
      "connect",
      "platform"
    ];
    PRODUCT_MODULE_IDS = [
      "site.home",
      "site.marketing_pages",
      "site.programs",
      "site.events",
      "site.fundraising",
      "site.retail",
      "site.membership_public",
      "site.signups",
      "site.surveys",
      "site.donate",
      "site.p2p",
      "site.custom_pages",
      "site.blog",
      "portal.family",
      "portal.membership",
      "portal.messages",
      "portal.community",
      "portal.raise",
      "portal.store_card",
      "portal.programs",
      "staff.membership",
      "staff.members",
      "staff.messages",
      "staff.community",
      "staff.events",
      "staff.signups",
      "staff.programs",
      "staff.cms",
      "staff.pages",
      "staff.brand",
      "staff.blog",
      "staff.comms",
      "staff.newsletter",
      "staff.retail",
      "staff.discounts",
      "staff.pos",
      "staff.finance",
      "staff.budget",
      "staff.expenses",
      "staff.timesheets",
      "staff.tax",
      "staff.check_in",
      "staff.directory_print",
      "staff.sms",
      "staff.help",
      "connect.legacyCms",
      "connect.square",
      "connect.square_ach",
      "connect.plaid",
      "connect.gmail",
      "connect.twilio",
      "platform.trial",
      "platform.fleet",
      "rcg.pool",
      "rcg.email_outbound",
      "rcg.roles",
      "rcg.community",
      "rcg.social_extras",
      "br.scheduling",
      "br.invoices",
      "br.crm_pipeline",
      "br.client_portal",
      "af.overview",
      "af.customers",
      "af.users",
      "af.support",
      "af.sms",
      "af.phone",
      "af.chat",
      "af.crm",
      "af.permissions",
      "af.site",
      "af.content",
      "af.jobs",
      "af.review",
      "af.generate",
      "af.canva"
    ];
    ALL = ["pavilion", "businessrocket", "auraflux"];
    PAVILION = ["pavilion"];
    PAVILION_BR = ["pavilion", "businessrocket"];
    BR = ["businessrocket"];
    AF = ["auraflux"];
    RCG = ["rcg"];
    MODULE_DEFINITIONS = [
      ["site.home", "Public home", "website", PAVILION_BR, "Visitor home and primary landing"],
      ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR, "About, team, contact, legal"],
      ["site.programs", "Programs catalog", "website", PAVILION, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS["site.programs"]],
      ["site.events", "Events", "website", PAVILION_BR, "Public events and staff Events", ["website", "staff"]],
      ["site.fundraising", "Fundraising page", "website", PAVILION, "Public fundraising goals and sponsorships", ["website", "staff"]],
      ["site.retail", "Online store", "commerce", PAVILION, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
      ["site.membership_public", "Public plans / join", "website", PAVILION_BR, "Public plans and add-ons checkout entry"],
      ["site.signups", "Public sign-up sheets", "website", PAVILION_BR, "Participant sign-up pages", ["website"], ["staff.signups"]],
      ["site.surveys", "Public surveys", "website", PAVILION_BR, "Survey forms and results", ["website", "staff"]],
      ["site.donate", "Donate", "commerce", PAVILION, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
      ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
      ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
      ["site.blog", "Public blog", "website", PAVILION_BR, "Public blog index and posts", ["website", "staff"]],
      ["portal.family", "Member portal hub", "portal", PAVILION_BR, "Signed-in home for members"],
      ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
      ["portal.messages", "Portal inbox", "portal", PAVILION_BR, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
      ["portal.community", "Community feed", "portal", PAVILION_BR, "Group activity feed", ["portal", "staff"], ["portal.family"]],
      ["portal.raise", "Portal raise / share links", "portal", PAVILION, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
      ["portal.store_card", "Store card / prepaid", "portal", PAVILION, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
      ["portal.programs", "Portal program enroll", "portal", PAVILION, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS["portal.programs"]],
      ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR, "Manage plans, add-ons, and invites"],
      ["staff.members", "Staff members lookup", "staff", PAVILION_BR, "Account search and act-as"],
      ["staff.messages", "Staff messages", "staff", PAVILION_BR, "Send portal inbox notes"],
      ["staff.community", "Staff community moderate", "staff", PAVILION_BR, "Pin and hide community posts", ["staff"], ["portal.community"]],
      ["staff.events", "Staff events", "staff", PAVILION_BR, "Create and manage events"],
      ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR, "Shift and slot sheets"],
      ["staff.programs", "Staff programs", "staff", PAVILION, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS["staff.programs"]],
      ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR, "Page copy, navigation, and site settings", ["staff", "website"]],
      ["staff.pages", "Staff page sections", "staff", PAVILION_BR, "Live section canvas and page list"],
      ["staff.brand", "Staff brand", "staff", ALL, "Logo, colors, and fonts"],
      ["staff.blog", "Staff blog editor", "staff", PAVILION_BR, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
      ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR, "Communications calendar and campaigns"],
      ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
      ["staff.retail", "Staff retail", "commerce", PAVILION, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
      ["staff.discounts", "Discount codes", "commerce", PAVILION_BR, "Named percentage discount codes"],
      ["staff.pos", "In-person POS", "commerce", PAVILION_BR, "Terminal and in-person sales", ["staff"], ["connect.square"]],
      ["staff.finance", "Staff payments", "finance", PAVILION_BR, "Payment list and refunds"],
      ["staff.budget", "Budget", "finance", PAVILION_BR, "Budget lines and bank sync", ["staff"], ["connect.plaid"]],
      ["staff.expenses", "Expenses", "finance", PAVILION_BR, "Reimbursements and expense queue"],
      ["staff.timesheets", "Timesheets", "staff", PAVILION_BR, "Contractor and team hours"],
      ["staff.tax", "Tax form helpers", "finance", PAVILION_BR, "Contractor W-9 and filing worksheets"],
      ["staff.check_in", "Tablet check-in", "staff", PAVILION_BR, "Door or appointment check-in kiosk"],
      ["staff.directory_print", "Printable directory", "staff", PAVILION_BR, "Printable contact directory"],
      ["staff.sms", "Mass SMS", "comms", PAVILION_BR, "Mass text messaging", ["staff"], ["connect.twilio"]],
      ["staff.help", "Staff help", "staff", ALL, "In-app help and knowledge base"],
      ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION, "legacy CMS and members connector"],
      ["connect.square", "Square payments", "connect", PAVILION_BR, "Card checkout and point of sale"],
      ["connect.square_ach", "Square ACH", "connect", PAVILION_BR, "Bank account payment option", ["connect"], ["connect.square"]],
      ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR, "Bank feed for books"],
      ["connect.gmail", "Gmail send", "connect", ALL, "Workspace Gmail outreach"],
      ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR, "SMS carrier"],
      ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION, "Host-to-organization trial tenancy"],
      ["platform.fleet", "Platform fleet console", "platform", PAVILION, "Owner console for tenants and health"],
      ["br.scheduling", "Scheduling", "staff", BR, "Appointments and availability", ["website", "portal", "staff"]],
      ["br.invoices", "Invoices", "finance", BR, "Client invoices and pay links", ["portal", "staff"], ["connect.square"]],
      ["br.crm_pipeline", "CRM pipeline", "staff", BR, "Leads and deal stages"],
      ["br.client_portal", "Client portal (legacy light)", "portal", BR, "Legacy light portal for older clients"],
      ["af.overview", "Overview", "staff", AF, "Superadmin overview on app.auraflux.co"],
      ["af.customers", "Customers", "staff", AF, "Accounts in the superadmin. Not a paying-customer list"],
      ["af.users", "All users", "staff", AF, "Users in the superadmin. None are paying customers yet"],
      ["af.support", "Support inbox", "staff", AF, "Superadmin support inbox"],
      ["af.sms", "SMS inbox", "comms", AF, "Superadmin SMS inbox"],
      ["af.phone", "Phone", "comms", AF, "Superadmin phone"],
      ["af.chat", "Chat inbox", "comms", AF, "Superadmin chat inbox"],
      ["af.crm", "CRM", "staff", AF, "Superadmin CRM"],
      ["af.permissions", "Permissions", "staff", AF, "Superadmin permissions"],
      ["af.site", "Site editor", "staff", AF, "Company site editor. Not a customer website builder"],
      ["af.content", "App content", "staff", AF, "App content in the superadmin"],
      ["af.jobs", "All jobs", "staff", AF, "Operator job list"],
      ["af.review", "Review queue", "staff", AF, "Review queue"],
      ["af.generate", "Generate video", "staff", AF, "Video generation"],
      ["af.canva", "Canva images", "staff", AF, "Canva image generation"],
      // PLAT-577: RCG brand Staff desks (owners only). Modules live in @hskrg/rcg.
      ["rcg.pool", "Expert pool", "staff", RCG, "Referral expert pool, imports and verification", ["staff"]],
      ["rcg.email_outbound", "Referral email outbound", "comms", RCG, "Referral email drafts, warmup cap and sends", ["staff"], ["rcg.pool"]],
      ["rcg.roles", "Roles", "staff", RCG, "Open roles and who to refer for them", ["staff"]],
      ["rcg.community", "Community queue", "comms", RCG, "By-hand community posting queue (forums, groups)", ["staff"]],
      ["rcg.social_extras", "Social caps and kits", "staff", RCG, "Referral social caps and Fill kits", ["staff"]]
    ];
    MODULE_CATALOG = MODULE_DEFINITIONS.map(
      ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues2(__spreadValues2({
        id,
        label,
        group,
        products: [...products],
        summary,
        surfaces: surfaces ? [...surfaces] : defaultSurfaces(group)
      }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
    );
    MODULE_PRESET_PAVILION_DEMO = {
      id: "pavilion-demo",
      label: "Pavilion demo",
      product: "pavilion",
      modules: MODULE_CATALOG.filter(
        (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
      ).map(({ id }) => id),
      notes: "The Pavilion demo. Not a trial, and not a separate customer set."
    };
    CUSTOMER_EXCLUDED_MODULES = ["connect.legacyCms", "platform.fleet"];
    MODULE_PRESET_PAVILION_CUSTOMER = {
      id: "pavilion-customer",
      label: "Pavilion customer",
      product: "pavilion",
      modules: MODULE_PRESET_PAVILION_DEMO.modules.filter(
        (id) => !CUSTOMER_EXCLUDED_MODULES.includes(id)
      ),
      notes: "New Pavilion customer. Everything in the demo except legacy CMS and the owner fleet console."
    };
    MODULE_PRESET_DEDICATED_SCHOOL = {
      id: "dedicated-school",
      label: "Dedicated school",
      product: "pavilion",
      modules: MODULE_CATALOG.filter(
        (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
      ).map(({ id }) => id),
      notes: "Dedicated hosting for one school customer."
    };
    MODULE_PRESET_BR_STARTER = {
      id: "br-starter",
      label: "Business Rocket starter",
      product: "businessrocket",
      modules: MODULE_CATALOG.filter(
        (module2) => module2.products.includes("businessrocket") && module2.id !== "platform.trial"
      ).map(({ id }) => id),
      notes: "Starter features for a Business Rocket client. Not a trial."
    };
    MODULE_PRESET_AF_STARTER = {
      id: "af-starter",
      label: "AuraFlux portal",
      product: "auraflux",
      modules: MODULE_CATALOG.filter(
        (module2) => module2.products.includes("auraflux") && module2.id !== "platform.trial"
      ).map(({ id }) => id),
      notes: "Video production in the member portal. Not a website builder. Not a trial."
    };
    MODULE_PRESET_FLIPPA_LEAD_SITE = {
      id: "flippa-lead-site",
      label: "Flippa: Local Lead Site",
      product: "businessrocket",
      modules: [
        "site.home",
        "site.marketing_pages",
        "site.custom_pages",
        "site.blog",
        "site.surveys",
        "staff.cms",
        "staff.pages",
        "staff.brand",
        "staff.blog",
        "staff.help",
        "staff.members",
        "connect.gmail"
      ],
      notes: "App A1. Visitor site only. No member portal, trades, or school modules. Live deploy on a fresh domain."
    };
    MODULE_PRESET_FLIPPA_TRADES_OS = {
      id: "flippa-trades-os",
      label: "Flippa: Field Service OS",
      product: "businessrocket",
      modules: [
        "site.home",
        "site.marketing_pages",
        "site.custom_pages",
        "site.surveys",
        "br.client_portal",
        "br.scheduling",
        "br.invoices",
        "br.crm_pipeline",
        "staff.cms",
        "staff.pages",
        "staff.brand",
        "staff.members",
        "staff.finance",
        "staff.sms",
        "staff.check_in",
        "staff.help",
        "connect.square",
        "connect.gmail",
        "connect.twilio"
      ],
      notes: "App A2 (first Flippa listing). Site + client portal + Staff trades. No school family portal, programs, or P2P."
    };
    MODULE_PRESET_FLIPPA_MEMBERSHIP = {
      id: "flippa-membership",
      label: "Flippa: Membership Portal",
      product: "pavilion",
      modules: [
        "site.home",
        "site.marketing_pages",
        "site.membership_public",
        "site.custom_pages",
        "portal.family",
        "portal.membership",
        "portal.messages",
        "staff.membership",
        "staff.members",
        "staff.messages",
        "staff.cms",
        "staff.pages",
        "staff.brand",
        "staff.help",
        "connect.square",
        "connect.gmail"
      ],
      notes: "App A3. Membership site + family portal + Staff members. Club / association OS."
    };
    MODULE_PRESET_FLIPPA_PROGRAMS = {
      id: "flippa-programs",
      label: "Flippa: Programs & Enrichment",
      product: "pavilion",
      modules: [
        "site.home",
        "site.marketing_pages",
        "site.programs",
        "site.custom_pages",
        "portal.family",
        "portal.programs",
        "staff.programs",
        "staff.timesheets",
        "staff.members",
        "staff.cms",
        "staff.pages",
        "staff.brand",
        "staff.help",
        "connect.square",
        "connect.gmail"
      ],
      notes: "App A4. Programs catalog + portal enroll + Staff programs / timesheets."
    };
    MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER = {
      id: "flippa-events-volunteer",
      label: "Flippa: Events & Volunteer",
      product: "pavilion",
      modules: [
        "site.home",
        "site.marketing_pages",
        "site.events",
        "site.signups",
        "site.custom_pages",
        "staff.events",
        "staff.signups",
        "staff.cms",
        "staff.pages",
        "staff.brand",
        "staff.help",
        "connect.gmail"
      ],
      notes: "App A5. Events, public sign-up sheets, and Staff ops. Booster / nonprofit event desk."
    };
    MODULE_PRESET_FLIPPA_RETAIL = {
      id: "flippa-retail",
      label: "Marketplace: Retail / Store",
      product: "pavilion",
      modules: [
        "site.home",
        "site.marketing_pages",
        "site.retail",
        "site.custom_pages",
        "portal.family",
        "portal.store_card",
        "staff.retail",
        "staff.pos",
        "staff.discounts",
        "staff.cms",
        "staff.pages",
        "staff.brand",
        "staff.help",
        "connect.square",
        "connect.gmail"
      ],
      notes: "App A6. Online store, POS, discounts, and portal store card."
    };
    MODULE_PRESET_FLIPPA_FUNDRAISING = {
      id: "flippa-fundraising",
      label: "Flippa: Fundraising",
      product: "pavilion",
      modules: [
        "site.home",
        "site.marketing_pages",
        "site.fundraising",
        "site.donate",
        "site.p2p",
        "site.custom_pages",
        "portal.family",
        "portal.raise",
        "staff.cms",
        "staff.pages",
        "staff.brand",
        "staff.finance",
        "staff.help",
        "connect.square",
        "connect.gmail"
      ],
      notes: "App A7. Fundraising page, donate, P2P, and portal raise links."
    };
    MODULE_PRESET_FLIPPA_SCHOOL_FULL = {
      id: "flippa-school-full",
      label: "Flippa: School / PTO Full Stack",
      product: "pavilion",
      modules: [...MODULE_PRESET_PAVILION_CUSTOMER.modules],
      notes: "App A8. Full pavilion-customer three surfaces (no legacy CMS, no fleet). Highest Flippa ask."
    };
    MODULE_PRESET_CEDAR_GROVE = {
      id: "cedar-grove",
      label: "Cedar Grove (community portal)",
      product: "pavilion",
      modules: [...MODULE_PRESET_FLIPPA_SCHOOL_FULL.modules],
      brandPackSlug: "cedar-grove",
      notes: "Clones the Cedar Grove baseline: pages, copy, role cards, and modules. Your organization name replaces Cedar Grove."
    };
    MODULE_PRESET_FIELDLANE = {
      id: "fieldlane",
      label: "Fieldlane (field service)",
      product: "businessrocket",
      modules: [...MODULE_PRESET_FLIPPA_TRADES_OS.modules],
      brandPackSlug: "fieldlane",
      notes: "Clones the Fieldlane baseline: pages, copy, role cards, and modules. Your business name replaces Fieldlane."
    };
    LISTING_BASELINE_PRESETS = [
      MODULE_PRESET_CEDAR_GROVE,
      MODULE_PRESET_FIELDLANE
    ];
    FLIPPA_MARKETPLACE_PRESETS = [
      MODULE_PRESET_FLIPPA_LEAD_SITE,
      MODULE_PRESET_FLIPPA_TRADES_OS,
      MODULE_PRESET_FLIPPA_MEMBERSHIP,
      MODULE_PRESET_FLIPPA_PROGRAMS,
      MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
      MODULE_PRESET_FLIPPA_RETAIL,
      MODULE_PRESET_FLIPPA_FUNDRAISING,
      MODULE_PRESET_FLIPPA_SCHOOL_FULL
    ];
    MODULE_PRESETS = [
      MODULE_PRESET_PAVILION_DEMO,
      MODULE_PRESET_PAVILION_CUSTOMER,
      MODULE_PRESET_DEDICATED_SCHOOL,
      MODULE_PRESET_BR_STARTER,
      MODULE_PRESET_AF_STARTER,
      ...FLIPPA_MARKETPLACE_PRESETS,
      ...LISTING_BASELINE_PRESETS
    ];
    productSet = new Set(MODULE_PRODUCTS);
    moduleSet = new Set(PRODUCT_MODULE_IDS);
    groupSet = new Set(MODULE_GROUPS);
    SOCIAL_HASHTAGS_MAX = 5;
    SOCIAL_HASHTAG_LIMITS = {
      instagram: { min: 3, max: 5 },
      facebook: { min: 1, max: 3 },
      linkedin: { min: 3, max: 5 },
      tiktok: { min: 3, max: 5 },
      youtube: { min: 3, max: 5 },
      google_business: { min: 0, max: 0 }
    };
    BLOG_TITLE_BENEFIT_VERBS = ["Simplify", "Build", "Streamline", "Migrate"];
    BRIEF_IMPERATIVES = [
      "show",
      "demo",
      "demonstrate",
      "showcase",
      "teach",
      "highlight",
      "explain",
      "illustrate",
      "emphasize",
      "emphasise",
      "discuss",
      "describe",
      "educate"
    ];
    BRIEF_PAIN_LEADS = ["worrying", "struggling", "dealing", "inconvenient"];
    BRIEF_LEAD_RE = new RegExp(`^(?:${[...BRIEF_IMPERATIVES, ...BRIEF_PAIN_LEADS].join("|")})\\b`, "i");
    BENEFIT_VERB_RE = new RegExp(`^(?:${BLOG_TITLE_BENEFIT_VERBS.join("|")})\\b`);
    STORE_KEY = /* @__PURE__ */ Symbol.for("@hskrg/contracts/client-orgs");
    GSC_STALE_DAYS = 4;
    GA4_STALE_DAYS = 2;
    ADS_STALE_DAYS = 2;
    KPI_METRICS = {
      "seo.health_open": def("Open SEO health issues", "count", "down", "seo", "internal", null, "snapshot"),
      "seo.money_urls_indexed_pct": def("Money URLs indexed", "pct", "up", "seo", "gsc", GSC_STALE_DAYS, "snapshot"),
      "seo.organic_clicks": def("Organic clicks", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
      "seo.organic_impressions": def("Organic impressions", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
      "seo.organic_sessions": def("Organic sessions", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
      "seo.posts_published": def("Blog posts published", "count", "up", "seo", "internal", null, "day"),
      "seo.referring_domains": def("Referring domains", "count", "up", "seo", "internal", null, "snapshot"),
      "seo.top10_keywords": def("Top 10 keywords", "count", "up", "seo", "internal", null, "snapshot"),
      "seo.keyword_briefs": def("Keyword briefs", "count", "up", "seo", "internal", null, "day"),
      "seo.fixes_applied": def("SEO fixes applied", "count", "up", "seo", "internal", null, "day"),
      "seo.backlink_wins": def("Backlink wins", "count", "up", "seo", "internal", null, "day"),
      "social.posts_published": def("Social posts published", "count", "up", "social", "internal", null, "day"),
      "ads.leads": def("Ads leads", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
      "outbound.replies": def("Outbound replies", "count", "up", "outbound", "outbound", null, "day"),
      "outbound.emails_sent": def("Outbound emails sent", "count", "up", "outbound", "outbound", null, "day"),
      "outbound.calls_made": def("Outbound calls made", "count", "up", "outbound", "outbound", null, "day")
    };
    EXTRA_METRICS = {
      "funnel.opt_ins": def("Opt-ins", "count", "up", "funnel", "crm", null, "day"),
      "funnel.opt_ins_week7": def("Opt-ins (7d)", "count", "up", "funnel", "crm", null, "week7"),
      // PLAT-823: the 7-day totals brands used to send in the day fields of the same names.
      "seo.posts_published_week7": def("Blog posts published (7d)", "count", "up", "seo", "internal", null, "week7"),
      "social.posts_published_week7": def("Social posts published (7d)", "count", "up", "social", "internal", null, "week7"),
      "seo.keyword_briefs_week7": def("Keyword briefs (7d)", "count", "up", "seo", "internal", null, "week7"),
      "seo.fixes_applied_week7": def("SEO fixes applied (7d)", "count", "up", "seo", "internal", null, "week7"),
      "ads.leads_week7": def("Ads leads (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
      "sales.orders": def("Paid orders", "count", "up", "sales", "crm", null, "day"),
      // PLAT-624: GA4 sessions by channel (AI assistants is its own channel) and AI assistant referrals.
      "seo.sessions": def("Site sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
      "seo.key_events": def("Key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
      "seo.ai_sessions": def("AI assistant sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
      "seo.ai_key_events": def("AI assistant key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
      "blog.pageviews_day": def("Blog pageviews", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
      "blog.pageviews_week7": def("Blog pageviews (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
      "blog.users_day": def("Blog users", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
      "blog.users_week7": def("Blog users (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
      "blog.avg_engagement_sec": def("Blog avg engagement", "seconds", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
      "blog.engagement_rate": def("Blog engagement rate", "ratio", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
      "blog.scroll90_pct": def("Blog 90% scroll", "pct", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
      "blog.cta_clicks": def("Blog CTA clicks", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
      "blog.conversions": def("Blog conversions", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
      "blog.gsc_clicks": def("Blog search clicks", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
      "blog.gsc_impressions": def("Blog search impressions", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
      "blog.gsc_avg_position": def("Blog avg search position", "position", "down", "blog", "gsc", GSC_STALE_DAYS, "week7"),
      "blog.posts_published_day": def("Blog posts published (day)", "count", "up", "blog", "internal", null, "day"),
      "outbound.target_per_weekday": def("Outbound weekday target", "count", "neutral", "outbound", "outbound", null, "day"),
      "outbound.sent_day": def("Outbound sequence sends", "count", "up", "outbound", "outbound", null, "day"),
      "outbound.sent_week7": def("Outbound sequence sends (7d)", "count", "up", "outbound", "outbound", null, "week7"),
      "ads.spend": def("Ads spend", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.clicks": def("Ads clicks", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.conversions": def("Ads conversions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.impressions": def("Ads impressions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.daily_budget": def("Ads daily budget", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.pacing_pct": def("Ads budget pacing", "pct", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.ctr": def("Ads CTR", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.cpc": def("Ads CPC", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.cpm": def("Ads CPM", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.conversion_rate": def("Ads conversion rate", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.cpa": def("Ads CPA", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.conversion_value": def("Ads conversion value", "usd", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.roas": def("Ads ROAS", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.frequency": def("Ads frequency", "ratio", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.reach": def("Ads reach", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
      "ads.spend_week7": def("Ads spend (7d)", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "week7"),
      "ads.clicks_week7": def("Ads clicks (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
      "ads.conversions_week7": def("Ads conversions (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
      "ads.meta_spend_week7": def("Meta Ads spend (7d)", "usd", "neutral", "ads", "meta", ADS_STALE_DAYS, "week7"),
      "ads.meta_clicks_week7": def("Meta Ads clicks (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
      "ads.meta_leads_week7": def("Meta Ads leads (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
      "nurture.sends_day": def("Nurture sends", "count", "up", "nurture", "nurture", null, "day"),
      "nurture.delivery_rate": def("Nurture delivery rate", "ratio", "up", "nurture", "nurture", null, "day"),
      "nurture.hard_bounces": def("Nurture hard bounces", "count", "down", "nurture", "nurture", null, "day"),
      "nurture.soft_bounces": def("Nurture soft bounces", "count", "down", "nurture", "nurture", null, "day"),
      "nurture.unique_opens": def("Nurture unique opens", "count", "up", "nurture", "nurture", null, "day"),
      "nurture.open_rate": def("Nurture open rate", "ratio", "up", "nurture", "nurture", null, "day"),
      "nurture.unique_clicks": def("Nurture unique clicks", "count", "up", "nurture", "nurture", null, "day"),
      "nurture.ctr": def("Nurture CTR", "ratio", "up", "nurture", "nurture", null, "day"),
      "nurture.ctor": def("Nurture CTOR", "ratio", "up", "nurture", "nurture", null, "day"),
      "nurture.conversions": def("Nurture conversions", "count", "up", "nurture", "nurture", null, "day"),
      "nurture.conversion_rate": def("Nurture conversion rate", "ratio", "up", "nurture", "nurture", null, "day"),
      "nurture.attributed_revenue": def("Nurture attributed revenue", "usd", "up", "nurture", "nurture", null, "day"),
      "nurture.revenue_per_recipient": def("Nurture revenue per recipient", "usd", "up", "nurture", "nurture", null, "day"),
      "nurture.median_optin_to_conversion_hours": def("Median opt-in to conversion", "hours", "down", "nurture", "nurture", null, "day"),
      "nurture.unsubscribe_rate": def("Nurture unsubscribe rate", "ratio", "down", "nurture", "nurture", null, "day"),
      "nurture.spam_complaint_rate": def("Nurture spam complaint rate", "ratio", "down", "nurture", "nurture", null, "day"),
      "nurture.sends_week7": def("Nurture sends (7d)", "count", "up", "nurture", "nurture", null, "week7"),
      "nurture.opens_week7": def("Nurture opens (7d)", "count", "up", "nurture", "nurture", null, "week7"),
      "nurture.clicks_week7": def("Nurture clicks (7d)", "count", "up", "nurture", "nurture", null, "week7"),
      "meta.page_views_week7": def("Facebook page views (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
      "meta.page_unique_week7": def("Facebook unique viewers (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
      "meta.page_engagements_week7": def("Facebook engagements (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
      "meta.page_views_prior": def("Facebook page views (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
      "meta.page_unique_prior": def("Facebook unique viewers (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
      "meta.page_engagements_prior": def("Facebook engagements (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
      "meta.ig_reach_week7": def("Instagram reach (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
      "meta.ig_reach_prior": def("Instagram reach (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
      "meta.ig_media": def("Instagram media posted", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
      "meta.ig_engagement": def("Instagram engagement", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
      "social_desk.scheduled": def("Social scheduled", "count", "neutral", "social", "internal", null, "snapshot"),
      "social_desk.drafts": def("Social drafts", "count", "neutral", "social", "internal", null, "snapshot"),
      "social_desk.published_day": def("Social published (day)", "count", "up", "social", "internal", null, "day"),
      "social_desk.next7": def("Social queued next 7d", "count", "up", "social", "internal", null, "snapshot"),
      "social_desk.open_slots": def("Social open slots", "count", "down", "social", "internal", null, "snapshot"),
      "social_desk.awaiting_ok": def("Social awaiting approval", "count", "down", "social", "internal", null, "snapshot"),
      "social_desk.failed": def("Social failed posts", "count", "down", "social", "internal", null, "snapshot"),
      // PLAT-570 (PLAT-468 S13): YouTube and CRM leads, brand-level first.
      // Views and watch time are what the brand's slice already reads for its YouTube row (the digest's
      // social block); subscribers is the channel's lifetime count (YouTube Data API channels.list,
      // youtube.readonly) when a slice reports it. Watch time is not in the Data API: it is reported
      // only where the brand's existing YouTube pull already has it.
      "youtube.views_day": def("YouTube views", "count", "up", "social", "youtube", null, "day"),
      "youtube.watch_minutes_day": def("YouTube watch minutes", "count", "up", "social", "youtube", null, "day"),
      "youtube.views_week7": def("YouTube views (7d)", "count", "up", "social", "youtube", null, "week7"),
      "youtube.subscribers": def("YouTube subscribers", "count", "up", "social", "youtube", null, "snapshot"),
      // PLAT-570 (S13 part 2): the rest of the same YouTube row (BR's existing YouTube Analytics pull
      // already reads likes, comments and shares for the day and the 7 days). No new API call.
      "youtube.likes_day": def("YouTube likes", "count", "up", "social", "youtube", null, "day"),
      "youtube.comments_day": def("YouTube comments", "count", "up", "social", "youtube", null, "day"),
      "youtube.shares_day": def("YouTube shares", "count", "up", "social", "youtube", null, "day"),
      "youtube.watch_minutes_week7": def("YouTube watch minutes (7d)", "count", "up", "social", "youtube", null, "week7"),
      // New lead records in the brand's own CRM store that day (not opt-ins, not ad leads).
      "crm.leads_day": def("CRM leads", "count", "up", "funnel", "crm", null, "day")
    };
    METRICS = __spreadValues2(__spreadValues2({}, KPI_METRICS), EXTRA_METRICS);
    METRIC_IDS = Object.keys(METRICS);
    BANNED_MARKETING_PHRASES = [
      "Delve",
      "Game-changer",
      "Unleash",
      "In today's fast-paced world",
      "Unlock your potential"
    ];
    HOUSE_STYLE_SYSTEM_LINES = [
      "Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.",
      "Never use em dashes or en dashes.",
      "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.",
      `Banned words and phrases: ${BANNED_MARKETING_PHRASES.join(", ")}, and passive academic filler.`,
      "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."
    ];
    BANNED_RE = new RegExp(
      `\\b(${BANNED_MARKETING_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
      "gi"
    );
    BR_DEMO_URL = "https://homeservicesportal.com";
    PAV_DEMO_URL = "https://communityboardhq.com";
    BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
    PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
    BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?

Best,
{{sender_name|Rob}}`;
    AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.

Peace,
{{sender_name|Rob}}`;
    AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
    AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.

Peace,
{{sender_name|Rob}}`;
    AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
    OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?

Best,
{{sender_name|Rob}}`;
    BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
    OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
    AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
    AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
    OUTBOUND_COLD_STARTERS = {
      businessrocket: [
        {
          id: "br-ops-pdf",
          label: "Ops question (customer)",
          intent: "customer",
          variants: [
            {
              subject: "Ideas for {{company|your shop}}'s operations",
              body: BR_COLD_BODY
            },
            {
              subject: "Quick ops question for {{first_name|you}}",
              body: BR_COLD_BODY
            }
          ]
        },
        {
          id: "br-backlink-exchange",
          label: "Backlink exchange (want / offer)",
          intent: "backlink",
          variants: [
            {
              subject: "Editorial exchange for {{company|your site}}",
              body: BR_BACKLINK_BODY
            },
            {
              subject: "Link swap idea for {{company|your page}}",
              body: BR_BACKLINK_BODY
            }
          ]
        }
      ],
      auraflux: [
        {
          id: "af-creator-trial",
          label: "Free 7-day Peaks trial (no card)",
          intent: "customer",
          variants: [
            {
              subject: "Free 7 days on {{company|your}} Peaks workflow",
              body: AF_COLD_BODY
            },
            {
              subject: "Invite: free 7-day Peaks trial for {{company|your channel}}",
              body: AF_COLD_BODY_B
            }
          ]
        },
        {
          // PLAT-714: campaign "Creators Peaks free trial Nov 2026" (cmp_j3MSKA2GKO0n). Id kept so that
          // campaign keeps working; same 7-day, free, no-card offer as af-creator-trial.
          id: AF_DESIGN_PARTNER_STARTER_ID,
          label: "Free 7-day Peaks trial, testing pitch (no card)",
          intent: "customer",
          variants: [
            {
              subject: "Free 7-day Peaks trial for {{company|your}} workflow",
              body: AF_DP_COLD_BODY
            },
            {
              subject: "Invite: free 7-day Peaks trial, no card, for {{company|your channel}}",
              body: AF_DP_COLD_BODY_B
            }
          ]
        },
        {
          id: "af-backlink-exchange",
          label: "Backlink exchange (want / offer)",
          intent: "backlink",
          variants: [
            {
              subject: "Editorial exchange for {{company|your site}}",
              body: AF_BACKLINK_BODY
            },
            {
              subject: "Peaks resource cite for {{company|your page}}",
              body: AF_BACKLINK_BODY
            }
          ]
        }
      ],
      pavilion: [
        {
          id: "op-board-pdf",
          label: "Board continuity PDF ask (customer)",
          intent: "customer",
          variants: [
            {
              subject: "Continuity for {{company|your school}}'s board year",
              body: OP_COLD_BODY
            },
            {
              subject: "Keeping {{company|your school}}'s parent site with the board",
              body: OP_COLD_BODY
            }
          ]
        },
        {
          id: "op-backlink-exchange",
          label: "Backlink exchange (want / offer)",
          intent: "backlink",
          variants: [
            {
              subject: "Editorial exchange for {{company|your site}}",
              body: OP_BACKLINK_BODY
            },
            {
              subject: "Continuity resource cite for {{company|your page}}",
              body: OP_BACKLINK_BODY
            }
          ]
        }
      ]
    };
    PAV_FU_DEFAULT = `Hi {{first_name|there}},

I know running the parent board keeps you buried, so I will keep this brief.

Did you get a chance to look over the continuity note for {{company|your school}}? It covers how files, forms, and the parent site stay with the board when officers change.

If you have 60 seconds, is that something your board would want this term? A simple yes or no is fine.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
    PAV_FU_ENGAGED = `Hi {{first_name|there}},

I will keep this even shorter.

Is board continuity still on the list for {{company|your school}} this year? I can send the short playbook if that would help the officers.

A one-word reply works.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
    PAV_BYE = `Hi {{first_name|there}},

I have not heard back, so I am assuming your calendar is packed or the timing is not right for {{company|your school}} right now.

I am closing this thread so I do not clutter your inbox.

If things open up later and you want to revisit how we help parent groups keep board continuity, you can reach me here.

Thanks for everything you do for the local school community.

Best,
{{sender_name|Rob}}`;
    BR_FU_DEFAULT = `Hi {{first_name|there}},

Following up on my last note. I know you're likely on a job site right now.

Business Rocket keeps dispatch, job updates and customer messages in one place, so your crew isn't chasing group texts and customers get updates without having to call.

Worth a quick look? Reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
    BR_FU_ENGAGED = `Hi {{first_name|there}},

Circling back once on dispatch at {{company|your shop}}.

When job updates and customer messages live in one place, the office stops relaying texts and customers stop calling to ask where the crew is.

If that would help, reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
    BR_BYE = `Hi {{first_name|there}},

I'll stop checking in for now. It sounds like the timing isn't right.

If dispatch and customer updates start piling up in group texts again, reply here and I'll send a quick walkthrough of Business Rocket.

Take care out there,
{{sender_name|Rob}}`;
    AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
    AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
    AF_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
    OUTBOUND_BRAND_SEQUENCES = {
      pavilion: {
        brand: "pavilion",
        label: "PTO board cadence (cold + FU + goodbye)",
        window: { timezone: "America/New_York", startHour: 8, endHour: 21, days: [1, 2, 3, 4, 5] },
        followUpDelayDays: 3,
        goodbyeDelayDays: 8,
        steps: [
          {
            id: "pav-cold",
            delayDays: 0,
            variants: OUTBOUND_COLD_STARTERS.pavilion[0].variants
          },
          {
            id: "pav-fu",
            delayDays: 3,
            variants: [
              { subject: "Quick question on continuity for {{company|your school}}", body: PAV_FU_DEFAULT },
              { subject: "One question on the continuity playbook", body: PAV_FU_ENGAGED }
            ]
          },
          {
            id: "pav-bye",
            delayDays: 8,
            variants: [{ subject: "Closing this loop on {{company|your school}}", body: PAV_BYE }]
          }
        ]
      },
      businessrocket: {
        brand: "businessrocket",
        label: "Trade shop cadence (cold + FU + goodbye)",
        window: { timezone: "America/New_York", startHour: 6, endHour: 18, days: [1, 2, 3, 4, 5, 6] },
        followUpDelayDays: 4,
        goodbyeDelayDays: 7,
        steps: [
          {
            id: "br-cold",
            delayDays: 0,
            variants: OUTBOUND_COLD_STARTERS.businessrocket[0].variants
          },
          {
            id: "br-fu",
            delayDays: 4,
            variants: [
              { subject: "Following up: dispatch at {{company|your shop}}", body: BR_FU_DEFAULT },
              { subject: "One place for dispatch and customer updates", body: BR_FU_ENGAGED }
            ]
          },
          {
            id: "br-bye",
            delayDays: 7,
            variants: [{ subject: "Closing the loop", body: BR_BYE }]
          }
        ]
      },
      auraflux: {
        brand: "auraflux",
        label: "Creator free-trial cadence (cold + FU + goodbye)",
        window: { timezone: "America/New_York", startHour: 13, endHour: 16, days: [1, 2, 3, 4] },
        followUpDelayDays: 2,
        goodbyeDelayDays: 5,
        steps: [
          {
            id: "af-cold",
            delayDays: 0,
            variants: OUTBOUND_COLD_STARTERS.auraflux[0].variants
          },
          {
            id: "af-fu",
            delayDays: 2,
            variants: [
              { subject: "Free 7-day trial still open for {{company|your channel}}", body: AF_FU_DEFAULT },
              { subject: "Your free Peaks trial is still open", body: AF_FU_ENGAGED }
            ]
          },
          {
            id: "af-bye",
            delayDays: 5,
            variants: [{ subject: "Closing the free trial invite for {{company|your channel}}", body: AF_BYE }]
          }
        ]
      }
    };
    MARKETING_BRAND_ORG_IDS = ["pavilion", "businessrocket", "auraflux", "rcg"];
    MARKETING_BRAND_LABELS = {
      pavilion: "Pavilion",
      businessrocket: "Business Rocket",
      auraflux: "AuraFlux",
      rcg: "RCG"
    };
    MARKETING_ORG_IDS = marketingOrgIds();
    MARKETING_ORG_LABELS = __spreadValues2({}, MARKETING_BRAND_LABELS);
    syncMarketingOrgs();
    onClientOrgsChange(syncMarketingOrgs);
    ORDER_PRODUCTS = ["pavilion", "businessrocket"];
    labelPattern = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
    ORDER_BILLING_EVENTS = [
      "payment_failed",
      "payment_recovered",
      "cancelled",
      "reactivated"
    ];
    productSet2 = new Set(ORDER_PRODUCTS);
    eventSet = new Set(ORDER_BILLING_EVENTS);
    AF_LONG_FORM_MIN_SECONDS = 20 * 60;
    AF_TWITCH_AVG_STREAM_MIN_SECONDS = 60 * 60;
    NOVA_PROSPECT_COUNTIES = ["Loudoun", "Fairfax", "Prince William"];
    MIDATLANTIC_PROSPECT_COUNTIES = [
      ...NOVA_PROSPECT_COUNTIES,
      "Arlington",
      "Alexandria",
      "Fauquier",
      "Stafford",
      "Spotsylvania",
      "Fredericksburg",
      "Hanover",
      "Henrico",
      "Chesterfield",
      "Richmond",
      "James City",
      "York",
      "Hampton",
      "Newport News",
      "Norfolk",
      "Virginia Beach",
      "Chesapeake",
      "Portsmouth",
      "Suffolk",
      "Montgomery",
      "Prince George",
      "Prince George's",
      "Howard",
      "Anne Arundel",
      "Baltimore",
      "Frederick",
      "Carroll",
      "Harford",
      "Charles",
      "Calvert",
      "St. Mary",
      "St. Mary's"
    ];
    SITE_BUILDER_LABEL = String.fromCharCode(119, 105, 120);
    PAVILION_JUNK_EMAIL = new RegExp(
      `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
      "i"
    );
    NOISE_DOMAINS = [
      "example.com",
      "example.org",
      "domain.com",
      "email.com",
      "yourdomain.com",
      "sentry.io",
      `sentry-next.${SITE_BUILDER_LABEL}press.com`,
      `${SITE_BUILDER_LABEL}press.com`,
      `${SITE_BUILDER_LABEL}.com`,
      "squarespace.com",
      "godaddy.com",
      "schoolmessenger.com",
      "finalsite.com",
      "edlio.com",
      "blackboard.com"
    ];
    SEO_FIX_CODE_CHANGE_ISSUE_IDS = [
      "css_broken",
      "js_broken",
      "page_has_broken_resource",
      "image_broken",
      "slow_page",
      "page_5xx",
      "crawl_blocked"
    ];
    CODE_CHANGE_SET = new Set(SEO_FIX_CODE_CHANGE_ISSUE_IDS);
    SOCIAL_DAY_SLOT_TIME_ZONE = "America/New_York";
    SOCIAL_DAY_SLOT_STATUSES = ["scheduled", "publishing", "published"];
    ENTERPRISE_ROLES = Object.freeze({
      CUSTOMER: "customer",
      STAFF: "staff",
      SUPERADMIN: "superadmin"
    });
    ENTERPRISE_ROLE_LEVEL = Object.freeze({
      customer: 1,
      staff: 2,
      superadmin: 3
    });
    BRAND_STAFF_ALLOWLIST_SOURCE = Object.freeze({
      pavilion: {
        summary: "Better Auth Staff session + StaffRoles / platform_owners; company domain @onpavilion.com (and holdco @hskrg.com for break-glass).",
        domains: ["onpavilion.com", "hskrg.com"],
        envHints: [],
        stores: ["staff_roles / StaffRoles", "platform_owners"]
      },
      businessrocket: {
        summary: "Portal Staff session + isStaffEmail: STAFF_EMAIL_DOMAINS (default businessrocket.ai) or @hskrg.com, then staff_roles.active (missing row still allowed for domain match).",
        domains: ["businessrocket.ai", "hskrg.com"],
        envHints: ["STAFF_EMAIL_DOMAINS"],
        stores: ["staff_roles"]
      },
      auraflux: {
        summary: "user_profiles.role staff|superadmin, or @auraflux.co / @hskrg.com, or AURAFLUX_STAFF_EMAILS; Superadmin emails forced to superadmin only.",
        domains: ["auraflux.co", "hskrg.com"],
        envHints: ["AURAFLUX_STAFF_EMAILS", "AURAFLUX_SUPERADMIN_EMAILS (overrides Superadmin list only)"],
        stores: ["user_profiles.role"]
      },
      rcg: {
        summary: "Owners only (PLAT-577): RCG_STAFF_OWNERS in robertcgregory lib/staff/rcg-brand.ts, Google sign-in; holdco operators land only when listed there.",
        domains: ["robertcgregory.com", "hskrg.com"],
        envHints: [],
        stores: ["RCG_STAFF_OWNERS (code list)"]
      }
    });
  }
});

// src/image-overlay.ts
function isTextImagePost(post) {
  const fmt = String(post.format || "");
  if (String(post.videoUrl || "").trim()) return false;
  if (["video", "short", "reel", "long"].includes(fmt)) return false;
  return (post.imageUrls || []).some((u) => String(u || "").trim());
}
function imageOverlayFromMeta(aiMeta, imageUrl) {
  var _a2, _b;
  const meta = aiMeta && typeof aiMeta === "object" ? aiMeta : {};
  if (meta.imageOverlayConfirmed === true) return true;
  const url = String(imageUrl || "").trim();
  const stamp2 = meta.imageOverlay;
  if (stamp2 && typeof stamp2 === "object" && stamp2.text && url && stamp2.url === url) return true;
  const post = meta.post;
  if (meta.imageSource === "ai" && ((_a2 = post == null ? void 0 : post.visual) == null ? void 0 : _a2.type) !== "video" && String(((_b = post == null ? void 0 : post.visual) == null ? void 0 : _b.overlayText) || "").trim()) return true;
  return null;
}
var IMAGE_OVERLAY_MESSAGE;
var init_image_overlay = __esm({
  "src/image-overlay.ts"() {
    "use strict";
    init_dist();
    init_dist();
    IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";
  }
});

// src/media-conform.ts
function exactSizes(t) {
  return [{ width: t.width, height: t.height }, ...t.accept || []];
}
function socialChannelOf(network) {
  const n = String(network || "").trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  if (n === "instagram" || n === "linkedin" || n === "youtube" || n === "tiktok") return n;
  return null;
}
function staffNetworks(channelId) {
  return String(channelId || "").split("+").map((s) => s.trim()).filter(Boolean);
}
function presetsFor(input) {
  const out = [];
  for (const network of staffNetworks(input.channel)) {
    const channel = socialChannelOf(network);
    if (!channel) continue;
    const preset = creativePresetFor({ channel, format: input.format, kind: input.kind, linkUrl: input.linkUrl, env: input.env });
    if (preset && preset.verified !== false && !out.includes(preset)) out.push(preset);
  }
  return out;
}
function conformTargetFor(input) {
  const presets = presetsFor(input);
  if (!presets.length) return { ok: true, target: null, presets };
  const sizes = (p) => exactSizes(p);
  const key = (s) => `${s.width}x${s.height}`;
  let shared = sizes(presets[0]);
  for (const p of presets.slice(1)) {
    const keys = new Set(sizes(p).map(key));
    shared = shared.filter((s) => keys.has(key(s)));
  }
  if (!shared.length) {
    const each = presets.map((p) => `${p.label} ${p.width}x${p.height}`).join(", ");
    return {
      ok: false,
      presets,
      error: `These channels need different exact sizes (${each}). Split the post into one per channel so each file can match.`
    };
  }
  const preferred = presets.map((p) => ({ width: p.width, height: p.height })).find((s) => shared.some((x) => key(x) === key(s))) || shared[0];
  const label = presets.length === 1 ? presets[0].label : presets.map((p) => p.label).join(" + ");
  return {
    ok: true,
    presets,
    target: {
      kind: input.kind,
      width: preferred.width,
      height: preferred.height,
      label,
      accept: shared.filter((s) => key(s) !== key(preferred))
    }
  };
}
var CONFORM_PRESET_IDS;
var init_media_conform = __esm({
  "src/media-conform.ts"() {
    "use strict";
    init_creative_specs();
    CONFORM_PRESET_IDS = CREATIVE_PRESETS.filter((p) => p.verified !== false).map((p) => p.id);
  }
});

// src/pavilion-marketing-ban.ts
function termPattern(term) {
  return term.replace(ESCAPE, "\\$&").replace(/\s+/g, "\\s+");
}
function findBannedPavilionMarketingTerms(text3) {
  const raw = String(text3 || "").replace(PAVILION_APPROVED_SHMS_CAPTURE_RE, " ");
  if (!raw.trim()) return [];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  const demo = PAVILION_DEMO_CAPTURE_RE.exec(raw);
  if (demo) {
    seen.add("riverside");
    hits.push({ term: "Riverside", excerpt: demo[0] });
  }
  const internal = PAVILION_INTERNAL_CAPTURE_RE.exec(raw);
  if (internal) {
    seen.add("shms");
    hits.push({ term: "SHMS", excerpt: internal[0] });
  }
  for (const term of PAVILION_MARKETING_BANNED_TERMS) {
    const re = new RegExp(termPattern(term), "ig");
    const match = re.exec(raw);
    if (!match) continue;
    const key = term.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const start = Math.max(0, match.index - 24);
    const excerpt = raw.slice(start, match.index + match[0].length + 24).replace(/\s+/g, " ").trim();
    hits.push({ term, excerpt });
  }
  return hits;
}
var PAVILION_MARKETING_BANNED_TERMS, ESCAPE, PAVILION_MARKETING_BANNED_RE, PAVILION_DEMO_CAPTURE_RE, PAVILION_INTERNAL_CAPTURE_RE, PAVILION_APPROVED_SHMS_CAPTURE_RE;
var init_pavilion_marketing_ban = __esm({
  "src/pavilion-marketing-ban.ts"() {
    "use strict";
    PAVILION_MARKETING_BANNED_TERMS = [
      "Stone Hill",
      "SHMS",
      "shmspto.org",
      "shmspto",
      "Spring Hill",
      "Panthers",
      "The Cove",
      "Bank of America",
      "Riverside",
      "The Perch",
      "Fairhaven",
      "Cove Digital Card"
    ];
    ESCAPE = /[.*+?^${}()|[\]\\]/g;
    PAVILION_MARKETING_BANNED_RE = new RegExp(
      PAVILION_MARKETING_BANNED_TERMS.map(termPattern).join("|"),
      "i"
    );
    PAVILION_DEMO_CAPTURE_RE = /\/gallery\/features\/(?:client-staff-[a-z-]+|member-hub)\.png/i;
    PAVILION_INTERNAL_CAPTURE_RE = /\/gallery\/features\/staff-pavilion-(?:home|social|customers|seo)\.png/i;
    PAVILION_APPROVED_SHMS_CAPTURE_RE = /\/gallery\/features\/shms-staff-(?:events|faq|fundraising)\.png/gi;
  }
});

// src/preflight/marketing-ban-source.ts
var init_marketing_ban_source = __esm({
  "src/preflight/marketing-ban-source.ts"() {
    "use strict";
    init_pavilion_marketing_ban();
  }
});

// src/brand-fit.ts
function fleetBrandKeyOf(id) {
  const k = String(id || "").trim().toLowerCase();
  if (!k) return null;
  if (k === "br" || k === "businessrocket" || k === "business-rocket") return "businessrocket";
  if (k === "pavilion" || k === "onpavilion") return "pavilion";
  if (k === "auraflux" || k === "af") return "auraflux";
  return null;
}
function escape2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRe(term) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])(${escape2(term).replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}])`, "iu");
}
function excerptAround(text3, index, len) {
  const start = Math.max(0, index - 30);
  const end = Math.min(text3.length, index + len + 30);
  return `${start > 0 ? "..." : ""}${text3.slice(start, end).replace(/\s+/g, " ").trim()}${end < text3.length ? "..." : ""}`;
}
function findOffBrandTerms(text3, rules) {
  const key = String(rules.brandKey || "").trim().toLowerCase();
  const own = FLEET_BRAND_FIT[key];
  if (!own) return [];
  const hay = String(text3 || "");
  if (!hay.trim()) return [];
  const allowed = new Set([...own.names, ...own.terms, ...rules.ownTerms || []].map((t) => t.toLowerCase()));
  const others = [
    ...Object.entries(FLEET_BRAND_FIT).filter(([k]) => k !== key).map(([, b]) => ({ brand: b.label, terms: [...b.names, ...b.terms] })),
    ...rules.otherBrands || []
  ];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const other of others) {
    for (const term of other.terms) {
      const t = String(term || "").trim();
      if (!t || allowed.has(t.toLowerCase()) || seen.has(t.toLowerCase())) continue;
      const m = termRe(t).exec(hay);
      if (!m) continue;
      seen.add(t.toLowerCase());
      hits.push({ brand: other.brand, term: t, excerpt: excerptAround(hay, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
function dropOffBrandSentences(text3, rules) {
  return String(text3 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => !findOffBrandTerms(s, rules).length).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
var FLEET_BRAND_FIT;
var init_brand_fit = __esm({
  "src/brand-fit.ts"() {
    "use strict";
    init_brand_identity();
    FLEET_BRAND_FIT = {
      pavilion: {
        label: brandDisplayName("pavilion"),
        names: brandIdentityNames("pavilion"),
        terms: [
          "PTO",
          "PTOs",
          "PTA",
          "PTAs",
          "booster club",
          "booster clubs",
          "class roster",
          "class rosters",
          "room parent",
          "room parents",
          "school families",
          "school organization",
          "school organizations",
          "parent volunteers",
          "school year"
        ]
      },
      businessrocket: {
        label: brandDisplayName("businessrocket"),
        names: brandIdentityNames("businessrocket"),
        terms: ["trade contractor", "trade contractors", "home service contractors", "job tracking", "staff dispatch", "dispatch board", "service calls"]
      },
      auraflux: {
        label: brandDisplayName("auraflux"),
        names: brandIdentityNames("auraflux"),
        terms: ["streamer", "streamers", "live viewers", "Twitch", "Kick streamers", "stream clips", "your stream", "livestream peaks"]
      }
    };
  }
});

// src/video/shorts-pace.ts
function socialContentTypeOf(v) {
  var _a2;
  const k = String(v != null ? v : "").trim().toLowerCase().replace(/[\s_/]+/g, "-");
  if (!k) return null;
  if (Object.prototype.hasOwnProperty.call(SOCIAL_CONTENT_TYPES, k)) return k;
  const alias = { howto: "how-to", ugc: "ugc-demo", deepdive: "deep-dive", finance: "finance-health", health: "finance-health", "finance-and-health": "finance-health", advice: "personal-advice", "fast-hooks": "fast-hook", review: "product-review" };
  return (_a2 = alias[k]) != null ? _a2 : null;
}
function voicePaceBand(input) {
  const type = socialContentTypeOf(input.contentType);
  if (type) {
    const group = SOCIAL_CONTENT_TYPES[type];
    return __spreadProps(__spreadValues({}, PACE_CONTENT_BANDS[group]), { source: `${type} content band` });
  }
  return __spreadProps(__spreadValues({}, PACE_FORMAT_BANDS[input.form]), { source: input.form === "short" ? "short-form band (no content type stored on the post)" : "long-form band (no content type stored on the post)" });
}
function contentTypeOfMeta(meta) {
  var _a2;
  const m = meta || {};
  const post = m.post && typeof m.post === "object" ? m.post : {};
  return (_a2 = socialContentTypeOf(post.contentType)) != null ? _a2 : socialContentTypeOf(m.contentType);
}
function postPaceBand(input) {
  var _a2;
  return voicePaceBand({ form: input.form, contentType: (_a2 = socialContentTypeOf(input.contentType)) != null ? _a2 : contentTypeOfMeta(input.meta) });
}
function voicePaceHookMax(band) {
  return Math.max(PACE_HOOK_MAX_WPS, band.max);
}
function scriptWordTarget(input) {
  const band = voicePaceBand(input);
  const targetWps = Math.round((band.min + band.max) / 2 * 100) / 100;
  const secs = input.form === "short" ? SHORT_TARGET_SECONDS : LONG_TARGET_SECONDS;
  const hard = input.form === "short" ? SHORT_SCRIPT_WORDS : LONG_SCRIPT_WORDS;
  const clamp = (n) => Math.max(hard.min, Math.min(hard.max, n));
  const min = clamp(Math.round(secs.min * targetWps));
  const max = Math.max(min, clamp(Math.round(secs.max * targetWps)));
  return { min, max, aim: Math.round((min + max) / 2), targetWps, band };
}
function countScriptWords(text3) {
  const t = String(text3 || "").trim();
  return t ? t.split(/\s+/).filter(Boolean).length : 0;
}
function isShortVideo(input) {
  if (input.aspectRatio === "9:16") return true;
  if (input.aspectRatio === "16:9") return false;
  if (input.videoForm === "short") return true;
  if (input.videoForm === "long") return false;
  const f = String(input.format || "").toLowerCase();
  if (f === "short" || f === "reel" || f === "story") return true;
  if (f === "long") return false;
  if (f === "video") return String(input.channel || "").toLowerCase() !== "youtube";
  return false;
}
function paceOverLimitText(wps, limit = PACE_FORMAT_BANDS.short.max) {
  for (let d2 = 2; d2 <= 4; d2++) {
    const text3 = wps.toFixed(d2);
    if (Number(text3) > limit) return { text: text3, value: Number(text3) };
  }
  return { text: `just over ${limit}`, value: Math.ceil(wps * 1e4) / 1e4 };
}
function shortPaceVerdict(input, band = PACE_FORMAT_BANDS.short) {
  const dur = typeof input.durationSec === "number" && Number.isFinite(input.durationSec) && input.durationSec > 0 ? input.durationSec : null;
  const vo = typeof input.voiceoverSec === "number" && Number.isFinite(input.voiceoverSec) && input.voiceoverSec > 0 ? input.voiceoverSec : null;
  const words2 = typeof input.words === "number" && Number.isFinite(input.words) && input.words > 0 ? input.words : null;
  const scene = typeof input.minSceneSec === "number" && Number.isFinite(input.minSceneSec) && input.minSceneSec > 0 ? input.minSceneSec : null;
  const out = { duration: null, pace: null, scene: null };
  if (dur != null) {
    const ok = dur >= SHORT_MIN_SECONDS;
    out.duration = { ok, measured: round(dur, 1), limit: SHORT_MIN_SECONDS, reason: ok ? "OK" : `The Short is ${dur.toFixed(1)}s; a Short runs ${SHORT_MIN_SECONDS}s or more (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s).` };
  }
  const spoken = vo != null ? vo : dur;
  if (words2 != null && spoken != null) {
    const wps = words2 / spoken;
    const max = band.max;
    const ok = wps <= max;
    const over = ok ? null : paceOverLimitText(wps, max);
    out.pace = {
      ok,
      measured: over ? over.value : Math.min(round(wps), max),
      limit: max,
      reason: over ? `The voice speaks ${words2} words in ${spoken.toFixed(2)}s (${over.text} words a second); the limit is ${max}.` : "OK"
    };
  }
  if (scene != null) {
    const ok = scene >= SHORT_MIN_SCENE_SECONDS;
    out.scene = { ok, measured: round(scene), limit: SHORT_MIN_SCENE_SECONDS, reason: ok ? "OK" : `A scene lasts only ${scene.toFixed(2)}s; every scene stays on screen ${SHORT_MIN_SCENE_SECONDS}s or more.` };
  }
  return out;
}
function voicePaceVerdict(input, band) {
  const limit = `${band.min} to ${band.max} words a second (${band.source})`;
  const hookW = pos(input.hookWords);
  const hookS = pos(input.hookSec);
  const bodyW = pos(input.bodyWords);
  const bodyS = pos(input.bodySec);
  const split = Boolean(hookW && hookS && bodyW && bodyS);
  const words2 = split ? bodyW : pos(input.words);
  const secs = split ? bodyS : pos(input.spokenSec);
  if (!words2 || !secs) return null;
  const raw = words2 / secs;
  const wps = round(raw, 3);
  const base = { measured: wps, limit, band, split };
  if (split) {
    const hookRaw = hookW / hookS;
    const hookWps = round(hookRaw, 3);
    const hookMax = voicePaceHookMax(band);
    if (hookRaw > hookMax) {
      return __spreadProps(__spreadValues({}, base), { ok: false, miss: "fast", part: "hook", reason: `The hook speaks ${hookW} words in ${hookS.toFixed(2)}s (${hookWps} words a second); a hook may run up to ${hookMax}.` });
    }
  }
  const what = split ? "The body" : "The voice";
  if (raw > band.max) return __spreadProps(__spreadValues({}, base), { ok: false, miss: "fast", part: "body", reason: `${what} speaks ${words2} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too fast.` });
  if (raw < band.min && !input.spoken && !split) {
    return __spreadProps(__spreadValues({}, base), { ok: false, miss: "slow", part: "body", unmeasured: true, reason: `The voiceover runs ${words2} words in ${secs.toFixed(2)}s of audio (${wps} words a second, pauses included), under the ${band.min} floor; the spoken rate (pauses over 0.6 s excluded) was not measured, so too slow cannot be told from long pauses.` });
  }
  if (raw < band.min) return __spreadProps(__spreadValues({}, base), { ok: false, miss: "slow", part: "body", reason: `${what} speaks ${words2} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too slow.` });
  return __spreadProps(__spreadValues({}, base), { ok: true, miss: null, part: null, reason: "OK" });
}
function voiceoverScriptOf(aiMeta) {
  var _a2, _b;
  const m = aiMeta || {};
  const obj3 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : void 0;
  const post = obj3(m.post);
  const candidates = [obj3(m.storyboard), obj3(post == null ? void 0 : post.storyboard), obj3((_a2 = obj3(post == null ? void 0 : post.visual)) == null ? void 0 : _a2.storyboard), obj3((_b = obj3(m.visual)) == null ? void 0 : _b.storyboard)];
  for (const sb of candidates) {
    const vo = typeof (sb == null ? void 0 : sb.voiceover) === "string" ? sb.voiceover.trim() : "";
    if (vo) return vo;
  }
  return typeof m.voiceover === "string" ? m.voiceover.trim() : "";
}
var SHORT_SCRIPT_WORDS, SHORT_TARGET_SECONDS, SHORT_MIN_SECONDS, PACE_FORMAT_BANDS, PACE_CONTENT_BANDS, SOCIAL_CONTENT_TYPES, PACE_HOOK_MAX_WPS, PACE_HOOK_SECONDS, LONG_SCRIPT_WORDS, LONG_TARGET_SECONDS, SHORT_MIN_SCENE_SECONDS, SHORT_SCRIPT_HOW_TO_PASS, round, pos, SHORT_SCRIPT_RETRY_STEPS;
var init_shorts_pace = __esm({
  "src/video/shorts-pace.ts"() {
    "use strict";
    SHORT_SCRIPT_WORDS = { min: 70, max: 110 };
    SHORT_TARGET_SECONDS = { min: 30, max: 45 };
    SHORT_MIN_SECONDS = 25;
    PACE_FORMAT_BANDS = {
      /** Shorts, Reels, TikTok. */
      short: { min: 2.5, max: 3 },
      /** YouTube long-form, podcast. */
      long: { min: 2.2, max: 2.6 }
    };
    PACE_CONTENT_BANDS = {
      /** Entertainment, story, fast hooks. */
      fast: { min: 2.8, max: 3.2 },
      /** Tutorial, how-to, product review, UGC demo. */
      instructional: { min: 2.4, max: 2.7 },
      /** Deep dive, education, finance / health, personal advice. */
      considered: { min: 2, max: 2.4 }
    };
    SOCIAL_CONTENT_TYPES = {
      entertainment: "fast",
      story: "fast",
      "fast-hook": "fast",
      tutorial: "instructional",
      "how-to": "instructional",
      "product-review": "instructional",
      "ugc-demo": "instructional",
      "deep-dive": "considered",
      education: "considered",
      "finance-health": "considered",
      "personal-advice": "considered"
    };
    PACE_HOOK_MAX_WPS = 3;
    PACE_HOOK_SECONDS = 5;
    LONG_SCRIPT_WORDS = { min: 140, max: 220 };
    LONG_TARGET_SECONDS = { min: 60, max: 90 };
    SHORT_MIN_SCENE_SECONDS = 1.5;
    SHORT_SCRIPT_HOW_TO_PASS = `A Short's voiceover is ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} spoken words (about ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} seconds at the voice's natural speed), with scenes planned to fill that time. Rewrite or lengthen the script, then make the video again.`;
    round = (n, d2 = 2) => Math.round(n * 10 ** d2) / 10 ** d2;
    pos = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
    SHORT_SCRIPT_RETRY_STEPS = [
      { step: 1, label: "Lengthen the script to 85 to 100 words (same idea, more detail and a fuller example)", mode: "lengthen", minWords: 85, maxWords: 100 },
      { step: 2, label: "Plan more scenes and write 90 to 110 words to fill them, natural voice speed", mode: "more-scenes", minWords: 90, maxWords: 110 },
      { step: 3, label: "Rewrite the script from a fresh angle at 80 to 100 words", mode: "fresh-angle", minWords: 80, maxWords: 100 }
    ];
  }
});

// src/ai/capabilities.ts
function capabilitiesForBrand(brand) {
  return BY_BRAND[brand].slice();
}
function capabilitiesForBrandKey(brandKey) {
  const brand = capabilityBrandForWorkspace(String(brandKey || ""));
  return brand ? capabilitiesForBrand(brand) : [];
}
function capabilityBrandForWorkspace(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "br" || id === "businessrocket") return "businessrocket";
  if (id === "pavilion" || id === "onpavilion" || id === "pavilion-brand") return "pavilion";
  if (id === "auraflux" || id === "af" || id === "auraflux-brand") return "auraflux";
  return null;
}
var BUSINESSROCKET, PAVILION2, AURAFLUX, BY_BRAND;
var init_capabilities = __esm({
  "src/ai/capabilities.ts"() {
    "use strict";
    BUSINESSROCKET = [
      {
        id: "br-marketing-site",
        brand: "businessrocket",
        title: "Customer marketing website",
        problem: "Trade businesses lose leads on a static brochure site that cannot take jobs or show live status.",
        solution: "We build a branded marketing site on their domain with clear offers and conversion paths.",
        offerPath: "/contact",
        visualHint: "Trade contractor at a desk with paper plans and a closed laptop, hard hat and coffee nearby, no screen facing the camera, natural office light",
        surface: "Marketing site"
        // PLAT-631 item 5: no proof image here. The old one was a Cash for Junk Cars (client) screenshot.
      },
      {
        id: "br-client-portal",
        brand: "businessrocket",
        title: "Client member portal",
        problem: "Customers chase job updates by phone and email because they have no place to see status and billing.",
        solution: "A client portal on their host for plans, billing, reports, and support in one login.",
        offerPath: "/contact",
        visualHint: "Over-the-shoulder of a contractor at a desk, monitor angled away so only the dark bezel edge shows, paperwork in focus, natural office light",
        surface: "Member / client portal"
      }
    ];
    PAVILION2 = [
      {
        id: "pv-member-hub",
        brand: "pavilion",
        title: "Family member hub",
        problem: "Parents bounce between calendar apps, payment links, and Facebook for school life.",
        solution: "One member hub for account, students, calendar, store, surveys, and help.",
        offerPath: "/contact",
        visualHint: "Parent at a kitchen table reviewing school papers, tablet face-down beside a coffee mug, warm home light",
        surface: "Member portal",
        proofImageUrl: "https://www.onpavilion.com/gallery/features/member-hub.png"
      },
      {
        id: "pv-client-staff",
        brand: "pavilion",
        title: "School Client Staff",
        problem: "Board volunteers do not know which Staff workspace to open first.",
        solution: "One Staff desk for inbox, membership, programs, payments, the website, and help docs.",
        offerPath: "/contact",
        visualHint: "School office desk with folders and a closed laptop, monitor angled away from the camera, soft daylight",
        surface: "Client Staff",
        proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-home.png"
      },
      {
        id: "pv-memberships",
        brand: "pavilion",
        title: "PTO membership roster",
        problem: "PTO boards chase rosters across spreadsheets and lose who paid or joined.",
        solution: "Membership roster with email and WhatsApp groups inside Client Staff.",
        offerPath: "/contact",
        visualHint: "Volunteer sorting membership cards and a printed list on a desk, laptop closed, no screen facing the camera",
        surface: "Client Staff Memberships",
        proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-memberships.png"
      },
      {
        id: "pv-programs",
        brand: "pavilion",
        title: "Enrichment programs",
        problem: "Enrichment rosters and attendance live in separate spreadsheets.",
        solution: "Programs workspace for roster, attendance, and class nights in Staff.",
        offerPath: "/contact",
        visualHint: "After-school table with craft supplies and a closed laptop, printed schedule nearby, no screen facing the camera",
        surface: "Client Staff Programs",
        proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-programs.png"
      },
      {
        id: "pv-pages",
        brand: "pavilion",
        title: "School site pages",
        problem: "Volunteer boards cannot update visitor pages without a developer.",
        solution: "Compose visitor pages in Staff with modules gated per org.",
        offerPath: "/contact",
        visualHint: "Hands writing on a notepad at a school office desk, closed laptop beside them, no screen facing the camera",
        surface: "Client Staff Pages",
        proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-pages.png"
      },
      {
        id: "pv-messages",
        brand: "pavilion",
        title: "Parent portal inbox",
        problem: "Parent questions sit in personal inboxes the board never sees.",
        solution: "Portal inbox so staff reply from the school Staff surface.",
        offerPath: "/contact",
        visualHint: "Staff desk with an open notebook and closed laptop, headset nearby, monitor facing away from the camera",
        surface: "Client Staff Messages",
        proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-messages.png"
      }
    ];
    AURAFLUX = [
      {
        id: "af-home",
        brand: "auraflux",
        title: "Customer video home",
        problem: "Video operators open five tabs to see what to produce next.",
        solution: "Hub for Peaks, Library, Jobs, Review, Channels, Billing, and Settings.",
        offerPath: "/pricing",
        visualHint: "Dark creative desk with headphones and a closed laptop, soft practical light, no screen facing the camera",
        surface: "app.auraflux.co home",
        proofImageUrl: "https://auraflux.co/gallery/features/portal-01-home.png"
      },
      {
        id: "af-peaks",
        brand: "auraflux",
        title: "Peaks discovery",
        problem: "Teams guess what clips to cut without a trend or VOD discovery layer.",
        solution: "Peaks discovery so jobs start from what audiences are already watching.",
        offerPath: "/pricing",
        visualHint: "Creator desk with dual monitors angled away so screens are not visible, headphones and notebook in focus",
        surface: "Peaks",
        proofImageUrl: "https://auraflux.co/gallery/features/portal-02-peaks.png"
      },
      {
        id: "af-jobs",
        brand: "auraflux",
        title: "Create video job",
        problem: "Video briefs are Slack threads with no spec, so portals run the wrong steps.",
        solution: "New job wizard that bakes plan tier and declared portals into the job spec.",
        offerPath: "/pricing",
        visualHint: "Over-the-shoulder of an operator at a desk, laptop lid partially closed so the screen is hidden, notes beside the keyboard",
        surface: "My Jobs"
      },
      {
        id: "af-review",
        brand: "auraflux",
        title: "Review queue",
        problem: "Finished renders publish without a human gate on brand quality.",
        solution: "Review queue to approve staging outputs before publish.",
        offerPath: "/pricing",
        visualHint: "Review desk with headphones and a large display angled away from the camera, soft practical light",
        surface: "Review"
      },
      {
        id: "af-channels",
        brand: "auraflux",
        title: "Source channels",
        problem: "Clip sourcing has no connected Twitch, Kick, or YouTube source.",
        solution: "Connect source channels so Peaks and jobs pull from the right streams.",
        offerPath: "/pricing",
        visualHint: "Settings desk with sticky notes and a closed laptop, cables neatly coiled, no screen facing the camera",
        surface: "Settings Channels"
      }
    ];
    BY_BRAND = {
      businessrocket: BUSINESSROCKET,
      pavilion: PAVILION2,
      auraflux: AURAFLUX
    };
  }
});

// src/preflight/content-checks.ts
function channelOf(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function readerText(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : ""].filter(Boolean).join("\n");
}
function stripUrls(text3) {
  return String(text3 || "").replace(/https?:\/\/\S+/g, " ");
}
function hashtagsIn(text3) {
  return stripUrls(text3).match(/[#＃][\p{L}\p{N}_]+/gu) || [];
}
function isHashtagLine(line) {
  const t = line.trim();
  return Boolean(t) && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(t);
}
function hashtagDuplicates(text3) {
  const seen = /* @__PURE__ */ new Map();
  for (const tag of hashtagsIn(text3)) {
    const k = tag.slice(1).toLowerCase();
    seen.set(k, (seen.get(k) || 0) + 1);
  }
  const repeated = [...seen.entries()].filter(([, n]) => n > 1).map(([k]) => `#${k}`);
  let blocks = 0;
  let inBlock = false;
  for (const line of String(text3 || "").split("\n")) {
    const tagLine = isHashtagLine(line);
    const trailing = !tagLine && /([#＃][\p{L}\p{N}_]+\s*){3,}$/u.test(line.trim());
    if (tagLine || trailing) {
      if (!inBlock) blocks += 1;
      inBlock = tagLine;
    } else if (line.trim()) inBlock = false;
  }
  return { repeated, blocks };
}
function dedupeHashtags(text3) {
  const seen = /* @__PURE__ */ new Set();
  const lines = String(text3 || "").split("\n");
  const blockTags = [];
  const out = [];
  for (const line of lines) {
    if (isHashtagLine(line)) {
      for (const tag of hashtagsIn(line)) blockTags.push(tag);
      continue;
    }
    const parts = line.split(/(https?:\/\/\S+)/g);
    const kept = parts.map((part) => {
      if (/^https?:\/\//.test(part)) return part;
      const m = part.match(/((?:\s*[#＃][\p{L}\p{N}_]+){3,})\s*$/u);
      let body2 = part;
      if (m) {
        for (const tag of hashtagsIn(m[1])) blockTags.push(tag);
        body2 = part.slice(0, part.length - m[0].length);
      }
      return body2.replace(/(^|\s)([#＃][\p{L}\p{N}_]+)/gu, (all, pre, tag) => {
        const k = tag.slice(1).toLowerCase();
        if (seen.has(k)) return pre;
        seen.add(k);
        return all;
      });
    }).join("");
    out.push(kept.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, ""));
  }
  const block2 = [];
  for (const tag of blockTags) {
    const k = tag.slice(1).toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    block2.push(tag);
  }
  let body = out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (block2.length) body = `${body}

${block2.join(" ")}`;
  return body.trim();
}
function escapeRe2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRegex(term) {
  const t = String(term || "").trim();
  const caps = t.length > 1 && t === t.toUpperCase() && /[A-Z]/.test(t);
  return new RegExp(`(?<![\\p{L}\\p{N}_#\uFF03])${escapeRe2(t)}(?![\\p{L}\\p{N}_])`, caps ? "gu" : "giu");
}
function findBannedWords(text3, words2) {
  const hay = stripUrls(text3);
  const out = [];
  for (const w of words2 || []) {
    if (!String(w || "").trim()) continue;
    const re = termRegex(w);
    const m = re.exec(hay);
    const caps = w === w.toUpperCase();
    const tagHit = !caps ? hashtagsIn(hay).find((t) => t.slice(1).toLowerCase().includes(w.toLowerCase())) : void 0;
    if (m) out.push({ term: w, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + w.length + 25).replace(/\s+/g, " ").trim() });
    else if (tagHit) out.push({ term: w, excerpt: tagHit });
  }
  return out;
}
function dropSentencesWith(text3, has) {
  return String(text3 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).map((s) => isHashtagLine(s) ? s.split(/\s+/).filter((t) => !has(t)).join(" ") : s).filter((s) => !has(s) || isHashtagLine(s)).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
function findEmoji(text3) {
  return (String(text3 || "").match(EMOJI_RE) || []).filter((e) => !/^[©®™]$/.test(e));
}
function stripEmoji(text3) {
  return String(text3 || "").replace(EMOJI_RE, (e) => /^[©®™]$/.test(e) ? e : "").replace(/️/g, "").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+([.!?,])/g, "$1").replace(/[ \t]+\n/g, "\n").trim();
}
function noEmojiChannelsOf(input) {
  var _a2, _b;
  return (_b = (_a2 = input.brand) == null ? void 0 : _a2.noEmojiChannels) != null ? _b : DEFAULT_NO_EMOJI_CHANNELS;
}
function findComingSoonClaims(text3, claims) {
  const hay = stripUrls(text3);
  const out = [];
  for (const c of claims || []) {
    for (const src of c.patterns) {
      let re;
      try {
        re = new RegExp(src, "iu");
      } catch (e) {
        continue;
      }
      const m = re.exec(hay);
      if (m) {
        out.push({ feature: c.feature, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + m[0].length + 25).replace(/\s+/g, " ").trim() });
        break;
      }
    }
  }
  return out;
}
function imageOf(post) {
  var _a2;
  return String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
}
function retiredUiMatch(post, ui) {
  if (!ui) return "";
  const meta = post.aiMeta || {};
  const urls = [imageOf(post), typeof meta.imageSourceUrl === "string" ? meta.imageSourceUrl : "", typeof meta.galleryUrl === "string" ? meta.galleryUrl : ""].map((u) => String(u || "").split("?")[0].toLowerCase()).filter(Boolean);
  for (const f of ui.retiredFiles || []) {
    const needle = String(f || "").toLowerCase();
    if (needle && urls.some((u) => u.includes(needle))) return `the image comes from ${needle}, a gallery still of a retired screen`;
  }
  const alt = [meta.imageAlt, meta.galleryAlt, meta.imageCaption].filter((v) => typeof v === "string").join(" ").toLowerCase();
  for (const r of ui.retired) {
    if (r && alt.includes(r.toLowerCase())) return `the image is described as "${r}", which is a retired screen`;
  }
  return "";
}
function visionFor(input) {
  var _a2;
  const v = (_a2 = input.facts) == null ? void 0 : _a2.imageVision;
  if (!v) return v;
  return v.url && v.url.split("?")[0] !== imageOf(input.post).split("?")[0] ? void 0 : v;
}
function isImagePost(post) {
  return Boolean(imageOf(post)) && !post.videoUrl;
}
function lookOrSkip(input, what) {
  if (!isImagePost(input.post)) return { r: pass3("Not an image post.") };
  if (input.stage === "draft") return { r: na("Images are checked at Approve.") };
  const v = visionFor(input);
  if (v) return { v };
  return { r: na(`No look at the image (${what}): image.matches-caption reports it and the Gemini final QA judges it.`) };
}
function writerHookOf(post) {
  const meta = post.aiMeta || {};
  const p = meta.post && typeof meta.post === "object" ? meta.post : null;
  return typeof (p == null ? void 0 : p.hook) === "string" ? p.hook.replace(/\s+/g, " ").trim() : "";
}
function proseLines(text3) {
  return String(text3 || "").split("\n").map((l) => l.trim()).filter((l) => l && !isHashtagLine(l) && !/^https?:\/\/\S+$/.test(l));
}
function copySentences(text3) {
  return String(text3 || "").split("\n").flatMap((line) => line.split(/\s*[•·▪●]\s*/)).flatMap((part) => part.split(new RegExp("(?<=[.!?\u2026])\\s+"))).map((x) => x.trim()).filter((x) => x && !isHashtagLine(x) && !/^https?:\/\/\S+$/.test(x));
}
function captionOpeningLine(post) {
  return proseLines(post.caption)[0] || "";
}
function openingSentence(post) {
  return copySentences(captionOpeningLine(post))[0] || "";
}
function copyStems(text3, opts = {}) {
  return (stripUrls(text3).toLowerCase().replace(/[’']s\b/g, "").match(/[\p{L}\p{N}]+/gu) || []).filter((w) => opts.keepStopwords || !STOPWORDS.has(w)).map((w) => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("es") && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  });
}
function openingReference(post) {
  const vo = copySentences(voiceoverScriptOf(post.aiMeta)).slice(0, 2).join(" ");
  return [String(post.title || "").trim(), vo].filter(Boolean).join(" ");
}
function openingSubstanceProblems(post) {
  const sentence = openingSentence(post);
  const words2 = (sentence.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
  const problems = [];
  if (words2 < 5) problems.push(`${words2} words (at least 5)`);
  const about = sentence.match(ABOUT_THE_POST);
  if (about) problems.push(`talks about the post ("${about[0]}")`);
  const ref = openingReference(post);
  if (ref) {
    const refStems = new Set(copyStems(ref));
    const shared = [...new Set(copyStems(sentence))].filter((w) => refStems.has(w));
    if (!shared.length) problems.push("shares no word with the title or the voiceover opening");
  }
  return { sentence, words: words2, problems };
}
function longestRun2(a, b) {
  let best = 0;
  const prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let diag = 0;
    for (let j = 1; j <= b.length; j++) {
      const up = prev[j];
      prev[j] = a[i - 1] === b[j - 1] ? diag + 1 : 0;
      if (prev[j] > best) best = prev[j];
      diag = up;
    }
  }
  return best;
}
function kitViewerLinesOf(input) {
  var _a2, _b;
  return { problems: [...((_a2 = input.brand) == null ? void 0 : _a2.viewerProblems) || []], benefits: [...((_b = input.brand) == null ? void 0 : _b.viewerBenefits) || []] };
}
function findCatalogCopy(text3, capabilities, kit = { problems: [], benefits: [] }) {
  const kitLines = [...kit.problems, ...kit.benefits];
  const viewerLines = new Set(kitLines.map((v) => copyStems(String(v), { keepStopwords: true }).join(" ")));
  const viewer = new Set(copyStems(kitLines.join(" ")));
  const hits = [];
  for (const sentence of copySentences(text3)) {
    const raw = copyStems(sentence, { keepStopwords: true });
    if (raw.length < CATALOG_COPY_MIN_WORDS || viewerLines.has(raw.join(" "))) continue;
    const content = new Set(copyStems(sentence));
    for (const cap of capabilities) {
      let hit = null;
      for (const field of ["problem", "solution"]) {
        const line = cap[field];
        const run2 = longestRun2(raw, copyStems(line, { keepStopwords: true }));
        const internal = [...new Set(copyStems(line))].filter((w) => !viewer.has(w) && content.has(w)).length;
        const words2 = Math.max(run2, internal);
        if (words2 >= CATALOG_COPY_MIN_WORDS && (!hit || words2 > hit.words)) hit = { sentence, capabilityId: cap.id, field, words: words2 };
      }
      if (hit) {
        hits.push(hit);
        break;
      }
    }
  }
  return hits;
}
function postBrandCapabilities(input) {
  var _a2, _b, _c;
  const notSold = new Set(((_a2 = input.brand) == null ? void 0 : _a2.notSoldCapabilities) || []);
  const shared = capabilitiesForBrandKey(((_b = input.brand) == null ? void 0 : _b.brandKey) || input.post.workspaceId);
  const own = (((_c = input.brand) == null ? void 0 : _c.brandCapabilities) || []).filter((c) => c && c.id && !shared.some((s) => s.id === c.id));
  return [...shared, ...own].filter((c) => !notSold.has(c.id));
}
function rankedViewerLines(lines, ref) {
  const words2 = (t) => new Set((t.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || []).map((w) => w.replace(/s$/, "")));
  const want = words2(ref);
  return lines.map((raw, i) => ({ line: String(raw || "").trim(), i })).filter((x) => x.line).map((x) => __spreadProps(__spreadValues({}, x), { n: [...words2(x.line)].filter((w) => want.has(w)).length })).sort((a, b) => b.n - a.n || a.i - b.i).map((x) => x.line);
}
function viewerLineAsSentence(line, end = ".") {
  const t = String(line || "").replace(/\s+/g, " ").trim().replace(/^to\s+/i, "").replace(/[.!?…]+$/, "").trim();
  if (!t) return "";
  return `${t.charAt(0).toUpperCase()}${t.slice(1)}${/^[.!?]$/.test(end) ? end : "."}`;
}
function rewriteCatalogCopy(text3, capabilities, kit) {
  let out = String(text3 || "");
  let replaced = 0;
  let dropped = 0;
  const missing3 = [];
  for (const hit of findCatalogCopy(out, capabilities, kit)) {
    const cap = capabilities.find((c) => c.id === hit.capabilityId);
    const pool = hit.field === "problem" ? kit.problems : kit.benefits;
    if (!cap || !pool.some((l) => String(l || "").trim())) {
      missing3.push(`the brand kit has no ${hit.field === "problem" ? "viewerProblems (icp.pains)" : "viewerBenefits (icp.desires)"}`);
      continue;
    }
    const at = out.indexOf(hit.sentence);
    if (at < 0) continue;
    const present = new Set(copySentences(out.slice(0, at) + out.slice(at + hit.sentence.length)).map(sentenceKey));
    const end = (hit.sentence.match(/[.!?]$/) || ["."])[0];
    const line = rankedViewerLines(pool, cap[hit.field]).map((l) => viewerLineAsSentence(l, end)).find((l) => l && !present.has(sentenceKey(l)));
    if (line) {
      out = out.slice(0, at) + line + out.slice(at + hit.sentence.length);
    } else {
      out = (out.slice(0, at) + out.slice(at + hit.sentence.length)).replace(/[ \t]{2,}/g, " ").replace(/[ \t]+\n/g, "\n").replace(/^[ \t]+/gm, "");
      dropped += 1;
    }
    replaced += 1;
  }
  return { text: out, replaced, missing: missing3, dropped };
}
function withWriterHook(post) {
  const hook = writerHookOf(post);
  if (!hook || knownFillerHookIn(hook)) return null;
  const lines = String(post.caption || "").split("\n");
  let i = 0;
  let dropped = false;
  while (i < lines.length && (!lines[i].trim() || knownFillerHookIn(lines[i]))) {
    if (lines[i].trim()) dropped = true;
    i++;
  }
  let rest = lines.slice(i);
  if (dropped) {
    const first = rest.findIndex((l) => l.trim());
    const sentence = first >= 0 ? copySentences(rest[first])[0] || "" : "";
    if (sentence && sentenceKey(sentence) === sentenceKey(hook)) {
      const at = rest[first].indexOf(sentence);
      const left2 = at >= 0 ? rest[first].slice(at + sentence.length).replace(/^\s+/, "") : "";
      rest = [...rest.slice(0, first), ...left2 ? [left2] : [], ...rest.slice(first + 1)];
    }
  }
  if (!dropped) {
    const first = rest.findIndex((l) => l.trim());
    if (first < 0) return null;
    const sentence = copySentences(rest[first])[0] || "";
    if (copyStems(sentence, { keepStopwords: true }).join(" ") === copyStems(hook, { keepStopwords: true }).join(" ")) return null;
    const at = rest[first].indexOf(sentence);
    const left2 = at >= 0 ? rest[first].slice(at + sentence.length).replace(/^\s+/, "") : rest[first];
    rest = [...rest.slice(0, first), ...left2 ? [left2] : [], ...rest.slice(first + 1)];
    while (rest.length && !rest[0].trim()) rest = rest.slice(1);
  }
  return [hook, ...rest].join("\n").trim();
}
function brokenCopyProblems(text3) {
  const problems = [];
  const sentences = copySentences(text3);
  for (let i = 1; i < sentences.length; i++) {
    const k = sentenceKey(sentences[i]);
    if (k.split(" ").length >= 2 && k === sentenceKey(sentences[i - 1])) problems.push(`repeated sentence "${sentences[i].slice(0, 60)}"`);
  }
  for (const line of proseLines(stripUrls(text3))) {
    for (const m of line.matchAll(/(\S+)[.!?]\s+([a-z][\w'’-]*)/g)) {
      const prev = m[1];
      const next = m[2];
      if (prev.endsWith(".") || ABBREVIATION.test(prev) || /[.@]/.test(prev) || /[A-Z]/.test(next.slice(1))) continue;
      problems.push(`lower-case "${next}" after a sentence end ("${m[0].slice(0, 60)}")`);
    }
    const lost = line.match(new RegExp(`\\b[a-z]{2,}\\s+(?:${SENTENCE_STARTERS.join("|")})\\s+[a-z]`));
    if (lost) problems.push(`missing sentence break ("${lost[0].slice(0, 60)}")`);
  }
  return problems;
}
function openingIsQuestion(post) {
  const sentence = openingSentence(post);
  return { sentence, question: /\?["'”’)]*$/.test(sentence.trim()) };
}
function otherBrandProfilesFor(input) {
  var _a2, _b;
  const own = fleetBrandKeyOf(((_a2 = input.brand) == null ? void 0 : _a2.brandKey) || "");
  const fleet = own ? Object.keys(FLEET_BRAND_FIT).filter((k) => k !== own).map((k) => ({ brand: k, names: FLEET_BRAND_FIT[k].names, lines: capabilitiesForBrand(k).flatMap((c) => [c.problem, c.solution]) })) : [];
  const registry2 = (((_b = input.brand) == null ? void 0 : _b.brandOtherBrands) || []).filter((o) => {
    var _a3;
    return (_a3 = o.lines) == null ? void 0 : _a3.length;
  }).map((o) => ({ brand: o.brand, names: [], lines: [...o.lines || []] }));
  return [...fleet, ...registry2];
}
var ALL2, pass3, skip3, na, DEFAULT_NO_EMOJI_CHANNELS, hashtagDuplicatesCheck, bannedWordsCheck, EMOJI_RE, emojiPolicyCheck, productFactsCheck, currentUiCheck, imageMatchesCaptionCheck, screenshotInFrameCheck, imageNoBannedNamesCheck, imageNoPeopleCheck, notApplicable, cannedHookCheck, ABOUT_THE_POST, STOPWORDS, openingSubstanceCheck, CATALOG_COPY_MIN_WORDS, sentenceKey, catalogCopyCheck, SENTENCE_STARTERS, ABBREVIATION, brokenCopyCheck, openingQuestionCheck, otherBrandLineCheck, CONTENT_PREFLIGHT_CHECKS;
var init_content_checks = __esm({
  "src/preflight/content-checks.ts"() {
    "use strict";
    init_dist();
    init_brand_fit();
    init_media_conform();
    init_capabilities();
    init_policy();
    init_shorts_pace();
    ALL2 = ["post-text", "image", "video"];
    pass3 = (reason = "OK") => ({ pass: true, reason });
    skip3 = (reason) => ({ pass: true, skipped: true, reason });
    na = (reason) => ({ pass: true, notApplicable: true, reason });
    DEFAULT_NO_EMOJI_CHANNELS = ["linkedin", "google_business", "facebook"];
    hashtagDuplicatesCheck = {
      id: "text.hashtag-duplicates",
      version: 1,
      title: "No repeated hashtags or hashtag block",
      appliesTo: { kinds: ALL2 },
      run(input) {
        const { repeated, blocks } = hashtagDuplicates(input.post.caption);
        if (!repeated.length && blocks <= 1) return pass3();
        const parts = [];
        if (repeated.length) parts.push(`${repeated.join(" ")} used more than once`);
        if (blocks > 1) parts.push(`${blocks} hashtag blocks`);
        return { pass: false, measured: parts.join("; "), limit: "each hashtag once, one block", reason: `The caption repeats hashtags: ${parts.join("; ")}.`, blocker: "source-material" };
      },
      howToPass: "Each hashtag appears once, and the caption has at most one hashtag block (at the end).",
      manualFix: "Delete the repeated hashtags so one block of unique hashtags is left at the end of the caption.",
      ladder: [
        { label: "Remove repeated hashtags in code and fold them into one block", directives: [{ kind: "text", set: { dedupeHashtags: true } }], blocker: "source-material" },
        { label: "Rewrite the copy with one hashtag block", directives: [{ kind: "text", set: { rewrite: "hashtags-once" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    bannedWordsCheck = {
      id: "text.banned-words",
      version: 1,
      title: "No banned words",
      appliesTo: { kinds: ALL2 },
      run(input) {
        var _a2;
        const words2 = (_a2 = input.brand) == null ? void 0 : _a2.bannedWords;
        if (!(words2 == null ? void 0 : words2.length)) return pass3("No banned words for this brand.");
        const hits = findBannedWords(readerText(input.post), words2);
        if (!hits.length) return pass3();
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned word${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `"${h.term}" ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "None of the brand's banned words (from its kit) appear in the caption, title, hashtags or on-image text.",
      manualFix: "Rewrite the sentence without the word (say what the feature does instead), and remove any hashtag that contains it.",
      ladder: [
        { label: "Rewrite the copy avoiding the banned words", directives: [{ kind: "text", set: { rewrite: "avoid-banned-words" } }], blocker: "missing-generator-option" },
        { label: "Drop every sentence and hashtag that uses a banned word", directives: [{ kind: "text", set: { dropBannedWordSentences: true } }], blocker: "source-material" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    EMOJI_RE = new RegExp("(?:\\p{Extended_Pictographic}|\\p{Regional_Indicator})(?:\uFE0F|\u200D(?:\\p{Extended_Pictographic})|[\\u{1F3FB}-\\u{1F3FF}])*", "gu");
    emojiPolicyCheck = {
      id: "text.emoji-policy",
      version: 1,
      title: "Emoji policy for the channel",
      appliesTo: { kinds: ALL2 },
      run(input) {
        const ch = channelOf(input.post);
        const banned = noEmojiChannelsOf(input).map((c) => socialChannelOf(c) || c.toLowerCase());
        if (!banned.includes(ch)) return pass3(`Emoji are allowed on ${ch}.`);
        const found = findEmoji(readerText(input.post));
        if (!found.length) return pass3();
        return { pass: false, measured: found.join(" "), limit: "no emoji", reason: `${found.length} emoji (${found.slice(0, 6).join(" ")}) on ${ch}, where this brand posts no emoji.`, blocker: "channel-or-brand-rule" };
      },
      howToPass: "No emoji in the caption or title on channels the brand keeps emoji-free (LinkedIn, Google Business and Facebook unless the brand rules say otherwise).",
      manualFix: "Delete the emoji from the caption and title.",
      ladder: [
        { label: "Strip the emoji in code", directives: [{ kind: "text", set: { stripEmoji: true } }], blocker: "source-material" },
        { label: "Rewrite the copy with no emoji", directives: [{ kind: "text", set: { rewrite: "no-emoji" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    productFactsCheck = {
      id: "claims.product-facts",
      version: 1,
      title: "Claims match the product facts (nothing coming soon promoted as live)",
      appliesTo: { kinds: ALL2 },
      run(input) {
        var _a2;
        const claims = (_a2 = input.brand) == null ? void 0 : _a2.comingSoonClaims;
        if (!(claims == null ? void 0 : claims.length)) return pass3("Nothing is coming soon for this brand.");
        const hits = findComingSoonClaims(readerText(input.post), claims);
        if (!hits.length) return pass3();
        return {
          pass: false,
          measured: hits.map((h) => h.feature).join(", "),
          limit: "only live features",
          reason: `The copy promotes ${hits.map((h) => `${h.feature} ("${h.excerpt}")`).join("; ")}, which the product facts list as coming soon.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "The copy only promises what the product does today. Features the product facts list as coming soon are not promoted.",
      manualFix: "Remove the sentence that promises the coming-soon feature, or name only the channels the product facts list as live.",
      ladder: [
        { label: "Rewrite the copy to name only live features", directives: [{ kind: "text", set: { rewrite: "live-features-only" } }], blocker: "missing-generator-option" },
        { label: "Drop every sentence that promotes a coming-soon feature", directives: [{ kind: "text", set: { dropComingSoonSentences: true } }], blocker: "source-material" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    currentUiCheck = {
      id: "image.current-ui",
      version: 1,
      title: "App screenshots show the current UI",
      appliesTo: { kinds: ["image"] },
      run(input) {
        var _a2, _b;
        if (!isImagePost(input.post)) return pass3("Not an image post.");
        const ui = (_a2 = input.brand) == null ? void 0 : _a2.currentUi;
        const retired = retiredUiMatch(input.post, ui);
        if (retired) return { pass: false, measured: "retired screen", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${retired}.`, blocker: "missing-asset" };
        if (input.stage === "draft") return na("Images are checked at Approve.");
        const v = visionFor(input);
        if (!v) {
          if (((_b = input.brand) == null ? void 0 : _b.requireImageVision) && ui) {
            return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be checked against the current UI (the vision check did not run).", blocker: "unknown" };
          }
          return ui ? skip3("Image not checked against the UI.") : na("No current-UI facts for this brand.");
        }
        if (!v.outdatedUi) return pass3();
        return { pass: false, measured: "outdated UI", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${v.outdatedReason || "it shows screens that are no longer in the app"}.`, blocker: "missing-asset" };
      },
      howToPass: 'Any app screenshot in the image shows the app as it is today (current navigation, no retired screens or buttons such as the old "Create a video" wizard, "Start production" or the old Help/Assist header).',
      manualFix: "Replace the image with a current gallery still (or take a new screenshot of the current app), then preflight again.",
      ladder: [
        { label: "Pick another gallery image that shows the current UI", directives: [{ kind: "image", set: { source: "gallery", avoid: "outdated-ui" } }], blocker: "missing-asset" },
        { label: "Make a new image (no app screenshot)", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" },
        { label: "Pick a gallery image at the exact channel size, current UI only", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "outdated-ui" } }], blocker: "missing-asset" }
      ]
    };
    imageMatchesCaptionCheck = {
      id: "image.matches-caption",
      version: 1,
      title: "The image matches the caption's claims",
      appliesTo: { kinds: ["image"] },
      run(input) {
        var _a2;
        if (!isImagePost(input.post)) return pass3("Not an image post.");
        if (input.stage === "draft") return na("Images are checked at Approve.");
        const v = visionFor(input);
        if (!v) {
          if ((_a2 = input.brand) == null ? void 0 : _a2.requireImageVision) {
            return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be compared with the caption (the vision check did not run).", blocker: "unknown" };
          }
          return skip3("Image not compared with the caption.");
        }
        if (v.matchesCaption) return pass3();
        return { pass: false, measured: "mismatch", limit: "image shows what the caption says", reason: `The image does not match the caption: ${v.mismatchReason || "it shows something the caption does not describe"}.`, blocker: "source-material" };
      },
      howToPass: "The image shows the feature or moment the caption talks about (a caption about Shorts from live streams shows that flow, not an unrelated screen).",
      manualFix: "Pick a gallery image of the feature the caption names, or rewrite the caption to describe the image.",
      ladder: [
        { label: "Pick a gallery image that matches the caption", directives: [{ kind: "image", set: { source: "gallery", avoid: "caption-mismatch" } }], blocker: "missing-asset" },
        { label: "Rewrite the caption to describe what the image shows", directives: [{ kind: "text", set: { rewrite: "match-image" } }], blocker: "missing-generator-option" },
        { label: "Make a new image for the caption", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" }
      ]
    };
    screenshotInFrameCheck = {
      id: "image.screenshot-in-frame",
      version: 1,
      title: "Screenshots are readable and fully in frame",
      appliesTo: { kinds: ["image"] },
      run(input) {
        const look = lookOrSkip(input, "screenshot framing");
        if ("r" in look) return look.r;
        const v = look.v;
        if (v.screenshotReadable === void 0 && v.screenshotInFrame === void 0) return na("This look does not report screenshot framing; the Gemini final QA judges it.");
        const bad = [v.screenshotReadable === false ? "unreadable at feed size" : "", v.screenshotInFrame === false ? "cropped or cut off at the edge" : ""].filter(Boolean);
        if (!bad.length) return pass3();
        return { pass: false, measured: bad.join(", "), limit: "readable and fully in frame", reason: `The screenshot is ${bad.join(" and ")}.`, blocker: "source-material" };
      },
      howToPass: "A screenshot (of the app, or of the brand's own demo or example site) shows the whole page or card inside the frame, with text a phone reader can read.",
      manualFix: "Capture the demo site again at phone width (or crop to one whole card), refit it onto the channel canvas without cropping, then preflight again.",
      ladder: [
        { label: "Refit the screenshot onto the canvas (framed, not cropped)", directives: [{ kind: "image", set: { refit: "canvas" } }], blocker: "source-material" },
        { label: "Pick another gallery screenshot (a closer, whole capture)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "cover-cropped" } }], blocker: "missing-asset" },
        { label: "Make a new image with large text", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
      ]
    };
    imageNoBannedNamesCheck = {
      id: "image.no-banned-names",
      version: 1,
      title: "No banned names in the image",
      appliesTo: { kinds: ["image"] },
      run(input) {
        const look = lookOrSkip(input, "banned names");
        if ("r" in look) return look.r;
        const names = look.v.bannedNames;
        if (names === void 0) return na("This look does not report banned names; the Gemini final QA judges them (qa.no-wrong-branding).");
        if (!names.length) return pass3();
        return { pass: false, measured: names.join(", "), limit: "no banned names", reason: `The image shows ${names.join(", ")}, which must never appear on a post.`, blocker: "source-material" };
      },
      howToPass: "No banned name (other schools, customers, demo or bank names, other fleet brands) is visible anywhere in the image, including inside a demo-site screenshot.",
      manualFix: "Pick or capture an image that does not show the banned name (a different page of the demo site), then preflight again.",
      ladder: [
        { label: "Pick another gallery image (no banned names)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "banned-captures" } }], blocker: "missing-asset" },
        { label: "Make a new image for the caption", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" },
        { label: "Make a new image again", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
      ]
    };
    imageNoPeopleCheck = {
      id: "image.no-people",
      version: 1,
      title: "No images of people",
      appliesTo: { kinds: ["image"] },
      run(input) {
        var _a2, _b;
        const look = lookOrSkip(input, "people");
        if ("r" in look) return look.r;
        if (look.v.showsPerson === void 0) return na("This look does not report people; the Gemini final QA judges it (qa.no-people).");
        if (!look.v.showsPerson) return pass3();
        return { pass: false, measured: "person visible", limit: "no people", reason: `The image shows a person${((_b = (_a2 = input.brand) == null ? void 0 : _a2.allowedPeople) == null ? void 0 : _b.length) ? ` other than ${input.brand.allowedPeople.join(", ")}` : ""}; posts never show images of people (stock and Unsplash included).`, blocker: "source-material" };
      },
      howToPass: "The image shows no person (no stock or Unsplash photo of people): use a screenshot of the product or its demo site, or a brand graphic.",
      manualFix: "Replace the image with a product or demo-site screenshot, or a brand graphic, then preflight again.",
      ladder: [
        { label: "Pick a gallery image with no people", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "people" } }], blocker: "missing-asset" },
        { label: "Make a new image with no people", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" },
        { label: "Make a new image again (brand graphic)", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
      ]
    };
    notApplicable = (reason) => ({ pass: true, notApplicable: true, reason });
    cannedHookCheck = {
      id: "text.canned-hook",
      version: 1,
      title: "No canned opening line",
      appliesTo: { kinds: ALL2 },
      run(input) {
        const line = captionOpeningLine(input.post);
        if (!line) return notApplicable("No caption to check.");
        const hook = knownFillerHookIn(line);
        if (!hook) return pass3();
        return {
          pass: false,
          measured: line.slice(0, 120),
          limit: "an opening the writer wrote for this post",
          reason: `The caption opens with a canned line ("${hook}") instead of the writer's hook for this post.`,
          blocker: "source-material"
        };
      },
      howToPass: 'The first line of the caption (the YouTube description on YouTube) is the hook written for this post, not one of the known filler lines ("The next Short starts from a brief, not a blank page.", "Here is the walkthrough.").',
      manualFix: "No manual step (Rob 12/7): the writer's stored hook goes back in, then the writer writes a new hook in customer words; after that a system-fix card is filed for the writer and the post reruns once the fix ships.",
      ladder: [
        { label: "Put the writer's stored hook back as the opening", directives: [{ kind: "text", set: { restoreWriterHook: true } }], blocker: "source-material" },
        { label: "Ask the writer for a new hook in customer words", directives: [{ kind: "text", set: { rewrite: "customer-hook" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    ABOUT_THE_POST = /^(here is|here's|here’s|this video|this short|the next short|in this video|in this short|welcome to)\b/i;
    STOPWORDS = new Set(
      "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
    );
    openingSubstanceCheck = {
      id: "text.opening-substance",
      version: 1,
      title: "The opening sentence says something about the topic",
      appliesTo: { kinds: ALL2 },
      run(input) {
        if (!captionOpeningLine(input.post)) return notApplicable("No caption to check.");
        if (!writerHookOf(input.post) && !voiceoverScriptOf(input.post.aiMeta)) return notApplicable("Not a writer draft (no stored writer hook or voiceover); typed copy is not measured.");
        const r = openingSubstanceProblems(input.post);
        if (!r.problems.length) return pass3();
        return {
          pass: false,
          measured: `"${r.sentence.slice(0, 120)}": ${r.problems.join("; ")}`,
          limit: "5+ words, about the topic (not the post), sharing a word with the title or voiceover",
          reason: `The opening sentence has no substance: ${r.problems.join("; ")}.`,
          blocker: "source-material"
        };
      },
      howToPass: `The first sentence has 5 or more words, talks about the viewer's problem or benefit (not "Here is", "This video", "The next Short", "In this video", "Welcome to"), and shares at least one word with the title or the first two voiceover sentences.`,
      manualFix: "No manual step (Rob 12/7): the writer's stored hook goes back in, then the writer writes an opening on the topic; after that a system-fix card is filed for the writer and the post reruns once the fix ships.",
      ladder: [
        { label: "Put the writer's stored hook back as the opening", directives: [{ kind: "text", set: { restoreWriterHook: true } }], blocker: "source-material" },
        { label: "Ask the writer for an opening on the topic, in customer words", directives: [{ kind: "text", set: { rewrite: "customer-opening" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    CATALOG_COPY_MIN_WORDS = 8;
    sentenceKey = (t) => copyStems(t, { keepStopwords: true }).join(" ");
    catalogCopyCheck = {
      id: "text.catalog-copy",
      version: 1,
      title: "No internal catalog copy in the post",
      appliesTo: { kinds: ALL2 },
      run(input) {
        const caps = postBrandCapabilities(input);
        if (!caps.length) return notApplicable("No company-brand catalog for this post's brand.");
        const kit = kitViewerLinesOf(input);
        const hits = findCatalogCopy(readerText(input.post), caps, kit);
        if (!hits.length) return pass3();
        if (!kit.problems.length && !kit.benefits.length) {
          return { pass: true, skipped: true, missingFact: true, reason: `Not measured: this brand's kit has no viewer lines (icp.pains / icp.desires), and the copy may repeat the catalog (${hits.map((h) => h.capabilityId).join(", ")}).` };
        }
        return {
          pass: false,
          measured: hits.map((h) => `${h.capabilityId} ${h.field} (${h.words} words)`).join("; "),
          limit: `fewer than ${CATALOG_COPY_MIN_WORDS} words from an internal catalog line`,
          reason: `The copy repeats the internal product catalog: ${hits.map((h) => `"${h.sentence.slice(0, 100)}" (${h.capabilityId} ${h.field})`).join("; ")}.`,
          blocker: "source-material"
        };
      },
      howToPass: `No sentence repeats ${CATALOG_COPY_MIN_WORDS} or more words of a capability's internal problem or solution line; the copy says what the viewer gets in their own words.`,
      manualFix: "No manual step (Rob 12/7): the copied sentences are replaced with the capability's viewer lines, then the writer rewrites in customer words; after that a system-fix card is filed for the writer or the catalog and the post reruns once the fix ships.",
      ladder: [
        { label: "Replace the copied sentences with the capability's viewer lines", directives: [{ kind: "text", set: { viewerCopy: true } }], blocker: "source-material" },
        { label: "Ask the writer to rewrite in customer words", directives: [{ kind: "text", set: { rewrite: "customer-language" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    SENTENCE_STARTERS = ["No", "The", "This", "It", "You", "We", "Your", "Our", "They", "These", "That", "Now", "And", "But", "So", "Then"];
    ABBREVIATION = /^(?:e\.g|i\.e|vs|etc|a\.m|p\.m|approx|incl|mr|mrs|ms|dr|st|no)$/i;
    brokenCopyCheck = {
      id: "text.broken-copy",
      version: 1,
      title: "No broken sentences (repeats, lower-case starts, lost periods)",
      appliesTo: { kinds: ALL2 },
      run(input) {
        const problems = brokenCopyProblems([input.post.caption, input.post.title].filter(Boolean).join("\n"));
        if (!problems.length) return pass3();
        return {
          pass: false,
          measured: `${problems.length} problem${problems.length === 1 ? "" : "s"}`,
          limit: "none",
          reason: `The copy is broken: ${problems.join("; ")}.`,
          blocker: "source-material"
        };
      },
      howToPass: "No sentence is repeated back to back, every sentence after a period starts with a capital letter, and no sentence runs into the next without a period.",
      manualFix: "No manual step (Rob 12/7): the writer rewrites it; after the automatic fixes a system-fix card is filed for the splice or the writer, and the post reruns once the fix ships.",
      ladder: [
        { label: "Ask the writer to rewrite in customer words", directives: [{ kind: "text", set: { rewrite: "customer-language" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    openingQuestionCheck = {
      id: "text.opening-question",
      version: 1,
      title: "The opening says what the reader gets (not a question)",
      appliesTo: { kinds: ALL2 },
      run(input) {
        if (!captionOpeningLine(input.post)) return na("No caption to check.");
        const r = openingIsQuestion(input.post);
        if (!r.question) return pass3();
        return {
          pass: false,
          measured: 'opening sentence ends in "?"',
          limit: "a statement of what the reader gets",
          reason: `The caption opens with a question ("${r.sentence.slice(0, 100)}"); a first-time viewer cannot tell what the post offers (the Gemini rubric fails it as qa.opening-offer).`,
          blocker: "source-material"
        };
      },
      howToPass: "The first sentence of the caption is a statement of what the reader gets. A pain question may follow on the second line.",
      manualFix: 'No manual step (Rob 12/7): the writer reopens with what the reader gets ("Keep membership rosters and dues in one place."); after the automatic fixes a system-fix card is filed for the writer, and the post reruns once the fix ships.',
      ladder: [
        { label: "Rewrite the opening as a plain statement of the offer", directives: [{ kind: "text", set: { rewrite: "opening-plain" } }], blocker: "missing-generator-option" },
        { label: "Ask the writer for an opening on the topic, in customer words", directives: [{ kind: "text", set: { rewrite: "customer-opening" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    otherBrandLineCheck = {
      id: "text.other-brand-line",
      version: 1,
      title: "No other brand's lines or names in the copy",
      appliesTo: { kinds: ALL2 },
      run(input) {
        const others = otherBrandProfilesFor(input);
        if (!others.length) return na("No other brands to compare with (not a fleet brand and no registry lines from the desk).");
        const b = input.brand;
        const ownLines = [...(b == null ? void 0 : b.topics) || [], ...(b == null ? void 0 : b.viewerLines) || [], ...(b == null ? void 0 : b.viewerProblems) || [], ...(b == null ? void 0 : b.viewerBenefits) || [], ...postBrandCapabilities(input).flatMap((c) => [c.problem, c.solution])];
        const hits = findOtherBrandLines(readerText(input.post), others, { names: [...(b == null ? void 0 : b.brandNames) || [], ...(b == null ? void 0 : b.brandOwnTerms) || []], lines: ownLines });
        if (!hits.length) return pass3();
        return {
          pass: false,
          measured: `${hits.length} other-brand ${hits.length === 1 ? "hit" : "hits"} (${[...new Set(hits.map((h) => h.brand))].join(", ")})`,
          limit: "none",
          reason: `The copy carries another brand's ${hits.map((h) => `${h.kind} "${h.term.slice(0, 80)}" (${h.brand})`).join("; ")}.`,
          blocker: "source-material"
        };
      },
      howToPass: "No sentence of the caption or title is another brand's line (its product catalog problem / solution, or its kit pillars, angles and viewer lines from the registry), and no other brand is named.",
      manualFix: "No manual step (Rob 12/7): the writer rewrites it in this brand's own words; after the automatic fixes a system-fix card is filed for the writer or the brand registry, and the post reruns once the fix ships.",
      ladder: [
        { label: "Rewrite without the other brand's lines", directives: [{ kind: "text", set: { rewrite: "brand-fit" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    CONTENT_PREFLIGHT_CHECKS = [
      hashtagDuplicatesCheck,
      bannedWordsCheck,
      emojiPolicyCheck,
      productFactsCheck,
      currentUiCheck,
      imageMatchesCaptionCheck,
      screenshotInFrameCheck,
      imageNoBannedNamesCheck,
      imageNoPeopleCheck,
      cannedHookCheck,
      openingSubstanceCheck,
      catalogCopyCheck,
      // PLAT-876 launch gate (PR-A): measured in code before Gemini ever sees the post.
      brokenCopyCheck,
      openingQuestionCheck,
      otherBrandLineCheck
    ];
  }
});

// src/video/layout.ts
var SOCIAL_VIDEO_LAYOUTS, SOCIAL_VIDEO_WIDTH, SOCIAL_VIDEO_HEIGHT;
var init_layout = __esm({
  "src/video/layout.ts"() {
    "use strict";
    SOCIAL_VIDEO_LAYOUTS = {
      "9:16": {
        id: "9:16",
        // 720p vertical composing keeps FFmpeg + caption stills under Render starter/standard RAM.
        width: 720,
        height: 1280,
        // PLAT-933: delivered at 1080x1920 (AF standard) by one final single-thread scale pass.
        outputWidth: 1080,
        outputHeight: 1920,
        // PLAT-860: Shorts run 30 to 45 s at a natural pace (70 to 110 words). Preflight fails a
        // Short under 25 s (video.min-duration); the floor here only pads the CTA hold.
        defaultSeconds: 35,
        minSeconds: 12,
        // Hard Shorts/Reels/TikTok cap.
        maxSeconds: 60,
        hookShare: 0.2,
        targetSeconds: { min: 30, max: 45 }
      },
      "16:9": {
        id: "16:9",
        // 720p keeps long-form FFmpeg + caption PNGs under Vercel function RAM.
        width: 1280,
        height: 720,
        outputWidth: 1280,
        outputHeight: 720,
        defaultSeconds: 60,
        minSeconds: 60,
        maxSeconds: 90,
        hookShare: 0.15,
        targetSeconds: { min: 60, max: 90 }
      }
    };
    SOCIAL_VIDEO_WIDTH = SOCIAL_VIDEO_LAYOUTS["9:16"].width;
    SOCIAL_VIDEO_HEIGHT = SOCIAL_VIDEO_LAYOUTS["9:16"].height;
  }
});

// src/video/render-facts.ts
function panelFitWidth(cropW, frameW, outScale = 1) {
  const out = outScale > 0 ? outScale : 1;
  const cap = Math.floor(AF_PANEL_MAX_UPSCALE * Math.max(2, cropW) / out / 2) * 2;
  return Math.max(2, Math.min(frameW, cap));
}
function shortLegibilityProblem(f, minTextPx) {
  if (f.scenes > 0 && f.contentSeconds <= 0) return `every content scene (${f.scenes}) was dropped as unreadable in 9:16; only the title card would be left`;
  if (f.scenes > 0 && f.contentShare < SHORT_MIN_CONTENT_SHARE) return `only ${f.contentSeconds} s (${Math.round(f.contentShare * 100)}%) of the Short is its own content after ${f.dropped} unreadable scene(s) were dropped; at least ${Math.round(SHORT_MIN_CONTENT_SHARE * 100)}% is needed`;
  if (f.endCardDrawn === false) return "the end card's CTA text was not drawn (its font could not be loaded), so the Short ends on a card with no call to action";
  if (f.minTextPx != null && f.minTextPx < minTextPx) return `a kept scene draws its text at ${f.minTextPx}px on the 1080x1920 frame (needs ${minTextPx}px)`;
  return null;
}
var AF_PANEL_MAX_UPSCALE, SHORT_MIN_CONTENT_SHARE;
var init_render_facts = __esm({
  "src/video/render-facts.ts"() {
    "use strict";
    init_dist();
    AF_PANEL_MAX_UPSCALE = AF_MAX_UPSCALE_RATIO - 0.01;
    SHORT_MIN_CONTENT_SHARE = 0.5;
  }
});

// src/video/legibility.ts
var MIN_TEXT_PX_AT_1080, SHORT_LAYOUT, SHORT_OUT_SCALE, PANEL_FULL_WIDTH_MIN_CROP;
var init_legibility = __esm({
  "src/video/legibility.ts"() {
    "use strict";
    init_layout();
    init_render_facts();
    MIN_TEXT_PX_AT_1080 = 24;
    SHORT_LAYOUT = SOCIAL_VIDEO_LAYOUTS["9:16"];
    SHORT_OUT_SCALE = SHORT_LAYOUT.outputWidth / SHORT_LAYOUT.width;
    PANEL_FULL_WIDTH_MIN_CROP = (() => {
      let w = Math.ceil(SHORT_LAYOUT.outputWidth / AF_PANEL_MAX_UPSCALE / 2) * 2;
      while (panelFitWidth(w, SHORT_LAYOUT.width, SHORT_OUT_SCALE) < SHORT_LAYOUT.width) w += 2;
      return w;
    })();
  }
});

// src/preflight/pace-checks.ts
function stampedPaceSplit(m) {
  const num4 = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
  const hookWords = num4(m.voiceoverHookWords);
  const hookSec = num4(m.voiceoverHookSeconds);
  const bodyWords = num4(m.voiceoverBodyWords);
  const bodySec = num4(m.voiceoverBodySeconds);
  const spoken = typeof m.voiceoverMeasuredBy === "string" && /whisper/i.test(m.voiceoverMeasuredBy) ? { spoken: true } : {};
  return hookWords && hookSec && bodyWords && bodySec ? __spreadValues({ hookWords, hookSec, bodyWords, bodySec }, spoken) : spoken;
}
function stampedVideoTiming(post) {
  var _a2, _b;
  if (!String(post.videoUrl || "").trim()) return null;
  const m = post.aiMeta || {};
  const num4 = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
  const durationSec = num4(m.videoDurationMs) != null ? num4(m.videoDurationMs) / 1e3 : null;
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  const words2 = (_a2 = num4(m.voiceoverWords)) != null ? _a2 : countScriptWords(script) || null;
  const voiceoverSec = (_b = num4(m.voiceoverSeconds)) != null ? _b : num4(m.videoVoiceoverSeconds);
  const minSceneSec = num4(m.videoMinSceneSec);
  if (durationSec == null && voiceoverSec == null && minSceneSec == null) return null;
  return __spreadValues({ durationSec, voiceoverSec, words: words2, minSceneSec }, stampedPaceSplit(m));
}
function socialPostIsShort(post) {
  const m = post.aiMeta || {};
  const w = Number(m.videoWidth);
  const h = Number(m.videoHeight);
  if (w > 0 && h > 0) return h > w;
  const aspect = typeof m.aspectRatio === "string" ? m.aspectRatio : void 0;
  const form = typeof m.videoForm === "string" ? m.videoForm : void 0;
  return isShortVideo({ aspectRatio: aspect, videoForm: form, format: post.format, channel: post.channel });
}
function socialPostPaceBand(post, _brand) {
  return postPaceBand({ form: socialPostIsShort(post) ? "short" : "long", meta: post.aiMeta });
}
function socialPostScriptWordTarget(post, _brand) {
  return scriptWordTarget({ form: socialPostIsShort(post) ? "short" : "long", contentType: contentTypeOfMeta(post.aiMeta) });
}
function verdictFor(input) {
  var _a2;
  if (!String(input.post.videoUrl || "").trim()) return { skip: "No video." };
  if (!socialPostIsShort(input.post)) return { skip: "Not a Short (long-form keeps its own 60 to 90 s rule)." };
  const t = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming;
  if (!t) return { skip: "Video timing not measured (no render stamp and ffmpeg could not read the file).", missing: true };
  return { verdict: shortPaceVerdict({ words: t.words, durationSec: t.durationSec, voiceoverSec: t.voiceoverSec, minSceneSec: t.minSceneSec }, postPaceBand({ form: "short", meta: input.post.aiMeta })) };
}
function legibilityResult(input) {
  const meta = input.post.aiMeta || {};
  const f = meta.videoLegibility;
  if (!f || typeof f !== "object") {
    return meta.videoRenderPkg ? missing("Scene legibility not measured (the render stamped no videoLegibility facts).") : null;
  }
  const problem = shortLegibilityProblem(f, MIN_TEXT_PX_AT_1080);
  if (!problem) return null;
  return { pass: false, measured: f.minTextPx != null && f.minTextPx < MIN_TEXT_PX_AT_1080 ? f.minTextPx : f.contentShare, limit: f.minTextPx != null && f.minTextPx < MIN_TEXT_PX_AT_1080 ? MIN_TEXT_PX_AT_1080 : SHORT_MIN_CONTENT_SHARE, reason: `Scene legibility: ${problem}.`, blocker: "source-material" };
}
var pass4, skip4, na2, missing, LENGTHEN, MORE_SCENES, FRESH, REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND, scriptSet, minDurationCheck, voicePaceCheck, sceneReadableCheck, PACE_PREFLIGHT_CHECKS;
var init_pace_checks = __esm({
  "src/preflight/pace-checks.ts"() {
    "use strict";
    init_legibility();
    init_render_facts();
    init_shorts_pace();
    pass4 = (reason = "OK") => ({ pass: true, reason });
    skip4 = (reason) => ({ pass: true, skipped: true, reason });
    na2 = (reason) => ({ pass: true, notApplicable: true, reason });
    missing = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
    [LENGTHEN, MORE_SCENES, FRESH] = SHORT_SCRIPT_RETRY_STEPS;
    REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND = "script-out-of-band";
    scriptSet = (s) => ({ regenerate: "script", script: s.mode, minWords: s.minWords, maxWords: s.maxWords, voiceSpeed: "natural" });
    minDurationCheck = {
      id: "video.min-duration",
      // v2 (PLAT-932): requireFacts; missing video timing fails "not measured" at approve and publish.
      version: 2,
      requireFacts: true,
      title: `Short runs ${SHORT_MIN_SECONDS} s or more`,
      appliesTo: { kinds: ["video"] },
      run(input) {
        var _a2;
        const v = verdictFor(input);
        if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na2(v.skip) : v.missing ? missing(v.skip) : skip4(v.skip);
        const d2 = v.verdict.duration;
        if (!d2) return missing("Video length not measured.");
        if (d2.ok) return pass4();
        return { pass: false, measured: (_a2 = d2.measured) != null ? _a2 : 0, limit: d2.limit, reason: d2.reason, blocker: "source-material" };
      },
      howToPass: `The Short runs ${SHORT_MIN_SECONDS} seconds or more, measured on the rendered video (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} s): a ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} word script read at the voice's natural speed, with scenes planned to fill the time.`,
      manualFix: `Rewrite the voiceover to ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words (same idea, a concrete example), then Make video again. Never speed the voice up or pad with silence.`,
      ladder: [
        { label: LENGTHEN.label, directives: [{ kind: "video", set: scriptSet(LENGTHEN) }], blocker: "source-material" },
        { label: MORE_SCENES.label, directives: [{ kind: "video", set: __spreadProps(__spreadValues({}, scriptSet(MORE_SCENES)), { scenes: "more" }) }], blocker: "source-material" },
        { label: FRESH.label, directives: [{ kind: "video", set: scriptSet(FRESH) }], blocker: "source-material" }
      ]
    };
    voicePaceCheck = {
      id: "video.voice-pace",
      // v3 (PLAT-876 S2): pace bands (format, narrowed by the kit's content type), hook allowance, a floor; long-form checked too.
      version: 3,
      requireFacts: true,
      title: "Voice pace inside its band (the post's content type, else its format)",
      appliesTo: { kinds: ["video"] },
      run(input) {
        var _a2, _b;
        if (!String(input.post.videoUrl || "").trim()) return na2("No video.");
        const t = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming;
        if (!t) return missing("Video timing not measured (no render stamp and ffmpeg could not read the file).");
        const band = socialPostPaceBand(input.post, input.brand);
        const v = voicePaceVerdict({ words: t.words, spokenSec: (_b = t.voiceoverSec) != null ? _b : t.durationSec, hookWords: t.hookWords, hookSec: t.hookSec, bodyWords: t.bodyWords, bodySec: t.bodySec, spoken: t.spoken }, band);
        if (!v) return missing("Voiceover words or length not measured.");
        if (v.unmeasured) return missing(v.reason);
        if (v.ok) return pass4(`${v.measured} words a second, inside ${v.limit}.`);
        return { pass: false, measured: v.measured, limit: v.limit, reason: v.reason, blocker: "source-material" };
      },
      howToPass: `The voice speaks inside its band, measured on the spoken voiceover (pauses over 0.6 s excluded): short-form 2.5 to 3.0 words a second, long-form 2.2 to 2.6, or the band of the content type the writer classified and stored on the post (entertainment / story / fast hooks 2.8 to 3.2, tutorial / how-to / product review / UGC demo 2.4 to 2.7, deep dive / education / finance-health / personal advice 2.0 to 2.4). The hook (first ${PACE_HOOK_SECONDS} s) may run up to ${PACE_HOOK_MAX_WPS}. Too slow fails as well as too fast. Natural voice speed (1.0, never sped up).`,
      manualFix: `Too fast: make video again and the same voice is re-timed with wider pauses (no new voice call). Too slow, or still too fast: the writer rewrites the script to the band's word count (duration x target words a second) and it is voiced once.`,
      // PLAT-876 S3: the re-time steps run only for a too-FAST voice (paceMiss 'fast': a too-slow voice
      // is refused there and goes to the rewrite). The rewrite is written to the pace band's word target
      // (wordBand 'pace': scriptWordTarget) and is the ladder's last step, one voice call.
      ladder: [
        { label: "Too fast: re-time the same voice with wider pauses (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "pauses", voiceSpeed: "natural", paceMiss: "fast" } }], blocker: "source-material" },
        { label: "Too fast: re-time the same voice, wider pauses and playback up to 3% slower (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "slower", voiceSpeed: "natural", paceMiss: "fast" } }], blocker: "source-material" },
        {
          label: "Only when the script is outside its pace word band: the writer rewrites it to the band (duration x target words a second) and it is voiced once",
          directives: [{ kind: "video", set: { regenerate: "script", script: "pauses", minWords: 75, maxWords: 90, wordBand: "pace", voiceSpeed: "natural", revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND } }],
          blocker: "source-material"
        }
      ]
    };
    sceneReadableCheck = {
      id: "video.scene-readable",
      // v2 (PLAT-932): requireFacts; missing video timing fails "not measured" at approve and publish.
      // v3 (PLAT-876 PR-B QA r4): also fails closed on the render's legibility facts (videoLegibility).
      version: 3,
      requireFacts: true,
      title: `Every scene ${SHORT_MIN_SCENE_SECONDS} s or longer`,
      appliesTo: { kinds: ["video"] },
      run(input) {
        var _a2;
        const v = verdictFor(input);
        if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na2(v.skip) : v.missing ? missing(v.skip) : skip4(v.skip);
        const legible = legibilityResult(input);
        if (legible) return legible;
        const s = v.verdict.scene;
        if (!s) return missing("Scene lengths not measured.");
        if (s.ok) return pass4();
        return { pass: false, measured: (_a2 = s.measured) != null ? _a2 : 0, limit: s.limit, reason: s.reason, blocker: "source-material" };
      },
      howToPass: `No scene of the Short is on screen for less than ${SHORT_MIN_SCENE_SECONDS} seconds, so each one can be read. Every kept scene draws its text at ${MIN_TEXT_PX_AT_1080}px or more on the 1080x1920 frame, and at least ${Math.round(SHORT_MIN_CONTENT_SHARE * 100)}% of the Short is its own content scenes (the renderer records what its legibility guard dropped).`,
      manualFix: `Make video again with fewer scenes on the same voice (no new voice call). Lengthen the script only when it is under ${SHORT_SCRIPT_WORDS.min} words.`,
      ladder: [
        { label: "Make the video again with fewer, longer scenes on the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer" } }], blocker: "source-material" },
        { label: "Merge short scenes into their neighbours and re-time the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer", retime: "slower" } }], blocker: "source-material" },
        {
          label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: ${LENGTHEN.label.charAt(0).toLowerCase()}${LENGTHEN.label.slice(1)}, voiced once`,
          directives: [{ kind: "video", set: __spreadProps(__spreadValues({}, scriptSet(LENGTHEN)), { revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND }) }],
          blocker: "source-material"
        }
      ]
    };
    PACE_PREFLIGHT_CHECKS = [minDurationCheck, voicePaceCheck, sceneReadableCheck];
  }
});

// src/preflight/seo-checks.ts
function channelOf2(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function escapeRe3(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function proseOf(text3) {
  return String(text3 || "").replace(URL_RE, " ").replace(TAG_TOKEN_RE, "$1 ");
}
function phraseRegex(phrase, flags = "giu") {
  return new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe3(String(phrase).trim()).replace(/\s+/g, "\\s+")}(?![\\p{L}\\p{N}_])`, flags);
}
function countPhrase(text3, phrase) {
  if (!String(phrase || "").trim()) return 0;
  return (text3.match(phraseRegex(phrase)) || []).length;
}
function removeHashtags(text3, drop) {
  let i = -1;
  return String(text3 || "").split(/(https?:\/\/\S+)/g).map(
    (part) => /^https?:\/\//.test(part) ? part : part.replace(TAG_TOKEN_RE, (all, pre, tag) => {
      i += 1;
      return drop(tag, i) ? pre : all;
    })
  ).join("").split("\n").map((l) => l.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, "").replace(/^ (?=[#＃])/, "")).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function hashtagRangeFor(input) {
  var _a2, _b;
  const ch = channelOf2(input.post);
  const base = SOCIAL_HASHTAG_LIMITS[ch];
  if (!base) return null;
  const cap = (_b = (_a2 = input.brand) == null ? void 0 : _a2.maxHashtags) == null ? void 0 : _b[ch];
  const max = typeof cap === "number" && Number.isFinite(cap) && cap >= 0 ? Math.min(base.max, cap) : base.max;
  return { min: Math.min(base.min, max), max };
}
function capHashtags(text3, max, keep = []) {
  if (max <= 0) return removeHashtags(text3, () => true);
  const deduped = dedupeHashtags(text3);
  const tags = hashtagsIn(deduped);
  if (tags.length <= max) return deduped;
  const keepSet = new Set(keep.map((k) => k.replace(/^[#＃]/, "").toLowerCase()));
  const kept = /* @__PURE__ */ new Set();
  tags.forEach((t, i) => {
    if (kept.size < max && keepSet.has(t.slice(1).toLowerCase())) kept.add(i);
  });
  tags.forEach((_t, i) => {
    if (kept.size < max) kept.add(i);
  });
  return removeHashtags(deduped, (_t, i) => !kept.has(i));
}
function findBannedHashtags(text3) {
  const banned = new Set(BANNED_HASHTAGS);
  return hashtagsIn(text3).filter((t) => banned.has(t.slice(1).toLowerCase()));
}
function camelWords(tag) {
  return tag.replace(/^[#＃]/, "").match(new RegExp("\\p{Lu}+(?!\\p{Ll})|\\p{Lu}?\\p{Ll}+|\\p{N}+", "gu")) || [];
}
function findCompoundHashtags(text3, brandNames = []) {
  const own = new Set(brandNames.map((n) => n.replace(/[\s#＃]+/g, "").toLowerCase()).filter(Boolean));
  return hashtagsIn(text3).filter((t) => {
    const body = t.slice(1);
    if (own.has(body.toLowerCase())) return false;
    if (!new RegExp("\\p{Lu}", "u").test(body.slice(1))) return false;
    return camelWords(t).length >= 3;
  });
}
function isYouTubeShort(post) {
  return channelOf2(post) === "youtube" && socialPostIsShort(post);
}
function hasShortsTag(text3) {
  return hashtagsIn(text3).some((t) => t.slice(1).toLowerCase() === "shorts");
}
function addShortsTag(text3, max) {
  if (hasShortsTag(text3)) return capHashtags(text3, max, ["#Shorts"]);
  const lines = String(text3 || "").trim().split("\n");
  const last = lines.length - 1;
  if (last >= 0 && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(lines[last].trim())) lines[last] = `#Shorts ${lines[last].trim()}`;
  else lines.push("", "#Shorts");
  return capHashtags(lines.join("\n"), max, ["#Shorts"]);
}
function brandNameCount(post, names) {
  const text3 = proseOf([post.caption, post.title].filter(Boolean).join("\n"));
  const list = [...new Set(names.map((n) => String(n || "").trim()).filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!list.length) return 0;
  const re = new RegExp(list.map((n) => phraseRegex(n, "giu").source).join("|"), "giu");
  return (text3.match(re) || []).length;
}
function primaryKeywordsIn(caption, keywords) {
  const head2 = String(caption || "").trim().slice(0, PRIMARY_KEYWORD_WINDOW);
  return keywords.filter((k) => countPhrase(head2, k) > 0);
}
function withStoredPostKeywords(aiMeta, kw) {
  const m = __spreadValues({}, aiMeta || {});
  const post = __spreadValues({}, m.post && typeof m.post === "object" ? m.post : {});
  Object.assign(post, { primaryKeyword: kw.primaryKeyword, secondaryKeywords: kw.secondaryKeywords, keywordSource: kw.keywordSource || "writer", keywordRationale: kw.keywordRationale || "" });
  if (kw.contentType) Object.assign(post, { contentType: kw.contentType, contentTypeSource: "writer" });
  m.post = post;
  return m;
}
function storedPostKeywords(aiMeta) {
  const m = aiMeta || {};
  const post = m.post && typeof m.post === "object" ? m.post : {};
  const src = typeof post.primaryKeyword === "string" && post.primaryKeyword.trim() ? post : m;
  const primary = typeof src.primaryKeyword === "string" ? src.primaryKeyword.trim() : "";
  if (!primary) return null;
  const secondary = Array.isArray(src.secondaryKeywords) ? src.secondaryKeywords.map((k) => String(k || "").trim()).filter(Boolean).slice(0, 3) : [];
  return __spreadValues(__spreadValues(__spreadValues({
    primaryKeyword: primary,
    secondaryKeywords: secondary
  }, typeof src.keywordSource === "string" ? { keywordSource: src.keywordSource } : {}), typeof src.keywordRationale === "string" ? { keywordRationale: src.keywordRationale } : {}), storedContentType(aiMeta) ? { contentType: storedContentType(aiMeta) } : {});
}
function storedContentType(aiMeta) {
  return contentTypeOfMeta(aiMeta);
}
function findBannedPhrases(text3, phrases) {
  const hay = String(text3 || "").replace(URL_RE, " ");
  return (phrases || []).filter((p) => countPhrase(hay, p) > 0);
}
function cleanUrl(u) {
  return u.replace(/[.,;:!?)\]]+$/, "");
}
function duplicateLinks(text3) {
  const seen = /* @__PURE__ */ new Map();
  for (const raw of String(text3 || "").match(URL_RE) || []) {
    const u = cleanUrl(raw);
    seen.set(u, (seen.get(u) || 0) + 1);
  }
  return [...seen.entries()].filter(([, n]) => n > 1).map(([u]) => u);
}
function dedupeLinks(text3) {
  const seen = /* @__PURE__ */ new Set();
  return String(text3 || "").replace(URL_RE, (raw) => {
    const u = cleanUrl(raw);
    if (seen.has(u)) return raw.slice(u.length);
    seen.add(u);
    return raw;
  }).split("\n").map((l) => l.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, "")).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function inlineBullets(text3) {
  let n = 0;
  for (const line of String(text3 || "").split("\n")) {
    const at = line.indexOf("\u2022");
    if (at < 0) continue;
    const first = line.trimStart().startsWith("\u2022") ? 1 : 0;
    n += (line.match(/•/g) || []).length - first;
  }
  return n;
}
function bulletsOnLines(text3) {
  return String(text3 || "").split("\n").map((line) => {
    const lead = line.trimStart().startsWith("\u2022");
    const parts = line.split("\u2022");
    const head2 = parts.shift() || "";
    if (!parts.length) return line;
    const out = lead ? [] : [head2.replace(/[ \t]+$/g, "")];
    for (const p of parts) out.push(`\u2022 ${p.trim()}`);
    return out.filter((l, i) => i > 0 || l.trim()).join("\n");
  }).join("\n").trim();
}
function descriptionWords(text3) {
  const prose = String(text3 || "").split("\n").filter((l) => !CHAPTER_LINE.test(l)).join("\n");
  return proseOf(prose).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}
function hasChapterLines(text3) {
  const lines = String(text3 || "").split("\n").filter((l) => CHAPTER_LINE.test(l));
  return lines.length >= 3 && /^\s*(0:)?0?0:00\s/.test(lines[0]);
}
function videoSecondsOf(input) {
  var _a2, _b;
  const t = (_b = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming) == null ? void 0 : _b.durationSec;
  if (typeof t === "number" && Number.isFinite(t) && t > 0) return t;
  const ms = Number((input.post.aiMeta || {}).videoDurationMs);
  return Number.isFinite(ms) && ms > 0 ? ms / 1e3 : null;
}
function storedTags(post) {
  var _a2;
  const meta = post.aiMeta || {};
  const raw = (_a2 = post.tags) != null ? _a2 : Array.isArray(meta.youtubeTags) ? meta.youtubeTags : Array.isArray(meta.tags) ? meta.tags : null;
  if (!raw || !raw.length) return null;
  return raw.map((t) => String(t || "").trim()).filter(Boolean);
}
function chapterBlockFor(post, seconds) {
  const m = post.aiMeta || {};
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  const lines = script ? youtubeChapterLines(script, seconds) : null;
  return (lines == null ? void 0 : lines.length) ? lines.join("\n") : "";
}
var ALL3, pass5, URL_RE, TAG_TOKEN_RE, hashtagCountCheck, BANNED_HASHTAGS, hashtagBannedCheck, hashtagCompoundCheck, shortsHashtagCheck, BRAND_NAMED_MIN, BRAND_NAMED_MAX, brandNamedCheck, PRIMARY_KEYWORD_CHANNELS, PRIMARY_KEYWORD_WINDOW, primaryKeywordCheck, internalJargonCheck, duplicateLinkCheck, bulletsOnLinesCheck, YOUTUBE_DESCRIPTION_MIN_WORDS, YOUTUBE_LONG_MIN_TAGS, YOUTUBE_LONG_MIN_SECONDS, CHAPTER_LINE, youtubeDescriptionCheck, SEO_PREFLIGHT_CHECKS;
var init_seo_checks = __esm({
  "src/preflight/seo-checks.ts"() {
    "use strict";
    init_shorts_pace();
    init_dist2();
    init_media_conform();
    init_policy();
    init_shorts_pace();
    init_content_checks();
    init_pace_checks();
    ALL3 = ["post-text", "image", "video"];
    pass5 = (reason = "OK") => ({ pass: true, reason });
    URL_RE = /https?:\/\/[^\s<>"']+/g;
    TAG_TOKEN_RE = /(^|[^\p{L}\p{N}_&])([#＃][\p{L}\p{N}_]+)/gu;
    hashtagCountCheck = {
      id: "text.hashtag-count",
      version: 1,
      title: "Hashtag count for the channel",
      appliesTo: { kinds: ALL3 },
      run(input) {
        const range = hashtagRangeFor(input);
        if (!range) return pass5("No hashtag range for this channel.");
        const n = hashtagsIn(input.post.caption).length;
        if (n >= range.min && n <= range.max) return pass5();
        const ch = channelOf2(input.post);
        const limit = range.max === 0 ? "0" : `${range.min}-${range.max}`;
        return {
          pass: false,
          measured: n,
          limit,
          reason: `${n} hashtag${n === 1 ? "" : "s"} on ${ch}; the limit is ${range.max === 0 ? "none" : `${range.min} to ${range.max}`}.`,
          blocker: n > range.max ? "channel-or-brand-rule" : "source-material"
        };
      },
      howToPass: "The final caption carries the channel's hashtag count: Instagram, LinkedIn, TikTok and YouTube (description) 3 to 5, Facebook 1 to 3, Google Business none, and never more than the brand's own cap.",
      manualFix: "Delete hashtags from the end of the block until the count fits, or add researched tags for the topic when it is under the minimum.",
      ladder: [
        { label: "Dedupe the hashtags and trim the block to the channel maximum in code (no new tags)", directives: [{ kind: "text", set: { capHashtags: true } }], blocker: "source-material" },
        { label: "Rewrite the copy with the researched hashtags at the channel count", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    BANNED_HASHTAGS = ["fyp", "foryou", "foryoupage", "viral", "trending"];
    hashtagBannedCheck = {
      id: "text.hashtag-banned",
      version: 1,
      title: "No engagement-bait hashtags",
      appliesTo: { kinds: ALL3 },
      run(input) {
        const hits = findBannedHashtags(input.post.caption);
        if (!hits.length) return pass5();
        return { pass: false, measured: hits.join(" "), limit: "none of #fyp #foryou #foryoupage #viral #trending", reason: `Banned hashtag${hits.length > 1 ? "s" : ""} in the caption: ${hits.join(" ")}.`, blocker: "channel-or-brand-rule" };
      },
      howToPass: "No #fyp, #foryou, #foryoupage, #viral or #trending (any case) on any channel.",
      manualFix: "Delete those hashtags; keep the researched topic tags.",
      ladder: [
        { label: "Drop the banned hashtags in code", directives: [{ kind: "text", set: { dropBannedHashtags: true } }], blocker: "source-material" },
        { label: "Rewrite the copy with researched hashtags only", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    hashtagCompoundCheck = {
      id: "text.hashtag-compound",
      version: 1,
      title: "No invented compound hashtags",
      appliesTo: { kinds: ALL3 },
      run(input) {
        var _a2;
        const hits = findCompoundHashtags(input.post.caption, (_a2 = input.brand) == null ? void 0 : _a2.brandNames);
        if (!hits.length) return pass5();
        return { pass: false, measured: hits.join(" "), limit: "CamelCase hashtags of 2 words or fewer", reason: `Invented compound hashtag${hits.length > 1 ? "s" : ""}: ${hits.join(" ")} (3 or more words joined; nobody searches it).`, blocker: "source-material" };
      },
      howToPass: "No hashtag joins 3 or more CamelCase words into a tag nobody searches (#CreateVideoJob). Keep researched tags people follow.",
      manualFix: "Delete the compound hashtag; keep the researched tags.",
      ladder: [
        { label: "Drop the compound hashtags in code, keeping the researched tags", directives: [{ kind: "text", set: { dropCompoundHashtags: true } }], blocker: "source-material" },
        { label: "Rewrite the copy with researched hashtags only", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    shortsHashtagCheck = {
      id: "youtube.shorts-hashtags",
      version: 1,
      title: "YouTube Short carries #Shorts",
      group: "Channel rules",
      appliesTo: { kinds: ALL3, channels: ["youtube"] },
      run(input) {
        if (!isYouTubeShort(input.post)) return pass5("Not a YouTube Short.");
        if (hasShortsTag(input.post.caption)) return pass5();
        return { pass: false, measured: "no #Shorts", limit: "#Shorts in the hashtags", reason: "The YouTube Short has no #Shorts hashtag.", blocker: "channel-or-brand-rule" };
      },
      howToPass: "A YouTube Short's hashtags include #Shorts (it counts toward the 3 to 5).",
      manualFix: "Add #Shorts to the hashtag block and drop the weakest tag if that makes more than 5.",
      ladder: [
        { label: "Add #Shorts to the hashtag block in code (trim to 5, keeping #Shorts)", directives: [{ kind: "text", set: { addShortsTag: true } }], blocker: "channel-or-brand-rule" },
        { label: "Rewrite the copy with #Shorts and researched hashtags", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    BRAND_NAMED_MIN = 1;
    BRAND_NAMED_MAX = 2;
    brandNamedCheck = {
      id: "text.brand-named",
      // v2 (PLAT-927 D1, Rob 12/5): no brandNames configured is NOT measured (fails at approve / publish).
      version: 2,
      title: "Copy names the brand once or twice",
      appliesTo: { kinds: ALL3 },
      run(input) {
        var _a2;
        const names = (((_a2 = input.brand) == null ? void 0 : _a2.brandNames) || []).filter((n2) => String(n2 || "").trim());
        if (!names.length && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No brand names configured yet (checked at Approve)." };
        if (!names.length) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: no brand names (brandNames) are configured for this brand." };
        const n = brandNameCount(input.post, names);
        if (n >= BRAND_NAMED_MIN && n <= BRAND_NAMED_MAX) return pass5();
        return {
          pass: false,
          measured: n,
          limit: `${BRAND_NAMED_MIN}-${BRAND_NAMED_MAX}`,
          reason: n ? `The copy names ${names[0]} ${n} times; the limit is ${BRAND_NAMED_MAX}.` : `The copy never names ${names[0]}; it needs ${BRAND_NAMED_MIN} or ${BRAND_NAMED_MAX} mentions.`,
          blocker: "source-material"
        };
      },
      howToPass: "The hook, body and title together name the brand (or an approved alias) once or twice. Hashtags and links do not count.",
      manualFix: "No manual step (Rob 12/7): the writer rewrites the copy naming the brand once or twice, then writes fresh copy from the brief; after that a system-fix card is filed for the writer (or the brand names in the kit) and the post reruns once the fix ships.",
      ladder: [
        { label: "Rewrite the copy naming the brand once or twice", directives: [{ kind: "text", set: { rewrite: "brand-named" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    PRIMARY_KEYWORD_CHANNELS = ["youtube", "tiktok", "instagram", "facebook"];
    PRIMARY_KEYWORD_WINDOW = 100;
    primaryKeywordCheck = {
      id: "text.primary-keyword",
      // v3 (Rob 12/5 9:48 PM): checks THIS post's researched primaryKeyword (writer), never a brand list.
      // No stored keyword = not measured = fail at approve / publish; the ladder asks the writer to research one.
      version: 3,
      title: "Primary keyword in the first 100 characters",
      appliesTo: { kinds: ALL3, channels: PRIMARY_KEYWORD_CHANNELS },
      run(input) {
        const kw = storedPostKeywords(input.post.aiMeta);
        if (!kw && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No researched keyword yet (checked at Approve)." };
        if (!kw) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: this post has no researched primary keyword (the writer researches one)." };
        if (primaryKeywordsIn(input.post.caption, [kw.primaryKeyword]).length) return pass5();
        return {
          pass: false,
          measured: String(input.post.caption || "").trim().slice(0, PRIMARY_KEYWORD_WINDOW),
          limit: kw.primaryKeyword,
          reason: `The first ${PRIMARY_KEYWORD_WINDOW} characters of the caption do not carry this post's primary keyword ("${kw.primaryKeyword}").`,
          blocker: "source-material"
        };
      },
      howToPass: `The first ${PRIMARY_KEYWORD_WINDOW} characters of the caption or description (not the title) contain this post's primary keyword (researched by the writer from the topic, media, transcript and the brand's niche), word for word, in plain words.`,
      manualFix: "No manual step (Rob 12/7): the writer researches the keyword and rewrites the opening with it, then writes fresh copy around a fresh keyword; after that a system-fix card is filed for the keyword research or the writer and the post reruns once the fix ships.",
      ladder: [
        { label: "Writer researches a primary keyword and rewrites the opening with it", directives: [{ kind: "text", set: { rewrite: "keyword-research" } }], blocker: "missing-generator-option" },
        { label: "Writer researches a fresh keyword and writes fresh copy opening with it", directives: [{ kind: "text", set: { rewrite: "keyword-research-fresh" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    internalJargonCheck = {
      id: "text.internal-jargon",
      // v2 (PLAT-927 QA E): a brand whose live kit has no banned phrases is not measured (fails at approve).
      version: 2,
      title: "No internal jargon",
      appliesTo: { kinds: ALL3 },
      run(input) {
        var _a2, _b;
        const phrases = (_a2 = input.brand) == null ? void 0 : _a2.bannedPhrases;
        if (!(phrases == null ? void 0 : phrases.length) && input.stage !== "draft" && (((_b = input.brand) == null ? void 0 : _b.kitMissing) || []).includes("bannedPhrases")) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: this brand's live kit lists no banned phrases (generation.bannedPhrases)." };
        if (!(phrases == null ? void 0 : phrases.length)) return pass5("No internal phrases listed for this brand.");
        const hits = findBannedPhrases([input.post.caption, input.post.title].filter(Boolean).join("\n"), phrases);
        if (!hits.length) return pass5();
        return { pass: false, measured: hits.join(", "), limit: "none", reason: `Internal phrase${hits.length > 1 ? "s" : ""} in the copy: ${hits.map((h) => `"${h}"`).join(", ")}.`, blocker: "channel-or-brand-rule" };
      },
      howToPass: "None of the brand's internal phrases (the kit's banned phrases) appear in the caption or title.",
      manualFix: "Say what the reader gets in plain words instead of the internal name.",
      ladder: [
        { label: "Rewrite the copy without the internal phrases (named to the writer)", directives: [{ kind: "text", set: { rewrite: "avoid-banned-phrases" } }], blocker: "missing-generator-option" },
        { label: "Drop every sentence that uses an internal phrase", directives: [{ kind: "text", set: { dropBannedPhraseSentences: true } }], blocker: "source-material" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    duplicateLinkCheck = {
      id: "text.duplicate-link",
      version: 1,
      title: "Each link once",
      appliesTo: { kinds: ALL3 },
      run(input) {
        const dups = duplicateLinks(input.post.caption);
        if (!dups.length) return pass5();
        return { pass: false, measured: dups.join(" "), limit: "each URL once", reason: `The caption repeats ${dups.length > 1 ? "links" : "a link"}: ${dups.join(", ")}.`, blocker: "source-material" };
      },
      howToPass: "No URL appears more than once in the caption.",
      manualFix: "Delete the second copy of the link.",
      ladder: [
        { label: "Remove the repeated link in code", directives: [{ kind: "text", set: { dedupeLinks: true } }], blocker: "source-material" },
        { label: "Rewrite the copy with one link", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    bulletsOnLinesCheck = {
      id: "text.bullets-on-lines",
      version: 1,
      title: "Each bullet on its own line",
      appliesTo: { kinds: ALL3 },
      run(input) {
        const n = inlineBullets(input.post.caption);
        if (!n) return pass5();
        return { pass: false, measured: n, limit: 0, reason: `${n} bullet${n === 1 ? "" : "s"} ("\u2022") run on inside a line instead of starting their own line.`, blocker: "source-material" };
      },
      howToPass: 'When the caption uses "\u2022" bullets, each bullet starts its own line.',
      manualFix: 'Put a line break before each "\u2022".',
      ladder: [
        { label: "Put each bullet on its own line in code", directives: [{ kind: "text", set: { bulletsOnLines: true } }], blocker: "source-material" },
        { label: "Rewrite the copy with one bullet per line", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    YOUTUBE_DESCRIPTION_MIN_WORDS = 200;
    YOUTUBE_LONG_MIN_TAGS = 10;
    YOUTUBE_LONG_MIN_SECONDS = 60;
    CHAPTER_LINE = /^\s*(\d{1,2}:)?\d{1,2}:\d{2}\s+\S/;
    youtubeDescriptionCheck = {
      id: "youtube.description-length",
      // v2 (PLAT-927 D1): unknown length is not measured (fails); the 10-tag minimum fails with no tags stored.
      version: 2,
      title: "Long-form YouTube description, chapters and tags",
      group: "Channel rules",
      appliesTo: { kinds: ["video"], channels: ["youtube"] },
      run(input) {
        if (!String(input.post.videoUrl || "").trim()) return pass5("No video.");
        if (socialPostIsShort(input.post)) return pass5("A Short (exempt).");
        const seconds = videoSecondsOf(input);
        if (seconds === null && input.stage === "draft") return { pass: true, notApplicable: true, reason: "Video length not known yet (checked at Approve)." };
        if (seconds === null) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: the video length is unknown." };
        if (seconds < YOUTUBE_LONG_MIN_SECONDS) return pass5(`Under ${YOUTUBE_LONG_MIN_SECONDS} s.`);
        const words2 = descriptionWords(input.post.caption);
        const problems = [];
        if (words2 < YOUTUBE_DESCRIPTION_MIN_WORDS) problems.push(`the description is ${words2} words, minimum ${YOUTUBE_DESCRIPTION_MIN_WORDS}`);
        if (!hasChapterLines(input.post.caption)) problems.push("the description has no chapter lines (3 or more timestamps from 0:00)");
        const tags = storedTags(input.post);
        if (tags && tags.length < YOUTUBE_LONG_MIN_TAGS || !tags && input.stage !== "draft") problems.push(`${tags ? tags.length : "no"} tags stored, minimum ${YOUTUBE_LONG_MIN_TAGS}`);
        if (!problems.length) return pass5();
        return {
          pass: false,
          measured: `${words2} words${hasChapterLines(input.post.caption) ? ", chapters" : ", no chapters"}${tags ? `, ${tags.length} tags` : ""}`,
          limit: `${YOUTUBE_DESCRIPTION_MIN_WORDS} words, chapters, ${YOUTUBE_LONG_MIN_TAGS} tags`,
          reason: `Long-form YouTube video: ${problems.join("; ")}.`,
          blocker: "source-material"
        };
      },
      howToPass: `A long-form YouTube video (not a Short, ${YOUTUBE_LONG_MIN_SECONDS} s or more) has a description of ${YOUTUBE_DESCRIPTION_MIN_WORDS} words or more with chapter lines (timestamps from 0:00), and ${YOUTUBE_LONG_MIN_TAGS} or more stored tags (none stored fails). Shorts are exempt.`,
      manualFix: "No manual step (Rob 12/7): chapter lines are added in code and the writer expands the description from the script; after that a system-fix card is filed for the description writer and the post reruns once the fix ships.",
      ladder: [
        { label: "Add chapter lines from the video script in code", directives: [{ kind: "text", set: { addChapters: true } }], blocker: "source-material" },
        { label: "Rewrite the description to 200+ words from the script", directives: [{ kind: "text", set: { rewrite: "youtube-description" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    SEO_PREFLIGHT_CHECKS = [
      hashtagCountCheck,
      hashtagBannedCheck,
      hashtagCompoundCheck,
      shortsHashtagCheck,
      brandNamedCheck,
      primaryKeywordCheck,
      internalJargonCheck,
      duplicateLinkCheck,
      bulletsOnLinesCheck,
      youtubeDescriptionCheck
    ];
  }
});

// src/feed-reuse.ts
function channelKey(channel) {
  const c = String(channel || "").trim().toLowerCase();
  return socialChannelOf(c) || c;
}
function feedReuseRule(channel, opts = {}) {
  var _a2, _b, _c, _d;
  const ch = channelKey(channel);
  const noEmoji = ((_a2 = opts.noEmojiChannels) != null ? _a2 : DEFAULT_NO_EMOJI_CHANNELS).map(channelKey);
  const known = SOCIAL_CHANNEL_RULES[ch];
  const target = known ? conformTargetFor({ channel: ch, format: "feed", kind: "image", linkUrl: (_b = opts.linkUrl) != null ? _b : null, env: opts.env }) : null;
  const size = target && target.ok && target.target ? { width: target.target.width, height: target.target.height, label: target.target.label } : null;
  return {
    channel: ch,
    label: (known == null ? void 0 : known.label) || (ch === "x" || ch === "twitter" ? "X" : ch),
    emoji: !noEmoji.includes(ch),
    maxHashtags: (_c = MAX_TAGS[ch]) != null ? _c : SOCIAL_HASHTAGS_MAX,
    maxChars: ch === "x" || ch === "twitter" ? X_MAX_CHARS : (_d = known == null ? void 0 : known.captionMax) != null ? _d : 2200,
    link: LINK_MODE[ch] || "inline",
    size
  };
}
function isTagLine(line) {
  const t = line.trim();
  return Boolean(t) && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(t);
}
function cutProse(text3, max) {
  if (text3.length <= max) return text3;
  const head2 = text3.slice(0, Math.max(0, max - 1));
  const sentence = Math.max(head2.lastIndexOf(". "), head2.lastIndexOf("! "), head2.lastIndexOf("? "), head2.lastIndexOf("\n"));
  if (sentence > max * 0.5) return head2.slice(0, sentence + 1).trim();
  const word = head2.lastIndexOf(" ");
  return `${head2.slice(0, word > 0 ? word : head2.length).trim()}\u2026`;
}
function adaptFeedCopy(text3, channel, opts = {}) {
  const rule = feedReuseRule(channel, opts);
  const changes = [];
  let out = String(text3 || "").replace(/\r\n/g, "\n").trim();
  if (!rule.emoji && findEmoji(out).length) {
    out = stripEmoji(out);
    changes.push("emoji removed");
  }
  const urls = out.match(URL_RE2) || [];
  if (rule.link === "bio") {
    if (urls.length) {
      out = out.replace(URL_RE2, "").replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ");
      changes.push("link moved to bio");
    }
    if ((urls.length || opts.linkUrl) && !/link in (our |the )?bio/i.test(out)) {
      const lines = out.split("\n");
      const tagAt = lines.length && isTagLine(lines[lines.length - 1]) ? lines.length - 1 : lines.length;
      lines.splice(tagAt, 0, "Link in bio.");
      out = lines.join("\n");
    }
  } else if (rule.link === "button" && urls.length && opts.linkUrl) {
    out = out.replace(URL_RE2, "").replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ");
    changes.push("link moved to the button");
  }
  if (rule.maxHashtags === 0) {
    const before = hashtagsIn(out).length;
    out = stripGbpHashtags(out, "google_business").replace(/(^|\n)[ \t]*[#＃][\p{L}\p{N}_]+[ \t]*(?=\n|$)/gu, "$1");
    if (before) changes.push("hashtags removed");
  } else {
    const deduped = dedupeHashtags(out);
    if (deduped !== out) changes.push("hashtags deduped");
    out = deduped;
    const lines = out.split("\n");
    const last = lines.length - 1;
    if (last >= 0 && isTagLine(lines[last])) {
      const inline = hashtagsIn(lines.slice(0, last).join("\n")).length;
      const block2 = hashtagsIn(lines[last]);
      const keep = Math.max(0, rule.maxHashtags - inline);
      if (block2.length > keep) {
        changes.push(`hashtags ${inline + block2.length} to ${inline + keep}`);
        lines[last] = block2.slice(0, keep).join(" ");
      }
      out = lines.join("\n");
    }
  }
  out = out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (out.length > rule.maxChars) {
    const lines = out.split("\n");
    const block2 = lines.length > 1 && isTagLine(lines[lines.length - 1]) ? lines.pop() : "";
    const room = rule.maxChars - (block2 ? block2.length + 2 : 0);
    out = [cutProse(lines.join("\n").trim(), Math.max(20, room)), block2].filter(Boolean).join("\n\n");
    if (out.length > rule.maxChars) out = cutProse(out, rule.maxChars);
    changes.push(`cut to ${rule.maxChars} characters`);
  }
  return { text: out, changes, rule };
}
var LINK_MODE, MAX_TAGS, X_MAX_CHARS, URL_RE2;
var init_feed_reuse = __esm({
  "src/feed-reuse.ts"() {
    "use strict";
    init_dist2();
    init_geo_hashtags();
    init_media_conform();
    init_policy();
    init_content_checks();
    LINK_MODE = { instagram: "bio", google_business: "button" };
    MAX_TAGS = { instagram: SOCIAL_HASHTAGS_MAX, facebook: 3, linkedin: 3, google_business: 0, x: 2, twitter: 2 };
    X_MAX_CHARS = 280;
    URL_RE2 = /https?:\/\/\S+/g;
  }
});

// src/youtube-thumbnail.ts
function mb2(n) {
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
async function loadSharp() {
  var _a2;
  try {
    const mod = await import("sharp");
    return ((_a2 = mod.default) != null ? _a2 : mod) || null;
  } catch (e) {
    return null;
  }
}
function ladderPlan(step2, src) {
  const hd = { width: YOUTUBE_THUMBNAIL_MIN_WIDTH, height: 720 };
  if (step2 === 1) {
    const box = src ? { width: src.width, height: src.height } : { width: 3840, height: 2160 };
    return [85, 78].map((quality) => ({ box, fit: "inside", quality }));
  }
  if (step2 === 2) return [82, 75].map((quality) => ({ box: hd, fit: "cover", quality }));
  return [
    ...[65, 55, 45, 35].map((quality) => ({ box: hd, fit: "cover", quality })),
    ...[50, 35].map((quality) => ({ box: { width: 960, height: 540 }, fit: "cover", quality }))
  ];
}
async function remediateYouTubeThumbnail(input, step2, opts = {}) {
  var _a2, _b, _c;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  if (!sharp) throw new Error("No image encoder (sharp) is available on this host to re-encode the thumbnail.");
  const src = imageSizeFromBytes(bytes);
  const source = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let best = null;
  for (const enc2 of ladderPlan(step2, src)) {
    const out2 = await sharp(source, { failOn: "none" }).rotate().resize({ width: enc2.box.width, height: enc2.box.height, fit: enc2.fit, withoutEnlargement: true, position: "centre" }).jpeg({ quality: enc2.quality, mozjpeg: true }).toBuffer();
    if (!best || out2.byteLength < best.out.byteLength) best = { out: out2, enc: enc2 };
    if (out2.byteLength <= maxBytes) {
      best = { out: out2, enc: enc2 };
      break;
    }
  }
  const { out, enc } = best;
  const size = imageSizeFromBytes(out);
  const width = (_b = size == null ? void 0 : size.width) != null ? _b : src ? Math.min(src.width, enc.box.width) : enc.box.width;
  const height = (_c = size == null ? void 0 : size.height) != null ? _c : src ? Math.min(src.height, enc.box.height) : enc.box.height;
  const fits = out.byteLength <= maxBytes;
  const what = step2 === 1 ? "Re-encoded" : step2 === 2 ? "Resized and re-encoded" : "Aggressively re-encoded";
  const small = width < YOUTUBE_THUMBNAIL_MIN_WIDTH ? ` (under the ${YOUTUBE_THUMBNAIL_MIN_WIDTH} px width YouTube recommends)` : "";
  const note = `${what} the thumbnail: ${mb2(bytes.byteLength)} to ${mb2(out.byteLength)} JPEG, quality ${enc.quality}, ${width}x${height}${small}${fits ? "" : `, still over ${mb2(maxBytes)}`}.`;
  return { bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength), contentType: "image/jpeg", fits, width, height, note };
}
var YOUTUBE_THUMBNAIL_MAX_BYTES, YOUTUBE_THUMBNAIL_MIN_WIDTH;
var init_youtube_thumbnail = __esm({
  "src/youtube-thumbnail.ts"() {
    "use strict";
    init_creative_specs();
    YOUTUBE_THUMBNAIL_MAX_BYTES = 2 * 1024 * 1024;
    YOUTUBE_THUMBNAIL_MIN_WIDTH = 1280;
  }
});

// src/preflight/apply.ts
async function withResearchedContentType(post, research) {
  const stored = storedPostKeywords(post.aiMeta);
  if (!stored || storedContentType(post.aiMeta) || !research) return null;
  const kw = await research(post).catch(() => null);
  if (!(kw == null ? void 0 : kw.contentType)) return null;
  return __spreadProps(__spreadValues({}, post), { aiMeta: withStoredPostKeywords(post.aiMeta, __spreadProps(__spreadValues({}, stored), { contentType: kw.contentType })) });
}
async function fetchThumbnail(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(2e4) });
  if (!res.ok) throw new Error(`Thumbnail could not be read (HTTP ${res.status}).`);
  return new Uint8Array(await res.arrayBuffer());
}
function truncateAtWord(text3, max) {
  const t = String(text3 || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut2 = t.slice(0, max + 1);
  const at = cut2.lastIndexOf(" ");
  const base = (at > max * 0.5 ? cut2.slice(0, at) : t.slice(0, max)).trim();
  return base.replace(/[\s,;:\-–—|/]+$/, "").trim();
}
function youtubeTitleFromCaption(caption, max = 70) {
  var _a2;
  const first = String(caption || "").split("\n").map((l) => l.trim()).find((l) => stripHashtags(l)) || "";
  const line = stripHashtags(first);
  const sentence = ((_a2 = line.match(/^.+?[.!?…](?=\s|$)/u)) == null ? void 0 : _a2[0]) || line;
  return truncateAtWord(sentence, max).replace(/[\s.!?…]+$/u, "").trim();
}
function socialCodeFixBodyProblem(channel, before, after, opts = {}) {
  const ch = socialChannelOf(channel) || channel;
  const rule = SOCIAL_CHANNEL_RULES[ch];
  const label = (rule == null ? void 0 : rule.label) || channel;
  const b = String(before || "");
  const a = String(after || "");
  const tags = (t) => new Set((stripHashtagsOff(t).match(/[#＃][\p{L}\p{N}_]+/gu) || []).map((x) => x.slice(1).toLowerCase()));
  const overMax = Boolean((rule == null ? void 0 : rule.captionMax) && b.length > rule.captionMax);
  if (ch !== "google_business" && !opts.allowSentenceDrops && !overMax) {
    const kept = tags(a);
    const dropped = [...tags(b)].filter((t) => !kept.has(t));
    if (dropped.length) return `The code fix dropped hashtags ${dropped.map((t) => `#${t}`).join(" ")}, and ${label} allows hashtags.`;
  }
  if (a.length >= b.length || opts.allowSentenceDrops) return null;
  const base = ch === "google_business" ? stripHashtags(b) : b;
  const max = rule == null ? void 0 : rule.captionMax;
  if (max && base.length > max) {
    if (a.length >= max - 40) return null;
    return `The code fix cut the body to ${a.length} characters; ${label} only needs it at ${max} or fewer.`;
  }
  if (a === base) return null;
  return `The code fix shortened the body from ${b.length} to ${a.length} characters, and it was within ${label}'s limit${max ? ` of ${max}` : ""}.`;
}
function stripHashtagsOff(text3) {
  return String(text3 || "").split(/(https?:\/\/\S+)/g).filter((part) => !/^https?:\/\//.test(part)).join(" ");
}
function stripHashtags(text3) {
  return String(text3 || "").split(/(https?:\/\/\S+)/g).map((part) => /^https?:\/\//.test(part) ? part : part.replace(/(^|\s)[#＃][\p{L}\p{N}_]+/gu, "$1")).join("").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+\n/g, "\n").trim();
}
function dropBannedSentences(text3) {
  return String(text3 || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => !findBannedPavilionMarketingTerms(s).length).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
function nextFreeDay(post, siblings, startDays, timeZone = "America/New_York", notBefore = Number.NEGATIVE_INFINITY) {
  const t = Date.parse(String(post.scheduledAt || ""));
  if (!Number.isFinite(t)) return null;
  const ch = socialChannelOf(post.channel) || post.channel;
  const rows = siblings.map((s) => __spreadProps(__spreadValues({}, s), { channel: socialChannelOf(s.channel) || s.channel }));
  const taken = socialChannelDaysTaken(rows, { id: post.id, channel: ch }, { timeZone });
  for (let d2 = startDays; d2 < startDays + 60; d2++) {
    const next = t + d2 * 864e5;
    if (next <= notBefore) continue;
    if (!taken.has(socialSlotDayKey(new Date(next), timeZone))) return new Date(next).toISOString();
  }
  return null;
}
function postScriptWords(post) {
  const m = post.aiMeta || {};
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  return countScriptWords(script) || (Number(m.voiceoverWords) > 0 ? Number(m.voiceoverWords) : 0);
}
function revoiceWordBand(d2, post, brand) {
  if (d2.set.wordBand !== "pace") return { min: SHORT_SCRIPT_WORDS.min, max: SHORT_SCRIPT_WORDS.max };
  const t = socialPostScriptWordTarget(post, brand);
  return { min: t.min, max: t.max, targetWps: t.targetWps, source: t.band.source };
}
function postPaceVerdict(input) {
  var _a2, _b, _c;
  const t = (_b = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming) != null ? _b : stampedVideoTiming(input.post);
  if (!t) return null;
  return voicePaceVerdict({ words: t.words, spokenSec: (_c = t.voiceoverSec) != null ? _c : t.durationSec, hookWords: t.hookWords, hookSec: t.hookSec, bodyWords: t.bodyWords, bodySec: t.bodySec, spoken: t.spoken }, socialPostPaceBand(input.post, input.brand));
}
function revoiceRefusal(d2, post, brand, facts) {
  if (d2.kind !== "video" || d2.set.revoice !== "script-out-of-band") return null;
  if (d2.set.wordBand === "pace") {
    const v = postPaceVerdict({ post, brand, facts });
    if (v && v.miss === "slow" && !v.unmeasured) return null;
  }
  const words2 = postScriptWords(post);
  const band = revoiceWordBand(d2, post, brand);
  if (!words2 || words2 < band.min || words2 > band.max) return null;
  return {
    directive: d2,
    reason: `The script is ${words2} words, inside ${band.min} to ${band.max}${band.source ? ` (the ${band.source} word target)` : ""}, so the words are not the problem: no rewrite and no new voice call.`,
    blocker: "source-material"
  };
}
function paceRetimeRefusal(d2, input) {
  if (d2.kind !== "video" || d2.set.paceMiss !== "fast") return null;
  const v = postPaceVerdict(input);
  if (!v || v.miss !== "slow") return null;
  return {
    directive: d2,
    reason: `The voice is too slow (${v.measured} words a second, under ${v.band.min}); re-timing with wider pauses would slow it more. The rewrite step writes the script to the band instead.`,
    blocker: "source-material"
  };
}
function socialDirectiveSupport(d2, hooks = {}, post, input) {
  var _a2;
  const s = d2.set;
  if (post) {
    const refused = revoiceRefusal(d2, post, input == null ? void 0 : input.brand, input == null ? void 0 : input.facts) || paceRetimeRefusal(d2, { post, brand: input == null ? void 0 : input.brand, facts: input == null ? void 0 : input.facts });
    if (refused) return refused;
  }
  if (d2.kind === "video" && (s.retime === "pauses" || s.retime === "slower") && s.regenerate !== "script" && hooks.renderVideo && ((_a2 = hooks.renderCapabilities) == null ? void 0 : _a2.retime) === false) {
    return nohook(d2, "voice re-time (this render cannot re-time a recorded voice)");
  }
  const need = (has, what) => has ? null : nohook(d2, what);
  if (d2.kind === "text" && (s.restoreWriterHook || s.viewerCopy)) return null;
  switch (d2.kind) {
    case "text":
      if (s.titleTruncate === "word" || s.stripHashtags || s.trimToChannelMax || s.dropOffBrandSentences || s.dropBannedSentences || s.restoreBody) return null;
      if (s.dedupeHashtags || s.stripEmoji || s.dropBannedWordSentences || s.dropComingSoonSentences) return null;
      if (s.linkInBio) return null;
      if (s.capHashtags || s.dropBannedHashtags || s.dropCompoundHashtags || s.addShortsTag || s.dropBannedPhraseSentences || s.dedupeLinks || s.bulletsOnLines || s.addChapters) return null;
      if (typeof s.rewrite === "string" && s.rewrite.startsWith("keyword-research") && hooks.researchKeyword) return null;
      return need(hooks.rewriteText, "copy rewrite (Write with limits)");
    case "link":
    case "schedule":
      return null;
    case "post":
      return null;
    case "video":
      if (s.promote || s.reupload) return need(hooks.promoteMedia, s.reupload ? "media re-upload" : "move-to-approved-path");
      if (s.uniqueFile) return need(hooks.copyVideo, "copy-video-to-its-own-file");
      return need(hooks.renderVideo, "Make video");
    case "image":
      if (s.source === "gallery") return need(hooks.pickGalleryImage, "gallery pick");
      if (s.source === "generate") return need(hooks.generateImage, "new image");
      if (s.addCaption) return need(hooks.addCaption, "Add caption");
      if (s.refit) return need(hooks.refitImage, "Refit to platform canvas");
      return null;
    case "publish":
      if (s.hold) return null;
      return need(hooks.readBackPublish, s.readBack === "channel-search" ? "channel search" : "publish read-back");
    case "thumbnail":
      return need(hooks.fixThumbnail || hooks.storeThumbnail, "thumbnail store (storeThumbnail) for the recompress / resize ladder");
    default:
      return null;
  }
}
function formatMediaMisfit(post, format) {
  var _a2;
  const ch = socialChannelOf(post.channel) || post.channel;
  const label = ((_a2 = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _a2.label) || String(post.channel);
  if (VIDEO_FORMATS.has(format)) return "";
  const hasVideo = Boolean(String(post.videoUrl || "").trim()) || (post.imageUrls || []).some((u) => VIDEO_FILE.test(String(u)));
  if (hasVideo) return `The attached video does not fit a ${label} ${format} post (text and an image). Attach an image instead, then run preflight again.`;
  return "";
}
async function applySocialDirectives(input, directives, hooks = {}, opts = {}) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B;
  let post = __spreadProps(__spreadValues({}, input.post), { imageUrls: [...input.post.imageUrls || []] });
  const unsupported = [];
  const applied = [];
  const facts = {};
  const merge = (p) => {
    if (p) post = __spreadProps(__spreadValues(__spreadValues({}, post), p), { imageUrls: p.imageUrls ? [...p.imageUrls] : post.imageUrls });
  };
  const ch = socialChannelOf(post.channel) || post.channel;
  const videoSet = {};
  const videoDirs = [];
  for (const d2 of directives) {
    const s = d2.set;
    if (d2.kind === "text") {
      if (s.restoreWriterHook) {
        const next = withWriterHook(post);
        if (next === null) {
          unsupported.push({ directive: d2, reason: "No usable writer hook is stored (ai_meta.post.hook is empty or a known filler line), or the caption already opens with it.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        applied.push("opening replaced with the writer's stored hook");
      } else if (s.viewerCopy) {
        const r = rewriteCatalogCopy(post.caption, postBrandCapabilities({ brand: input.brand, post }), kitViewerLinesOf(input));
        if (!r.replaced) {
          unsupported.push({ directive: d2, reason: r.missing.length ? `No viewer copy to use: ${r.missing.join("; ")}.` : "No copied catalog sentence in the caption to replace.", blocker: "source-material" });
          continue;
        }
        post.caption = r.text;
        applied.push(`${r.replaced} catalog sentence${r.replaced === 1 ? "" : "s"} replaced with viewer copy`);
      } else if (s.titleTruncate === "word") {
        const max = Number(s.titleMax) || 70;
        if (post.title) {
          post.title = truncateAtWord(post.title, max);
          applied.push("title truncated at a word boundary");
        } else {
          const derived = youtubeTitleFromCaption(post.caption, max);
          if (!derived) {
            unsupported.push({ directive: d2, reason: "The post has no title and no caption sentence to take one from. Add a title.", blocker: "source-material" });
            continue;
          }
          post.title = derived;
          applied.push("title set from the caption's first sentence (caption unchanged)");
        }
      } else if (s.restoreBody) {
        const stored = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
        if (typeof stored !== "string") {
          unsupported.push({ directive: d2, reason: "The desk did not pass the stored body.", blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = stored;
        applied.push("stored body put back");
      } else if (s.linkInBio) {
        const adapted = adaptFeedCopy(post.caption, "instagram", { linkUrl: post.linkUrl || null, env: input.env });
        if (adapted.text === post.caption || !adapted.changes.some((c) => /link/i.test(c))) {
          unsupported.push({ directive: d2, reason: "No link in the caption to move to the bio.", blocker: "source-material" });
          continue;
        }
        post.caption = adapted.text;
        applied.push('link moved to the bio ("Link in bio.")');
      } else if (s.stripHashtags || s.trimToChannelMax) {
        let next = post.caption;
        if (s.stripHashtags && ch === "google_business") next = stripHashtags(next);
        const max = (_b = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _b.captionMax;
        if (s.trimToChannelMax && max && next.length > max) next = truncateAtWord(next, max);
        if (next === post.caption) {
          unsupported.push({
            directive: d2,
            reason: `Nothing to strip or trim: ${((_c = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _c.label) || ch} allows hashtags and the caption is within its limit.`,
            blocker: "channel-or-brand-rule"
          });
          continue;
        }
        const problem = socialCodeFixBodyProblem(ch, post.caption, next);
        if (problem) {
          unsupported.push({ directive: d2, reason: problem, blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = next;
        applied.push(ch === "google_business" && s.stripHashtags ? "hashtags stripped (Google Business)" : `caption trimmed to the ${max}-character limit`);
      } else if (s.dropOffBrandSentences) {
        const rules = { brandKey: (_d = input.brand) == null ? void 0 : _d.brandKey, ownTerms: (_e = input.brand) == null ? void 0 : _e.brandOwnTerms, otherBrands: (_f = input.brand) == null ? void 0 : _f.brandOtherBrands };
        post.caption = dropOffBrandSentences(post.caption, rules);
        facts.sentenceDropApplied = true;
        if (post.title && findOffBrandTerms(post.title, rules).length) post.title = "";
        applied.push("sentences with another brand's terms dropped");
      } else if (s.capHashtags || s.dropBannedHashtags || s.dropCompoundHashtags || s.addShortsTag || s.dedupeLinks || s.bulletsOnLines || s.dropBannedPhraseSentences || s.addChapters) {
        const range = hashtagRangeFor(__spreadProps(__spreadValues({}, input), { post })) || { min: 0, max: 5 };
        let next = post.caption;
        let what = "";
        if (s.capHashtags) {
          next = capHashtags(next, range.max, ["#Shorts"]);
          what = `hashtags deduped and capped at ${range.max}`;
        } else if (s.dropBannedHashtags) {
          const bad = new Set(findBannedHashtags(next).map((t) => t.toLowerCase()));
          next = removeHashtags(next, (t) => bad.has(t.toLowerCase()));
          what = "banned hashtags dropped";
        } else if (s.dropCompoundHashtags) {
          const bad = new Set(findCompoundHashtags(next, (_g = input.brand) == null ? void 0 : _g.brandNames).map((t) => t.toLowerCase()));
          next = removeHashtags(next, (t) => bad.has(t.toLowerCase()));
          what = "compound hashtags dropped";
        } else if (s.addShortsTag) {
          next = addShortsTag(next, range.max || 5);
          what = "#Shorts added";
        } else if (s.dedupeLinks) {
          next = dedupeLinks(next);
          what = "repeated link removed";
        } else if (s.bulletsOnLines) {
          next = bulletsOnLines(next);
          what = "bullets put on their own lines";
        } else if (s.dropBannedPhraseSentences) {
          const phrases = ((_h = input.brand) == null ? void 0 : _h.bannedPhrases) || [];
          const has = (t) => findBannedPhrases(t, phrases).length > 0;
          next = dropSentencesWith(next, has);
          if (post.title && has(post.title)) post.title = "";
          what = "sentences with internal phrases dropped";
        } else if (s.addChapters) {
          const seconds = videoSecondsOf(__spreadProps(__spreadValues({}, input), { post }));
          const block2 = seconds && !hasChapterLines(next) ? chapterBlockFor(post, seconds) : "";
          if (block2) next = `${next.trim()}

${block2}`;
          what = "chapter lines added from the script";
        }
        if (next === post.caption) {
          unsupported.push({ directive: d2, reason: s.addChapters ? "No chapter lines could be made from the video script (no script, or the video is under 60 s)." : "Nothing to change in code for this rule.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        const lost = hashtagsIn(post.caption).some((t) => !hashtagsIn(next).some((n) => n.toLowerCase() === t.toLowerCase()));
        if (s.dropBannedPhraseSentences || lost) facts.sentenceDropApplied = true;
        applied.push(what);
      } else if (s.dedupeHashtags) {
        const next = dedupeHashtags(post.caption);
        if (next === post.caption) {
          unsupported.push({ directive: d2, reason: "No repeated hashtag to remove in code.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        applied.push("repeated hashtags removed (one block kept)");
      } else if (s.stripEmoji) {
        const before = post.caption;
        post.caption = stripEmoji(post.caption);
        if (post.title && findEmoji(post.title).length) post.title = stripEmoji(post.title);
        if (post.caption === before) {
          unsupported.push({ directive: d2, reason: "No emoji to strip in the caption.", blocker: "source-material" });
          continue;
        }
        facts.sentenceDropApplied = true;
        applied.push("emoji stripped");
      } else if (s.dropBannedWordSentences) {
        const words2 = ((_i = input.brand) == null ? void 0 : _i.bannedWords) || [];
        const has = (t) => findBannedWords(t, words2).length > 0;
        post.caption = dropSentencesWith(post.caption, has);
        if (post.title && has(post.title)) post.title = "";
        facts.sentenceDropApplied = true;
        applied.push("sentences and hashtags with banned words dropped");
      } else if (s.dropComingSoonSentences) {
        const claims = ((_j = input.brand) == null ? void 0 : _j.comingSoonClaims) || [];
        const has = (t) => findComingSoonClaims(t, claims).length > 0;
        post.caption = dropSentencesWith(post.caption, has);
        if (post.title && has(post.title)) post.title = "";
        facts.sentenceDropApplied = true;
        applied.push("sentences promoting coming-soon features dropped");
      } else if (s.dropBannedSentences) {
        post.caption = dropBannedSentences(post.caption);
        facts.sentenceDropApplied = true;
        if (post.title && findBannedPavilionMarketingTerms(post.title).length) post.title = "";
        applied.push("sentences with banned names dropped");
      } else if (typeof s.rewrite === "string" && s.rewrite.startsWith("keyword-research") && hooks.researchKeyword) {
        const fresh = s.rewrite === "keyword-research-fresh";
        let kw = fresh ? null : storedPostKeywords(post.aiMeta);
        if (!kw) {
          kw = await hooks.researchKeyword(post, { fresh });
          if (!kw) {
            unsupported.push({ directive: d2, reason: "Keyword research did not return a keyword (no writer key, or the model gave none).", blocker: "missing-generator-option" });
            continue;
          }
          post = __spreadProps(__spreadValues({}, post), { aiMeta: withStoredPostKeywords(post.aiMeta, kw) });
          applied.push(`primary keyword researched ("${kw.primaryKeyword}")`);
        }
        if (!primaryKeywordsIn(post.caption, [kw.primaryKeyword]).length) {
          let next = hooks.rewriteOpening ? await hooks.rewriteOpening(post, kw.primaryKeyword) : null;
          if (!next && hooks.rewriteText) {
            const r = await hooks.rewriteText(post, { rewrite: s.rewrite, keywords: [kw.primaryKeyword], researchKeyword: false });
            next = r && !("unsupported" in r) && typeof r.caption === "string" && primaryKeywordsIn(r.caption, [kw.primaryKeyword]).length ? r.caption : null;
          }
          if (!next) {
            unsupported.push({ directive: d2, reason: `The opening could not be rewritten to carry the keyword ("${kw.primaryKeyword}").`, blocker: "source-material" });
            continue;
          }
          post = __spreadProps(__spreadValues({}, post), { caption: next });
          applied.push("opening rewritten with the primary keyword");
        }
      } else if (hooks.rewriteText) {
        const text3 = `${post.caption}
${post.title || ""}`;
        const avoidTerms = s.rewrite === "avoid-banned-terms" ? findBannedPavilionMarketingTerms(text3).map((h) => h.term) : s.rewrite === "avoid-banned-words" ? findBannedWords(text3, (_k = input.brand) == null ? void 0 : _k.bannedWords).map((h) => h.term) : s.rewrite === "avoid-banned-phrases" ? findBannedPhrases(text3, (_l = input.brand) == null ? void 0 : _l.bannedPhrases) : s.rewrite === "live-features-only" ? findComingSoonClaims(text3, (_m = input.brand) == null ? void 0 : _m.comingSoonClaims).map((h) => h.feature) : s.rewrite === "brand-fit" || s.rewrite === "brand-fresh" ? findOffBrandTerms(text3, { brandKey: (_n = input.brand) == null ? void 0 : _n.brandKey, ownTerms: (_o = input.brand) == null ? void 0 : _o.brandOwnTerms, otherBrands: (_p = input.brand) == null ? void 0 : _p.brandOtherBrands }).map((h) => h.term) : void 0;
        const rewritten = await hooks.rewriteText(post, __spreadValues({
          field: s.field === "title" ? "title" : s.field === "caption" ? "caption" : void 0,
          titleMax: typeof s.titleMax === "number" ? s.titleMax : void 0,
          titleTemplate: typeof s.titleTemplate === "string" ? s.titleTemplate : void 0,
          rewrite: typeof s.rewrite === "string" ? s.rewrite : void 0,
          avoidTerms
        }, typeof s.rewrite === "string" && s.rewrite.startsWith("keyword-research") ? { keywords: storedPostKeywords(post.aiMeta) ? [storedPostKeywords(post.aiMeta).primaryKeyword] : [], researchKeyword: true } : {}));
        if (rewritten && "unsupported" in rewritten && typeof rewritten.unsupported === "string") {
          unsupported.push({ directive: d2, reason: rewritten.unsupported, blocker: (_q = rewritten.blocker) != null ? _q : "missing-generator-option" });
          continue;
        }
        merge(rewritten);
        applied.push("copy regenerated");
      } else unsupported.push(nohook(d2, "copy rewrite (Write with limits)"));
    } else if (d2.kind === "link") {
      const link = String(post.linkUrl || "").trim();
      if (s.fromCaption) {
        const found = String(post.caption || "").match(/https?:\/\/[^\s<>"']+/g) || [];
        const https = found.find((u) => /^https:\/\//i.test(u));
        if (!found.length || !https && !/^https:\/\//i.test(link)) {
          unsupported.push({ directive: d2, reason: found.length ? "The caption link is not https, so it cannot be the button link." : "No link in the caption to move to the button.", blocker: "source-material" });
          continue;
        }
        const clean3 = post.caption.replace(/https?:\/\/[^\s<>"']+/g, "").replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ").replace(/\n{3,}/g, "\n\n").trim();
        post.caption = clean3;
        if (https && !/^https:\/\//i.test(link)) post.linkUrl = https;
        applied.push("link moved to the post button");
        continue;
      }
      if (s.drop) {
        post.linkUrl = "";
        applied.push("link dropped");
        continue;
      }
      let target = link;
      if (s.replace === "brand-home") {
        if (!((_r = input.brand) == null ? void 0 : _r.homeUrl)) {
          unsupported.push({ directive: d2, reason: "No brand home page is set for this desk.", blocker: "missing-asset" });
          continue;
        }
        target = input.brand.homeUrl;
      }
      if (s.addUtm && target) {
        target = withSocialUtm(target, { channel: ch, campaign: ((_s = input.brand) == null ? void 0 : _s.utmCampaign) || "staff", content: post.id });
      }
      post.linkUrl = target;
      applied.push("link tagged");
    } else if (d2.kind === "schedule") {
      const tz = ((_t = input.brand) == null ? void 0 : _t.timeZone) || "America/New_York";
      if (s.clear) {
        post.scheduledAt = null;
        applied.push("time cleared");
      } else {
        const at = nextFreeDay(post, input.siblings || [], s.shift === "next-free-week" ? 7 : 1, tz, opts.now);
        if (!at) unsupported.push({ directive: d2, reason: "No free day for this channel in the next 60 days.", blocker: "channel-or-brand-rule" });
        else {
          post.scheduledAt = at;
          applied.push(`moved to ${at.slice(0, 10)}`);
        }
      }
    } else if (d2.kind === "post") {
      if (s.format === "channel-default") {
        if (hooks.conformFormat) {
          const r = await hooks.conformFormat(post);
          if (r && "unsupported" in r && typeof r.unsupported === "string") {
            unsupported.push({ directive: d2, reason: r.unsupported, blocker: (_u = r.blocker) != null ? _u : "missing-asset" });
            continue;
          }
          merge(r);
          applied.push("format converted");
        } else {
          const fmt = (_w = (_v = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _v.formats) == null ? void 0 : _w[0];
          if ((_y = (_x = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _x.formats) == null ? void 0 : _y.includes(post.format)) {
            unsupported.push({ directive: d2, reason: `The post is already in a format ${SOCIAL_CHANNEL_RULES[ch].label} takes, so a format change cannot fix it.`, blocker: "channel-or-brand-rule" });
            continue;
          }
          const misfit = fmt && fmt !== post.format ? formatMediaMisfit(post, fmt) : "";
          if (misfit) unsupported.push({ directive: d2, reason: misfit, blocker: "missing-asset" });
          else if (fmt && fmt !== post.format) {
            post.format = fmt;
            applied.push(`format converted to ${fmt}`);
          } else unsupported.push({ directive: d2, reason: "The post is already in the channel default format.", blocker: "channel-or-brand-rule" });
        }
      } else if (s.systemFix) {
        unsupported.push({ directive: d2, reason: "All automatic fixes are used: a system-fix card is filed for this check (the fix goes into the generator or the check) and the post reruns through the pipeline after it ships. Nothing is held for a person.", blocker: "source-material" });
      } else if (hooks.retarget) merge(await hooks.retarget(post, String(s.retarget || s.hold || "")));
      else unsupported.push({ directive: d2, reason: "This desk has no retarget hook to move the post to another channel (a channel or brand rule).", blocker: "channel-or-brand-rule" });
    } else if (d2.kind === "video") {
      if (s.promote || s.reupload) {
        if (hooks.promoteMedia) merge(await hooks.promoteMedia(post, s.reupload ? "reupload" : "approved"));
        else unsupported.push(nohook(d2, s.reupload ? "media re-upload" : "move-to-approved-path"));
      } else if (s.uniqueFile) {
        if (hooks.copyVideo) merge(await hooks.copyVideo(post));
        else unsupported.push(nohook(d2, "copy-video-to-its-own-file"));
      } else {
        const refused = revoiceRefusal(d2, post, input.brand, input.facts) || paceRetimeRefusal(d2, { post, brand: input.brand, facts: input.facts });
        if (refused) {
          unsupported.push(refused);
          continue;
        }
        if ((s.retime === "pauses" || s.retime === "slower") && s.regenerate !== "script" && hooks.renderVideo && ((_z = hooks.renderCapabilities) == null ? void 0 : _z.retime) === false) {
          unsupported.push(nohook(d2, "voice re-time (this render cannot re-time a recorded voice)"));
          continue;
        }
        Object.assign(videoSet, s);
        videoDirs.push(d2);
      }
    } else if (d2.kind === "image") {
      if (s.source === "gallery") {
        if (hooks.pickGalleryImage) merge(await hooks.pickGalleryImage(post, { exactSize: s.exactSize === true, avoid: typeof s.avoid === "string" ? s.avoid : void 0 }));
        else unsupported.push(nohook(d2, "gallery pick"));
      } else if (s.source === "generate") {
        if (hooks.generateImage) merge(await hooks.generateImage(post, { exactSize: s.exactSize === true, addCaption: s.addCaption === true }));
        else unsupported.push({ directive: d2, reason: "Generating a new image is off for this desk.", blocker: "missing-generator-option" });
      } else if (s.addCaption) {
        if (s.refit && hooks.refitImage) merge(await hooks.refitImage(post, "canvas"));
        if (hooks.addCaption) merge(await hooks.addCaption(post, { refit: s.refit === "canvas" }));
        else unsupported.push(nohook(d2, "Add caption"));
      } else if (s.refit) {
        if (hooks.refitImage) merge(await hooks.refitImage(post, s.refit === "framed" ? "framed" : "canvas"));
        else unsupported.push(nohook(d2, "Refit to platform canvas"));
      } else if (s.drop === "unconfirmed") {
        unsupported.push({ directive: d2, reason: "A person confirms the suggested image or picks one from the gallery (Confirm or Gallery on the post).", blocker: "missing-asset" });
      } else unsupported.push(nohook(d2, `image ${JSON.stringify(s)}`));
    } else if (d2.kind === "publish") {
      if (s.hold) {
        unsupported.push({ directive: d2, reason: "Held as Not verified (sending again could post twice); a system-fix card is filed for the read-back and the post reruns after the fix ships.", blocker: "account-or-connection" });
      } else if (hooks.readBackPublish) {
        const patch = await hooks.readBackPublish(post, s.readBack === "channel-search" ? "channel-search" : "platform");
        merge(patch);
        const proof = (_A = patch == null ? void 0 : patch.aiMeta) == null ? void 0 : _A.publishProof;
        if (proof) facts.publishProof = proof;
        applied.push(s.readBack === "channel-search" ? "searched the channel for the post" : "read the post back from the platform");
      } else unsupported.push(nohook(d2, s.readBack === "channel-search" ? "channel search" : "publish read-back"));
    } else if (d2.kind === "thumbnail") {
      const step2 = [1, 2, 3].includes(Number(s.step)) ? Number(s.step) : null;
      const thumbUrl = typeof ((_B = post.aiMeta) == null ? void 0 : _B.thumbnailUrl) === "string" ? String(post.aiMeta.thumbnailUrl) : "";
      if (hooks.fixThumbnail) {
        merge(
          await hooks.fixThumbnail(post, {
            step: step2 != null ? step2 : void 0,
            quality: typeof s.quality === "number" ? s.quality : void 0,
            resize: typeof s.resize === "string" ? s.resize : void 0,
            source: typeof s.source === "string" ? s.source : void 0,
            aggressive: s.aggressive === true
          })
        );
        applied.push(`thumbnail fixed by the desk (step ${step2 != null ? step2 : "?"})`);
      } else if (!hooks.storeThumbnail || !step2) {
        unsupported.push(nohook(d2, "thumbnail store (storeThumbnail) for the recompress / resize ladder"));
      } else if (!thumbUrl) {
        unsupported.push({ directive: d2, reason: "The post has no thumbnail URL to re-encode.", blocker: "missing-asset" });
      } else {
        const src = hooks.loadThumbnail ? await hooks.loadThumbnail(post, thumbUrl) : await fetchThumbnail(thumbUrl);
        let out;
        try {
          out = await remediateYouTubeThumbnail(src, step2, { sharp: hooks.thumbnailEncoder });
        } catch (err) {
          unsupported.push({ directive: d2, reason: err instanceof Error ? err.message : "Thumbnail re-encode failed.", blocker: "missing-generator-option" });
          continue;
        }
        merge(await hooks.storeThumbnail(post, { bytes: out.bytes, contentType: out.contentType, note: out.note }));
        facts.thumbnailBytes = out.bytes.byteLength;
        applied.push(out.note);
      }
    }
  }
  if (videoDirs.length) {
    if (!hooks.renderVideo) {
      for (const d2 of videoDirs) unsupported.push(nohook(d2, "Make video"));
    } else {
      const motion = {};
      if (typeof videoSet.supersample === "number") motion.supersample = videoSet.supersample;
      if (videoSet.kenBurns === "off") motion.mode = "gentle";
      if (videoSet.motion === "static") motion.mode = "static";
      const scriptMode = String(videoSet.script || "");
      const modes = ["lengthen", "more-scenes", "fresh-angle", "pauses"];
      const mode = modes.find((m) => m === scriptMode);
      const paceDir = videoDirs.find((d2) => d2.set.wordBand === "pace" && d2.set.regenerate === "script");
      const paceBand = paceDir ? revoiceWordBand(paceDir, post, input.brand) : null;
      const script = mode ? paceBand ? { mode, minWords: paceBand.min, maxWords: paceBand.max } : { mode, minWords: Number(videoSet.minWords) || 70, maxWords: Number(videoSet.maxWords) || 110 } : void 0;
      merge(
        await hooks.renderVideo(post, __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
          motion: Object.keys(motion).length ? motion : void 0,
          seed: videoSet.seed ? `${post.id}:${Date.now()}` : void 0,
          freshScript: videoSet.regenerate === "script"
        }, script ? { script } : {}), videoSet.voiceSpeed === "natural" ? { voiceSpeed: "natural" } : {}), videoSet.scenes === "fewer" || videoSet.scenes === "more" ? { scenes: videoSet.scenes } : {}), (videoSet.retime === "pauses" || videoSet.retime === "slower") && videoSet.regenerate !== "script" ? { retime: videoSet.retime } : {}), videoSet.reuseVoice === "recorded" && videoSet.regenerate !== "script" ? { reuseVoice: "recorded" } : {}), (paceBand == null ? void 0 : paceBand.targetWps) ? { paceTarget: { targetWps: paceBand.targetWps, band: paceBand.source || "" } } : {}))
      );
      applied.push("video made again");
    }
  }
  return { post, unsupported, applied, facts: Object.keys(facts).length ? facts : void 0 };
}
var VIDEO_FILE, VIDEO_FORMATS, nohook;
var init_apply = __esm({
  "src/preflight/apply.ts"() {
    "use strict";
    init_seo_checks();
    init_dist2();
    init_feed_reuse();
    init_media_conform();
    init_content_checks();
    init_marketing_ban_source();
    init_brand_fit();
    init_policy();
    init_youtube_thumbnail();
    init_shorts_pace();
    init_pace_checks();
    init_content_checks();
    init_seo_checks();
    VIDEO_FILE = /\.(mp4|mov|m4v|webm)(\?|#|$)/i;
    VIDEO_FORMATS = /* @__PURE__ */ new Set(["video", "short", "reel", "story"]);
    nohook = (directive, what) => ({
      directive,
      reason: `This desk has no ${what} option wired for preflight retries.`,
      blocker: "missing-generator-option"
    });
  }
});

// src/video-shake-policy.ts
function videoShakeMessage(shake) {
  return `Video looks shaky (frame jitter ${shake.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX}). Generate the video again.`;
}
function videoShakeFor(aiMeta, videoUrl) {
  const raw = aiMeta && typeof aiMeta === "object" ? aiMeta.videoShake : null;
  if (!raw || typeof raw !== "object") return null;
  const s = raw;
  if (typeof s.score !== "number" || !Number.isFinite(s.score)) return null;
  const url = String(videoUrl || "").trim();
  if (!url || String(s.videoUrl || "") !== url) return null;
  return {
    method: "frame-shift-v1",
    score: s.score,
    p95: typeof s.p95 === "number" ? s.p95 : s.score,
    pairs: typeof s.pairs === "number" ? s.pairs : 0,
    shaky: s.score > VIDEO_SHAKE_MAX_PX,
    at: typeof s.at === "string" ? s.at : void 0,
    videoUrl: url
  };
}
function rebindVideoFileStampsSql(meta, oldUrlSql, fromParam, toParam) {
  let expr = meta;
  for (const path2 of VIDEO_FILE_BOUND_STAMPS) {
    const p = `'{${path2.join(",")}}'`;
    const read = path2.length === 1 ? `(${expr})->>'${path2[0]}'` : `(${expr})->'${path2[0]}'->>'${path2[1]}'`;
    expr = `(case when coalesce(${read}, '') <> '' and ${read} in (${oldUrlSql}, ${fromParam}) then jsonb_set(${expr}, ${p}, to_jsonb(${toParam}::text)) else ${expr} end)`;
  }
  return expr;
}
var VIDEO_SHAKE_MAX_PX, VIDEO_FILE_BOUND_STAMPS;
var init_video_shake_policy = __esm({
  "src/video-shake-policy.ts"() {
    "use strict";
    VIDEO_SHAKE_MAX_PX = 0.5;
    VIDEO_FILE_BOUND_STAMPS = [["videoShake", "videoUrl"], ["sourceTypeVideoUrl"]];
  }
});

// src/pre-publish.ts
function socialFixFieldFor(message) {
  const m = message.toLowerCase();
  if (m.includes("youtube title") || m === "youtube needs a title.") return "title";
  if (m.includes("thumbnail")) return "thumbnail";
  if (m.includes("publishing is not available")) return "channel";
  if (m.includes("does not support") || m.includes("post as a reel")) return "format";
  if (m.includes("private posts")) return "visibility";
  if (m.includes("not a public https url")) return "media";
  if (m.includes("needs a video") || m.includes("needs an image") || m.includes("take a video") || m.includes("at most") || m.includes("carousel") || m.includes("reel needs") || m.includes("story takes")) {
    return "media";
  }
  return "caption";
}
function socialHoldReason(flags, post) {
  if (!flags.length) return "";
  const parts = flags.map((f) => {
    if (f.message === "YouTube title is over 70 characters.") {
      const n = ((post == null ? void 0 : post.title) || "").replace(/\s+/g, " ").trim().length;
      return `YouTube title is over ${YOUTUBE_TITLE_MAX} characters${n ? ` (${n})` : ""}. Shorten the title.`;
    }
    return f.message;
  });
  return `Held: ${parts.join(" ")}`;
}
function prePublishCheck(post, opts = {}) {
  var _a2, _b, _c;
  const stage = (_a2 = opts.stage) != null ? _a2 : "publish";
  const link = ((_b = post.linkUrl) == null ? void 0 : _b.trim()) || "";
  let flags = validateSocialPost(post).map((message) => ({
    field: link && message === `${post.linkUrl} is not a public https URL.` ? "link" : socialFixFieldFor(message),
    message
  }));
  if (stage !== "publish") flags = flags.filter((f) => !MEDIA_FIELDS.includes(f.field));
  if (post.videoUrl && ((_c = post.videoShake) == null ? void 0 : _c.shaky)) flags.push({ field: "media", message: videoShakeMessage(post.videoShake) });
  if (post.imageOverlay === false && isTextImagePost(post)) flags.push({ field: "media", message: IMAGE_OVERLAY_MESSAGE });
  if (post.stillProblem && isTextImagePost(post)) flags.push({ field: "media", message: post.stillProblem });
  if (post.channel === "google_business") {
    const gbp = gbpSendText(post.caption);
    if (!gbp.ok) flags.push({ field: "caption", message: gbpHashtagMessage(gbp.tags) });
  }
  return { ok: flags.length === 0, flags, reason: socialHoldReason(flags, post) };
}
function captionTitleLine(caption) {
  return caption.split("\n").map((l) => l.trim()).find(Boolean) || "";
}
var MEDIA_FIELDS, _a, YOUTUBE_PLATFORM_TITLE_MAX;
var init_pre_publish = __esm({
  "src/pre-publish.ts"() {
    "use strict";
    init_policy();
    init_geo_hashtags();
    init_image_overlay();
    init_video_shake_policy();
    MEDIA_FIELDS = ["media", "thumbnail"];
    YOUTUBE_PLATFORM_TITLE_MAX = (_a = SOCIAL_CHANNEL_RULES.youtube.titleMax) != null ? _a : 100;
  }
});

// src/render-version.ts
function currentSocialRenderVersion(env = envOf()) {
  const n = Number(env.SOCIAL_VIDEO_RENDER_VERSION);
  return Number.isInteger(n) && n > 0 ? n : SOCIAL_VIDEO_RENDER_VERSION;
}
function cutoffMs(env) {
  const t = Date.parse(String(env.SOCIAL_VIDEO_RENDER_CUTOFF || SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF));
  return Number.isFinite(t) ? t : Date.parse(SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF);
}
function renderedByDesk(meta) {
  return Boolean(meta && (meta.videoCompositor || meta.videoGeneratedAt || meta.videoRenderVersion != null || meta.videoBeatManifest));
}
function socialRenderVersionOf(meta, env = envOf()) {
  const v = Number(meta == null ? void 0 : meta.videoRenderVersion);
  if (Number.isInteger(v) && v > 0) return v;
  const at = Date.parse(String((meta == null ? void 0 : meta.videoGeneratedAt) || ""));
  if (Number.isFinite(at)) return at >= cutoffMs(env) ? 2 : 1;
  return 1;
}
function socialVideoRenderOutdated(post, env = envOf()) {
  if (!(post == null ? void 0 : post.videoUrl)) return false;
  const meta = post.aiMeta && typeof post.aiMeta === "object" ? post.aiMeta : {};
  if (!renderedByDesk(meta)) return false;
  return socialRenderVersionOf(meta, env) < currentSocialRenderVersion(env);
}
var SOCIAL_VIDEO_RENDER_VERSION, SOCIAL_PACKAGE_VERSION, SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF, envOf;
var init_render_version = __esm({
  "src/render-version.ts"() {
    "use strict";
    SOCIAL_VIDEO_RENDER_VERSION = 3;
    SOCIAL_PACKAGE_VERSION = "1.5.122";
    SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF = "2026-11-29T23:22:27.000Z";
    envOf = () => typeof process !== "undefined" && process.env ? process.env : {};
  }
});

// src/video/retention.ts
function videoObjectKey(url) {
  const raw = String(url || "").trim();
  if (!raw) return null;
  let path2 = raw;
  try {
    path2 = decodeURIComponent(new URL(raw).pathname);
  } catch (e) {
    try {
      path2 = decodeURIComponent(raw);
    } catch (e2) {
      path2 = raw;
    }
  }
  const at = path2.indexOf("staff-video/");
  if (at < 0) return null;
  const key = path2.slice(at).split("?")[0];
  if (key.includes("..")) return null;
  if (!/^staff-video\/(unapproved|approved)\/[a-zA-Z0-9._/-]+$/.test(key)) return null;
  return key;
}
var UNAPPROVED_VIDEO_PREFIX, UNAPPROVED_VIDEO_RETENTION_MS;
var init_retention = __esm({
  "src/video/retention.ts"() {
    "use strict";
    UNAPPROVED_VIDEO_PREFIX = "staff-video/unapproved/";
    UNAPPROVED_VIDEO_RETENTION_MS = 14 * 24 * 60 * 60 * 1e3;
  }
});

// src/preflight/source-types.ts
function socialPostSource(post) {
  const m = post.aiMeta || {};
  if (!String(post.videoUrl || "").trim()) return "render";
  if (m.sourceType === "owner-upload" || String(m.videoOrigin || "") === "upload") return "owner-upload";
  if (m.sourceType === "platform-render" && sourceStampBoundTo(m.sourceTypeVideoUrl, post.videoUrl)) return "platform-render";
  return "render";
}
function sourceStampBoundTo(stampedUrl, videoUrl) {
  const a = sameMedia(stampedUrl);
  return Boolean(a) && a === sameMedia(videoUrl);
}
function socialSourceLabel(source) {
  return LABEL[source] || String(source || "unknown source").replace(/-/g, " ");
}
var RENDER_SOURCES, AF_RENDER_SOURCES, LABEL, sameMedia, socialPreflightSource;
var init_source_types = __esm({
  "src/preflight/source-types.ts"() {
    "use strict";
    RENDER_SOURCES = ["render", "platform-render"];
    AF_RENDER_SOURCES = ["render", "platform-render"];
    LABEL = {
      render: "brand render",
      "platform-render": "platform render (the shared renderer; its render stamps are checked like a brand render, size and A/V sync are measured on the file)",
      "owner-upload": "owner upload (a finished video the owner uploaded; nothing was rendered, so there is no render mark to read)"
    };
    sameMedia = (u) => String(u || "").trim().replace("/staff-video/unapproved/", "/staff-video/approved/").replace(/([/=])staff-video%2Funapproved%2F/i, "$1staff-video%2Fapproved%2F");
    socialPreflightSource = (input) => socialPostSource(input.post);
  }
});

// src/preflight/af-video-checks.ts
function afVideoStandardScope(input) {
  if (input.stage !== "approve") return "Checked at Approve only; publish checks the official hard caps.";
  if (!String(input.post.videoUrl || "").trim()) return "No video.";
  if (ALREADY_SCHEDULED.includes(String(input.post.status || "").toLowerCase())) return "Already scheduled; the AF video standard applies to new drafts.";
  if (!socialPostIsShort(input.post)) return "Not a Short.";
  return null;
}
function verdict(r, measured, limit) {
  if (r.ok) return pass6(r.message);
  return { pass: false, measured, limit, reason: r.message, blocker: "source-material" };
}
function scoped(input, run2) {
  const out = afVideoStandardScope(input);
  if (out) return na3(out);
  return run2(metaOf(input));
}
var pass6, skip5, na3, ALREADY_SCHEDULED, metaOf, num, afResolutionCheck, afCaptionsSafeCheck, afFeaturesCheck, afCropUpscaleCheck, afAvSyncCheck, AF_VIDEO_PREFLIGHT_CHECKS;
var init_af_video_checks = __esm({
  "src/preflight/af-video-checks.ts"() {
    "use strict";
    init_dist();
    init_pace_checks();
    init_source_types();
    pass6 = (reason = "OK") => ({ pass: true, reason });
    skip5 = (reason) => ({ pass: true, skipped: true, reason });
    na3 = (reason) => ({ pass: true, notApplicable: true, reason });
    ALREADY_SCHEDULED = ["scheduled", "queued", "published"];
    metaOf = (input) => input.post.aiMeta || {};
    num = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
    afResolutionCheck = {
      id: "video.af-resolution",
      // v2 (PLAT-927 QA): falls back to the measured file when the render stamp is missing.
      version: 2,
      title: `Short is ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height} (AF standard)`,
      appliesTo: { kinds: ["video"] },
      run: (input) => scoped(input, (meta) => {
        var _a2, _b, _c, _d;
        const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
        const w = (_b = num(meta.videoWidth)) != null ? _b : num(file == null ? void 0 : file.width);
        const h = (_c = num(meta.videoHeight)) != null ? _c : num(file == null ? void 0 : file.height);
        if (w == null || h == null) return skip5("Rendered size not stamped and the file could not be measured.");
        const r = checkOutputResolution({ width: w, height: h }, { vertical: true });
        if (!r.ok && ((_d = input.env) == null ? void 0 : _d.SOCIAL_AF_RESOLUTION_GATE) !== "hold") return na3(`${r.message} (waived: SOCIAL_AF_RESOLUTION_GATE is not "hold").`);
        return verdict(r, `${w}x${h}`, `${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}`);
      }),
      howToPass: `The Short is rendered at exactly ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}, the same as this brand's customer videos.`,
      manualFix: "No manual step (Rob 12/7): the video is made again at 1080x1920, then the file is conformed; after that a system-fix card is filed for the render and the post reruns once the fix ships.",
      ladder: [
        { label: "Make the video again at 1080x1920", directives: [{ kind: "video", set: { rerender: "current", width: 1080, height: 1920 } }], blocker: "missing-generator-option" },
        { label: "Conform the rendered file to 1080x1920", directives: [{ kind: "video", set: { conform: "1080x1920" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    afCaptionsSafeCheck = {
      id: "video.af-captions-safe",
      version: 1,
      title: "Burned captions clear the platform UI and name bar (AF standard)",
      appliesTo: { kinds: ["video"], sources: AF_RENDER_SOURCES },
      run: (input) => scoped(input, (meta) => {
        if (typeof meta.videoCaptionsBurned !== "boolean") return skip5("Burned captions not stamped.");
        const p = meta.videoCaptionPlacement;
        const placement = p && typeof p.bottomShare === "number" ? { vertical: p.vertical !== false, bottomShare: p.bottomShare } : null;
        const bar = num(meta.videoNameBarShare);
        const r = checkCaptionsSafeZone(__spreadValues({
          captionsOrdered: meta.videoCaptionsBurned,
          captionsApplied: meta.videoCaptionsBurned,
          placement
        }, bar != null ? { nameBarShare: bar } : {}));
        return verdict(r, placement ? placement.bottomShare : "not recorded", AF_PLATFORM_UI_BOTTOM_SHARE);
      }),
      howToPass: `Burned-in captions have their bottom edge at least ${AF_PLATFORM_UI_BOTTOM_SHARE * 100}% up the frame, above the brand name bar, and their placement is recorded by the render.`,
      manualFix: "No manual step (Rob 12/7): the video is made again without burned-in captions, then with captions in the safe zone; after that a system-fix card is filed for the render captions and the post reruns once the fix ships.",
      ladder: [
        { label: "Make the video again without burned-in captions", directives: [{ kind: "video", set: { rerender: "current", burnedCaptions: false } }], blocker: "source-material" },
        { label: "Make the video again with captions in the safe zone", directives: [{ kind: "video", set: { rerender: "current", captionPlacement: "safe-zone" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    afFeaturesCheck = {
      id: "video.af-features",
      version: 1,
      title: "Every ordered video feature was applied (AF standard)",
      appliesTo: { kinds: ["video"], sources: AF_RENDER_SOURCES },
      run: (input) => scoped(input, (meta) => {
        const s = meta.videoFeatureSummary;
        if (!s || typeof s !== "object") return skip5("Feature summary not stamped.");
        const r = checkFeaturesDelivered(s);
        return verdict(r, (s.featuresNotApplied || []).length, 0);
      }),
      howToPass: "Every feature asked for on the video (captions, grade, loudness, ducking) is recorded as applied by the render.",
      manualFix: "No manual step (Rob 12/7): the video is made again with the missing features, then from scratch with the same request; after that a system-fix card is filed for the feature that keeps failing and the post reruns once the fix ships.",
      ladder: [
        { label: "Make the video again with the missing features", directives: [{ kind: "video", set: { rerender: "current", features: "missing" } }], blocker: "source-material" },
        { label: "Make the video again from scratch with the same request", directives: [{ kind: "video", set: { rerender: "fresh" } }], blocker: "source-material" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    afCropUpscaleCheck = {
      id: "video.af-crop-upscale",
      version: 1,
      title: `No crop scaled past ${AF_MAX_UPSCALE_RATIO}x (AF standard)`,
      appliesTo: { kinds: ["video"], sources: AF_RENDER_SOURCES },
      run: (input) => scoped(input, (meta) => {
        if (!Array.isArray(meta.videoCrops)) return skip5("Crops not stamped.");
        const r = checkCropUpscale(meta.videoCrops);
        const worst = r.details.over.reduce((m, o) => Math.max(m, o.fill), 0);
        return verdict(r, worst, AF_MAX_UPSCALE_RATIO);
      }),
      howToPass: `Every cropped part of the frame is scaled ${AF_MAX_UPSCALE_RATIO}x or less to fill its slot, so nothing looks blurry.`,
      manualFix: "No manual step (Rob 12/7): the video is made again with a wider crop, then with padded panels instead of stretching; after that a system-fix card is filed for the source pick or the crop and the post reruns once the fix ships.",
      ladder: [
        { label: "Make the video again with a wider crop", directives: [{ kind: "video", set: { rerender: "current", crop: "wider" } }], blocker: "source-material" },
        { label: "Make the video again with padded panels instead of stretching", directives: [{ kind: "video", set: { rerender: "current", crop: "pad" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    afAvSyncCheck = {
      id: "video.af-av-sync",
      // v2 (PLAT-927 QA): falls back to the measured file when the render stamp is missing.
      version: 2,
      title: `Audio and video end within ${AF_AV_SYNC_TOLERANCE_SEC} s (AF standard)`,
      appliesTo: { kinds: ["video"] },
      run: (input) => scoped(input, (meta) => {
        var _a2, _b;
        const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
        if (!meta.videoStreamDurations && file && !file.hasAudio) return na3("The file has no audio stream (nothing to sync).");
        const d2 = (_b = meta.videoStreamDurations) != null ? _b : file && file.videoStreamSec != null && file.audioStreamSec != null ? { v: file.videoStreamSec, a: file.audioStreamSec } : void 0;
        if (!d2 || typeof d2 !== "object") return skip5("Stream durations not stamped and not measurable from the file.");
        const r = checkAvSync({ v: num(d2.v), a: num(d2.a) });
        return verdict(r, typeof r.details.gap === "number" ? Math.round(r.details.gap * 100) / 100 : 0, AF_AV_SYNC_TOLERANCE_SEC);
      }),
      howToPass: `The audio and video streams of the Short are the same length, within ${AF_AV_SYNC_TOLERANCE_SEC} seconds.`,
      manualFix: "No manual step (Rob 12/7): the video is made again on the same voice, then with the audio trimmed to the video length; after that a system-fix card is filed for the render sync or the script length and the post reruns once the fix ships.",
      ladder: [
        { label: "Make the video again on the same voice", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "source-material" },
        { label: "Make the video again and trim audio to the video length", directives: [{ kind: "video", set: { rerender: "current", audio: "trim-to-video" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
    AF_VIDEO_PREFLIGHT_CHECKS = [afResolutionCheck, afCaptionsSafeCheck, afFeaturesCheck, afCropUpscaleCheck, afAvSyncCheck];
  }
});

// src/preflight/spec-scope.ts
function createdBeforeSpecCutoff(createdAt) {
  const t = Date.parse(String(createdAt || ""));
  return Number.isFinite(t) && t < Date.parse(SOCIAL_SPEC_CUTOFF);
}
function newPostRuleScope(post) {
  if (PAST_APPROVE.includes(String(post.status || "").toLowerCase())) return "Not applicable: already scheduled or published (this rule applies to new posts only).";
  if (createdBeforeSpecCutoff(post.createdAt)) return `Not applicable: legacy post (created before ${SOCIAL_SPEC_CUTOFF_LABEL}); this rule applies to posts created from then on.`;
  return null;
}
function recordPredatesSpecCutoff(recordAt) {
  return createdBeforeSpecCutoff(recordAt);
}
var SOCIAL_SPEC_CUTOFF, SOCIAL_SPEC_CUTOFF_LABEL, PAST_APPROVE, SOCIAL_SPEC_CHECK_IDS;
var init_spec_scope = __esm({
  "src/preflight/spec-scope.ts"() {
    "use strict";
    SOCIAL_SPEC_CUTOFF = "2026-12-07T01:00:00.000Z";
    SOCIAL_SPEC_CUTOFF_LABEL = "Dec 6, 2026 8:00 PM ET";
    PAST_APPROVE = ["scheduled", "queued", "publishing", "published"];
    SOCIAL_SPEC_CHECK_IDS = [
      "text.linkedin-length",
      "media.linkedin-size",
      "text.instagram-link-in-bio",
      "media.instagram-feed-width",
      "media.gbp-aspect-4x3",
      "link.gbp-button",
      "youtube.thumbnail-required"
    ];
  }
});

// src/preflight/spec-checks.ts
function firstImageSize(input) {
  var _a2, _b, _c;
  const url = String(((_a2 = input.post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
  const s = url ? (_c = (_b = input.facts) == null ? void 0 : _b.imageSizes) == null ? void 0 : _c[url] : null;
  return s && s.width > 0 && s.height > 0 ? s : null;
}
var ALL4, pass7, na4, notMeasured, URL_RE3, LINKEDIN_MAX, MISSING_SIZE, linkedinLengthCheck, linkedinSizeCheck, instagramLinkInBioCheck, instagramFeedWidthCheck, gbpAspectCheck, gbpButtonLinkCheck, youtubeThumbnailRequiredCheck, SPEC_PREFLIGHT_CHECKS;
var init_spec_checks = __esm({
  "src/preflight/spec-checks.ts"() {
    "use strict";
    init_dist();
    init_policy();
    init_creative_specs();
    init_spec_scope();
    ALL4 = ["post-text", "image", "video"];
    pass7 = (reason = "OK") => ({ pass: true, reason });
    na4 = (reason) => ({ pass: true, notApplicable: true, reason });
    notMeasured = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
    URL_RE3 = /https?:\/\/[^\s<>"']+/g;
    LINKEDIN_MAX = SOCIAL_CHANNEL_RULES.linkedin.captionMax;
    MISSING_SIZE = "Not measured: the image size could not be read.";
    linkedinLengthCheck = {
      id: "text.linkedin-length",
      version: 1,
      title: `LinkedIn caption within ${LINKEDIN_MAX} characters`,
      group: "Channel rules",
      appliesTo: { kinds: ALL4, channels: ["linkedin"] },
      run(input) {
        const scope = newPostRuleScope(input.post);
        if (scope) return na4(scope);
        const n = String(input.post.caption || "").length;
        if (n <= LINKEDIN_MAX) return pass7(`${n} characters; the limit is ${LINKEDIN_MAX}.`);
        return { pass: false, measured: n, limit: LINKEDIN_MAX, reason: `The LinkedIn caption is ${n} characters; the limit is ${LINKEDIN_MAX}.`, blocker: "channel-or-brand-rule" };
      },
      howToPass: `The LinkedIn caption is ${LINKEDIN_MAX} characters or fewer, hashtags included.`,
      manualFix: "Cut the caption to the limit, ending on a full sentence and keeping the hashtag block.",
      ladder: [
        { label: "Trim the caption to the LinkedIn maximum on a word boundary in code", directives: [{ kind: "text", set: { trimToChannelMax: true } }], blocker: "channel-or-brand-rule" },
        { label: "Rewrite the copy shorter with the channel limit in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief at LinkedIn length", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    linkedinSizeCheck = {
      id: "media.linkedin-size",
      version: 1,
      title: "LinkedIn image is 1080x1080 (1200x627 with a link)",
      group: "Channel rules",
      appliesTo: { kinds: ["image"], channels: ["linkedin"] },
      run(input) {
        var _a2;
        const scope = newPostRuleScope(input.post);
        if (scope) return na4(scope);
        if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na4("No image on this post.");
        const preset = creativePresetFor({ channel: "linkedin", format: input.post.format || "feed", kind: "image", linkUrl: input.post.linkUrl || null, env: input.env });
        if (!preset) return na4("No LinkedIn image preset for this format.");
        const size = firstImageSize(input);
        if (!size) return notMeasured(MISSING_SIZE);
        const ok = [{ width: preset.width, height: preset.height }, ...preset.accept || []].some((s) => s.width === size.width && s.height === size.height);
        if (ok) return pass7(`${size.width}x${size.height}.`);
        return {
          pass: false,
          measured: `${size.width}x${size.height}`,
          limit: `${preset.width}x${preset.height}`,
          reason: `The LinkedIn image is ${size.width}x${size.height}; ${preset.label} is ${preset.width}x${preset.height}.`,
          blocker: "source-material"
        };
      },
      howToPass: "The LinkedIn image is exactly 1080x1080, or 1200x627 when the post carries a link (the link preview size).",
      manualFix: "Use Refit to platform canvas, or pick a gallery image already at the LinkedIn size.",
      ladder: IMAGE_SIZE_LADDER
    };
    instagramLinkInBioCheck = {
      id: "text.instagram-link-in-bio",
      version: 1,
      title: "Instagram caption has no link (Link in bio)",
      group: "Channel rules",
      appliesTo: { kinds: ALL4, channels: ["instagram"] },
      run(input) {
        const scope = newPostRuleScope(input.post);
        if (scope) return na4(scope);
        const urls = String(input.post.caption || "").match(URL_RE3) || [];
        if (!urls.length) return pass7("No link in the caption.");
        return {
          pass: false,
          measured: urls.length,
          limit: 0,
          reason: `The Instagram caption has ${urls.length === 1 ? "a link" : `${urls.length} links`} (${String(urls[0]).slice(0, 60)}); Instagram captions do not click, so the link goes in the bio.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: 'The Instagram caption carries no URL; where a link matters it says "Link in bio."',
      manualFix: 'Delete the URL from the caption and add "Link in bio." before the hashtags.',
      ladder: [
        { label: 'Remove the URL and add "Link in bio." in code', directives: [{ kind: "text", set: { linkInBio: true } }], blocker: "channel-or-brand-rule" },
        { label: 'Rewrite the copy with "Link in bio" instead of a URL', directives: [{ kind: "text", set: { rewrite: "link-in-bio" } }], blocker: "missing-generator-option" },
        { label: "Write fresh copy from the brief with no link", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    instagramFeedWidthCheck = {
      id: "media.instagram-feed-width",
      version: 1,
      title: "Instagram feed image 1440 px wide or less",
      group: "Channel rules",
      appliesTo: { kinds: ["image"], channels: ["instagram"] },
      run(input) {
        var _a2, _b;
        const scope = newPostRuleScope(input.post);
        if (scope) return na4(scope);
        if (String(input.post.format || "feed") === "story") return na4("A story, not a feed image.");
        if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na4("No image on this post.");
        const preset = creativePresetFor({ channel: "instagram", format: input.post.format || "feed", kind: "image", env: input.env });
        const max = (_b = preset == null ? void 0 : preset.caps.maxWidth) != null ? _b : 1440;
        const size = firstImageSize(input);
        if (!size) return notMeasured(MISSING_SIZE);
        if (size.width <= max) return pass7(`${size.width} px wide; the limit is ${max}.`);
        return { pass: false, measured: size.width, limit: max, reason: `The Instagram image is ${size.width} px wide; Instagram feed images take ${max} px at most.`, blocker: "source-material" };
      },
      howToPass: "The Instagram feed image is 1440 px wide or less (the house size is 1080x1350).",
      manualFix: "Use Refit to platform canvas (1080x1350), or pick a gallery image already at that size.",
      ladder: IMAGE_SIZE_LADDER
    };
    gbpAspectCheck = {
      id: "media.gbp-aspect-4x3",
      version: 1,
      title: "Google Business photo is 4:3 (1200x900)",
      group: "Channel rules",
      appliesTo: { kinds: ["image"], channels: ["google_business"] },
      run(input) {
        var _a2;
        const scope = newPostRuleScope(input.post);
        if (scope) return na4(scope);
        if (!gbp4x3Enabled(input.env)) return na4("4:3 is off for this deploy (SOCIAL_GBP_4X3=0); the 1:1 photo rule applies.");
        if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na4("No image on this post.");
        const size = firstImageSize(input);
        if (!size) return notMeasured(MISSING_SIZE);
        const ratio = size.width / size.height;
        if (Math.abs(ratio - 4 / 3) <= 0.01) return pass7(`${size.width}x${size.height} (4:3).`);
        return { pass: false, measured: `${size.width}x${size.height}`, limit: "4:3 (1200x900)", reason: `The Google Business photo is ${size.width}x${size.height} (${ratio.toFixed(2)}:1); the post canvas is 4:3, 1200x900.`, blocker: "source-material" };
      },
      howToPass: "The Google Business photo is 4:3, 1200x900, so it is not letterboxed on the profile.",
      manualFix: "Use Refit to platform canvas (1200x900), or pick a gallery image already at 4:3.",
      ladder: IMAGE_SIZE_LADDER
    };
    gbpButtonLinkCheck = {
      id: "link.gbp-button",
      version: 1,
      title: "Google Business link is on the button, not in the caption",
      group: "Channel rules",
      appliesTo: { kinds: ALL4, channels: ["google_business"] },
      run(input) {
        const scope = newPostRuleScope(input.post);
        if (scope) return na4(scope);
        if (input.stage === "draft") return na4("Checked at Approve (the button link is set with the post).");
        const inline = String(input.post.caption || "").match(URL_RE3) || [];
        const button = String(input.post.linkUrl || "").trim();
        if (inline.length) {
          return { pass: false, measured: inline.length, limit: 0, reason: `The Google Business caption has a link (${String(inline[0]).slice(0, 60)}); the link goes on the post's Learn more button.`, blocker: "channel-or-brand-rule" };
        }
        if (!/^https:\/\//i.test(button)) {
          return { pass: false, measured: button ? "not https" : "none", limit: "https button link", reason: "The Google Business post has no https link for its Learn more button.", blocker: "missing-asset" };
        }
        return pass7("The link is on the Learn more button.");
      },
      howToPass: "The post's link (https) is set, so Google shows it as a Learn more button, and the caption itself has no URL.",
      manualFix: "Move the URL out of the caption into the post link field (https).",
      ladder: [
        { label: "Move the caption URL to the post link (the button) in code", directives: [{ kind: "link", set: { fromCaption: true } }], blocker: "channel-or-brand-rule" },
        { label: "Use the brand's home page as the button link", directives: [{ kind: "link", set: { replace: "brand-home" } }], blocker: "missing-asset" },
        { label: "Rewrite the copy with no URL in it", directives: [{ kind: "text", set: { rewrite: "link-in-button" } }], blocker: "missing-generator-option" }
      ]
    };
    youtubeThumbnailRequiredCheck = {
      id: "youtube.thumbnail-required",
      version: 1,
      title: "YouTube long-form has a custom thumbnail",
      group: "Channel rules",
      appliesTo: { kinds: ["video"], channels: ["youtube"] },
      run(input) {
        var _a2;
        const scope = newPostRuleScope(input.post);
        if (scope) return na4(scope);
        const format = String(input.post.format || "");
        if (format === "short" || format === "reel") return na4("A Short takes no custom thumbnail.");
        const thumb = typeof ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.thumbnailUrl) === "string" ? String(input.post.aiMeta.thumbnailUrl).trim() : "";
        if (/^https:\/\//i.test(thumb)) return pass7("A thumbnail is attached.");
        return { pass: false, measured: thumb ? "not https" : "none", limit: "1 thumbnail (https)", reason: "This YouTube video has no custom thumbnail (long-form needs one, 16:9, 2 MB or less).", blocker: "missing-asset" };
      },
      howToPass: "A long-form YouTube video carries a custom thumbnail: 16:9, ideally 1280x720, JPEG or PNG, 2 MB or less, on a public https URL.",
      manualFix: "Upload a 1280x720 cover as the thumbnail, or pick a frame from the video.",
      ladder: [
        { label: "Cut a cover frame from the video as the thumbnail", directives: [{ kind: "thumbnail", set: { source: "video-frame", resize: "1280x720" } }], blocker: "missing-asset" },
        { label: "Pick a gallery image at 16:9 as the thumbnail", directives: [{ kind: "thumbnail", set: { source: "gallery", resize: "1280x720" } }], blocker: "missing-asset" },
        { label: "Make a new cover from the brand kit at 1280x720", directives: [{ kind: "thumbnail", set: { source: "generate", resize: "1280x720" } }], blocker: "missing-generator-option" }
      ]
    };
    SPEC_PREFLIGHT_CHECKS = [
      linkedinLengthCheck,
      linkedinSizeCheck,
      instagramLinkInBioCheck,
      instagramFeedWidthCheck,
      gbpAspectCheck,
      gbpButtonLinkCheck,
      youtubeThumbnailRequiredCheck
    ];
  }
});

// src/preflight/voice-present.ts
function socialVoicePresence(input) {
  var _a2, _b, _c;
  const meta = input.post.aiMeta || {};
  const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
  if (file && file.hasAudio === false) return { present: false, reason: `The video file has no audio stream (measured with ${file.tool}): there is no voiceover.` };
  const streams = meta.videoStreamDurations;
  if (streams && typeof streams === "object" && "a" in streams && !pos2(streams.a)) return { present: false, reason: "The render stamp records no audio stream on the video: there is no voiceover." };
  const heard = (_b = input.facts) == null ? void 0 : _b.voicePace;
  if (heard && pos2(heard.words)) return { present: true, by: `transcription heard ${heard.words} words` };
  const t = (_c = input.facts) == null ? void 0 : _c.videoTiming;
  if (t && pos2(t.voiceoverSec)) return { present: true, by: `voiceover measured at ${Number(t.voiceoverSec).toFixed(1)}s` };
  if (file == null ? void 0 : file.hasAudio) return { present: null, reason: "The file has an audio stream, but no voice was measured on it (no render voice stamp and no transcription): it may be music only." };
  return { present: null, reason: "No voiceover measured: no render voice stamp, no transcription and no audio stream read from the file." };
}
var pass8, na5, missing2, pos2, voicePresentCheck;
var init_voice_present = __esm({
  "src/preflight/voice-present.ts"() {
    "use strict";
    init_pace_checks();
    init_shorts_pace();
    pass8 = (reason = "OK") => ({ pass: true, reason });
    na5 = (reason) => ({ pass: true, notApplicable: true, reason });
    missing2 = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
    pos2 = (v) => typeof v === "number" && Number.isFinite(v) && v > 0;
    voicePresentCheck = {
      id: "video.voice-present",
      version: 1,
      requireFacts: true,
      title: "Video has a voiceover",
      appliesTo: { kinds: ["video"] },
      run(input) {
        if (!String(input.post.videoUrl || "").trim()) return na5("No video.");
        const v = socialVoicePresence(input);
        if (v.present === true) return pass8(`Voiceover present (${v.by}).`);
        if (v.present === null) return missing2(v.reason);
        return { pass: false, measured: "no voice", limit: "a voiceover", reason: v.reason, blocker: "source-material" };
      },
      howToPass: "The video carries its voiceover, measured on the file or stamped by the render that made it (a voiceover length, or words heard by the transcription). A silent or music-only video never goes out.",
      manualFix: "Make video again: the recorded voice for this script is reused (no new voice call). Rewrite the script only when it is outside the word band.",
      ladder: [
        {
          label: "Make the video again with the recorded voice for this script (the existing audio is reused, no new voice call)",
          directives: [{ kind: "video", set: { rerender: "current", reuseVoice: "recorded", voiceSpeed: "natural" } }],
          blocker: "source-material"
        },
        {
          label: "Re-time the recorded voice to the cut (wider pauses, no new voice call)",
          directives: [{ kind: "video", set: { rerender: "current", reuseVoice: "recorded", retime: "pauses", voiceSpeed: "natural" } }],
          blocker: "source-material"
        },
        {
          label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: rewrite it and voice it once`,
          directives: [{ kind: "video", set: { regenerate: "script", script: "fresh-angle", minWords: 80, maxWords: 100, voiceSpeed: "natural", revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND } }],
          blocker: "source-material"
        }
      ]
    };
  }
});

// src/preflight/duplicate-caption.ts
function normalizeQueuedCaption(caption) {
  return String(caption || "").toLowerCase().replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
}
function duplicateCaptionIds(post, queued) {
  const mine = normalizeQueuedCaption(post.caption);
  if (!mine) return [];
  const ch = chan(post.channel);
  return queued.filter((q) => q.id !== post.id && chan(q.channel) === ch && DUPLICATE_CAPTION_STATUSES.includes(String(q.status || "scheduled").toLowerCase()) && normalizeQueuedCaption(q.caption) === mine).map((q) => q.id);
}
var DUPLICATE_CAPTION_STATUSES, chan, duplicateCaptionCheck;
var init_duplicate_caption = __esm({
  "src/preflight/duplicate-caption.ts"() {
    "use strict";
    init_media_conform();
    DUPLICATE_CAPTION_STATUSES = ["approved", "scheduled", "queued", "publishing"];
    chan = (c) => socialChannelOf(String(c || "")) || String(c || "").toLowerCase();
    duplicateCaptionCheck = {
      id: "text.duplicate-caption",
      version: 1,
      requireFacts: true,
      title: "Caption not already queued on this channel",
      appliesTo: { kinds: ["post-text", "image", "video"] },
      run(input) {
        var _a2;
        const queued = (_a2 = input.facts) == null ? void 0 : _a2.queuedCaptions;
        if (input.stage === "draft") return { pass: true, notApplicable: true, reason: "Checked at Approve and Publish, when the post joins the queue." };
        if (!normalizeQueuedCaption(input.post.caption)) return { pass: true, notApplicable: true, reason: "No caption." };
        if (!queued) return { pass: true, skipped: true, missingFact: true, reason: "The brand's queued captions were not loaded." };
        const dupes = duplicateCaptionIds(input.post, queued);
        if (!dupes.length) return { pass: true, reason: "No other queued post on this channel has this caption." };
        return {
          pass: false,
          measured: dupes.length,
          limit: 0,
          reason: `The same caption is already queued on ${chan(input.post.channel)} for this brand (${dupes.length} post${dupes.length === 1 ? "" : "s"}: ${dupes.slice(0, 5).join(", ")}).`,
          blocker: "source-material"
        };
      },
      howToPass: "The caption differs from every other post this brand has approved or scheduled on the same channel (case, links and spacing ignored).",
      manualFix: "No manual step (Rob 12/7): the writer rewrites the caption from a fresh angle, then again with the brand rules; after that a system-fix card is filed for the writer (repeat angles) and the post reruns once the fix ships.",
      ladder: [
        { label: "Rewrite the caption from a fresh angle (it repeats a queued post)", directives: [{ kind: "text", set: { rewrite: "duplicate-caption" } }], blocker: "source-material" },
        { label: "Rewrite the caption again with the brand rules and a different opening", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
      ]
    };
  }
});

// src/preflight/checks.ts
function channelOf3(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function isVideoPost(post) {
  var _a2;
  return Boolean((_a2 = post.videoUrl) == null ? void 0 : _a2.trim()) || ["video", "short", "reel"].includes(String(post.format));
}
function hasMedia(post) {
  return Boolean(String(post.videoUrl || "").trim()) || (post.imageUrls || []).some((u) => String(u || "").trim());
}
function isFeedFormat(format) {
  const f = String(format || "feed").toLowerCase();
  return f === "feed" || f === "carousel" || f === "";
}
function socialDeclaredMediaKind(post, brand = {}) {
  var _a2;
  if (["video", "short", "reel", "long"].includes(String(post.format || "").toLowerCase())) return "video";
  const ch = channelOf3(post);
  const textOk = (brand.textOnlyChannels || []).map((c) => c.toLowerCase()).includes(ch);
  if (textOk) return "post-text";
  if (((_a2 = post.aiMeta) == null ? void 0 : _a2.needsImage) === true) return "image";
  const required = (brand.imageRequiredChannels || FEED_IMAGE_REQUIRED_CHANNELS).map((c) => c.toLowerCase());
  if (isFeedFormat(post.format) && required.includes(ch)) return "image";
  return "post-text";
}
function socialPreflightKind(post, stage, brand = {}) {
  var _a2;
  if (stage === "draft") return "post-text";
  if (isVideoPost(post)) return "video";
  if ((_a2 = post.imageUrls) == null ? void 0 : _a2.length) return "image";
  if (socialDeclaredMediaKind(post, brand) === "image") return "image";
  return "post-text";
}
function dayIn(iso3, timeZone) {
  const t = Date.parse(iso3);
  if (!Number.isFinite(t)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function asSocialPost(post) {
  const meta = post.aiMeta || {};
  return {
    channel: channelOf3(post),
    format: String(post.format || "feed"),
    caption: String(post.caption || ""),
    title: post.title || void 0,
    linkUrl: post.linkUrl || void 0,
    imageUrls: [...post.imageUrls || []],
    videoUrl: post.videoUrl || void 0,
    thumbnailUrl: typeof meta.thumbnailUrl === "string" ? meta.thumbnailUrl : void 0
  };
}
function youtubeTitleOf(input) {
  var _a2;
  const t = input.post.title || (((_a2 = input.brand) == null ? void 0 : _a2.captionTitle) ? captionTitleLine(input.post.caption) : "");
  return String(t || "").replace(/\s+/g, " ").trim();
}
function isUnapprovedVideoUrl(url) {
  const key = videoObjectKey(url);
  return Boolean(key && key.startsWith(UNAPPROVED_VIDEO_PREFIX));
}
function isMediaContentType(contentType, kind = "any") {
  const t = String(contentType || "").split(";")[0].trim().toLowerCase();
  if (!t) return false;
  if (kind === "image") return t.startsWith("image/");
  if (kind === "video") return t.startsWith("video/") || t === "application/octet-stream";
  return t.startsWith("image/") || t.startsWith("video/") || t === "application/octet-stream";
}
function firstStill(post) {
  var _a2;
  return isTextImagePost(post) ? String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim() : "";
}
function aiImageRecorded(meta) {
  var _a2;
  const m = meta || {};
  if (String(m.imageSource || "") !== "ai") return false;
  if (!(typeof m.imageModel === "string" && m.imageModel.trim())) return false;
  const post = m.post && typeof m.post === "object" ? m.post : null;
  const prompt = typeof m.imagePrompt === "string" ? m.imagePrompt : typeof ((_a2 = post == null ? void 0 : post.visual) == null ? void 0 : _a2.imagePrompt) === "string" ? post.visual.imagePrompt : "";
  return Boolean(prompt.trim());
}
function readerText2(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : "", typeof meta.title === "string" ? meta.title : ""].filter(Boolean).join("\n");
}
function socialPreflightRegistry() {
  if (!registry) registry = createPreflightRegistry(SOCIAL_PREFLIGHT_CHECKS, { sourceOf: socialPreflightSource, sourceLabel: socialSourceLabel });
  return registry;
}
var ALL5, MEDIA, pass9, skip6, na6, FEED_IMAGE_REQUIRED_CHANNELS, channelPolicyCheck, youtubeTitleCheck, linkUtmCheck, marketingBanCheck, channelAllowedCheck, onePerDayCheck, publicPathCheck, publicFetchCheck, imageRequiredForFeedCheck, targetMatchesPostCheck, sharedVideoCheck, shakeCheck, renderVersionCheck, captionRequiredCheck, framedStillCheck, galleryConfirmedCheck, channelAspectCheck, thumbnailSizeCheck, brandFitCheck, instagramFramingCheck, publishPlatformIdCheck, publishNoDuplicateCheck, codeFixKeepsBodyCheck, SOCIAL_PREFLIGHT_CHECKS_BASE, SOCIAL_PREFLIGHT_CHECKS, registry;
var init_checks = __esm({
  "src/preflight/checks.ts"() {
    "use strict";
    init_visual_checks();
    init_dist2();
    init_dist();
    init_image_overlay();
    init_media_conform();
    init_marketing_ban_source();
    init_brand_fit();
    init_policy();
    init_apply();
    init_pre_publish();
    init_render_version();
    init_retention();
    init_video_shake_policy();
    init_youtube_thumbnail();
    init_content_checks();
    init_pace_checks();
    init_seo_checks();
    init_af_video_checks();
    init_spec_checks();
    init_source_types();
    init_voice_present();
    init_duplicate_caption();
    ALL5 = ["post-text", "image", "video"];
    MEDIA = ["image", "video"];
    pass9 = (reason = "OK") => ({ pass: true, reason });
    skip6 = (reason) => ({ pass: true, skipped: true, reason });
    na6 = (reason) => ({ pass: true, notApplicable: true, reason });
    FEED_IMAGE_REQUIRED_CHANNELS = ["facebook", "instagram", "linkedin", "google_business"];
    channelPolicyCheck = {
      id: "post.channel-policy",
      version: 1,
      title: "Channel publishing rules",
      appliesTo: { kinds: ALL5 },
      run(input) {
        const stage = input.stage === "draft" ? "draft" : "publish";
        const flags = prePublishCheck(asSocialPost(input.post), { stage }).flags.filter(
          (f) => f.message !== "YouTube title is over 70 characters." && !/is not a public https URL/.test(f.message)
        );
        if (!flags.length) return pass9();
        return { pass: false, measured: flags.length, limit: 0, reason: flags.map((f) => f.message).join(" "), blocker: "channel-or-brand-rule" };
      },
      howToPass: "The post meets every publishing rule for its channel and format (media type and count, format, visibility, caption length, no hashtags on Google Business).",
      manualFix: "Open the post, fix the field named in the reason (caption, format or media), then preflight again.",
      ladder: [
        { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "channel-or-brand-rule" },
        { label: "Strip hashtags and trim the caption to the channel maximum", directives: [{ kind: "text", set: { stripHashtags: true, trimToChannelMax: true } }], blocker: "channel-or-brand-rule" },
        { label: "Switch to the channel default format", directives: [{ kind: "post", set: { format: "channel-default" } }], blocker: "channel-or-brand-rule" }
      ]
    };
    youtubeTitleCheck = {
      id: "text.youtube-title-length",
      version: 1,
      title: "YouTube title length",
      appliesTo: { kinds: ALL5, channels: ["youtube"] },
      run(input) {
        const title = youtubeTitleOf(input);
        if (!title) return { pass: false, measured: 0, limit: YOUTUBE_TITLE_MAX, reason: "YouTube needs a title.", blocker: "source-material" };
        if (title.length <= YOUTUBE_TITLE_MAX) return pass9();
        return { pass: false, measured: title.length, limit: YOUTUBE_TITLE_MAX, reason: `YouTube title is ${title.length} characters, limit ${YOUTUBE_TITLE_MAX}.` };
      },
      howToPass: `A YouTube title of 1 to ${YOUTUBE_TITLE_MAX} characters.`,
      manualFix: `Edit the title to ${YOUTUBE_TITLE_MAX} characters or fewer, keeping the main keyword first.`,
      ladder: [
        { label: `Regenerate the title with a hard ${YOUTUBE_TITLE_MAX}-character limit in the prompt`, directives: [{ kind: "text", set: { field: "title", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "missing-generator-option" },
        { label: "Use the shorter title template", directives: [{ kind: "text", set: { field: "title", titleTemplate: "short" } }], blocker: "missing-generator-option" },
        { label: "Truncate at a word boundary", directives: [{ kind: "text", set: { field: "title", titleTruncate: "word", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "source-material" }
      ]
    };
    linkUtmCheck = {
      id: "link.valid-utm",
      version: 1,
      title: "Link valid with UTM",
      appliesTo: { kinds: ALL5 },
      run(input) {
        var _a2;
        const link = String(input.post.linkUrl || "").trim();
        if (!link) return pass9("No link.");
        let u;
        try {
          u = new URL(link);
        } catch (e) {
          return { pass: false, measured: link, limit: "https URL", reason: `The link "${link}" is not a valid URL.`, blocker: "source-material" };
        }
        if (u.protocol !== "https:" || /^(localhost|127\.|10\.|192\.168\.)/.test(u.hostname)) {
          return { pass: false, measured: link, limit: "public https URL", reason: `The link ${link} is not a public https URL.`, blocker: "source-material" };
        }
        if (((_a2 = input.brand) == null ? void 0 : _a2.requireUtm) === true && !u.searchParams.get("utm_source")) {
          return { pass: false, measured: "no utm_source", limit: "utm_source, utm_medium, utm_campaign", reason: "The link has no UTM tags, so clicks are not attributed to this channel.", blocker: "source-material" };
        }
        return pass9();
      },
      howToPass: "Any link is a valid public https URL (UTM tags are added at publish when missing; desks that require them up front need utm_source, utm_medium and utm_campaign).",
      manualFix: "Replace the link with the public page URL and add ?utm_source=<channel>&utm_medium=social&utm_campaign=<campaign>.",
      ladder: [
        { label: "Add UTM tags to the link", directives: [{ kind: "link", set: { addUtm: true } }], blocker: "source-material" },
        { label: "Use the brand home page with UTM tags", directives: [{ kind: "link", set: { replace: "brand-home", addUtm: true } }], blocker: "missing-asset" },
        { label: "Drop the link", directives: [{ kind: "link", set: { drop: true } }], blocker: "channel-or-brand-rule" }
      ]
    };
    marketingBanCheck = {
      id: "text.marketing-ban",
      version: 1,
      title: "Banned names (brand marketing ban)",
      appliesTo: { kinds: ALL5 },
      run(input) {
        var _a2;
        if (((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) !== "pavilion") return pass9("No ban list for this brand.");
        const p = input.post;
        const meta = p.aiMeta || {};
        const hay = [p.caption, p.title, p.linkUrl, ...p.imageUrls || [], p.videoUrl, meta.imageSourceUrl, meta.overlayText].filter(Boolean).join("\n");
        const hits = findBannedPavilionMarketingTerms(String(hay));
        if (!hits.length) return pass9();
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned name${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "No name from the brand's banned list (customer and demo names) anywhere in the caption, title, link, image or video source.",
      manualFix: "Rewrite the sentence without the name and pick a gallery image that is not a demo or internal capture.",
      ladder: [
        { label: "Rewrite the copy avoiding the banned names", directives: [{ kind: "text", set: { rewrite: "avoid-banned-terms" } }], blocker: "source-material" },
        { label: "Pick another gallery image (no demo or internal captures)", directives: [{ kind: "image", set: { source: "gallery", avoid: "banned-captures" } }], blocker: "missing-asset" },
        { label: "Drop every sentence that names a banned term", directives: [{ kind: "text", set: { dropBannedSentences: true } }], blocker: "source-material" }
      ]
    };
    channelAllowedCheck = {
      id: "channel.allowed-for-brand",
      version: 1,
      title: "Channel allowed for this brand",
      appliesTo: { kinds: ALL5 },
      run(input) {
        var _a2;
        const allowed = (_a2 = input.brand) == null ? void 0 : _a2.allowedChannels;
        if (!(allowed == null ? void 0 : allowed.length)) return pass9("Every channel allowed.");
        const ch = channelOf3(input.post);
        const ok = allowed.some((a) => (socialChannelOf(a) || a.toLowerCase()) === ch);
        if (ok) return pass9();
        return { pass: false, measured: ch, limit: allowed.join(", "), reason: `This brand does not post to ${ch}.`, blocker: "channel-or-brand-rule" };
      },
      howToPass: "The post goes to a channel this brand posts to.",
      manualFix: "No manual step (Rob 12/7): the post moves to an allowed channel, then to the brand's primary channel; after that a system-fix card is filed for the fill or cadence that put it on this channel, and the post reruns once the fix ships.",
      ladder: [
        { label: "Move the post to an allowed channel with the same format", directives: [{ kind: "post", set: { retarget: "same-format" } }], blocker: "channel-or-brand-rule" },
        { label: "Move the post to the brand's primary channel", directives: [{ kind: "post", set: { retarget: "brand-primary" } }], blocker: "channel-or-brand-rule" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "channel-or-brand-rule" }
      ]
    };
    onePerDayCheck = {
      id: "schedule.one-per-channel-per-day",
      version: 1,
      title: "One post per channel per day",
      appliesTo: { kinds: ALL5 },
      run(input) {
        var _a2;
        const at = input.post.scheduledAt;
        if (!at) return pass9("Not scheduled yet.");
        const tz = ((_a2 = input.brand) == null ? void 0 : _a2.timeZone) || "America/New_York";
        const day = dayIn(at, tz);
        const ch = channelOf3(input.post);
        const fmt = String(input.post.format || "");
        const clash = (input.siblings || []).filter(
          (s) => Boolean(socialChannelDayClash([s], { id: input.post.id, channel: ch, scheduledAt: at }, { timeZone: tz }))
        );
        if (!clash.length) return pass9();
        return { pass: false, measured: clash.length + 1, limit: 1, reason: `${clash.length + 1} ${ch}${fmt ? ` ${fmt}` : ""} posts on ${day}, limit 1 per channel per day.`, blocker: "channel-or-brand-rule" };
      },
      howToPass: "No other scheduled or published post on this channel on the same day (brand time zone).",
      manualFix: "Move this post to an open day on the calendar.",
      ladder: [
        { label: "Move to the next free day", directives: [{ kind: "schedule", set: { shift: "next-free-day" } }], blocker: "channel-or-brand-rule" },
        { label: "Move to the same weekday next week (or the next free day after it)", directives: [{ kind: "schedule", set: { shift: "next-free-week" } }], blocker: "channel-or-brand-rule" },
        { label: "Clear the time so it waits for a slot", directives: [{ kind: "schedule", set: { clear: true } }], blocker: "channel-or-brand-rule" }
      ]
    };
    publicPathCheck = {
      id: "media.public-path",
      version: 2,
      title: "Media on a public, readable path",
      appliesTo: { kinds: MEDIA },
      run(input) {
        var _a2, _b;
        const urls = [input.post.videoUrl, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
        if (!urls.length) return pass9("No media.");
        for (const url of urls) {
          if (!/^https:\/\//i.test(url)) return { pass: false, measured: url, limit: "https URL", reason: `Media ${url} is not on a public https URL.`, blocker: "missing-asset" };
          const unapproved = isUnapprovedVideoUrl(url);
          if (input.stage === "publish" && unapproved) {
            return { pass: false, measured: url, limit: "staff-video/approved/", reason: "The video still sits under staff-video/unapproved/, which only Staff can read; the platform would get a 401.", blocker: "missing-asset" };
          }
          const status = (_b = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus) == null ? void 0 : _b[url];
          if (input.stage !== "publish" && unapproved && (status === 401 || status === 403)) continue;
          if (typeof status === "number" && (status < 200 || status >= 400)) {
            return { pass: false, measured: status, limit: "2xx", reason: `Media ${url} answers HTTP ${status}, so the platform cannot fetch it.`, blocker: status === 401 || status === 403 ? "account-or-connection" : "missing-asset" };
          }
        }
        return pass9();
      },
      howToPass: "Every image and video URL is public https and answers 200. A draft render under staff-video/unapproved/ may answer 401 before Approve (Approve moves it to staff-video/approved/); at publish it must be on the approved path and answer 200.",
      manualFix: "Approve the post again (it moves the video to the approved path), or re-upload the file from the Library.",
      ladder: [
        { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
        { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
        { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
      ]
    };
    publicFetchCheck = {
      id: "media.public-fetch",
      // v2 (PLAT-932): requireFacts; an unreachable URL fails "not measured" at approve and publish.
      version: 2,
      requireFacts: true,
      title: "Media fetchable anonymously",
      appliesTo: { kinds: MEDIA },
      run(input) {
        var _a2, _b;
        const video = String(input.post.videoUrl || "").trim();
        const urls = [video, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
        if (!urls.length) return pass9("No media.");
        const status = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus;
        if (!status) return skip6("Media not fetched.");
        const types = ((_b = input.facts) == null ? void 0 : _b.mediaContentType) || {};
        let measured = 0;
        for (const url of urls) {
          const code = status[url];
          if (typeof code !== "number") continue;
          measured += 1;
          const unapproved = isUnapprovedVideoUrl(url);
          if (input.stage !== "publish" && unapproved && (code === 401 || code === 403)) continue;
          if (code !== 200 && code !== 206) {
            return { pass: false, measured: code, limit: "200 or 206", reason: `Media ${url.slice(0, 160)} answers HTTP ${code} to an anonymous fetch, so Buffer and the networks cannot read it.`, blocker: code === 401 || code === 403 ? "account-or-connection" : "missing-asset" };
          }
          const kind = url === video ? "video" : "image";
          const type = types[url];
          if (type && !isMediaContentType(type, kind)) {
            return { pass: false, measured: type || "(none)", limit: `${kind}/*`, reason: `Media ${url.slice(0, 160)} answers ${type || "no Content-Type"}, not ${kind}/*; the platform would reject it.`, blocker: "missing-asset" };
          }
        }
        return measured ? pass9() : __spreadProps(__spreadValues({}, skip6("Media could not be reached (network); re-checked before send.")), { missingFact: true });
      },
      howToPass: "Every image and video URL answers an anonymous GET with 200 or 206 and an image/* or video/* Content-Type (no sign-in, no JSON error body).",
      manualFix: "Approve the render so the public copy exists (staff-video/approved/), or re-upload the file to public storage from the Library.",
      ladder: [
        { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
        { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
        { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
      ]
    };
    imageRequiredForFeedCheck = {
      id: "image.required-for-feed",
      version: 1,
      title: "Feed post carries an image",
      // Rob 12/6 (core + per-type): an image / text post's check; a video post carries its video.
      appliesTo: { kinds: ["post-text", "image"] },
      run(input) {
        var _a2;
        if (input.stage === "draft") return na6("Media is added after the draft.");
        if (hasMedia(input.post)) return pass9();
        if (socialDeclaredMediaKind(input.post, input.brand) !== "image") return pass9("Text-only is allowed here.");
        const ch = channelOf3(input.post);
        const flagged = ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.needsImage) === true;
        return {
          pass: false,
          measured: "no image or video",
          limit: "one image or video",
          reason: `${ch} feed post has no image or video${flagged ? " (ai_meta.needsImage is set: the image step failed)" : ""}; it would publish text-only.`,
          blocker: "missing-asset"
        };
      },
      howToPass: "The post carries an image (a gallery still, a site screenshot or a new image) or a video. Text-only is allowed only on channels the brand lists in textOnlyChannels.",
      manualFix: "Pick a gallery image on the post (or New image), then preflight again.",
      ladder: [
        { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
        { label: "Attach a different gallery still (one not used on this channel)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "used-on-channel" } }], blocker: "missing-asset" },
        { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
      ]
    };
    targetMatchesPostCheck = {
      id: "preflight.target-matches-post",
      version: 1,
      title: "Preflight kind matches the post",
      appliesTo: { kinds: ALL5 },
      run(input) {
        if (input.stage === "draft") return na6("Media is added after the draft.");
        const declared = socialDeclaredMediaKind(input.post, input.brand);
        const carried = String(input.post.videoUrl || "").trim() ? "video" : (input.post.imageUrls || []).some((u) => String(u || "").trim()) ? "image" : "post-text";
        if (declared === "post-text" || declared === carried) return pass9();
        if (declared === "image" && carried === "video") return pass9();
        return { pass: false, measured: carried, limit: declared, reason: `The post is a ${declared} post but carries ${carried === "post-text" ? "text only" : `a ${carried}`}.`, blocker: "missing-asset" };
      },
      howToPass: "A video post carries its video; an image post carries its image.",
      manualFix: "Attach the missing image or Make video on the post, then preflight again.",
      ladder: [
        { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
        { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" },
        { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
      ]
    };
    sharedVideoCheck = {
      id: "video.not-shared-same-channel",
      version: 1,
      title: "No video file shared by two posts on one channel",
      appliesTo: { kinds: ["video"] },
      run(input) {
        const url = String(input.post.videoUrl || "").trim();
        if (!url) return pass9("No video.");
        const ch = channelOf3(input.post);
        const twins = (input.siblings || []).filter(
          (s) => s.id !== input.post.id && s.status !== "cancelled" && (socialChannelOf(s.channel) || s.channel) === ch && String(s.videoUrl || "").trim() === url
        );
        if (!twins.length) return pass9();
        return { pass: false, measured: twins.length + 1, limit: 1, reason: `${twins.length + 1} ${ch} posts use the same video file (${twins.map((t) => t.id).join(", ")} and this one).`, blocker: "source-material" };
      },
      howToPass: "Each post on a channel has its own video file.",
      manualFix: "Make video again on this post so it gets its own render, or cancel the duplicate.",
      ladder: [
        { label: "Copy the render to a file of its own", directives: [{ kind: "video", set: { uniqueFile: "copy" } }], blocker: "missing-generator-option" },
        { label: "Render again with a new scene order", directives: [{ kind: "video", set: { rerender: "unique", seed: "post" } }], blocker: "source-material" },
        { label: "Write a fresh script and make the video again", directives: [{ kind: "video", set: { regenerate: "script" } }], blocker: "source-material" }
      ]
    };
    shakeCheck = {
      id: "video.shake",
      version: 1,
      title: "Video shake",
      appliesTo: { kinds: ["video"] },
      run(input) {
        var _a2;
        if (!input.post.videoUrl) return pass9("No video.");
        const s = (_a2 = input.facts) == null ? void 0 : _a2.videoShake;
        if (!s || !Number.isFinite(s.score)) return skip6("Shake not measured (no ffmpeg or the file could not be read).");
        if (s.score <= VIDEO_SHAKE_MAX_PX) return pass9();
        return { pass: false, measured: Math.round(s.score * 100) / 100, limit: VIDEO_SHAKE_MAX_PX, reason: `Frame jitter ${s.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX} px.`, blocker: "source-material" };
      },
      howToPass: `Frame jitter of ${VIDEO_SHAKE_MAX_PX} px or less, measured on the rendered file.`,
      manualFix: "Make video again with static framed stills, or replace a shaky source clip in the scene list.",
      ladder: [
        { label: "Supersample the Ken Burns move 8x", directives: [{ kind: "video", set: { supersample: 8 } }], blocker: "source-material" },
        { label: "Drop the zoom and pan: gentle cuts between stills", directives: [{ kind: "video", set: { kenBurns: "off" } }], blocker: "source-material" },
        { label: "Static framed stills", directives: [{ kind: "video", set: { motion: "static" } }], blocker: "source-material" }
      ]
    };
    renderVersionCheck = {
      id: "video.render-version",
      version: 1,
      title: "Render version current",
      // PLAT-946: a render mark. An owner upload was never rendered: "Not applicable: owner upload".
      appliesTo: { kinds: ["video"], sources: RENDER_SOURCES },
      run(input) {
        if (!socialVideoRenderOutdated({ videoUrl: input.post.videoUrl, aiMeta: input.post.aiMeta }, input.env)) return pass9();
        const have = socialRenderVersionOf(input.post.aiMeta, input.env);
        const want = currentSocialRenderVersion(input.env);
        return { pass: false, measured: have, limit: want, reason: `Video made with render version ${have}; the current version is ${want} (made before the latest render fix).`, blocker: "missing-asset" };
      },
      howToPass: "The video was made with the current render version.",
      manualFix: "Make video again.",
      ladder: [
        { label: "Make the video again with the current renderer", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "missing-asset" },
        { label: "Make it again with gentle cuts (no zoom or pan)", directives: [{ kind: "video", set: { rerender: "current", kenBurns: "off" } }], blocker: "missing-asset" },
        { label: "Make it again from static framed stills", directives: [{ kind: "video", set: { rerender: "current", motion: "static" } }], blocker: "missing-asset" }
      ]
    };
    captionRequiredCheck = imageCaptionCheck({
      kinds: ["image"],
      subjects: (input) => {
        var _a2, _b;
        const url = firstStill(input.post);
        if (!((_a2 = input.brand) == null ? void 0 : _a2.requireImageCaption) || !url) return [];
        return [{ url, label: "image", caption: "overlay", overlay: (_b = input.facts) == null ? void 0 : _b.imageOverlay }];
      }
    });
    framedStillCheck = imageFramedStillCheck({
      kinds: ["image"],
      subjects: (input) => {
        var _a2, _b;
        const url = firstStill(input.post);
        if (!((_a2 = input.brand) == null ? void 0 : _a2.requireFramedStills) || !url) return [];
        return [{ url, label: "image", framed: true, stillProblem: (_b = input.facts) == null ? void 0 : _b.stillProblem }];
      }
    });
    galleryConfirmedCheck = imageGalleryConfirmedCheck({
      kinds: ["image"],
      subjects: (input) => {
        var _a2, _b;
        const url = firstStill(input.post);
        const meta = input.post.aiMeta || {};
        if (!((_a2 = input.brand) == null ? void 0 : _a2.requireGalleryConfirmed) || !url || !meta.post || typeof meta.post !== "object" || Array.isArray(meta.post)) return [];
        const ok = galleryPickConfirmed(meta) || ((_b = input.brand) == null ? void 0 : _b.confirmAiImages) === true && aiImageRecorded(meta);
        return [__spreadValues({ url, label: "image", gallery: true, confirmed: ok }, ok ? {} : { confirmProblem: "the Fill suggestion was never confirmed" })];
      }
    });
    channelAspectCheck = {
      id: "media.channel-aspect",
      version: 1,
      title: "Exact channel size and aspect",
      appliesTo: { kinds: MEDIA },
      run(input) {
        var _a2;
        const errs = (_a2 = input.facts) == null ? void 0 : _a2.creativeErrors;
        if (!errs) return skip6("Media size not measured.");
        if (!errs.length) return pass9();
        return { pass: false, measured: errs.length, limit: 0, reason: errs.map((e) => e.message).join(" "), blocker: "source-material" };
      },
      howToPass: "Each file is the exact size and aspect the channel needs (for example LinkedIn 1200x627, Instagram 1080x1350, Shorts 1080x1920) and within its file and duration caps.",
      manualFix: "Use Refit to platform canvas, or pick a gallery image already at the channel size.",
      ladder: IMAGE_SIZE_LADDER
    };
    thumbnailSizeCheck = {
      id: "media.youtube-thumbnail-size",
      // v2 (PLAT-618, Grok 11/30 22:44): recompress, then resize, then aggressive recompress + resize.
      version: 2,
      title: "YouTube thumbnail 2 MB or less",
      appliesTo: { kinds: ["video"], channels: ["youtube"] },
      run(input) {
        var _a2, _b;
        const bytes = (_a2 = input.facts) == null ? void 0 : _a2.thumbnailBytes;
        if ((bytes === null || bytes === void 0) && !String(((_b = input.post.aiMeta) == null ? void 0 : _b.thumbnailUrl) || "").trim()) return na6("No custom thumbnail on this post.");
        if (bytes === null || bytes === void 0) return skip6("The thumbnail size could not be read.");
        if (bytes <= YOUTUBE_THUMBNAIL_MAX_BYTES) return pass9();
        const mb3 = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
        return { pass: false, measured: mb3(bytes), limit: "2 MB", reason: `The thumbnail is ${mb3(bytes)}, YouTube's limit is 2 MB.`, blocker: "source-material" };
      },
      howToPass: "The custom thumbnail is 2 MB or less (JPEG or PNG, 16:9, ideally 1280x720).",
      manualFix: "Re-export the thumbnail as a 1280x720 JPEG at quality 80 or lower (usually well under 1 MB), or pick a simpler cover frame.",
      ladder: [
        {
          label: "Recompress the thumbnail as JPEG (quality 85, then 78), same size",
          directives: [{ kind: "thumbnail", set: { step: 1, recompress: "jpeg", quality: 85 } }],
          blocker: "missing-generator-option"
        },
        {
          label: "Resize to 1280x720 (16:9) at JPEG quality 82, then 75",
          directives: [{ kind: "thumbnail", set: { step: 2, resize: "1280x720", aspect: "16:9", quality: 82 } }],
          blocker: "missing-generator-option"
        },
        {
          label: "Aggressive: 1280x720 at JPEG quality 65 down to 35, then 960x540 as a last resort",
          directives: [{ kind: "thumbnail", set: { step: 3, resize: "1280x720", aspect: "16:9", quality: 35, aggressive: true } }],
          blocker: "source-material"
        }
      ]
    };
    brandFitCheck = {
      id: "text.brand-fit",
      version: 1,
      title: "Copy fits this brand (no other brand's names or audience)",
      appliesTo: { kinds: ALL5 },
      run(input) {
        const b = input.brand;
        const key = String((b == null ? void 0 : b.brandKey) || "").toLowerCase();
        if (!key || !FLEET_BRAND_FIT[key]) return pass9("No brand-fit rules for this desk.");
        const hits = findOffBrandTerms(readerText2(input.post), { brandKey: key, ownTerms: b == null ? void 0 : b.brandOwnTerms, otherBrands: b == null ? void 0 : b.brandOtherBrands });
        if (!hits.length) return pass9();
        const label = FLEET_BRAND_FIT[key].label;
        return {
          pass: false,
          measured: hits.map((h) => `${h.term} (${h.brand})`).join(", "),
          limit: `${label} terms only`,
          reason: `This is a ${label} post, but it uses ${hits.map((h) => `${h.brand}'s "${h.term}" ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "The caption, title and on-image text speak to this brand's own audience and never name or target another fleet brand, or use another brand's audience terms.",
      manualFix: "Rewrite the post from this brand's own brief, or cancel it and write a new one. Check the image too: it must come from this brand's gallery.",
      ladder: [
        { label: "Rewrite the copy for this brand, avoiding the other brand's terms", directives: [{ kind: "text", set: { rewrite: "brand-fit" } }], blocker: "source-material" },
        { label: "Drop every sentence that uses another brand's name or term", directives: [{ kind: "text", set: { dropOffBrandSentences: true } }], blocker: "source-material" },
        { label: "Write fresh copy from this brand's own brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
      ]
    };
    instagramFramingCheck = {
      id: "image.instagram-framing",
      version: 1,
      title: "Instagram image framed, nothing clipped",
      appliesTo: { kinds: ["image"], channels: ["instagram"] },
      run(input) {
        var _a2;
        if (!isTextImagePost(input.post)) return pass9("Not an image post.");
        const p = (_a2 = input.facts) == null ? void 0 : _a2.instagramFraming;
        if (p === null || p === void 0) return skip6("Framing not measured.");
        if (!p) return pass9();
        return { pass: false, measured: "clipped", limit: "framed on the 1080x1350 canvas", reason: p, blocker: "source-material" };
      },
      howToPass: "A Staff screenshot on Instagram is framed whole on the 1080x1350 (4:5) brand canvas, so no edge of the screen is cut off.",
      manualFix: "Use Refit to platform canvas (framed) on the post, or pick a gallery image already framed at 1080x1350.",
      ladder: [
        { label: "Refit the still to the Instagram canvas, framed (whole screenshot on the brand background)", directives: [{ kind: "image", set: { refit: "framed" } }], blocker: "source-material" },
        { label: "Pick another gallery image already framed at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "cover-cropped" } }], blocker: "missing-asset" },
        { label: "Make a new framed still at exactly 1080x1350", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
      ]
    };
    publishPlatformIdCheck = {
      id: "publish.platform-id",
      version: 1,
      title: "Published only with a platform post id",
      appliesTo: { kinds: ALL5 },
      run(input) {
        var _a2;
        const proof = (_a2 = input.facts) == null ? void 0 : _a2.publishProof;
        if (!proof) return na6("Not published yet.");
        if (proof.ok) return pass9();
        return { pass: false, measured: "no post id or link", limit: "platform post id or live URL", reason: proof.reason || "The platform returned no post id.", blocker: "account-or-connection" };
      },
      howToPass: "The publish response (direct, or Buffer's sent post) carries the platform's own post id or a live link, and Staff stores it on the post.",
      manualFix: "No manual step (Rob 12/7): the post is read back from the platform, then the channel is searched; after that it is never sent again, a system-fix card is filed for the read-back, and the post reruns once the fix ships.",
      ladder: [
        { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
        { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
        { label: "Automatic fixes used: keep it from a second send (Not verified), file a system-fix card for the read-back; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "publish", set: { hold: "unverified" } }, { kind: "post", set: { systemFix: true } }], blocker: "account-or-connection" }
      ]
    };
    publishNoDuplicateCheck = {
      id: "publish.no-duplicate",
      version: 1,
      title: "Republish never sends a post that is already live",
      appliesTo: { kinds: ALL5 },
      run(input) {
        var _a2;
        const guard = (_a2 = input.facts) == null ? void 0 : _a2.republishGuard;
        if (!guard) return na6("Not a republish.");
        if (guard.ok) return pass9();
        return {
          pass: false,
          measured: "live copy or upload in doubt",
          limit: "no platform id, live link or unsaved upload on the networks to send",
          reason: guard.reason || "This post already has a live copy on the platform.",
          blocker: "account-or-connection"
        };
      },
      howToPass: "Republish only a network with no platform post id, no live link and no upload in doubt. When the post is already live, record its link on the post (Mark posted, or the repair script) instead of sending it again.",
      manualFix: "No manual step (Rob 12/7): the post is read back from the platform, then the channel is searched; after that it is never sent again, a system-fix card is filed for the read-back, and the post reruns once the fix ships.",
      ladder: [
        { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
        { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
        { label: "Automatic fixes used: keep it from a second send (no live link yet), file a system-fix card for the read-back; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "publish", set: { hold: "live-copy" } }, { kind: "post", set: { systemFix: true } }], blocker: "account-or-connection" }
      ]
    };
    codeFixKeepsBodyCheck = {
      id: "post.code-fix-keeps-body",
      version: 1,
      title: "A code fix keeps the post's body",
      appliesTo: { kinds: ALL5 },
      run(input) {
        var _a2, _b;
        const before = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
        if (typeof before !== "string") return na6("No stored body given (not a code fix).");
        const problem = socialCodeFixBodyProblem(String(input.post.channel || ""), before, String(input.post.caption || ""), {
          allowSentenceDrops: ((_b = input.facts) == null ? void 0 : _b.sentenceDropApplied) === true
        });
        if (!problem) return pass9();
        return { pass: false, measured: String(input.post.caption || "").length, limit: before.length, reason: problem, blocker: "channel-or-brand-rule" };
      },
      howToPass: "The body is as long as it was, or cut only to the channel's caption limit; hashtags stay on every channel except Google Business. A YouTube title fix changes only the title.",
      manualFix: "No manual step (Rob 12/7): the stored body is put back (the title fix kept), then the writer rewrites with the channel rules; after that a system-fix card is filed for the code fix that changed the body and the post reruns once the fix ships.",
      ladder: [
        { label: "Put the stored body back (keep the title fix)", directives: [{ kind: "text", set: { restoreBody: true } }], blocker: "channel-or-brand-rule" },
        { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
        { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "channel-or-brand-rule" }
      ]
    };
    SOCIAL_PREFLIGHT_CHECKS_BASE = [
      channelAllowedCheck,
      channelPolicyCheck,
      youtubeTitleCheck,
      linkUtmCheck,
      marketingBanCheck,
      brandFitCheck,
      onePerDayCheck,
      publicPathCheck,
      publicFetchCheck,
      imageRequiredForFeedCheck,
      targetMatchesPostCheck,
      sharedVideoCheck,
      renderVersionCheck,
      shakeCheck,
      captionRequiredCheck,
      framedStillCheck,
      galleryConfirmedCheck,
      instagramFramingCheck,
      channelAspectCheck,
      thumbnailSizeCheck,
      publishPlatformIdCheck,
      publishNoDuplicateCheck,
      codeFixKeepsBodyCheck,
      // PLAT-771: hashtags, banned words, emoji, product-fact claims, current UI, image vs caption.
      ...CONTENT_PREFLIGHT_CHECKS,
      // PLAT-932: SEO / GEO copy checks (hashtag count and bans, brand name, keyword, jargon, links, bullets, Shorts tags, YouTube description).
      ...SEO_PREFLIGHT_CHECKS,
      // PLAT-860: Shorts run 25 s or more with readable scenes; PLAT-876 S2: the voice inside its pace band.
      ...PACE_PREFLIGHT_CHECKS,
      // PLAT-876 S2: every video carries a voiceover (measured), and no caption repeats a queued post.
      voicePresentCheck,
      duplicateCaptionCheck,
      // PLAT-931 / PLAT-929: brand palette and screenshot readability on the rendered image.
      ...VISUAL_PREFLIGHT_CHECKS,
      // PLAT-866: the AuraFlux customer-production video standard, at Approve for new drafts.
      ...AF_VIDEO_PREFLIGHT_CHECKS,
      // Rob 12/6: per-platform spec values as checks (LinkedIn, Instagram, Google Business, YouTube). New posts only.
      ...SPEC_PREFLIGHT_CHECKS
    ];
    SOCIAL_PREFLIGHT_CHECKS = SOCIAL_PREFLIGHT_CHECKS_BASE.map((c) => c.required === void 0 ? __spreadProps(__spreadValues({}, c), { required: true }) : c);
    registry = null;
  }
});

// src/final-qa-version.ts
var FINAL_QA_MODEL, FINAL_QA_PROMPT_VERSION;
var init_final_qa_version = __esm({
  "src/final-qa-version.ts"() {
    "use strict";
    FINAL_QA_MODEL = "gemini-2.5-flash";
    FINAL_QA_PROMPT_VERSION = "final-qa/v2";
  }
});

// src/preflight/cause.ts
function socialCausePart(checkId) {
  if (/^video\.|^youtube\.thumbnail/.test(checkId)) return "video";
  if (/^image\.|^media\./.test(checkId)) return "image";
  return "text";
}
function explicitOrigin(m) {
  const o = obj2(m.origin);
  const fn = str2(o.fn, 80);
  if (!fn) return null;
  const g = { fn };
  for (const k of ["pkg", "version", "template", "promptHash", "model"]) if (str2(o[k], 80)) g[k] = str2(o[k], 80);
  return g;
}
function kitTemplate(m) {
  const g = obj2(m.generation);
  if (str2(g.presetId)) return `preset:${str2(g.presetId)}`;
  if (str2(g.kitId)) return `kit:${str2(g.kitId)}${str2(g.kitUpdatedAt) ? `@${str2(g.kitUpdatedAt).slice(0, 10)}` : ""}`;
  return "";
}
function socialCauseGenerator(aiMeta, checkId) {
  const m = obj2(aiMeta);
  if (checkId === "qa.model" || checkId === "qa.opening-quote") return __spreadValues({}, FINAL_QA_CAUSE);
  const explicit = explicitOrigin(m);
  if (explicit) return explicit;
  const part = socialCausePart(checkId);
  if (part === "video" && (m.videoRenderVersion != null || str2(m.renderHash))) {
    const rv = str2(m.videoRenderVersion);
    const pkgVersion = str2(m.videoRenderPkg, 20);
    return __spreadValues({
      fn: "renderSocialVideo",
      pkg: PKG
    }, pkgVersion ? __spreadValues({ version: pkgVersion }, rv ? { template: `render-v${rv}` } : {}) : rv ? { version: rv } : {});
  }
  if (part === "image" && str2(m.imageSource)) {
    const source = str2(m.imageSource);
    return __spreadValues(__spreadValues({
      fn: source === "ai" ? "generatePostImage" : `image:${source}`,
      pkg: PKG
    }, str2(m.imageModel) ? { model: str2(m.imageModel) } : {}), str2(m.imageMixSource) ? { template: `mix:${str2(m.imageMixSource)}` } : {});
  }
  const template = kitTemplate(m);
  const withTemplate = (g) => template && !g.template ? __spreadProps(__spreadValues({}, g), { template }) : g;
  if (m.laneReuse) return withTemplate({ fn: "laneReuse", pkg: PKG });
  if (str2(m.recycledFrom)) return withTemplate({ fn: "recycle", pkg: PKG });
  if (m.feedPack) return withTemplate({ fn: "feedPack", pkg: PKG });
  if (m.post && (m.contract != null || str2(m.model))) {
    return withTemplate(__spreadValues(__spreadValues(__spreadValues({
      fn: "draftAiPost",
      pkg: PKG
    }, str2(m.contract) ? { version: str2(m.contract) } : {}), str2(m.promptHash, 64) ? { promptHash: str2(m.promptHash, 64) } : {}), str2(m.model) ? { model: str2(m.model) } : {}));
  }
  for (const k of ["generator", "generatedBy", "source", "contentSource"]) {
    if (str2(m[k])) return withTemplate({ fn: str2(m[k], 80) });
  }
  if (str2(m.assetOrigin)) return withTemplate({ fn: `asset:${str2(m.assetOrigin)}` });
  return null;
}
function words(text3) {
  return text3.trim() ? text3.trim().split(/\s+/).length : 0;
}
function socialCauseInputs(input, checkId) {
  var _a2, _b;
  const p = input.post;
  const m = obj2(p.aiMeta);
  const caption = String(p.caption || "");
  const part = socialCausePart(checkId);
  const out = { format: str2(p.format, 20) || null };
  if (part === "video") {
    const durationMs = num2(m.videoDurationMs);
    const vo = num2(m.voiceoverSeconds);
    const w = (_a2 = num2(m.voiceoverWords)) != null ? _a2 : typeof m.voiceoverScript === "string" ? words(m.voiceoverScript) : null;
    out.hasVideo = Boolean(String(p.videoUrl || "").trim());
    out.videoSec = durationMs != null ? Math.round(durationMs / 100) / 10 : null;
    out.renderStamped = m.videoRenderVersion != null;
    if (/^video\.(af-|shake)/.test(checkId)) {
      out.videoWidth = num2(m.videoWidth);
      out.videoHeight = num2(m.videoHeight);
      out.sizeProbed = m.videoSizeSource === "probe";
      out.afStamps = ["videoCaptionsBurned", "videoFeatureSummary", "videoCrops", "videoStreamDurations"].filter((k) => m[k] !== void 0).length;
      out.sourceBound = typeof m.sourceTypeVideoUrl === "string" && m.sourceTypeVideoUrl === String(p.videoUrl || "");
      out.shakeBound = Boolean(m.videoShake && typeof m.videoShake === "object" && m.videoShake.videoUrl === String(p.videoUrl || ""));
      out.stillMotion = str2(m.videoStillMotion, 20) || null;
      return out;
    }
    out.scriptWords = w;
    out.voiceoverSec = vo;
    out.wordsPerSec = w != null && vo ? Math.round(w / vo * 100) / 100 : null;
    out.minSceneSec = num2(m.videoMinSceneSec);
    return out;
  }
  if (part === "image") {
    out.imageCount = (p.imageUrls || []).length;
    out.hasVideo = Boolean(String(p.videoUrl || "").trim());
    out.imageSource = str2(m.imageSource, 30) || null;
    out.galleryConfirmed = m.galleryConfirmed === true;
    out.imageOverlay = Boolean(m.imageOverlay);
    return out;
  }
  const names = (((_b = input.brand) == null ? void 0 : _b.brandNames) || []).map((n) => String(n).toLowerCase()).filter(Boolean);
  out.captionChars = caption.length;
  out.captionWords = words(caption);
  out.hashtagCount = (caption.match(/#[\p{L}\p{N}_]+/gu) || []).length;
  out.titleChars = String(p.title || "").length;
  out.hasLink = Boolean(String(p.linkUrl || "").trim()) || /https?:\/\//i.test(caption);
  if (names.length) out.brandNamed = names.some((n) => `${caption}
${p.title || ""}`.toLowerCase().includes(n));
  const kw = obj2(m.post).primaryKeyword;
  if (/keyword/.test(checkId)) out.keywordStored = typeof kw === "string" && Boolean(kw.trim());
  return out;
}
function appendFixGapsCauses(aiMeta, attempts, context = {}) {
  const list = (attempts || []).filter((a) => a && typeof a.checkId === "string");
  if (!list.length) return null;
  const meta = obj2(aiMeta);
  const stored = readPreflightRecord(meta.preflight);
  if (!stored) return null;
  const next = appendPreflightCauseAttempts(__spreadValues(__spreadValues({}, meta.preflight), stored), list, {
    desk: context.desk || "Social",
    brand: context.brand,
    workspace: context.workspace,
    itemId: context.itemId,
    generator: socialCauseGenerator(meta, list[0].checkId)
  });
  return __spreadProps(__spreadValues({}, meta), { preflight: __spreadProps(__spreadValues({}, meta.preflight), { causes: next.causes || [] }) });
}
var PKG, FINAL_QA_CAUSE, str2, obj2, num2;
var init_cause = __esm({
  "src/preflight/cause.ts"() {
    "use strict";
    init_dist();
    init_final_qa_version();
    init_render_version();
    PKG = "@hskrg/social";
    FINAL_QA_CAUSE = { fn: "runSocialFinalQa", pkg: PKG, version: SOCIAL_PACKAGE_VERSION, template: FINAL_QA_PROMPT_VERSION, model: FINAL_QA_MODEL };
    str2 = (v, max = 60) => typeof v === "string" ? v.trim().slice(0, max) : typeof v === "number" && Number.isFinite(v) ? String(v) : "";
    obj2 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : {};
    num2 = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
  }
});

// src/preflight/run.ts
function socialPreflightCheckSet() {
  if (!checkSet) checkSet = socialPreflightRegistry().all().map((c) => `${c.id}@${c.version}`).sort().join(",");
  return checkSet;
}
function socialPreflightFingerprint(post, stage) {
  const media = (u) => String(u || "").trim().replace("/staff-video/unapproved/", "/staff-video/approved/").replace(/([/=])staff-video%2Funapproved%2F/i, "$1staff-video%2Fapproved%2F");
  return preflightHash(
    JSON.stringify([
      stage === "draft" ? "draft" : "final",
      socialPreflightCheckSet(),
      String(post.channel || ""),
      String(post.format || ""),
      String(post.caption || "").trim(),
      String(post.title || "").trim(),
      String(post.linkUrl || "").trim(),
      (post.imageUrls || []).map(media),
      media(post.videoUrl),
      String(post.scheduledAt || "").slice(0, 10)
    ])
  );
}
function withStampedTiming(post, facts) {
  if ((facts == null ? void 0 : facts.videoTiming) !== void 0) return facts;
  const videoTiming = stampedVideoTiming(post);
  return videoTiming ? __spreadProps(__spreadValues({}, facts || {}), { videoTiming }) : facts;
}
async function preflightSocialPost(opts) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const base = {
    post: opts.post,
    stage: opts.stage,
    brand: opts.brand,
    siblings: opts.siblings,
    facts: withStampedTiming(opts.post, opts.facts),
    env: opts.env
  };
  const target = { kind: socialPreflightKind(opts.post, opts.stage, opts.brand), channel: String(opts.post.channel || "").toLowerCase() };
  let revoices = 0;
  const out = await runPreflightWithRetries({
    registry: socialPreflightRegistry(),
    input: base,
    target,
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, opts.stage),
    maxRetries: opts.maxRetries,
    // PLAT-932: at approve and publish a required fact that was not measured fails; a draft skips it.
    requireFacts: opts.stage !== "draft",
    // PLAT-876: why each failure happened (the generator from the post as it was made, the inputs
    // measured on the version each check saw), appended to the post's earlier causes.
    cause: {
      desk: (_c = (_a2 = opts.cause) == null ? void 0 : _a2.desk) != null ? _c : ((_b = opts.notify) == null ? void 0 : _b.desk) || "Social",
      brand: (_g = (_d = opts.cause) == null ? void 0 : _d.brand) != null ? _g : ((_e = opts.notify) == null ? void 0 : _e.brand) || String(((_f = opts.brand) == null ? void 0 : _f.brandKey) || ""),
      workspace: (_i = (_h = opts.cause) == null ? void 0 : _h.workspace) != null ? _i : String(opts.post.workspaceId || ""),
      itemId: String(opts.post.id || ""),
      generator: ((_j = opts.cause) == null ? void 0 : _j.generator) !== void 0 ? opts.cause.generator : (checkId) => socialCauseGenerator(opts.post.aiMeta, checkId),
      inputs: (i, checkId) => socialCauseInputs(i, checkId)
    },
    previous: opts.previous !== void 0 ? opts.previous : readPreflightRecord((_k = opts.post.aiMeta) == null ? void 0 : _k.preflight),
    supports: (d2, i) => socialDirectiveSupport(d2, opts.hooks, i.post, i),
    regenerate: opts.retry === false ? void 0 : async (directives, _failures, ctx) => {
      const isRevoice = (d2) => d2.kind === "video" && d2.set.regenerate === "script";
      const capped = revoices >= 1 ? directives.filter(isRevoice) : [];
      const run2 = capped.length ? directives.filter((d2) => !isRevoice(d2)) : directives;
      const r = await applySocialDirectives(ctx.input, run2, opts.hooks, { now: (opts.now ? opts.now() : /* @__PURE__ */ new Date()).getTime() });
      if (run2.some(isRevoice) && !(r.unsupported || []).some((u) => isRevoice(u.directive))) revoices += 1;
      const unsupported = [
        ...r.unsupported || [],
        ...capped.map((directive) => ({ directive, reason: "This preflight run already re-voiced the video once; a second rewrite is not made (one voice call per fix).", blocker: "source-material" }))
      ];
      let gathered = opts.gatherFacts ? await opts.gatherFacts(r.post) : ctx.input.facts;
      if (!opts.gatherFacts && r.post !== ctx.input.post && run2.some((d2) => d2.kind === "video")) {
        const videoTiming = stampedVideoTiming(r.post);
        if (videoTiming) gathered = __spreadProps(__spreadValues({}, gathered || {}), { videoTiming });
      }
      gathered = withStampedTiming(r.post, gathered);
      const facts = r.facts ? __spreadValues(__spreadValues({}, gathered || {}), r.facts) : gathered;
      return { input: __spreadProps(__spreadValues({}, ctx.input), { post: r.post, facts }), unsupported: unsupported.length ? unsupported : void 0 };
    }
  });
  const record = __spreadProps(__spreadValues({}, out.record), { results: await socialPreflightResults(out.record, out.input, target) });
  const changed = JSON.stringify(out.input.post) !== JSON.stringify(opts.post);
  if (record.status === "needs_review" && opts.notify) await announceNeedsReview(record, out.input.post, opts.notify);
  else if (record.status === "passed" && opts.notify) {
    const prev = readPreflightRecord((_l = opts.post.aiMeta) == null ? void 0 : _l.preflight);
    if ((prev == null ? void 0 : prev.status) === "needs_review") await announce(opts.notify, out.input.post, { event: "passed", checkIds: prev.review.map((r) => r.checkId), body: "Preflight passed.", reason: "Passed preflight after a change." });
  }
  return __spreadValues({ record, post: out.input.post, changed }, out.input.facts ? { facts: out.input.facts } : {});
}
async function socialPreflightResults(record, input, target) {
  var _a2;
  const failures = ((_a2 = record.attempts[record.attempts.length - 1]) == null ? void 0 : _a2.failures) || [];
  const out = [];
  for (const check of socialPreflightRegistry().forTarget(target.kind, target.channel)) {
    const failed = failures.find((f) => f.checkId === check.id);
    if (failed) {
      out.push({ id: check.id, version: check.version, result: "failed", reason: failed.reason });
      continue;
    }
    try {
      const r = await check.run(input);
      out.push({ id: check.id, version: check.version, result: r.skipped || r.notApplicable ? "skipped" : r.pass ? "passed" : "failed", reason: r.reason || (r.pass ? "OK" : `${check.title} failed.`) });
    } catch (err) {
      out.push({ id: check.id, version: check.version, result: "failed", reason: `The check itself errored: ${err instanceof Error ? err.message.slice(0, 200) : "error"}` });
    }
  }
  return out;
}
function itemTitle(post) {
  const t = String(post.title || "").trim() || String(post.caption || "").split("\n").find((l) => l.trim()) || post.id;
  return t.replace(/\s+/g, " ").slice(0, 80);
}
async function announce(notify, post, e) {
  const sink = notify.sink === void 0 ? cardSink : notify.sink;
  if (!sink) return;
  try {
    await sink(__spreadValues({
      brand: notify.brand,
      brandLabel: notify.brandLabel,
      desk: notify.desk || "Social",
      itemId: post.id,
      itemTitle: itemTitle(post),
      itemUrl: notify.itemUrl || ""
    }, e));
  } catch (err) {
    console.error("[preflight] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
  }
}
async function announceNeedsReview(record, post, notify) {
  const body = renderPreflightMarkdown(record, { id: post.id, title: itemTitle(post), url: notify.itemUrl, brand: notify.brandLabel || notify.brand, desk: notify.desk || "Social" });
  const failing = record.review.map((r) => r.checkId);
  const globalFix = [...new Set(failing)];
  await announce(notify, post, __spreadValues({ event: "failed", checkIds: failing, body }, globalFix.length ? { globalFix: { checkIds: globalFix, fingerprint: record.fingerprint } } : {}));
}
function socialPreflightRecordOf(aiMeta) {
  return readPreflightRecord(aiMeta == null ? void 0 : aiMeta.preflight);
}
function socialPreflightGate(post) {
  const record = socialPreflightRecordOf(post.aiMeta);
  return preflightGate(record, socialPreflightFingerprint(post, "approve"));
}
async function flagUnverifiedPublish(opts) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const registry2 = createPreflightRegistry([publishPlatformIdCheck]);
  const input = { post: opts.post, stage: "publish", facts: { publishProof: { ok: false, reason: opts.reason } } };
  const out = await runPreflightWithRetries({
    registry: registry2,
    input,
    target: { kind: socialPreflightKind(opts.post, "publish"), channel: String(opts.post.channel || "").toLowerCase() },
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, "publish"),
    // PLAT-876: the publish check's cause names the channel's publisher and is appended to the
    // post's earlier causes (this record replaces ai_meta.preflight, so without `previous` the
    // causes of every earlier run on the post were lost).
    cause: {
      desk: (_c = (_a2 = opts.cause) == null ? void 0 : _a2.desk) != null ? _c : ((_b = opts.notify) == null ? void 0 : _b.desk) || "Social",
      brand: (_f = (_d = opts.cause) == null ? void 0 : _d.brand) != null ? _f : ((_e = opts.notify) == null ? void 0 : _e.brand) || "",
      workspace: (_h = (_g = opts.cause) == null ? void 0 : _g.workspace) != null ? _h : String(opts.post.workspaceId || ""),
      itemId: String(opts.post.id || ""),
      generator: ((_i = opts.cause) == null ? void 0 : _i.generator) !== void 0 ? opts.cause.generator : __spreadValues({ fn: "publishSocialPost", pkg: "@hskrg/social" }, opts.post.channel ? { template: `channel:${String(opts.post.channel).toLowerCase().slice(0, 30)}` } : {}),
      inputs: (i) => {
        var _a3, _b2, _c2, _d2, _e2, _f2;
        return { channel: String(i.post.channel || "").toLowerCase().slice(0, 30) || null, hasExternalId: Boolean((_b2 = (_a3 = i.facts) == null ? void 0 : _a3.publishProof) == null ? void 0 : _b2.externalId), hasUrl: Boolean((_d2 = (_c2 = i.facts) == null ? void 0 : _c2.publishProof) == null ? void 0 : _d2.url), proofOk: ((_f2 = (_e2 = i.facts) == null ? void 0 : _e2.publishProof) == null ? void 0 : _f2.ok) === true };
      }
    },
    previous: opts.previous !== void 0 ? opts.previous : readPreflightRecord((_j = opts.post.aiMeta) == null ? void 0 : _j.preflight),
    regenerate: async (directives, _failures, ctx) => {
      const r = await applySocialDirectives(ctx.input, directives, opts.hooks);
      const facts = __spreadValues(__spreadValues({}, ctx.input.facts || {}), r.facts || {});
      return { input: __spreadProps(__spreadValues({}, ctx.input), { post: r.post, facts }), unsupported: r.unsupported };
    }
  });
  const proof = ((_k = out.input.facts) == null ? void 0 : _k.publishProof) || { ok: false, reason: opts.reason };
  if (out.record.status === "needs_review" && opts.notify) await announceNeedsReview(out.record, out.input.post, opts.notify);
  return { record: out.record, post: out.input.post, changed: JSON.stringify(out.input.post) !== JSON.stringify(opts.post), proof };
}
var checkSet, cardSink;
var init_run = __esm({
  "src/preflight/run.ts"() {
    "use strict";
    init_dist();
    init_apply();
    init_cause();
    init_pace_checks();
    init_checks();
    checkSet = null;
    cardSink = null;
  }
});

// src/publish-gate.ts
function normalizeGateMediaUrl(url) {
  return String(url || "").trim().replace("/staff-video/unapproved/", "/staff-video/approved/").replace(/([/=])staff-video%2Funapproved%2F/i, "$1staff-video%2Fapproved%2F");
}
function text(v) {
  return String(v != null ? v : "").replace(/\r\n?/g, "\n").trim();
}
function storedContentHashes(aiMeta) {
  const raw = aiMeta == null ? void 0 : aiMeta.mediaContentHashes;
  if (!raw || typeof raw !== "object") return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "string" && /^[0-9a-f]{16,128}$/i.test(v)) out[normalizeGateMediaUrl(k)] = v.toLowerCase();
  }
  return out;
}
function mediaOf(post) {
  return [...post.imageUrls || [], ...post.videoUrl ? [post.videoUrl] : []].map((u) => String(u || "").trim()).filter(Boolean);
}
function socialVersionHash(post, opts = {}) {
  const stored = storedContentHashes(post.aiMeta);
  const bytes = opts.mediaBytes || {};
  const media = mediaOf(post).map((u) => {
    const n = normalizeGateMediaUrl(u);
    const b = bytes[u] || bytes[n];
    if (b) return `sha256:${sha256Hex(b)}`;
    if (stored[n]) return `sha256:${stored[n]}`;
    return `unhashed:${n}`;
  });
  return sha256Hex(
    JSON.stringify(["social-version-v1", text(post.channel).toLowerCase(), text(post.caption), text(post.title), text(post.linkUrl), media])
  );
}
function socialVersionContentBound(post) {
  const media = mediaOf(post);
  if (!media.length) return false;
  const stored = storedContentHashes(post.aiMeta);
  return media.every((u) => Boolean(stored[normalizeGateMediaUrl(u)]));
}
function socialSendHash(channel, send) {
  return sha256Hex(JSON.stringify(["social-send-v1", text(channel).toLowerCase(), text(send.text), normalizeGateMediaUrl(send.mediaUrl)]));
}
function readPublishApproval(aiMeta) {
  const a = aiMeta == null ? void 0 : aiMeta.publishApproval;
  if (!a || typeof a !== "object") return null;
  const r = a;
  const versionHash = String(r.versionHash || "");
  const by = String(r.by || "");
  if (!versionHash || !by) return null;
  return __spreadValues({ by, at: String(r.at || ""), versionHash }, r.contentHashes && typeof r.contentHashes === "object" ? { contentHashes: r.contentHashes } : {});
}
function readPublishResults(aiMeta) {
  const raw = aiMeta == null ? void 0 : aiMeta.publishResults;
  if (!raw || typeof raw !== "object") return {};
  const out = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!v || typeof v !== "object") continue;
    const r = v;
    const status = r.status === "passed" || r.status === "failed" || r.status === "error" || r.status === "overridden" ? r.status : "error";
    out[k] = __spreadValues(__spreadValues(__spreadValues({
      status,
      versionHash: String(r.versionHash || ""),
      at: String(r.at || "")
    }, r.by ? { by: String(r.by) } : {}), r.detail ? { detail: String(r.detail) } : {}), r.contentHashes && typeof r.contentHashes === "object" ? { contentHashes: r.contentHashes } : {});
  }
  return out;
}
function readPublishHistory(aiMeta) {
  const raw = aiMeta == null ? void 0 : aiMeta.publishHistory;
  return Array.isArray(raw) ? raw.filter((e) => e && typeof e === "object") : [];
}
function withHistory(aiMeta, entry) {
  const list = [...readPublishHistory(aiMeta), __spreadValues(__spreadValues({}, entry), entry.detail ? { detail: entry.detail.slice(0, 500) } : {})];
  return __spreadProps(__spreadValues({}, aiMeta || {}), { publishHistory: list.slice(-SOCIAL_PUBLISH_HISTORY_MAX) });
}
function appendPublishHistory(aiMeta, entry) {
  return withHistory(aiMeta, __spreadProps(__spreadValues({}, entry), { at: entry.at || (/* @__PURE__ */ new Date()).toISOString() }));
}
function recordPublishResult(aiMeta, name, result3) {
  const at = result3.at || (/* @__PURE__ */ new Date()).toISOString();
  const stored = __spreadValues(__spreadProps(__spreadValues({ contentHashes: storedContentHashes(aiMeta) }, result3), { at }), result3.detail ? { detail: result3.detail.slice(0, 500) } : {});
  const next = __spreadProps(__spreadValues({}, aiMeta || {}), { publishResults: __spreadProps(__spreadValues({}, readPublishResults(aiMeta)), { [name]: stored }) });
  return withHistory(next, { at, event: "result", result: name, status: stored.status, versionHash: stored.versionHash, by: stored.by, detail: stored.detail });
}
function recordPublishApproval(aiMeta, approval) {
  const at = approval.at || (/* @__PURE__ */ new Date()).toISOString();
  if (!approval.by.trim() || !approval.versionHash) throw new Error("An approval needs the approver and the version hash.");
  const contentHashes = storedContentHashes(aiMeta);
  const next = __spreadProps(__spreadValues({}, aiMeta || {}), { publishApproval: { by: approval.by, at, versionHash: approval.versionHash, contentHashes } });
  const pf = readPublishResults(aiMeta).preflight;
  return withHistory(next, __spreadValues({
    at,
    event: "approved",
    by: approval.by,
    versionHash: approval.versionHash
  }, pf ? { result: "preflight", status: pf.versionHash === approval.versionHash ? pf.status : "error" } : {}));
}
function clearPublishApproval(aiMeta, why) {
  const next = __spreadValues({}, aiMeta || {});
  const had = Boolean(readPublishApproval(next));
  delete next.publishApproval;
  if (!had) return next;
  return withHistory(next, { at: why.at || (/* @__PURE__ */ new Date()).toISOString(), event: "approval_cleared", versionHash: why.versionHash, by: why.by, detail: why.reason });
}
function socialRequiredChecksProblem(record, post, brand = {}) {
  if (!Array.isArray(record.requiredPassed)) return "The preflight record does not list its required checks (made before PLAT-927). Run preflight again.";
  const channel = String(post.channel || "").toLowerCase();
  const reg = socialPreflightRegistry();
  const expected = /* @__PURE__ */ new Set();
  for (const kind of /* @__PURE__ */ new Set([socialPreflightKind(post, "approve", brand), record.target.kind])) {
    for (const c of reg.forTarget(kind, channel)) if (c.required) expected.add(c.id);
  }
  if (recordPredatesSpecCutoff(record.at)) for (const id of SOCIAL_SPEC_CHECK_IDS) expected.delete(id);
  const passed = new Set(record.requiredPassed);
  const missing3 = [...expected].filter((id) => !passed.has(id));
  return missing3.length ? `Required checks did not measure a pass: ${missing3.join(", ")}. Skipped or unmeasured is not a pass.` : "";
}
function block(check, reason, versionHash) {
  return { ok: false, check, reason, versionHash };
}
function socialPublishGate(input) {
  let versionHash = "";
  try {
    const post = input.post;
    if (!post || typeof post !== "object") return block("gate.error", "No post was given to the publish gate.", "");
    const meta = post.aiMeta && typeof post.aiMeta === "object" ? post.aiMeta : null;
    versionHash = socialVersionHash(post, { mediaBytes: input.mediaBytes });
    if (!meta) return block("approval.missing", "This post has no approval record (ai_meta). Run preflight and approve it before it is sent.", versionHash);
    const channel = text(post.channel).toLowerCase();
    const media = mediaOf(post);
    if (meta.videoGenerating === true) return block("media.rendering", "The video is still rendering. Nothing is sent until the finished file is approved.", versionHash);
    if (input.send) {
      const textOnlyGbp = channel === "google_business" && !media.length && !text(input.send.mediaUrl);
      if (!textOnlyGbp && !text(input.send.mediaUrl)) return block("media.missing", "Media missing: the post would go out with no image or video.", versionHash);
      const n = normalizeGateMediaUrl(input.send.mediaUrl);
      if (!textOnlyGbp && !media.some((u) => normalizeGateMediaUrl(u) === n)) {
        return block("media.missing", "The media handed to Buffer is not the media on the approved post.", versionHash);
      }
    }
    if (MEDIA_REQUIRED_CHANNELS.has(channel) && !media.length) return block("media.missing", `Media missing: ${channel} needs an image or video.`, versionHash);
    for (const key of ["videoError", "mediaError", "imageError"]) {
      const v = meta[key];
      if (typeof v === "string" && v.trim() && !(key === "videoError" && post.videoUrl)) {
        return block("media.failed", `Media failed: ${v.trim().slice(0, 200)}`, versionHash);
      }
    }
    const approval = readPublishApproval(meta);
    if (!approval) return block("approval.missing", "Not approved: there is no approval for this version. Approve it after preflight passes.", versionHash);
    if (approval.versionHash !== versionHash) {
      return block("approval.stale", "Changed since approval: the caption, media or channel changed after it was approved. It needs preflight and approval again.", versionHash);
    }
    const hashes = storedContentHashes(meta);
    const unhashed = media.filter((u) => !hashes[normalizeGateMediaUrl(u)] && !(input.mediaBytes && (input.mediaBytes[u] || input.mediaBytes[normalizeGateMediaUrl(u)])));
    if (unhashed.length) return block("media.unhashed", `Media not verified by content: ${unhashed[0].slice(0, 120)} has no content hash. Run preflight again so the file is fetched and hashed.`, versionHash);
    const record = socialPreflightRecordOf(meta);
    if (!record) return block("preflight.record", "Preflight did not run on this post.", versionHash);
    const overridden = record.status !== "passed" && Boolean(record.override && record.override.reason.trim());
    if (record.status !== "passed") {
      return block(
        overridden ? "preflight.overridden" : "preflight.record",
        overridden ? "Preflight was passed by an owner override, which never counts: nothing is sent without a 100% preflight pass and a Gemini pass on this version." : `Preflight failed (${record.review.map((r) => r.checkId).join(", ") || record.status}).`,
        versionHash
      );
    }
    if (record.status === "passed") {
      const missing3 = socialRequiredChecksProblem(record, { id: String(post.id || ""), channel, format: String(post.format || ""), caption: String(post.caption || ""), imageUrls: post.imageUrls || [], videoUrl: post.videoUrl, aiMeta: meta }, input.brand || {});
      if (missing3) return block("preflight.required", missing3, versionHash);
    }
    const required = Array.from(/* @__PURE__ */ new Set([...SOCIAL_PUBLISH_REQUIRED_RESULTS, ...input.required || []]));
    const results = readPublishResults(meta);
    for (const name of required) {
      const r = results[name];
      if (!r) return block(`result.${name}.missing`, `${name} has no result for this post. Nothing is sent without it.`, versionHash);
      if (r.versionHash !== versionHash) return block(`result.${name}.stale`, `Changed since last ${name}: its result is for an older version of the post.`, versionHash);
      if (r.status === "overridden") {
        return block(`result.${name}.overridden`, `${name} was overridden by an owner; an override never counts for any send.`, versionHash);
      }
      if (r.status !== "passed") return block(`result.${name}.failed`, `${name} ${r.status === "error" ? "could not run" : "failed"}${r.detail ? `: ${r.detail}` : "."}`, versionHash);
    }
    return __spreadProps(__spreadValues({
      ok: true,
      contentVerified: Boolean(input.mediaBytes) && media.every((u) => {
        var _a2, _b;
        return Boolean(((_a2 = input.mediaBytes) == null ? void 0 : _a2[u]) || ((_b = input.mediaBytes) == null ? void 0 : _b[normalizeGateMediaUrl(u)]));
      }),
      versionHash,
      channel
    }, input.send ? { sendHash: socialSendHash(channel, input.send) } : {}), {
      at: (input.now ? input.now() : /* @__PURE__ */ new Date()).toISOString()
    });
  } catch (err) {
    return block("gate.error", `The publish gate could not run, so nothing was sent: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`, versionHash);
  }
}
function publishBlockText(b) {
  return `Blocked before send (${b.check}): ${b.reason}`;
}
async function fetchMediaContent(urls, fetchImpl = fetch, opts = {}) {
  var _a2, _b, _c;
  const hashes = {};
  const bytes = {};
  for (const raw of urls.map((u) => String(u || "").trim()).filter(Boolean)) {
    try {
      const timeout = typeof AbortSignal !== "undefined" && "timeout" in AbortSignal ? AbortSignal.timeout((_a2 = opts.timeoutMs) != null ? _a2 : 3e4) : void 0;
      const res = await fetchImpl(raw, timeout ? { signal: timeout } : {});
      if (!res.ok) return { ok: false, url: raw, reason: `HTTP ${(_b = res.status) != null ? _b : "?"}` };
      const b = new Uint8Array(await res.arrayBuffer());
      if (!b.length) return { ok: false, url: raw, reason: "empty file" };
      if (b.length > ((_c = opts.maxBytes) != null ? _c : 300 * 1024 * 1024)) return { ok: false, url: raw, reason: "file too large to verify" };
      bytes[raw] = b;
      hashes[normalizeGateMediaUrl(raw)] = sha256Hex(b);
    } catch (err) {
      return { ok: false, url: raw, reason: err instanceof Error ? err.message.slice(0, 200) : "fetch failed" };
    }
  }
  return { ok: true, hashes, bytes };
}
async function socialPublishGateVerified(input) {
  try {
    const post = input.post;
    const urls = mediaOf(post);
    const got = await fetchMediaContent(urls, input.mediaFetch);
    if (!got.ok) return block("media.unfetchable", `Media could not be fetched to verify its content (${got.reason}): ${got.url.slice(0, 120)}`, socialVersionHash(post));
    const stored = storedContentHashes(post.aiMeta);
    for (const [url, h] of Object.entries(got.hashes)) {
      if (!stored[url]) return block("media.unhashed", `Media has no approved content hash: ${url.slice(0, 120)}.`, socialVersionHash(post));
      if (stored[url] !== h) return block("media.changed", `Media bytes changed since approval behind the same URL: ${url.slice(0, 120)}.`, socialVersionHash(post));
    }
    return socialPublishGate(__spreadProps(__spreadValues({}, input), { mediaBytes: got.bytes }));
  } catch (err) {
    return block("gate.error", `The publish gate could not run, so nothing was sent: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`, "");
  }
}
var SOCIAL_PUBLISH_REQUIRED_RESULTS, SOCIAL_PUBLISH_HISTORY_MAX, MEDIA_REQUIRED_CHANNELS;
var init_publish_gate = __esm({
  "src/publish-gate.ts"() {
    "use strict";
    init_dist();
    init_run();
    init_checks();
    init_spec_scope();
    SOCIAL_PUBLISH_REQUIRED_RESULTS = ["preflight", "gemini-qa"];
    SOCIAL_PUBLISH_HISTORY_MAX = 100;
    MEDIA_REQUIRED_CHANNELS = /* @__PURE__ */ new Set(["tiktok", "instagram", "youtube", "pinterest"]);
  }
});

// src/preflight/image-facts-stamp.ts
function measuredOnStoredBytes(post, measured) {
  var _a2;
  if (!measured || typeof measured !== "object") return false;
  const stored = ((_a2 = post.aiMeta) == null ? void 0 : _a2.mediaContentHashes) || {};
  const norm2 = (m2) => Object.fromEntries(Object.entries(m2).map(([k, v]) => [normalizeGateMediaUrl(k), String(v || "").toLowerCase()]));
  const s = norm2(stored);
  const m = norm2(measured);
  const media = [...post.imageUrls || [], ...post.videoUrl ? [post.videoUrl] : []].map((u) => normalizeGateMediaUrl(String(u || "").trim())).filter(Boolean);
  return media.length > 0 && media.every((u) => Boolean(s[u]) && s[u] === m[u]);
}
function imageFactsStampMeta(post, facts, opts = {}) {
  var _a2, _b;
  const image = firstImage(post);
  if (!image || String(post.videoUrl || "").trim() || !facts) return {};
  if (!socialVersionContentBound(post)) return {};
  if (!measuredOnStoredBytes(post, facts.measuredMediaHashes)) return {};
  const size = (_a2 = facts.imageSizes) == null ? void 0 : _a2[image];
  const creative = facts.creativeErrors;
  const colors = facts.imageColors;
  const text3 = facts.screenshotText;
  const vision = facts.imageVision;
  const stamp2 = __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
    versionHash: socialVersionHash(post),
    imageUrl: image,
    at: ((_b = opts.now) != null ? _b : /* @__PURE__ */ new Date()).toISOString(),
    pkg: SOCIAL_PACKAGE_VERSION
  }, size && posNum(size.width) && posNum(size.height) ? { imageSize: { width: size.width, height: size.height } } : {}), Array.isArray(creative) ? { creativeErrors: creative.map((e) => ({ message: String((e == null ? void 0 : e.message) || "") })) } : {}), colors && Array.isArray(colors.colors) ? { imageColors: { colors: colors.colors.map((c) => __spreadValues({}, c)), chromaticShare: colors.chromaticShare } } : {}), text3 && posNum(text3.imageWidth) && typeof text3.lineHeightPx === "number" ? { screenshotText: { imageWidth: text3.imageWidth, lineHeightPx: text3.lineHeightPx } } : {}), vision && String(vision.url || "").trim() === image ? { imageVision: __spreadValues({}, vision) } : {});
  if (!stamp2.imageSize && !stamp2.creativeErrors && !stamp2.imageColors && !stamp2.screenshotText && !stamp2.imageVision) return {};
  return { imageFactsStamp: stamp2 };
}
function imageFactsStampProblem(post) {
  var _a2;
  const raw = (_a2 = post.aiMeta) == null ? void 0 : _a2[IMAGE_FACTS_STAMP_KEY];
  if (!raw || typeof raw !== "object") return "no image facts stamp";
  const s = raw;
  const image = firstImage(post);
  if (!image || String(post.videoUrl || "").trim()) return "not an image post";
  if (typeof s.imageUrl !== "string" || s.imageUrl !== image) return "stamp is for another image";
  if (!socialVersionContentBound(post)) return "media not content-hashed";
  try {
    if (typeof s.versionHash !== "string" || s.versionHash !== socialVersionHash(post)) return "stamp is for another version";
  } catch (e) {
    return "version unreadable";
  }
  return null;
}
function stampedImageFacts(post, brand = {}) {
  var _a2;
  if (imageFactsStampProblem(post) !== null) return {};
  const s = post.aiMeta[IMAGE_FACTS_STAMP_KEY];
  const image = firstImage(post);
  const out = {};
  if (s.imageSize && posNum(s.imageSize.width) && posNum(s.imageSize.height)) out.imageSizes = { [image]: { width: s.imageSize.width, height: s.imageSize.height } };
  if (Array.isArray(s.creativeErrors)) out.creativeErrors = s.creativeErrors.map((e) => ({ message: String((e == null ? void 0 : e.message) || "") }));
  if (s.imageColors && Array.isArray(s.imageColors.colors)) out.imageColors = s.imageColors;
  if (s.screenshotText && posNum(s.screenshotText.imageWidth) && typeof s.screenshotText.lineHeightPx === "number") out.screenshotText = s.screenshotText;
  const ui = String(((_a2 = brand.currentUi) == null ? void 0 : _a2.version) || "");
  if (s.imageVision && typeof s.imageVision === "object" && s.imageVision.url === image && String(s.imageVision.uiVersion || "") === ui) out.imageVision = s.imageVision;
  return out;
}
var IMAGE_FACTS_STAMP_KEY, firstImage, posNum;
var init_image_facts_stamp = __esm({
  "src/preflight/image-facts-stamp.ts"() {
    "use strict";
    init_publish_gate();
    init_render_version();
    IMAGE_FACTS_STAMP_KEY = "imageFactsStamp";
    firstImage = (post) => {
      var _a2;
      return String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
    };
    posNum = (v) => typeof v === "number" && Number.isFinite(v) && v > 0;
  }
});

// src/video/ffmpeg-path.ts
var ffmpeg_path_exports = {};
__export(ffmpeg_path_exports, {
  ensureFfmpegPath: () => ensureFfmpegPath,
  ffmpegAvailable: () => ffmpegAvailable,
  resolveFfmpegPath: () => resolveFfmpegPath
});
function tryFfmpegStatic(from) {
  try {
    const req = (0, import_node_module2.createRequire)(from);
    const staticPath = req("ffmpeg-static");
    if (staticPath && (0, import_node_fs.existsSync)(
      /*turbopackIgnore: true*/
      staticPath
    )) return staticPath;
    if (staticPath) {
      const pkgDir = (0, import_node_path2.dirname)(req.resolve("ffmpeg-static/package.json"));
      const bin = (0, import_node_path2.join)(pkgDir, process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg");
      if ((0, import_node_fs.existsSync)(
        /*turbopackIgnore: true*/
        bin
      )) return bin;
    }
  } catch (e) {
  }
  return null;
}
function candidatePaths() {
  const cwd = process.cwd();
  const out = [];
  const fromEnv = (process.env.SOCIAL_FFMPEG_PATH || "").trim();
  if (fromEnv) out.push(fromEnv);
  out.push((0, import_node_path2.join)(cwd, "bin", "ffmpeg"));
  out.push((0, import_node_path2.join)(cwd, "web", "bin", "ffmpeg"));
  out.push((0, import_node_path2.join)(cwd, "frontend", "bin", "ffmpeg"));
  out.push((0, import_node_path2.join)((0, import_node_os.tmpdir)(), "hskrg-ffmpeg"));
  out.push("/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg");
  return out;
}
function resolveFromStaticPackage() {
  const cwd = process.cwd();
  for (const from of [
    (0, import_node_path2.join)(cwd, "package.json"),
    (0, import_node_path2.join)(cwd, "node_modules", "ffmpeg-static", "package.json"),
    (0, import_node_path2.join)(cwd, "web", "package.json"),
    (0, import_node_path2.join)(cwd, "frontend", "package.json")
  ]) {
    const hit = tryFfmpegStatic(from);
    if (hit) return hit;
  }
  return null;
}
function resolveFfmpegPath() {
  for (const path2 of candidatePaths()) {
    if (path2 && (0, import_node_fs.existsSync)(
      /*turbopackIgnore: true*/
      path2
    )) return path2;
  }
  const fromPkg = resolveFromStaticPackage();
  if (fromPkg) return fromPkg;
  throw new Error(
    "ffmpeg is not available. Install ffmpeg-static, or set SOCIAL_FFMPEG_PATH to a system ffmpeg binary."
  );
}
function ffmpegAvailable() {
  try {
    resolveFfmpegPath();
    return true;
  } catch (e) {
    return false;
  }
}
async function downloadFfmpegToTmp() {
  const dest = (0, import_node_path2.join)((0, import_node_os.tmpdir)(), "hskrg-ffmpeg");
  if ((0, import_node_fs.existsSync)(
    /*turbopackIgnore: true*/
    dest
  )) return dest;
  const platform = process.platform;
  const arch = process.arch;
  const url = `${FFMPEG_DOWNLOAD_BASE}/${FFMPEG_RELEASE}/ffmpeg-${platform}-${arch}.gz`;
  const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(12e4) });
  if (!res.ok) {
    throw new Error(`Failed to download ffmpeg (${res.status}) from ${url}`);
  }
  const compressed = Buffer.from(await res.arrayBuffer());
  const binary = (0, import_node_zlib.gunzipSync)(compressed);
  if (!binary.length) throw new Error("Downloaded ffmpeg binary was empty");
  (0, import_node_fs.writeFileSync)(dest, binary);
  (0, import_node_fs.chmodSync)(dest, 493);
  return dest;
}
async function ensureFfmpegPath() {
  try {
    const hit = resolveFfmpegPath();
    process.env.SOCIAL_FFMPEG_PATH = hit;
    return hit;
  } catch (e) {
  }
  try {
    const downloaded = await downloadFfmpegToTmp();
    process.env.SOCIAL_FFMPEG_PATH = downloaded;
    return downloaded;
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    throw new Error(
      `ffmpeg is not available. Install ffmpeg-static, stage bin/ffmpeg in the deploy, or set SOCIAL_FFMPEG_PATH. (${detail})`
    );
  }
}
var import_node_fs, import_node_module2, import_node_os, import_node_path2, import_node_zlib, FFMPEG_RELEASE, FFMPEG_DOWNLOAD_BASE;
var init_ffmpeg_path = __esm({
  "src/video/ffmpeg-path.ts"() {
    "use strict";
    import_node_fs = require("fs");
    import_node_module2 = require("module");
    import_node_os = require("os");
    import_node_path2 = require("path");
    import_node_zlib = require("zlib");
    FFMPEG_RELEASE = "b6.1.1";
    FFMPEG_DOWNLOAD_BASE = "https://github.com/eugeneware/ffmpeg-static/releases/download";
  }
});

// src/video/shake.ts
var shake_exports = {};
__export(shake_exports, {
  VIDEO_SHAKE_MAX_PX: () => VIDEO_SHAKE_MAX_PX,
  frameShift: () => frameShift,
  measureVideoShake: () => measureVideoShake,
  measureVideoShakeBytes: () => measureVideoShakeBytes,
  parseVideoSize: () => parseVideoSize,
  shakeFromGrayFrames: () => shakeFromGrayFrames,
  shakeFromShifts: () => shakeFromShifts,
  videoShakeMessage: () => videoShakeMessage
});
function sad(a, b, w, h, dx, dy) {
  let sum = 0;
  let n = 0;
  const m = SEARCH + 1;
  for (let y = m; y < h - m; y += STRIDE) {
    const ra = y * w;
    const rb = (y + dy) * w + dx;
    for (let x = m; x < w - m; x += STRIDE) {
      const d2 = a[ra + x] - b[rb + x];
      sum += d2 * d2;
      n++;
    }
  }
  return n ? sum / n : 0;
}
function subPixel(cm, c0, cp) {
  const den = cm - 2 * c0 + cp;
  if (den <= 1e-9) return 0;
  const off = (cm - cp) / (2 * den);
  return Math.max(-0.5, Math.min(0.5, off));
}
function frameShift(a, b, w, h) {
  let best = Infinity;
  let bx = 0;
  let by = 0;
  const cost = /* @__PURE__ */ new Map();
  for (let dy = -SEARCH; dy <= SEARCH; dy++) {
    for (let dx = -SEARCH; dx <= SEARCH; dx++) {
      const c = sad(a, b, w, h, dx, dy);
      cost.set(`${dx},${dy}`, c);
      if (c < best - 1e-9) {
        best = c;
        bx = dx;
        by = dy;
      }
    }
  }
  if (best > CUT_SAD) return null;
  const at = (dx, dy) => {
    var _a2;
    return (_a2 = cost.get(`${dx},${dy}`)) != null ? _a2 : sad(a, b, w, h, dx, dy);
  };
  const fx = Math.abs(bx) < SEARCH ? subPixel(at(bx - 1, by), best, at(bx + 1, by)) : 0;
  const fy = Math.abs(by) < SEARCH ? subPixel(at(bx, by - 1), best, at(bx, by + 1)) : 0;
  return { dx: bx + fx, dy: by + fy };
}
function shakeFromShifts(shifts, scale) {
  const residuals = [];
  let seg = [];
  const flush = () => {
    for (let i = 0; i < seg.length; i++) {
      let sx = 0;
      let sy = 0;
      let n = 0;
      for (let j = Math.max(0, i - SMOOTH); j <= Math.min(seg.length - 1, i + SMOOTH); j++) {
        sx += seg[j].dx;
        sy += seg[j].dy;
        n++;
      }
      if (n < 3) continue;
      residuals.push(Math.hypot(seg[i].dx - sx / n, seg[i].dy - sy / n) * scale);
    }
    seg = [];
  };
  for (const s of shifts) {
    if (!s) flush();
    else seg.push(s);
  }
  flush();
  if (!residuals.length) return { method: "frame-shift-v1", score: 0, p95: 0, pairs: 0, shaky: false };
  const sorted = [...residuals].sort((x, y) => x - y);
  const kept = sorted.slice(0, Math.max(1, Math.ceil(sorted.length * 0.98)));
  const score = Math.sqrt(kept.reduce((t, r) => t + r * r, 0) / kept.length);
  const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))];
  const round2 = (v) => Math.round(v * 1e3) / 1e3;
  return { method: "frame-shift-v1", score: round2(score), p95: round2(p95), pairs: residuals.length, shaky: score > VIDEO_SHAKE_MAX_PX };
}
function shakeFromGrayFrames(frames, w, h, scale) {
  const shifts = [];
  for (let i = 1; i < frames.length; i++) shifts.push(frameShift(frames[i - 1], frames[i], w, h));
  return shakeFromShifts(shifts, scale);
}
function parseVideoSize(banner) {
  const m = banner.match(/Stream #\d+:\d+[^\n]*Video:[^\n]*?\b(\d{2,5})x(\d{2,5})\b/);
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
}
function run(ffmpegPath, args, signal) {
  return new Promise((resolve, reject) => {
    const child = (0, import_node_child_process.spawn)(ffmpegPath, args, { signal });
    const chunks = [];
    let err = "";
    child.stdout.on("data", (c) => chunks.push(c));
    child.stderr.on("data", (c) => {
      err += c.toString();
    });
    child.on("error", reject);
    child.on("close", (code) => resolve({ code, out: Buffer.concat(chunks), err }));
  });
}
async function measureVideoShake(input, opts) {
  var _a2, _b;
  const probe = await run(opts.ffmpegPath, ["-hide_banner", "-i", input], opts.signal);
  const size = parseVideoSize(probe.err);
  if (!size) throw new Error("shake check: ffmpeg could not read the video size");
  const sw = Math.max(64, Math.round(((_a2 = opts.sampleWidth) != null ? _a2 : 360) / 2) * 2);
  const sh = Math.max(64, Math.round(sw * size.height / size.width / 2) * 2);
  const args = ["-hide_banner", "-loglevel", "error", "-i", input, "-t", String((_b = opts.maxSeconds) != null ? _b : 120)];
  args.push("-vf", `scale=${sw}:${sh}:flags=area,format=gray`, "-f", "rawvideo", "-pix_fmt", "gray", "pipe:1");
  const decoded = await run(opts.ffmpegPath, args, opts.signal);
  if (decoded.code !== 0) throw new Error(`shake check: ffmpeg exited ${decoded.code}: ${decoded.err.slice(0, 300)}`);
  const frameBytes = sw * sh;
  const frames = [];
  for (let off = 0; off + frameBytes <= decoded.out.length; off += frameBytes) frames.push(decoded.out.subarray(off, off + frameBytes));
  return shakeFromGrayFrames(frames, sw, sh, size.width / sw);
}
async function measureVideoShakeBytes(bytes, opts) {
  const dir = await (0, import_promises.mkdtemp)((0, import_node_path3.join)((0, import_node_os2.tmpdir)(), "shake-"));
  try {
    const file = (0, import_node_path3.join)(dir, "in.mp4");
    await (0, import_promises.writeFile)(file, bytes);
    return await measureVideoShake(file, opts);
  } finally {
    await (0, import_promises.rm)(dir, { recursive: true, force: true });
  }
}
var import_node_child_process, import_promises, import_node_os2, import_node_path3, SEARCH, STRIDE, SMOOTH, CUT_SAD;
var init_shake = __esm({
  "src/video/shake.ts"() {
    "use strict";
    import_node_child_process = require("child_process");
    import_promises = require("fs/promises");
    import_node_os2 = require("os");
    import_node_path3 = require("path");
    init_video_shake_policy();
    init_video_shake_policy();
    SEARCH = 3;
    STRIDE = 2;
    SMOOTH = 4;
    CUT_SAD = 625;
  }
});

// src/preflight/facts.ts
var facts_exports = {};
__export(facts_exports, {
  SCENE_CUT_THRESHOLD: () => SCENE_CUT_THRESHOLD,
  decodeImagePixels: () => decodeImagePixels,
  ffmpegStreamSec: () => ffmpegStreamSec,
  gatherInstagramFraming: () => gatherInstagramFraming,
  gatherSocialPreflightFacts: () => gatherSocialPreflightFacts,
  gatherVideoTiming: () => gatherVideoTiming,
  instagramFramingProblem: () => instagramFramingProblem,
  measureMinSceneSec: () => measureMinSceneSec,
  measureVideoFile: () => measureVideoFile,
  minSceneFromCuts: () => minSceneFromCuts,
  runMediaTool: () => runMediaTool,
  socialMediaPublishCheck: () => socialMediaPublishCheck,
  socialMediaPublishHoldReason: () => socialMediaPublishHoldReason,
  stampUnderPaceFloor: () => stampUnderPaceFloor
});
async function measureVideoFile(url, deadlineAt) {
  var _a2, _b, _c, _d, _e, _f, _g;
  try {
    const ffprobe = String(typeof process !== "undefined" && ((_a2 = process.env) == null ? void 0 : _a2.FFPROBE_PATH) || "ffprobe");
    const pr = await runMediaTool(ffprobe, ["-v", "error", "-print_format", "json", "-show_format", "-show_streams", url], { timeoutMs: 45e3, deadlineAt });
    if (pr.code === 0 && pr.stdout) {
      const j = JSON.parse(pr.stdout);
      const v = (j.streams || []).find((x) => x.codec_type === "video");
      const a = (j.streams || []).find((x) => x.codec_type === "audio");
      if (!v) return null;
      return {
        width: num3(v.width),
        height: num3(v.height),
        durationSec: num3((_b = j.format) == null ? void 0 : _b.duration),
        codec: String(v.codec_name || ""),
        sizeBytes: num3((_c = j.format) == null ? void 0 : _c.size),
        videoStreamSec: (_e = num3(v.duration)) != null ? _e : num3((_d = j.format) == null ? void 0 : _d.duration),
        audioStreamSec: a ? (_g = num3(a.duration)) != null ? _g : num3((_f = j.format) == null ? void 0 : _f.duration) : null,
        hasAudio: Boolean(a),
        tool: "ffprobe"
      };
    }
    const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
    const ffmpegPath = resolveFfmpegPath2();
    const run2 = await runMediaTool(ffmpegPath, ["-hide_banner", "-i", url], { timeoutMs: 45e3, deadlineAt });
    const text3 = `${run2.stderr || ""}${run2.stdout || ""}`;
    const d2 = text3.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
    const vs = text3.match(/Stream #[^\n]*Video: (\w+)[^\n]*?, (\d{2,5})x(\d{2,5})/);
    if (!vs) return null;
    const dur = d2 ? Number(d2[1]) * 3600 + Number(d2[2]) * 60 + Number(d2[3]) : null;
    const hasAudio = /Stream #[^\n]*Audio:/.test(text3);
    const [videoStreamSec, audioStreamSec] = await Promise.all([
      ffmpegStreamSec(ffmpegPath, url, "v", deadlineAt),
      hasAudio ? ffmpegStreamSec(ffmpegPath, url, "a", deadlineAt) : Promise.resolve(null)
    ]);
    return { width: Number(vs[2]), height: Number(vs[3]), durationSec: dur, codec: vs[1], sizeBytes: null, videoStreamSec, audioStreamSec, hasAudio, tool: "ffmpeg" };
  } catch (e) {
    return null;
  }
}
async function ffmpegStreamSec(ffmpegPath, url, kind, deadlineAt) {
  const run2 = await runMediaTool(ffmpegPath, ["-hide_banner", "-i", url, "-map", `0:${kind}:0`, "-c", "copy", "-f", "null", "-"], { timeoutMs: 45e3, deadlineAt });
  if (run2.code !== 0) return null;
  const all = [...`${run2.stderr || ""}`.matchAll(/time=(\d+):(\d+):(\d+(?:\.\d+)?)/g)];
  const last = all[all.length - 1];
  if (!last) return null;
  return num3(Number(last[1]) * 3600 + Number(last[2]) * 60 + Number(last[3]));
}
async function runMediaTool(cmd, args, opts) {
  const left2 = opts.deadlineAt ? opts.deadlineAt - Date.now() : Infinity;
  const timeout = Math.min(opts.timeoutMs, left2);
  if (!(timeout > 0)) return { code: null, stdout: "", stderr: "deadline passed" };
  const { execFile } = await import("child_process");
  return new Promise((resolve) => {
    execFile(cmd, args, { encoding: "utf8", timeout, killSignal: "SIGKILL", maxBuffer: 32 * 1024 * 1024 }, (err, stdout, stderr) => {
      const e = err;
      resolve({ code: !e ? 0 : e.killed ? null : typeof e.code === "number" ? e.code : 1, stdout: String(stdout || ""), stderr: String(stderr || "") });
    });
  });
}
async function ffmpegDuration(url, deadlineAt) {
  try {
    const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
    let ffmpegPath = "";
    try {
      ffmpegPath = resolveFfmpegPath2();
    } catch (e) {
      return null;
    }
    const run2 = await runMediaTool(ffmpegPath, ["-hide_banner", "-i", url], { timeoutMs: 3e4, deadlineAt });
    const m = `${run2.stderr || ""}${run2.stdout || ""}`.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
    if (!m) return null;
    const sec = Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
    return sec > 0 ? sec : null;
  } catch (e) {
    return null;
  }
}
function minSceneFromCuts(cuts, durationSec) {
  if (!durationSec || durationSec <= 0) return null;
  const edges = [0, ...cuts.filter((t) => t > 0 && t < durationSec).sort((a, b) => a - b), durationSec];
  let min = Infinity;
  for (let i = 1; i < edges.length; i += 1) min = Math.min(min, edges[i] - edges[i - 1]);
  return Number.isFinite(min) ? Math.round(min * 100) / 100 : null;
}
async function measureMinSceneSec(url, durationSec, deadlineAt) {
  try {
    const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
    const run2 = await runMediaTool(resolveFfmpegPath2(), ["-hide_banner", "-nostats", "-i", url, "-an", "-vf", `select='gt(scene,${SCENE_CUT_THRESHOLD})',showinfo`, "-f", "null", "-"], { timeoutMs: 9e4, deadlineAt });
    if (run2.code !== 0) return null;
    const cuts = [...run2.stderr.matchAll(/pts_time:\s*([0-9.]+)/g)].map((m) => Number(m[1])).filter(Number.isFinite);
    const d2 = durationSec != null ? durationSec : (() => {
      const m = run2.stderr.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
      return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : null;
    })();
    return minSceneFromCuts(cuts, d2);
  } catch (e) {
    return null;
  }
}
async function gatherVideoTiming(post, probes = {}) {
  var _a2, _b;
  const video = String(post.videoUrl || "").trim();
  if (!video) return null;
  const meta = post.aiMeta || {};
  let durationSec = num3(meta.videoDurationMs) != null ? num3(meta.videoDurationMs) / 1e3 : null;
  if (durationSec == null) {
    if (probes.probeVideoDuration) durationSec = await probes.probeVideoDuration(video).catch(() => null);
    else if (probes.network !== false && /^https:\/\//i.test(video)) durationSec = await ffmpegDuration(video, probes.deadlineAt);
  }
  const script = typeof meta.voiceoverScript === "string" && meta.voiceoverScript.trim() ? meta.voiceoverScript : voiceoverScriptOf(meta);
  const words2 = (_a2 = num3(meta.voiceoverWords)) != null ? _a2 : countScriptWords(script) || null;
  const voiceoverSec = (_b = num3(meta.voiceoverSeconds)) != null ? _b : num3(meta.videoVoiceoverSeconds);
  const minSceneSec = num3(meta.videoMinSceneSec);
  if (durationSec == null && voiceoverSec == null && minSceneSec == null) return null;
  return __spreadValues({ durationSec, voiceoverSec, words: words2, minSceneSec }, stampedPaceSplit(meta));
}
async function head(url, fetchImpl, bytes = 65535) {
  var _a2, _b;
  try {
    const res = await fetchImpl(url, { headers: { Range: `bytes=0-${bytes}` }, credentials: "omit", redirect: "follow", signal: AbortSignal.timeout(12e3) });
    const total = (_a2 = res.headers.get("content-range")) == null ? void 0 : _a2.split("/")[1];
    const length = Number(total || res.headers.get("content-length"));
    const contentType = String(res.headers.get("content-type") || "");
    const body = res.ok ? new Uint8Array(await res.arrayBuffer()) : null;
    if (!res.ok) await ((_b = res.body) == null ? void 0 : _b.cancel().catch(() => void 0));
    return { status: res.status, body, length: Number.isFinite(length) && length > 0 ? length : null, contentType };
  } catch (e) {
    return { status: 0, body: null, length: null, contentType: "" };
  }
}
async function measureShake(url, probes) {
  try {
    if (probes.measureVideoShake) {
      const m2 = await probes.measureVideoShake(url);
      return m2 ? { score: m2.score } : null;
    }
    const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
    const { measureVideoShake: measureVideoShake2 } = await Promise.resolve().then(() => (init_shake(), shake_exports));
    let ffmpegPath = "";
    try {
      ffmpegPath = resolveFfmpegPath2();
    } catch (e) {
      return null;
    }
    const left2 = Math.min(6e4, probes.deadlineAt ? probes.deadlineAt - Date.now() : 6e4);
    if (!(left2 > 0)) return null;
    const m = await measureVideoShake2(url, { ffmpegPath, signal: AbortSignal.timeout(left2), maxSeconds: 95 });
    return m ? { score: m.score } : null;
  } catch (e) {
    return null;
  }
}
async function gatherInstagramFraming(post, probes = {}) {
  var _a2;
  const image = String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
  if (!image || !isTextImagePost(post)) return void 0;
  if ((socialChannelOf(post.channel) || String(post.channel || "").toLowerCase()) !== "instagram") return void 0;
  const meta = post.aiMeta || {};
  let mark = null;
  if (probes.probeStillFit) mark = await probes.probeStillFit(image).catch(() => null);
  else if (probes.network !== false && /^https:\/\//i.test(image)) {
    const h = await head(image, probes.fetchImpl || fetch);
    if (!h.body && !imageFramedFromMeta(meta, image)) return null;
    mark = h.body ? readStillFit(h.body) : null;
  }
  return instagramFramingProblem(meta, image, mark);
}
function instagramFramingProblem(meta, image, mark) {
  if (imageFramedFromMeta(meta, image)) return "";
  if (mark) return mark.screenshot && mark.fit === "cover" ? `Instagram: ${STILL_CROPPED_MESSAGE}` : "";
  if (meta.screenshot === true || meta.imageSource === "site") return `Instagram: ${STILL_UNVERIFIED_MESSAGE}`;
  return "";
}
function imageFramedFromMeta(meta, image) {
  const rec = meta.imageFit;
  return Boolean((rec == null ? void 0 : rec.url) && rec.url === image);
}
async function gatherSocialPreflightFacts(post, brand = {}, probes = {}) {
  var _a2, _b, _c, _d, _e, _f, _g, _h;
  const facts = {};
  const fetchImpl = probes.fetchImpl || fetch;
  const network = probes.network !== false;
  const video = String(post.videoUrl || "").trim();
  const image = String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
  const meta = post.aiMeta || {};
  if (video) {
    const stored = videoShakeFor(meta, video);
    if (stored) facts.videoShake = { score: stored.score };
    else if (network && /^https:\/\//i.test(video)) facts.videoShake = await measureShake(video, probes);
  }
  if (brand.requireImageCaption && isTextImagePost(post) && image) {
    const known = imageOverlayFromMeta(meta, image);
    if (known !== null) facts.imageOverlay = known;
    else if (probes.probeImageOverlay) facts.imageOverlay = await probes.probeImageOverlay(image);
    else if (network && /^https:\/\//i.test(image)) {
      const h = await head(image, fetchImpl);
      facts.imageOverlay = h.body ? h.body[0] === 137 && h.body[1] === 80 ? Boolean(readPngText(h.body, OVERLAY_PNG_KEY)) : false : null;
    }
  }
  if (brand.requireFramedStills && isTextImagePost(post) && image) {
    let mark = null;
    if (probes.probeStillFit) mark = await probes.probeStillFit(image).catch(() => null);
    else if (network && /^https:\/\//i.test(image)) {
      const h = await head(image, fetchImpl);
      mark = h.body ? readStillFit(h.body) : null;
    }
    facts.stillProblem = stillFramingProblem({ aiMeta: meta, imageUrl: image, mark }) || "";
  }
  const igFraming = await gatherInstagramFraming(post, __spreadProps(__spreadValues({}, probes), { fetchImpl }));
  if (igFraming !== void 0) facts.instagramFraming = igFraming;
  const thumb = typeof meta.thumbnailUrl === "string" ? meta.thumbnailUrl : "";
  if (network && (video || ((_b = post.imageUrls) == null ? void 0 : _b.length))) {
    try {
      const creative = await approveCreativeProblems(
        { channel: post.channel, format: post.format, imageUrls: post.imageUrls, videoUrl: video || null, linkUrl: post.linkUrl || null, thumbnailUrl: thumb || null, aiMeta: meta },
        fetchImpl,
        { strict: probes.strictMedia !== false }
      );
      facts.creativeErrors = creative.errors.filter((e) => !/thumbnail/i.test(e.message)).map((e) => ({ message: e.message }));
    } catch (e) {
      facts.creativeErrors = null;
    }
    const status = {};
    const types = {};
    for (const url of [video, ...post.imageUrls || []].filter((u) => /^https:\/\//i.test(String(u)))) {
      const h = await head(url, fetchImpl, 1);
      if (h.status) {
        status[url] = h.status;
        types[url] = h.contentType;
      }
    }
    facts.mediaStatus = status;
    facts.mediaContentType = types;
  }
  if (network && image && !video && ["linkedin", "instagram", "google_business"].includes(socialChannelOf(post.channel) || String(post.channel || "").toLowerCase()) && /^https:\/\//i.test(image)) {
    const probed = probes.probeImageSize ? await probes.probeImageSize(image).catch(() => null) : await probeRemoteMedia(image, "image", fetchImpl);
    facts.imageSizes = { [image]: probed && probed.width && probed.height ? { width: probed.width, height: probed.height } : null };
  }
  if (video) facts.videoTiming = await gatherVideoTiming(post, probes);
  const wantPalette = Boolean((_c = brand.palette) == null ? void 0 : _c.length);
  const wantText = isScreenshotImage(meta);
  if (image && !video && (wantPalette || wantText) && (probes.probeImagePixels || network && /^https:\/\//i.test(image))) {
    const px = probes.probeImagePixels ? await probes.probeImagePixels(image).catch(() => null) : await decodeImagePixels(image, fetchImpl);
    if (px) {
      if (wantPalette) facts.imageColors = imageColorStats(px);
      if (wantText) {
        const lh = estimateTextLineHeightPx(px);
        facts.screenshotText = lh === null ? null : { imageWidth: px.width, lineHeightPx: lh };
      }
    }
  }
  if (video && (meta.videoWidth == null || meta.videoStreamDurations == null)) {
    const file = probes.probeVideoFile ? await probes.probeVideoFile(video).catch(() => null) : network && /^https:\/\//i.test(video) ? await measureVideoFile(video, probes.deadlineAt) : null;
    if (file) {
      facts.videoFile = file;
      if (!facts.videoTiming && file.durationSec) facts.videoTiming = { durationSec: file.durationSec, voiceoverSec: null, words: null, minSceneSec: null };
      else if (facts.videoTiming && facts.videoTiming.durationSec == null && file.durationSec) facts.videoTiming = __spreadProps(__spreadValues({}, facts.videoTiming), { durationSec: file.durationSec });
    }
  }
  if (video && facts.videoTiming && facts.videoTiming.minSceneSec == null) {
    const d2 = (_d = facts.videoTiming.durationSec) != null ? _d : null;
    const min = probes.probeMinScene ? await probes.probeMinScene(video, d2).catch(() => null) : network && /^https:\/\//i.test(video) ? await measureMinSceneSec(video, d2, probes.deadlineAt) : null;
    if (min != null) facts.videoTiming = __spreadProps(__spreadValues({}, facts.videoTiming), { minSceneSec: min });
  }
  if (video && probes.probeVoicePace && (((_e = facts.videoTiming) == null ? void 0 : _e.words) == null || ((_f = facts.videoTiming) == null ? void 0 : _f.voiceoverSec) == null || stampUnderPaceFloor(post, brand, facts.videoTiming))) {
    const pace = await probes.probeVoicePace(video).catch(() => null);
    if (pace) {
      facts.voicePace = pace;
      const split = pace.hook && pace.body ? { hookWords: pace.hook.words, hookSec: pace.hook.spokenSec, bodyWords: pace.body.words, bodySec: pace.body.spokenSec } : {};
      facts.videoTiming = __spreadValues(__spreadProps(__spreadValues({ durationSec: null, minSceneSec: null }, facts.videoTiming || {}), { words: pace.words, voiceoverSec: pace.spokenSec, spoken: true }), split);
    }
  }
  if (probes.probeImageVision && image && !video) {
    try {
      facts.imageVision = await probes.probeImageVision(post, brand);
    } catch (e) {
      facts.imageVision = null;
    }
  }
  if (network && thumb && /^https:\/\//i.test(thumb)) {
    const h = await head(thumb, fetchImpl, 1);
    facts.thumbnailBytes = h.length;
  }
  if (image && !video && probes.readImageFactsStamp !== false) {
    const stamped = stampedImageFacts(post, brand);
    if (stamped.imageSizes && ((_g = facts.imageSizes) == null ? void 0 : _g[image]) == null) facts.imageSizes = __spreadValues(__spreadValues({}, facts.imageSizes || {}), stamped.imageSizes);
    if (stamped.creativeErrors && facts.creativeErrors == null) facts.creativeErrors = stamped.creativeErrors;
    if (stamped.imageColors && facts.imageColors == null && Boolean((_h = brand.palette) == null ? void 0 : _h.length)) facts.imageColors = stamped.imageColors;
    if (stamped.screenshotText && facts.screenshotText == null && isScreenshotImage(meta)) facts.screenshotText = stamped.screenshotText;
    if (stamped.imageVision && facts.imageVision == null) facts.imageVision = stamped.imageVision;
  }
  return facts;
}
async function socialMediaPublishCheck(post, probes = {}) {
  var _a2;
  const fetchImpl = probes.fetchImpl || fetch;
  const urls = [post.videoUrl, ...post.imageUrls || []].map((u) => String(u || "").trim()).filter((u) => /^https:\/\//i.test(u));
  if (!urls.length) return { ok: true };
  const mediaStatus = {};
  const mediaContentType = {};
  for (const url of urls) {
    const h = await head(url, fetchImpl, 1);
    if (h.status) {
      mediaStatus[url] = h.status;
      mediaContentType[url] = h.contentType;
    }
  }
  const checked = { id: "", channel: "", format: "", caption: "", videoUrl: post.videoUrl || void 0, imageUrls: [...post.imageUrls || []] };
  for (const check of [publicPathCheck, publicFetchCheck]) {
    const r = await check.run({ post: checked, stage: "publish", facts: { mediaStatus, mediaContentType } });
    if (r.pass) continue;
    const url = urls.find((u) => {
      var _a3;
      return (_a3 = r.reason) == null ? void 0 : _a3.includes(u.slice(0, 160));
    }) || (typeof r.measured === "string" && urls.includes(r.measured) ? r.measured : urls.find((u) => mediaStatus[u] === r.measured) || urls[0]);
    return { ok: false, reason: r.reason || "Media is not on a public path.", url, status: (_a2 = mediaStatus[url]) != null ? _a2 : null, checkId: check.id };
  }
  return { ok: true };
}
async function socialMediaPublishHoldReason(post, probes = {}) {
  const r = await socialMediaPublishCheck(post, probes);
  if (r.ok) return null;
  if (typeof r.status === "number" && r.status >= 500) return null;
  return `Held: ${r.reason} Approve the post again (it moves the video to staff-video/approved/), or make the media again.`;
}
async function decodeImagePixels(url, fetchImpl = fetch, maxWidth = 1600) {
  try {
    const res = await fetchImpl(url, { signal: AbortSignal.timeout(1e4) });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const mod = await import("sharp").catch(() => null);
    const sharp = (mod == null ? void 0 : mod.default) || mod;
    if (typeof sharp !== "function") return null;
    const out = await sharp(buf).resize({ width: maxWidth, withoutEnlargement: true }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    return { width: out.info.width, height: out.info.height, data: new Uint8Array(out.data) };
  } catch (e) {
    return null;
  }
}
function stampUnderPaceFloor(post, brand, t) {
  var _a2, _b;
  if (!t || t.spoken || !(Number(t.words) > 0) || !(Number((_a2 = t.voiceoverSec) != null ? _a2 : t.durationSec) > 0)) return false;
  const band = socialPostPaceBand(post, brand);
  return Number(t.words) / Number((_b = t.voiceoverSec) != null ? _b : t.durationSec) < band.min;
}
var num3, SCENE_CUT_THRESHOLD;
var init_facts = __esm({
  "src/preflight/facts.ts"() {
    "use strict";
    init_visual_checks();
    init_creative_specs();
    init_image_overlay();
    init_media_conform();
    init_video_shake_policy();
    init_checks();
    init_pace_checks();
    init_shorts_pace();
    init_image_facts_stamp();
    num3 = (v) => {
      const n = typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number(v) : NaN;
      return Number.isFinite(n) && n > 0 ? n : null;
    };
    SCENE_CUT_THRESHOLD = 0.3;
  }
});

// src/server/index.ts
var server_exports = {};
__export(server_exports, {
  CHECK_ONLY_FINAL_QA_DEPS: () => CHECK_ONLY_FINAL_QA_DEPS,
  CHECK_ONLY_RERUN_MAX_IDS: () => CHECK_ONLY_RERUN_MAX_IDS,
  DESK_FIELDS: () => DESK_FIELDS,
  FINAL_QA_CHECKS: () => FINAL_QA_CHECKS,
  FINAL_QA_MAX_OUTPUT_TOKENS: () => FINAL_QA_MAX_OUTPUT_TOKENS,
  FINAL_QA_MAX_TRIES: () => FINAL_QA_MAX_TRIES,
  FINAL_QA_MODEL: () => FINAL_QA_MODEL,
  FINAL_QA_MODEL_TRIES: () => FINAL_QA_MODEL_TRIES,
  FINAL_QA_PROMPT_VERSION: () => FINAL_QA_PROMPT_VERSION,
  FINAL_QA_TIMEOUT_MS: () => FINAL_QA_TIMEOUT_MS,
  HELD_RECHECK_LIMIT: () => HELD_RECHECK_LIMIT,
  PUBLISH_GATE_BACKFILL_BUDGET_MS: () => PUBLISH_GATE_BACKFILL_BUDGET_MS,
  PUBLISH_GATE_BACKFILL_CONCURRENCY: () => PUBLISH_GATE_BACKFILL_CONCURRENCY,
  PUBLISH_GATE_BACKFILL_LIMIT: () => PUBLISH_GATE_BACKFILL_LIMIT,
  QA_FALSE_POSITIVE_META: () => QA_FALSE_POSITIVE_META,
  SOCIAL_BANNED_BRANDING: () => SOCIAL_BANNED_BRANDING,
  SYSTEM_FIX_RERUN_LEAD_MINUTES: () => SYSTEM_FIX_RERUN_LEAD_MINUTES,
  WHISPER_MODEL: () => WHISPER_MODEL,
  adminDeskAction: () => adminDeskAction,
  adminDeskPayload: () => adminDeskPayload,
  adminDeskQueryFromUrl: () => adminDeskQueryFromUrl,
  appendFixGapsCauses: () => appendFixGapsCauses,
  assertBusinessRocketDesk: () => assertBusinessRocketDesk,
  assertDeskColumns: () => assertDeskColumns,
  assertSocialDesk: () => assertSocialDesk,
  backfillPreGateRows: () => backfillPreGateRows,
  bannedBrandingHits: () => bannedBrandingHits,
  businessRocketAccountsSql: () => businessRocketAccountsSql,
  businessRocketDeletePostSql: () => businessRocketDeletePostSql,
  businessRocketLibrarySql: () => businessRocketLibrarySql,
  businessRocketPostsSql: () => businessRocketPostsSql,
  businessRocketQueueSql: () => businessRocketQueueSql,
  checkBrandCardPresent: () => checkBrandCardPresent,
  checkOnlyFinalQaResult: () => checkOnlyFinalQaResult,
  columnIsReal: () => columnIsReal,
  columnsInCreateTable: () => columnsInCreateTable,
  createBoardAlertSink: () => createBoardAlertSink,
  createDeskLogStore: () => createDeskLogStore,
  createDeskVerifierStore: () => createDeskVerifierStore,
  createPreflightCardFiler: () => createPreflightCardFiler,
  createSocialStore: () => createSocialStore,
  deskColumnsWithNulls: () => deskColumnsWithNulls,
  deskPostToVerifiable: () => deskPostToVerifiable,
  deskSelectList: () => deskSelectList,
  deskSnapshotSql: () => deskSnapshotSql,
  ffmpegAvailable: () => ffmpegAvailable,
  fileHeldRowsCard: () => fileHeldRowsCard,
  finalQaDetail: () => finalQaDetail,
  finalQaFixDirectives: () => finalQaFixDirectives,
  finalQaPrompt: () => finalQaPrompt,
  gatherInstagramFraming: () => gatherInstagramFraming,
  gatherSocialPreflightFacts: () => gatherSocialPreflightFacts,
  gatherVideoTiming: () => gatherVideoTiming,
  instagramFramingProblem: () => instagramFramingProblem,
  makeVideoProxy: () => makeVideoProxy,
  measureMinSceneSec: () => measureMinSceneSec,
  measureVideoFile: () => measureVideoFile,
  measureVoicePace: () => measureVoicePace,
  minSceneFromCuts: () => minSceneFromCuts,
  openingLine: () => openingLine,
  openingRubricFailures: () => openingRubricFailures,
  parseCheckOnlyRerunBody: () => parseCheckOnlyRerunBody,
  parseFinalQaAnswer: () => parseFinalQaAnswer,
  preflightGlobalFixCardDone: () => preflightGlobalFixCardDone,
  preflightGlobalFixMarker: () => preflightGlobalFixMarker,
  qaFalsePositiveBody: () => qaFalsePositiveBody,
  qaFalsePositiveCodes: () => qaFalsePositiveCodes,
  quoteIsVerbatim: () => quoteIsVerbatim,
  readSystemFixLink: () => readSystemFixLink,
  runAlertPathChecks: () => runAlertPathChecks,
  runAlertPathSelfTest: () => runAlertPathSelfTest,
  runCheckOnlyRerun: () => runCheckOnlyRerun,
  runCheckOnlyRerunBatch: () => runCheckOnlyRerunBatch,
  runMediaTool: () => runMediaTool,
  runSocialFinalQa: () => runSocialFinalQa,
  sameNameDeskColumns: () => sameNameDeskColumns,
  seenSystemFixKeys: () => seenSystemFixKeys,
  shippedSystemFixes: () => shippedSystemFixes,
  socialClaimLockKey: () => socialClaimLockKey,
  socialFixGaps: () => socialFixGaps,
  socialMediaPublishCheck: () => socialMediaPublishCheck,
  socialMediaPublishHoldReason: () => socialMediaPublishHoldReason,
  socialPostChecklist: () => socialPostChecklist,
  socialPreflightAction: () => socialPreflightAction,
  socialPreflightNotify: () => socialPreflightNotify,
  systemFixRerunSlot: () => systemFixRerunSlot,
  voicePaceFromWords: () => voicePaceFromWords
});
module.exports = __toCommonJS(server_exports);

// src/server/queue.ts
var IDENT = /^[a-z][a-z0-9_]*$/;
var NULL_EXPR = "null::text";
function ident(name) {
  if (!IDENT.test(name)) throw new Error("Invalid social table name");
  return name;
}
var DESK_FIELDS = {
  posts: [
    "id",
    "workspace_id",
    "channel",
    "format",
    "caption",
    "title",
    "link_url",
    "image_urls",
    "video_url",
    "visibility",
    "scheduled_at",
    "status",
    "attempts",
    "external_id",
    "external_url",
    "published_visibility",
    "error_code",
    "last_error",
    "source_ref",
    "created_by",
    "approved_by",
    "approved_at",
    "published_at",
    "created_at",
    "ai_meta"
  ],
  accounts: [
    "id",
    "workspace_id",
    "channel",
    "provider",
    "external_id",
    "label",
    "meta",
    "status",
    "last_error",
    "connected_by",
    "updated_at",
    "app_key",
    "app_scope",
    "expires_at",
    "last_checked_at",
    "health"
  ],
  pending: ["id", "provider", "channel", "payload_enc"]
};
function columnIsReal(mapped) {
  return typeof mapped === "string" && mapped !== NULL_EXPR && IDENT.test(mapped);
}
function deskSelectList(table, columns) {
  return DESK_FIELDS[table].map((field) => columnExpr(field, columns[table][field] || field)).join(", ");
}
function columnExpr(field, mapped) {
  if (mapped === NULL_EXPR) return `null::text as ${ident(field)}`;
  const column = ident(mapped);
  return column === field ? column : `${column} as ${ident(field)}`;
}
function sameNameDeskColumns() {
  const out = {};
  for (const table of Object.keys(DESK_FIELDS)) {
    const row = {};
    for (const field of DESK_FIELDS[table]) row[field] = field;
    out[table] = row;
  }
  return out;
}
function deskColumnsWithNulls(base, nulls) {
  const next = sameNameDeskColumns();
  for (const table of Object.keys(DESK_FIELDS)) {
    for (const field of DESK_FIELDS[table]) next[table][field] = base[table][field];
    for (const field of nulls[table] || []) {
      if (!DESK_FIELDS[table].includes(field)) {
        throw new Error(`Social desk ${table}.${field} is not a queue field.`);
      }
      next[table][field] = NULL_EXPR;
    }
  }
  return next;
}
function columnsInCreateTable(sql, table) {
  var _a2;
  const name = ident(table);
  const create = new RegExp(`create table(?: if not exists)? ${name} \\(([\\s\\S]*?)\\n\\s*\\)`, "i");
  const body = (_a2 = sql.match(create)) == null ? void 0 : _a2[1];
  if (!body) throw new Error(`Social desk schema has no create table for ${name}.`);
  const cols = [];
  for (const line of body.split("\n")) {
    const match = line.trim().match(/^([a-z][a-z0-9_]*)\s+/);
    if (!match) continue;
    if (["primary", "unique", "constraint", "check", "foreign"].includes(match[1])) continue;
    cols.push(match[1]);
  }
  const alter = new RegExp(`alter table ${name} add column if not exists ([a-z][a-z0-9_]*)`, "gi");
  for (const match of sql.matchAll(alter)) cols.push(match[1]);
  return cols;
}
function assertDeskColumns(columns, present) {
  for (const table of Object.keys(DESK_FIELDS)) {
    const have = new Set(present[table]);
    for (const field of DESK_FIELDS[table]) {
      const mapped = columns[table][field];
      if (!mapped) throw new Error(`Social desk ${table}.${field} is not mapped.`);
      if (mapped === NULL_EXPR) continue;
      if (!IDENT.test(mapped)) {
        throw new Error(`Social desk ${table}.${field} mapping is not a column name or null.`);
      }
      if (!have.has(mapped)) {
        throw new Error(`Social desk ${table}.${field} maps to ${mapped}, which this brand's table does not have.`);
      }
    }
  }
}
function deskSnapshotSql(tables, columns = sameNameDeskColumns()) {
  for (const table of Object.keys(DESK_FIELDS)) {
    for (const field of DESK_FIELDS[table]) {
      const mapped = columns[table][field];
      if (mapped !== NULL_EXPR && !IDENT.test(mapped || "")) {
        throw new Error(`Social desk ${table}.${field} mapping is not a column name or null.`);
      }
    }
  }
  const posts = ident(tables.posts);
  const accounts = ident(tables.accounts);
  const pending = ident(tables.pending);
  const postList = DESK_FIELDS.posts.map((field) => columnExpr(field, columns.posts[field])).join(", ");
  const postFields = DESK_FIELDS.posts.map((field) => ident(field)).join(", ");
  const accountList = DESK_FIELDS.accounts.map((field) => columnExpr(field, columns.accounts[field])).join(", ");
  const pendingList = DESK_FIELDS.pending.map((field) => columnExpr(field, columns.pending[field])).join(", ");
  return `select
    (select coalesce(json_agg(q order by q.scheduled_at desc nulls last), '[]'::json) from (
      select ${postFields}
      from (
        select ${postList},
               row_number() over (
                 partition by case
                   when status = 'publishing' then 'scheduled'
                   else status
                 end
                 order by scheduled_at desc nulls last, created_at desc
               ) as desk_rn
        from ${posts}
        where workspace_id = $1
          and status in ('draft', 'scheduled', 'publishing', 'failed', 'published')
      ) ranked
      where desk_rn <= $2
    ) q) as posts,
    (select coalesce(json_object_agg(bucket, c), '{}'::json) from (
      select case
               when status = 'publishing' then 'scheduled'
               else status
             end as bucket,
             count(*)::int as c
      from ${posts}
      where workspace_id = $1
        and status in ('draft', 'scheduled', 'publishing', 'failed', 'published')
      group by 1
    ) counts) as status_counts,
    (select coalesce(json_agg(a), '[]'::json) from (
      select ${accountList}
      from ${accounts}
      where workspace_id = $1
    ) a) as accounts,
    (select coalesce(json_agg(p), '[]'::json) from (
      select ${pendingList}
      from ${pending}
      where workspace_id = $1
        and created_at > now() - ($3 || ' minutes')::interval
      order by created_at desc
      limit 20
    ) p) as pending`;
}
function businessRocketQueueSql() {
  return `select
    (select coalesce(json_agg(q order by coalesce(q.scheduled_at, q.created_at) desc), '[]'::json) from (
      select id, workspace_id, status, body, media_asset_ids, networks,
             scheduled_at, published_at, utm, ai_meta, external_post_ids,
             link_url, error, created_by, created_at, updated_at, media
      from (
        select p.id, p.workspace_id, p.status, p.body, p.media_asset_ids, p.networks,
               p.scheduled_at, p.published_at, p.utm, p.ai_meta, p.external_post_ids,
               p.link_url, p.error, p.created_by, p.created_at, p.updated_at,
               coalesce((
                 select json_agg(json_build_object(
                   'id', m.id, 'url', m.url, 'kind', m.kind, 'mimeType', m.mime_type
                 ))
                 from media_assets m
                 where m.id = any(p.media_asset_ids)
               ), '[]'::json) as media,
               row_number() over (
                 partition by p.status
                 order by coalesce(p.scheduled_at, p.created_at) desc
               ) as desk_rn
        from social_posts p
        where p.workspace_id = $1
          and p.status in ('draft', 'scheduled', 'failed', 'published')
      ) ranked
      where desk_rn <= $2
    ) q) as posts,
    (select coalesce(json_object_agg(status, c), '{}'::json) from (
      select status, count(*)::int as c
      from social_posts
      where workspace_id = $1
        and status in ('draft', 'scheduled', 'failed', 'published')
      group by status
    ) counts) as status_counts,
    (select coalesce(json_agg(i), '[]'::json) from (
      -- PLAT-631: token health too, so the slot panel counts only healthy accounts. Read through
      -- to_jsonb so a database without the health column still answers (health is then null).
      -- PLAT-653: workspace, Page id and linked Instagram too, so the panel judges the row with the
      -- shared socialAccountUsable (Page pin, a Meta row's Instagram) exactly like Admin.
      select s.platform, s.status, s.account_label, to_jsonb(s) ->> 'health' as health,
             s.workspace_id, s.external_account_id,
             s.meta ->> 'pageId' as page_id, s.meta ->> 'igUserId' as ig_user_id
      from social_integrations s
      where s.workspace_id = $1
    ) i) as connections`;
}

// src/screenshot-rules.ts
var SOCIAL_BANNED_BRANDING = [
  "Stone Hill",
  "SHMS",
  "shmspto",
  "Spring Hill",
  "Panthers",
  "The Cove",
  "Bank of America",
  "Riverside",
  "The Perch",
  "Fairhaven"
];
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function bannedBrandingHits(text3, extra = []) {
  const t = String(text3 || "");
  return [...SOCIAL_BANNED_BRANDING, ...extra].filter((name) => new RegExp(`(^|[^A-Za-z0-9])${escapeRe(name)}($|[^A-Za-z0-9])`, "i").test(t));
}
function squashName(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}
var clean = (v) => [...new Set((v || []).map((x) => String(x || "").trim()).filter(Boolean))];
function allowedDemoScreenshots(rules, extraBanned = []) {
  if (!rules) return null;
  const banned = bannedNamesFor(extraBanned).map(squashName).filter(Boolean);
  const ok = (x) => bannedBrandingHits(x, extraBanned).length === 0 && !banned.some((b) => squashName(x).includes(b));
  const names = clean(rules.names).filter(ok);
  const domains = clean(rules.domains).map((d2) => d2.toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "")).filter(ok);
  return names.length || domains.length ? { names, domains } : null;
}
function peopleRuleLine(brandName, allowedPeople) {
  const allowed = clean(allowedPeople || []);
  return allowed.length ? `NO OTHER PEOPLE: ${brandName} never posts images of people (stock photos and Unsplash included), except ${allowed.join(", ")}. Count a person as ${allowed.length > 1 ? "one of them" : "them"} only when the post identifies them (their name in the image, or the caption names them or speaks as them about themselves); never guess from a face. Anyone else is not allowed.` : `NO PEOPLE: ${brandName} never posts images of people (stock photos and Unsplash included).`;
}
function bannedNamesFor(extra = []) {
  return clean([...SOCIAL_BANNED_BRANDING, ...extra]);
}
function demoScreenshotRuleLines(brandName, rules, extraBanned = []) {
  const allowed = allowedDemoScreenshots(rules, extraBanned);
  if (!allowed) return [];
  const sites = [allowed.names.length ? allowed.names.join(", ") : "", allowed.domains.length ? `(${allowed.domains.join(", ")})` : ""].filter(Boolean).join(" ");
  return [
    `ALLOWED DEMO SCREENSHOTS: ${brandName}'s own demo and example sites are ${sites}. A screenshot of one of them may be the post's image.`,
    `- Such a screenshot is ${brandName}'s own work: its names, logos, colors and domain count as ${brandName}'s brand (not another company), and it shows what a caption about ${brandName}'s product or sites talks about.`,
    "- It passes ONLY when it is readable at phone feed size and fully in frame. Unreadable (tiny or blurred text) fails readability; cropped or cut off (the page, a heading, a card or a button cut by the edge of the image) fails the framing.",
    `- These names are still banned inside the screenshot and fail it: ${bannedNamesFor(extraBanned).join(", ")}.`
  ];
}

// src/image-vision.ts
var MAX_IMAGE_BYTES = 8 * 1024 * 1024;
function imageVisionReviewFlag(post, vision) {
  const image = String((post.imageUrls || [])[0] || "").trim();
  if (!image || String(post.videoUrl || "").trim() || vision) return "";
  return "Flagged for review: the image was not compared with the caption (the vision check did not run). Look at the image before it goes out.";
}

// src/preflight-evidence.ts
function obj(v) {
  if (v && typeof v === "object" && !Array.isArray(v)) return v;
  if (typeof v === "string" && v.trim().startsWith("{")) {
    try {
      const j = JSON.parse(v);
      return j && typeof j === "object" && !Array.isArray(j) ? j : null;
    } catch (e) {
      return null;
    }
  }
  return null;
}
var str = (v) => typeof v === "string" ? v.trim() : "";
function imageEvidenceOf(meta) {
  const m = meta && typeof meta === "object" ? meta : {};
  const creditRaw = obj(m.imageCredit);
  const pool = obj(m.imagePool);
  const source = str(m.imageMixSource) || str(m.imageSource) || str(creditRaw == null ? void 0 : creditRaw.source) || str(pool == null ? void 0 : pool.source);
  const sourceUrl = str(m.imageSourceUrl) || str(m.galleryUrl) || str(m.imageOriginalUrl) || str(creditRaw == null ? void 0 : creditRaw.recycledFrom);
  const query = str(pool == null ? void 0 : pool.query) || str(creditRaw == null ? void 0 : creditRaw.query) || str(m.imageQuery);
  const credit = creditRaw ? Object.fromEntries(
    ["photographer", "photoUrl", "profileUrl", "photoId", "recycledFrom", "model"].map((k) => [k, str(creditRaw[k])]).filter(([, v]) => v)
  ) : null;
  if (!source && !sourceUrl && !query && !(credit && Object.keys(credit).length)) return null;
  return { source, sourceUrl, credit: credit && Object.keys(credit).length ? credit : null, query };
}

// src/server/store.ts
init_creative_specs();
init_geo_hashtags();
init_policy();

// src/publish-proof.ts
var SOCIAL_UNVERIFIED_CODE = "unverified";
var PLACEHOLDERS = /* @__PURE__ */ new Set(["", "manual", "manual_pending", "manual-pending", "pending", "gbp_manual_pending", "null", "undefined"]);
function isPlatformUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && !/(^|\.)buffer\.com$/i.test(u.hostname);
  } catch (e) {
    return false;
  }
}
function platformPostProof(result3) {
  var _a2, _b;
  const id = String((_a2 = result3 == null ? void 0 : result3.externalId) != null ? _a2 : "").trim();
  const url = String((_b = result3 == null ? void 0 : result3.url) != null ? _b : "").trim();
  const idOk = Boolean(id) && !PLACEHOLDERS.has(id.toLowerCase()) && !/^buffer[:_]/i.test(id);
  const urlOk = Boolean(url) && isPlatformUrl(url);
  if (idOk || urlOk) return { ok: true, externalId: idOk ? id : "", url: urlOk ? url : "" };
  if (/^buffer[:_]/i.test(id)) return { ok: false, reason: "Buffer took the post, but no platform post id or live link came back." };
  if (id && PLACEHOLDERS.has(id.toLowerCase())) return { ok: false, reason: `The publish step stored a placeholder ("${id}") instead of the platform post id.` };
  return { ok: false, reason: "The platform returned no post id or live link, so the post cannot be confirmed live." };
}
function networkOf2(channel) {
  const c = String(channel || "").trim().toLowerCase();
  if (c === "meta" || c === "facebook_page") return "facebook";
  if (c === "gbp" || c === "google") return "google_business";
  return c;
}
function platformPostUrl(channel, externalId) {
  const id = String(externalId != null ? externalId : "").trim();
  if (!id) return "";
  if (/^https:\/\//i.test(id)) return isPlatformUrl(id) ? id : "";
  if (PLACEHOLDERS.has(id.toLowerCase()) || /^buffer[:_]/i.test(id) || /^manual/i.test(id)) return "";
  switch (networkOf2(channel)) {
    case "facebook":
      return /^[0-9]+(_[0-9]+)?$/.test(id) ? `https://www.facebook.com/${id}` : "";
    case "linkedin":
      return /^urn:li:(share|ugcPost|activity):[0-9A-Za-z_-]+$/.test(id) ? `https://www.linkedin.com/feed/update/${encodeURIComponent(id)}` : "";
    case "youtube":
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? `https://youtu.be/${id}` : "";
    default:
      return "";
  }
}
function withPlatformPostUrl(channel, result3) {
  var _a2;
  const url = String((_a2 = result3.url) != null ? _a2 : "").trim();
  if (url && isPlatformUrl(url)) return result3;
  const built = platformPostUrl(channel, result3.externalId);
  return built ? __spreadProps(__spreadValues({}, result3), { url: built }) : result3;
}
function storedLiveLink(channel, stored) {
  var _a2;
  const url = String((_a2 = stored.externalUrl) != null ? _a2 : "").trim();
  if (url && isPlatformUrl(url)) return url;
  return platformPostUrl(channel, stored.externalId);
}

// src/publish-now.ts
var PUBLISH_LOG_MAX = 50;
function readPublishLog(meta) {
  const raw = meta && Array.isArray(meta.publishLog) ? meta.publishLog : [];
  return raw.filter((e) => Boolean(e) && typeof e === "object").map((e) => __spreadValues(__spreadValues(__spreadValues({
    at: String(e.at || ""),
    actor: String(e.actor || ""),
    action: String(e.action || "")
  }, typeof e.reason === "string" ? { reason: e.reason } : {}), e.result === "ok" || e.result === "failed" || e.result === "refused" ? { result: e.result } : {}), typeof e.detail === "string" ? { detail: e.detail } : {})).filter((e) => e.at && e.action);
}
function withPublishLog(meta, entry) {
  const base = __spreadValues({}, meta || {});
  const next = __spreadValues(__spreadValues(__spreadValues({
    at: entry.at || (/* @__PURE__ */ new Date()).toISOString(),
    actor: String(entry.actor || "").slice(0, 200),
    action: entry.action
  }, entry.reason ? { reason: String(entry.reason).slice(0, 500) } : {}), entry.result ? { result: entry.result } : {}), entry.detail ? { detail: String(entry.detail).slice(0, 500) } : {});
  base.publishLog = [...readPublishLog(base), next].slice(-PUBLISH_LOG_MAX);
  return base;
}

// src/server/store.ts
init_pre_publish();

// ../board-notify/dist/index.js
var import_crypto = require("crypto");
var TEST_BRAND = /^(hskrg-test|qa-|qa_|demo|test-|post_qa_revoke_)/i;
function slug(v) {
  return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function oneLine(v, max) {
  return String(v || "").replace(/[\r\n]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max);
}
function preflightRollMarker(brand, day, desk = "Social") {
  const d2 = slug(desk);
  return !d2 || d2 === "social" ? `<!-- preflight-day-roll:${slug(brand)}:${day} -->` : `<!-- preflight-day-roll:${slug(brand)}:${d2}:${day} -->`;
}
function preflightRollSeenMarker(desk, itemId) {
  return `<!-- preflight-roll-seen:${alertKey(`${slug(desk)}:${itemId}`)} -->`;
}
function preflightRollTitle(e, day) {
  return oneLine(`[Preflight] ${e.brandLabel || e.brand} ${e.desk || "Social"} ${day}`, 180);
}
function preflightCardLabels(e) {
  return ["preflight", `brand:${slug(e.brand)}`, `desk:${slug(e.desk)}`, "owner:claude"];
}
function redact(text3, apiKey) {
  const out = String(text3 || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|token)=([^&\s]+)/gi, "$1=[redacted]");
  return apiKey ? out.split(apiKey).join("[redacted]") : out;
}
function stripMd(v) {
  return v.replace(/\*\*|__|`/g, "").replace(/^#+\s*/, "");
}
function preflightOneLineReason(body) {
  const text3 = String(body || "");
  const why = text3.match(/Why it failed:\**\s*(.+)/i);
  if (why) return oneLine(stripMd(why[1]), 240);
  const first = text3.split(/\r?\n/).map((l) => l.trim()).find(Boolean) || "";
  return oneLine(stripMd(first), 240);
}
function channelOf4(e) {
  if (e.channel) return oneLine(e.channel, 40);
  const m = String(e.body || "").match(/^Target: [^\n]*? on ([^\s.]+)\./m);
  return m ? m[1] : "";
}
function preflightBoardClient(cfg) {
  const headers = { Authorization: `Bearer ${cfg.apiKey}`, "x-org-id": cfg.org, "Content-Type": "application/json" };
  const send = (method, path2, body) => (assertNoRealBoardInTests(cfg.fetchImpl), cfg.fetchImpl)(`${cfg.baseUrl}${path2}`, { method, headers, body: body === void 0 ? void 0 : JSON.stringify(body) });
  const call = async (method, path2, body) => {
    const res = await send(method, path2, body);
    if (!res.ok) throw new Error(`board ${method} ${path2.split("?")[0]} -> ${res.status}`);
    return res.json().catch(() => ({}));
  };
  return {
    async search(text3, opts) {
      const q = encodeURIComponent(text3.replace(/<!-- | -->/g, ""));
      const data = await call("GET", `/api/issues?includeDone=${(opts == null ? void 0 : opts.includeDone) ? "true" : "false"}&q=${q}`);
      const issues = Array.isArray(data == null ? void 0 : data.issues) ? data.issues : [];
      const out = [];
      for (const i of issues) {
        if (String(i.description || "").includes(text3)) {
          out.push(i);
          continue;
        }
        const full = await call("GET", `/api/issues/${encodeURIComponent(i.id)}`);
        if ((full == null ? void 0 : full.issue) && String(full.issue.description || "").includes(text3)) out.push(full.issue);
      }
      return out;
    },
    async get(idOrKey) {
      var _a2;
      const res = await send("GET", `/api/issues/${encodeURIComponent(idOrKey)}`);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`board GET /api/issues/{id} -> ${res.status}`);
      const data = await res.json().catch(() => ({}));
      return ((_a2 = data == null ? void 0 : data.issue) == null ? void 0 : _a2.id) ? data.issue : null;
    },
    async create(card) {
      var _a2;
      const made = await call("POST", "/api/issues", __spreadProps(__spreadValues({}, card), { status: "new" }));
      if (!((_a2 = made == null ? void 0 : made.issue) == null ? void 0 : _a2.id)) throw new Error("board create returned no id");
      return { id: made.issue.id };
    },
    async update(id, patch) {
      await call("PATCH", `/api/issues/${encodeURIComponent(id)}`, patch);
    },
    async comment(id, body) {
      await call("POST", `/api/issues/${encodeURIComponent(id)}/comments`, { body });
    }
  };
}
var DEFAULT_PREFLIGHT_PARENT_ISSUE = "PLAT-880";
function preflightParentRef(config = {}) {
  var _a2, _b;
  return String((_a2 = config.parentIssue) != null ? _a2 : "").trim() || String((_b = process.env.PREFLIGHT_PARENT_ISSUE) != null ? _b : "").trim() || DEFAULT_PREFLIGHT_PARENT_ISSUE;
}
var parentCache = /* @__PURE__ */ new Map();
async function resolveParent(client, ref, cacheKey, log) {
  var _a2, _b;
  if (parentCache.has(cacheKey)) return (_a2 = parentCache.get(cacheKey)) != null ? _a2 : null;
  let id;
  try {
    id = ((_b = await client.get(ref)) == null ? void 0 : _b.id) || null;
  } catch (e) {
    log(`[preflight] parent ${ref} lookup failed; filing this card without a parent`);
    return null;
  }
  parentCache.set(cacheKey, id);
  if (!id) log(`[preflight] parent ${ref} does not resolve on the board; filing preflight cards without a parent`);
  return id;
}
function failureLine(e, stamp2, apiKey) {
  const channel = channelOf4(e);
  const reason = redact(preflightOneLineReason(e.body), apiKey) || "(no reason given)";
  return [
    `Failed preflight (${stamp2}): post ${oneLine(e.itemId, 80)}${channel ? ` on ${channel}` : ""}`,
    `checks ${e.checkIds.join(", ") || "(none)"}`,
    reason,
    `Staff: ${e.itemUrl || "(no link)"}`
  ].join(" | ");
}
function eventLine(e, stamp2, apiKey) {
  const who = oneLine(e.by || "unknown", 120);
  const why = oneLine(redact(e.reason || "", apiKey), 1e3);
  const item = `post ${oneLine(e.itemId, 80)}${e.itemUrl ? ` (Staff: ${e.itemUrl})` : ""}`;
  return e.event === "overridden" ? `Overridden by ${who} (${stamp2}): ${item}. Reason: ${why || "(none given)"}` : `Passed preflight (${stamp2}): ${item}${e.by ? `, by ${who}` : ""}${why ? `. ${why}` : "."}`;
}
function preflightFalsePositiveMarker(brand, qaCode) {
  return `<!-- preflight-false-positive:${slug(brand)}:${slug(qaCode)} -->`;
}
function preflightFalsePositiveSeenMarker(itemId, versionHash) {
  return `<!-- preflight-fp-seen:${alertKey(`${itemId}:${versionHash}`)} -->`;
}
var PREFLIGHT_FALSE_POSITIVE_LABEL = "preflight-false-positive";
async function fileFalsePositive(e, client, ctx) {
  var _a2;
  const fp = e.falsePositive;
  const label = e.brandLabel || e.brand;
  const marker = preflightFalsePositiveMarker(e.brand, fp.qaCode);
  const seen = preflightFalsePositiveSeenMarker(e.itemId, fp.versionHash);
  const line = [
    `Gemini failed ${fp.qaCode} (${ctx.stamp}): post ${oneLine(e.itemId, 80)} version ${oneLine(fp.versionHash, 12)}`,
    redact(preflightOneLineReason(e.reason || e.body), ctx.apiKey) || "(no reason given)",
    `preflight passed: ${oneLine(fp.preflightPassed.join(", "), 600) || "(none listed)"}`,
    `Staff: ${e.itemUrl || "(no link)"}`
  ].join(" | ");
  const card = (await client.search(marker)).find((c) => c.status !== "done");
  if (card) {
    let description = String(card.description || "");
    if (!description.includes(marker)) description = String(((_a2 = await client.get(card.id)) == null ? void 0 : _a2.description) || "");
    if (description.includes(seen)) return { status: "duplicate", cardId: card.id };
    await client.update(card.id, { description: description.includes(marker) ? description.replace(marker, `${seen}
${marker}`) : `${description}

${seen}
${marker}` });
    await client.comment(card.id, line);
    return { status: "commented", cardId: card.id };
  }
  const made = await client.create({
    title: oneLine(`Preflight false positive: ${fp.qaCode} on ${label} ${e.desk || "Social"}`, 200),
    description: [
      `Gemini final QA failed **${fp.qaCode}** on ${label} posts that passed preflight 100%. Gemini only sees all-green items, so preflight missed something: find the missing or weak check (or the generator) and fix it in the system, not the item. Each post and version is one comment below.`,
      "",
      redact(e.body, ctx.apiKey).slice(0, 2e3),
      "",
      seen,
      marker
    ].join("\n"),
    labels: [...preflightCardLabels({ brand: e.brand, desk: e.desk || "Social" }), PREFLIGHT_FALSE_POSITIVE_LABEL, `qa:${slug(fp.qaCode)}`]
  });
  const parentId = await ctx.parent();
  if (parentId) await client.update(made.id, { parentIssueId: parentId }).catch(() => ctx.log(`[preflight] could not set the parent on the ${label} false-positive card`));
  await client.comment(made.id, line);
  return { status: "created", cardId: made.id };
}
var PREFLIGHT_GLOBAL_FIX_LABEL = "global-fix";
function preflightGlobalFixMarker(brand, checkId) {
  return `<!-- preflight-global-fix:${slug(brand)}:${slug(checkId)} -->`;
}
async function preflightGlobalFixCardDone(marker, opts = {}) {
  var _a2, _b;
  const config = opts.config || {};
  const apiKey = ((_b = (_a2 = config.apiKey) != null ? _a2 : process.env.HSKRG_AGENT_API_KEY) != null ? _b : "").trim();
  if (!opts.client && !apiKey) return null;
  const client = opts.client || preflightBoardClient({ apiKey, baseUrl: (config.baseUrl || process.env.HSKRG_WORK_URL || "https://hskrg-work.vercel.app").replace(/\/$/, ""), org: config.org || "hskrg", fetchImpl: config.fetchImpl || fetch });
  const cards = await client.search(marker, { includeDone: true }).catch(() => null);
  if (!(cards == null ? void 0 : cards.length) || cards.some((c) => c.status !== "done")) return null;
  return { doneCardIds: cards.map((c) => String(c.id)) };
}
async function fileGlobalFix(e, checkId, client, ctx) {
  var _a2, _b;
  const label = e.brandLabel || e.brand;
  const marker = preflightGlobalFixMarker(e.brand, checkId);
  const seen = `<!-- preflight-gf-seen:${alertKey(`${e.itemId}:${((_a2 = e.globalFix) == null ? void 0 : _a2.fingerprint) || ""}`)} -->`;
  const line = [
    `Automatic fixes used for ${checkId} (${ctx.stamp}): post ${oneLine(e.itemId, 80)}`,
    redact(preflightOneLineReason(e.body), ctx.apiKey) || "(no reason given)",
    `Staff: ${e.itemUrl || "(no link)"}`
  ].join(" | ");
  const card = (await client.search(marker)).find((c) => c.status !== "done");
  if (card) {
    let description = String(card.description || "");
    if (!description.includes(marker)) description = String(((_b = await client.get(card.id)) == null ? void 0 : _b.description) || "");
    if (description.includes(seen)) return { status: "duplicate", cardId: card.id };
    await client.update(card.id, { description: description.includes(marker) ? description.replace(marker, `${seen}
${marker}`) : `${description}

${seen}
${marker}` });
    await client.comment(card.id, line);
    return { status: "commented", cardId: card.id };
  }
  const made = await client.create({
    title: oneLine(`System fix needed: ${checkId} on ${label} ${e.desk || "Social"}`, 200),
    description: [
      `${label} items failed **${checkId}** after their automatic fixes. Nothing waits on a person and nothing is passed by hand: fix the generator or the check (global fix), ship it, and the items rerun through the pipeline. Each item is one comment below.`,
      "",
      seen,
      marker
    ].join("\n"),
    labels: [...preflightCardLabels({ brand: e.brand, desk: e.desk || "Social" }), PREFLIGHT_GLOBAL_FIX_LABEL, `check:${slug(checkId)}`]
  });
  const parentId = await ctx.parent();
  if (parentId) await client.update(made.id, { parentIssueId: parentId }).catch(() => ctx.log(`[preflight] could not set the parent on the ${label} system-fix card`));
  await client.comment(made.id, line);
  return { status: "created", cardId: made.id };
}
async function filePreflightCard(e, opts = {}) {
  var _a2, _b, _c, _d, _e;
  const config = opts.config || {};
  const apiKey = ((_b = (_a2 = config.apiKey) != null ? _a2 : process.env.HSKRG_AGENT_API_KEY) != null ? _b : "").trim();
  if (TEST_BRAND.test(e.brand)) return { status: "skipped", reason: "test-brand" };
  if (!opts.client && !apiKey) return { status: "skipped", reason: "no-key" };
  const baseUrl = (config.baseUrl || process.env.HSKRG_WORK_URL || "https://hskrg-work.vercel.app").replace(/\/$/, "");
  const org = config.org || "hskrg";
  const client = opts.client || preflightBoardClient({ apiKey, baseUrl, org, fetchImpl: config.fetchImpl || fetch });
  const log = opts.log || ((m) => console.warn(m));
  const now = (_c = opts.now) != null ? _c : /* @__PURE__ */ new Date();
  const day = now.toISOString().slice(0, 10);
  const stamp2 = `${now.toISOString().slice(11, 16)} UTC`;
  const desk = e.desk || "Social";
  const label = e.brandLabel || e.brand;
  try {
    if (e.falsePositive && e.event === "failed") {
      const parentRef2 = preflightParentRef(config);
      return await fileFalsePositive(e, client, { apiKey, stamp: stamp2, log, parent: () => resolveParent(client, parentRef2, `${baseUrl}|${org}|${parentRef2}`, log) });
    }
    if (((_d = e.globalFix) == null ? void 0 : _d.checkIds.length) && e.event === "failed") {
      const parentRef2 = preflightParentRef(config);
      for (const checkId of e.globalFix.checkIds) await fileGlobalFix(e, checkId, client, { apiKey, stamp: stamp2, log, parent: () => resolveParent(client, parentRef2, `${baseUrl}|${org}|${parentRef2}`, log) });
    }
    const marker = preflightRollMarker(e.brand, day, desk);
    const seen = preflightRollSeenMarker(desk, e.itemId);
    const card = (await client.search(marker)).find((c) => c.status !== "done");
    if (card) {
      if (e.event !== "failed") {
        await client.comment(card.id, eventLine(e, stamp2, apiKey));
        return { status: "commented", cardId: card.id };
      }
      let description = String(card.description || "");
      if (!description.includes(marker)) description = String(((_e = await client.get(card.id)) == null ? void 0 : _e.description) || "");
      if (description.includes(seen)) return { status: "duplicate", cardId: card.id };
      const next = description.includes(marker) ? description.replace(marker, `${seen}
${marker}`) : `${description}

${seen}
${marker}`;
      await client.update(card.id, { description: next });
      await client.comment(card.id, failureLine(e, stamp2, apiKey));
      return { status: "commented", cardId: card.id };
    }
    if (e.event !== "failed") return { status: "skipped", reason: "no-card" };
    const made = await client.create({
      title: preflightRollTitle({ brand: e.brand, brandLabel: e.brandLabel, desk }, day),
      description: [
        `Preflight failures for ${label} ${desk} on ${day} (UTC). One rolling card for the day: each item that fails preflight after its 3 retries is one comment below (post id, channel, check ids, reason, Staff link). Passes and owner overrides are comments too. Open the Staff link for the full review and what it takes to pass.`,
        "",
        seen,
        marker
      ].join("\n"),
      labels: preflightCardLabels({ brand: e.brand, desk })
    });
    const parentRef = preflightParentRef(config);
    const parentId = await resolveParent(client, parentRef, `${baseUrl}|${org}|${parentRef}`, log);
    if (parentId) {
      try {
        await client.update(made.id, { parentIssueId: parentId });
      } catch (e2) {
        log(`[preflight] could not set parent ${parentRef} on the ${label} ${day} preflight card`);
      }
    }
    await client.comment(made.id, failureLine(e, stamp2, apiKey));
    return { status: "created", cardId: made.id };
  } catch (err) {
    return { status: "failed", error: redact(err instanceof Error ? err.message : "board call failed", apiKey).slice(0, 200) };
  }
}
function createPreflightCardFiler(config = {}) {
  return (e) => filePreflightCard(e, { config });
}
var DEFAULTS = { minIntervalMs: 5 * 6e4, repeatNoteEveryMs: 24 * 36e5, maxNoteLines: 40 };
var TEST_BRAND2 = /^(hskrg-test|qa-|qa_|demo|test-|post_qa_revoke_)/i;
var lastSync = /* @__PURE__ */ new Map();
function alertKey(id) {
  const raw = String(id || "").trim().toLowerCase();
  const plain = raw.replace(/[^a-z0-9:._-]/g, "-").replace(/-{2,}/g, "-");
  if (plain && plain.length <= 80 && plain === raw) return plain;
  return `h:${(0, import_crypto.createHash)("sha256").update(raw).digest("hex").slice(0, 20)}`;
}
function brandCardMarker(brand) {
  return `<!-- staff-notifications:${alertKey(brand)} -->`;
}
function brandCardTitle(brandLabel) {
  return `Notifications: ${brandLabel}`;
}
var LINE_RE = /^- \[( |x)\] (.*) <!-- alert:([^ ]+) first=(\S+) last=(\S+) noted=(\S+) -->$/;
function clean2(text3, max = 200) {
  return String(text3 || "").replace(/[\r\n|<>`]+/g, " ").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token)=([^&\s]+)/gi, "$1=[redacted]").replace(/\s{2,}/g, " ").trim().slice(0, max);
}
function formatLine(l) {
  const day = (iso3) => iso3 ? iso3.slice(0, 16).replace("T", " ") : "-";
  const parts = [
    l.severity,
    l.desk,
    l.title,
    `first seen ${day(l.firstSeen)}`,
    `last seen ${day(l.lastSeen)}`,
    l.href ? `[Staff](${l.href})` : "Staff: -"
  ];
  if (l.checked && l.closedNote) parts.push(l.closedNote);
  return `- [${l.checked ? "x" : " "}] ${parts.join(" | ")} <!-- alert:${l.key} first=${l.firstSeen || "-"} last=${l.lastSeen || "-"} noted=${l.noted || "-"} -->`;
}
function parseCard(description) {
  const out = [];
  for (const raw of String(description || "").split("\n")) {
    const m = raw.match(LINE_RE);
    if (!m) continue;
    const parts = m[2].split(" | ");
    const v = (s) => s === "-" ? "" : s;
    const hrefPart = parts[5] || "";
    out.push({
      key: m[3],
      checked: m[1] === "x",
      severity: parts[0] || "",
      desk: parts[1] || "",
      title: parts[2] || "",
      href: hrefPart.startsWith("[Staff](") ? hrefPart.slice(8, -1) : "",
      firstSeen: v(m[4]),
      lastSeen: v(m[5]),
      noted: v(m[6]),
      closedNote: parts.slice(6).join(" | ")
    });
  }
  return out;
}
function renderCard(brand, brandLabel, lines) {
  const open = lines.filter((l) => !l.checked);
  const closed = lines.filter((l) => l.checked).slice(-100);
  return [
    `Staff notifications for ${brandLabel}, filed automatically (PLAT-525). One line per alert, deduped by alert key. Checked means resolved or muted in Staff. This card stays in Backlog; new alerts are also noted in a comment.`,
    "",
    `Open: ${open.length}`,
    "",
    ...open.map(formatLine),
    ...closed.length ? ["", "Closed (latest 100):", "", ...closed.map(formatLine)] : [],
    "",
    brandCardMarker(brand)
  ].join("\n");
}
function absolute(href, staffOrigin) {
  const h = String(href || "").trim();
  if (/^https:\/\//i.test(h)) return clean2(h, 300);
  if (h.startsWith("/") && staffOrigin) return clean2(`${staffOrigin.replace(/\/$/, "")}${h}`, 300);
  return clean2(h, 300);
}
function planSync(opts) {
  var _a2;
  const repeatMs = (_a2 = opts.repeatNoteEveryMs) != null ? _a2 : DEFAULTS.repeatNoteEveryMs;
  const byKey = new Map(opts.existing.map((l) => [l.key, __spreadValues({}, l)]));
  const notes = [];
  const counts = { added: 0, reopened: 0, resolved: 0, muted: 0, noted: 0 };
  const seen = /* @__PURE__ */ new Set();
  const label = (n) => `${clean2(String(n.severity), 12)} | ${clean2(n.desk || n.source, 40)} | ${clean2(n.title)}`;
  for (const n of opts.open) {
    const key = alertKey(n.id);
    if (seen.has(key)) continue;
    seen.add(key);
    const href = absolute(n.href, opts.staffOrigin);
    const prev = byKey.get(key);
    if (!prev) {
      byKey.set(key, {
        key,
        checked: false,
        severity: clean2(String(n.severity), 12),
        desk: clean2(n.desk || n.source, 40),
        title: clean2(n.title),
        href,
        firstSeen: n.firstSeen || opts.now,
        lastSeen: opts.now,
        noted: opts.now,
        closedNote: ""
      });
      notes.push(`- New: ${label(n)}${href ? ` | [Staff](${href})` : ""}`);
      counts.added++;
      continue;
    }
    const wasClosed = prev.checked;
    Object.assign(prev, { checked: false, closedNote: "", lastSeen: opts.now, severity: clean2(String(n.severity), 12), title: clean2(n.title), href: href || prev.href });
    if (wasClosed) {
      prev.noted = opts.now;
      notes.push(`- Back again: ${label(n)}${href ? ` | [Staff](${href})` : ""}`);
      counts.reopened++;
    } else if (!prev.noted || Date.parse(opts.now) - Date.parse(prev.noted) >= repeatMs) {
      prev.noted = opts.now;
      notes.push(`- Still open (first seen ${prev.firstSeen.slice(0, 10)}): ${label(n)}`);
      counts.noted++;
    }
  }
  if (opts.resolveMissing) {
    const mutedKeys = new Set((opts.muted || []).map((m) => alertKey(m.id)));
    for (const l of byKey.values()) {
      if (l.checked || seen.has(l.key)) continue;
      const muted = mutedKeys.has(l.key);
      l.checked = true;
      l.noted = opts.now;
      l.closedNote = `${muted ? "muted" : "resolved"} ${opts.now.slice(0, 16).replace("T", " ")}`;
      notes.push(`- ${muted ? "Muted in Staff" : "Resolved"}: ${l.severity} | ${l.desk} | ${l.title}`);
      counts[muted ? "muted" : "resolved"]++;
    }
  }
  return { lines: [...byKey.values()], notes, counts };
}
function assertNoRealBoardInTests(fetchImpl) {
  const env = typeof process !== "undefined" ? process.env : {};
  if ((env.NODE_TEST_CONTEXT || env.NODE_ENV === "test") && fetchImpl === globalThis.fetch) {
    throw new Error("board-notify: a test reached the real board API. Pass a mocked filer / client / fetchImpl.");
  }
}
function boardClient(cfg) {
  const headers = { Authorization: `Bearer ${cfg.apiKey}`, "x-org-id": cfg.org, "Content-Type": "application/json" };
  const call = async (method, path2, body) => {
    assertNoRealBoardInTests(cfg.fetchImpl);
    const res = await cfg.fetchImpl(`${cfg.baseUrl}${path2}`, { method, headers, body: body === void 0 ? void 0 : JSON.stringify(body) });
    if (!res.ok) throw new Error(`board ${method} ${path2.split("?")[0]} -> ${res.status}`);
    return res.json().catch(() => ({}));
  };
  return {
    find: async (marker) => {
      var _a2;
      const q = encodeURIComponent(marker.replace(/<!-- | -->/g, ""));
      const data = await call("GET", `/api/issues?includeDone=false&q=${q}`);
      const issues = Array.isArray(data == null ? void 0 : data.issues) ? data.issues : [];
      const hits = issues.filter((i) => i.status !== "done" && String(i.description || "").includes(marker));
      if (!hits.length) return null;
      const full = await call("GET", `/api/issues/${encodeURIComponent(hits[0].id)}`);
      return ((_a2 = full == null ? void 0 : full.issue) == null ? void 0 : _a2.description) ? full.issue : hits[0];
    },
    create: async (title, description, labels) => (await call("POST", "/api/issues", { title, description, status: "new", labels })).issue,
    update: async (id, description) => call("PATCH", `/api/issues/${encodeURIComponent(id)}`, { description }),
    comment: async (id, body) => call("POST", `/api/issues/${encodeURIComponent(id)}/comments`, { body })
  };
}
function resolveConfig(config) {
  var _a2, _b, _c, _d, _e;
  return {
    apiKey: ((_b = (_a2 = config.apiKey) != null ? _a2 : process.env.HSKRG_AGENT_API_KEY) != null ? _b : "").trim(),
    baseUrl: (config.baseUrl || process.env.HSKRG_WORK_URL || "https://hskrg-work.vercel.app").replace(/\/$/, ""),
    org: config.org || "hskrg",
    fetchImpl: config.fetchImpl || fetch,
    minIntervalMs: (_c = config.minIntervalMs) != null ? _c : DEFAULTS.minIntervalMs,
    repeatNoteEveryMs: (_d = config.repeatNoteEveryMs) != null ? _d : DEFAULTS.repeatNoteEveryMs,
    maxNoteLines: (_e = config.maxNoteLines) != null ? _e : DEFAULTS.maxNoteLines
  };
}
function safeError(err, apiKey) {
  const msg = err instanceof Error ? err.message : "board sync failed";
  return (apiKey ? msg.split(apiKey).join("[redacted]") : msg).slice(0, 200);
}
async function syncCore(opts) {
  var _a2;
  const cfg = resolveConfig(opts.config);
  if (TEST_BRAND2.test(opts.brand)) return { status: "skipped", reason: "test-brand" };
  if (!cfg.apiKey) return { status: "skipped", reason: "no-key" };
  const nowMs = ((_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date()).getTime();
  const prev = lastSync.get(opts.rateKey);
  if (prev !== void 0 && nowMs - prev < cfg.minIntervalMs) return { status: "skipped", reason: "rate-limited" };
  lastSync.set(opts.rateKey, nowMs);
  const now = new Date(nowMs).toISOString();
  try {
    const board = boardClient(cfg);
    const marker = brandCardMarker(opts.brand);
    let card = await board.find(marker);
    const plan = planSync({
      existing: card ? parseCard(card.description || "") : [],
      open: opts.open,
      muted: opts.muted,
      resolveMissing: opts.resolveMissing,
      now,
      staffOrigin: opts.staffOrigin,
      repeatNoteEveryMs: cfg.repeatNoteEveryMs
    });
    if (!card && !plan.notes.length) return { status: "skipped", reason: "no-change" };
    const description = renderCard(opts.brand, opts.brandLabel, plan.lines);
    let created = false;
    if (!card) {
      const made = await board.create(brandCardTitle(opts.brandLabel), description, ["notifications", `brand:${alertKey(opts.brand)}`]);
      if (!(made == null ? void 0 : made.id)) throw new Error("board create returned no id");
      card = made;
      created = true;
    } else if (description !== card.description) {
      await board.update(card.id, description);
    }
    if (plan.notes.length) {
      const shown = plan.notes.slice(0, cfg.maxNoteLines);
      const more = plan.notes.length - shown.length;
      await board.comment(
        card.id,
        [`Staff notifications update (${now.slice(0, 16).replace("T", " ")} UTC):`, "", ...shown, ...more > 0 ? [`- ...and ${more} more (see the checklist above).`] : []].join("\n")
      );
    }
    return __spreadValues({ status: "synced", cardId: card.id, created }, plan.counts);
  } catch (err) {
    if (prev === void 0) lastSync.delete(opts.rateKey);
    else lastSync.set(opts.rateKey, prev);
    return { status: "failed", error: safeError(err, cfg.apiKey) };
  }
}
function createBoardAlertSink(config = {}) {
  return (alert, now) => syncCore({
    brand: alert.brand,
    brandLabel: alert.brandLabel || alert.brand,
    open: [alert],
    resolveMissing: false,
    staffOrigin: config.staffOrigin,
    now,
    config,
    rateKey: `alert:${alert.brand}:${alertKey(alert.id)}`
  });
}
var ALERT_PATH_TEST_ID = "alert-path-selftest";
var SELFTEST_DUE_MS = 6.5 * 24 * 36e5;
async function runAlertPathSelfTest(opts) {
  var _a2;
  const config = opts.config || {};
  const cfg = resolveConfig(config);
  if (TEST_BRAND2.test(opts.brand)) return { status: "skipped", detail: "test brand" };
  if (!cfg.apiKey) return { status: "failed", detail: "HSKRG_AGENT_API_KEY is not set here: this brand's Staff alerts cannot reach the board." };
  const key = alertKey(ALERT_PATH_TEST_ID);
  const nowDate = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
  const now = nowDate.toISOString();
  try {
    const board = boardClient(cfg);
    const marker = brandCardMarker(opts.brand);
    const before = await board.find(marker);
    const prev = before ? parseCard(before.description || "").find((l) => l.key === key) : void 0;
    if (!opts.force && (prev == null ? void 0 : prev.lastSeen) && nowDate.getTime() - Date.parse(prev.lastSeen) < SELFTEST_DUE_MS) return { status: "not-due", detail: `last self-test ${prev.lastSeen.slice(0, 16)} UTC` };
    const sink = createBoardAlertSink(__spreadProps(__spreadValues({}, config), { minIntervalMs: 0 }));
    const sent = await sink(
      { brand: opts.brand, brandLabel: opts.brandLabel, id: ALERT_PATH_TEST_ID, source: "self-test", severity: "info", title: "Alert path self-test (weekly; closes itself once the line is confirmed)", href: "" },
      nowDate
    );
    if (sent.status === "failed") return { status: "failed", detail: `the sink failed: ${sent.error}` };
    if (sent.status === "skipped") return { status: "failed", detail: `the sink skipped the test alert: ${sent.reason}` };
    const after = await board.find(marker);
    const line = after ? parseCard(after.description || "").find((l) => l.key === key) : void 0;
    if (!after || !line || line.lastSeen !== now) return { status: "failed", detail: "the test alert was sent but its line is not on the brand card" };
    const lines = parseCard(after.description || "").map((l) => l.key === key ? __spreadProps(__spreadValues({}, l), { checked: true, closedNote: `self-test confirmed ${now.slice(0, 16).replace("T", " ")}` }) : l);
    await board.update(after.id, renderCard(opts.brand, opts.brandLabel, lines));
    return { status: "ok", detail: `line confirmed on card ${after.id}` };
  } catch (err) {
    return { status: "failed", detail: safeError(err, cfg.apiKey) };
  }
}
async function checkBrandCardPresent(opts) {
  if (TEST_BRAND2.test(opts.brand)) return { ok: true, status: "skipped", detail: "test brand" };
  if (!(opts.openCount > 0)) return { ok: true, status: "no-open-alerts", detail: "no open Staff alerts" };
  const cfg = resolveConfig(opts.config || {});
  if (!cfg.apiKey) return { ok: false, status: "card-missing", detail: `${opts.openCount} open Staff alert(s) and no board key here, so no card can exist` };
  try {
    const card = await boardClient(cfg).find(brandCardMarker(opts.brand));
    return card ? { ok: true, status: "card-present", detail: `card ${card.id}` } : { ok: false, status: "card-missing", detail: `${opts.openCount} open Staff alert(s) and the board has no "${brandCardTitle(opts.brand)}" card` };
  } catch (err) {
    return { ok: false, status: "unverified", detail: safeError(err, cfg.apiKey) };
  }
}
async function runAlertPathChecks(opts) {
  const selfTest = await runAlertPathSelfTest(opts);
  const card = opts.openCount === void 0 ? null : await checkBrandCardPresent({ brand: opts.brand, openCount: opts.openCount, config: opts.config });
  return { ok: selfTest.status !== "failed" && (card ? card.ok : true), selfTest, card };
}

// src/server/pre-gate-backfill.ts
var PUBLISH_GATE_BACKFILL_LIMIT = 25;
var PUBLISH_GATE_BACKFILL_CONCURRENCY = 4;
var PUBLISH_GATE_BACKFILL_BUDGET_MS = 12e4;
var HELD_RECHECK_LIMIT = 6;
async function backfillPreGateRows(deps, opts = {}) {
  var _a2, _b, _c, _d, _e, _f, _g;
  const now = (_a2 = opts.now) != null ? _a2 : Date.now;
  const started = now();
  const budget = Math.min((_b = opts.budgetMs) != null ? _b : PUBLISH_GATE_BACKFILL_BUDGET_MS, opts.deadlineAt ? opts.deadlineAt - started : Infinity);
  const deadlineAt = (_c = opts.deadlineAt) != null ? _c : started + budget;
  const rows = await deps.listPreGateRows((_d = opts.limit) != null ? _d : PUBLISH_GATE_BACKFILL_LIMIT);
  const passed = [];
  const toHold = [];
  const deferred = [];
  let next = 0;
  const worker = async () => {
    while (next < rows.length) {
      const row = rows[next++];
      if (now() - started >= budget) {
        deferred.push(row.id);
        continue;
      }
      let pre;
      let timer;
      try {
        const late = new Promise((resolve) => {
          timer = setTimeout(() => resolve("late"), Math.max(0, deadlineAt - now()));
        });
        const got = await Promise.race([deps.runPreflight(row, { deadlineAt }), late]);
        if (got === "late") {
          deferred.push(row.id);
          continue;
        }
        pre = got;
        if (pre.deferred) {
          deferred.push(row.id);
          continue;
        }
      } catch (err) {
        const reason = `Preflight could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`;
        toHold.push({ row, reason, pre: { record: { status: "needs_review" }, passed: false, reason, hashes: null } });
        continue;
      } finally {
        clearTimeout(timer);
      }
      if (pre.passed && await deps.stamp(row, row.approvedBy || "system:backfill", pre)) passed.push(row.id);
      else toHold.push({ row, reason: pre.reason || "Preflight is not a 100% pass.", pre });
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min((_e = opts.concurrency) != null ? _e : PUBLISH_GATE_BACKFILL_CONCURRENCY, rows.length)) }, worker));
  const held = toHold.map((h) => ({ id: h.row.id, ownerScope: String(h.row.ownerScope || ""), network: String(h.row.network || ""), reason: h.reason }));
  if (held.length) {
    try {
      await deps.alert(held);
    } catch (e) {
      await deps.alert(held);
    }
    for (const h of toHold) await deps.hold(h.row, h.reason, h.pre);
  }
  let rechecked = { rechecked: [], approved: [] };
  if (deps.recheckHeld && now() < deadlineAt) {
    try {
      rechecked = await deps.recheckHeld({ limit: (_f = opts.recheckLimit) != null ? _f : HELD_RECHECK_LIMIT, deadlineAt });
    } catch (err) {
      console.warn("[social.pre-gate] held re-check failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  let fixed = { rerun: [], approved: [] };
  if (deps.rerunSystemFixed && now() < deadlineAt) {
    try {
      fixed = await deps.rerunSystemFixed({ limit: (_g = opts.recheckLimit) != null ? _g : HELD_RECHECK_LIMIT, deadlineAt });
    } catch (err) {
      console.warn("[social.pre-gate] system-fix rerun failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  return { checked: rows.length - deferred.length, passed, held, deferred, rechecked: rechecked.rechecked, reapproved: rechecked.approved, systemFixRerun: fixed.rerun, systemFixApproved: fixed.approved };
}
async function fileHeldRowsCard(held, where, file = createPreflightCardFiler()) {
  if (!held.length) return;
  const body = [
    `Held back to Drafts by the publish gate (PLAT-927): ${held.length} scheduled post(s) did not pass preflight at 100%.`,
    "",
    ...held.map((h) => `- post ${h.id} (${h.ownerScope}, ${h.network}): ${h.reason}`)
  ].join("\n");
  const r = await file({ brand: where.brand, brandLabel: where.brandLabel, desk: where.desk || "Social", itemId: held.map((h) => h.id).join(","), itemTitle: `${held.length} held post(s)`, itemUrl: where.itemUrl, checkIds: [...new Set(held.map((h) => (/\(([a-z.\-]+)/.exec(h.reason) || [])[1] || "preflight"))], body, event: "failed" });
  if (!["created", "commented", "duplicate"].includes(r.status)) throw new Error(`Held ${held.length} post(s) but the Staff alert card could not be filed (${r.status}).`);
}

// src/server/store.ts
init_video_shake_policy();
init_image_overlay();

// src/token-health.ts
var EXPIRING_MS = 24 * 60 * 60 * 1e3;
var NON_REFRESHABLE_EXPIRING_MS = 14 * 24 * 60 * 60 * 1e3;
function accountNeedsReconnect(health) {
  return health === "expired" || health === "revoked" || health === "error";
}
var META_AUTH_ERROR_CODES = /* @__PURE__ */ new Set([190, 102, 10]);
function isMetaAuthErrorCode(code) {
  if (code == null || code === "") return false;
  const n = typeof code === "number" ? code : Number(code);
  if (!Number.isFinite(n)) return false;
  return META_AUTH_ERROR_CODES.has(n);
}
function isPublishAuthFailure(opts) {
  var _a2;
  if (opts.metaCode != null && opts.metaCode !== "" && Number.isFinite(Number(opts.metaCode))) {
    return isMetaAuthErrorCode(opts.metaCode);
  }
  const status = (_a2 = opts.httpStatus) != null ? _a2 : 0;
  if (status === 401) return true;
  if (status && status !== 401) return false;
  return opts.code === "auth";
}

// src/ai/media-pick.ts
var import_node_crypto = require("crypto");
function ledgerEntriesFromUse(use, network, account, usedAt) {
  return use.assetKeys.filter(Boolean).map((assetKey) => __spreadValues(__spreadValues({
    assetKey,
    brand: use.brand,
    network,
    account,
    usedAt,
    kind: use.kind
  }, use.aiSubject ? { aiSubject: use.aiSubject } : {}), use.source ? { source: use.source } : {}));
}

// src/server/store.ts
init_dist();
init_cause();

// src/production-switch.ts
var SOCIAL_PRODUCTION_ENV = "SOCIAL_PRODUCTION_ENABLED";
var SOCIAL_PAUSED_LOG = "social paused: SOCIAL_PRODUCTION_ENABLED not true";
var SOCIAL_PAUSED_BANNER = "Social production paused";
var SOCIAL_PAUSED_HTTP_STATUS = 423;
var SOCIAL_PAUSED_CODE = "social_paused";
function processEnv() {
  try {
    return typeof process !== "undefined" && process && process.env ? process.env : void 0;
  } catch (e) {
    return void 0;
  }
}
function isSocialProductionEnabled(env) {
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SOCIAL_PRODUCTION_ENV]) === "true";
  } catch (e) {
    return false;
  }
}
var SocialProductionPausedError = class extends Error {
  constructor(where) {
    super(`${SOCIAL_PAUSED_LOG} (${where})`);
    this.code = SOCIAL_PAUSED_CODE;
    this.paused = true;
    this.name = "SocialProductionPausedError";
  }
};
function logSocialPaused(where, log = console.info) {
  try {
    log(`${SOCIAL_PAUSED_LOG} (${where})`);
  } catch (e) {
  }
}
function socialProductionGate(where, opts = {}) {
  if (isSocialProductionEnabled(opts.env)) return true;
  logSocialPaused(where, opts.log);
  return false;
}
function assertSocialProductionEnabled(where, env) {
  if (!isSocialProductionEnabled(env)) throw new SocialProductionPausedError(where);
}
var SOCIAL_PUBLISH_PAUSED_ENV = "SOCIAL_PUBLISH_PAUSED";
var SOCIAL_PUBLISH_PAUSED_LOG = 'social publishing paused: SOCIAL_PUBLISH_PAUSED is not "false"';
function isSocialPublishPaused(env) {
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SOCIAL_PUBLISH_PAUSED_ENV]) !== "false";
  } catch (e) {
    return true;
  }
}
function socialPublishPauseGate(where, opts = {}) {
  var _a2;
  if (!isSocialPublishPaused(opts.env)) return true;
  try {
    ;
    ((_a2 = opts.log) != null ? _a2 : console.info)(`${SOCIAL_PUBLISH_PAUSED_LOG} (${where})`);
  } catch (e) {
  }
  return false;
}

// src/past-due.ts
init_apply();
var SOCIAL_PAST_DUE_GRACE_MINUTES = 30;
var SOCIAL_PAST_DUE_GRACE_MS = SOCIAL_PAST_DUE_GRACE_MINUTES * 6e4;
var SOCIAL_PAST_DUE_REASON = "past due at resume";
var SOCIAL_PAST_DUE_CHANNELS = Object.freeze(["facebook", "instagram", "linkedin", "youtube"]);
var SOCIAL_PAST_DUE_CATCH_UP_CHANNELS = Object.freeze(["tiktok", "google_business"]);
var SOCIAL_PAST_DUE_HORIZON_DAYS = 60;
function channelKey2(channel) {
  const c = String(channel || "").trim().toLowerCase();
  if (c === "meta") return "facebook";
  if (c === "gbp" || c === "google-business") return "google_business";
  return c;
}
function socialPastDueChannel(channel) {
  return SOCIAL_PAST_DUE_CHANNELS.includes(channelKey2(channel));
}
function socialPostPastDue(scheduledAt, now = Date.now(), graceMs = SOCIAL_PAST_DUE_GRACE_MS) {
  const t = scheduledAt instanceof Date ? scheduledAt.getTime() : Date.parse(String(scheduledAt || ""));
  if (!Number.isFinite(t)) return false;
  const n = now instanceof Date ? now.getTime() : now;
  return t < n - graceMs;
}
var LABEL2 = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", youtube: "YouTube" };
function socialPastDueSlot(post, siblings, now = Date.now(), timeZone = "America/New_York") {
  const n = now instanceof Date ? now.getTime() : now;
  const notBefore = n + SOCIAL_PAST_DUE_GRACE_MS;
  const t = Date.parse(String(post.scheduledAt || ""));
  if (!Number.isFinite(t)) return null;
  const DAY = 864e5;
  const base = t > notBefore ? t : t + Math.ceil((notBefore - t) / DAY) * DAY;
  return nextFreeDay({ id: post.id, channel: channelKey2(post.channel), caption: "", scheduledAt: new Date(base).toISOString() }, siblings, 0, timeZone, notBefore - 1);
}
function planPastDueReslots(opts) {
  var _a2, _b;
  const now = opts.now instanceof Date ? opts.now.getTime() : (_a2 = opts.now) != null ? _a2 : Date.now();
  const grace = (_b = opts.graceMs) != null ? _b : SOCIAL_PAST_DUE_GRACE_MS;
  const out = [];
  const due = [];
  for (const p of opts.posts) {
    if (!socialPastDueChannel(p.channel)) {
      out.push({ id: p.id, action: "skip", reason: "TikTok and Google Business go through the Buffer catch-up." });
      continue;
    }
    if (p.bufferPostId) {
      out.push({ id: p.id, action: "skip", reason: "Buffer already holds this post at its time." });
      continue;
    }
    if (!socialPostPastDue(p.scheduledAt, now, grace)) {
      out.push({ id: p.id, action: "skip", reason: "Not past due." });
      continue;
    }
    due.push(p);
  }
  due.sort((a, b) => Date.parse(a.scheduledAt) - Date.parse(b.scheduledAt) || a.id.localeCompare(b.id));
  const working = opts.siblings.map((s) => __spreadProps(__spreadValues({}, s), { channel: channelKey2(s.channel) }));
  for (const p of due) {
    const scope = working.filter((s) => s.workspaceId === p.workspaceId);
    const to = socialPastDueSlot(p, scope, now, p.timeZone || "America/New_York");
    if (!to) {
      out.push({
        id: p.id,
        action: "hold",
        from: p.scheduledAt,
        reason: `Held: ${SOCIAL_PAST_DUE_REASON}. No open ${LABEL2[channelKey2(p.channel)] || p.channel} day in the next ${SOCIAL_PAST_DUE_HORIZON_DAYS} days, so it was not sent late. Pick a day by hand and approve it again.`
      });
      continue;
    }
    const mine = working.find((s) => s.id === p.id);
    if (mine) {
      mine.scheduledAt = to;
      mine.status = "scheduled";
    } else working.push({ id: p.id, workspaceId: p.workspaceId, channel: channelKey2(p.channel), status: "scheduled", scheduledAt: to });
    out.push({ id: p.id, action: "reslot", from: p.scheduledAt, to, reason: SOCIAL_PAST_DUE_REASON });
  }
  return out;
}
function socialPastDueLogEntry(d2, at = Date.now()) {
  return { at: new Date(at instanceof Date ? at.getTime() : at).toISOString(), from: new Date(d2.from).toISOString(), to: new Date(d2.to).toISOString(), reason: SOCIAL_PAST_DUE_REASON };
}

// src/server/store.ts
init_checks();
init_apply();

// src/ai/keywords.ts
init_shorts_pace();

// src/ai/spend-cap.ts
var import_node_module = require("module");
var import_node_path = __toESM(require("path"), 1);
var DEFAULT_USD = 50;
var TEXT_USD = 0.01;
var memory = /* @__PURE__ */ new Map();
var poolPromise = null;
var tableReady = null;
function capFor(provider) {
  const env = provider === "elevenlabs" ? process.env.SOCIAL_ELEVENLABS_MONTHLY_USD_CAP : process.env.SOCIAL_OPENAI_MONTHLY_USD_CAP;
  const raw = Number(env);
  if (!Number.isFinite(raw) || raw < 0) return DEFAULT_USD;
  return raw;
}
function monthKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
}
function withDatabase() {
  if (process.env.SOCIAL_SPEND_LEDGER === "memory") return false;
  return process.env.NODE_ENV === "production";
}
async function databasePool() {
  var _a2;
  if (!((_a2 = process.env.DATABASE_URL) == null ? void 0 : _a2.trim())) return null;
  if (!poolPromise) {
    poolPromise = Promise.resolve().then(() => {
      var _a3;
      const req = (0, import_node_module.createRequire)(import_node_path.default.join(process.cwd(), "package.json"));
      const mod = req("pg");
      return new mod.Pool({
        connectionString: process.env.DATABASE_URL,
        max: 2,
        ssl: ((_a3 = process.env.DATABASE_URL) == null ? void 0 : _a3.includes("localhost")) ? void 0 : { rejectUnauthorized: false }
      });
    }).catch(() => null);
  }
  return poolPromise;
}
async function ensureTable(pool) {
  if (!tableReady) {
    tableReady = pool.query(
      `create table if not exists hskrg_provider_spend (
           month text not null,
           provider text not null,
           usd double precision not null default 0,
           primary key (month, provider)
         )`
    ).then(() => void 0);
  }
  await tableReady;
}
async function reserveDatabase(provider, usd, cap) {
  const pool = await databasePool();
  if (!pool) throw new Error("Monthly spend tracking is not configured.");
  await ensureTable(pool);
  await pool.query(
    `insert into hskrg_provider_spend (month, provider, usd) values ($1, $2, 0)
     on conflict (month, provider) do nothing`,
    [monthKey(), provider]
  );
  const updated = await pool.query(
    `update hskrg_provider_spend
        set usd = usd + $3
      where month = $1 and provider = $2 and usd + $3 <= $4`,
    [monthKey(), provider, usd, cap]
  );
  return (updated.rowCount || 0) > 0;
}
function reserveMemory(provider, usd, cap) {
  const key = `${monthKey()}:${provider}`;
  const used = memory.get(key) || 0;
  if (used + usd > cap) return false;
  memory.set(key, used + usd);
  return true;
}
async function assertProviderSpend(provider, usd) {
  const amount = Number.isFinite(usd) && usd > 0 ? usd : 0;
  if (amount <= 0) return;
  const cap = capFor(provider);
  const allowed = withDatabase() ? await reserveDatabase(provider, amount, cap) : reserveMemory(provider, amount, cap);
  if (!allowed) throw new Error("This workspace is over its monthly generation cap.");
}
function openAiTextEstimateUsd() {
  return TEXT_USD;
}

// src/ai/openai.ts
var OPENAI = "https://api.openai.com/v1";
var AI_TIMEOUT_MS = 45e3;
function aiFetch(cfg) {
  if (cfg.fetch) return cfg.fetch;
  return (input, init) => {
    var _a2;
    return fetch(input, __spreadProps(__spreadValues({}, init), { signal: (_a2 = init == null ? void 0 : init.signal) != null ? _a2 : AbortSignal.timeout(AI_TIMEOUT_MS) }));
  };
}
async function chatJson(cfg, body) {
  var _a2, _b, _c;
  assertSocialProductionEnabled("chatJson");
  await assertProviderSpend("openai-text", openAiTextEstimateUsd());
  const res = await aiFetch(cfg)(`${OPENAI}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.openaiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(__spreadProps(__spreadValues({}, body), { response_format: { type: "json_object" } }))
  }).catch(() => null);
  if (!(res == null ? void 0 : res.ok)) return null;
  const json = await res.json().catch(() => ({}));
  try {
    return JSON.parse(((_c = (_b = (_a2 = json.choices) == null ? void 0 : _a2[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || "{}");
  } catch (e) {
    return null;
  }
}

// src/ai/keywords.ts
var KEYWORD_RESEARCH_SYSTEM = 'You research the search keyword for ONE social post and classify what kind of content it is. Return only JSON {"primaryKeyword":"","secondaryKeywords":[],"rationale":"","contentType":""}. contentType: exactly one of entertainment, story, fast-hook (fun, story or punchy hook content), tutorial, how-to, product-review, ugc-demo (shows how to do or use something), deep-dive, education, finance-health, personal-advice (explains, teaches or advises on a considered topic); judge it from the post and the brand series / topic lines. primaryKeyword: the phrase real people type into YouTube, Google, TikTok or Instagram search to find exactly what THIS post shows; plain words, 2 to 5 words, no brand name, no hashtags, no internal product terms. secondaryKeywords: 0 to 3 related searches. rationale: one sentence, who searches it and why it fits. Use only the brand context and the post. No statistics, no em dashes.';
function keywordResearchUserMessage(input) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const k = input.kit || {};
  return [
    `BRAND: ${input.brandName}`,
    `POSITIONING: ${((_a2 = k.positioning) == null ? void 0 : _a2.statement) || ""} ${((_b = k.positioning) == null ? void 0 : _b.uvp) || ""}`.trim(),
    `AUDIENCE: ${((_c = k.icp) == null ? void 0 : _c.summary) || ""}`,
    ((_e = (_d = k.icp) == null ? void 0 : _d.pains) == null ? void 0 : _e.length) ? `AUDIENCE PAINS: ${k.icp.pains.slice(0, 5).join("; ")}` : "",
    ((_h = (_g = (_f = k.growth) == null ? void 0 : _f.smm) == null ? void 0 : _g.angles) == null ? void 0 : _h.length) ? `ANGLES: ${k.growth.smm.angles.slice(0, 5).join("; ")}` : "",
    // PLAT-876 S2: the brand's series / topic lines, so the content type is judged in its context.
    ((_k = (_j = (_i = k.growth) == null ? void 0 : _i.seo) == null ? void 0 : _j.pillars) == null ? void 0 : _k.length) ? `SERIES / TOPICS: ${k.growth.seo.pillars.map((p) => String((p == null ? void 0 : p.name) || "").trim()).filter(Boolean).slice(0, 8).join("; ")}` : "",
    input.network ? `CHANNEL: ${input.network}` : "",
    input.topic ? `POST TOPIC: ${input.topic}` : "",
    input.title ? `TITLE: ${input.title}` : "",
    input.caption ? `CAPTION: ${input.caption.slice(0, 2e3)}` : "",
    input.transcript ? `TRANSCRIPT: ${input.transcript.slice(0, 3e3)}` : "",
    input.mediaDescription ? `MEDIA SHOWS: ${input.mediaDescription.slice(0, 500)}` : ""
  ].filter((l) => l && !/:\s*$/.test(l)).join("\n");
}
function parseKeywordResearch(raw) {
  if (!raw) return null;
  const primary = typeof raw.primaryKeyword === "string" ? raw.primaryKeyword.replace(/^#/, "").trim() : "";
  if (!primary || primary.length > 80) return null;
  const secondary = Array.isArray(raw.secondaryKeywords) ? raw.secondaryKeywords.map((k) => String(k || "").replace(/^#/, "").trim()).filter(Boolean).slice(0, 3) : [];
  const contentType = socialContentTypeOf(raw.contentType);
  return __spreadValues({ primaryKeyword: primary, secondaryKeywords: secondary, keywordSource: "writer", keywordRationale: String(raw.rationale || "").slice(0, 300) }, contentType ? { contentType } : {});
}
async function researchPostKeywords(cfg, input) {
  var _a2;
  if (!cfg.openaiKey) return null;
  const raw = await chatJson(cfg, {
    model: ((_a2 = cfg.textModel) == null ? void 0 : _a2.trim()) || "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      { role: "system", content: KEYWORD_RESEARCH_SYSTEM },
      { role: "user", content: keywordResearchUserMessage(input) }
    ]
  }).catch(() => null);
  return parseKeywordResearch(raw);
}
async function rewriteOpeningWithKeyword(cfg, input) {
  var _a2;
  if (!cfg.openaiKey) return null;
  const voice = (input.voice || []).map((v) => String(v || "").trim()).filter(Boolean);
  const raw = await chatJson(cfg, {
    model: ((_a2 = cfg.textModel) == null ? void 0 : _a2.trim()) || "gpt-4o-mini",
    temperature: 0.3,
    messages: [
      { role: "system", content: `Rewrite ONLY the first sentence of a ${input.brandName} caption so its first 100 characters contain the keyword word for word, in plain words, and the caption names ${input.brandName} once or twice (not in a hashtag). Keep the rest exactly as it is. No new facts, no em dashes.${voice.length ? ` Voice: ${voice.join(" ")}` : ""} Return only JSON {"caption":""}.` },
      { role: "user", content: `KEYWORD: ${input.keyword}
CAPTION: ${input.caption.slice(0, 2200)}` }
    ]
  }).catch(() => null);
  const caption = typeof (raw == null ? void 0 : raw.caption) === "string" ? raw.caption.trim() : "";
  return caption && caption.slice(0, 100).toLowerCase().includes(input.keyword.toLowerCase()) ? caption : null;
}
function keywordGapFillHooks(cfg, brand) {
  return {
    researchKeyword: (post) => {
      var _a2;
      return researchPostKeywords(cfg, {
        brandName: brand.brandName,
        kit: brand.kit,
        network: String(post.channel || ""),
        title: String(post.title || ""),
        caption: String(post.caption || ""),
        topic: typeof ((_a2 = post.aiMeta) == null ? void 0 : _a2.topic) === "string" ? post.aiMeta.topic : void 0,
        transcript: voiceoverScriptOf(post.aiMeta) || void 0
      });
    },
    rewriteOpening: (post, keyword) => rewriteOpeningWithKeyword(cfg, { caption: String(post.caption || ""), keyword, brandName: brand.brandName })
  };
}

// src/server/store.ts
init_facts();
init_image_facts_stamp();

// src/video/transcribe.ts
var import_node_crypto2 = require("crypto");
init_shorts_pace();
var WHISPER_MODEL = "whisper-1";
var WHISPER_URL = "https://api.openai.com/v1/audio/transcriptions";
var SPOKEN_GAP_SEC = 0.6;
var MAX_VIDEO_BYTES = 200 * 1024 * 1024;
function spokenSeconds(spans) {
  if (!spans.length) return 0;
  let spoken = 0;
  let runStart = spans[0].s;
  let runEnd = spans[0].e;
  for (const w of spans.slice(1)) {
    if (w.s - runEnd <= SPOKEN_GAP_SEC) runEnd = Math.max(runEnd, w.e);
    else {
      spoken += runEnd - runStart;
      runStart = w.s;
      runEnd = w.e;
    }
  }
  spoken += runEnd - runStart;
  return spoken;
}
function voicePaceFromWords(words2) {
  const spans = words2.map((w) => ({ s: Number(w.start), e: Number(w.end) })).filter((w) => Number.isFinite(w.s) && Number.isFinite(w.e) && w.e >= w.s).sort((a, b) => a.s - b.s);
  if (!spans.length) return null;
  const spoken = spokenSeconds(spans);
  if (!(spoken > 0)) return null;
  const n = spans.length;
  const r2 = (x) => Math.round(x * 100) / 100;
  const cut2 = spans[0].s + PACE_HOOK_SECONDS;
  const hook = spans.filter((w) => w.s < cut2);
  const body = spans.filter((w) => w.s >= cut2);
  const hs = spokenSeconds(hook);
  const bs = spokenSeconds(body);
  const split = hook.length && body.length && hs > 0 && bs > 0 ? { hook: { words: hook.length, spokenSec: r2(hs) }, body: { words: body.length, spokenSec: r2(bs) } } : {};
  return __spreadValues({ words: n, spokenSec: r2(spoken), wordsPerSecond: r2(n / spoken) }, split);
}
var CACHE = /* @__PURE__ */ new Map();
var CACHE_MAX = 200;
var left = (deadlineAt, cap = 18e4) => Math.min(cap, deadlineAt ? deadlineAt - Date.now() : cap);
async function extractAudioMp3(video, deadlineAt) {
  try {
    const { runMediaTool: runMediaTool2 } = await Promise.resolve().then(() => (init_facts(), facts_exports));
    const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
    const { mkdtempSync, writeFileSync: writeFileSync2, readFileSync, rmSync } = await import("fs");
    const { join: join3 } = await import("path");
    const { tmpdir: tmpdir3 } = await import("os");
    const dir = mkdtempSync(join3(tmpdir3(), "voice-pace-"));
    try {
      const src = join3(dir, "in.mp4");
      const out = join3(dir, "audio.mp3");
      writeFileSync2(src, video);
      const r = await runMediaTool2(resolveFfmpegPath2(), ["-i", src, "-vn", "-ar", "16000", "-ac", "1", "-b:a", "32k", "-y", out], { timeoutMs: 12e4, deadlineAt });
      if (r.code !== 0) return null;
      return new Uint8Array(readFileSync(out));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  } catch (e) {
    return null;
  }
}
async function measureVoicePace(url, deps = {}) {
  const key = String(deps.openaiKey || "").trim();
  if (!key || !/^https:\/\//i.test(url) || !(left(deps.deadlineAt) > 0)) return null;
  const fetchImpl = deps.fetchImpl || fetch;
  try {
    const res = await fetchImpl(url, { signal: AbortSignal.timeout(Math.max(1, left(deps.deadlineAt, 6e4))) });
    if (!res.ok) return null;
    const video = new Uint8Array(await res.arrayBuffer());
    if (!video.length || video.length > MAX_VIDEO_BYTES) return null;
    const sha = (0, import_node_crypto2.createHash)("sha256").update(video).digest("hex");
    const hit = CACHE.get(sha);
    if (hit) return hit;
    const audio = await (deps.extractAudio || extractAudioMp3)(video, deps.deadlineAt);
    if (!(audio == null ? void 0 : audio.length) || !(left(deps.deadlineAt) > 0)) return null;
    const form = new FormData();
    form.append("file", new Blob([audio], { type: "audio/mpeg" }), "audio.mp3");
    form.append("model", WHISPER_MODEL);
    form.append("response_format", "verbose_json");
    form.append("timestamp_granularities[]", "word");
    const r = await fetchImpl(WHISPER_URL, { method: "POST", headers: { Authorization: `Bearer ${key}` }, body: form, signal: AbortSignal.timeout(Math.max(1, left(deps.deadlineAt))) });
    if (!r.ok) return null;
    const data = await r.json().catch(() => null);
    const pace = voicePaceFromWords((data == null ? void 0 : data.words) || []);
    if (!pace) return null;
    const out = __spreadProps(__spreadValues({}, pace), { model: WHISPER_MODEL, mediaSha256: sha });
    if (CACHE.size >= CACHE_MAX) CACHE.delete(CACHE.keys().next().value);
    CACHE.set(sha, out);
    return out;
  } catch (e) {
    return null;
  }
}

// src/server/store.ts
init_duplicate_caption();

// src/send-gate.ts
init_publish_gate();
var SOCIAL_AUTO_FIX_MAX = 3;
function socialAutoFixCount(aiMeta) {
  const a = aiMeta == null ? void 0 : aiMeta.autoFix;
  return Math.max(0, Math.floor(Number(a == null ? void 0 : a.count) || 0));
}
async function gateBeforeSocialSend(deps) {
  var _a2, _b, _c;
  if (!socialPublishPauseGate("send gate")) return { ok: false, held: false, deferred: true, reason: SOCIAL_PUBLISH_PAUSED_LOG, publishPaused: true };
  const gateOf = async (post2) => {
    var _a3;
    return socialPublishGateVerified(__spreadValues({ post: post2, send: (_a3 = deps.send) == null ? void 0 : _a3.call(deps, post2), required: deps.requiredResults, brand: deps.brand, mediaFetch: deps.mediaFetch }, deps.now ? { now: deps.now } : {}));
  };
  let post = await deps.load();
  if (!post) return { ok: false, held: true, check: "post.gone", reason: "The post is gone.", attempts: 0 };
  let gate = await gateOf(post);
  let repaired = 0;
  let count = socialAutoFixCount(post.aiMeta);
  while (!gate.ok && post && count < SOCIAL_AUTO_FIX_MAX && (deps.runPreflight || deps.repair)) {
    const current = post;
    const before = count;
    if (deps.deadlineAt && Date.now() >= deps.deadlineAt) return { ok: false, held: false, deferred: true, reason: "Out of time in this run; the post waits for the next run." };
    let preflightPassed = false;
    try {
      if (deps.repair) {
        count += 1;
        await ((_a2 = deps.saveAutoFixCount) == null ? void 0 : _a2.call(deps, count));
        await deps.repair(current, count);
        repaired += 1;
        const out = deps.runPreflight ? await deps.runPreflight({ stage: "approve", retry: false, maxRetries: 0 }) : null;
        preflightPassed = (out == null ? void 0 : out.record.status) === "passed";
      } else {
        const out = await deps.runPreflight({ stage: "approve", retry: true, maxRetries: SOCIAL_AUTO_FIX_MAX - count });
        if (out == null ? void 0 : out.deferred) return { ok: false, held: false, deferred: true, reason: "Out of time in this run; the post waits for the next run." };
        preflightPassed = (out == null ? void 0 : out.record.status) === "passed";
        count = Math.min(SOCIAL_AUTO_FIX_MAX, count + Math.max(1, (((_b = out == null ? void 0 : out.record.attempts) == null ? void 0 : _b.length) || 1) - 1));
        await ((_c = deps.saveAutoFixCount) == null ? void 0 : _c.call(deps, count));
      }
      post = await deps.load();
      if (!post) break;
      const now = await gateOf(post);
      if (now.ok) {
        gate = now;
        break;
      }
      if (preflightPassed && await (deps.approve ? deps.approve("system:auto-repair") : Promise.resolve(true)).catch(() => false)) {
        post = await deps.load() || current;
        gate = await gateOf(post);
      } else gate = now;
    } catch (err) {
      gate = { ok: false, check: "repair.error", reason: `The automatic fix failed: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`, versionHash: "" };
    }
    if (count === before) count += 1;
  }
  if (gate.ok && post) return { ok: true, pass: gate, repaired, post };
  const block2 = gate.ok ? { ok: false, check: "post.gone", reason: "The post is gone.", versionHash: "" } : gate;
  const reason = publishBlockText(block2);
  let alertError = null;
  try {
    await deps.alert({ postId: String((post == null ? void 0 : post.id) || ""), channel: String((post == null ? void 0 : post.channel) || ""), check: block2.check, reason, attempts: count }, block2);
  } catch (err) {
    alertError = err;
  }
  await deps.hold(reason, block2);
  if (alertError) throw alertError;
  return { ok: false, held: true, check: block2.check, reason, attempts: count };
}

// src/server/store.ts
init_run();
init_publish_gate();

// src/final-qa.ts
init_dist();
init_final_qa_version();
var FINAL_QA_MAX_TRIES = 3;
var FINAL_QA_TIMEOUT_MS = MODEL_QA_TIMEOUT_MS;
var FINAL_QA_MODEL_TRIES = MODEL_QA_DEFAULT_TRIES;
var FINAL_QA_MAX_OUTPUT_TOKENS = MODEL_QA_MAX_OUTPUT_TOKENS;
var MAX_IMAGE_BYTES2 = 8 * 1024 * 1024;
var MAX_VIDEO_BYTES2 = 18 * 1024 * 1024;
var MAX_CAROUSEL = 4;
var FINAL_QA_CHECKS = [
  "qa.media-present",
  "qa.renders",
  "qa.matches-caption",
  "qa.readable",
  "qa.correct-brand",
  "qa.no-wrong-branding",
  "qa.platform-fit",
  // PLAT-772 (Rob 12/7): no images of people, every brand (kit allowedPeople: the only exceptions).
  "qa.no-people",
  // PLAT-927 QA D4: the opening rubric (first line of the caption / title / transcript).
  "qa.opening-offer",
  "qa.opening-insider",
  "qa.opening-self",
  "qa.opening-quote"
];
function openingLine(asset) {
  return String(asset.caption || "").split("\n").map((l) => l.trim()).find(Boolean) || String(asset.title || "").trim();
}
var squash = (t) => String(t || "").replace(/\s+/g, " ").trim();
function quoteIsVerbatim(quote, asset) {
  const q = squash(String(quote != null ? quote : ""));
  if (q.length < 3) return false;
  return [asset.caption, asset.title, openingLine(asset), asset.transcript].some((src) => squash(String(src || "")).includes(q));
}
function finalQaPrompt(asset, brand, kind) {
  var _a2, _b;
  return [
    `You are the final quality check for one ${asset.channel} ${kind} post for the brand "${brand.name}" before it is published. Be strict: when unsure, fail.`,
    "",
    `Brand kit: name "${brand.name}"; colors ${((_a2 = brand.palette) == null ? void 0 : _a2.length) ? brand.palette.join(", ") : "(not given)"}; logo ${brand.logo || "(not described)"}.`,
    `These names must NEVER appear (wrong brand or banned): ${[...SOCIAL_BANNED_BRANDING, ...brand.otherFleetBrands || []].join(", ")}.`,
    // PLAT-772: only a brand whose kit lists demo sites gets the allow rule.
    ...demoScreenshotRuleLines(brand.name, brand.demoScreenshots, brand.otherFleetBrands || []),
    peopleRuleLine(brand.name, brand.allowedPeople),
    "",
    "Caption:",
    '"""',
    `${asset.title ? `${asset.title}
` : ""}${String(asset.caption || "").slice(0, 2200)}`,
    '"""',
    "",
    "Answer in JSON only, every key required:",
    "- mediaPresent (boolean): there is real media (not blank, not an error page, not a placeholder).",
    "- renders (boolean): the media renders cleanly (no broken image, corrupt frames, black or frozen video, cut-off layout).",
    "- matchesCaption (boolean): the media shows what the caption talks about.",
    "- readable (boolean): any text or app screenshot in the media is legible at phone feed size.",
    `- correctBrand (boolean): colors, logo and name are ${brand.name}'s (not another company's look; a generic blue card that looks like a different brand is false).`,
    "- noWrongBranding (boolean): none of the never-appear names, and no other company's logo or name, are visible or spoken.",
    `- platformFit (boolean): the format and framing suit ${asset.channel} (aspect, nothing important cropped, captions/text inside safe areas).`,
    `- noPeople (boolean): no person (face or body, in a photo, stock image or realistic illustration) is shown${((_b = brand.allowedPeople) == null ? void 0 : _b.length) ? " other than the allowed people above" : ""}. false when one is visible.`,
    "- reasons (object): for every false key, a short reason keyed by the same name.",
    "- opening (object): judge ONLY the first line of the caption (the opening):",
    `  "${openingLine(asset).slice(0, 300)}"`,
    `  with three keys, each { "answer": "yes" | "no" | "unsure", "quote": "<exact words copied from the caption or title that show it, or "" when the rule below allows>" }:`,
    "  - offerClear: can a first-time viewer who has never heard of the brand tell what the opening offers them? Always quote the words that show the offer (or that fail to).",
    `  - insiderTerms: does the opening use insider or product terms a first-time ${brand.name} viewer would not know? "yes" or "unsure": quote the terms. "no": quote "" (there is nothing to quote).`,
    '  - selfReferential: is the opening about the post itself (for example "Here is the walkthrough", "The next Short starts from...", "In this video") instead of the viewer? "yes" or "unsure": quote those words. "no": quote "" (there is nothing to quote).',
    '  A quote must be copied word for word. When you cannot decide, answer "unsure".'
  ].join("\n");
}
var KEY_TO_CHECK = {
  mediaPresent: "qa.media-present",
  renders: "qa.renders",
  matchesCaption: "qa.matches-caption",
  readable: "qa.readable",
  correctBrand: "qa.correct-brand",
  noWrongBranding: "qa.no-wrong-branding",
  platformFit: "qa.platform-fit",
  // PLAT-772: asked for every brand, required like the rest (fail closed).
  noPeople: "qa.no-people"
};
var OPENING_BAD = {
  offerClear: { bad: "no", check: "qa.opening-offer", label: "a first-time viewer cannot tell what the opening offers" },
  insiderTerms: { bad: "yes", check: "qa.opening-insider", label: "the opening uses insider terms" },
  selfReferential: { bad: "yes", check: "qa.opening-self", label: "the opening talks about the post itself, not the viewer" }
};
function openingRubricFailures(raw, asset) {
  if (!raw || typeof raw !== "object") return null;
  const o = raw;
  const out = [];
  for (const [key, rule] of Object.entries(OPENING_BAD)) {
    const item = o[key];
    if (!item || typeof item !== "object") return null;
    const answer = String(item.answer || "").toLowerCase();
    const quote = item.quote;
    if (answer !== "yes" && answer !== "no" && answer !== "unsure") return null;
    if (!squash(String(quote != null ? quote : ""))) {
      if (key !== "offerClear" && answer !== "unsure" && answer !== rule.bad) continue;
      return null;
    }
    if (!quoteIsVerbatim(quote, asset)) return null;
    if (answer === "unsure") out.push({ check: rule.check, reason: `${key}: the reviewer was unsure ("${squash(String(quote)).slice(0, 120)}").` });
    else if (answer === rule.bad) out.push({ check: rule.check, reason: `${rule.label}: "${squash(String(quote)).slice(0, 160)}".` });
  }
  return out;
}
function parseFinalQaAnswer(text3, asset) {
  const j = modelQaJson(text3);
  const out = parseModelQaBooleans(j, KEY_TO_CHECK);
  if (!j || !out) return null;
  if (asset) {
    const opening = openingRubricFailures(j.opening, asset);
    if (!opening) return null;
    out.push(...opening);
  }
  return out;
}
async function makeVideoProxy(video, deadlineAt) {
  try {
    const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
    const { runMediaTool: runMediaTool2 } = await Promise.resolve().then(() => (init_facts(), facts_exports));
    const { mkdtempSync, writeFileSync: writeFileSync2, readFileSync, rmSync } = await import("fs");
    const { join: join3 } = await import("path");
    const { tmpdir: tmpdir3 } = await import("os");
    const dir = mkdtempSync(join3(tmpdir3(), "qa-proxy-"));
    try {
      const src = join3(dir, "in.mp4");
      const out = join3(dir, "out.mp4");
      writeFileSync2(src, video);
      const r = await runMediaTool2(resolveFfmpegPath2(), ["-y", "-i", src, "-vf", "scale='if(gt(iw,ih),-2,720)':'if(gt(iw,ih),720,-2)',fps=12", "-c:v", "libx264", "-b:v", "600k", "-preset", "veryfast", "-c:a", "aac", "-ac", "1", "-b:a", "48k", out], { timeoutMs: 12e4, deadlineAt });
      if (r.code !== 0) return null;
      return new Uint8Array(readFileSync(out));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  } catch (e) {
    return null;
  }
}
function result(status, failures, model, now) {
  return modelQaResult(status, failures, model, now);
}
var withTimeout = withModelQaTimeout;
var FINAL_QA_CACHE = createModelQaCache(500);
async function runSocialFinalQa(asset, brand, deps = {}) {
  const key = modelQaCacheKey(asset.versionHash, `${brand.name}|${JSON.stringify([brand.allowedPeople || [], brand.demoScreenshots || null])}`, asset.cacheSalt);
  const hit = FINAL_QA_CACHE.get(key);
  if (hit) return hit;
  return FINAL_QA_CACHE.remember(key, await runSocialFinalQaUncached(asset, brand, deps));
}
async function runSocialFinalQaUncached(asset, brand, deps) {
  var _a2, _b;
  const model = deps.model || FINAL_QA_MODEL;
  const video = String(asset.videoUrl || "").trim();
  const images = (asset.imageUrls || []).map((u) => String(u || "").trim()).filter(Boolean);
  if (!video && !images.length) return result("failed", [{ check: "qa.media-present", reason: "No image or video on the post." }], model, deps.now);
  const banned = bannedBrandingHits(`${asset.title || ""}
${asset.caption || ""}`, brand.otherFleetBrands || []);
  if (banned.length) return result("failed", [{ check: "qa.no-wrong-branding", reason: `The copy names ${banned.join(", ")}.` }], model, deps.now);
  if (!String(brand.name || "").trim()) return result("error", [{ check: "qa.correct-brand", reason: "No brand kit name was given to the final QA." }], model, deps.now);
  const kind = video ? "video" : images.length > 1 ? "carousel" : "image";
  const prompt = finalQaPrompt(asset, brand, kind);
  const timeoutMs = (_a2 = deps.timeoutMs) != null ? _a2 : FINAL_QA_TIMEOUT_MS;
  try {
    let askModel;
    if (deps.ask) {
      const media = video ? [{ url: video, mimeType: "video/mp4" }] : images.slice(0, MAX_CAROUSEL).map((url) => ({ url, mimeType: "image/*" }));
      askModel = askHookCaller(deps.ask, { prompt, media }, timeoutMs);
    } else {
      const apiKey = geminiQaApiKey(deps.apiKey);
      if (!apiKey) return result("error", [{ check: "qa.model", reason: "GEMINI_API_KEY is not set on this deploy, so the final QA could not run." }], model, deps.now);
      const fetchImpl = deps.fetchImpl || fetch;
      const parts = [];
      for (const url of video ? [video] : images.slice(0, MAX_CAROUSEL)) {
        if (!/^https:\/\//i.test(url)) return result("failed", [{ check: "qa.media-present", reason: `Media is not a public https URL: ${url.slice(0, 120)}` }], model, deps.now);
        const res = await withTimeout(fetchImpl(url, {}), timeoutMs);
        if (!res.ok) return result("failed", [{ check: "qa.renders", reason: `Media did not load (HTTP ${(_b = res.status) != null ? _b : "?"}).` }], model, deps.now);
        const type = String(res.headers.get("content-type") || "").split(";")[0].trim();
        if (!/^(image|video)\//.test(type)) return result("failed", [{ check: "qa.renders", reason: `Media is not an image or video (${type || "no type"}).` }], model, deps.now);
        let buf = new Uint8Array(await res.arrayBuffer());
        let mime = type;
        const cap = type.startsWith("video/") ? MAX_VIDEO_BYTES2 : MAX_IMAGE_BYTES2;
        if (!buf.length) return result("failed", [{ check: "qa.renders", reason: "Media is empty." }], model, deps.now);
        if (buf.length > cap && type.startsWith("video/")) {
          const proxy = await (deps.makeVideoProxy || makeVideoProxy)(buf, deps.deadlineAt).catch(() => null);
          if (!proxy || !proxy.length || proxy.length > cap) return result("error", [{ check: "qa.model", reason: `The video is ${buf.length} bytes and no proxy under ${cap} bytes could be made for the final QA.` }], model, deps.now);
          buf = proxy;
          mime = "video/mp4";
        }
        if (buf.length > cap) return result("error", [{ check: "qa.model", reason: `Media is too large for the final QA (${buf.length} bytes).` }], model, deps.now);
        parts.push({ inlineData: { mimeType: mime, data: Buffer.from(buf).toString("base64") } });
      }
      parts.push({ text: prompt });
      askModel = geminiGenerateCaller({ fetchImpl, apiKey, model, parts, timeoutMs, maxOutputTokens: FINAL_QA_MAX_OUTPUT_TOKENS });
    }
    const got = await runModelQaTries(askModel, (text3) => parseFinalQaAnswer(text3, asset), {
      tries: modelQaTries(deps.modelTries, FINAL_QA_MODEL_TRIES),
      unreadable: "The model answer could not be read (not the required JSON, or a required quote was empty)."
    });
    if (got.ok) return result(got.value.length ? "failed" : "passed", got.value, model, deps.now);
    return result("error", [{ check: "qa.model", reason: got.reason }], model, deps.now);
  } catch (err) {
    return result("error", [{ check: "qa.model", reason: `The final QA could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}` }], model, deps.now);
  }
}
function finalQaDetail(r) {
  return r.failures.map((f) => `${f.check}: ${f.reason}`).join("; ").slice(0, 500) || r.status;
}
function finalQaFixDirectives(failures, n, post) {
  const out = [];
  const has = (...c) => failures.some((f) => c.includes(f.check));
  if (has("qa.opening-offer", "qa.opening-insider", "qa.opening-self", "qa.opening-quote")) {
    out.push({ kind: "text", set: { rewrite: n === 0 ? "opening-plain" : "brand-fresh" } });
  }
  if (has("qa.no-wrong-branding", "qa.matches-caption", "qa.correct-brand")) {
    out.push({ kind: "text", set: { rewrite: n === 0 ? "brand-fit" : "brand-fresh" } });
  }
  if (has("qa.media-present", "qa.renders", "qa.readable", "qa.correct-brand", "qa.platform-fit", "qa.matches-caption", "qa.no-wrong-branding", "qa.no-people")) {
    if (post.videoUrl) out.push({ kind: "video", set: n === 0 ? { regenerate: "media" } : { regenerate: "script" } });
    else if (n === 0) out.push({ kind: "image", set: { source: "gallery", exactSize: true, avoid: "off-brand" } });
    else out.push({ kind: "image", set: { source: "generate", exactSize: true } });
  }
  return out;
}

// src/final-qa-false-positive.ts
init_dist();
var QA_FALSE_POSITIVE_META = "qaFalsePositive";
function qaFalsePositiveCodes(r, aiMeta, versionHash = "") {
  const filed = (aiMeta == null ? void 0 : aiMeta[QA_FALSE_POSITIVE_META]) && typeof aiMeta[QA_FALSE_POSITIVE_META] === "object" ? aiMeta[QA_FALSE_POSITIVE_META] : {};
  return modelQaFalsePositiveCodes(r, filed, versionHash);
}
function qaFalsePositiveBody(input) {
  return modelQaFalsePositiveBody(__spreadProps(__spreadValues({}, input), { desk: "Social", itemNoun: "post" }));
}

// src/server/store.ts
init_apply();

// src/server/check-only-rerun.ts
init_dist();
init_run();
init_publish_gate();
var CHECK_ONLY_RERUN_MAX_IDS = 10;
var CHECK_ONLY_FINAL_QA_DEPS = { modelTries: 1 };
var QA_MODEL_ERROR = (reason) => ({ status: "error", failures: [{ check: "qa.model", reason: reason.slice(0, 300) }], model: "", at: (/* @__PURE__ */ new Date()).toISOString() });
function checkOnlyFinalQaResult(r) {
  return coerceModelQaResult(r);
}
function parseCheckOnlyRerunBody(body) {
  if (!body || typeof body !== "object") return { ok: false, error: "Body must be JSON: { ids: string[], cacheSalt: string }." };
  const b = body;
  if (!Array.isArray(b.ids) || !b.ids.length) return { ok: false, error: "ids must be a non-empty array of post ids." };
  if (b.ids.length > CHECK_ONLY_RERUN_MAX_IDS) return { ok: false, error: `At most ${CHECK_ONLY_RERUN_MAX_IDS} ids per call (got ${b.ids.length}).` };
  const ids = [];
  for (const v of b.ids) {
    const id = typeof v === "string" ? v.trim() : "";
    if (!id || id.length > 200 || !/^[\w.:-]+$/.test(id)) return { ok: false, error: "Every id must be a post id (letters, digits, _ . : -)." };
    if (!ids.includes(id)) ids.push(id);
  }
  const cacheSalt = typeof b.cacheSalt === "string" ? b.cacheSalt.trim() : "";
  if (!cacheSalt || cacheSalt.length > 100) return { ok: false, error: "cacheSalt must be a non-empty string (at most 100 characters), fresh for this run." };
  return { ok: true, ids, cacheSalt };
}
async function runCheckOnlyRerun(io, id, o) {
  var _a2, _b;
  const cacheSalt = String(o.cacheSalt || "").trim();
  if (!cacheSalt) throw new Error("checkOnlyRerun: a fresh cacheSalt is required.");
  const row = await io.load(id);
  if (!row) return { id, found: false, preflight: "not-found", preflightFailing: [], gemini: "not-run", geminiFailures: [], card: "none" };
  const base = { id, found: true, status: row.status };
  const facts = await io.gatherFacts(row);
  const ve = io.vendorError ? io.vendorError(row, facts) : "";
  if (ve) return __spreadProps(__spreadValues({}, base), { preflight: "not-run", preflightFailing: [], gemini: "error", geminiFailures: [{ check: "qa.model", reason: ve.slice(0, 300) }], card: "none", vendorError: true });
  const out = await preflightSocialPost(__spreadValues(__spreadValues(__spreadValues({
    post: row.post,
    stage: "approve",
    brand: row.brand,
    siblings: row.siblings,
    facts,
    retry: false,
    maxRetries: 0
  }, row.notify ? { notify: row.notify } : {}), row.cause ? { cause: row.cause } : {}), row.previous !== void 0 ? { previous: row.previous } : {}));
  await io.savePreflight(row, out.record, facts);
  const urls = [...row.post.imageUrls || [], ...row.post.videoUrl ? [row.post.videoUrl] : []];
  const got = await fetchMediaContent(urls, io.mediaFetch).catch((err) => ({ ok: false, url: "", reason: err instanceof Error ? err.message.slice(0, 200) : "fetch failed" }));
  if (got.ok) await io.saveMediaHashes(row, got.hashes);
  const now = await io.load(id);
  const vh = now ? socialVersionHash(now.post) : "";
  if (!got.ok) {
    const reason = `media.unfetchable: ${got.reason} (${got.url.slice(0, 120)})`;
    await io.savePublishResult(row, "preflight", "failed", reason);
    const status = (_a2 = /HTTP (\d{3}|\?)/.exec(got.reason)) == null ? void 0 : _a2[1];
    await io.appendCauses(row, [{ checkId: "media.unfetchable", title: "Media could not be fetched and hashed", via: "fix-gaps", n: 0, changed: `check-only rerun (${cacheSalt}): no fix`, passed: false, measured: status ? `HTTP ${status}` : "fetch failed", reason: got.reason.slice(0, 200), failure: { reason: got.reason.slice(0, 200), blocker: "missing-asset", measured: status ? `HTTP ${status}` : "fetch failed" } }]);
    const card2 = await io.fail(row, { stage: "media", checks: ["media.unfetchable", ...out.record.review.map((r2) => r2.checkId)], reason, versionHash: vh, record: out.record });
    return __spreadProps(__spreadValues({}, base), { preflight: "failed", preflightFailing: ["media.unfetchable", ...out.record.review.map((r2) => r2.checkId)], gemini: "not-run", geminiFailures: [], version: vh.slice(0, 12), card: card2 });
  }
  const missing3 = out.record.status === "passed" && now ? socialRequiredChecksProblem(out.record, now.post, now.brand) : "";
  const passed = out.record.status === "passed" && !missing3;
  await io.savePublishResult(row, "preflight", passed ? "passed" : "failed", missing3 || out.record.review.map((r2) => r2.checkId).join(", "));
  if (!passed) {
    const failing = out.record.review.map((r2) => r2.checkId);
    const checks = failing.length ? failing : ["preflight.required-checks"];
    const card2 = await io.fail(row, { stage: "preflight", checks, reason: missing3 || `Preflight failed (${checks.join(", ")})`, versionHash: vh, record: out.record });
    return __spreadProps(__spreadValues({}, base), { preflight: "failed", preflightFailing: checks, gemini: "not-run", geminiFailures: [], version: vh.slice(0, 12), card: card2 });
  }
  const cur = await io.load(id);
  if (!cur) return __spreadProps(__spreadValues({}, base), { preflight: "passed", preflightFailing: [], gemini: "not-run", geminiFailures: [], version: vh.slice(0, 12), card: "none" });
  const qaVersion = socialVersionHash(cur.post);
  const pfr = readPublishResults(cur.post.aiMeta).preflight;
  if (!pfr || pfr.status !== "passed" || pfr.versionHash !== qaVersion) {
    return __spreadProps(__spreadValues({}, base), { preflight: "passed", preflightFailing: [], gemini: "not-run", geminiFailures: [], version: qaVersion.slice(0, 12), card: "none" });
  }
  const p = cur.post;
  let r;
  try {
    r = checkOnlyFinalQaResult(
      await io.finalQa(
        __spreadProps(__spreadValues({
          channel: p.channel,
          format: p.format,
          caption: p.caption,
          title: p.title,
          imageUrls: p.imageUrls,
          videoUrl: p.videoUrl
        }, typeof ((_b = p.aiMeta) == null ? void 0 : _b.voiceoverScript) === "string" ? { transcript: p.aiMeta.voiceoverScript } : {}), {
          versionHash: qaVersion,
          cacheSalt
        }),
        cur.qaBrand,
        CHECK_ONLY_FINAL_QA_DEPS
      )
    );
  } catch (err) {
    r = QA_MODEL_ERROR(`The final QA could not run: ${err instanceof Error ? err.message.slice(0, 200) : "error"}`);
  }
  await io.savePublishResult(row, "gemini-qa", r.status, finalQaDetail(r), r.model ? `model:${r.model}` : "");
  if (r.status !== "passed") {
    const at = (/* @__PURE__ */ new Date()).toISOString();
    await io.appendCauses(
      row,
      r.failures.map((f) => ({ checkId: f.check, title: `Gemini final QA: ${f.check}`, via: "final-qa", n: 0, at, changed: `check-only rerun (${cacheSalt}): no fix`, passed: false, reason: f.reason, failure: { reason: f.reason, blocker: "unknown" } }))
    );
  }
  const result3 = __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, base), { preflight: "passed", preflightFailing: [], gemini: r.status, geminiFailures: r.status === "passed" ? [] : r.failures }), r.model ? { geminiModel: r.model } : {}), { version: qaVersion.slice(0, 12) });
  if (r.status === "error") return __spreadProps(__spreadValues({}, result3), { card: "none", vendorError: true });
  if (r.status !== "failed") return __spreadProps(__spreadValues({}, result3), { card: "none" });
  const card = await io.fail(cur, { stage: "gemini", checks: [...new Set(r.failures.map((f) => f.check))], reason: `Gemini final QA failed: ${finalQaDetail(r)}`.slice(0, 600), versionHash: qaVersion, qa: r });
  return __spreadProps(__spreadValues({}, result3), { card });
}
async function runCheckOnlyRerunBatch(ids, run2, o = {}) {
  var _a2;
  const results = [];
  let stoppedAfter = "";
  for (const id of ids) {
    if (stoppedAfter) {
      results.push({ id, found: false, preflight: "not-run", preflightFailing: [], gemini: "not-run", geminiFailures: [], card: "none", stopped: `vendor error on ${stoppedAfter}` });
      continue;
    }
    try {
      const out = await run2(id);
      results.push(out);
      if (out.vendorError) stoppedAfter = id;
    } catch (err) {
      (_a2 = o.onThrow) == null ? void 0 : _a2.call(o, id, err);
      results.push({ id, preflight: "not-run", preflightFailing: [], gemini: "not-run", geminiFailures: [], card: "none", vendorError: true, error: "Could not run the check-only rerun for this post." });
      stoppedAfter = id;
    }
  }
  return __spreadValues({ results }, stoppedAfter ? { stoppedAfter } : {});
}

// src/server/store.ts
var LEDGER_STATUSES = ["draft", "scheduled", "publishing", "published"];
var EDITABLE = ["draft", "failed"];
var IMAGE_EDITABLE = ["draft", "failed", "scheduled"];
var VIDEO_FROZEN = ["published", "publishing", "removed"];
var STALE_PUBLISHING_MINUTES = 20;
var CLAIM_SET = `status = 'publishing', attempts = attempts + 1, updated_at = now()`;
function socialClaimLockKey(table) {
  let h = 2166136261;
  for (const ch of `hskrg-social-claim:${table}`) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h & 2147483647;
}
async function shippedSystemFixes(link, card, versionOf) {
  const out = [];
  for (const c of link.checks) {
    const now = versionOf(c.checkId);
    if (now !== null && now > c.version) out.push(`${c.checkId}@v${now}`);
    else {
      const done = await card(c.marker).catch(() => null);
      for (const cardId of (done == null ? void 0 : done.doneCardIds) || []) out.push(`${c.checkId}@card:${cardId}`);
    }
  }
  return [...new Set(out)].filter((k) => !link.reruns.includes(k) && !(link.seen || []).includes(k));
}
async function seenSystemFixKeys(checks, card) {
  var _a2;
  const out = [];
  for (const c of checks) for (const id of ((_a2 = await card(c.marker).catch(() => null)) == null ? void 0 : _a2.doneCardIds) || []) out.push(`${c.checkId}@card:${id}`);
  return out;
}
var SYSTEM_FIX_RERUN_LEAD_MINUTES = 30;
function systemFixRerunSlot(post, siblings, now = /* @__PURE__ */ new Date(), timeZone = "America/New_York") {
  const notBefore = now.getTime() + SYSTEM_FIX_RERUN_LEAD_MINUTES * 6e4;
  const t = Date.parse(String(post.scheduledAt || ""));
  const start = Number.isFinite(t) ? t : notBefore;
  const DAY = 864e5;
  const base = start > notBefore ? start : start + Math.ceil((notBefore - start) / DAY) * DAY;
  return nextFreeDay({ id: post.id, channel: post.channel, caption: "", scheduledAt: new Date(base).toISOString() }, siblings, 0, timeZone, notBefore - 1);
}
function readSystemFixLink(aiMeta) {
  const v = (aiMeta || {}).systemFix;
  if (!v || typeof v !== "object" || !Array.isArray(v.checks)) return null;
  return __spreadValues({
    brand: String(v.brand || ""),
    at: String(v.at || ""),
    fingerprint: String(v.fingerprint || ""),
    checks: v.checks.filter((c) => c && typeof c.checkId === "string").map((c) => ({ checkId: String(c.checkId), version: Number(c.version) || 0, marker: String(c.marker || "") })),
    reruns: Array.isArray(v.reruns) ? v.reruns.map(String) : []
  }, Array.isArray(v.seen) && v.seen.length ? { seen: v.seen.map(String) } : {});
}
function ident2(name) {
  if (!/^[a-z][a-z0-9_]*$/.test(name)) throw new Error("Invalid social table name");
  return name;
}
function iso(v) {
  if (!v) return null;
  return v instanceof Date ? v.toISOString() : String(v);
}
function asRows(value) {
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch (e) {
      return [];
    }
  }
  return Array.isArray(value) ? value : [];
}
function assertSocialDesk(schemaSql, tables, columns) {
  assertDeskColumns(columns, {
    posts: columnsInCreateTable(schemaSql, tables.posts),
    accounts: columnsInCreateTable(schemaSql, tables.accounts),
    pending: columnsInCreateTable(schemaSql, tables.pending)
  });
}
var HELD_RECHECK_WINDOW_MS = 24 * 60 * 60 * 1e3;
var HELD_RECHECK_ROW_MS = 6e4;
var OVERRIDE_NEVER_COUNTS = "Cannot approve: this post was passed by an owner override, which never counts. Nothing is sent without a 100% preflight pass and a Gemini pass on this version, Publish now included.";
function createSocialStore(opts) {
  var _a2;
  const posts = ident2(opts.tables.posts);
  const accounts = ident2(opts.tables.accounts);
  const pending = ident2(opts.tables.pending);
  const library = opts.tables.library ? ident2(opts.tables.library) : "";
  const postCols = deskSelectList("posts", opts.columns);
  const accountCols = deskSelectList("accounts", opts.columns);
  const writeSourceRef = columnIsReal(opts.columns.posts.source_ref);
  const hand = [...opts.handPostChannels || ["google_business", "tiktok"]];
  const demos = [...opts.demoWorkspaces || UNPUBLISHED_SOCIAL_WORKSPACES];
  const ttl = String((_a2 = opts.pendingTtlMinutes) != null ? _a2 : 60);
  assertSocialDesk(opts.schemaSql, opts.tables, opts.columns);
  const accountHave = columnsInCreateTable(opts.schemaSql, accounts);
  if (!accountHave.includes("creds_enc")) {
    throw new Error(`Social desk ${accounts}.creds_enc maps to creds_enc, which this brand's table does not have.`);
  }
  const healthCols = accountHave.includes("last_error_at") && accountHave.includes("last_ok_at");
  const errStamp = healthCols ? ", last_error_at = now()" : "";
  const okStamp = healthCols ? ", last_ok_at = now()" : "";
  const httpCol = healthCols && accountHave.includes("last_error_http");
  async function gate() {
    if (opts.ready) await opts.ready();
  }
  async function q(text3, params) {
    await gate();
    return opts.query(text3, params);
  }
  async function bufferSnapshot(id, workspaceId) {
    if (!opts.bufferSync) return null;
    const res = await q(
      `select id, workspace_id, channel, status, scheduled_at, caption, image_urls, video_url, ai_meta from ${posts}
       where id = $1${workspaceId ? " and workspace_id = $2" : ""}`,
      workspaceId ? [id, workspaceId] : [id]
    );
    const r = res.rows[0];
    if (!r) return null;
    let meta = {};
    const raw = r.ai_meta;
    if (raw && typeof raw === "object") meta = raw;
    else if (typeof raw === "string") {
      try {
        meta = JSON.parse(raw) || {};
      } catch (e) {
        meta = {};
      }
    }
    return {
      id: String(r.id),
      status: String(r.status || ""),
      scheduledAt: iso(r.scheduled_at) || "",
      text: String(r.caption || ""),
      channel: String(r.channel || ""),
      workspaceId: String(r.workspace_id || ""),
      bufferPostId: typeof meta.bufferPostId === "string" ? meta.bufferPostId : "",
      // PLAT-927: the media too, so a media change on a Buffer-held post withdraws it (never left stale).
      mediaUrl: String(r.video_url || "") || (Array.isArray(r.image_urls) ? String(r.image_urls[0] || "") : ""),
      aiMeta: meta
    };
  }
  async function afterBufferChange(before, deleted = false) {
    if (!opts.bufferSync || !(before == null ? void 0 : before.bufferPostId)) return;
    try {
      const after = deleted ? null : await bufferSnapshot(before.id, before.workspaceId || void 0);
      return await opts.bufferSync({ workspaceId: before.workspaceId, id: before.id, before, after });
    } catch (err) {
      console.error("[buffer.sync] hook failed", before.id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  async function acquireRefreshLease(id, ttlMs) {
    const res = await q(
      `update ${accounts}
          set meta = coalesce(meta, '{}'::jsonb) || jsonb_build_object('refreshLockUntil', to_char((now() + ($2::int * interval '1 millisecond')) at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'))
        where id = $1
          and coalesce(nullif(meta->>'refreshLockUntil', ''), '1970-01-01T00:00:00Z')::timestamptz < now()
        returning id`,
      [id, Math.max(1e3, Math.trunc(ttlMs))]
    );
    return res.rows.length > 0;
  }
  async function releaseRefreshLease(id) {
    await q(`update ${accounts} set meta = coalesce(meta, '{}'::jsonb) - 'refreshLockUntil' where id = $1`, [id]);
  }
  function toAccount(r) {
    var _a3;
    return {
      id: String(r.id),
      workspaceId: String(r.workspace_id),
      channel: String(r.channel),
      provider: String(r.provider),
      externalId: String(r.external_id || ""),
      label: String(r.label || ""),
      meta: r.meta && typeof r.meta === "object" ? r.meta : {},
      status: r.status === "error" ? "error" : "connected",
      lastError: String(r.last_error || ""),
      connectedBy: String(r.connected_by || ""),
      updatedAt: (_a3 = iso(r.updated_at)) != null ? _a3 : "",
      appKey: String(r.app_key || ""),
      appScope: String(r.app_scope || ""),
      expiresAt: iso(r.expires_at),
      lastCheckedAt: iso(r.last_checked_at),
      health: String(r.health || "ok"),
      /** PLAT-653: when a Staff connect last saved this row (meta.connectedAt), never updated_at. */
      connectedAt: (() => {
        const m = r.meta && typeof r.meta === "object" ? r.meta : {};
        return typeof m.connectedAt === "string" && m.connectedAt ? m.connectedAt : null;
      })()
    };
  }
  function toPost(r) {
    var _a3, _b;
    return {
      id: String(r.id),
      workspaceId: String(r.workspace_id),
      channel: String(r.channel),
      format: String(r.format),
      caption: String(r.caption || ""),
      title: String(r.title || ""),
      linkUrl: String(r.link_url || ""),
      imageUrls: Array.isArray(r.image_urls) ? r.image_urls : [],
      videoUrl: String(r.video_url || ""),
      visibility: r.visibility === "private" ? "private" : "public",
      scheduledAt: (_a3 = iso(r.scheduled_at)) != null ? _a3 : "",
      status: String(r.status),
      attempts: Number(r.attempts) || 0,
      externalId: String(r.external_id || ""),
      // PLAT-636: the saved link, else the one built from the platform id (View live in Staff).
      externalUrl: storedLiveLink(String(r.channel), { externalId: String(r.external_id || ""), externalUrl: String(r.external_url || "") }),
      publishedVisibility: String(r.published_visibility || ""),
      errorCode: String(r.error_code || ""),
      lastError: String(r.last_error || ""),
      sourceRef: String(r.source_ref || ""),
      createdBy: String(r.created_by || ""),
      approvedBy: String(r.approved_by || ""),
      approvedAt: iso(r.approved_at),
      publishedAt: iso(r.published_at),
      createdAt: (_b = iso(r.created_at)) != null ? _b : "",
      aiMeta: r.ai_meta && typeof r.ai_meta === "object" ? r.ai_meta : null
    };
  }
  function dueFromRecord(p) {
    const seo = p.channel === "youtube" ? youtubeSeoFromAiMeta(p.aiMeta) : {};
    return __spreadValues(__spreadValues({
      id: p.id,
      attempts: p.attempts,
      channel: p.channel,
      format: p.format,
      caption: p.caption,
      title: p.title || void 0,
      linkUrl: p.linkUrl || void 0,
      imageUrls: p.imageUrls,
      videoUrl: p.videoUrl || void 0,
      visibility: p.visibility,
      // PLAT-927: the publish gate reads the approval and results from the stored ai_meta.
      aiMeta: p.aiMeta
    }, seo), (() => {
      const shake = videoShakeFor(p.aiMeta, p.videoUrl);
      return shake ? { videoShake: { score: shake.score, shaky: shake.shaky } } : {};
    })());
  }
  async function overlayForApprove(p) {
    const url = String(p.imageUrls[0] || "").trim();
    const known = imageOverlayFromMeta(p.aiMeta, url);
    if (known !== null) return known;
    if (!/^https:\/\//i.test(url)) return null;
    try {
      if (opts.probeImageOverlay) return await opts.probeImageOverlay(url);
      const res = await fetch(url, { headers: { Range: "bytes=0-65535" }, signal: AbortSignal.timeout(12e3) });
      if (!res.ok) return null;
      const head2 = new Uint8Array(await res.arrayBuffer());
      const isPng2 = head2[0] === 137 && head2[1] === 80;
      return isPng2 ? Boolean(readPngText(head2, OVERLAY_PNG_KEY)) : false;
    } catch (e) {
      return null;
    }
  }
  async function stillFitForApprove(url) {
    if (!/^https:\/\//i.test(url)) return null;
    try {
      if (opts.probeStillFit) return await opts.probeStillFit(url);
      const res = await fetch(url, { headers: { Range: "bytes=0-65535" }, signal: AbortSignal.timeout(12e3) });
      if (!res.ok) return null;
      return readStillFit(new Uint8Array(await res.arrayBuffer()));
    } catch (e) {
      return null;
    }
  }
  async function shakeForApprove(p) {
    const url = p.videoUrl.trim();
    if (!/^https:\/\//i.test(url)) return null;
    const stored = videoShakeFor(p.aiMeta, url);
    if (stored) return stored;
    let measured = null;
    try {
      if (opts.measureVideoShake) measured = await opts.measureVideoShake(url);
      else {
        const { resolveFfmpegPath: resolveFfmpegPath2 } = await Promise.resolve().then(() => (init_ffmpeg_path(), ffmpeg_path_exports));
        const { measureVideoShake: measureVideoShake2 } = await Promise.resolve().then(() => (init_shake(), shake_exports));
        let ffmpegPath = "";
        try {
          ffmpegPath = resolveFfmpegPath2();
        } catch (e) {
          return null;
        }
        const signal = AbortSignal.timeout(6e4);
        measured = await measureVideoShake2(url, { ffmpegPath, signal, maxSeconds: 95 });
      }
    } catch (e) {
      return null;
    }
    if (!measured) return null;
    const shake = __spreadProps(__spreadValues({}, measured), { at: measured.at || (/* @__PURE__ */ new Date()).toISOString(), videoUrl: url });
    await q(
      `update ${posts} set ai_meta = jsonb_set(coalesce(ai_meta::jsonb, '{}'::jsonb), '{videoShake}', $3::jsonb), updated_at = now()
       where workspace_id = $1 and id = $2 and video_url = $4`,
      [p.workspaceId, p.id, JSON.stringify(shake), url]
    ).catch(() => void 0);
    return shake;
  }
  async function mirrorHistory(workspaceId, id, channel, e) {
    if (!opts.deskLog) return;
    const action = e.event === "approved" ? "approve" : e.event === "blocked" ? "failure" : "note";
    const outcome = e.event === "blocked" || e.event === "result" && e.status !== "passed" ? "failed" : e.event === "approval_cleared" ? "skipped" : "info";
    const what = e.event === "approved" ? `Approved by ${e.by || "unknown"} (version ${e.versionHash.slice(0, 12)}; preflight ${e.status || "none"})` : e.event === "result" ? `${e.result} ${e.status} on version ${e.versionHash.slice(0, 12)}${e.detail ? `: ${e.detail}` : ""}` : e.event === "blocked" ? `Publish gate blocked (${e.check}): ${e.detail || ""}` : `${e.event === "changed" ? "Changed" : "Approval cleared"}: ${e.detail || ""}`;
    try {
      await opts.deskLog(__spreadProps(__spreadValues({
        desk: "social",
        action,
        outcome,
        workspaceId,
        objectId: id,
        channel,
        actor: e.by || "system:publish-gate",
        request: what.slice(0, 500)
      }, outcome === "failed" ? { error: (e.detail || e.check || "").slice(0, 500) } : {}), {
        meta: { publishGate: e }
      }));
    } catch (e2) {
    }
  }
  async function addHistory(workspaceId, id, entries, extra = {}) {
    try {
      const cur = await q(`select channel, ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = cur.rows[0];
      if (!row) return;
      let meta = row.ai_meta && typeof row.ai_meta === "object" ? row.ai_meta : {};
      for (const e of entries) meta = appendPublishHistory(meta, e);
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify(__spreadValues({ publishHistory: meta.publishHistory }, extra))]
      );
      for (const e of entries) await mirrorHistory(workspaceId, id, String(row.channel || ""), e);
    } catch (err) {
      console.warn("[social.publish-gate] history write failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  async function afterContentChange(workspaceId, id, reason) {
    try {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = res.rows[0];
      if (!row) return;
      const p = toPost(row);
      const approval = readPublishApproval(p.aiMeta);
      if (!approval) return;
      const now = socialVersionHash(preflightPostOf(p));
      if (approval.versionHash === now) return;
      const at = (/* @__PURE__ */ new Date()).toISOString();
      const cleared = clearPublishApproval(p.aiMeta, { reason: `Changed after approval: ${reason}`, versionHash: now, at });
      await q(
        `update ${posts} set ai_meta = (coalesce(ai_meta::jsonb, '{}'::jsonb) - 'publishApproval'), updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id]
      );
      await addHistory(workspaceId, id, [
        { at, event: "changed", versionHash: now, detail: reason },
        ...readPublishHistory(cleared).slice(-1)
      ]);
      if (p.status === "scheduled") {
        await holdForFix(id, {
          reason: `Changed since approval (${reason}). Run preflight and approve the new version.`,
          flags: [{ field: "caption", message: "Changed after approval." }],
          stage: "publish",
          at
        }, void 0, { repair: false });
      }
    } catch (err) {
      console.warn("[social.publish-gate] change check failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  async function alertHeld(workspaceId, id, channel, hold, gateBlock) {
    let delivered = false;
    try {
      if (opts.onPublishHeld) {
        await opts.onPublishHeld({ workspaceId, id, reason: hold.reason, channel, hold });
        delivered = true;
      } else if (opts.onPublishFailed) {
        await opts.onPublishFailed({ workspaceId, id, message: hold.reason, code: "held", channel });
        delivered = true;
      }
    } catch (err) {
      console.error("[social.hold] Staff alert failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
    if (cardSink2) {
      const notify = notifyFor(workspaceId, id);
      try {
        const file = () => cardSink2({
          brand: (notify == null ? void 0 : notify.brand) || workspaceId,
          brandLabel: notify == null ? void 0 : notify.brandLabel,
          desk: (notify == null ? void 0 : notify.desk) || "Social",
          itemId: id,
          itemTitle: id,
          itemUrl: (notify == null ? void 0 : notify.itemUrl) || "",
          channel,
          checkIds: gateBlock ? [gateBlock.check] : hold.flags.map((f) => `hold.${f.field}`),
          body: `Held back to Drafts before send (${channel}): ${hold.reason}`,
          event: "failed"
        });
        const ok = (r2) => !r2 || !r2.status || ["created", "commented", "duplicate"].includes(r2.status);
        let r = await file().catch(() => ({ status: "failed" }));
        if (!ok(r)) r = await file().catch(() => ({ status: "failed" }));
        if (ok(r)) delivered = true;
      } catch (err) {
        console.error("[social.hold] board card failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
      }
    }
    if (!delivered) throw new Error(`Post ${id} was held back to Drafts (${hold.reason.slice(0, 200)}) but no Staff alert could be delivered (Slack / board card).`);
  }
  async function holdForFix(id, hold, gateBlock, o = {}) {
    const bufferBefore = await bufferSnapshot(id);
    const res = await q(
      `update ${posts} set status = 'draft', approved_by = '', approved_at = null, error_code = 'held',
         last_error = $2, attempts = 0,
         ai_meta = jsonb_set(coalesce(ai_meta::jsonb, '{}'::jsonb), '{prePublishHold}', $3::jsonb),
         updated_at = now()
       where id = $1 and status in ('scheduled', 'publishing') and coalesce(external_id, '') = ''
       returning workspace_id, channel`,
      [id, hold.reason.slice(0, 1e3), JSON.stringify(hold)]
    );
    const row = res.rows[0];
    if (!row) return false;
    await afterBufferChange(bufferBefore);
    const workspaceId = String(row.workspace_id || "");
    {
      const cur = await q(`select ${postCols} from ${posts} where id = $1`, [id]).catch(() => ({ rows: [] }));
      const p = cur.rows[0] ? toPost(cur.rows[0]) : null;
      const vh = (gateBlock == null ? void 0 : gateBlock.versionHash) || (p ? socialVersionHash(preflightPostOf(p)) : "");
      const at = (/* @__PURE__ */ new Date()).toISOString();
      const entries = [];
      if (gateBlock) entries.push({ at, event: "blocked", versionHash: vh, check: gateBlock.check, detail: gateBlock.reason });
      if (p && readPublishApproval(p.aiMeta)) entries.push({ at, event: "approval_cleared", versionHash: vh, detail: hold.reason.slice(0, 300) });
      if (p && readPublishApproval(p.aiMeta)) {
        await q(`update ${posts} set ai_meta = (coalesce(ai_meta::jsonb, '{}'::jsonb) - 'publishApproval') where id = $1`, [id]).catch(() => void 0);
      }
      if (entries.length) await addHistory(workspaceId, id, entries);
    }
    const channel = String(row.channel || "");
    if (o.repair !== false && await tryAutoRepair(workspaceId, id)) return true;
    await alertHeld(workspaceId, id, channel, hold, gateBlock);
    return true;
  }
  async function markUnverified(id, message) {
    const res = await q(`select ${postCols} from ${posts} where id = $1`, [id]);
    const row = res.rows[0];
    if (!row) return;
    const p = toPost(row);
    let record = null;
    try {
      const out = await flagUnverifiedPublish({ post: preflightPostOf(p), reason: message, notify: notifyFor(p.workspaceId, id) });
      record = out.record;
    } catch (err) {
      console.error("[social] unverified flag failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
    const meta = {
      verify: { state: "no_link", at: (/* @__PURE__ */ new Date()).toISOString(), note: message.slice(0, 300) },
      publishProof: { ok: false, reason: message.slice(0, 300) }
    };
    if (record) meta.preflight = record;
    await q(
      `update ${posts} set status = 'failed', error_code = $2, last_error = $3,
         ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $4::jsonb, updated_at = now()
       where id = $1 and status <> 'published'`,
      [id, SOCIAL_UNVERIFIED_CODE, message.slice(0, 1e3), JSON.stringify(meta)]
    );
    if (opts.onPublishFailed) {
      try {
        await opts.onPublishFailed({ workspaceId: p.workspaceId, id, message, code: SOCIAL_UNVERIFIED_CODE, channel: p.channel });
      } catch (e) {
      }
    }
  }
  const pf = opts.preflight === false ? null : opts.preflight || {};
  const cardSink2 = pf ? pf.cardSink === void 0 ? createPreflightCardFiler() : pf.cardSink : null;
  if (!opts.onPublishHeld && !opts.onPublishFailed && !cardSink2) {
    throw new Error("createSocialStore: no Staff alert path for held posts. Wire onPublishHeld (Slack / Staff alert) or keep the preflight board card filer.");
  }
  const AUTO_FIX_MAX = SOCIAL_AUTO_FIX_MAX;
  const autoFixCount = socialAutoFixCount;
  const brandRules = (workspaceId) => !(pf == null ? void 0 : pf.brand) ? {} : typeof pf.brand === "function" ? pf.brand(workspaceId) : pf.brand;
  const fixHooksFor = async (workspaceId) => {
    var _a3, _b;
    const own = (_a3 = opts.fixHooks) == null ? void 0 : _a3.call(opts, workspaceId);
    const cfg = await (async () => {
      var _a4;
      return (_a4 = opts.keywordAi) == null ? void 0 : _a4.call(opts, workspaceId);
    })().catch(() => null);
    const brandName = String(((_b = brandRules(workspaceId).brandNames) == null ? void 0 : _b[0]) || "").trim();
    if (!(cfg == null ? void 0 : cfg.openaiKey) || !brandName) return own;
    return __spreadValues(__spreadValues({}, keywordGapFillHooks(cfg, { brandName })), own || {});
  };
  const fullHooksFor = async (workspaceId, given) => {
    const base = await fixHooksFor(workspaceId);
    return base || given ? __spreadValues(__spreadValues({}, base || {}), given || {}) : void 0;
  };
  const voicePaceProbeFor = async (workspaceId) => {
    if (opts.probeVoicePace !== void 0) return opts.probeVoicePace || void 0;
    const cfg = await (async () => {
      var _a3;
      return (_a3 = opts.keywordAi) == null ? void 0 : _a3.call(opts, workspaceId);
    })().catch(() => null);
    const key = String((cfg == null ? void 0 : cfg.openaiKey) || "").trim();
    return key ? (url) => measureVoicePace(url, { openaiKey: key }) : void 0;
  };
  const notifyFor = (workspaceId, postId) => pf ? __spreadProps(__spreadValues({ brand: workspaceId, desk: "Social" }, pf.notify ? pf.notify(workspaceId, postId) : {}), { sink: cardSink2 }) : void 0;
  function preflightPostOf(p) {
    return {
      id: p.id,
      workspaceId: p.workspaceId,
      channel: p.channel,
      format: p.format,
      caption: p.caption,
      title: p.title,
      linkUrl: p.linkUrl,
      imageUrls: p.imageUrls,
      videoUrl: p.videoUrl,
      scheduledAt: p.scheduledAt || null,
      status: p.status,
      createdAt: p.createdAt || null,
      aiMeta: p.aiMeta
    };
  }
  async function preflightSiblings(p) {
    const at = p.scheduledAt && Number.isFinite(Date.parse(p.scheduledAt)) ? p.scheduledAt : null;
    const res = await q(
      `select id, channel, status, scheduled_at, video_url from ${posts}
       where workspace_id = $1 and id <> $2 and status <> 'cancelled'
         and ((coalesce($3::text, '') <> '' and video_url = $3)
           or ($4::timestamptz is not null and scheduled_at between $4::timestamptz - interval '2 days' and $4::timestamptz + interval '2 days'))
       limit 200`,
      [p.workspaceId, p.id, p.videoUrl || "", at]
    );
    return res.rows.map((r) => ({
      id: String(r.id),
      channel: String(r.channel),
      status: String(r.status),
      scheduledAt: iso(r.scheduled_at),
      videoUrl: String(r.video_url || "")
    }));
  }
  async function queuedCaptionsFor(post) {
    try {
      const res = await q(
        `select id, channel, status, caption from ${posts}
         where workspace_id = $1 and id <> $2 and channel = $3 and status = any($4::text[])
         limit 500`,
        [post.workspaceId || "", post.id, post.channel, [...DUPLICATE_CAPTION_STATUSES]]
      );
      return res.rows.map((r) => ({ id: String(r.id), channel: String(r.channel), status: String(r.status), caption: String(r.caption || "") }));
    } catch (e) {
      return null;
    }
  }
  async function gatherFor(post, brand, o = {}) {
    var _a3;
    const probeVoicePace = o.checkOnly ? void 0 : await voicePaceProbeFor(String(post.workspaceId || ""));
    const imageOnly = Boolean((_a3 = post.imageUrls) == null ? void 0 : _a3.length) && !String(post.videoUrl || "").trim();
    const pre = imageOnly && opts.creativeCheck !== false ? await fetchMediaContent(post.imageUrls || [], opts.mediaFetch).catch(() => null) : null;
    const measuredMediaHashes = pre && pre.ok ? { measuredMediaHashes: pre.hashes } : {};
    const gathered = __spreadProps(__spreadValues({}, await gatherSocialPreflightFacts(post, brand, __spreadValues(__spreadValues({}, factProbes()), probeVoicePace ? { probeVoicePace } : {}))), { queuedCaptions: await queuedCaptionsFor(post) });
    const extraFacts = opts.preflightFacts;
    const extra = extraFacts ? await (async () => extraFacts(post))().catch((err) => {
      if (o.checkOnly) return {};
      throw err;
    }) : {};
    const out = __spreadValues({}, gathered);
    for (const [k, v] of Object.entries(extra || {})) if (out[k] === void 0 || out[k] === null) out[k] = v;
    return __spreadValues(__spreadValues({}, out), measuredMediaHashes);
  }
  const factProbes = () => ({
    network: opts.creativeCheck !== false,
    strictMedia: opts.strictMedia !== false,
    measureVideoShake: opts.measureVideoShake,
    probeImageOverlay: opts.probeImageOverlay,
    probeStillFit: opts.probeStillFit,
    probeImageVision: opts.probeImageVision,
    // PLAT-772 (g1): the store stamps what it measured, so it never reads a stamp back as a measurement.
    readImageFactsStamp: false
  });
  async function preflightImageMeta(workspaceId, id, extraMeta) {
    var _a3;
    try {
      const res = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const stored = ((_a3 = res.rows[0]) == null ? void 0 : _a3.ai_meta) || {};
      const evidence = imageEvidenceOf(__spreadValues(__spreadValues({}, stored), extraMeta || {}));
      return evidence ? { preflightImage: __spreadProps(__spreadValues({}, evidence), { at: (/* @__PURE__ */ new Date()).toISOString() }) } : {};
    } catch (e) {
      return {};
    }
  }
  async function savePreflight(workspaceId, id, record, extraMeta) {
    await q(
      `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now()
       where workspace_id = $1 and id = $2`,
      [workspaceId, id, JSON.stringify(__spreadValues(__spreadValues({ preflight: record }, extraMeta || {}), await preflightImageMeta(workspaceId, id, extraMeta)))]
    );
  }
  async function stampImageFacts(workspaceId, id, stored, judged, facts) {
    try {
      if (!facts) return;
      if (socialVersionHash(stored) !== socialVersionHash(__spreadProps(__spreadValues({}, judged), { aiMeta: stored.aiMeta }))) return;
      const patch = imageFactsStampMeta(stored, facts);
      if (!("imageFactsStamp" in patch)) return;
      await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify(patch)]);
    } catch (err) {
      console.warn("[social.preflight] image facts not stamped", workspaceId, id, err instanceof Error ? err.message.slice(0, 120) : "failed");
    }
  }
  async function runPreflightFor(workspaceId, id, o = {}) {
    var _a3;
    const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
    const row = res.rows[0];
    if (!row) return null;
    const p = toPost(row);
    const brand = brandRules(workspaceId);
    let post = preflightPostOf(p);
    const hooks = o.stage === "draft" ? o.hooks : await fullHooksFor(workspaceId, o.hooks);
    if (o.stage !== "draft" && (hooks == null ? void 0 : hooks.researchKeyword)) {
      const typed = await withResearchedContentType(post, (x) => hooks.researchKeyword(x, { fresh: false }));
      if (typed) post = typed;
    }
    const firstFacts = o.stage === "draft" ? {} : await gatherFor(post, brand);
    const used = autoFixCount(p.aiMeta);
    const remaining = Math.max(0, AUTO_FIX_MAX - used);
    const visionMissed = o.stage !== "draft" && Boolean(opts.probeImageVision) && imageVisionReviewFlag(post, firstFacts.imageVision) !== "";
    const out = await preflightSocialPost({
      post,
      stage: o.stage || "approve",
      brand,
      siblings: await preflightSiblings(p),
      facts: firstFacts,
      gatherFacts: o.stage === "draft" ? void 0 : (next) => gatherFor(next, brand),
      hooks,
      retry: o.retry === false || remaining === 0 ? false : o.retry,
      maxRetries: remaining,
      notify: notifyFor(workspaceId, id)
    });
    if (out.changed && EDITABLE.includes(p.status)) {
      const n = out.post;
      await q(
        `update ${posts} set caption = $3, title = $4, link_url = $5, image_urls = $6::jsonb, video_url = $7,
           scheduled_at = $8, format = $9, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($10::text[])`,
        [workspaceId, id, n.caption, n.title || "", n.linkUrl || "", JSON.stringify(n.imageUrls || []), n.videoUrl || "", n.scheduledAt || null, n.format, EDITABLE]
      );
    }
    const meta = out.post.aiMeta && out.post.aiMeta !== p.aiMeta ? out.post.aiMeta : null;
    const reviewFlag = o.stage === "draft" || !opts.probeImageVision ? {} : { imageReviewFlag: visionMissed ? { at: (/* @__PURE__ */ new Date()).toISOString(), reason: imageVisionReviewFlag(post, null) } : null };
    if (visionMissed) console.warn("[social.preflight] image not compared with the caption; flagged for review", workspaceId, id);
    const measured = firstFacts.videoFile ? { videoMeasured: firstFacts.videoFile } : {};
    await savePreflight(workspaceId, id, out.record, __spreadValues(__spreadValues(__spreadValues({}, meta ? Object.fromEntries(Object.entries(meta).filter(([k]) => k !== "preflight")) : {}), reviewFlag), measured));
    if (o.stage !== "draft") await linkSystemFix(workspaceId, id, out.record, p.aiMeta);
    const retriesUsed = Math.max(0, out.record.attempts.length - 1);
    if (retriesUsed) {
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ autoFix: { count: used + retriesUsed, at: (/* @__PURE__ */ new Date()).toISOString() } })]
      );
    }
    if (out.changed) await afterContentChange(workspaceId, id, "preflight retry changed the post");
    let mediaOk = true;
    if (o.stage !== "draft") {
      const hashed = await hashPostMedia(workspaceId, id);
      mediaOk = hashed.ok;
      if (!hashed.ok) {
        await savePublishResult(workspaceId, id, "preflight", "failed", `media.unfetchable: ${hashed.reason}`);
        const status = (_a3 = /HTTP (\d{3}|\?)/.exec(hashed.reason)) == null ? void 0 : _a3[1];
        await appendQaCauses(workspaceId, id, [{ checkId: "media.unfetchable", title: "Media could not be fetched and hashed", via: "fix-gaps", n: 0, changed: "media hash at preflight", passed: false, measured: status ? `HTTP ${status}` : "fetch failed", reason: hashed.reason.slice(0, 200), failure: { reason: hashed.reason.slice(0, 200), blocker: "missing-asset", measured: status ? `HTTP ${status}` : "fetch failed" } }]);
      } else {
        const brandNow = brandRules(workspaceId);
        const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
        const missing3 = out.record.status === "passed" && cur.rows[0] ? socialRequiredChecksProblem(out.record, preflightPostOf(toPost(cur.rows[0])), brandNow) : "";
        if (cur.rows[0]) await stampImageFacts(workspaceId, id, preflightPostOf(toPost(cur.rows[0])), out.post, out.facts);
        await savePublishResult(
          workspaceId,
          id,
          "preflight",
          out.record.status === "passed" && !missing3 ? "passed" : "failed",
          missing3 || out.record.review.map((r) => r.checkId).join(", ")
        );
      }
    }
    if (o.stage !== "draft" && out.record.status === "passed" && mediaOk && !o.skipFinalQa) await runFinalQaLoop(workspaceId, id, hooks);
    return { record: out.record, changed: out.changed, mediaOk };
  }
  function checkOnlyIo() {
    const load = async (id) => {
      const res = await q(`select ${postCols} from ${posts} where id = $1`, [id]);
      if (!res.rows[0]) return null;
      const p = toPost(res.rows[0]);
      const ws = p.workspaceId;
      return { id: p.id, workspaceId: ws, status: p.status, post: preflightPostOf(p), brand: brandRules(ws), qaBrand: qaBrandFor(ws, p.id), siblings: await preflightSiblings(p), notify: notifyFor(ws, p.id) };
    };
    return {
      load,
      gatherFacts: (row) => gatherFor(row.post, row.brand, { checkOnly: true }),
      savePreflight: async (row, record, facts) => {
        const measured = facts.videoFile ? { videoMeasured: facts.videoFile } : {};
        await savePreflight(row.workspaceId, row.id, record, measured);
      },
      saveMediaHashes: async (row, hashes) => {
        await q(
          `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
          [row.workspaceId, row.id, JSON.stringify({ mediaContentHashes: hashes })]
        );
      },
      savePublishResult: (row, name, status, detail, by) => savePublishResult(row.workspaceId, row.id, name, status, detail, by),
      appendCauses: (row, attempts) => appendQaCauses(row.workspaceId, row.id, attempts),
      fail: async (row, f) => {
        var _a3, _b;
        const cur = await load(row.id);
        const aiMeta = (_a3 = cur == null ? void 0 : cur.post.aiMeta) != null ? _a3 : row.post.aiMeta;
        const review = f.checks.map((checkId) => ({ checkId }));
        await linkSystemFix(row.workspaceId, row.id, f.stage === "preflight" && f.record ? f.record : { status: "needs_review", review, fingerprint: f.versionHash }, aiMeta);
        if (f.stage === "preflight") return ((_b = f.record) == null ? void 0 : _b.status) === "needs_review" && cardSink2 ? "filed" : "none";
        if (f.stage !== "gemini" || !f.qa) return "none";
        return fileFinalQaCard(row.workspaceId, row.id, f.qa, { checkOnly: true });
      },
      // One model call, no retry (stop on the first vendor error). A desk's own finalQa is called as it is wired.
      finalQa: async (asset, brand, deps) => opts.finalQa === false ? null : opts.finalQa ? opts.finalQa(asset, brand) : runSocialFinalQa(asset, brand, deps),
      // The desk's image look was due and gave no answer (Gemini error / timeout): a vendor error.
      vendorError: (row, facts) => opts.probeImageVision && (row.post.imageUrls || [])[0] && !String(row.post.videoUrl || "").trim() && facts.imageVision == null ? "The image look (vision model) did not answer." : "",
      mediaFetch: opts.mediaFetch
    };
  }
  async function hashPostMedia(workspaceId, id) {
    try {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      if (!res.rows[0]) return { ok: false, reason: "post gone" };
      const p = toPost(res.rows[0]);
      const urls = [...p.imageUrls || [], ...p.videoUrl ? [p.videoUrl] : []];
      const got = await fetchMediaContent(urls, opts.mediaFetch);
      if (!got.ok) return { ok: false, reason: `${got.reason} (${got.url.slice(0, 120)})` };
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ mediaContentHashes: got.hashes })]
      );
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: err instanceof Error ? err.message.slice(0, 200) : "hash failed" };
    }
  }
  async function mediaHashesCurrent(p) {
    const urls = [...p.imageUrls || [], ...p.videoUrl ? [p.videoUrl] : []];
    const got = await fetchMediaContent(urls, opts.mediaFetch);
    if (!got.ok) return false;
    const stored = (p.aiMeta || {}).mediaContentHashes || {};
    return Object.entries(got.hashes).every(([u, h]) => stored[u] === h);
  }
  async function savePublishResult(workspaceId, id, name, status, detail = "", by = "") {
    try {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = res.rows[0];
      if (!row) return;
      const p = toPost(row);
      const versionHash = socialVersionHash(preflightPostOf(p));
      const next = recordPublishResult(p.aiMeta, name, __spreadValues({ status, versionHash, detail }, by ? { by } : {}));
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ publishResults: next.publishResults, publishHistory: next.publishHistory })]
      );
      const last = readPublishHistory(next).slice(-1)[0];
      if (last) await mirrorHistory(workspaceId, id, p.channel, last);
    } catch (err) {
      console.warn("[social.publish-gate] result write failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  const finalQa = opts.finalQa === false ? null : opts.finalQa || ((asset, brand) => runSocialFinalQa(asset, brand));
  function qaBrandFor(workspaceId, postId) {
    var _a3;
    const b = brandRules(workspaceId);
    const label = (pf == null ? void 0 : pf.notify) ? pf.notify(workspaceId, postId).brandLabel : "";
    return __spreadValues(__spreadValues({
      name: String(b.brandName || label || "").trim(),
      palette: b.palette,
      logo: b.logo,
      otherFleetBrands: (b.brandOtherBrands || []).map((o) => o.brand)
    }, b.demoScreenshots ? { demoScreenshots: b.demoScreenshots } : {}), ((_a3 = b.allowedPeople) == null ? void 0 : _a3.length) ? { allowedPeople: b.allowedPeople } : {});
  }
  async function appendQaCauses(workspaceId, id, attempts) {
    var _a3;
    if (!attempts.length) return;
    try {
      const res = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const meta = ((_a3 = res.rows[0]) == null ? void 0 : _a3.ai_meta) || {};
      const record = readPreflightRecord(meta.preflight);
      if (!record) return;
      const notify = notifyFor(workspaceId, id);
      const next = appendPreflightCauseAttempts(__spreadValues(__spreadValues({}, meta.preflight), record), attempts, {
        desk: (notify == null ? void 0 : notify.desk) || "Social",
        brand: (notify == null ? void 0 : notify.brand) || workspaceId,
        workspace: workspaceId,
        itemId: id,
        generator: socialCauseGenerator(meta, attempts[0].checkId)
      });
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ preflight: next })]
      );
    } catch (err) {
      console.warn("[social.final-qa] cause write failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
  }
  async function runFinalQaLoop(workspaceId, id, hooks) {
    var _a3, _b;
    if (!finalQa) return null;
    let last = null;
    let lastChange = "Gemini final QA on the version that passed preflight.";
    let failedBefore = [];
    try {
      for (let n = 0; n < FINAL_QA_MAX_TRIES; n++) {
        const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
        if (!res.rows[0]) return last;
        const p = toPost(res.rows[0]);
        const vh = socialVersionHash(preflightPostOf(p));
        const pfr = readPublishResults(p.aiMeta).preflight;
        if (!pfr || pfr.status !== "passed" || pfr.versionHash !== vh) return last;
        let r;
        try {
          const salt = (((_a3 = readSystemFixLink(p.aiMeta)) == null ? void 0 : _a3.reruns) || []).join(",");
          r = await finalQa(__spreadValues({ channel: p.channel, format: p.format, caption: p.caption, title: p.title, imageUrls: p.imageUrls, videoUrl: p.videoUrl, transcript: typeof ((_b = p.aiMeta) == null ? void 0 : _b.voiceoverScript) === "string" ? p.aiMeta.voiceoverScript : void 0, versionHash: vh }, salt ? { cacheSalt: salt } : {}), qaBrandFor(workspaceId, id));
        } catch (err) {
          r = { status: "error", failures: [{ check: "qa.model", reason: err instanceof Error ? err.message.slice(0, 200) : "error" }], model: "", at: (/* @__PURE__ */ new Date()).toISOString() };
        }
        await savePublishResult(workspaceId, id, "gemini-qa", r.status, finalQaDetail(r), r.model ? `model:${r.model}` : "");
        last = r;
        {
          const at = (/* @__PURE__ */ new Date()).toISOString();
          const failedNow = r.status === "passed" ? [] : r.failures.map((f) => f.check);
          await appendQaCauses(workspaceId, id, [
            ...r.failures.filter(() => r.status !== "passed").map((f) => ({ checkId: f.check, title: `Gemini final QA: ${f.check}`, via: "final-qa", n, at, changed: lastChange, passed: false, reason: f.reason, failure: { reason: f.reason, blocker: "unknown" } })),
            ...failedBefore.filter((c) => !failedNow.includes(c)).map((c) => ({ checkId: c, via: "final-qa", n, at, changed: lastChange, passed: true }))
          ]);
          failedBefore = failedNow;
        }
        if (r.status === "passed") return r;
        if (r.status === "error") return r;
        await fileFalsePositiveCards(workspaceId, id, p, vh, r);
        if (n === FINAL_QA_MAX_TRIES - 1) break;
        const directives = finalQaFixDirectives(r.failures, n, p);
        const used = autoFixCount(p.aiMeta);
        if (!hooks || !directives.length || used >= AUTO_FIX_MAX) break;
        await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify({ autoFix: { count: used + 1, at: (/* @__PURE__ */ new Date()).toISOString() } })]);
        const out = await applySocialDirectives({ post: preflightPostOf(p), stage: "approve", brand: brandRules(workspaceId) }, directives, hooks);
        const next = out.post;
        if (socialVersionHash(next) === vh) break;
        await q(
          `update ${posts} set caption = $3, title = $4, link_url = $5, image_urls = $6::jsonb, video_url = $7, updated_at = now()
           where workspace_id = $1 and id = $2 and status = any($8::text[])`,
          [workspaceId, id, next.caption, next.title || "", next.linkUrl || "", JSON.stringify(next.imageUrls || []), next.videoUrl || "", EDITABLE]
        );
        await afterContentChange(workspaceId, id, `final QA fix: ${(out.applied || []).join(", ") || "media/copy changed"}`);
        lastChange = `Fix gaps round ${n + 1}: ${(out.applied || []).join(", ") || "media/copy changed"}`.slice(0, 200);
        const again = await runPreflightFor(workspaceId, id, { stage: "approve", hooks, retry: true, skipFinalQa: true });
        if (!again || again.record.status !== "passed") return last;
      }
      if (last && last.status !== "passed") {
        const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
        if (cur.rows[0] && last.failures.length) {
          const p = toPost(cur.rows[0]);
          await linkSystemFix(workspaceId, id, { status: "needs_review", review: last.failures.map((f) => ({ checkId: f.check })), fingerprint: socialVersionHash(preflightPostOf(p)) }, p.aiMeta);
        }
        await fileFinalQaCard(workspaceId, id, last);
      }
    } catch (err) {
      console.warn("[social.final-qa] loop failed", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
    }
    return last;
  }
  async function fileFalsePositiveCards(workspaceId, id, p, vh, r) {
    var _a3, _b, _c, _d;
    const codes = cardSink2 ? qaFalsePositiveCodes(r, p.aiMeta, vh) : [];
    if (!codes.length) return;
    const notify = notifyFor(workspaceId, id);
    const title = (String(p.title || "").trim() || String(p.caption || "").split("\n").find((l) => l.trim()) || id).replace(/\s+/g, " ").slice(0, 80);
    const preflightPassed = ((_b = readPreflightRecord((_a3 = p.aiMeta) == null ? void 0 : _a3.preflight)) == null ? void 0 : _b.requiredPassed) || [];
    const filed = __spreadValues({}, ((_c = p.aiMeta) == null ? void 0 : _c[QA_FALSE_POSITIVE_META]) || {});
    for (const qaCode of codes) {
      const reason = ((_d = r.failures.find((f) => f.check === qaCode)) == null ? void 0 : _d.reason) || "failed";
      try {
        await cardSink2({
          brand: (notify == null ? void 0 : notify.brand) || workspaceId,
          brandLabel: notify == null ? void 0 : notify.brandLabel,
          desk: (notify == null ? void 0 : notify.desk) || "Social",
          itemId: id,
          itemTitle: title,
          itemUrl: (notify == null ? void 0 : notify.itemUrl) || "",
          event: "failed",
          checkIds: [qaCode],
          reason,
          body: qaFalsePositiveBody({ qaCode, reason, itemId: id, title, brandLabel: (notify == null ? void 0 : notify.brandLabel) || workspaceId, versionHash: vh, preflightPassed }),
          falsePositive: { qaCode, versionHash: vh, preflightPassed: [...preflightPassed] }
        });
        filed[qaCode] = vh;
      } catch (err) {
        console.error("[social.final-qa] false-positive card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
      }
    }
    await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify({ [QA_FALSE_POSITIVE_META]: filed })]);
  }
  async function fileFinalQaCard(workspaceId, id, r, o = {}) {
    var _a3;
    if (!cardSink2) return "none";
    const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
    if (!res.rows[0]) return "none";
    const p = toPost(res.rows[0]);
    const vh = socialVersionHash(preflightPostOf(p));
    if (((_a3 = p.aiMeta) == null ? void 0 : _a3.finalQaCard) === vh) return "already-filed";
    const notify = notifyFor(workspaceId, id);
    const title = (String(p.title || "").trim() || String(p.caption || "").split("\n").find((l) => l.trim()) || id).replace(/\s+/g, " ").slice(0, 80);
    const lines = [
      o.checkOnly ? `Gemini final QA failed on a check-only rerun (no fix was tried): **${title}** (${(notify == null ? void 0 : notify.brandLabel) || workspaceId}, Social).` : `Gemini final QA failed ${FINAL_QA_MAX_TRIES} times (or could not be fixed automatically): **${title}** (${(notify == null ? void 0 : notify.brandLabel) || workspaceId}, Social).`,
      "",
      `Item: post id ${id}. Version ${vh.slice(0, 12)}. Status: ${r.status}.`,
      "",
      ...r.failures.map((f) => `- **${f.check}**: ${f.reason}`),
      "",
      o.checkOnly ? `Its status (${p.status}) was not changed. It cannot be sent until the final QA passes on its current version.` : "The post stays a draft and cannot be sent until the final QA passes on its current version."
    ];
    try {
      await cardSink2(__spreadValues({
        brand: (notify == null ? void 0 : notify.brand) || workspaceId,
        brandLabel: notify == null ? void 0 : notify.brandLabel,
        desk: (notify == null ? void 0 : notify.desk) || "Social",
        itemId: id,
        itemTitle: title,
        itemUrl: (notify == null ? void 0 : notify.itemUrl) || "",
        event: "failed",
        checkIds: r.failures.map((f) => f.check),
        body: lines.join("\n")
      }, r.failures.length ? { globalFix: { checkIds: [...new Set(r.failures.map((f) => f.check))], fingerprint: vh } } : {}));
      await q(
        `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify({ finalQaCard: vh })]
      );
      return "filed";
    } catch (err) {
      console.error("[social.final-qa] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
      return "failed";
    }
  }
  async function preflightForApprove(p) {
    var _a3;
    if (!pf) return;
    const post = preflightPostOf(p);
    const brand = brandRules(p.workspaceId);
    let record = socialPreflightRecordOf(p.aiMeta);
    if (record && record.status !== "passed" && record.override && record.fingerprint === socialPreflightFingerprint(post, "approve")) {
      throw new Error(OVERRIDE_NEVER_COUNTS);
    }
    const fresh = record && record.fingerprint === socialPreflightFingerprint(post, "approve") && Array.isArray(record.requiredPassed) && ((_a3 = readPublishResults(p.aiMeta).preflight) == null ? void 0 : _a3.status) === "passed" && await mediaHashesCurrent(p);
    if (!fresh) {
      const out = await runPreflightFor(p.workspaceId, p.id, { stage: "approve", retry: false });
      record = (out == null ? void 0 : out.record) || null;
      if (out && !out.mediaOk) throw new Error("Cannot approve: the media could not be fetched and hashed, so its content is not verified.");
    }
    if (!record) throw new Error("Cannot approve: preflight did not run.");
    if (record.status !== "passed") {
      if (record.override) throw new Error(OVERRIDE_NEVER_COUNTS);
      throw new Error(`Cannot approve: Preflight failed (${record.review.map((r) => r.checkId).join(", ") || record.status}) and needs review. ${record.howToPass.join(" ")}`.trim());
    }
    const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [p.workspaceId, p.id]);
    const now = cur.rows[0] ? toPost(cur.rows[0]) : p;
    const missing3 = socialRequiredChecksProblem(record, preflightPostOf(now), brand);
    if (missing3) throw new Error(`Cannot approve: ${missing3}`);
  }
  async function finalQaForApprove(p) {
    var _a3;
    if (!pf) return;
    const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [p.workspaceId, p.id]);
    const now = cur.rows[0] ? toPost(cur.rows[0]) : p;
    const vh = socialVersionHash(preflightPostOf(now));
    const stored = readPublishResults(now.aiMeta)["gemini-qa"];
    if (stored && stored.versionHash === vh && stored.status === "passed") return;
    if (!finalQa) throw new Error("Cannot approve: no Gemini final QA pass for this exact version (this desk runs no Gemini QA in its store). Run the Gemini final QA on this version first.");
    let r = null;
    const looped = await runFinalQaLoop(p.workspaceId, p.id, await fullHooksFor(p.workspaceId));
    if (looped) r = { status: looped.status, detail: finalQaDetail(looped) };
    else {
      let direct;
      try {
        direct = await finalQa({ channel: now.channel, format: now.format, caption: now.caption, title: now.title, imageUrls: now.imageUrls, videoUrl: now.videoUrl, transcript: typeof ((_a3 = now.aiMeta) == null ? void 0 : _a3.voiceoverScript) === "string" ? now.aiMeta.voiceoverScript : void 0, versionHash: vh }, qaBrandFor(p.workspaceId, p.id));
      } catch (err) {
        direct = { status: "error", failures: [{ check: "qa.model", reason: err instanceof Error ? err.message.slice(0, 200) : "error" }], model: "", at: (/* @__PURE__ */ new Date()).toISOString() };
      }
      await savePublishResult(p.workspaceId, p.id, "gemini-qa", direct.status, finalQaDetail(direct));
      r = { status: direct.status, detail: finalQaDetail(direct) };
    }
    if (r.status !== "passed") throw new Error(`Cannot approve: Gemini final QA ${r.status === "error" ? "could not run" : "failed"} (${r.detail}).`);
  }
  async function linkSystemFix(workspaceId, id, record, aiMeta) {
    var _a3;
    const prev = readSystemFixLink(aiMeta);
    const failing = record.status === "passed" ? [] : [...new Set(record.review.map((r) => r.checkId))];
    if (!failing.length && !prev) return;
    const brand = String(((_a3 = notifyFor(workspaceId, id)) == null ? void 0 : _a3.brand) || workspaceId);
    const checks = failing.map((checkId) => {
      var _a4, _b;
      return { checkId, version: (_b = (_a4 = socialPreflightRegistry().get(checkId)) == null ? void 0 : _a4.version) != null ? _b : 0, marker: preflightGlobalFixMarker(brand, checkId) };
    });
    const fresh = checks.filter((c) => !(prev == null ? void 0 : prev.checks.some((x) => x.checkId === c.checkId)));
    const seen = [...(prev == null ? void 0 : prev.seen) || [], ...fresh.length && pf ? await seenSystemFixKeys(fresh, pf.systemFixCard || ((m) => preflightGlobalFixCardDone(m))) : []];
    const link = __spreadValues({
      brand,
      at: (/* @__PURE__ */ new Date()).toISOString(),
      fingerprint: record.fingerprint,
      checks,
      reruns: (prev == null ? void 0 : prev.reruns) || []
    }, seen.length ? { seen: [...new Set(seen)] } : {});
    await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify({ systemFix: link })]);
  }
  async function tryAutoRepair(workspaceId, id) {
    var _a3;
    if (!pf) return false;
    try {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      if (!res.rows[0]) return false;
      const p = toPost(res.rows[0]);
      if (p.status !== "draft" && p.status !== "failed") return false;
      if (autoFixCount(p.aiMeta) >= AUTO_FIX_MAX && ((_a3 = socialPreflightRecordOf(p.aiMeta)) == null ? void 0 : _a3.status) !== "passed") return false;
      const out = await runPreflightFor(workspaceId, id, { stage: "approve", hooks: await fullHooksFor(workspaceId), retry: true });
      if (!out || out.record.status !== "passed") return false;
      return await api.approveSocialPost(workspaceId, id, "system:auto-repair");
    } catch (err) {
      console.warn("[social.publish-gate] auto-repair did not pass", id, err instanceof Error ? err.message.slice(0, 200) : "failed");
      return false;
    }
  }
  const api = {
    /**
     * PLAT-927 D6: the shared send entry point for this desk (gateBeforeSocialSend wired to this
     * store). Every send path (Buffer hand-off, tick, catch-up, Publish now, held-post repair) calls it
     * and sends only on ok, with the pass. `repair` is the brand's own repair (AF re-render).
     */
    async gateBeforeSend(workspaceId, id, o = {}) {
      const load = async () => {
        const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
        return res.rows[0] ? preflightPostOf(toPost(res.rows[0])) : null;
      };
      return gateBeforeSocialSend({
        load,
        // PLAT-876 S3: the send-time re-run has the same full fix set as create / Approve (writer, image, render).
        runPreflight: async (r) => runPreflightFor(workspaceId, id, { stage: "approve", retry: r.retry, hooks: await fullHooksFor(workspaceId) }),
        repair: o.repair,
        approve: (by) => api.approveSocialPost(workspaceId, id, by),
        saveAutoFixCount: async (count) => {
          await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now() where workspace_id = $1 and id = $2`, [workspaceId, id, JSON.stringify({ autoFix: { count, at: (/* @__PURE__ */ new Date()).toISOString() } })]);
        },
        hold: async (reason, block2) => {
          const hold = { reason, flags: [{ field: block2.check.startsWith("media") ? "media" : "caption", message: reason }], stage: "publish", at: (/* @__PURE__ */ new Date()).toISOString() };
          const held = await holdForFix(id, hold, block2, { repair: false });
          if (!held) {
            const cur = await load();
            await alertHeld(workspaceId, id, String((cur == null ? void 0 : cur.channel) || ""), hold, block2);
          }
        },
        // holdForFix / alertHeld above already alerted Staff (and throw when nothing was delivered).
        alert: async () => void 0,
        requiredResults: o.requiredResults,
        brand: brandRules(workspaceId),
        mediaFetch: opts.mediaFetch,
        send: o.send
      });
    },
    toPost,
    toAccount,
    dueFromRecord,
    /** PLAT-618: run preflight (with retries unless retry: false) and store ai_meta.preflight. */
    runSocialPreflight: runPreflightFor,
    /**
     * PLAT-876 cohort rerun: the CHECK-ONLY rerun on one post by its explicit id, at any status, with
     * the switch off: preflight on stored facts (no retries, no hooks), then Gemini on the exact version
     * with the caller's fresh cacheSalt; results, causes, the system-fix link and one card on a fail.
     * Never approves, holds, hands off or changes the status / content (check-only-rerun.ts).
     */
    checkOnlyRerun: (id, o) => runCheckOnlyRerun(checkOnlyIo(), id, o),
    /** PLAT-618: the post's stored record and whether it may be approved / published now. */
    async socialPreflightStatus(workspaceId, id) {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = res.rows[0];
      if (!row) return null;
      const p = toPost(row);
      return { record: socialPreflightRecordOf(p.aiMeta), gate: socialPreflightGate(preflightPostOf(p)) };
    },
    // PLAT-876 S3 QA (Rob 12/7: no overrides): the owner override is removed. A post whose 3 automatic
    // fixes are used stays held with its card (the fix goes into the system); nothing passes it by hand.
    async loadSocialDesk(workspaceId, limit = 100) {
      const res = await opts.query(deskSnapshotSql(opts.tables, opts.columns), [workspaceId, limit, ttl]);
      const row = res.rows[0] || {};
      const postRows = asRows(row.posts).map((r) => toPost(r));
      const accountRows = asRows(row.accounts).map((r) => toAccount(r));
      const pendingRows = [];
      for (const r of asRows(row.pending)) {
        try {
          pendingRows.push({
            id: String(r.id),
            provider: String(r.provider),
            channel: String(r.channel),
            payload: opts.decrypt(String(r.payload_enc || ""))
          });
        } catch (e) {
        }
      }
      const rawCounts = row.status_counts && typeof row.status_counts === "object" ? row.status_counts : {};
      const statusCounts = {};
      for (const [key, value] of Object.entries(rawCounts)) {
        const n = Number(value);
        if (Number.isFinite(n) && n > 0) statusCounts[key] = n;
      }
      return { posts: postRows, accounts: accountRows, pending: pendingRows, statusCounts };
    },
    async listSocialAccounts(workspaceId) {
      const res = await q(`select ${accountCols} from ${accounts} where workspace_id = $1 order by channel`, [workspaceId]);
      return res.rows.map(toAccount);
    },
    async getSocialAccountSecret(workspaceId, channel) {
      const res = await q(
        `select ${accountCols}, creds_enc from ${accounts} where workspace_id = $1 and channel = $2`,
        [workspaceId, channel]
      );
      const row = res.rows[0];
      if (!row) return null;
      return { account: toAccount(row), creds: opts.decrypt(String(row.creds_enc || "")) };
    },
    async upsertSocialAccount(input) {
      const appKey = String(input.appKey || "").trim();
      const appScope = String(input.appScope || "internal_brand").trim() || "internal_brand";
      const expiresAt = input.expiresAt || null;
      await q(
        `insert into ${accounts}
           (id, workspace_id, channel, provider, external_id, label, creds_enc, meta, status, last_error, connected_by,
            app_key, app_scope, expires_at, last_checked_at, health, updated_at)
         values ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, 'connected', '', $9, $10, $11, $12::timestamptz, now(), 'ok', now())
         on conflict (workspace_id, channel) do update set
           provider = excluded.provider, external_id = excluded.external_id, label = excluded.label,
           creds_enc = excluded.creds_enc, meta = excluded.meta, status = 'connected', last_error = '',
           connected_by = excluded.connected_by,
           app_key = case when excluded.app_key <> '' then excluded.app_key else ${accounts}.app_key end,
           app_scope = excluded.app_scope,
           expires_at = coalesce(excluded.expires_at, ${accounts}.expires_at),
           last_checked_at = now(), health = 'ok', updated_at = now()`,
        [
          opts.newId("sac"),
          input.workspaceId,
          input.channel,
          input.provider,
          input.externalId,
          input.label,
          opts.encrypt(input.creds),
          // PLAT-653: the connect stamp Admin's "connected at" reads (health checks never write it).
          JSON.stringify(__spreadProps(__spreadValues({}, input.meta), { connectedAt: (/* @__PURE__ */ new Date()).toISOString() })),
          input.connectedBy,
          appKey,
          appScope,
          expiresAt
        ]
      );
    },
    async saveSocialAccountCreds(id, creds, expiresAt) {
      await q(
        `update ${accounts} set creds_enc = $2, status = 'connected', last_error = '', health = 'ok',
           expires_at = coalesce($3::timestamptz, expires_at), last_checked_at = now()${okStamp}, updated_at = now()
         where id = $1`,
        [id, opts.encrypt(creds), expiresAt || null]
      );
    },
    acquireRefreshLease,
    releaseRefreshLease,
    /** The lease as a RefreshLease for refreshAccountLocked (key = account id). */
    refreshLease: () => ({ acquire: acquireRefreshLease, release: releaseRefreshLease }),
    async markSocialAccountError(id, message, health = "error") {
      await q(
        `update ${accounts} set status = 'error', health = $3, last_error = $2, last_checked_at = now()${errStamp}, updated_at = now()
         where id = $1`,
        [id, message.slice(0, 500), health]
      );
    },
    async updateSocialAccountHealth(id, patch) {
      var _a3, _b;
      const ok = patch.health === "ok" || patch.health === "expiring";
      const stamp2 = ok ? okStamp : errStamp;
      const http = httpCol && !ok ? `, last_error_http = ${Number.isFinite(Number(patch.lastErrorHttp)) && patch.lastErrorHttp != null ? Math.trunc(Number(patch.lastErrorHttp)) : "null"}` : "";
      await q(
        `update ${accounts} set health = $2${stamp2}${http},
           expires_at = coalesce($3::timestamptz, expires_at),
           last_error = case
             when $2 in ('ok','expiring') then coalesce($4, '')
             else coalesce($4, last_error)
           end,
           last_checked_at = now(),
           status = case
             when $2 in ('revoked','expired','error') then 'error'
             when $2 in ('ok','expiring') then 'connected'
             else status
           end,
           updated_at = now()
         where id = $1`,
        [id, patch.health, (_a3 = patch.expiresAt) != null ? _a3 : null, (_b = patch.lastError) != null ? _b : null]
      );
    },
    async markSocialAccountRevoked(workspaceId, channel, message) {
      await q(
        `update ${accounts} set status = 'error', health = 'revoked', last_error = $3,
           last_checked_at = now()${errStamp}, updated_at = now()
         where workspace_id = $1 and channel = $2`,
        [workspaceId, channel, message.slice(0, 500)]
      );
    },
    async deleteSocialAccount(workspaceId, channel) {
      await q(`delete from ${accounts} where workspace_id = $1 and channel = $2`, [workspaceId, channel]);
    },
    async saveSocialPending(input) {
      const id = opts.newId("spn");
      await q(`delete from ${pending} where created_at < now() - ($1 || ' minutes')::interval`, [ttl]);
      await q(
        `insert into ${pending} (id, workspace_id, provider, channel, payload_enc, created_by) values ($1,$2,$3,$4,$5,$6)`,
        [id, input.workspaceId, input.provider, input.channel, opts.encrypt(input.payload), input.createdBy]
      );
      return id;
    },
    async listSocialPending(workspaceId) {
      const res = await q(
        `select id, provider, channel, payload_enc from ${pending}
         where workspace_id = $1 and created_at > now() - ($2 || ' minutes')::interval order by created_at desc`,
        [workspaceId, ttl]
      );
      return res.rows.map((r) => ({
        id: String(r.id),
        provider: String(r.provider),
        channel: String(r.channel),
        payload: opts.decrypt(String(r.payload_enc || ""))
      }));
    },
    async getSocialPending(workspaceId, id) {
      const res = await q(
        `select id, provider, channel, payload_enc from ${pending}
         where workspace_id = $1 and id = $2 and created_at > now() - ($3 || ' minutes')::interval`,
        [workspaceId, id, ttl]
      );
      const r = res.rows[0];
      if (!r) return null;
      return {
        id: String(r.id),
        provider: String(r.provider),
        channel: String(r.channel),
        payload: opts.decrypt(String(r.payload_enc || ""))
      };
    },
    async deleteSocialPending(workspaceId, id) {
      await q(`delete from ${pending} where workspace_id = $1 and id = $2`, [workspaceId, id]);
    },
    async listSocialPosts(workspaceId, limit = 100) {
      const res = await q(
        `select ${postCols} from ${posts} where workspace_id = $1 order by scheduled_at desc limit $2`,
        [workspaceId, limit]
      );
      return res.rows.map(toPost);
    },
    async getSocialPost(workspaceId, id) {
      const res = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      return res.rows[0] ? toPost(res.rows[0]) : null;
    },
    async createSocialPost(workspaceId, input, createdBy) {
      var _a3;
      const id = opts.newId("spo");
      const base = [
        id,
        workspaceId,
        input.channel,
        input.format,
        typeof input.caption === "string" ? stripGbpHashtags(input.caption, String(input.channel || "")) : input.caption,
        input.title,
        input.linkUrl,
        JSON.stringify(input.imageUrls || []),
        input.videoUrl || "",
        input.visibility,
        input.scheduledAt
      ];
      if (writeSourceRef) {
        await q(
          `insert into ${posts}
             (id, workspace_id, channel, format, caption, title, link_url, image_urls, video_url, visibility,
              scheduled_at, status, source_ref, created_by, ai_meta)
           values ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11,'draft',$12,$13,$14::jsonb)`,
          [...base, (_a3 = input.sourceRef) != null ? _a3 : "", createdBy, input.aiMeta ? JSON.stringify(input.aiMeta) : null]
        );
      } else {
        await q(
          `insert into ${posts}
             (id, workspace_id, channel, format, caption, title, link_url, image_urls, video_url, visibility,
              scheduled_at, status, created_by, ai_meta)
           values ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11,'draft',$12,$13::jsonb)`,
          [...base, createdBy, input.aiMeta ? JSON.stringify(input.aiMeta) : null]
        );
      }
      if (pf) {
        await runPreflightFor(workspaceId, id, { stage: "draft" }).catch(
          (err) => console.error("[preflight] draft check failed", err instanceof Error ? err.message.slice(0, 200) : "failed")
        );
      }
      return id;
    },
    async updateSocialPost(workspaceId, id, input) {
      var _a3;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      const res = await q(
        `update ${posts} set channel = $3, format = $4, caption = $5, title = $6, link_url = $7,
           image_urls = $8::jsonb, video_url = $9, visibility = $10, scheduled_at = $11, status = 'draft',
           approved_by = '', approved_at = null, error_code = '', last_error = '', updated_at = now(),
           ai_meta = case when $13::boolean then $14::jsonb else ai_meta end
         where workspace_id = $1 and id = $2 and status = any($12::text[])`,
        [
          workspaceId,
          id,
          input.channel,
          input.format,
          typeof input.caption === "string" ? stripGbpHashtags(input.caption, String(input.channel || "")) : input.caption,
          input.title,
          input.linkUrl,
          JSON.stringify(input.imageUrls || []),
          input.videoUrl || "",
          input.visibility,
          input.scheduledAt,
          EDITABLE,
          input.aiMeta !== void 0,
          input.aiMeta ? JSON.stringify(input.aiMeta) : null
        ]
      );
      const changed = ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
      if (changed) await afterBufferChange(bufferBefore);
      if (changed) await afterContentChange(workspaceId, id, "post edited");
      if (changed) await q(`update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) - 'autoFix' where workspace_id = $1 and id = $2`, [workspaceId, id]);
      return changed;
    },
    async saveYoutubeStaffRow(workspaceId, id, row) {
      var _a3, _b;
      const res = await q(
        `update ${posts} set title = $3, caption = $4, format = $5, visibility = $6, scheduled_at = $7,
           status = coalesce($8, status), ai_meta = $9::jsonb,
           image_urls = case when $10::text is null then image_urls else jsonb_build_array($10::text) end,
           updated_at = now()
         where workspace_id = $1 and id = $2 and channel = 'youtube' and status = any($11::text[])`,
        [
          workspaceId,
          id,
          row.title,
          row.caption,
          row.format,
          row.visibility,
          row.scheduledAt,
          row.status,
          JSON.stringify(row.aiMeta || {}),
          row.imageUrl || null,
          ["draft", "scheduled"]
        ]
      );
      if (((_a3 = res.rowCount) != null ? _a3 : 0) > 0) await afterContentChange(workspaceId, id, "YouTube fields edited");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async editSocialPostText(workspaceId, id, edits, statuses) {
      var _a3;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      const res = await q(
        `update ${posts} set caption = case when channel ilike '%google%' then $6 else $3 end,
           scheduled_at = $4, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, edits.caption, edits.scheduledAt, statuses, stripGbpHashtags(edits.caption, "google_business")]
      );
      const changed = ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
      if (changed) await afterBufferChange(bufferBefore);
      if (changed) await afterContentChange(workspaceId, id, "caption edited");
      return changed;
    },
    /**
     * PLAT-548 Add caption: swap one image URL for its captioned copy in place (carousel order kept)
     * and save ai_meta. The original file is not touched. Draft and failed rows only (an approved
     * post may already be with Buffer; edit it back to draft first).
     */
    async captionSocialPostImage(workspaceId, id, fromUrl, toUrl, aiMeta) {
      var _a3, _b;
      const res = await q(
        `update ${posts} set image_urls = (
             select coalesce(jsonb_agg(case when e.value = to_jsonb($3::text) then to_jsonb($4::text) else e.value end order by e.ord), '[]'::jsonb)
             from jsonb_array_elements(image_urls::jsonb) with ordinality as e(value, ord)
           ),
           ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($6::text[]) and image_urls::jsonb ? $3`,
        [workspaceId, id, fromUrl, toUrl, JSON.stringify(aiMeta), EDITABLE]
      );
      if (((_a3 = res.rowCount) != null ? _a3 : 0) > 0) await afterContentChange(workspaceId, id, "image caption added");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    /**
     * PLAT-556 Refit / Replace image: swap one image URL in place (carousel order kept) and save
     * ai_meta. Draft, failed and scheduled rows; scheduled_at, caption, channel and status are not
     * touched. Refused when Buffer already holds the post (its copy would not change).
     */
    async refitSocialPostImage(workspaceId, id, fromUrl, toUrl, aiMeta) {
      var _a3, _b;
      const res = await q(
        `update ${posts} set image_urls = (
             select coalesce(jsonb_agg(case when e.value = to_jsonb($3::text) then to_jsonb($4::text) else e.value end order by e.ord), '[]'::jsonb)
             from jsonb_array_elements(image_urls::jsonb) with ordinality as e(value, ord)
           ),
           ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($6::text[]) and image_urls::jsonb ? $3
           and coalesce(ai_meta::jsonb->>'bufferPostId', '') = ''`,
        [workspaceId, id, fromUrl, toUrl, JSON.stringify(aiMeta), IMAGE_EDITABLE]
      );
      if (((_a3 = res.rowCount) != null ? _a3 : 0) > 0) await afterContentChange(workspaceId, id, "image replaced");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async setSocialPostImage(workspaceId, id, imageUrl, aiMeta) {
      var _a3, _b;
      const res = await q(
        `update ${posts} set image_urls = $3::jsonb, ai_meta = $4::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, JSON.stringify([imageUrl]), JSON.stringify(aiMeta), IMAGE_EDITABLE]
      );
      if (((_a3 = res.rowCount) != null ? _a3 : 0) > 0) await afterContentChange(workspaceId, id, "image changed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    /**
     * Records which media a draft/scheduled post uses (ai_meta.mediaUse). Never touches a
     * published, publishing or removed post: the ledger is not retro-edited.
     */
    async recordMediaUse(workspaceId, id, use) {
      var _a3;
      const res = await q(
        `update ${posts}
           set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || jsonb_build_object('mediaUse', $3::jsonb),
               updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(use), IMAGE_EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    /** Media ledger for a workspace, rebuilt from posts that recorded mediaUse. Read only. */
    async loadMediaLedger(workspaceId) {
      var _a3;
      const res = await q(
        `select channel, coalesce(published_at, scheduled_at, created_at) as used_at, ai_meta
           from ${posts}
          where workspace_id = $1 and status = any($2::text[]) and ai_meta::jsonb ? 'mediaUse'`,
        [workspaceId, LEDGER_STATUSES]
      );
      const out = [];
      for (const r of res.rows) {
        const meta = typeof r.ai_meta === "string" ? JSON.parse(r.ai_meta) : r.ai_meta;
        const use = meta == null ? void 0 : meta.mediaUse;
        if (!use || !Array.isArray(use.assetKeys)) continue;
        const channel = String(r.channel || "");
        const at = new Date(String((_a3 = iso(r.used_at)) != null ? _a3 : "")).getTime();
        out.push(...ledgerEntriesFromUse(use, channel, channel, Number.isFinite(at) ? at : Date.now()));
      }
      return out;
    },
    /**
     * PLAT-876: store a Fix the gaps click's attempts (socialFixGaps `causeAttempts`) on the post's
     * stored record. Fix the gaps itself never saves the post; this is the one write it makes, and it
     * changes ONLY ai_meta.preflight.causes (appended, never overwritten). False when there was
     * nothing to store (no attempts, no stored record, or the post is gone). Any status.
     */
    async appendSocialFixGapsCauses(workspaceId, id, attempts) {
      var _a3;
      if (!attempts.length) return false;
      const cur = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = cur.rows[0];
      if (!row) return false;
      const meta = row.ai_meta && typeof row.ai_meta === "object" ? row.ai_meta : {};
      const notify = notifyFor(workspaceId, id);
      const next = appendFixGapsCauses(meta, attempts, { desk: (notify == null ? void 0 : notify.desk) || "Social", brand: (notify == null ? void 0 : notify.brand) || workspaceId, workspace: workspaceId, itemId: id });
      if (!next) return false;
      const causes = next.preflight.causes || [];
      const res = await q(
        `update ${posts} set ai_meta = jsonb_set(ai_meta::jsonb, '{preflight,causes}', $3::jsonb, true), updated_at = now()
         where workspace_id = $1 and id = $2 and (ai_meta::jsonb -> 'preflight') is not null`,
        [workspaceId, id, JSON.stringify(causes)]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async setSocialPostAiMeta(workspaceId, id, aiMeta) {
      var _a3;
      const res = await q(
        `update ${posts} set ai_meta = $3::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    /**
     * Append one Publish now / Republish now (or other Staff action) entry to ai_meta.publishLog,
     * whatever the status (PLAT-481). Only the publishLog key is written.
     */
    async logSocialPostEvent(workspaceId, id, entry) {
      var _a3;
      const cur = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = cur.rows[0];
      if (!row) return false;
      const meta = row.ai_meta && typeof row.ai_meta === "object" ? row.ai_meta : {};
      const next = withPublishLog(meta, entry).publishLog;
      const res = await q(
        `update ${posts} set ai_meta = jsonb_set(coalesce(ai_meta, '{}'::jsonb), '{publishLog}', $3::jsonb), updated_at = now()
         where workspace_id = $1 and id = $2`,
        [workspaceId, id, JSON.stringify(next)]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async setSocialPostVideoError(workspaceId, id, aiMeta, error) {
      var _a3, _b;
      const res = await q(
        `update ${posts} set ai_meta = $3::jsonb, last_error = $4, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), String(error || "").slice(0, 2e3), EDITABLE]
      );
      if (((_a3 = res.rowCount) != null ? _a3 : 0) > 0) await afterContentChange(workspaceId, id, "media failed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async reopenScheduledForNewVideo(workspaceId, id, videoUrl, aiMeta) {
      var _a3, _b;
      const res = await q(
        // Keep scheduled_at: drafts keep their slot, and brand tables (Pavilion) make it NOT NULL,
        // so nulling it failed the whole update and left the post scheduled on the old video.
        `update ${posts} set status = 'draft', video_url = $3,
           approved_by = '', approved_at = null, last_error = $4, ai_meta = $5::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = 'scheduled'`,
        [workspaceId, id, videoUrl, "Video changed, approve again", JSON.stringify(aiMeta)]
      );
      if (((_a3 = res.rowCount) != null ? _a3 : 0) > 0) await afterContentChange(workspaceId, id, "video changed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async setSocialPostVideo(workspaceId, id, videoUrl, aiMeta) {
      var _a3, _b;
      const res = await q(
        `update ${posts} set video_url = $3, ai_meta = $4::jsonb, error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($5::text[])`,
        [workspaceId, id, videoUrl, JSON.stringify(aiMeta), EDITABLE]
      );
      if (((_a3 = res.rowCount) != null ? _a3 : 0) > 0) await afterContentChange(workspaceId, id, "video changed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async attachSocialVideoPreservingStatus(workspaceId, id, videoUrl, aiMeta) {
      var _a3, _b;
      const res = await q(
        `update ${posts} set video_url = $3, ai_meta = $4::jsonb, error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status <> all($5::text[])`,
        [workspaceId, id, videoUrl, JSON.stringify(aiMeta), [...VIDEO_FROZEN]]
      );
      if (((_a3 = res.rowCount) != null ? _a3 : 0) > 0) await afterContentChange(workspaceId, id, "video attached");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async listUnpublishedSocialPosts(workspaceId) {
      const res = await q(
        `select ${postCols} from ${posts} where workspace_id = $1 and status <> all($2::text[]) order by created_at asc`,
        [workspaceId, [...VIDEO_FROZEN]]
      );
      return res.rows.map(toPost);
    },
    async claimSocialVideoGenerating(workspaceId, id, aiMeta) {
      var _a3;
      const res = await q(
        `update ${posts} set video_url = '', ai_meta = $3::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])
           and (
             coalesce(ai_meta->>'videoGenerating', '') is distinct from 'true'
             or coalesce(ai_meta->>'videoGeneratingStartedAt', '') = ''
             or (ai_meta->>'videoGeneratingStartedAt')::timestamptz < now() - interval '5 minutes'
           )`,
        [workspaceId, id, JSON.stringify(aiMeta), EDITABLE]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async clearStuckSocialVideoLocks(workspaceId) {
      var _a3;
      const res = await q(
        `update ${posts}
         set ai_meta = (coalesce(ai_meta, '{}'::jsonb) - 'videoGenerating' - 'videoGeneratingStartedAt')
           || jsonb_build_object('videoGenerating', false, 'videoError', 'Last generate timed out or stopped. Click Make video again.'),
           updated_at = now()
         where workspace_id = $1
           and coalesce(ai_meta->>'videoGenerating', '') = 'true'
           and (
             coalesce(ai_meta->>'videoGeneratingStartedAt', '') = ''
             or (ai_meta->>'videoGeneratingStartedAt')::timestamptz < now() - interval '5 minutes'
           )`,
        [workspaceId]
      );
      return (_a3 = res.rowCount) != null ? _a3 : 0;
    },
    async clearSocialPostVideo(workspaceId, id, aiMeta) {
      var _a3, _b;
      const res = await q(
        `update ${posts} set video_url = '', ai_meta = $3::jsonb, updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, JSON.stringify(aiMeta), EDITABLE]
      );
      if (((_a3 = res.rowCount) != null ? _a3 : 0) > 0) await afterContentChange(workspaceId, id, "video removed");
      return ((_b = res.rowCount) != null ? _b : 0) > 0;
    },
    async replaceSocialPostVideoUrl(workspaceId, id, fromUrl, toUrl) {
      await q(
        `update ${posts} set video_url = $3, updated_at = now(),
           ai_meta = ${rebindVideoFileStampsSql(`coalesce(ai_meta::jsonb, '{}'::jsonb)`, "video_url", "$2", "$3")}
         where workspace_id = $1
           and (
             id = $4
             or video_url = $2
             or (
               coalesce(ai_meta->>'videoGroupId','') <> ''
               and coalesce(ai_meta->>'videoGroupId','') = (
                 select coalesce(p2.ai_meta->>'videoGroupId','') from ${posts} p2
                 where p2.id = $4 and p2.workspace_id = $1
               )
             )
           )`,
        [workspaceId, fromUrl, toUrl, id]
      );
    },
    async clearUnapprovedSocialVideo(workspaceId, id, url) {
      await q(
        `update ${posts} set video_url = '', updated_at = now()
         where workspace_id = $1 and id = $2 and video_url = $3 and approved_at is null
           and status in ('draft', 'failed', 'cancelled')`,
        [workspaceId, id, url]
      );
    },
    async listSocialVideosForRetention(workspaceId) {
      const res = await q(
        `select id, video_url, status, approved_at, created_at, ai_meta->>'videoGeneratedAt' as generated_at
         from ${posts} where workspace_id = $1 and video_url <> ''`,
        [workspaceId]
      );
      return res.rows.map((r) => ({
        id: String(r.id),
        videoUrl: String(r.video_url || ""),
        status: String(r.status),
        approvedAt: r.approved_at ? new Date(String(r.approved_at)).toISOString() : null,
        createdAt: r.created_at ? new Date(String(r.created_at)).toISOString() : (/* @__PURE__ */ new Date(0)).toISOString(),
        generatedAt: r.generated_at ? String(r.generated_at) : null
      }));
    },
    /**
     * Approve. `o.restamp` (PLAT-927 D5, the pre-gate backfill only): the same Approve checks, preflight
     * (with its automatic fixes) and Gemini QA on an already-scheduled row approved before the gate; a
     * pass stamps the version-bound approval and the row stays scheduled at its time (approved_by and
     * approved_at kept). Throws like Approve when a check fails.
     */
    async approveSocialPost(workspaceId, id, email, o = {}) {
      var _a3, _b, _c, _d, _e, _f, _g;
      const statuses = o.restamp ? ["scheduled"] : EDITABLE;
      const existing = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
      const row = existing.rows[0];
      if (row) {
        const record = toPost(row);
        const due = dueFromRecord(record);
        if (((_a3 = opts.shakeCheck) != null ? _a3 : opts.creativeCheck !== false) && !due.videoShake) {
          const shake = await shakeForApprove(record);
          if (shake) due.videoShake = { score: shake.score, shaky: shake.shaky };
        }
        if (opts.requireImageCaption === true && ((_b = opts.overlayCheck) != null ? _b : opts.creativeCheck !== false) && isTextImagePost(record)) {
          const overlay = await overlayForApprove(record);
          if (overlay !== null) due.imageOverlay = overlay;
        }
        if (opts.requireFramedStills === true && isTextImagePost(record)) {
          const url = String(record.imageUrls[0] || "").trim();
          const problem = stillFramingProblem({ aiMeta: record.aiMeta, imageUrl: url, mark: await stillFitForApprove(url) });
          if (problem) due.stillProblem = problem;
        }
        const check = prePublishCheck(due, { stage: "approve" });
        if (!check.ok) throw new Error(`Cannot approve: ${check.reason}`);
      }
      if (row && opts.creativeCheck !== false) {
        const p = toPost(row);
        const creative = await approveCreativeProblems({
          channel: p.channel,
          format: p.format,
          imageUrls: p.imageUrls,
          videoUrl: p.videoUrl || null,
          linkUrl: p.linkUrl || null,
          thumbnailUrl: typeof ((_c = p.aiMeta) == null ? void 0 : _c.thumbnailUrl) === "string" ? p.aiMeta.thumbnailUrl : null,
          aiMeta: p.aiMeta
        }, fetch, { strict: opts.strictMedia !== false });
        if (creative.errors.length) {
          throw new Error(`Cannot approve: ${creative.errors.map((e) => e.message).join(" ")}`);
        }
      }
      if (row) await preflightForApprove(toPost(row));
      if (row) await finalQaForApprove(toPost(row));
      if (row) {
        const meta = row.ai_meta && typeof row.ai_meta === "object" ? __spreadValues({}, row.ai_meta) : {};
        const postObj = meta.post && typeof meta.post === "object" ? __spreadValues({}, meta.post) : {};
        const priorTags = Array.isArray(postObj.hashtags) ? postObj.hashtags.map((t) => String(t)) : [];
        const local = meta.local === true;
        const serviceArea = typeof meta.serviceArea === "string" ? meta.serviceArea : typeof meta.service_area === "string" ? String(meta.service_area) : null;
        const { text: text3, hashtags } = applyGeoHashtagsToCaption(String(row.caption || ""), {
          brandName: brandNameForGeoPolicy(workspaceId),
          network: String(row.channel || ""),
          local,
          serviceArea,
          hashtags: priorTags.length ? priorTags : void 0
        });
        postObj.hashtags = hashtags;
        meta.post = postObj;
        delete meta.prePublishHold;
        if (pf) {
          const cur = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
          const curMeta = (_d = cur.rows[0]) == null ? void 0 : _d.ai_meta;
          const rec = socialPreflightRecordOf(curMeta);
          if (rec) {
            const fp = socialPreflightFingerprint(preflightPostOf(__spreadProps(__spreadValues({}, toPost(row)), { caption: text3 })), "approve");
            meta.preflight = __spreadValues(__spreadProps(__spreadValues({}, rec), { fingerprint: fp }), rec.override ? { override: __spreadProps(__spreadValues({}, rec.override), { fingerprint: fp }) } : {});
          }
        }
        {
          const cur = await q(`select ai_meta from ${posts} where workspace_id = $1 and id = $2`, [workspaceId, id]);
          const curMeta = ((_e = cur.rows[0]) == null ? void 0 : _e.ai_meta) || {};
          const before = toPost(row);
          const preHash = socialVersionHash(preflightPostOf(__spreadProps(__spreadValues({}, before), { aiMeta: curMeta })));
          const finalHash = socialVersionHash(preflightPostOf(__spreadProps(__spreadValues({}, before), { caption: text3, aiMeta: curMeta })));
          for (const k of ["mediaContentHashes", "autoFix", "imageReviewFlag", "preflightImage"]) if (k in curMeta) meta[k] = curMeta[k];
          const results = readPublishResults(curMeta);
          for (const [name, r] of Object.entries(results)) if (r.versionHash === preHash) results[name] = __spreadProps(__spreadValues({}, r), { versionHash: finalHash });
          meta.publishResults = results;
          const imageStamp = curMeta.imageFactsStamp;
          if (imageStamp && typeof imageStamp === "object" && (imageStamp.versionHash === preHash || imageStamp.versionHash === finalHash)) meta.imageFactsStamp = __spreadProps(__spreadValues({}, imageStamp), { versionHash: finalHash });
          else delete meta.imageFactsStamp;
          meta.publishHistory = curMeta.publishHistory;
          const approved = recordPublishApproval(meta, { by: email, versionHash: finalHash });
          meta.publishApproval = approved.publishApproval;
          meta.publishHistory = approved.publishHistory;
        }
        const saved = await q(
          `update ${posts} set caption = $3, ai_meta = $4::jsonb, updated_at = now()
           where workspace_id = $1 and id = $2 and status = any($5::text[])`,
          [workspaceId, id, text3, JSON.stringify(meta), statuses]
        );
        const last = readPublishHistory(meta).slice(-1)[0];
        if (last) await mirrorHistory(workspaceId, id, String(row.channel || ""), last);
        if (o.restamp) return ((_f = saved.rowCount) != null ? _f : 0) > 0;
      }
      if (o.restamp) return false;
      const res = await q(
        `update ${posts} set status = 'scheduled', approved_by = $3, approved_at = now(), attempts = 0,
           error_code = '', last_error = '', updated_at = now()
         where workspace_id = $1 and id = $2 and status = any($4::text[])`,
        [workspaceId, id, email, EDITABLE]
      );
      return ((_g = res.rowCount) != null ? _g : 0) > 0;
    },
    /**
     * PLAT-927 D5: deps for the shared pre-gate backfill (backfillPreGateRows) on this desk's posts.
     * Each scheduled row with no version-bound approval is re-run through this desk's own Approve
     * (restamp): same checks, the same up to 3 automatic fixes, the Gemini QA. A pass is stamped and
     * stays scheduled; anything else goes to holdForFix: back to Drafts, the fix ladder within the post's
     * 3 automatic fixes (a 100% pass is approved again and keeps its time), else the Staff alert for that
     * post. `alert` (optional) files one extra card listing every held row first.
     */
    preGateBackfillDeps(o = {}) {
      return {
        listPreGateRows: async (limit) => {
          const res = await q(
            `select workspace_id, id, channel, approved_by from ${posts}
             where status = 'scheduled' and coalesce(external_id, '') = ''
               and not (coalesce(ai_meta::jsonb, '{}'::jsonb) ? 'publishApproval')
             order by scheduled_at asc, id asc limit $1`,
            [limit]
          );
          return res.rows.map((r) => ({ id: String(r.id), workspaceId: String(r.workspace_id || ""), ownerScope: String(r.workspace_id || ""), network: String(r.channel || ""), approvedBy: r.approved_by ? String(r.approved_by) : null }));
        },
        runPreflight: async (row) => {
          try {
            const ok = await api.approveSocialPost(row.workspaceId, row.id, row.approvedBy || "system:backfill", { restamp: true });
            return ok ? { passed: true } : { passed: false, reason: "The post changed or left Scheduled while it was re-checked." };
          } catch (err) {
            return { passed: false, reason: (err instanceof Error ? err.message : "Preflight could not run").replace(/^Cannot approve:\s*/, "").slice(0, 500) };
          }
        },
        // The approval was stamped by the restamp above (only on a pass).
        stamp: async () => true,
        hold: (row, reason) => holdForFix(row.id, { reason: `Held by the publish gate: ${reason}`, flags: [], stage: "publish", at: (/* @__PURE__ */ new Date()).toISOString() }),
        alert: o.alert || (async () => void 0),
        // Rob 12/6: drafts the gate held in the last 24 h (still due later) get ONE re-check through
        // the existing auto-repair (fix ladder within the budget of 3, then a 100% pass is approved
        // again and keeps its time). Marked first, so a row is never re-checked on every tick.
        recheckHeld: async ({ limit, deadlineAt }) => {
          var _a3;
          const res = await q(
            `select workspace_id, id from ${posts}
             where status = 'draft' and error_code = 'held' and coalesce(external_id, '') = ''
               and coalesce(ai_meta::jsonb -> 'prePublishHold' ->> 'reason', '') like 'Held by the publish gate%'
               and coalesce(ai_meta::jsonb -> 'prePublishHold' ->> 'at', '') >= $1
               and not (coalesce(ai_meta::jsonb, '{}'::jsonb) ? 'heldRecheck')
               and scheduled_at > now()
             order by scheduled_at asc, id asc limit $2`,
            [new Date(Date.now() - HELD_RECHECK_WINDOW_MS).toISOString(), limit]
          );
          const out = { rechecked: [], approved: [] };
          for (const r of res.rows) {
            if (Date.now() + HELD_RECHECK_ROW_MS > deadlineAt) break;
            const ws = String(r.workspace_id || "");
            const id = String(r.id);
            const marked = await q(
              `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now()
               where workspace_id = $1 and id = $2 and status = 'draft' and not (coalesce(ai_meta::jsonb, '{}'::jsonb) ? 'heldRecheck')`,
              [ws, id, JSON.stringify({ heldRecheck: { at: (/* @__PURE__ */ new Date()).toISOString() } })]
            );
            if (!((_a3 = marked.rowCount) != null ? _a3 : 0)) continue;
            out.rechecked.push(id);
            if (await tryAutoRepair(ws, id)) out.approved.push(id);
          }
          return out;
        },
        // PLAT-876 cleanup: held posts whose system fix shipped rerun (preflight, Gemini, Approve).
        rerunSystemFixed: async ({ limit, deadlineAt }) => {
          const r = await api.rerunSystemFixedPosts({ limit, deadlineAt });
          return { rerun: r.rerun, approved: r.approved };
        }
      };
    },
    /**
     * PLAT-876 cleanup (Rob: a failing post gets a system-fix card, then reruns through the pipeline
     * after the fix ships; no human step). Held drafts linked to system-fix cards (ai_meta.systemFix)
     * rerun when a linked fix shipped: the check's registry version moved past the one it failed on
     * (a deploy carrying the fix) or its card is done (preflight.systemFixCard). Each rerun is
     * preflight with a fresh budget of automatic fixes, then the Gemini final QA, then Approve on a
     * pass (the desk's own path; a render reuses the recorded voice when the script is unchanged).
     * ONE rerun per post per fix (recorded before it runs). Paused (SOCIAL_PRODUCTION_ENABLED not
     * "true") = nothing reruns.
     */
    async rerunSystemFixedPosts(o = {}) {
      var _a3, _b, _c;
      if (!isSocialProductionEnabled()) return { paused: true, rerun: [], approved: [] };
      if (!pf) return { rerun: [], approved: [] };
      const card = pf.systemFixCard || ((marker) => preflightGlobalFixCardDone(marker));
      const versionOf = (checkId) => {
        var _a4, _b2;
        return (_b2 = (_a4 = socialPreflightRegistry().get(checkId)) == null ? void 0 : _a4.version) != null ? _b2 : null;
      };
      const res = await q(
        `select workspace_id, id from ${posts}
         where status = 'draft' and coalesce(external_id, '') = ''
           and jsonb_array_length(coalesce(ai_meta::jsonb -> 'systemFix' -> 'checks', '[]'::jsonb)) > 0
         order by updated_at asc, id asc`,
        []
      );
      const limit = (_a3 = o.limit) != null ? _a3 : HELD_RECHECK_LIMIT;
      const out = { rerun: [], approved: [] };
      for (const r of res.rows) {
        if (out.rerun.length >= limit) break;
        if (o.deadlineAt && Date.now() + HELD_RECHECK_ROW_MS > o.deadlineAt) break;
        const ws = String(r.workspace_id || "");
        const id = String(r.id);
        const cur = await q(`select ${postCols} from ${posts} where workspace_id = $1 and id = $2`, [ws, id]);
        if (!cur.rows[0]) continue;
        const p = toPost(cur.rows[0]);
        const link = readSystemFixLink(p.aiMeta);
        if (p.status !== "draft" || !(link == null ? void 0 : link.checks.length)) continue;
        const shipped = await shippedSystemFixes(link, card, versionOf);
        if (!shipped.length) continue;
        const sibRes = await q(
          `select id, channel, status, scheduled_at, video_url from ${posts}
           where workspace_id = $1 and id <> $2 and status in ('scheduled', 'publishing', 'published')`,
          [ws, id]
        );
        const siblings = sibRes.rows.map((s) => ({ id: String(s.id), channel: String(s.channel), status: String(s.status), scheduledAt: iso(s.scheduled_at), videoUrl: String(s.video_url || "") }));
        const slot = systemFixRerunSlot({ id, channel: p.channel, scheduledAt: p.scheduledAt }, siblings);
        if (!slot) continue;
        const marked = await q(
          `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $3::jsonb, updated_at = now()
           where workspace_id = $1 and id = $2 and status = 'draft'
             and not (coalesce(ai_meta::jsonb -> 'systemFix' -> 'reruns', '[]'::jsonb) ?| $4::text[])`,
          // B run (12/8): the per-version final-QA card marker is cleared, so a rerun that Gemini refuses
          // again on the same version files its system-fix card again (else nothing is open to close).
          [ws, id, JSON.stringify({ systemFix: __spreadProps(__spreadValues({}, link), { reruns: [...link.reruns, ...shipped] }), autoFix: { count: 0, at: (/* @__PURE__ */ new Date()).toISOString(), reason: `system fix shipped: ${shipped.join(", ").slice(0, 200)}` }, finalQaCard: null }), shipped]
        );
        if (!((_b = marked.rowCount) != null ? _b : 0)) continue;
        out.rerun.push(id);
        if (Date.parse(slot) !== Date.parse(String(p.scheduledAt || ""))) {
          const moved = await q(`update ${posts} set scheduled_at = $3, updated_at = now() where workspace_id = $1 and id = $2 and status = 'draft'`, [ws, id, slot]);
          if (!((_c = moved.rowCount) != null ? _c : 0)) continue;
        }
        if (await tryAutoRepair(ws, id)) out.approved.push(id);
      }
      return out;
    },
    async cancelSocialPost(workspaceId, id) {
      var _a3;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      const res = await q(
        `update ${posts} set status = 'cancelled', updated_at = now()
         where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed')`,
        [workspaceId, id]
      );
      const changed = ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
      if (changed) await afterBufferChange(bufferBefore);
      return changed;
    },
    async deleteSocialPostRow(workspaceId, id) {
      var _a3;
      const bufferBefore = await bufferSnapshot(id, workspaceId);
      if ((bufferBefore == null ? void 0 : bufferBefore.bufferPostId) && ["draft", "scheduled", "failed", "cancelled"].includes(bufferBefore.status)) {
        const synced = await afterBufferChange(bufferBefore, true);
        if (synced && synced.outcome === "already_sent") return false;
      }
      const res = await q(
        `delete from ${posts} where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed', 'cancelled')`,
        [workspaceId, id]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    /**
     * One statement (PLAT-501): a transaction-scoped try-lock lets only one overlapping run claim
     * at a time (the other gets nothing back), and rows are locked in scheduled_at, id order with
     * SKIP LOCKED, so a run never waits on a desk write or another run in the opposite order
     * (the 40P01 deadlock). The lock ends with the statement; nothing is held while publishing.
     */
    async claimDueSocialPosts(limit) {
      if (!socialPublishPauseGate("claim due")) return [];
      const res = await q(
        `with claim_guard as (select pg_try_advisory_xact_lock($4::bigint) as ok),
         claim_due as (
           select p.id as claim_id from ${posts} p, claim_guard g
           where g.ok and p.status = 'scheduled' and p.scheduled_at <= now()
             and p.channel <> all($2::text[])
             and p.workspace_id <> all($3::text[])
             and coalesce(p.ai_meta->>'youtubePaused', '') <> 'true'
             -- PLAT-876 (Rob 12/9): a Facebook / Instagram / LinkedIn / YouTube post later than the grace
             -- window is never claimed (never sent late); reslotPastDueSocialPosts moves it to an open slot.
             and not (p.channel = any($5::text[]) and p.scheduled_at < now() - ($6::double precision * interval '1 millisecond'))
           order by p.scheduled_at, p.id limit $1 for update of p skip locked
         )
         update ${posts} set ${CLAIM_SET}
         from claim_due where ${posts}.id = claim_due.claim_id
         returning ${postCols}`,
        [limit, hand, demos, socialClaimLockKey(posts), [...SOCIAL_PAST_DUE_CHANNELS], SOCIAL_PAST_DUE_GRACE_MS]
      );
      return res.rows.map(toPost);
    },
    /**
     * PLAT-876 (Rob 12/9): "fill open slots as the schedule works". Scheduled Facebook / Instagram /
     * LinkedIn / YouTube posts later than the grace window move to their channel's next open day
     * (planPastDueReslots: one per channel per day, successive days in their original order, never onto
     * a day another post holds), keeping content and approval; each move is logged on the post
     * (ai_meta.pastDueReslots: from, to, reason "past due at resume"). No open day in the horizon: back
     * to Drafts (never sent) with one card. Sends nothing and never calls Buffer, so it runs every tick,
     * paused or not. TikTok, Google Business (the Buffer catch-up), hand channels, demo workspaces,
     * paused YouTube and rows Buffer already holds are left alone.
     */
    async reslotPastDueSocialPosts(o = {}) {
      var _a3, _b, _c;
      const now = (_a3 = o.now) != null ? _a3 : /* @__PURE__ */ new Date();
      const graceMs = (_b = o.graceMs) != null ? _b : SOCIAL_PAST_DUE_GRACE_MS;
      const out = { reslotted: [], held: [] };
      const due = await q(
        `select id, workspace_id, channel, scheduled_at from ${posts}
         where status = 'scheduled' and scheduled_at < $1::timestamptz
           and channel = any($2::text[]) and channel <> all($3::text[]) and workspace_id <> all($4::text[])
           and coalesce(ai_meta::jsonb->>'youtubePaused', '') <> 'true'
           and coalesce(ai_meta::jsonb->>'bufferPostId', '') = '' and coalesce(external_id, '') = ''
         order by scheduled_at, id limit $5`,
        [new Date(now.getTime() - graceMs).toISOString(), [...SOCIAL_PAST_DUE_CHANNELS], hand, demos, (_c = o.limit) != null ? _c : 200]
      );
      if (!due.rows.length) return out;
      const pastPosts = due.rows.map((r) => ({ id: String(r.id), workspaceId: String(r.workspace_id || ""), channel: String(r.channel || ""), scheduledAt: iso(r.scheduled_at) || "" }));
      const sib = await q(
        `select id, workspace_id, channel, status, scheduled_at from ${posts}
         where workspace_id = any($1::text[]) and status in ('scheduled', 'publishing', 'published')
           and scheduled_at >= $2::timestamptz and scheduled_at < $3::timestamptz`,
        [[...new Set(pastPosts.map((p) => p.workspaceId))], new Date(now.getTime() - 2 * 864e5).toISOString(), new Date(now.getTime() + (SOCIAL_PAST_DUE_HORIZON_DAYS + 3) * 864e5).toISOString()]
      );
      const siblings = sib.rows.map((r) => ({ id: String(r.id), workspaceId: String(r.workspace_id || ""), channel: String(r.channel || ""), status: String(r.status || ""), scheduledAt: iso(r.scheduled_at) }));
      for (const d2 of planPastDueReslots({ posts: pastPosts, siblings, now, graceMs })) {
        const p = pastPosts.find((x) => x.id === d2.id);
        if (!p) continue;
        if (d2.action === "reslot") {
          const moved = await q(
            `update ${posts} set scheduled_at = $3::timestamptz, updated_at = now(),
               ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || jsonb_build_object('pastDueReslots', coalesce(ai_meta::jsonb -> 'pastDueReslots', '[]'::jsonb) || $4::jsonb)
             where id = $1 and workspace_id = $2 and status = 'scheduled' and scheduled_at = $5::timestamptz
               and not exists (
                 select 1 from ${posts} o where o.workspace_id = $2 and o.id <> $1 and o.channel = $6
                   and o.status in ('scheduled', 'publishing', 'published')
                   and (o.scheduled_at at time zone 'America/New_York')::date = ($3::timestamptz at time zone 'America/New_York')::date
               )`,
            [d2.id, p.workspaceId, d2.to, JSON.stringify([socialPastDueLogEntry(d2, now)]), d2.from, p.channel]
          );
          if (moved.rowCount) out.reslotted.push({ id: d2.id, from: d2.from, to: d2.to });
          continue;
        }
        if (d2.action === "hold") {
          const at = now.toISOString();
          const held = await holdForFix(d2.id, { reason: d2.reason, flags: [{ field: "channel", message: d2.reason }], stage: "publish", at }, { ok: false, check: "schedule.past-due", reason: d2.reason, versionHash: "" }, { repair: false });
          if (held) out.held.push({ id: d2.id, reason: d2.reason });
        }
      }
      return out;
    },
    /** PLAT-501: the run's time budget ran out before this claimed post was sent. */
    async releaseSocialPostClaim(id) {
      var _a3;
      const res = await q(
        `update ${posts} set status = 'scheduled', attempts = greatest(attempts - 1, 0), updated_at = now()
         where id = $1 and status = 'publishing' and coalesce(external_id, '') = ''`,
        [id]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    /**
     * PLAT-592: paused posts past their day (read only). The claim skips them, so without this they
     * sit as Overdue with no error; brands pass these rows to alertPausedOverduePosts.
     */
    async listPausedOverdueSocialPosts(limit = 50) {
      const res = await q(
        `select ${postCols} from ${posts}
         where status = 'scheduled' and scheduled_at <= now()
           and coalesce(ai_meta->>'youtubePaused', '') = 'true'
           and workspace_id <> all($2::text[])
         order by scheduled_at limit $1`,
        [limit, demos]
      );
      return res.rows.map(toPost);
    },
    async listDueGoogleBusinessPosts(limit) {
      const res = await q(
        `select ${postCols} from ${posts}
         where status = 'scheduled' and scheduled_at <= now() and channel = 'google_business'
           and coalesce(ai_meta->>'youtubePaused', '') <> 'true'
           and workspace_id <> all($2::text[])
         order by scheduled_at limit $1`,
        [limit, demos]
      );
      return res.rows.map(toPost);
    },
    async claimSocialPostForPublish(id) {
      const res = await q(
        `update ${posts} set ${CLAIM_SET} where id = $1 and status = 'scheduled'
           and coalesce(ai_meta->>'youtubePaused', '') <> 'true' returning ${postCols}`,
        [id]
      );
      return res.rows[0] ? toPost(res.rows[0]) : null;
    },
    /**
     * Mark posted: the post went out (Buffer or by hand) but the row never flipped. Sets Published with
     * a posted time. Accepts scheduled, publishing, and failed rows (a Buffer GBP post can publish while
     * our row recorded "Buffer cutover is off"). Records who marked it and when in ai_meta.
     */
    async markSocialPostPostedByHand(workspaceId, id, markedBy = "") {
      var _a3;
      const res = await q(
        `update ${posts} set status = 'published', published_visibility = 'manual',
           error_code = '', last_error = '', published_at = coalesce(published_at, now()), updated_at = now(),
           ai_meta = coalesce(ai_meta, '{}'::jsonb)
             || jsonb_build_object('markedPostedBy', $4::text, 'markedPostedAt', now())
         where workspace_id = $1 and id = $2 and status in ('scheduled', 'publishing', 'failed')
           and channel = any($3::text[])`,
        [workspaceId, id, hand, String(markedBy || "").trim().toLowerCase() || "staff"]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    async countMonthlyCappedSocialPosts(workspaceId, now = /* @__PURE__ */ new Date()) {
      var _a3;
      const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
      const res = await q(
        `select count(*)::text as n from ${posts}
         where workspace_id = $1 and channel = any($2::text[])
           and status in ('scheduled', 'publishing', 'published', 'partial')
           and not (status = 'published' and coalesce(ai_meta->'verify'->>'state', '') in ('no_link', 'not_found'))
           and coalesce(approved_at, published_at, updated_at) >= $3::timestamptz`,
        [workspaceId, ["facebook", "instagram", "linkedin"], start]
      );
      return Number(((_a3 = res.rows[0]) == null ? void 0 : _a3.n) || 0);
    },
    async claimSocialPostNow(workspaceId, id, email) {
      const res = await q(
        // PLAT-876 (Rob 12/9): Publish now sends now, so its time is now (never read as past due).
        `update ${posts} set ${CLAIM_SET}, scheduled_at = now(),
           approved_by = case when approved_by = '' then $3 else approved_by end,
           approved_at = coalesce(approved_at, now())
         where workspace_id = $1 and id = $2 and status in ('draft', 'scheduled', 'failed')
           and coalesce(ai_meta->>'youtubePaused', '') <> 'true' returning ${postCols}`,
        [workspaceId, id, email]
      );
      return res.rows[0] ? toPost(res.rows[0]) : null;
    },
    async markSocialPostPublished(id, result3) {
      var _a3, _b, _c, _d, _e;
      const proof = platformPostProof(result3);
      if (!proof.ok) {
        await markUnverified(id, `Not verified: ${proof.reason} Check the channel before sending again.`);
        return;
      }
      let url = String((_a3 = result3.url) != null ? _a3 : "");
      if (!url) {
        const found = await q(`select channel from ${posts} where id = $1`, [id]);
        url = (_c = withPlatformPostUrl(String(((_b = found.rows[0]) == null ? void 0 : _b.channel) || ""), result3).url) != null ? _c : "";
      }
      await q(
        `update ${posts} set status = 'published', external_id = $2, external_url = $3,
           published_visibility = $4, error_code = '', last_error = '', published_at = now(), updated_at = now()
         where id = $1`,
        [id, result3.externalId, url, result3.visibility]
      );
      const publishWarnings = ((_d = result3.warnings) != null ? _d : []).filter(Boolean);
      const publishNotes = ((_e = result3.notes) != null ? _e : []).filter(Boolean);
      if (publishWarnings.length || publishNotes.length) {
        await q(
          `update ${posts} set ai_meta = coalesce(ai_meta::jsonb, '{}'::jsonb) || $2::jsonb, updated_at = now() where id = $1`,
          [id, JSON.stringify({ publishWarnings, publishNotes })]
        );
      }
    },
    /**
     * PLAT-563: hold a scheduled (or claimed, unsent) post for an operator fix. Back to draft with the
     * approval cleared, last_error = the hold reason, ai_meta.prePublishHold = the flags. Never touches
     * a row that has a platform id. Edit, then Approve, releases it to scheduled again.
     */
    async holdSocialPostForFix(id, hold) {
      return holdForFix(id, hold);
    },
    async markSocialPostFailed(id, failure) {
      var _a3, _b, _c, _d;
      if (failure.hold) {
        await holdForFix(id, failure.hold, failure.gateBlock);
        return;
      }
      if (failure.unverified) {
        await markUnverified(id, failure.message);
        return;
      }
      const found = await q(`select workspace_id, channel from ${posts} where id = $1`, [id]);
      const workspaceId = String(((_a3 = found.rows[0]) == null ? void 0 : _a3.workspace_id) || "");
      const channel = String(((_b = found.rows[0]) == null ? void 0 : _b.channel) || "");
      const authDead = isPublishAuthFailure({ code: failure.code, httpStatus: (_c = failure.httpStatus) != null ? _c : null, metaCode: (_d = failure.metaCode) != null ? _d : null });
      if (failure.retryInMinutes !== null) {
        await q(
          `update ${posts} set status = 'scheduled', error_code = $2, last_error = $3,
             scheduled_at = now() + ($4 || ' minutes')::interval, updated_at = now() where id = $1`,
          [id, failure.code, failure.message.slice(0, 1e3), String(failure.retryInMinutes)]
        );
        if (authDead && workspaceId && channel) {
          await q(
            `update ${accounts} set status = 'error', health = 'revoked', last_error = $3,
               last_checked_at = now()${errStamp}, updated_at = now()
             where workspace_id = $1 and channel = $2`,
            [workspaceId, channel, failure.message.slice(0, 500)]
          );
        }
        return;
      }
      await q(
        `update ${posts} set status = 'failed', error_code = $2, last_error = $3,
           external_id = case when $4 <> '' then $4 else external_id end,
           external_url = case when $4 <> '' then 'https://youtu.be/' || $4 else external_url end,
           updated_at = now() where id = $1`,
        [id, failure.code, failure.message.slice(0, 1e3), failure.externalId || ""]
      );
      if (authDead && workspaceId && channel) {
        await q(
          `update ${accounts} set status = 'error', health = 'revoked', last_error = $3,
             last_checked_at = now()${errStamp}, updated_at = now()
           where workspace_id = $1 and channel = $2`,
          [workspaceId, channel, failure.message.slice(0, 500)]
        );
      }
      if (workspaceId && opts.onPublishFailed) {
        await opts.onPublishFailed({ workspaceId, id, message: failure.message, code: failure.code, channel });
      }
    },
    /**
     * PLAT-502 verifier: published rows whose scheduled (or published) time is in the window and
     * that are not Verified yet. Includes "Published (no link)" rows (no external id or url).
     */
    async listPublishedForVerify(opts2) {
      const res = await q(
        `select ${postCols} from ${posts}
         where status = 'published'
           and coalesce(scheduled_at, published_at) >= $1::timestamptz
           and coalesce(scheduled_at, published_at) <= $2::timestamptz
           and coalesce(ai_meta->'verify'->>'state', '') <> 'verified'
           and workspace_id <> all($4::text[])
         order by coalesce(scheduled_at, published_at) asc, id asc
         limit $3`,
        [opts2.sinceIso, opts2.untilIso, Math.max(1, Math.min(500, opts2.limit)), demos]
      );
      return res.rows.map(toPost);
    },
    /** Save the verifier verdict in ai_meta.verify; a Verified row also gets its permalink. */
    async saveSocialPostVerify(id, verdict2) {
      var _a3;
      await q(
        `update ${posts} set
           external_url = case when $3 <> '' and coalesce(external_url, '') = '' then $3 else external_url end,
           ai_meta = coalesce(ai_meta, '{}'::jsonb) || jsonb_build_object('verify', $2::jsonb)
         where id = $1`,
        [
          id,
          JSON.stringify({
            state: verdict2.state,
            reasons: verdict2.reasons.slice(0, 8),
            permalink: verdict2.permalink,
            checkedAt: verdict2.checkedAt,
            observed: (_a3 = verdict2.observed) != null ? _a3 : null
          }),
          verdict2.state === "verified" || verdict2.state === "mismatch" ? verdict2.permalink : ""
        ]
      );
    },
    /**
     * PLAT-502 false-published rollback: back to Approved (scheduled, approval kept) and not
     * published. Clears published time, external id and url and the published visibility (the
     * "Published (no link)" state), sets the republish time and bumps ai_meta.verifyRollbacks.
     */
    async rollbackFalsePublished(workspaceId, id, scheduledAt, attempt) {
      var _a3;
      const res = await q(
        `update ${posts} set status = 'scheduled', scheduled_at = $3::timestamptz, published_at = null,
           external_id = '', external_url = '', published_visibility = '', attempts = 0,
           error_code = '', last_error = 'Rolled back: not live on the platform. Republishing.', updated_at = now(),
           ai_meta = (coalesce(ai_meta, '{}'::jsonb) - 'verify' - 'markedPostedBy' - 'markedPostedAt')
             || jsonb_build_object('verifyRollbacks', $4::int, 'rolledBackAt', now())
         where workspace_id = $1 and id = $2 and status = 'published'`,
        [workspaceId, id, scheduledAt, attempt]
      );
      return ((_a3 = res.rowCount) != null ? _a3 : 0) > 0;
    },
    /** Future scheduled times on one channel, for the next-open-slot rule. */
    async listTakenSlots(workspaceId, channel) {
      const res = await q(
        `select scheduled_at from ${posts}
         where workspace_id = $1 and channel = $2 and status in ('scheduled', 'publishing') and scheduled_at > now()
         order by scheduled_at limit 200`,
        [workspaceId, channel]
      );
      return res.rows.map((r) => {
        var _a3;
        return (_a3 = iso(r.scheduled_at)) != null ? _a3 : "";
      }).filter(Boolean);
    },
    async failStaleSocialPublishing() {
      var _a3;
      const res = await q(
        `update ${posts} set status = 'failed', error_code = 'platform',
           last_error = 'Publishing did not finish. Check the channel before retrying.', updated_at = now()
         where id in (
           select id from ${posts}
           where status = 'publishing' and updated_at < now() - ($1 || ' minutes')::interval
           order by id for update skip locked
         )`,
        [String(STALE_PUBLISHING_MINUTES)]
      );
      return (_a3 = res.rowCount) != null ? _a3 : 0;
    },
    async markSocialPostRemoved(workspaceId, id) {
      await q(
        `update ${posts} set status = 'removed', updated_at = now()
         where workspace_id = $1 and id = $2 and status = 'published'`,
        [workspaceId, id]
      );
    },
    async listLibraryAssets(workspaceId) {
      if (!library) return [];
      const res = await q(
        `select id, filename, url, kind, created_at from ${library}
         where workspace_id = $1 order by created_at desc limit 200`,
        [workspaceId]
      );
      return res.rows.map((r) => {
        var _a3;
        return {
          id: String(r.id),
          name: String(r.filename || ""),
          url: String(r.url || ""),
          kind: String(r.kind || "").includes("video") ? "video" : "image",
          createdAt: (_a3 = iso(r.created_at)) != null ? _a3 : ""
        };
      });
    }
  };
  return api;
}

// src/server/br-desk.ts
var REQUIRED = {
  social_posts: [
    "id",
    "workspace_id",
    "status",
    "body",
    "media_asset_ids",
    "networks",
    "scheduled_at",
    "published_at",
    "utm",
    "ai_meta",
    "external_post_ids",
    "link_url",
    "error",
    "created_by",
    "created_at",
    "updated_at"
  ],
  social_integrations: [
    "id",
    "workspace_id",
    "platform",
    "account_label",
    "external_account_id",
    "credentials_encrypted",
    "status",
    "meta",
    "updated_at"
  ],
  media_assets: ["id", "workspace_id", "kind", "filename", "mime_type", "url", "created_at"]
};
function assertBusinessRocketDesk(schemaSql) {
  for (const [table, fields] of Object.entries(REQUIRED)) {
    const have = new Set(columnsInCreateTable(schemaSql, table));
    for (const field of fields) {
      if (!have.has(field)) {
        throw new Error(`Social desk ${table}.${field} maps to ${field}, which this brand's table does not have.`);
      }
    }
  }
}
function businessRocketPostsSql(status) {
  return status ? `SELECT * FROM social_posts WHERE workspace_id = $1 AND status = $2
       ORDER BY COALESCE(scheduled_at, created_at) DESC` : `SELECT * FROM social_posts WHERE workspace_id = $1
       ORDER BY COALESCE(scheduled_at, created_at) DESC`;
}
function businessRocketDeletePostSql() {
  return `DELETE FROM social_posts
     WHERE workspace_id = $1 AND id = $2
       AND status IN ('draft', 'scheduled', 'failed', 'canceled', 'cancelled')`;
}
function businessRocketLibrarySql() {
  return `SELECT * FROM media_assets WHERE workspace_id = $1 ORDER BY created_at DESC`;
}
function businessRocketAccountsSql() {
  return `SELECT * FROM social_integrations WHERE workspace_id = $1 ORDER BY platform, account_label`;
}

// src/desk-log.ts
var DESK_LOG_DESKS = ["social", "blog", "seo", "outbound", "gallery", "fill", "referrals", "admin", "connections"];
var DESK_LOG_ACTIONS = [
  "fill",
  "fill_skip",
  "draft",
  "approve",
  "schedule",
  "publish_attempt",
  "platform_response",
  "retry",
  "failure",
  "blog_publish",
  "seo_change",
  "outbound_send",
  "outbound_draft",
  "gallery_capture",
  "verify",
  "rollback",
  "republish",
  "resolve",
  "note",
  "reminder",
  "disconnect"
];
var DESK_LOG_OUTCOMES = ["ok", "verified", "unverified", "mismatch", "failed", "skipped", "info"];
var DESK_LOG_PROBLEM_OUTCOMES = ["unverified", "mismatch", "failed", "skipped"];
var MAX_TEXT = 1e3;
var MAX_META = 4e3;
function redactDeskSecrets(text3) {
  return String(text3 != null ? text3 : "").replace(/\b(bearer|basic)\s+[A-Za-z0-9._~+/=-]{8,}/gi, "$1 [redacted]").replace(
    /([?&;\s"'{,]|^)((?:access_|refresh_|id_|page_)?token|api[_-]?key|apikey|key|client_secret|secret|password|passwd|authorization|signature)(["']?\s*[:=]\s*["']?)([^\s"'&,}]+)/gi,
    "$1$2$3[redacted]"
  ).replace(/([?&])(code|sig|state)=([^&\s"']+)/gi, "$1$2=[redacted]").replace(/\bEAA[A-Za-z0-9]{20,}\b/g, "[redacted]").replace(/\bAIza[0-9A-Za-z_-]{20,}/g, "[redacted]").replace(/\bya29\.[A-Za-z0-9._-]{10,}/g, "[redacted]").replace(/\b(sk|pk|rk)_(live|test)_[A-Za-z0-9]{8,}\b/g, "[redacted]").replace(/\bsk-[A-Za-z0-9_-]{16,}\b/g, "[redacted]").replace(/\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{6,}\b/g, "[redacted]").replace(/\b[a-f0-9]{40,}\b/gi, "[redacted]").replace(/\b[A-Za-z0-9+/]{48,}={0,2}/g, "[redacted]");
}
var SECRET_KEY = /token|secret|password|passwd|api[_-]?key|apikey|authorization|cookie|signature|creds|credential/i;
function redactDeskMeta(meta, depth = 0) {
  if (!meta || typeof meta !== "object" || Array.isArray(meta) || depth > 4) return {};
  const out = {};
  for (const [k, v] of Object.entries(meta)) {
    if (SECRET_KEY.test(k)) continue;
    out[k] = redactValue(v, depth + 1);
  }
  return out;
}
function redactValue(v, depth) {
  if (typeof v === "string") return redactDeskSecrets(v).slice(0, MAX_TEXT);
  if (typeof v === "number" || typeof v === "boolean" || v === null) return v;
  if (Array.isArray(v)) return v.slice(0, 50).map((x) => redactValue(x, depth + 1));
  if (typeof v === "object") return redactDeskMeta(v, depth);
  return void 0;
}
function text2(v, max = MAX_TEXT) {
  return redactDeskSecrets(String(v != null ? v : "")).slice(0, max);
}
function pick(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}
var seq = 0;
function defaultId(at) {
  seq = (seq + 1) % 1e6;
  return `dle_${Date.parse(at).toString(36)}_${seq.toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
function buildDeskEvent(input, now = /* @__PURE__ */ new Date()) {
  var _a2, _b, _c;
  const objectId = String((_a2 = input.objectId) != null ? _a2 : "").trim();
  if (!objectId) throw new Error("Desk log event needs an object id.");
  const at = input.at && Number.isFinite(Date.parse(input.at)) ? new Date(input.at).toISOString() : now.toISOString();
  let meta = redactDeskMeta((_b = input.meta) != null ? _b : {});
  if (JSON.stringify(meta).length > MAX_META) meta = { truncated: true };
  const code = input.responseCode;
  return {
    id: ((_c = input.id) == null ? void 0 : _c.trim()) || defaultId(at),
    at,
    actor: text2(input.actor || "system", 200),
    brand: text2(input.brand, 120),
    workspaceId: text2(input.workspaceId, 120),
    desk: pick(input.desk, DESK_LOG_DESKS, "admin"),
    action: pick(input.action, DESK_LOG_ACTIONS, "note"),
    outcome: pick(input.outcome, DESK_LOG_OUTCOMES, "info"),
    objectId: text2(objectId, 200),
    channel: text2(input.channel, 60),
    request: text2(input.request, 500),
    responseCode: typeof code === "number" && Number.isFinite(code) ? Math.trunc(code) : null,
    platformPostId: text2(input.platformPostId, 200),
    platformUrl: safeUrl(input.platformUrl),
    error: text2(input.error),
    meta,
    refEventId: text2(input.refEventId, 200)
  };
}
function safeUrl(v) {
  const s = String(v != null ? v : "").trim();
  if (!/^https?:\/\//i.test(s)) return "";
  return redactDeskSecrets(s).slice(0, 500);
}
function deskLogSchemaSql(table = "staff_desk_events") {
  if (!/^[a-z][a-z0-9_]*$/.test(table)) throw new Error("Invalid desk log table name");
  return `create table if not exists ${table} (
  id text primary key,
  at timestamptz not null default now(),
  actor text not null default '',
  brand text not null default '',
  workspace_id text not null default '',
  desk text not null,
  action text not null,
  outcome text not null,
  object_id text not null,
  channel text not null default '',
  request text not null default '',
  response_code int,
  platform_post_id text not null default '',
  platform_url text not null default '',
  error text not null default '',
  meta jsonb not null default '{}'::jsonb,
  ref_event_id text not null default ''
);
create index if not exists ${table}_at_idx on ${table} (at desc);
create index if not exists ${table}_object_idx on ${table} (workspace_id, object_id, at desc);
create index if not exists ${table}_outcome_idx on ${table} (outcome, at desc);`;
}
var NON_VERIFIED_DESKS = ["blog", "seo", "outbound", "gallery", "fill"];
function openDeskDiscrepancies(events) {
  var _a2;
  const byObject = /* @__PURE__ */ new Map();
  for (const e of events) {
    const key = `${e.workspaceId}|${e.objectId}`;
    const list = byObject.get(key);
    if (list) list.push(e);
    else byObject.set(key, [e]);
  }
  const out = [];
  for (const list of byObject.values()) {
    list.sort((a, b) => Date.parse(a.at) - Date.parse(b.at) || a.id.localeCompare(b.id));
    let open = null;
    let attempts = 0;
    for (const e of list) {
      if (e.action === "resolve" || e.outcome === "verified") {
        open = null;
        attempts = 0;
      } else if (DESK_LOG_PROBLEM_OUTCOMES.includes(e.outcome)) {
        open = e;
        attempts += 1;
      } else if (e.outcome === "ok" && (e.action === "blog_publish" || e.action === "seo_change" || e.action === "outbound_send" || e.action === "gallery_capture" || e.action === "fill" || e.action === ((_a2 = e.meta) == null ? void 0 : _a2.clears) && NON_VERIFIED_DESKS.includes(e.desk))) {
        open = null;
        attempts = 0;
      }
    }
    if (open) out.push({ event: open, attempts, kind: open.outcome });
  }
  return out.sort((a, b) => Date.parse(b.event.at) - Date.parse(a.event.at));
}
function deskDailyCounts(events, timeZone = "America/New_York") {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const map = /* @__PURE__ */ new Map();
  for (const e of events) {
    const t = Date.parse(e.at);
    if (!Number.isFinite(t)) continue;
    const day = fmt.format(new Date(t));
    let row = map.get(day);
    if (!row) {
      row = { day, total: 0, ok: 0, verified: 0, unverified: 0, mismatch: 0, failed: 0, skipped: 0, info: 0 };
      map.set(day, row);
    }
    row.total += 1;
    row[e.outcome] += 1;
  }
  return [...map.values()].sort((a, b) => b.day.localeCompare(a.day));
}

// src/server/desk-log-store.ts
function iso2(v) {
  return v instanceof Date ? v.toISOString() : String(v || "");
}
function toEvent(r) {
  let meta = r.meta;
  if (typeof meta === "string") {
    try {
      meta = JSON.parse(meta);
    } catch (e) {
      meta = {};
    }
  }
  return {
    id: String(r.id),
    at: iso2(r.at),
    actor: String(r.actor || ""),
    brand: String(r.brand || ""),
    workspaceId: String(r.workspace_id || ""),
    desk: String(r.desk),
    action: String(r.action),
    outcome: String(r.outcome),
    objectId: String(r.object_id || ""),
    channel: String(r.channel || ""),
    request: String(r.request || ""),
    responseCode: r.response_code == null ? null : Number(r.response_code),
    platformPostId: String(r.platform_post_id || ""),
    platformUrl: String(r.platform_url || ""),
    error: String(r.error || ""),
    meta: meta && typeof meta === "object" ? meta : {},
    refEventId: String(r.ref_event_id || "")
  };
}
var COLS = "id, at, actor, brand, workspace_id, desk, action, outcome, object_id, channel, request, response_code, platform_post_id, platform_url, error, meta, ref_event_id";
function createDeskLogStore(opts) {
  var _a2;
  const table = (_a2 = opts.table) != null ? _a2 : "staff_desk_events";
  const ddl = deskLogSchemaSql(table);
  async function q(text3, params) {
    if (opts.ready) await opts.ready();
    return opts.query(text3, params);
  }
  const store2 = {
    table,
    schemaSql: ddl,
    async append(event) {
      var _a3;
      await q(
        `insert into ${table} (${COLS}) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16::jsonb, $17)
         on conflict (id) do nothing`,
        [
          event.id,
          event.at,
          event.actor,
          event.brand,
          event.workspaceId,
          event.desk,
          event.action,
          event.outcome,
          event.objectId,
          event.channel,
          event.request,
          event.responseCode,
          event.platformPostId,
          event.platformUrl,
          event.error,
          JSON.stringify((_a3 = event.meta) != null ? _a3 : {}),
          event.refEventId
        ]
      );
    },
    /** Builds (redacts) and appends one event. Never throws: logging must not break a desk action. */
    async record(input) {
      try {
        const e = buildDeskEvent(input);
        await store2.append(e);
        return e;
      } catch (e) {
        return null;
      }
    },
    async list(filter = {}) {
      var _a3, _b;
      const where = [];
      const params = [];
      const add = (clause, v) => {
        params.push(v);
        where.push(clause.split("?").join(`$${params.length}`));
      };
      if (filter.workspaceId) add("workspace_id = ?", filter.workspaceId);
      if (filter.brand) add("brand = ?", filter.brand);
      if (filter.desk) add("desk = ?", filter.desk);
      if (filter.outcome) add("outcome = ?", filter.outcome);
      if (filter.objectId) add("object_id = ?", filter.objectId);
      if (filter.sinceIso) add("at >= ?::timestamptz", filter.sinceIso);
      if ((_a3 = filter.q) == null ? void 0 : _a3.trim()) {
        add("(object_id ilike ? or request ilike ? or error ilike ? or platform_url ilike ?)", `%${filter.q.trim()}%`);
      }
      params.push(Math.max(1, Math.min(1e3, (_b = filter.limit) != null ? _b : 200)));
      const res = await q(
        `select ${COLS} from ${table} ${where.length ? `where ${where.join(" and ")}` : ""} order by at desc, id desc limit $${params.length}`,
        params
      );
      return res.rows.map(toEvent);
    },
    async get(id) {
      const res = await q(`select ${COLS} from ${table} where id = $1`, [id]);
      return res.rows[0] ? toEvent(res.rows[0]) : null;
    },
    /** Open discrepancies over the last `days` (default 14). */
    async discrepancies(filter = {}) {
      var _a3;
      const since = new Date(Date.now() - ((_a3 = filter.days) != null ? _a3 : 14) * 864e5).toISOString();
      const events = await store2.list({ workspaceId: filter.workspaceId, brand: filter.brand, sinceIso: since, limit: 1e3 });
      return openDeskDiscrepancies(events);
    },
    async dailyCounts(filter = {}) {
      var _a3;
      const since = new Date(Date.now() - ((_a3 = filter.days) != null ? _a3 : 7) * 864e5).toISOString();
      return deskDailyCounts(await store2.list({ workspaceId: filter.workspaceId, brand: filter.brand, sinceIso: since, limit: 1e3 }));
    },
    /** Mark resolved with a note (required). Appends a resolve event; the problem stays in history. */
    async resolve(eventId, note, actor) {
      const clean3 = String(note || "").trim();
      if (clean3.length < 3) throw new Error("Add a short note saying how this was resolved.");
      const target = await store2.get(eventId);
      if (!target) return null;
      const e = buildDeskEvent({
        actor,
        brand: target.brand,
        workspaceId: target.workspaceId,
        desk: target.desk,
        action: "resolve",
        outcome: "info",
        objectId: target.objectId,
        channel: target.channel,
        request: `Resolved: ${clean3.slice(0, 400)}`,
        platformPostId: target.platformPostId,
        platformUrl: target.platformUrl,
        refEventId: target.id,
        meta: { note: clean3.slice(0, 500) }
      });
      await store2.append(e);
      return e;
    }
  };
  return store2;
}

// src/buffer/model.ts
init_brand_identity();
var BR2 = brandDisplayName("businessrocket");
var PAV = brandDisplayName("pavilion");
var AF2 = brandDisplayName("auraflux");
var BUFFER_POLL_INTERVAL_MS = 30 * 60 * 1e3;
var BUFFER_RETRY_BASE_MS = 15 * 60 * 1e3;
var BUFFER_ACCOUNTS = [
  {
    owner: "businessrocket",
    login: `${BR2} Buffer`,
    channels: [
      { workspaceId: "businessrocket", channel: "tiktok", label: "BR TikTok" },
      { workspaceId: "businessrocket", channel: "google_business", label: "BR GBP" },
      { workspaceId: "cfjc", channel: "google_business", label: "CFJC GBP" }
    ]
  },
  {
    owner: "pavilion",
    login: `${PAV} Buffer`,
    channels: [
      { workspaceId: "pavilion", channel: "tiktok", label: `${PAV} TikTok` },
      { workspaceId: "pavilion", channel: "google_business", label: `${PAV} GBP` }
    ]
  },
  {
    owner: "auraflux",
    login: `${AF2} Buffer`,
    channels: [
      { workspaceId: "auraflux", channel: "google_business", label: `${AF2} GBP` },
      { workspaceId: "auraflux", channel: "tiktok", label: `${AF2} TikTok` }
    ]
  },
  {
    owner: "rcg",
    login: "RCG Buffer",
    // RCG Buffer org (Free, 3 channels): TikTok @robertcgregory, Facebook "Rob Gregory", Instagram
    // @robertcgregory10. No LinkedIn on Buffer: RCG LinkedIn stays on its direct LinkedIn path.
    // PLAT-559 (Rob 12/1): RCG Facebook and Instagram publish through this login too, like TikTok.
    // There is no direct Meta connection for RCG and no by-hand card while Buffer is connected.
    channels: [
      { workspaceId: "rob-referrals", channel: "tiktok", label: "RCG TikTok" },
      { workspaceId: "rob-referrals", channel: "facebook", label: "RCG Facebook" },
      { workspaceId: "rob-referrals", channel: "instagram", label: "RCG Instagram" }
    ]
  }
];
function normalizeBufferWorkspace(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "br" || id === "businessrocket" || id === "business-rocket") return "businessrocket";
  if (id === "op" || id === "pavilion") return "pavilion";
  if (id === "af" || id === "auraflux") return "auraflux";
  if (id === "cfjc" || id === "cashforjunkcarscalgary" || id === "cash-for-junk-cars-calgary") return "cfjc";
  if (id === "fcw" || id === "flooringclearance" || id === "flooring-clearance") return "fcw";
  if (id === "rob-referrals" || id === "robreferrals" || id === "rob_referrals" || id === "rcg") return "rob-referrals";
  return id;
}
function bufferSlot(workspaceId, channel) {
  const workspace = normalizeBufferWorkspace(workspaceId);
  for (const account of BUFFER_ACCOUNTS) {
    const slot = account.channels.find((c) => c.workspaceId === workspace && c.channel === channel);
    if (slot) return slot;
  }
  return null;
}
function bufferChannelKind(channel) {
  const c = String(channel || "").trim().toLowerCase();
  if (c === "tiktok") return "tiktok";
  if (c === "google_business" || c === "gbp" || c === "google_business_profile") return "google_business";
  return null;
}
function bufferOwnsChannel(workspaceId, channel, opts = {}) {
  const kind = bufferChannelKind(channel);
  if (!kind) return false;
  if (opts.alwaysBuffer) {
    for (const c of opts.alwaysBuffer) if (bufferChannelKind(c) === kind) return true;
  }
  return bufferSlot(workspaceId, kind) != null;
}

// src/buffer/catch-up.ts
var AF_TIKTOK_SKIP_IDS = Object.freeze([]);
function nextOpenDailySlots(opts) {
  const [hh, mm] = (opts.timeUtc || "14:30").split(":").map((n) => Number(n) || 0);
  const nowMs = Date.parse(opts.nowIso);
  const takenDays = new Set(
    opts.takenIso.filter((iso3) => Date.parse(iso3) > nowMs).map((iso3) => iso3.slice(0, 10))
  );
  const out = [];
  const day = new Date(nowMs);
  day.setUTCHours(hh, mm, 0, 0);
  for (let i = 0; out.length < opts.count && i < 400; i += 1) {
    const at = new Date(day.getTime() + i * 864e5);
    if (at.getTime() <= nowMs + 6e4) continue;
    if (takenDays.has(at.toISOString().slice(0, 10))) continue;
    out.push(at.toISOString());
  }
  return out;
}

// src/server/verifier-store.ts
var VIDEO_CHANNELS = /* @__PURE__ */ new Set(["youtube", "tiktok"]);
function deskPostToVerifiable(p, brand = "") {
  var _a2, _b;
  const meta = (_a2 = p.aiMeta) != null ? _a2 : {};
  const verify = (_b = meta.verify) != null ? _b : {};
  const isVideo = VIDEO_CHANNELS.has(p.channel) || Boolean(p.videoUrl);
  const media = isVideo ? p.videoUrl ? [{ url: p.videoUrl, kind: "video" }] : [] : p.imageUrls.map((url) => ({ url, kind: "image" }));
  return {
    id: p.id,
    workspaceId: p.workspaceId,
    brand,
    channel: p.channel,
    externalId: p.externalId,
    externalUrl: p.externalUrl,
    status: p.status,
    scheduledAt: p.scheduledAt || null,
    publishedAt: p.publishedAt,
    caption: p.channel === "youtube" && p.title ? `${p.title}
${p.caption}` : p.caption,
    media,
    rollbacks: Number(meta.verifyRollbacks) || 0,
    isVideo,
    lastVerifyState: String(verify.state || "") || ""
  };
}
function createDeskVerifierStore(opts) {
  var _a2;
  const now = (_a2 = opts.now) != null ? _a2 : (() => /* @__PURE__ */ new Date());
  const fp = async (m) => opts.mediaFingerprint && m.kind !== "video" ? opts.mediaFingerprint(m).catch(() => m) : m;
  return {
    async listForVerify(q) {
      const rows = await opts.store.listPublishedForVerify(q);
      const out = [];
      for (const row of rows) {
        const post = deskPostToVerifiable(row, opts.brand);
        post.media = await Promise.all(post.media.map(fp));
        out.push(post);
      }
      return out;
    },
    credsFor: (post) => opts.credsFor(post),
    async enrichObservation(observed) {
      var _a3;
      if (!((_a3 = observed.media) == null ? void 0 : _a3.length) || !opts.mediaFingerprint) return observed;
      return __spreadProps(__spreadValues({}, observed), { media: await Promise.all(observed.media.map(fp)) });
    },
    async saveVerify(post, result3) {
      var _a3, _b, _c, _d, _e, _f;
      await opts.store.saveSocialPostVerify(post.id, {
        state: result3.state,
        reasons: result3.reasons,
        permalink: result3.permalink,
        checkedAt: now().toISOString(),
        observed: result3.observed ? {
          permalink: (_a3 = result3.observed.permalink) != null ? _a3 : "",
          caption: (_c = (_b = result3.observed.caption) == null ? void 0 : _b.slice(0, 600)) != null ? _c : "",
          media: (_d = result3.observed.media) != null ? _d : [],
          bufferStatus: (_e = result3.observed.bufferStatus) != null ? _e : "",
          code: (_f = result3.observed.code) != null ? _f : null
        } : null
      });
    },
    async rollbackToApproved(post, plan) {
      return opts.store.rollbackFalsePublished(post.workspaceId, post.id, plan.scheduledAt, plan.attempt);
    },
    async nextOpenSlot(post) {
      var _a3, _b, _c;
      const taken = await opts.store.listTakenSlots(post.workspaceId, post.channel);
      const time = (_b = (_a3 = opts.slotTimeUtc) == null ? void 0 : _a3.call(opts, post)) != null ? _b : "14:30";
      return (_c = nextOpenDailySlots({ nowIso: now().toISOString(), takenIso: taken, count: 1, timeUtc: time })[0]) != null ? _c : null;
    }
  };
}

// src/verify.ts
var VERIFY_ROLLBACK_CAP = 3;
function nyDay(iso3) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(
    typeof iso3 === "string" ? new Date(iso3) : iso3
  );
}
function planFalsePublishedRollback(opts) {
  var _a2, _b, _c;
  const now = (_a2 = opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
  const attempt = (opts.post.rollbacks || 0) + 1;
  if (attempt > ((_b = opts.cap) != null ? _b : VERIFY_ROLLBACK_CAP)) return { action: "cap_reached", attempt };
  const lead = Math.max(0, Math.min(30, (_c = opts.leadMinutes) != null ? _c : 5));
  const soon = new Date(now.getTime() + lead * 6e4).toISOString();
  const sameDay = opts.post.scheduledAt ? nyDay(opts.post.scheduledAt) === nyDay(now) : false;
  if (sameDay || !opts.nextOpenSlot) return { action: "republish_now", scheduledAt: soon, attempt };
  return { action: "next_open_slot", scheduledAt: opts.nextOpenSlot, attempt };
}

// src/verify-run.ts
async function applyRollback(opts) {
  var _a2, _b, _c;
  const { post, plan } = opts;
  const ok = await opts.store.rollbackToApproved(post, { scheduledAt: plan.scheduledAt, attempt: plan.attempt });
  await opts.write({
    actor: opts.actor,
    action: "rollback",
    outcome: ok ? "info" : "failed",
    workspaceId: post.workspaceId,
    objectId: post.id,
    channel: post.channel,
    request: "Roll back to Approved (not published): cleared published time, external id and link",
    error: ok ? "" : "The row is no longer published, so nothing was rolled back.",
    platformPostId: post.externalId,
    platformUrl: post.externalUrl,
    meta: { attempt: plan.attempt, previousPublishedAt: post.publishedAt, note: (_a2 = opts.note) != null ? _a2 : "" },
    refEventId: (_b = opts.refEventId) != null ? _b : ""
  });
  if (!ok) return false;
  await opts.write({
    actor: opts.actor,
    action: "republish",
    outcome: "info",
    workspaceId: post.workspaceId,
    objectId: post.id,
    channel: post.channel,
    request: plan.action === "republish_now" ? `Republish now (scheduled earlier today, New York): queued for ${plan.scheduledAt}` : `Republish at the next open slot: ${plan.scheduledAt}`,
    meta: { attempt: plan.attempt, scheduledAt: plan.scheduledAt, rule: plan.action },
    refEventId: (_c = opts.refEventId) != null ? _c : ""
  });
  return true;
}
var VERIFY_ON_OPEN_MIN_INTERVAL_MS = 5 * 6e4;

// src/social-connections.ts
var NETWORK_LABELS = {
  facebook: "Facebook",
  meta: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  google_business: "Google Business",
  tiktok: "TikTok"
};
function socialNetworkLabel(network) {
  return NETWORK_LABELS[network] || network;
}
var ET = "America/New_York";
function formatEt(iso3) {
  if (!iso3) return "never";
  const t = Date.parse(iso3);
  if (!Number.isFinite(t)) return "unknown";
  const s = new Intl.DateTimeFormat("en-US", {
    timeZone: ET,
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(t));
  return `${s.replace(",", "")} ET`;
}
var BUSINESS_ROCKET_FACEBOOK_PAGE_ID = "710540378819368";
var FCW_FACEBOOK_PAGE_ID = "111096942077668";
var PAVILION_FACEBOOK_PAGE_ID = "61595750031480";
var AURAFLUX_FACEBOOK_PAGE_ID = "61596156366076";
var ROB_REFERRALS_FACEBOOK_PAGE_ID = "61596463282936";
var AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID = "1458796920643434";
var PAVILION_FACEBOOK_CLASSIC_PAGE_ID = "1470708326116228";
var META_PAGE_ID_ALIASES = {
  [AURAFLUX_FACEBOOK_PAGE_ID]: [AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID],
  [PAVILION_FACEBOOK_PAGE_ID]: [PAVILION_FACEBOOK_CLASSIC_PAGE_ID]
};
var ROB_REFERRALS_YOUTUBE_CHANNEL_ID = "UCDTFPlg5-_DneemxRCDuBmQ";
var PAVILION_LINKEDIN_ORG_URN = "urn:li:organization:146912470";
var AURAFLUX_LINKEDIN_ORG_URN = "urn:li:organization:146922266";
var BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT = "urn:li:organization:110676170";
var PERSONAL_LINKEDIN_WORKSPACES = /* @__PURE__ */ new Set(["rob-referrals"]);
function defaultSocialAllowlist(overrides = {}) {
  const ids = (...v) => v.map((x) => x.trim()).filter(Boolean);
  const base = {
    br: { facebook: ids(BUSINESS_ROCKET_FACEBOOK_PAGE_ID), linkedin: ids(BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT) },
    flooringclearancewarehouse: { facebook: ids(FCW_FACEBOOK_PAGE_ID) },
    pavilion: { facebook: ids(PAVILION_FACEBOOK_PAGE_ID), linkedin: ids(PAVILION_LINKEDIN_ORG_URN) },
    auraflux: { facebook: ids(AURAFLUX_FACEBOOK_PAGE_ID), linkedin: ids(AURAFLUX_LINKEDIN_ORG_URN) },
    "rob-referrals": { facebook: ids(ROB_REFERRALS_FACEBOOK_PAGE_ID), youtube: ids(ROB_REFERRALS_YOUTUBE_CHANNEL_ID) }
  };
  for (const [ws, nets] of Object.entries(overrides)) {
    base[ws] = __spreadValues({}, base[ws] || {});
    for (const [net, list] of Object.entries(nets)) {
      const next = ids(...list || []);
      if (next.length) base[ws][net] = next;
    }
  }
  return base;
}
function normalizeRef(network, ref) {
  const v = String(ref || "").trim();
  if (network === "linkedin" && /^\d+$/.test(v)) return `urn:li:organization:${v}`;
  return v;
}
function checkSocialAllowlist(input) {
  var _a2, _b, _c;
  const list = (_a2 = input.allowlist) != null ? _a2 : defaultSocialAllowlist();
  const net = input.network === "meta" ? "facebook" : input.network;
  const expected = (((_b = list[input.workspaceId]) == null ? void 0 : _b[net]) || []).map((x) => normalizeRef(net, x));
  const actual = normalizeRef(net, input.accountRef || "");
  if (net === "linkedin" && PERSONAL_LINKEDIN_WORKSPACES.has(input.workspaceId)) {
    return { state: "skipped", expected: [], actual };
  }
  if (!actual) return { state: "not_connected", expected, actual: "" };
  if (!expected.length) return { state: "not_set", expected, actual };
  if (expected.includes(actual)) return { state: "ok", expected, actual };
  if (net === "facebook") {
    const aliases = (_c = input.aliases) != null ? _c : META_PAGE_ID_ALIASES;
    const aliasOf = expected.find((id) => (aliases[id] || []).some((a) => String(a).trim() === actual));
    if (aliasOf) return { state: "ok", expected, actual, aliasOf };
  }
  return { state: "mismatch", expected, actual };
}

// src/account-usable.ts
function lower(v) {
  return String(v != null ? v : "").trim().toLowerCase();
}
function normalNetwork(n) {
  const v = lower(n);
  return v === "meta" ? "facebook" : v;
}
function socialAccountNetwork(row) {
  return normalNetwork(String(row.network || row.channel || row.platform || ""));
}
function socialAccountRef(row, network) {
  const net = normalNetwork(network || socialAccountNetwork(row));
  const meta = row.meta || {};
  const pick2 = (...v) => {
    var _a2;
    return String((_a2 = v.find((x) => String(x != null ? x : "").trim() && !/^pending/i.test(String(x)))) != null ? _a2 : "").trim();
  };
  if (net === "facebook") return pick2(meta.pageId, row.accountRef, row.externalAccountId, row.externalId);
  if (net === "instagram") return pick2(meta.igUserId, row.accountRef);
  if (net === "linkedin") return pick2(meta.organizationUrn, row.accountRef, row.externalAccountId, row.externalId);
  return pick2(row.accountRef, row.externalAccountId, row.externalId);
}
var LABEL3 = {
  connected: "Connected",
  checking: "Check failed, retrying",
  needs_reconnect: "Needs reconnect",
  expired: "Expired",
  wrong_page: "Wrong Page",
  disconnected: "Not connected"
};
function result2(state, reason = "") {
  return { usable: state === "connected" || state === "checking", state, label: LABEL3[state], reason };
}
function socialAccountUsability(row, opts = {}) {
  var _a2, _b, _c, _d, _e, _f;
  if (!row) return result2("disconnected");
  if (row.connected === false) return result2("disconnected");
  const status = lower((_a2 = row.status) != null ? _a2 : row.connected ? "connected" : "");
  const ext = String((_c = (_b = row.externalAccountId) != null ? _b : row.externalId) != null ? _c : "");
  if (/^pending/i.test(ext)) return result2("disconnected", "Signed in; waiting for a Page pick.");
  const health = lower(row.health);
  if (status === "error") return result2(health === "expired" ? "expired" : "needs_reconnect", "The last check failed. Reconnect.");
  if (status !== "connected") return result2("disconnected");
  if (health === "expired") return result2("expired", "The token expired. Reconnect.");
  if (accountNeedsReconnect(health)) return result2("needs_reconnect", "The token no longer works. Reconnect.");
  const ws = String((_e = (_d = opts.workspaceId) != null ? _d : row.workspaceId) != null ? _e : "").trim();
  const network = normalNetwork(opts.network || socialAccountNetwork(row));
  if (ws && (network === "facebook" || network === "linkedin" || network === "youtube")) {
    const ref = socialAccountRef(row, network);
    if (ref) {
      const pin = checkSocialAllowlist({ workspaceId: ws, network, accountRef: ref, allowlist: opts.allowlist, aliases: (_f = opts.aliases) != null ? _f : META_PAGE_ID_ALIASES });
      if (pin.state === "mismatch") {
        return result2("wrong_page", `Connected to ${ref}, not the pinned ${pin.expected.join(" or ")}. Reconnect and pick the right Page.`);
      }
    }
  }
  if (health === "degraded") return result2("checking", "A check failed; it is retried on the next run.");
  return result2("connected");
}

// src/connection-directory.ts
function connectionInvalidated(r) {
  return r.health === "revoked" || r.status === "error";
}
var DEFAULT_WINDOW_MS = 3 * 60 * 60 * 1e3;
var CAUSE_AFTER_MS = 15 * 60 * 1e3;
function groupKey(r) {
  return `${r.network === "facebook" || r.network === "instagram" ? "meta" : r.network}|${r.clientKeyName || r.appKey || "?"}`;
}
function sameLogin(a, b) {
  return !a || !b || a === b;
}
function eventText(e) {
  const net = socialNetworkLabel(e.network);
  const app = e.clientKeyName ? ` (${e.clientKeyName})` : "";
  const n = e.rows.length;
  const who = e.rows.map((r) => r.accountLabel ? `${r.brand} ${r.accountLabel}` : r.brand).join(", ");
  const head2 = `${net}${app}: ${n} connection${n === 1 ? "" : "s"} stopped working around ${formatEt(e.at)}: ${who}.`;
  if (!e.cause) return n > 1 ? `${head2} One shared app and login, so treat this as one event and reconnect each once.` : head2;
  const why = e.network === "linkedin" ? " LinkedIn logs out every older token on one app and login when a connect asks for different permissions." : "";
  return `${head2} Likely cause: a new ${net} connect in ${e.cause.brand}${e.cause.accountLabel ? ` (${e.cause.accountLabel})` : ""} at ${formatEt(e.cause.at)}.${why}`;
}
function connectionInvalidationEvents(rows, opts = {}) {
  var _a2;
  const windowMs = (_a2 = opts.windowMs) != null ? _a2 : DEFAULT_WINDOW_MS;
  const failing = rows.filter((r) => connectionInvalidated(r) && r.lastErrorAt);
  const byKey = /* @__PURE__ */ new Map();
  for (const r of failing) {
    const k = groupKey(r);
    byKey.set(k, [...byKey.get(k) || [], r]);
  }
  const events = [];
  for (const [k, list] of byKey) {
    const sorted = [...list].sort((a, b) => Date.parse(a.lastErrorAt) - Date.parse(b.lastErrorAt));
    let cluster = [];
    const flush = () => {
      if (!cluster.length) return;
      const at = cluster[0].lastErrorAt;
      const lastAt = cluster[cluster.length - 1].lastErrorAt;
      const identities = [...new Set(cluster.map((r) => r.identity).filter(Boolean))];
      const identity = identities.length === 1 ? identities[0] : "";
      const failingWs = new Set(cluster.map((r) => `${r.workspaceId}|${r.network}`));
      const t0 = Date.parse(at);
      const cause = rows.filter((r) => groupKey(r) === k && !connectionInvalidated(r) && r.connectedAt).filter((r) => !failingWs.has(`${r.workspaceId}|${r.network}`)).filter((r) => !cluster.every((c) => c.workspaceId === r.workspaceId)).filter((r) => sameLogin(identity, r.identity)).filter((r) => {
        const t = Date.parse(r.connectedAt);
        return t >= t0 - windowMs && t <= t0 + CAUSE_AFTER_MS;
      }).sort((a, b) => Date.parse(b.connectedAt) - Date.parse(a.connectedAt))[0] || null;
      const base = {
        network: cluster[0].network === "instagram" ? "facebook" : cluster[0].network,
        clientKeyName: cluster[0].clientKeyName,
        identity,
        at,
        lastAt,
        brands: [...new Set(cluster.map((r) => r.brand))],
        rows: cluster.map((r) => ({ brand: r.brand, workspaceId: r.workspaceId, accountLabel: r.accountLabel })),
        cause: cause ? { brand: cause.brand, workspaceId: cause.workspaceId, accountLabel: cause.accountLabel, at: cause.connectedAt } : null
      };
      events.push(__spreadProps(__spreadValues({}, base), { id: `conn:${k}:${at}`, text: eventText(base) }));
      cluster = [];
    };
    for (const r of sorted) {
      if (cluster.length && Date.parse(r.lastErrorAt) - Date.parse(cluster[cluster.length - 1].lastErrorAt) > windowMs) flush();
      cluster.push(r);
    }
    flush();
  }
  return events.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}
function withoutBufferOwnedConnections(rows, opts = {}) {
  return rows.filter((r) => !bufferOwnsChannel(r.workspaceId, r.network, opts));
}
function buildConnectionDirectory(rows, opts = {}) {
  var _a2, _b;
  const clean3 = withoutBufferOwnedConnections(rows).map((r) => {
    const u = socialAccountUsability({ status: r.status, health: r.health, workspaceId: r.workspaceId, network: r.network, accountRef: r.accountRef });
    return __spreadProps(__spreadValues({}, r), { usable: u.usable, state: u.state, statusText: u.label });
  });
  const events = connectionInvalidationEvents(clean3, { windowMs: opts.windowMs });
  for (const e of events) {
    for (const er of e.rows) {
      const key = e.id.slice("conn:".length, e.id.lastIndexOf(`:${e.at}`));
      const row = clean3.find((r) => r.workspaceId === er.workspaceId && r.brand === er.brand && groupKey(r) === key && connectionInvalidated(r));
      if (row) row.eventId = e.id;
    }
  }
  clean3.sort((a, b) => a.brand.localeCompare(b.brand) || a.workspaceId.localeCompare(b.workspaceId) || a.network.localeCompare(b.network));
  return { generatedAt: new Date((_a2 = opts.now) != null ? _a2 : Date.now()).toISOString(), rows: clean3, events, sources: (_b = opts.sources) != null ? _b : [] };
}

// src/server/admin-desk.ts
async function adminDeskPayload(log, query, extra = {}) {
  var _a2;
  const days = Math.max(1, Math.min(30, (_a2 = query.days) != null ? _a2 : 14));
  const sinceIso = new Date(Date.now() - days * 864e5).toISOString();
  const connectionsP = extra.connections ? extra.connections().then((c) => buildConnectionDirectory(c.rows, { sources: c.sources })).catch(
    (err) => buildConnectionDirectory([], {
      sources: [{ source: "this deploy", ok: false, rows: 0, error: err instanceof Error ? err.message.slice(0, 200) : "Connections failed to load." }]
    })
  ) : Promise.resolve(void 0);
  const [events, discrepancies, counts, all, connections] = await Promise.all([
    log.list({ brand: query.brand, desk: query.desk, outcome: query.outcome, q: query.q, workspaceId: query.workspaceId, sinceIso, limit: 300 }),
    log.discrepancies({ brand: query.brand, workspaceId: query.workspaceId, days }),
    log.dailyCounts({ brand: query.brand, workspaceId: query.workspaceId, days: 7 }),
    log.list({ workspaceId: query.workspaceId, sinceIso, limit: 1e3 }),
    connectionsP
  ]);
  const brands = [...new Set(all.map((e) => e.brand).filter(Boolean))].sort();
  return __spreadValues({
    events,
    discrepancies: query.desk ? discrepancies.filter((d2) => d2.event.desk === query.desk) : discrepancies,
    counts,
    brands,
    autoRollback: extra.autoRollback
  }, connections ? { connections } : {});
}
function adminDeskQueryFromUrl(url) {
  const get = (k) => {
    var _a2;
    return ((_a2 = url.searchParams.get(k)) == null ? void 0 : _a2.trim()) || void 0;
  };
  const days = Number(get("days"));
  return { brand: get("brand"), desk: get("desk"), outcome: get("outcome"), q: get("q"), days: Number.isFinite(days) && days > 0 ? days : void 0 };
}
async function adminDeskAction(opts) {
  const b = opts.body && typeof opts.body === "object" ? opts.body : {};
  const action = String(b.action || "");
  const eventId = String(b.eventId || "").trim();
  const note = String(b.note || "").trim();
  if (!eventId) return { ok: false, status: 400, message: "Pick a log entry." };
  if ((action === "retry" || action === "rollback") && !(opts.productionGate || socialProductionGate)(`admin desk ${action}`)) {
    return { ok: false, status: SOCIAL_PAUSED_HTTP_STATUS, code: SOCIAL_PAUSED_CODE, message: `${SOCIAL_PAUSED_BANNER}: ${action === "retry" ? "Retry" : "Roll back and republish"} is off until production is resumed.` };
  }
  const event = await opts.log.get(eventId);
  if (!event) return { ok: false, status: 404, message: "That log entry was not found." };
  const write = async (input) => {
    var _a2;
    const e = buildDeskEvent(__spreadProps(__spreadValues({ brand: event.brand, workspaceId: event.workspaceId }, input), { desk: (_a2 = input.desk) != null ? _a2 : event.desk, actor: opts.actor }));
    await opts.log.append(e);
    return e;
  };
  if (action === "resolve") {
    if (note.length < 3) return { ok: false, status: 400, message: "Add a short note saying how this was resolved." };
    await opts.log.resolve(eventId, note, opts.actor);
    return { ok: true, status: 200, message: "Marked resolved." };
  }
  if (action === "retry") {
    if (!opts.retry) return { ok: false, status: 400, message: "Retry is not available for this desk yet." };
    const r = await opts.retry(event, opts.actor);
    await write({
      action: "retry",
      outcome: r.ok ? "info" : "failed",
      objectId: event.objectId,
      channel: event.channel,
      request: `Retry from the Admin desk${note ? `: ${note}` : ""}`,
      error: r.ok ? "" : r.message,
      refEventId: event.id
    });
    return { ok: r.ok, status: r.ok ? 200 : 409, message: r.message };
  }
  if (action === "rollback") {
    if (!opts.loadPost || !opts.verifier) return { ok: false, status: 400, message: "Roll back and republish is only for social posts." };
    const post = await opts.loadPost(event);
    if (!post) return { ok: false, status: 404, message: "That post was not found." };
    if (post.status !== "published") return { ok: false, status: 409, message: "That post is not marked published, so there is nothing to roll back." };
    const plan = planFalsePublishedRollback({ post, nextOpenSlot: await opts.verifier.nextOpenSlot(post).catch(() => null), cap: Number.POSITIVE_INFINITY });
    if (plan.action === "cap_reached") return { ok: false, status: 409, message: "Rollback cap reached." };
    const ok = await applyRollback({ post, plan, store: opts.verifier, write, refEventId: event.id, actor: opts.actor, note });
    return ok ? { ok: true, status: 200, message: plan.action === "republish_now" ? "Rolled back to Approved. It republishes in a few minutes." : `Rolled back to Approved. It republishes at ${plan.scheduledAt}.` } : { ok: false, status: 409, message: "The post is no longer marked published." };
  }
  return { ok: false, status: 400, message: "Unknown action." };
}

// src/server/index.ts
init_facts();

// src/server/preflight-notify.ts
function socialPreflightNotify(input, config = {}) {
  return __spreadProps(__spreadValues({ desk: "Social" }, input), { sink: createPreflightCardFiler(config) });
}

// src/server/preflight-actions.ts
async function socialPreflightAction(store2, input) {
  if (input.action !== "runPreflight" && input.action !== "overridePreflight") return null;
  if (!input.id) return { ok: false, status: 400, error: "Post id required." };
  try {
    if (input.action === "runPreflight") {
      const out = await store2.runSocialPreflight(input.workspaceId, input.id, { stage: "approve", hooks: input.hooks });
      if (!out) return { ok: false, status: 404, error: "That post is gone." };
      return { ok: true, record: out.record };
    }
    return { ok: false, status: 410, error: "Overrides are removed: a post that still fails after its 3 automatic fixes stays held with its card, and the fix goes into the system (Rob, 12/7)." };
  } catch (err) {
    return { ok: false, status: 400, error: err instanceof Error ? err.message : "Preflight failed." };
  }
}

// src/checklist.ts
init_dist();

// src/image-provenance.ts
var IMAGE_PROVENANCE_META = [
  "imageSource",
  "imageSourceUrl",
  "imageOriginalUrl",
  "imageAlt",
  "imageModel",
  "galleryUrl",
  "galleryConfirmed",
  "galleryConfirmedAt",
  "screenshot",
  "syntheticMedia",
  // PLAT-836 source mix: own | unsplash | ai | recycled travels with the image.
  "imageMixSource"
];

// src/fill-month.ts
var DAY_MS = 24 * 3600 * 1e3;
function assetOriginOf(p) {
  const m = p.aiMeta || {};
  const from = typeof m.recycledFrom === "string" && m.recycledFrom ? m.recycledFrom : "";
  if (m.assetOrigin === "recycled" || from) return __spreadValues({ assetOrigin: "recycled" }, from ? { recycledFrom: from } : {});
  return { assetOrigin: "unique" };
}
var FEED_MASTER_META = ["topic", "source", "generation", ...IMAGE_PROVENANCE_META, "imageOverlay", "mediaUse", "proofAsset", "contract", "staffFormat", "post", "model", "creatorPeak"];

// src/checklist.ts
init_media_conform();
init_checks();
init_pace_checks();
init_run();
init_apply();
var catalog = null;
function socialPreflightCatalog() {
  if (!catalog) catalog = preflightCatalog(socialPreflightRegistry());
  return catalog;
}
var SOCIAL_BRAND_RULE_CHECKS = [
  "channel.allowed-for-brand",
  "text.marketing-ban",
  "text.brand-fit",
  "text.banned-words",
  "claims.product-facts",
  "image.caption-required",
  "image.framed-still",
  "image.gallery-confirmed",
  "image.current-ui",
  // PLAT-932: brand name, SEO keywords and internal phrases come from the brand kit.
  "text.brand-named",
  "text.primary-keyword",
  "text.internal-jargon"
];
function chOf(channel) {
  var _a2;
  const first = ((_a2 = String(channel || "").split(/[+,|]/)[0]) == null ? void 0 : _a2.trim()) || "";
  return socialChannelOf(first) || first.toLowerCase();
}
function withAbsoluteMedia(post, origin) {
  const o = String(origin || "").replace(/\/$/, "");
  if (!/^https:\/\//i.test(o)) return post;
  const abs = (u) => u && u.startsWith("/") && !u.startsWith("//") ? `${o}${u}` : u;
  return __spreadValues(__spreadProps(__spreadValues({}, post), {
    imageUrls: (post.imageUrls || []).map((u) => abs(String(u || "")))
  }), post.videoUrl ? { videoUrl: abs(post.videoUrl) } : {});
}
function socialAssetOrigin(post) {
  const m = post.aiMeta || {};
  if (m.assetOrigin === void 0 && m.recycledFrom === void 0) return null;
  return assetOriginOf(post).assetOrigin;
}
async function socialPostChecklist(input) {
  var _a2, _b;
  const post = withAbsoluteMedia(input.post, input.origin);
  const record = readPreflightRecord((_a2 = post.aiMeta) == null ? void 0 : _a2.preflight);
  const channel = chOf(post.channel);
  const stage = input.stage || "approve";
  const recordStale = Boolean(record && (input.stale || input.checkFingerprint && isStale(record, post)));
  const kind = record && !recordStale ? record.target.kind : socialPreflightKind(post, stage, input.brand || {});
  const status = String(post.status || "draft");
  const doLive = (_b = input.live) != null ? _b : ["draft", "failed", "scheduled", ""].includes(status);
  let live = null;
  if (doLive && (!record || recordStale)) {
    live = await evaluatePreflightChecks(
      socialPreflightRegistry(),
      { post: __spreadProps(__spreadValues({}, post), { channel }), stage, brand: __spreadProps(__spreadValues({}, input.brand || {}), { requireImageVision: false }), siblings: input.siblings },
      { kind, channel }
    );
    if (!input.brand) {
      for (const id of SOCIAL_BRAND_RULE_CHECKS) {
        if (live[id]) live[id] = { pass: true, skipped: true, reason: "Checked with the brand's rules on save and Approve." };
      }
    }
  }
  const rows = buildPreflightChecklist({ catalog: [...socialPreflightCatalog(), ...input.extraCatalog || []], kind, channel, record, recordStale, live });
  const note = recordStale ? "Changed since the last preflight: showing a live check here. Approve runs the full preflight again." : !record && live ? "No preflight on this post yet: showing a live check here. Approve runs the full preflight." : "";
  return { kind, channel, rows, record, recordStale, note, assetOrigin: socialAssetOrigin(post) };
}
function isStale(record, post) {
  if (!record.fingerprint) return false;
  return record.fingerprint !== socialPreflightFingerprint(post, "approve") && record.fingerprint !== socialPreflightFingerprint(post, "draft");
}
var FIX_FIELDS = ["caption", "title", "linkUrl", "imageUrls", "videoUrl", "scheduledAt", "format", "aiMeta"];
async function socialFixGaps(input) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
  const stage = input.stage || "approve";
  const brand = __spreadProps(__spreadValues({}, input.brand || {}), { requireImageVision: false });
  const hooks = input.hooks || {};
  const registry2 = socialPreflightRegistry();
  const original = withAbsoluteMedia(__spreadProps(__spreadValues({}, input.post), { channel: chOf(input.post.channel) }), input.origin);
  let post = __spreadProps(__spreadValues({}, original), { imageUrls: [...original.imageUrls || []] });
  const stamped = ((_a2 = input.facts) == null ? void 0 : _a2.videoTiming) === void 0 ? stampedVideoTiming(post) : null;
  let facts = stamped ? __spreadProps(__spreadValues({}, input.facts || {}), { videoTiming: stamped }) : input.facts;
  const evalNow = async () => {
    const kind = socialPreflightKind(post, stage, brand);
    const res = await evaluatePreflightChecks(registry2, __spreadValues({ post, stage, brand, siblings: input.siblings }, facts ? { facts } : {}), { kind, channel: chOf(post.channel) });
    return Object.entries(res).filter(([id, r]) => {
      var _a3;
      return !r.pass && !r.skipped && (!((_a3 = input.only) == null ? void 0 : _a3.length) || input.only.includes(id)) && (input.brand || !SOCIAL_BRAND_RULE_CHECKS.includes(id));
    });
  };
  const isRevoice = (d2) => d2.kind === "video" && d2.set.regenerate === "script";
  let revoices = 0;
  const start = await evalNow();
  const failing0 = new Set(start.map(([id]) => id));
  const nextStep = /* @__PURE__ */ new Map();
  const applied = [];
  const causeAttempts = [];
  let failing = start;
  for (let round2 = 0; round2 < 3 && failing.length; round2++) {
    const directives = [];
    const tried = /* @__PURE__ */ new Map();
    for (const [id] of failing) {
      const check = registry2.get(id);
      if (!check) continue;
      let k = (_b = nextStep.get(id)) != null ? _b : 0;
      while (k < check.ladder.length) {
        const step2 = check.ladder[k];
        k++;
        const ok = step2.directives.every(
          (d2) => d2.kind !== "publish" && !(d2.kind === "thumbnail" && !hooks.fixThumbnail && !hooks.storeThumbnail) && !(isRevoice(d2) && revoices >= 1) && !socialDirectiveSupport(d2, hooks, post, { brand, facts })
        );
        if (ok) {
          directives.push(...step2.directives);
          tried.set(id, `Step ${k}: ${step2.label}`);
          break;
        }
      }
      nextStep.set(id, k);
    }
    if (!directives.length) break;
    const before = new Map(failing);
    const out = await applySocialDirectives(__spreadValues({ post, stage, brand, siblings: input.siblings }, facts ? { facts } : {}), directives, hooks);
    if (directives.some(isRevoice) && !out.unsupported.some((u) => isRevoice(u.directive))) revoices += 1;
    if (out.post.videoUrl !== post.videoUrl && (facts == null ? void 0 : facts.videoTiming)) {
      const t = stampedVideoTiming(out.post);
      facts = __spreadProps(__spreadValues({}, facts), { videoTiming: t != null ? t : void 0 });
    }
    post = out.post;
    for (const a of out.applied) if (!applied.includes(a)) applied.push(a);
    failing = await evalNow();
    const after = new Map(failing);
    const at = (/* @__PURE__ */ new Date()).toISOString();
    for (const [id, changed] of tried) {
      const was = before.get(id);
      const still2 = after.get(id);
      const check = registry2.get(id);
      causeAttempts.push(__spreadValues({
        checkId: id,
        title: (check == null ? void 0 : check.title) || id,
        version: check == null ? void 0 : check.version,
        via: "fix-gaps",
        n: round2 + 1,
        at,
        changed,
        passed: !still2,
        failure: { measured: (_c = was == null ? void 0 : was.measured) != null ? _c : null, limit: (_d = was == null ? void 0 : was.limit) != null ? _d : null, reason: (was == null ? void 0 : was.reason) || "", blocker: (_f = (_e = was == null ? void 0 : was.blocker) != null ? _e : check == null ? void 0 : check.ladder[0].blocker) != null ? _f : "unknown" }
      }, still2 ? { measured: (_g = still2.measured) != null ? _g : null, reason: still2.reason } : {}));
    }
  }
  const still = new Set(failing.map(([id]) => id));
  const changes = {};
  for (const f of FIX_FIELDS) {
    if (JSON.stringify((_h = post[f]) != null ? _h : null) !== JSON.stringify((_i = original[f]) != null ? _i : null)) changes[f] = post[f];
  }
  return {
    post,
    applied,
    fixed: [...failing0].filter((id) => !still.has(id)),
    remaining: failing.map(([id, r]) => {
      var _a3, _b2;
      return { id, title: ((_a3 = registry2.get(id)) == null ? void 0 : _a3.title) || id, reason: r.reason, howToPass: ((_b2 = registry2.get(id)) == null ? void 0 : _b2.howToPass) || "" };
    }),
    changes,
    causeAttempts
  };
}

// src/server/index.ts
init_cause();
init_ffmpeg_path();
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CHECK_ONLY_FINAL_QA_DEPS,
  CHECK_ONLY_RERUN_MAX_IDS,
  DESK_FIELDS,
  FINAL_QA_CHECKS,
  FINAL_QA_MAX_OUTPUT_TOKENS,
  FINAL_QA_MAX_TRIES,
  FINAL_QA_MODEL,
  FINAL_QA_MODEL_TRIES,
  FINAL_QA_PROMPT_VERSION,
  FINAL_QA_TIMEOUT_MS,
  HELD_RECHECK_LIMIT,
  PUBLISH_GATE_BACKFILL_BUDGET_MS,
  PUBLISH_GATE_BACKFILL_CONCURRENCY,
  PUBLISH_GATE_BACKFILL_LIMIT,
  QA_FALSE_POSITIVE_META,
  SOCIAL_BANNED_BRANDING,
  SYSTEM_FIX_RERUN_LEAD_MINUTES,
  WHISPER_MODEL,
  adminDeskAction,
  adminDeskPayload,
  adminDeskQueryFromUrl,
  appendFixGapsCauses,
  assertBusinessRocketDesk,
  assertDeskColumns,
  assertSocialDesk,
  backfillPreGateRows,
  bannedBrandingHits,
  businessRocketAccountsSql,
  businessRocketDeletePostSql,
  businessRocketLibrarySql,
  businessRocketPostsSql,
  businessRocketQueueSql,
  checkBrandCardPresent,
  checkOnlyFinalQaResult,
  columnIsReal,
  columnsInCreateTable,
  createBoardAlertSink,
  createDeskLogStore,
  createDeskVerifierStore,
  createPreflightCardFiler,
  createSocialStore,
  deskColumnsWithNulls,
  deskPostToVerifiable,
  deskSelectList,
  deskSnapshotSql,
  ffmpegAvailable,
  fileHeldRowsCard,
  finalQaDetail,
  finalQaFixDirectives,
  finalQaPrompt,
  gatherInstagramFraming,
  gatherSocialPreflightFacts,
  gatherVideoTiming,
  instagramFramingProblem,
  makeVideoProxy,
  measureMinSceneSec,
  measureVideoFile,
  measureVoicePace,
  minSceneFromCuts,
  openingLine,
  openingRubricFailures,
  parseCheckOnlyRerunBody,
  parseFinalQaAnswer,
  preflightGlobalFixCardDone,
  preflightGlobalFixMarker,
  qaFalsePositiveBody,
  qaFalsePositiveCodes,
  quoteIsVerbatim,
  readSystemFixLink,
  runAlertPathChecks,
  runAlertPathSelfTest,
  runCheckOnlyRerun,
  runCheckOnlyRerunBatch,
  runMediaTool,
  runSocialFinalQa,
  sameNameDeskColumns,
  seenSystemFixKeys,
  shippedSystemFixes,
  socialClaimLockKey,
  socialFixGaps,
  socialMediaPublishCheck,
  socialMediaPublishHoldReason,
  socialPostChecklist,
  socialPreflightAction,
  socialPreflightNotify,
  systemFixRerunSlot,
  voicePaceFromWords
});
