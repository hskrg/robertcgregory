import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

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
  const registry = {
    register(check) {
      assertPreflightCheck(check);
      if (check.appliesTo.sources && (!check.appliesTo.sources.length || check.appliesTo.sources.some((x) => !/^[a-z0-9][a-z0-9-]*$/.test(String(x))))) {
        throw new Error(`Preflight check ${check.id}: appliesTo.sources must be non-empty lowercase ids.`);
      }
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, scope(check));
      return registry;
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
  for (const c of checks) registry.register(c);
  return registry;
}
var PREFLIGHT_CAUSE_MAX = 30;
var PREFLIGHT_CAUSE_ATTEMPTS_MAX = 20;
var INPUT_KEYS_MAX = 12;
function cut(text, max) {
  return String(text != null ? text : "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[email]").slice(0, max);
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
function preflightGeneratorKey(g) {
  if (!(g == null ? void 0 : g.fn)) return "unknown generator";
  return `${g.fn}${g.version ? `@${g.version}` : ""}${g.template ? ` (${g.template})` : ""}`;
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
function appendPreflightCauseAttempts(record, attempts, context = {}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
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
    }, a.passed ? {} : __spreadValues({ measured: safeCauseMeasured((_c = (_b = a.measured) != null ? _b : (_a = a.failure) == null ? void 0 : _a.measured) != null ? _c : null) }, a.reason ? { reason: cut(a.reason, 200) } : {}));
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
function summarizePreflightCauses(records, opts = {}) {
  var _a;
  const since = opts.since ? Date.parse(opts.since) : NaN;
  const inWindow = (iso) => Number.isFinite(since) ? Date.parse(iso) >= since : true;
  const byCheck = /* @__PURE__ */ new Map();
  for (const raw of records) {
    const rec = raw && typeof raw === "object" ? raw : null;
    for (const c of readPreflightCauses(rec == null ? void 0 : rec.causes)) {
      const failedInWindow = c.attempts.some((s) => !s.passed && inWindow(s.at)) || !c.attempts.length && inWindow(c.at);
      if (!failedInWindow) continue;
      const row = byCheck.get(c.checkId) || { fails: 0, gens: /* @__PURE__ */ new Map(), inputs: /* @__PURE__ */ new Map() };
      row.fails += 1;
      const g = preflightGeneratorKey(c.generator);
      row.gens.set(g, (row.gens.get(g) || 0) + 1);
      for (const [k, v] of Object.entries(c.inputs || {})) {
        const key = `${k}=${v === null ? "none" : String(v)}`;
        row.inputs.set(key, (row.inputs.get(key) || 0) + 1);
      }
      byCheck.set(c.checkId, row);
    }
  }
  const top = (m) => [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0] || ["", 0];
  return [...byCheck.entries()].map(([checkId, r]) => {
    const [generator, generatorCount] = top(r.gens);
    const [input, inputCount] = top(r.inputs);
    return { checkId, fails: r.fails, generator, generatorCount, input, inputCount };
  }).sort((a, b) => b.fails - a.fails || a.checkId.localeCompare(b.checkId)).slice(0, (_a = opts.top) != null ? _a : 5);
}
function formatPreflightCauseLine(label, rows) {
  if (!rows.length) return `${label}: no preflight failures in the last 24h`;
  return `${label}: ${rows.map((r) => `${r.checkId} ${r.fails} (${r.generator}${r.input ? `, ${r.input} ${r.inputCount}` : ""})`).join("; ")}`;
}
var PREFLIGHT_MAX_RETRIES = 3;
function safePreflightText(text, max = 500) {
  return String(text || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").slice(0, max);
}
async function runPreflight(registry, input, target, opts = {}) {
  const checks = registry.forTarget(target.kind, target.channel);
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
function nextDirectives(registry, failures, n, tried, usedSteps, skip2) {
  var _a, _b;
  for (let bump = 0; bump < PREFLIGHT_MAX_RETRIES; bump++) {
    const steps = [];
    const directives = [];
    const skipped = [];
    for (const f of failures) {
      const check = registry.get(f.checkId);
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
    const key = directivesKey(directives);
    if (!tried.has(key)) return { directives, steps, key, skipped };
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
function reviewItem(registry, last, attempts, allSkipped = []) {
  var _a, _b, _c, _d, _e, _f;
  const check = registry.get(last.checkId);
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
var PREFLIGHT_OVERRIDE_REASON_MIN = 10;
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
function preflightHash(text) {
  return sha256Hex(text);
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
function overridePreflight(record, input) {
  var _a;
  const reason = String(input.reason || "").trim();
  const by = String(input.by || "").trim();
  if (!by) throw new Error("An override needs the owner who made it.");
  if (reason.length < PREFLIGHT_OVERRIDE_REASON_MIN) throw new Error(`Write why this can pass review (at least ${PREFLIGHT_OVERRIDE_REASON_MIN} characters).`);
  if (record.status === "passed") throw new Error("This item already passed preflight; there is nothing to override.");
  return __spreadProps(__spreadValues({}, record), { override: { by, reason: reason.slice(0, 1e3), at: ((_a = input.at) != null ? _a : /* @__PURE__ */ new Date()).toISOString(), fingerprint: input.fingerprint } });
}
function reviewItemLines(item) {
  return [
    `${item.title} (${item.checkId} v${item.version})`,
    `Why it failed: ${item.whyFailed}`,
    `Why it can't pass automatically: ${item.whyNotAutomatic.summary}`,
    ...item.whyNotAutomatic.retries.map((r) => {
      var _a;
      return `  Retry ${r.n}: ${r.changed}. Still failed: ${r.stillFailed} (blocker: ${(_a = PREFLIGHT_BLOCKER_LABEL[r.blocker]) != null ? _a : r.blocker})`;
    }),
    `What it takes to pass: ${item.whatItTakes.criteria}`,
    ...item.whatItTakes.manualFix ? [`Suggested manual fix: ${item.whatItTakes.manualFix}`] : []
  ];
}
function renderPreflightMarkdown(record, item) {
  var _a;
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
      lines.push(`- Retry ${t.n}: ${t.changed}. Still failed: ${t.stillFailed} Blocker: ${(_a = PREFLIGHT_BLOCKER_LABEL[t.blocker]) != null ? _a : t.blocker}.`);
    }
    lines.push("", `**3. What it takes to pass:** ${r.whatItTakes.criteria}`);
    if (r.whatItTakes.manualFix) lines.push(`Suggested manual fix: ${r.whatItTakes.manualFix}`);
    lines.push("");
  }
  return lines.join("\n").trim();
}
function readPreflightJob(raw) {
  if (!raw || typeof raw !== "object") return null;
  const j = raw;
  if (j.schema !== 1 || typeof j.key !== "string" || j.status !== "queued" && j.status !== "running") return null;
  return __spreadValues(__spreadProps(__spreadValues({
    schema: 1,
    key: j.key,
    stage: String(j.stage || "draft"),
    status: j.status,
    startedAt: String(j.startedAt || "")
  }, j.leaseUntil ? { leaseUntil: String(j.leaseUntil) } : {}), {
    attempts: Array.isArray(j.attempts) ? j.attempts : [],
    tried: Array.isArray(j.tried) ? j.tried.map(String) : [],
    usedSteps: j.usedSteps && typeof j.usedSteps === "object" ? j.usedSteps : {},
    checks: Array.isArray(j.checks) ? j.checks.map(String) : []
  }), j.reason ? { reason: String(j.reason) } : {});
}
function newPreflightJob(itemId, opts = {}) {
  var _a, _b;
  const at = ((_a = opts.now) != null ? _a : /* @__PURE__ */ new Date()).toISOString();
  return __spreadValues({
    schema: 1,
    key: `${itemId}@${at}`,
    stage: (_b = opts.stage) != null ? _b : "draft",
    status: "queued",
    startedAt: at,
    attempts: [],
    tried: [],
    usedSteps: {},
    checks: []
  }, opts.reason ? { reason: opts.reason } : {});
}
function preflightJobWaiting(job, now = /* @__PURE__ */ new Date()) {
  const j = readPreflightJob(job);
  if (!j) return false;
  return !j.leaseUntil || new Date(j.leaseUntil).getTime() <= now.getTime();
}
async function stepPreflightJob(opts) {
  var _a, _b;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const job = __spreadProps(__spreadValues({}, opts.job), { status: "running", attempts: [...opts.job.attempts], tried: [...opts.job.tried], usedSteps: __spreadValues({}, opts.job.usedSteps) });
  let input = opts.input;
  const finish = (pass3) => {
    var _a2;
    return {
      job,
      input,
      record: buildPreflightRecord(__spreadValues({
        registry: opts.registry,
        target: opts.target,
        attempts: job.attempts,
        checks: job.checks,
        pass: pass3,
        fingerprint: opts.fingerprint(input),
        at: now()
      }, opts.cause || opts.previous ? { cause: { context: opts.cause, inputAt: () => input, previous: (_a2 = opts.previous) != null ? _a2 : null } } : {}))
    };
  };
  if (!job.attempts.length) {
    const run = await runPreflight(opts.registry, input, opts.target);
    job.checks = run.checks;
    job.attempts.push({ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures });
    return run.pass ? finish(true) : { job, input, record: null };
  }
  const last = job.attempts[job.attempts.length - 1];
  const max = Math.min((_b = opts.maxRetries) != null ? _b : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  if (!last.failures.length) return finish(true);
  const n = job.attempts.length;
  if (n > max) return finish(false);
  const pick = nextDirectives(opts.registry, last.failures, n, new Set(job.tried), new Map(Object.entries(job.usedSteps)));
  if (!pick) return finish(false);
  job.tried.push(pick.key);
  for (const s of pick.steps) job.usedSteps[s.checkId] = s.step;
  const attempt = { n, at: now().toISOString(), directives: pick.directives, steps: pick.steps, failures: last.failures };
  try {
    const applied = await opts.apply(input, pick.directives, last.failures, n);
    input = applied.input;
    if (applied.unsupported.length) attempt.unsupported = applied.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
    if (opts.refresh) input = await opts.refresh(input).catch(() => input);
    const run = await runPreflight(opts.registry, input, opts.target);
    job.checks = run.checks;
    attempt.failures = run.failures;
  } catch (err) {
    attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
  }
  job.attempts.push(attempt);
  if (!attempt.failures.length) return finish(true);
  if (job.attempts.length > max) return finish(false);
  return { job, input, record: null };
}
async function preflightNow(opts) {
  var _a;
  let job = newPreflightJob(opts.itemId, { stage: opts.stage, now: (_a = opts.now) == null ? void 0 : _a.call(opts) });
  let input = opts.input;
  for (let i = 0; i <= PREFLIGHT_MAX_RETRIES + 1; i++) {
    const out = await stepPreflightJob(__spreadProps(__spreadValues({}, opts), { job, input, maxRetries: opts.retry === false ? 0 : opts.maxRetries }));
    job = out.job;
    input = out.input;
    if (out.record) return { record: out.record, input };
  }
  throw new Error("Preflight did not finish.");
}
async function announcePreflight(notify, item, e) {
  if (!(notify == null ? void 0 : notify.sink)) return;
  const body = e.event === "failed" ? renderPreflightMarkdown(e.record, { id: item.id, title: item.title, url: notify.itemUrl, brand: notify.brandLabel || notify.brand, desk: notify.desk }) : e.event === "passed" ? "Preflight passed." : "";
  try {
    await notify.sink(__spreadValues(__spreadValues({
      brand: notify.brand,
      brandLabel: notify.brandLabel,
      desk: notify.desk,
      itemId: item.id,
      itemTitle: String(item.title || item.id).replace(/\s+/g, " ").slice(0, 80),
      itemUrl: notify.itemUrl || "",
      checkIds: e.record.review.map((r) => r.checkId),
      body,
      event: e.event
    }, e.by ? { by: e.by } : {}), e.reason ? { reason: e.reason } : {}));
  } catch (err) {
    console.error("[preflight] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
  }
}
async function queuePreflightJob(store, id, opts = {}) {
  var _a;
  const loaded = await store.load(id);
  if (!loaded) return null;
  const running = readPreflightJob(loaded.job);
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  if (running && running.leaseUntil && new Date(running.leaseUntil).getTime() > now.getTime()) return running;
  const job = newPreflightJob(id, __spreadProps(__spreadValues({}, opts), { now }));
  await store.save(id, { input: loaded.input, changed: false, job });
  return job;
}
async function runPreflightJob(id, opts) {
  var _a, _b, _c;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = (_b = opts.budgetMs) != null ? _b : 2e5;
  const leaseMs = (_c = opts.leaseMs) != null ? _c : 28e4;
  let steps = 0;
  for (; ; ) {
    const loaded = await opts.store.load(id);
    if (!loaded) return { id, status: "missing", retries: 0, note: "The item is gone." };
    let job = readPreflightJob(loaded.job);
    if (!job) {
      const r = readPreflightRecord(loaded.record);
      return { id, status: r ? r.status : "idle", retries: r ? Math.max(0, r.attempts.length - 1) : 0, note: r ? `Preflight ${r.status}.` : "No preflight queued." };
    }
    const t = now().getTime();
    if (steps === 0 && job.leaseUntil && new Date(job.leaseUntil).getTime() > t) {
      return { id, status: "busy", retries: Math.max(0, job.attempts.length - 1), note: "Another worker is running this preflight." };
    }
    if (steps > 0 && t - started >= budget) {
      await opts.store.save(id, { input: loaded.input, changed: false, job: __spreadProps(__spreadValues({}, job), { status: "queued", leaseUntil: void 0 }) });
      return { id, status: "pending", retries: Math.max(0, job.attempts.length - 1), note: "Paused between retries; the next sweep resumes it." };
    }
    job = __spreadProps(__spreadValues({}, job), { status: "running", leaseUntil: new Date(t + leaseMs).toISOString() });
    await opts.store.save(id, { input: loaded.input, changed: false, job });
    const previous = opts.previous !== void 0 ? opts.previous : previousForCauses(loaded.record);
    const out = await stepPreflightJob(__spreadProps(__spreadValues({}, opts), { job, input: loaded.input, previous }));
    steps += 1;
    const changed = opts.fingerprint(out.input) !== opts.fingerprint(loaded.input);
    if (!out.record) {
      await opts.store.save(id, { input: out.input, changed, job: __spreadProps(__spreadValues({}, out.job), { leaseUntil: void 0 }) });
      continue;
    }
    const record = out.record;
    await opts.store.save(id, { input: out.input, changed, job: null, record });
    const prior = readPreflightRecord(loaded.record);
    const item = { id, title: loaded.title || id };
    if (record.status === "needs_review") {
      await announcePreflight(opts.notify, item, { event: "failed", record });
      return { id, status: "needs_review", retries: Math.max(0, record.attempts.length - 1), note: `Needs review: ${record.review.map((r) => r.checkId).join(", ")}.` };
    }
    if ((prior == null ? void 0 : prior.status) === "needs_review") await announcePreflight(opts.notify, item, { event: "passed", record: prior, reason: "Passed preflight after a change." });
    if (opts.onPassed) {
      try {
        await opts.onPassed(out.input, record);
      } catch (err) {
        console.error("[preflight] auto-proceed failed", id, err instanceof Error ? err.message.slice(0, 200) : err);
      }
    }
    return { id, status: "passed", retries: Math.max(0, record.attempts.length - 1), note: "Preflight passed." };
  }
}
function previousForCauses(raw) {
  const full = readPreflightRecord(raw);
  if (full) return full;
  const causes = raw && typeof raw === "object" ? readPreflightCauses(raw.causes) : [];
  return causes.length ? { causes } : null;
}
async function sweepPreflightJobs(ids, opts) {
  var _a, _b;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = (_b = opts.budgetMs) != null ? _b : 2e5;
  const out = [];
  for (const id of ids) {
    const left = budget - (now().getTime() - started);
    if (left <= 0) break;
    out.push(await runPreflightJob(id, __spreadProps(__spreadValues({}, opts), { budgetMs: left })));
  }
  return out;
}
function preflightSummary(record, job, fingerprint) {
  const j = readPreflightJob(job);
  const r = readPreflightRecord(record);
  if (j) return { status: j.status, at: j.startedAt, retries: Math.max(0, j.attempts.length - 1), review: [], howToPass: [] };
  if (!r) return { status: "none", retries: 0, review: [], howToPass: [] };
  const stale = Boolean(fingerprint && r.fingerprint && r.fingerprint !== fingerprint);
  return __spreadValues(__spreadValues({
    status: r.status,
    at: r.at,
    retries: Math.max(0, r.attempts.length - 1),
    review: r.review,
    howToPass: r.howToPass
  }, r.override ? { override: { by: r.override.by, at: r.override.at, reason: r.override.reason } } : {}), stale ? { stale } : {});
}
var OVERLAY_PNG_KEY = "hskrg:overlay";
var FIT_PNG_KEY = "hskrg:fit";
var PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
var crcTable = null;
function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c2 = n;
      for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
      crcTable[n] = c2 >>> 0;
    }
  }
  let c = 4294967295;
  for (const b of bytes) c = crcTable[(c ^ b) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
function isPng(buf) {
  return buf.length >= 8 && PNG_SIG.every((b, i) => buf[i] === b);
}
function latin1(text) {
  const safe = text.replace(/[^\x20-\x7e]/g, (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, "0")}`);
  return Uint8Array.from(safe, (ch) => ch.charCodeAt(0));
}
function withPngText(png, key, value) {
  if (!isPng(png)) return png;
  const ihdrLen = png[8] << 24 | png[9] << 16 | png[10] << 8 | png[11];
  const afterIhdr = 8 + 12 + ihdrLen;
  const data = new Uint8Array([...latin1(key), 0, ...latin1(value)]);
  const type = Uint8Array.from("tEXt", (c) => c.charCodeAt(0));
  const chunk = new Uint8Array(12 + data.length);
  const view = new DataView(chunk.buffer);
  view.setUint32(0, data.length);
  chunk.set(type, 4);
  chunk.set(data, 8);
  view.setUint32(8 + data.length, crc32(new Uint8Array([...type, ...data])));
  const out = new Uint8Array(png.length + chunk.length);
  out.set(png.subarray(0, afterIhdr), 0);
  out.set(chunk, afterIhdr);
  out.set(png.subarray(afterIhdr), afterIhdr + chunk.length);
  return out;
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
var STILL_CROPPED_MESSAGE = "Screenshot is cover-cropped, so part of the page is cut off at the edges. Use Refit to platform canvas (framed on the brand background, nothing cropped) or Replace image.";
var STILL_UNVERIFIED_MESSAGE = "Screenshot has no framing record, so it may be cover-cropped (cut off at the edges). Use Refit to platform canvas or Replace image.";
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
var IMAGE_PICKER_HOSTS = ["images.unsplash.com", "plus.unsplash.com", "*.canva.com", "*.r2.dev", "*.public.blob.vercel-storage.com"];
function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch (e) {
    return "";
  }
}
function hostMatches(host, pattern) {
  const p = pattern.toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  if (!p) return false;
  if (p.startsWith("*.")) return host === p.slice(2) || host.endsWith(p.slice(1));
  return host === p || host === `www.${p}` || `www.${host}` === p;
}
function imageSourceProblem(url, hosts) {
  const u = String(url || "").trim();
  if (!u) return "no image URL";
  if (u.startsWith("/") && !u.startsWith("//")) return "";
  const host = hostOf(u);
  if (!host) return `"${u.slice(0, 80)}" is not a URL`;
  if (!/^https:/i.test(u)) return `${host} is not https`;
  if ([...hosts, ...IMAGE_PICKER_HOSTS].some((h) => hostMatches(host, h))) return "";
  return `${host} is not the brand gallery, the brand's own storage or site, or a picture library`;
}
async function probeImage(url, opts = {}) {
  var _a, _b;
  const f = (_a = opts.fetch) != null ? _a : typeof fetch === "function" ? fetch : null;
  if (!f) return {};
  const abs = url.startsWith("/") && !url.startsWith("//") && opts.origin ? `${opts.origin.replace(/\/$/, "")}${url}` : url;
  if (!/^https?:\/\//i.test(abs)) return {};
  const ctl = typeof AbortController === "function" ? new AbortController() : null;
  const timer = ctl ? setTimeout(() => ctl.abort(), (_b = opts.timeoutMs) != null ? _b : 8e3) : null;
  try {
    const res = await f(abs, __spreadValues({ headers: { Range: "bytes=0-65535" }, redirect: "follow" }, ctl ? { signal: ctl.signal } : {}));
    if (!res.ok) return { status: res.status };
    const body = new Uint8Array(await res.arrayBuffer());
    const size = imageSizeFromBytes(body);
    const png = isPng(body);
    return __spreadProps(__spreadValues({
      status: res.status
    }, size ? { width: size.width, height: size.height, mime: size.mime } : {}), {
      overlay: png ? Boolean(readPngText(body, OVERLAY_PNG_KEY)) : null,
      fit: png ? readStillFit(body) : null
    });
  } catch (e) {
    return { status: 0 };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
async function probeImages(urls, opts = {}) {
  var _a, _b;
  const list = [...new Set(urls.map((u) => String(u || "").trim()).filter(Boolean))].slice(0, (_a = opts.max) != null ? _a : 12);
  const out = {};
  const queue = [...list];
  const workers = Array.from({ length: Math.min((_b = opts.concurrency) != null ? _b : 4, queue.length) }, async () => {
    while (queue.length) {
      const u = queue.shift();
      out[u] = await probeImage(u, opts);
    }
  });
  await Promise.all(workers);
  return out;
}
function markdownPictures(markdown) {
  const out = [];
  const re = /!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  let m;
  while (m = re.exec(String(markdown || ""))) out.push({ url: m[2], alt: m[1].trim() });
  return out;
}
function htmlPictures(html) {
  var _a, _b, _c;
  const out = [];
  const re = /<img\b[^>]*>/gi;
  let m;
  while (m = re.exec(String(html || ""))) {
    const tag = m[0];
    const src = ((_a = /\ssrc\s*=\s*["']([^"']+)["']/i.exec(tag)) == null ? void 0 : _a[1]) || "";
    const alt = ((_b = /\salt\s*=\s*["']([^"']*)["']/i.exec(tag)) == null ? void 0 : _b[1]) || "";
    const w = (_c = /\swidth\s*=\s*["']?(\d+)/i.exec(tag)) == null ? void 0 : _c[1];
    if (!src || w === "1") continue;
    out.push({ url: src, alt: alt.trim() });
  }
  return out;
}
var escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function setMarkdownPictureAlt(markdown, url, alt) {
  const clean = alt.replace(/[[\]\n]/g, " ").replace(/\s+/g, " ").trim();
  return String(markdown || "").replace(new RegExp(`!\\[[^\\]]*\\]\\((\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*)\\)`, "g"), (_m, rest) => `![${clean}](${rest})`);
}
function dropMarkdownPicture(markdown, url) {
  return String(markdown || "").replace(new RegExp(`[ \\t]*!\\[[^\\]]*\\]\\(\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*\\)[ \\t]*\\n?`, "g"), "").replace(/\n{3,}/g, "\n\n");
}
function setHtmlPictureAlt(html, url, alt) {
  const clean = alt.replace(/["<>]/g, "").replace(/\s+/g, " ").trim();
  return String(html || "").replace(/<img\b[^>]*>/gi, (tag) => {
    if (!new RegExp(`\\ssrc\\s*=\\s*["']${escapeRe(url)}["']`, "i").test(tag)) return tag;
    return /\salt\s*=/i.test(tag) ? tag.replace(/\salt\s*=\s*["'][^"']*["']/i, ` alt="${clean}"`) : tag.replace(/<img\b/i, `<img alt="${clean}"`);
  });
}
function dropHtmlPicture(html, url) {
  return String(html || "").replace(/<img\b[^>]*>/gi, (tag) => new RegExp(`\\ssrc\\s*=\\s*["']${escapeRe(url)}["']`, "i").test(tag) ? "" : tag);
}
function altTextFrom(...candidates) {
  for (const c of candidates) {
    const t = String(c || "").replace(/[#*_`>[\]()!]/g, " ").replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
    if (t.length >= 3) return t.length > 120 ? `${t.slice(0, 117).replace(/\s+\S*$/, "")}...` : t;
  }
  return "";
}
var pass = (reason) => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
function fold(verdicts, none, unmeasured, fail) {
  if (!verdicts.length) return pass(none);
  const bad = verdicts.filter((v) => typeof v.problem === "string" && v.problem !== "");
  if (bad.length) return __spreadValues({ pass: false }, fail(bad));
  if (verdicts.every((v) => v.problem === null || v.problem === void 0)) return skip(unmeasured);
  return pass("Passed.");
}
var joinReasons = (bad) => bad.length === 1 ? String(bad[0].problem) : bad.map((b) => `${b.subject.label}: ${b.problem}`).join(" ");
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
var appliesTo = (o) => __spreadValues({ kinds: o.kinds }, o.channels ? { channels: o.channels } : {});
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
function imageExactSizeCheck(o) {
  return {
    id: "image.exact-size",
    version: 1,
    title: "Exact image size and aspect",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.size && s.size.width > 0 && s.size.height > 0);
      const verdicts = subjects.map((s) => {
        if (!s.measured || !(s.measured.width > 0)) return { subject: s, problem: null };
        const ok = s.measured.width === s.size.width && s.measured.height === s.size.height;
        return { subject: s, problem: ok ? "" : `The ${s.label} is ${s.measured.width}x${s.measured.height}; it needs exactly ${s.size.width}x${s.size.height}.` };
      });
      return fold(verdicts, "No image here has a target size.", "Image size not measured.", (bad) => ({
        measured: bad.map((b) => `${b.subject.measured.width}x${b.subject.measured.height}`).join(", "),
        limit: bad.map((b) => `${b.subject.size.width}x${b.subject.size.height}`).join(", "),
        reason: joinReasons(bad),
        blocker: "source-material"
      }));
    },
    howToPass: "Each image is exactly the size its slot needs (for example a blog header 1200x630, LinkedIn 1200x627, Instagram 1080x1350), so nothing is stretched or cropped.",
    manualFix: "Refit the image to the slot canvas, or pick a gallery image already at that size.",
    ladder: IMAGE_SIZE_LADDER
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
function imagePreflightChecks(o) {
  return [imageCaptionCheck(o), imageFramedStillCheck(o), imageExactSizeCheck(o), imageGalleryConfirmedCheck(o)];
}
var IMAGE_CHECK_IDS = ["image.caption-required", "image.framed-still", "image.exact-size", "image.gallery-confirmed"];
function pictureSubject(pic, facts, rules) {
  var _a, _b, _c;
  const probed = Boolean(facts && facts.status && facts.status >= 200 && facts.status < 400);
  const problem = rules.hosts ? imageSourceProblem(pic.url, rules.hosts) : "";
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues({
    url: pic.url,
    label: pic.label
  }, rules.caption ? { caption: rules.caption, alt: pic.alt, overlay: (_a = facts == null ? void 0 : facts.overlay) != null ? _a : null } : {}), rules.framed ? {
    framed: true,
    stillProblem: probed ? (_c = stillFramingProblem({ aiMeta: rules.meta, imageUrl: pic.url, mark: (_b = facts == null ? void 0 : facts.fit) != null ? _b : null })) != null ? _c : "" : null
  } : {}), rules.size ? { size: rules.size, measured: probed && (facts == null ? void 0 : facts.width) && (facts == null ? void 0 : facts.height) ? { width: facts.width, height: facts.height } : null } : {}), rules.hosts ? __spreadValues({ gallery: true, confirmed: !problem }, problem ? { confirmProblem: problem } : {}) : {});
}
var TAG = /\{\{\s*([a-zA-Z0-9_.]+)\s*(?:\|\s*([^{}]*?))?\s*\}\}/g;
function excerpt(text, index, len) {
  return text.slice(Math.max(0, index - 30), index + len + 30).replace(/\s+/g, " ").trim();
}
function renderOutreachFallbacks(text) {
  return String(text || "").replace(TAG, (_m, _k, fallback) => (fallback != null ? fallback : "").trim()).replace(/[ \t]{2,}/g, " ");
}
function splitOutreachFooter(body) {
  const src = String(body || "").replace(/\r/g, "");
  const lines = src.split("\n");
  for (let i = lines.length - 1; i >= 0; i--) {
    if (/^--\s*$/.test(lines[i])) return { core: lines.slice(0, i).join("\n").trimEnd(), footer: lines.slice(i).join("\n") };
  }
  return { core: src.trimEnd(), footer: "" };
}
var CLOSING = /^(best|best regards|best wishes|all the best|regards|kind regards|warm regards|warmly|thanks|thanks again|thank you|many thanks|cheers|peace|sincerely|yours|yours truly|talk soon|take care|take care out there|respectfully|with thanks|gratefully|onward)[,!.]?$/i;
function nameLike(line) {
  const l = line.trim();
  if (!l || l.length > 40 || /[.?!:;,@\d]$/.test(l) || /https?:|@|\d{3}/.test(l)) return false;
  const words = l.replace(/^[-–—]\s*/, "").split(/\s+/);
  return words.length >= 1 && words.length <= 4 && words.every((w) => new RegExp("^\\p{Lu}[\\p{L}'\u2019.-]*$", "u").test(w));
}
function sameName(line, sender) {
  const l = line.trim().replace(/^[-–—]\s*/, "").replace(/[,.]$/, "").toLowerCase();
  const s = sender.trim().toLowerCase();
  if (!l || !s || !/^[\p{L}'’. -]+$/u.test(l)) return false;
  const first = s.split(/\s+/)[0];
  return l === s || l === first || l.length >= 3 && first.startsWith(l) || l.startsWith(`${s} `);
}
function outreachSignerName(fromName, senderCompany) {
  const n = String(fromName || "").trim();
  if (!n || n.includes("@") || /^sender$/i.test(n)) return "";
  if (senderCompany && n.toLowerCase() === String(senderCompany).trim().toLowerCase()) return "";
  return n;
}
function hasOutreachSignOff(body, opts = {}) {
  const lines = splitOutreachFooter(body).core.split("\n").map((l) => l.trim()).filter(Boolean);
  const from = Math.max(0, lines.length - 6);
  for (let i = Math.max(from, 1); i < lines.length; i++) {
    const l = lines[i];
    if (/\{\{\s*sender_name\b/i.test(l) && l.replace(TAG, "").trim().length <= 3) return true;
    if (opts.senderName && l.length <= 40 && !/[.?!:]$/.test(l) && sameName(l, opts.senderName)) return true;
    const prev = lines[i - 1] || "";
    if (CLOSING.test(prev) && nameLike(l)) return true;
    if (new RegExp("^[-\u2013\u2014]\\s*\\p{Lu}", "u").test(l) && nameLike(l)) return true;
  }
  const last = lines.length > 1 ? lines[lines.length - 1] : "";
  return nameLike(last) && last.split(/\s+/).length <= 3 && !CLOSING.test(last);
}
function addOutreachSignOff(body, opts = {}) {
  const name = String(opts.senderName || "").trim();
  const line = opts.template ? name ? `{{sender_name|${name}}}` : "{{sender_name}}" : name;
  if (!line) return null;
  const { core, footer } = splitOutreachFooter(body);
  const signed = `${core}

Best,
${line}`;
  return footer ? `${signed}

${footer}` : signed;
}
function appendOutreachSignature(body, signature) {
  var _a;
  const sig = String(signature || "").replace(/\r/g, "").trim();
  const text = String(body || "").trimEnd();
  if (!sig) return String(body || "");
  const sigLines = sig.split("\n");
  const last = ((_a = text.split("\n").pop()) == null ? void 0 : _a.trim().toLowerCase()) || "";
  if (last && sigLines[0].trim().toLowerCase() === last) {
    const rest = sigLines.slice(1).join("\n").trim();
    return rest ? `${text}
${rest}` : text;
  }
  return `${text}

${sig}`;
}
var GREETING = "(?:hi|hello|hey|dear|good morning|good afternoon|good evening)";
var FIRST_NAME_TAG = "\\{\\{\\s*first_?name\\s*(?:\\|[^{}]*)?\\}\\}";
function firstLine(body) {
  const lines = String(body || "").replace(/\r/g, "").split("\n");
  const index = lines.findIndex((l) => l.trim());
  return { index, line: index >= 0 ? lines[index].trim() : "", lines };
}
function findPlaceholderOpener(subject, body, opts = {}) {
  const out = [];
  const s = String(subject || "").trim();
  const { line } = firstLine(body);
  if (/^there\s*[,:!\-–—]/i.test(line)) out.push(`The body opens with a bare "${line.slice(0, 24).trim()}": the first-name fallback with no greeting.`);
  else if (new RegExp(`^${GREETING}\\s+[,:!.]`, "i").test(line) || /^dear\s*[,:]/i.test(line)) out.push(`The greeting has no name ("${line.slice(0, 24).trim()}").`);
  else if (new RegExp(`^${GREETING}\\s+(?:first[_ ]?name|fname|name|friend|sir\\/madam|sir or madam|\\[[^\\]]*\\]|<[^>]*>)\\s*[,:!.]?\\s*$`, "i").test(line)) out.push(`The greeting is a placeholder ("${line.slice(0, 30).trim()}").`);
  else if (opts.requireFirstName && new RegExp(`^${GREETING}\\s+there\\b`, "i").test(line)) out.push(`The greeting is "${line.slice(0, 20).trim()}" but this brand greets by first name or with no name at all.`);
  if (/^there\s*[,:!\-–—]/i.test(s)) out.push(`The subject starts with the first-name fallback ("${s.slice(0, 40)}").`);
  else if (/^[,:\-–—]/.test(s)) out.push(`The subject starts with punctuation where a name was expected ("${s.slice(0, 40)}").`);
  return out;
}
function repairPlaceholderOpener(subject, body, opts = {}) {
  let s = String(subject || "");
  const lead = new RegExp(`^\\s*(?:there|${FIRST_NAME_TAG})\\s*[,:!\\-\u2013\u2014]+\\s*`, "i");
  if (lead.test(s) || /^\s*[,:\-–—]+\s*/.test(s)) {
    s = s.replace(lead, "").replace(/^\s*[,:\-–—]+\s*/, "");
    s = s.charAt(0).toUpperCase() + s.slice(1);
  }
  const { index, line, lines } = firstLine(body);
  if (index < 0) return { subject: s, body };
  let next = line;
  const plain = opts.requireFirstName ? "Hello," : "Hi there,";
  if (new RegExp(`^${FIRST_NAME_TAG}\\s*[,:!\\-\u2013\u2014]`, "i").test(line)) next = `Hi ${line}`;
  else if (/^there\s*[,:!\-–—]/i.test(line)) next = line.replace(/^there\s*[,:!\-–—]+\s*/i, `${plain} `).trim();
  else if (new RegExp(`^${GREETING}\\s+[,:!.]`, "i").test(line) || /^dear\s*[,:]/i.test(line)) next = line.replace(new RegExp(`^(?:${GREETING})\\s*[,:!.]+\\s*`, "i"), `${plain} `).trim();
  else if (new RegExp(`^${GREETING}\\s+(?:first[_ ]?name|fname|name|friend|sir\\/madam|sir or madam|\\[[^\\]]*\\]|<[^>]*>)\\s*[,:!.]?\\s*$`, "i").test(line)) next = plain;
  else if (opts.requireFirstName && new RegExp(`^${GREETING}\\s+there\\b`, "i").test(line)) next = line.replace(new RegExp(`^${GREETING}\\s+there\\b\\s*[,:!.]?\\s*`, "i"), "Hello, ").trim();
  if (next === line) return { subject: s, body };
  const copy = [...lines];
  const m = /^((?:Hi there|Hello),)\s+(\S.*)$/.exec(next);
  copy.splice(index, 1, ...m ? [m[1], "", m[2].charAt(0).toUpperCase() + m[2].slice(1)] : [next]);
  return { subject: s, body: copy.join("\n") };
}
var OUTREACH_PLACEHOLDER_PHRASES = ["our shop line", "your company name", "company name here", "your name here", "lorem ipsum"];
var PHONE_KEY = /phone|mobile|cell|sms|tel$|_tel|number/i;
function findPlaceholderValues(text) {
  var _a;
  const src = String(text || "");
  const hits = [];
  const add = (term, from, index, len) => {
    if (!hits.some((h) => h.term === term)) hits.push({ term, excerpt: excerpt(from, index, len) });
  };
  for (const m of src.matchAll(TAG)) {
    const digits = (m[2] || "").replace(/\D/g, "").length;
    if (PHONE_KEY.test(m[1]) && digits < 7) add(m[0], src, (_a = m.index) != null ? _a : 0, m[0].length);
  }
  const shown = src.replace(TAG, (_m, _k, fallback) => (fallback != null ? fallback : "").trim());
  for (const p of OUTREACH_PLACEHOLDER_PHRASES) {
    const at = shown.toLowerCase().indexOf(p);
    if (at >= 0) add(p, shown, at, p.length);
  }
  const patterns = [
    ["your's", /\byour['’]s\b/i],
    ["empty brackets", /\[\s*\](?!\()|\(\s*\)|\{\s*\}/],
    ["bracket placeholder", /\[[^\]\n]{1,40}\](?!\()|<\s*(?:first|last|full|company|your|name|insert)[^>\n]{0,30}>/i],
    ["undefined", new RegExp("\\bundefined\\b|\\bNaN\\b|(?<![\\w-])null(?![\\w-])")],
    ["dangling 's", /(?:^|\s)['’]s\b/]
  ];
  for (const [term, re] of patterns) {
    const m = re.exec(shown);
    if (m) add(term, shown, m.index, m[0].length);
  }
  return hits;
}
function repairPlaceholderValues(text) {
  return String(text || "").replace(/(\{\{\s*[a-zA-Z0-9_.]+\s*\|\s*)(your)(\s*\}\}['’]s)/gi, (_m, a, y, b) => `${a}${y} team${b}`).replace(/\b([Yy])our['’]s\b/g, "$1our").replace(/^(\s*(?:hi|hello|hey|dear)\s+)(?:\[\s*(?:first[ _]?name|name|fname)\s*\]|<\s*(?:first[ _]?name|name|fname)\s*>)/gim, "$1{{first_name|there}}").replace(/[ \t]*(?:\[\s*\](?!\()|\(\s*\))/g, "").replace(/[ \t]{2,}/g, " ");
}
var OUTREACH_SUBJECT_MAX = 78;
function shortenOutreachSubject(subject, max = OUTREACH_SUBJECT_MAX) {
  var _a;
  let s = String(subject || "").trim();
  for (let guard = 0; guard < 6 && renderOutreachFallbacks(s).trim().length > max; guard++) {
    let cut2 = -1;
    for (const m of s.matchAll(/\s+[\/|\-–—]\s+|[:,]\s+/g)) {
      const before = s.slice(0, m.index);
      if ((before.match(/\{\{/g) || []).length === (before.match(/\}\}/g) || []).length) cut2 = (_a = m.index) != null ? _a : -1;
    }
    if (cut2 < 12) return null;
    s = s.slice(0, cut2).trim();
  }
  return renderOutreachFallbacks(s).trim().length > max ? null : s;
}
var TRACKING = /\b(?:saw|noticed|see|seen|can see|looks like|know)\s+(?:that\s+)?you(?:['’]ve|\s+have|\s+had)?\s+(?:already\s+)?(?:checked|opened|read|clicked|viewed|looked\s+(?:at|over)|went\s+through|visited|peeked)\b/i;
function findTrackingClaims(text) {
  const src = String(text || "");
  const m = TRACKING.exec(src);
  return m ? [{ term: m[0], excerpt: excerpt(src, m.index, m[0].length) }] : [];
}
var ORG_LABELS = /* @__PURE__ */ new Set(["pto", "pta", "ptsa", "ptso", "llc", "inc", "corp", "ltd"]);
var DOUBLE_OK = /* @__PURE__ */ new Set(["that", "had", "very", "so", "no", "yes", "bye", "ha", "knock", "please", "really", "now", "blah", "is"]);
var WORD = /[\p{L}\p{N}][\p{L}\p{N}'’&]*/gu;
var ORG_TAG = /(\{\{\s*(?:company|organization|organisation|org|school|group)[a-z_]*\s*(?:\|[^{}]*)?\}\}(?:['’]s)?)([ \t]+)(PTO|PTA|PTSA|PTSO|LLC|Inc\.?|Corp\.?|Ltd\.?)(?![\p{L}\p{N}])/giu;
function wordKey(w) {
  return w.toLowerCase().replace(/['’]s$/, "");
}
function doubledPairs(line) {
  var _a, _b, _c, _d;
  const out = [];
  const words = [...line.matchAll(WORD)];
  for (let i = 1; i < words.length; i++) {
    const a = words[i - 1];
    const b = words[i];
    const between = line.slice(((_a = a.index) != null ? _a : 0) + a[0].length, (_b = b.index) != null ? _b : 0);
    if (!/^[ \t]+$/.test(between)) continue;
    const ka = wordKey(a[0]);
    const kb = wordKey(b[0]);
    if (ka.length < 2 || /^\d+$/.test(ka)) continue;
    const same = ka === kb && !DOUBLE_OK.has(ka);
    const labels = ORG_LABELS.has(ka) && ORG_LABELS.has(kb);
    if (same || labels) out.push({ index: (_c = a.index) != null ? _c : 0, end: ((_d = b.index) != null ? _d : 0) + b[0].length, first: a[0], second: b[0] });
  }
  return out;
}
function findDoubledWords(text) {
  var _a;
  const src = String(text || "");
  const hits = [];
  let offset = 0;
  for (const line of src.split("\n")) {
    for (const p of doubledPairs(line.replace(TAG, (m) => " ".repeat(m.length)))) hits.push({ term: `${p.first} ${p.second}`, excerpt: excerpt(src, offset + p.index, p.end - p.index) });
    offset += line.length + 1;
  }
  for (const m of src.matchAll(ORG_TAG)) hits.push({ term: `${m[1]} ${m[3]}`, excerpt: excerpt(src, (_a = m.index) != null ? _a : 0, m[0].length) });
  return hits;
}
function repairDoubledWords(text) {
  return String(text || "").split("\n").map((line) => {
    let out = line;
    for (let guard = 0; guard < 20; guard++) {
      const masked = out.replace(TAG, (m) => " ".repeat(m.length));
      const p = doubledPairs(masked)[0];
      if (!p) break;
      const firstEnd = p.index + p.first.length;
      out = out.slice(0, firstEnd) + out.slice(p.end);
    }
    return out;
  }).join("\n").replace(ORG_TAG, "$1");
}
function readableWritingText(text) {
  return String(text || "").replace(/<[^>]*>/g, " ").replace(/\bhttps?:\/\/[^\s<>"')\]]+/gi, " ").replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, " ").replace(/\{\{[^}]*\}\}/g, " ");
}
var BAN_EDGE = "[^\\p{L}\\p{N}]";
function banRegExp(p, global) {
  const flags = `${global ? "g" : ""}${/i/.test(p.flags || "") ? "i" : ""}u`;
  return new RegExp(`(^|${BAN_EDGE})(?:${p.source})(?=$|${BAN_EDGE})`, flags);
}
function writingBanFromPatterns(patterns) {
  const list = (patterns || []).filter((p) => p && p.term && p.source);
  const marketingBan = (text) => {
    const t = readableWritingText(text);
    const hits = [];
    const seen = /* @__PURE__ */ new Set();
    for (const p of list) {
      if (seen.has(p.term)) continue;
      const m = banRegExp(p, false).exec(t);
      if (!m) continue;
      seen.add(p.term);
      const at = m.index + m[1].length;
      hits.push({ term: p.term, excerpt: t.slice(Math.max(0, at - 30), at + m[0].length - m[1].length + 30).replace(/\s+/g, " ").trim() });
    }
    return hits;
  };
  const SKIP = /(<[^>]*>|\bhttps?:\/\/[^\s<>"')\]]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\{\{[^}]*\}\})/gi;
  const marketingBanRewrite = (text) => {
    const reword = list.filter((p) => typeof p.replace === "string");
    if (!reword.length) return String(text || "");
    return String(text || "").split(SKIP).map((part, i) => {
      if (i % 2) return part;
      let out = part;
      for (const p of reword) {
        const inner = new RegExp(`^(?:${p.source})$`, /i/.test(p.flags || "") ? "iu" : "u");
        out = out.replace(banRegExp(p, true), (whole, lead) => lead + whole.slice(lead.length).replace(inner, p.replace));
      }
      return out;
    }).join("").replace(/[ \t]{2,}/g, " ");
  };
  return { marketingBan, marketingBanRewrite };
}
var ESC = /[.*+?^${}()|[\]\\]/g;
function textOf(d2) {
  return [d2.subject, d2.body].filter(Boolean).join("\n");
}
function norm(s) {
  return String(s || "").replace(/\s+/g, " ").trim().toLowerCase();
}
function excerptAround(text, index, len) {
  const start = Math.max(0, index - 30);
  return text.slice(start, index + len + 30).replace(/\s+/g, " ").trim();
}
function findWritingTermHits(text, terms) {
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of terms || []) {
    const term = String(raw || "").trim();
    if (term.length < 3 || seen.has(term.toLowerCase())) continue;
    const re = new RegExp(`(^|[^\\p{L}\\p{N}-])(${term.replace(ESC, "\\$&").replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}-])`, "iu");
    const m = re.exec(text);
    if (m) {
      seen.add(term.toLowerCase());
      hits.push({ term, excerpt: excerptAround(text, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
function voiceDontTerms(donts) {
  const out = [];
  for (const d2 of donts || []) {
    for (const m of String(d2 || "").matchAll(/["“”']([^"“”']{3,40})["“”']/g)) out.push(m[1].trim());
  }
  return [...new Set(out)];
}
var PLURAL = /\b(we|we're|we've|we'll|we'd|our|ours|ourselves|us)\b/gi;
var URLISH = /\]\([^)]*\)|https?:\/\/[^\s<>"')\]]+|\b[\w.-]+@[\w.-]+\.[a-z]{2,}\b/gi;
function maskUrls(text) {
  return String(text || "").replace(URLISH, (m) => " ".repeat(m.length));
}
function findFirstPersonPlural(text) {
  var _a;
  const hits = [];
  const src = String(text || "");
  for (const m of maskUrls(src).matchAll(PLURAL)) {
    if (m[0] === "US") continue;
    hits.push({ term: m[0], excerpt: excerptAround(src, (_a = m.index) != null ? _a : 0, m[0].length) });
  }
  return hits;
}
var SINGULAR = {
  "we're": "I'm",
  "we've": "I've",
  "we'll": "I'll",
  "we'd": "I'd",
  "we are": "I am",
  "we were": "I was",
  we: "I",
  our: "my",
  ours: "mine",
  ourselves: "myself",
  us: "me"
};
function toFirstPersonSingular(text) {
  var _a;
  const src = String(text || "");
  const parts = [];
  let last = 0;
  for (const m of src.matchAll(URLISH)) {
    parts.push(singularOf(src.slice(last, m.index)), m[0]);
    last = ((_a = m.index) != null ? _a : 0) + m[0].length;
  }
  parts.push(singularOf(src.slice(last)));
  return parts.join("");
}
function singularOf(text) {
  return String(text || "").replace(/\b(we are|we were|we're|we've|we'll|we'd|we|ourselves|ours|our|us)\b/gi, (word, _g, offset, all) => {
    var _a;
    if (word === "US") return word;
    const lower = word.toLowerCase().replace(/\s+/g, " ");
    const next = (_a = SINGULAR[lower]) != null ? _a : word;
    const startOfSentence = offset === 0 || /[.!?]\s*$|\n\s*$/.test(all.slice(Math.max(0, offset - 3), offset));
    if (next.startsWith("I")) return next;
    return startOfSentence || word[0] === word[0].toUpperCase() ? next[0].toUpperCase() + next.slice(1) : next;
  });
}
var DASH = /\s*[–—]\s*/g;
function replaceWritingDashes(text) {
  return String(text || "").replace(DASH, ", ");
}
function findUnresolvedMergeTags(text) {
  return [...new Set([...String(text || "").matchAll(/\{\{\s*[^{}]{1,60}\s*\}\}|\{[a-z_]{2,40}\}/gi)].map((m) => m[0]))];
}
function fillMergeTagFallbacks(text) {
  return String(text || "").replace(/\{\{\s*[a-z_.]+\s*\|\s*([^{}]*?)\s*\}\}/gi, "$1").replace(/\{\{\s*[^{}]{1,60}\s*\}\}|\{[a-z_]{2,40}\}/gi, "").replace(/[ \t]{2,}/g, " ").replace(/ ([,.!?])/g, "$1");
}
function dropSentences(text, match) {
  return String(text || "").split("\n").map((line) => {
    if (!line.trim()) return line;
    const parts = line.split(new RegExp("(?<=[.!?])\\s+"));
    const kept = parts.filter((p) => !match(p));
    return kept.length === parts.length ? line : kept.join(" ");
  }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function writingLinks(draft) {
  const out = /* @__PURE__ */ new Set();
  for (const m of String(draft.body || "").matchAll(/https?:\/\/[^\s<>"')\]]+/gi)) out.add(m[0].replace(/[.,;:!?]+$/, ""));
  for (const m of String(draft.html || "").matchAll(/href\s*=\s*"(https?:\/\/[^"]+)"/gi)) out.add(m[1]);
  return [...out];
}
function isGoneLink(status) {
  return status === 404 || status === 410;
}
function probeable(url, skip2) {
  if (/unsubscribe|\/unsub|\/track\/|\/t\/c\/|\{\{|%7B%7B/i.test(url)) return false;
  return !skip2.some((s) => s && url.startsWith(s));
}
async function probeWritingLinks(draft, opts = {}) {
  var _a, _b, _c;
  const f = (_a = opts.fetch) != null ? _a : typeof fetch === "function" ? fetch : null;
  if (!f) return {};
  const links = writingLinks(draft).filter((u) => probeable(u, opts.skip || [])).slice(0, (_b = opts.max) != null ? _b : 15);
  const broken = [];
  const timeout = (_c = opts.timeoutMs) != null ? _c : 6e3;
  for (const url of links) {
    const go = async (method) => {
      const ctl = typeof AbortController === "function" ? new AbortController() : null;
      const timer = ctl ? setTimeout(() => ctl.abort(), timeout) : null;
      try {
        return (await f(url, __spreadValues({ method, redirect: "follow" }, ctl ? { signal: ctl.signal } : {}))).status;
      } finally {
        if (timer) clearTimeout(timer);
      }
    };
    try {
      let status = await go("HEAD");
      if (status === 405 || status === 501 || status === 400) status = await go("GET");
      if (status === 404 || status === 410 || status >= 500) broken.push({ url, status });
    } catch (err) {
      broken.push({ url, status: err instanceof Error && err.name === "AbortError" ? "timeout" : "unreachable" });
    }
  }
  return { brokenLinks: broken };
}
function writingLinkWarnings(input) {
  var _a;
  const linked = new Set(writingLinks(input.draft));
  return (((_a = input.facts) == null ? void 0 : _a.brokenLinks) || []).filter((b) => linked.has(b.url) && !isGoneLink(b.status));
}
var d = (kind, set) => ({ kind, set });
var step2 = (label, directives, blocker) => ({ label, directives, blocker });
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
var pass2 = (reason = "Passed.") => ({ pass: true, reason });
var WRITING_RECIPIENT_CHECKS = ["writing.suppression"];
function writingPreflightChecks(scope) {
  const appliesTo2 = __spreadValues({ kinds: scope.kinds }, scope.channels ? { channels: scope.channels } : {});
  return [
    {
      id: "writing.suppression",
      version: 1,
      title: "Recipient not suppressed",
      appliesTo: appliesTo2,
      run(i) {
        const r = i.recipient;
        if (!r) return { pass: true, skipped: true, reason: "No recipient at this stage." };
        if (r.suppressed) {
          const why = typeof r.suppressed === "string" ? r.suppressed : "suppressed";
          return { pass: false, measured: why, limit: "not suppressed", reason: `${r.email} is on the suppression list (${why}).`, blocker: "channel-or-brand-rule" };
        }
        if (r.consentRefusal) return { pass: false, measured: "no consent", limit: "consent on file", reason: `${r.email}: ${r.consentRefusal}`, blocker: "channel-or-brand-rule" };
        return pass2();
      },
      howToPass: "The recipient is not unsubscribed, bounced, complained or CRM-blocked, and has the consent basis this list needs.",
      manualFix: "Do not mail this address. If the suppression is wrong, the person has to opt in again.",
      ladder: [
        step2("Re-read the suppression list and CRM before deciding", [WRITING_DIRECTIVE.refreshSuppression], "channel-or-brand-rule"),
        step2("Skip this recipient and move on", [WRITING_DIRECTIVE.skipRecipient], "channel-or-brand-rule"),
        step2("Stop this recipient's sequence", [WRITING_DIRECTIVE.stopRecipient], "channel-or-brand-rule")
      ]
    },
    {
      id: "writing.unsubscribe",
      version: 1,
      title: "Unsubscribe link and header",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b;
        if (!((_a = i.compliance) == null ? void 0 : _a.requireFooter)) return pass2("Added at send.");
        const url = String(i.compliance.unsubscribeUrl || "").trim();
        if (!url) return { pass: false, measured: "none", limit: "a signed unsubscribe link", reason: "There is no unsubscribe link for this message (the unsubscribe secret is missing).", blocker: "missing-asset" };
        const inBody = i.draft.body.includes(url) || (i.draft.html || "").includes(url);
        const header = ((_b = Object.entries(i.draft.headers || {}).find(([k]) => k.toLowerCase() === "list-unsubscribe")) == null ? void 0 : _b[1]) || "";
        const missing = [!inBody && "the link in the body", !header.includes(url) && "the List-Unsubscribe header"].filter(Boolean);
        if (!missing.length) return pass2();
        return { pass: false, measured: `missing ${missing.join(" and ")}`, limit: "link in body and List-Unsubscribe header", reason: `The message is missing ${missing.join(" and ")}.`, blocker: "unknown" };
      },
      howToPass: "The body (or html) shows the signed unsubscribe link and the message carries List-Unsubscribe and List-Unsubscribe-Post (one-click).",
      manualFix: "Set the unsubscribe secret on the deploy, then send again; the desk adds the link and headers.",
      ladder: [
        step2("Append the compliance footer and the List-Unsubscribe headers in code", [WRITING_DIRECTIVE.footer, WRITING_DIRECTIVE.headers], "missing-asset"),
        step2("Rebuild the footer and headers (replace any old footer)", [WRITING_DIRECTIVE.rebuild], "missing-asset"),
        step2("Reload the unsubscribe link and settings, then rebuild", [WRITING_DIRECTIVE.refreshSettings, WRITING_DIRECTIVE.rebuild], "missing-asset")
      ]
    },
    {
      id: "writing.postal-address",
      version: 1,
      title: "Postal address in the footer",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (!((_a = i.compliance) == null ? void 0 : _a.requireFooter)) return pass2("Added at send.");
        const address = String(i.compliance.postalAddress || "").trim();
        if (!address) return { pass: false, measured: "none", limit: "a postal address", reason: "The workspace has no postal address, so the footer cannot carry one.", blocker: "missing-asset" };
        if (norm(i.draft.body).includes(norm(address)) || norm(i.draft.html || "").includes(norm(address))) return pass2();
        return { pass: false, measured: "not in the message", limit: address, reason: "The postal address is not in the message footer.", blocker: "unknown" };
      },
      howToPass: "The footer shows the sender's physical postal address (CAN-SPAM and CASL).",
      manualFix: "Enter the postal address in the desk settings, then send again.",
      ladder: [
        step2("Append the compliance footer in code", [WRITING_DIRECTIVE.footer], "missing-asset"),
        step2("Reload the postal address from the workspace settings", [WRITING_DIRECTIVE.refreshSettings], "missing-asset"),
        step2("Hold the send until the settings have a postal address", [WRITING_DIRECTIVE.holdSettings], "missing-asset")
      ]
    },
    {
      id: "writing.sender-name",
      version: 1,
      title: "Sender name",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b;
        const from = String(i.draft.fromName || ((_a = i.compliance) == null ? void 0 : _a.senderName) || "").trim();
        if (!from) return { pass: false, measured: "none", limit: "a person or brand name", reason: "The message has no sender name.", blocker: "missing-asset" };
        if (from.includes("@")) return { pass: false, measured: "an email address", limit: "a name, not an address", reason: "The sender name is an email address.", blocker: "missing-asset" };
        if (((_b = i.compliance) == null ? void 0 : _b.requireFooter) && !String(i.compliance.senderCompany || "").trim()) {
          return { pass: false, measured: "no company", limit: "sender company", reason: "The footer has no sender company name.", blocker: "missing-asset" };
        }
        return pass2();
      },
      howToPass: "The From name is a real person or brand name (not an email address), and the footer names the sending company.",
      manualFix: "Set the mailbox From name and the sender company in the desk settings.",
      ladder: [
        step2("Use the mailbox's From name", [WRITING_DIRECTIVE.refreshSender], "missing-asset"),
        step2("Use the brand's sender company as the From name", [WRITING_DIRECTIVE.senderCompany], "missing-asset"),
        step2("Hold the send until the settings have a sender", [WRITING_DIRECTIVE.holdSettings, WRITING_DIRECTIVE.refreshSender], "missing-asset")
      ]
    },
    {
      id: "writing.links",
      version: 1,
      title: "No gone links",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        const broken = (_a = i.facts) == null ? void 0 : _a.brokenLinks;
        if (!broken) return { pass: true, skipped: true, reason: "Links were not probed at this stage." };
        const linked = new Set(writingLinks(i.draft));
        const gone = broken.filter((b) => linked.has(b.url) && isGoneLink(b.status));
        if (!gone.length) {
          const warn = writingLinkWarnings(i);
          return { pass: true, measured: 0, limit: 0, reason: warn.length ? `No link is gone. ${warn.length} did not answer this time (warning only).` : "Every link answered." };
        }
        return {
          pass: false,
          measured: gone.length,
          limit: 0,
          reason: `${gone.length} link${gone.length === 1 ? " is" : "s are"} gone (404 or 410): ${gone.slice(0, 4).map((b) => `${b.url} (${b.status})`).join(", ")}.`,
          blocker: "source-material"
        };
      },
      howToPass: "No link answers 404 or 410 (the page is gone). A 5xx, a timeout or an unreachable host does not fail the check; it is a warning.",
      manualFix: "Replace each gone link with a live page, or remove it and keep the words.",
      ladder: [
        step2("Unlink the gone (404 or 410) links in code (keep the words)", [WRITING_DIRECTIVE.unlink], "source-material"),
        step2("Targeted rewrite of the sentences with gone links", [WRITING_DIRECTIVE.rewrite("links")], "source-material"),
        step2("Drop the sentences that carry a gone link", [WRITING_DIRECTIVE.drop("links")], "source-material")
      ]
    },
    {
      id: "writing.banned-terms",
      version: 1,
      title: "Brand kit banned terms and voice",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b, _c;
        const hits = findWritingTermHits(textOf(i.draft), (_a = i.brand) == null ? void 0 : _a.bannedTerms);
        if (!hits.length) return pass2(((_c = (_b = i.brand) == null ? void 0 : _b.bannedTerms) == null ? void 0 : _c.length) ? "No banned term." : "No banned terms for this brand.");
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned term${hits.length > 1 ? "s" : ""} from the brand kit: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "No word or phrase on the brand kit's banned list, its quoted voice don'ts, or the house banned phrases appears in the subject or body.",
      manualFix: "Rewrite the sentence without the term.",
      ladder: [
        step2("Drop the sentences that use a banned term (code)", [WRITING_DIRECTIVE.drop("banned-terms")], "source-material"),
        step2("Targeted rewrite of those sentences without the terms", [WRITING_DIRECTIVE.rewrite("banned-terms")], "source-material"),
        step2("Regenerate the copy with the banned list as a hard rule", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.dashes",
      version: 1,
      title: "No em or en dashes",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (((_a = i.brand) == null ? void 0 : _a.dashes) === false) return pass2("Not a rule here.");
        const n = (textOf(i.draft).match(/[–—]/g) || []).length;
        return n ? { pass: false, measured: n, limit: 0, reason: `${n} em or en dash${n === 1 ? "" : "es"} in the copy (house voice rule).`, blocker: "source-material" } : pass2();
      },
      howToPass: "The subject and body have no em (\u2014) or en (\u2013) dashes.",
      manualFix: "Use a comma or a period instead.",
      ladder: [
        step2("Replace the dashes with commas in code", [WRITING_DIRECTIVE.dashes], "source-material"),
        step2("Targeted rewrite of the sentences with dashes", [WRITING_DIRECTIVE.rewrite("dashes")], "source-material"),
        step2("Drop the sentences that still have dashes", [WRITING_DIRECTIVE.drop("dashes")], "source-material")
      ]
    },
    {
      id: "writing.marketing-ban",
      version: 1,
      title: "Banned names (marketing ban)",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (!((_a = i.brand) == null ? void 0 : _a.marketingBan)) return pass2("No ban list for this brand.");
        const hits = i.brand.marketingBan([textOf(i.draft), i.draft.html || ""].join("\n"));
        if (!hits.length) return pass2();
        return {
          pass: false,
          measured: hits.map((h) => h.term).join(", "),
          limit: "none",
          reason: `Banned name${hits.length > 1 ? "s" : ""} in the copy: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "No name on the brand's banned-name list (the brand supplies it as marketingBan; the failure reason names each hit) appears anywhere in the subject, body or links.",
      manualFix: "Rewrite the sentence without the name.",
      ladder: [
        step2("Reword the banned wording in code where the brand has a rewording, else drop those sentences (code)", [WRITING_DIRECTIVE.drop("marketing-ban")], "source-material"),
        step2("Targeted rewrite avoiding the banned names", [WRITING_DIRECTIVE.rewrite("marketing-ban")], "source-material"),
        step2("Regenerate the copy with the ban list as a hard rule", [WRITING_DIRECTIVE.regenerate, WRITING_DIRECTIVE.drop("marketing-ban")], "source-material")
      ]
    },
    {
      id: "writing.merge-tags",
      version: 1,
      title: "No unfilled merge tags",
      appliesTo: appliesTo2,
      run(i) {
        if (i.stage !== "send") return pass2("Tags are filled at send.");
        const tags = findUnresolvedMergeTags(textOf(i.draft));
        return tags.length ? { pass: false, measured: tags.join(", "), limit: "none", reason: `Unfilled merge tag${tags.length > 1 ? "s" : ""}: ${tags.join(", ")}.`, blocker: "source-material" } : pass2();
      },
      howToPass: "Every {{tag}} is filled (or has a fallback) before the message is sent.",
      manualFix: "Give the tag a fallback ({{first_name|there}}) or fill the field on the contact.",
      ladder: [
        step2("Use each tag fallback, remove bare tags (code)", [WRITING_DIRECTIVE.mergeFallbacks], "source-material"),
        step2("Targeted rewrite of the sentences with tags", [WRITING_DIRECTIVE.rewrite("merge-tags")], "source-material"),
        step2("Drop the sentences that still have tags", [WRITING_DIRECTIVE.drop("merge-tags")], "source-material")
      ]
    },
    {
      id: "writing.first-person-singular",
      version: 1,
      title: "First person singular (I, never we/our/us)",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        if (((_a = i.brand) == null ? void 0 : _a.voice) !== "i") return pass2("Not a rule here.");
        const hits = findFirstPersonPlural(textOf(i.draft));
        if (!hits.length) return pass2();
        return {
          pass: false,
          measured: [...new Set(hits.map((h) => h.term.toLowerCase()))].join(", "),
          limit: "I, my, me",
          reason: `The copy says ${hits.slice(0, 3).map((h) => `"${h.excerpt}"`).join("; ")}. It must be first person singular.`,
          blocker: "channel-or-brand-rule"
        };
      },
      howToPass: "Copy is first person singular: I, my, me. Never we, our, ours, ourselves or us.",
      manualFix: "Rewrite each we/our/us as I/my/me.",
      ladder: [
        step2("Rewrite we/our/us as I/my/me in code", [WRITING_DIRECTIVE.firstPerson], "source-material"),
        step2("Targeted rewrite of those sentences in first person singular", [WRITING_DIRECTIVE.rewrite("voice")], "source-material"),
        step2("Drop the sentences that still say we, our or us", [WRITING_DIRECTIVE.drop("voice")], "source-material")
      ]
    }
  ];
}
function shownText(i, text) {
  return i.stage === "send" ? String(text || "") : renderOutreachFallbacks(text);
}
function hitList(hits) {
  return hits.slice(0, 4).map((h) => `${h.term} ("${h.excerpt}")`).join("; ");
}
function filledMessage(d2) {
  return !/\{\{[^{}]*\}\}/.test(`${d2.subject}
${d2.body}`);
}
var OUTREACH_CHECK_IDS = ["writing.placeholder-opener", "writing.placeholder-values", "writing.tracking-claim", "writing.doubled-words", "writing.sign-off", "writing.subject-length"];
function outreachCopyChecks(scope) {
  const appliesTo2 = __spreadValues({ kinds: scope.kinds }, scope.channels ? { channels: scope.channels } : {});
  return [
    {
      id: "writing.placeholder-opener",
      version: 1,
      title: "Opens like a person wrote it",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        var _a;
        const problems = findPlaceholderOpener(shownText(i, i.draft.subject), shownText(i, i.draft.body), { requireFirstName: i.stage === "send" && Boolean((_a = i.brand) == null ? void 0 : _a.requireFirstName) });
        if (!problems.length) return pass2();
        return { pass: false, measured: problems.length, limit: 0, reason: `${problems.join(" ")}${i.stage === "send" ? "" : " This is how it reads for a contact with no first name."}`, blocker: "source-material" };
      },
      howToPass: 'With no first name on the contact, the body still opens with a full greeting ("Hi there," or "Hello,"), never a bare "there,", and the subject does not start with the name tag or its fallback.',
      manualFix: 'Start the body with "Hi {{first_name|there}}," and take the name tag off the front of the subject.',
      ladder: [
        step2("Put a greeting in front of the bare fallback and take it off the front of the subject (code)", [WRITING_DIRECTIVE.opener], "source-material"),
        step2("Targeted rewrite of the greeting and the subject", [WRITING_DIRECTIVE.rewrite("opener")], "source-material"),
        step2("Regenerate the copy with an opener that needs no name", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.placeholder-values",
      version: 1,
      title: "No placeholder where a value belongs",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const src = i.stage === "send" ? splitOutreachFooter(i.draft.body).core : i.draft.body;
        const hits = findPlaceholderValues(`${i.draft.subject}
${src}`);
        if (!hits.length) return pass2();
        return { pass: false, measured: hits.map((h) => h.term).join(", "), limit: "none", reason: `A placeholder shows where a value belongs: ${hitList(hits)}.`, blocker: "source-material" };
      },
      howToPass: `Nothing reads as a blank: no fallback phrase standing in for a value ("text me at our shop line"), no "your's", no empty or [bracketed] placeholders, no leftover code words, and a phone tag has a real number as its fallback.`,
      manualFix: "Fill the field (for example the sender phone) or rewrite the sentence so it does not need the value.",
      ladder: [
        step2(`Fix "your's", a bracketed name in the greeting and empty brackets (code)`, [WRITING_DIRECTIVE.placeholderValues], "missing-asset"),
        step2("Targeted rewrite of the sentences so they do not need the missing value", [WRITING_DIRECTIVE.rewrite("placeholder-values")], "missing-asset"),
        step2("Drop the sentences that carry a placeholder (code)", [WRITING_DIRECTIVE.drop("placeholder-values")], "missing-asset")
      ]
    },
    {
      id: "writing.tracking-claim",
      version: 1,
      title: 'No "saw you opened" claims',
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const hits = findTrackingClaims(`${i.draft.subject}
${i.draft.body}`);
        if (!hits.length) return pass2();
        return { pass: false, measured: hits[0].term, limit: "none", reason: `The copy tells the reader we watched them: "${hits[0].excerpt}". Opens are not reliable and it reads as surveillance.`, blocker: "channel-or-brand-rule" };
      },
      howToPass: "The copy never says we saw the reader open, read, check or click a message.",
      manualFix: 'Delete the sentence, or say "Following up on my last note" instead.',
      ladder: [
        step2("Drop the sentence that claims an open or click (code)", [WRITING_DIRECTIVE.drop("tracking-claim")], "source-material"),
        step2("Targeted rewrite of that sentence as a plain follow-up", [WRITING_DIRECTIVE.rewrite("tracking-claim")], "source-material"),
        step2("Regenerate the copy with no tracking claim", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.doubled-words",
      version: 1,
      title: "No doubled words",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        const src = i.stage === "send" ? splitOutreachFooter(i.draft.body).core : i.draft.body;
        const hits = [...findDoubledWords(i.draft.subject), ...findDoubledWords(src)];
        if (!hits.length) return pass2();
        return { pass: false, measured: hits.map((h) => h.term).join(", "), limit: "none", reason: `A word or organization label is doubled: ${hitList(hits)}.`, blocker: "source-material" };
      },
      howToPass: 'No word is said twice in a row ("PTO PTO", "the the"), and no label such as PTO, PTA or LLC follows the company tag (the company name may already end in it).',
      manualFix: "Remove the repeated word, or the label after {{company}}.",
      ladder: [
        step2("Remove the repeated word or the label after the company tag (code)", [WRITING_DIRECTIVE.doubledWords], "source-material"),
        step2("Targeted rewrite of the line with the repeat", [WRITING_DIRECTIVE.rewrite("doubled-words")], "source-material"),
        step2("Regenerate the copy with the company name used exactly as given", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    },
    {
      id: "writing.sign-off",
      version: 1,
      title: "Signed by a person",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        var _a, _b;
        const signer = outreachSignerName(i.draft.fromName || ((_a = i.compliance) == null ? void 0 : _a.senderName), (_b = i.compliance) == null ? void 0 : _b.senderCompany);
        if (hasOutreachSignOff(i.draft.body, { senderName: signer })) return pass2();
        return {
          pass: false,
          measured: "no sign-off",
          limit: "the sender's name above the footer",
          reason: i.stage === "send" ? "The message ends without a name: the last thing the reader sees before the footer is the pitch." : "This step ends without a sign-off name, and the footer added at send is only the company and address.",
          blocker: signer || i.stage !== "send" ? "source-material" : "missing-asset"
        };
      },
      howToPass: `Every step ends with a closing and the sender's name on its own line ("Best," then {{sender_name}}), above the compliance footer.`,
      manualFix: "End the step with a closing line and {{sender_name|Your name}}, and set the mailbox From name.",
      ladder: [
        step2('Add "Best," and the sender name above the footer (code)', [WRITING_DIRECTIVE.signOff], "missing-asset"),
        step2("Targeted rewrite of the ending with a closing and the sender name", [WRITING_DIRECTIVE.rewrite("sign-off")], "missing-asset"),
        step2("Regenerate the copy ending with a closing and the sender name", [WRITING_DIRECTIVE.regenerate], "missing-asset")
      ]
    },
    {
      id: "writing.subject-length",
      version: 1,
      title: "Subject fits on one line",
      group: "Copy",
      appliesTo: appliesTo2,
      run(i) {
        if (i.stage === "send") return pass2("Checked on the template; a long company name is not a fault.");
        const n = renderOutreachFallbacks(i.draft.subject).trim().length;
        if (n <= OUTREACH_SUBJECT_MAX) return pass2(n ? `${n} characters.` : "No subject: this step replies in the same thread.");
        return { pass: false, measured: n, limit: OUTREACH_SUBJECT_MAX, reason: `The subject is ${n} characters with every tag on its fallback; mail apps cut it off after about ${OUTREACH_SUBJECT_MAX}.`, blocker: "source-material" };
      },
      howToPass: `The subject is ${OUTREACH_SUBJECT_MAX} characters or fewer when every tag is on its fallback.`,
      manualFix: "Shorten the subject to one short phrase.",
      ladder: [
        step2("Cut the trailing clause of the subject (code)", [WRITING_DIRECTIVE.subjectLength], "source-material"),
        step2("Targeted rewrite of the subject as one short phrase", [WRITING_DIRECTIVE.rewrite("subject-length")], "source-material"),
        step2("Regenerate the copy with a short subject", [WRITING_DIRECTIVE.regenerate], "source-material")
      ]
    }
  ];
}
function writingPictures(draft) {
  const seen = /* @__PURE__ */ new Set();
  return [...markdownPictures(draft.body), ...htmlPictures(draft.html || "")].filter((p) => seen.has(p.url) ? false : (seen.add(p.url), true));
}
function writingImageSubjects(input) {
  if (input.stage === "send") return [];
  return writingPictures(input.draft).map(
    (p, i, all) => {
      var _a, _b, _c, _d;
      return pictureSubject(__spreadProps(__spreadValues({}, p), { label: all.length > 1 ? `picture ${i + 1}` : "picture" }), (_b = (_a = input.facts) == null ? void 0 : _a.images) == null ? void 0 : _b[p.url], {
        caption: "alt",
        framed: true,
        hosts: (_d = (_c = input.brand) == null ? void 0 : _c.imageHosts) != null ? _d : null
      });
    }
  );
}
function writingImageChecks(scope) {
  return imagePreflightChecks(__spreadProps(__spreadValues({ kinds: scope.kinds }, scope.channels ? { channels: scope.channels } : {}), { subjects: writingImageSubjects }));
}
async function probeWritingImages(draft, opts = {}) {
  const urls = writingPictures(draft).map((p) => p.url);
  return urls.length ? probeImages(urls, opts) : {};
}
function writingPreflightRegistry(scope, extra = []) {
  return createPreflightRegistry([...writingPreflightChecks(scope), ...extra]);
}
function writingPreflightFingerprint(draft) {
  return preflightHash(JSON.stringify([String(draft.subject || "").trim(), String(draft.body || "").trim(), String(draft.html || "").trim(), String(draft.fromName || "").trim()]));
}
var unsupported = (directive, reason, blocker = "missing-generator-option") => ({ directive, reason, blocker });
function dropFor(target, input) {
  var _a;
  switch (target) {
    case "links": {
      const gone = (((_a = input.facts) == null ? void 0 : _a.brokenLinks) || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      return (s) => gone.some((u) => s.includes(u));
    }
    case "banned-terms":
      return (s) => {
        var _a2;
        return findWritingTermHits(s, (_a2 = input.brand) == null ? void 0 : _a2.bannedTerms).length > 0;
      };
    case "marketing-ban":
      return (s) => {
        var _a2;
        return Boolean(((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) && input.brand.marketingBan(s).length);
      };
    case "dashes":
      return (s) => /[–—]/.test(s);
    case "merge-tags":
      return (s) => findUnresolvedMergeTags(s).length > 0;
    case "voice":
      return (s) => findFirstPersonPlural(s).length > 0;
    case "placeholder-values":
      return (s) => findPlaceholderValues(s).length > 0;
    case "tracking-claim":
      return (s) => findTrackingClaims(s).length > 0;
    default:
      return () => false;
  }
}
function withoutFooter(body, footer) {
  const f = footer.trim();
  if (!f) return body;
  const at = body.lastIndexOf(f);
  return at >= 0 ? body.slice(0, at).trimEnd() : body;
}
async function applyWritingDirectives(input, directives, failures, hooks = {}, attempt = 1) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  let next = __spreadProps(__spreadValues({}, input), { draft: __spreadProps(__spreadValues({}, input.draft), { headers: __spreadValues({}, input.draft.headers || {}) }) });
  const out = [];
  const draft = () => next.draft;
  const setBody = (body) => next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, next.draft), { body }) });
  const writer = directives.filter((x) => x.kind === "text" && (x.set.repair === "rewrite" || x.set.repair === "regenerate"));
  if (writer.length) {
    const regenerate = writer.some((x) => x.set.repair === "regenerate");
    if (!hooks.rewrite) {
      for (const x of writer) out.push(unsupported(x, "This desk has no writer hook for a rewrite, so a person has to edit the copy."));
    } else {
      const res = await hooks.rewrite({
        draft: draft(),
        mode: regenerate ? "regenerate" : "rewrite",
        targets: writer.map((x) => String(x.set.target || "copy")),
        problems: failures.map((f) => f.reason),
        attempt
      });
      if (res) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, next.draft), { subject: res.subject, body: res.body }) });
      else for (const x of writer) out.push(unsupported(x, "The writer gave nothing back.", "unknown"));
    }
  }
  for (const x of directives) {
    const set = x.set;
    if (x.kind === "text") {
      if (set.repair === "dashes") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: replaceWritingDashes(draft().subject), body: replaceWritingDashes(draft().body) }) });
      else if (set.repair === "first-person-singular") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: toFirstPersonSingular(draft().subject), body: toFirstPersonSingular(draft().body) }) });
      else if (set.repair === "merge-fallbacks") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: fillMergeTagFallbacks(draft().subject), body: fillMergeTagFallbacks(draft().body) }) });
      else if (set.repair === "opener") {
        const fixed = repairPlaceholderOpener(draft().subject, draft().body, { requireFirstName: next.stage === "send" && Boolean((_a = next.brand) == null ? void 0 : _a.requireFirstName) });
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: fixed.subject, body: fixed.body }) });
      } else if (set.repair === "placeholder-values") next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: repairPlaceholderValues(draft().subject), body: repairPlaceholderValues(draft().body) }) });
      else if (set.repair === "doubled-words") {
        const parts = next.stage === "send" ? splitOutreachFooter(draft().body) : { core: draft().body, footer: "" };
        const core = repairDoubledWords(parts.core);
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: repairDoubledWords(draft().subject), body: parts.footer ? `${core}

${parts.footer}` : core }) });
      } else if (set.repair === "subject-length") {
        const short = shortenOutreachSubject(draft().subject);
        if (short === null) out.push(unsupported(x, "No clause can be cut to make the subject fit, so a person has to shorten it.", "source-material"));
        else next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: short }) });
      } else if (set.repair === "sign-off") {
        const signer = outreachSignerName(draft().fromName || ((_b = next.compliance) == null ? void 0 : _b.senderName), (_c = next.compliance) == null ? void 0 : _c.senderCompany);
        const signed = hasOutreachSignOff(draft().body, { senderName: signer }) ? draft().body : addOutreachSignOff(draft().body, { senderName: signer, template: next.stage !== "send" && !(signer && filledMessage(draft())) });
        if (signed === null) out.push(unsupported(x, "The mailbox has no From name to sign with. Set it in the desk settings.", "missing-asset"));
        else setBody(signed);
      } else if (set.repair === "drop-sentences") {
        if (set.target === "marketing-ban" && ((_d = next.brand) == null ? void 0 : _d.marketingBanRewrite)) {
          const reword = next.brand.marketingBanRewrite;
          next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: reword(draft().subject), body: reword(draft().body) }) });
        }
        const match = dropFor(String(set.target || ""), next);
        const footer = hooks.footer && ((_e = next.compliance) == null ? void 0 : _e.requireFooter) ? hooks.footer(next).trim() : "";
        const head = footer ? withoutFooter(draft().body, footer) : draft().body;
        const kept = dropSentences(head, match);
        const min = Number((_f = next.brand) == null ? void 0 : _f.minWordsAfterDrop) || 0;
        const words = (t) => readableWritingText(t).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
        const thin = kept !== head && min > 0 && words(kept) < min;
        if (!kept.trim() && head.trim() || thin) out.push(unsupported(x, "Dropping those sentences would leave almost nothing, so a person has to rewrite it.", "source-material"));
        else setBody(footer && head !== draft().body ? `${kept}
${footer}` : kept);
        if (match(draft().subject)) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { subject: dropSentences(draft().subject, match) || draft().subject }) });
      }
    } else if (x.kind === "image") {
      const pics = writingPictures(draft());
      if (set.addCaption) {
        let body = draft().body;
        let html = draft().html;
        const alt = altTextFrom(draft().subject, draft().title);
        for (const p of pics.filter((q) => q.alt.length < 3)) {
          body = setMarkdownPictureAlt(body, p.url, alt);
          if (html !== void 0) html = setHtmlPictureAlt(html, p.url, alt);
        }
        if (alt) next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body }), html !== void 0 ? { html } : {}) });
        else out.push(unsupported(x, "There is no subject to write alt text from.", "source-material"));
      } else if (set.drop === "unconfirmed") {
        const hosts = (_g = next.brand) == null ? void 0 : _g.imageHosts;
        const bad = hosts ? pics.filter((p) => imageSourceProblem(p.url, hosts)) : [];
        let body = draft().body;
        let html = draft().html;
        for (const p of bad) {
          body = dropMarkdownPicture(body, p.url);
          if (html !== void 0) html = dropHtmlPicture(html, p.url);
        }
        next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body }), html !== void 0 ? { html } : {}) });
      } else {
        out.push(unsupported(x, "This desk has no image picker or image maker, so a person replaces the picture from the gallery."));
      }
    } else if (x.kind === "link" && set.repair === "unlink-gone") {
      const gone = (((_h = next.facts) == null ? void 0 : _h.brokenLinks) || []).filter((b) => isGoneLink(b.status)).map((b) => b.url);
      let body = draft().body;
      for (const u of gone) body = body.split(u).join("").replace(/\(\s*\)/g, "");
      let html = draft().html;
      if (html) for (const u of gone) html = html.replace(new RegExp(`<a[^>]*href="${u.replace(ESC, "\\$&")}"[^>]*>([\\s\\S]*?)</a>`, "gi"), "$1");
      next = __spreadProps(__spreadValues({}, next), { draft: __spreadValues(__spreadProps(__spreadValues({}, draft()), { body: body.replace(/[ \t]{2,}/g, " ") }), html !== void 0 ? { html } : {}) });
    } else if (x.kind === "email") {
      if (set.repair === "footer" || set.repair === "rebuild-footer") {
        if (!hooks.footer) out.push(unsupported(x, "This desk has no footer builder."));
        else {
          const footer = hooks.footer(next).trim();
          const base = set.repair === "rebuild-footer" ? withoutFooter(draft().body, footer) : draft().body;
          if (footer && !base.includes(footer)) setBody(`${base.trimEnd()}

${footer}`);
          if (set.repair === "rebuild-footer" && hooks.headers) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { headers: __spreadValues(__spreadValues({}, draft().headers || {}), hooks.headers(next)) }) });
        }
      } else if (set.repair === "unsubscribe-headers") {
        if (!hooks.headers) out.push(unsupported(x, "This desk has no List-Unsubscribe header builder."));
        else next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { headers: __spreadValues(__spreadValues({}, draft().headers || {}), hooks.headers(next)) }) });
      } else if (set.refresh === "settings" || set.refresh === "sender") {
        const got = hooks.refresh ? await hooks.refresh(set.refresh, next).catch(() => null) : null;
        if (got) next = __spreadProps(__spreadValues(__spreadValues({}, next), got), { draft: __spreadValues(__spreadValues({}, next.draft), got.draft || {}), compliance: __spreadValues(__spreadValues({}, next.compliance || {}), got.compliance || {}) });
        else out.push(unsupported(x, `Reloading the ${set.refresh} gave nothing new.`, "missing-asset"));
      } else if (set.senderFallback === "company") {
        const company = String(((_i = next.compliance) == null ? void 0 : _i.senderCompany) || "").trim();
        if (company) next = __spreadProps(__spreadValues({}, next), { draft: __spreadProps(__spreadValues({}, draft()), { fromName: company }) });
        else out.push(unsupported(x, "The workspace has no sender company either.", "missing-asset"));
      }
    } else if (x.kind === "publish") {
      if (set.refresh === "suppression") {
        const got = hooks.refresh ? await hooks.refresh("suppression", next).catch(() => null) : null;
        if (got == null ? void 0 : got.recipient) next = __spreadProps(__spreadValues({}, next), { recipient: got.recipient });
        else out.push(unsupported(x, "The suppression list still has this address.", "channel-or-brand-rule"));
      } else if (set.hold) {
        out.push(unsupported(x, "Held until the desk settings are complete; nothing in the copy can fix it.", "missing-asset"));
      } else {
        out.push(unsupported(x, "The send path skips this recipient; nothing in the copy can change that.", "channel-or-brand-rule"));
      }
    }
  }
  if (hooks.facts && JSON.stringify(writingLinks(draft())) !== JSON.stringify(writingLinks(input.draft))) {
    const facts = await hooks.facts(draft()).catch(() => null);
    if (facts) next = __spreadProps(__spreadValues({}, next), { facts });
  }
  return { input: next, unsupported: out };
}
function writingCauseInputs(input, _checkId) {
  var _a, _b, _c;
  const d2 = input.draft || { subject: "", body: "" };
  const body = String(d2.body || "");
  const subject = String(d2.subject || "");
  const text = `${subject}
${body}`;
  const tags = text.match(/\{\{\s*[a-z0-9_.]+\s*(\|[^}]*)?\}\}/gi) || [];
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  return {
    stage: input.stage,
    bodyWords: words,
    subjectChars: subject.length,
    linkCount: (body.match(/https?:\/\/[^\s)>\]]+/gi) || []).length,
    mergeTags: tags.length,
    tagsWithoutFallback: tags.filter((t) => !t.includes("|")).length,
    firstNameTag: /\{\{\s*first_name/i.test(text),
    hasHtml: Boolean(d2.html && String(d2.html).trim()),
    unsubscribeSet: Boolean((_a = input.compliance) == null ? void 0 : _a.unsubscribeUrl),
    footerRequired: ((_b = input.compliance) == null ? void 0 : _b.requireFooter) === true,
    recipientSuppressed: input.recipient ? Boolean(input.recipient.suppressed) || Boolean(input.recipient.consentRefusal) : null,
    bannedTermsSet: (((_c = input.brand) == null ? void 0 : _c.bannedTerms) || []).length
  };
}
var WRITING_JOBS_TABLE = "staff_preflight_jobs";
var WRITING_JOBS_SQL = `create table if not exists staff_preflight_jobs (
  id text primary key,
  desk text not null,
  title text not null default '',
  origin text not null default '',
  draft jsonb not null,
  job jsonb,
  record jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists staff_preflight_jobs_waiting on staff_preflight_jobs (desk, updated_at) where job is not null;`;
var readyCache = /* @__PURE__ */ new WeakMap();
async function writingJobsReady(db) {
  var _a;
  const hit = readyCache.get(db);
  if (hit && Date.now() - hit.at < 3e5) return hit.ok;
  let ok = false;
  try {
    const r = await db.query(`select to_regclass('public.${WRITING_JOBS_TABLE}') is not null as ok`);
    ok = Boolean((_a = r.rows[0]) == null ? void 0 : _a.ok);
  } catch (e) {
    ok = false;
  }
  readyCache.set(db, { at: Date.now(), ok });
  return ok;
}
function writingOrigin(draft) {
  return preflightHash(JSON.stringify([String(draft.subject || "").trim(), String(draft.body || "").trim(), String(draft.html || "").trim()]));
}
function parseJson(v) {
  if (typeof v !== "string") return v != null ? v : null;
  try {
    return JSON.parse(v);
  } catch (e) {
    return null;
  }
}
async function loadRow(db, id) {
  const r = await db.query(`select id, desk, title, origin, draft, job, record from ${WRITING_JOBS_TABLE} where id = $1`, [id]);
  const row = r.rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    desk: String(row.desk),
    title: String(row.title || ""),
    origin: String(row.origin || ""),
    draft: parseJson(row.draft),
    job: parseJson(row.job),
    record: parseJson(row.record)
  };
}
async function queueWritingJob(db, item, opts = {}) {
  var _a;
  if (!await writingJobsReady(db)) return { id: item.id, queued: false, why: "not-ready" };
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const origin = writingOrigin(item.draft);
  const prior = await loadRow(db, item.id);
  if (prior) {
    const running = readPreflightJob(prior.job);
    if (running && running.leaseUntil && new Date(running.leaseUntil).getTime() > now.getTime()) return { id: item.id, queued: false, why: "running" };
    if (running && prior.origin === origin) return { id: item.id, queued: false, why: "running" };
    const rec = readPreflightRecord(prior.record);
    if (!running && rec && prior.origin === origin) return { id: item.id, queued: false, why: rec.status === "passed" ? "same-copy-passed" : "same-copy-reviewed" };
  }
  const job = newPreflightJob(item.id, { stage: "approve", reason: opts.reason, now });
  await db.query(
    `insert into ${WRITING_JOBS_TABLE} (id, desk, title, origin, draft, job, record, updated_at)
     values ($1, $2, $3, $4, $5::jsonb, $6::jsonb, null, now())
     on conflict (id) do update set desk = excluded.desk, title = excluded.title, origin = excluded.origin,
       draft = excluded.draft, job = excluded.job,
       record = case when ${WRITING_JOBS_TABLE}.record -> 'causes' is null then null else jsonb_build_object('causes', ${WRITING_JOBS_TABLE}.record -> 'causes') end,
       updated_at = now()`,
    [item.id, item.desk, item.title.slice(0, 200), origin, JSON.stringify(item.draft), JSON.stringify(job)]
  );
  return { id: item.id, queued: true, why: "queued" };
}
async function waitingWritingJobs(db, desk, opts = {}) {
  var _a, _b;
  if (!await writingJobsReady(db)) return [];
  const now = ((_a = opts.now) != null ? _a : /* @__PURE__ */ new Date()).toISOString();
  const r = await db.query(
    `select id from ${WRITING_JOBS_TABLE}
      where desk = $1 and job is not null
        and (job->>'leaseUntil' is null or (job->>'leaseUntil')::timestamptz <= $2::timestamptz)
      order by updated_at asc limit $3`,
    [desk, now, (_b = opts.limit) != null ? _b : 50]
  );
  return r.rows.map((x) => String(x.id));
}
async function readWritingJob(db, id) {
  if (!await writingJobsReady(db)) return null;
  const row = await loadRow(db, id);
  return row ? { draft: row.draft, job: readPreflightJob(row.job), record: readPreflightRecord(row.record), origin: row.origin } : null;
}
function storeFor(db, brand) {
  return {
    load: async (id) => {
      const row = await loadRow(db, id);
      if (!row) return null;
      return {
        input: { stage: "approve", draft: row.draft, compliance: { requireFooter: false }, brand },
        job: row.job,
        record: row.record,
        title: row.title
      };
    },
    save: async (id, u) => {
      await db.query(
        `update ${WRITING_JOBS_TABLE} set draft = $2::jsonb, job = $3::jsonb, record = coalesce($4::jsonb, record), updated_at = now() where id = $1`,
        [id, JSON.stringify(u.input.draft), u.job ? JSON.stringify(u.job) : null, u.record ? JSON.stringify(u.record) : null]
      );
    }
  };
}
async function runWritingJobs(db, ids, opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  if (!ids.length || !await writingJobsReady(db)) return [];
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = (_b = opts.budgetMs) != null ? _b : 2e5;
  const hooks = __spreadValues({ rewrite: opts.rewrite }, opts.fetch ? { facts: (d2) => probeWritingLinks(d2, { fetch: opts.fetch }) } : {});
  const out = [];
  for (const id of ids) {
    const left = budget - (now().getTime() - started);
    if (left <= 0) break;
    try {
      const row = await loadRow(db, id);
      const origin = (row == null ? void 0 : row.origin) || "";
      const result = await runPreflightJob(id, {
        store: storeFor(db, opts.brand),
        registry: opts.registry,
        target: opts.target,
        apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
        fingerprint: (i) => writingPreflightFingerprint(i.draft),
        refresh: opts.fetch ? async (i) => __spreadProps(__spreadValues({}, i), { facts: await probeWritingLinks(i.draft, { fetch: opts.fetch }) }) : void 0,
        notify: typeof opts.notify === "function" ? opts.notify(id) : opts.notify,
        cause: {
          desk: (_c = opts.cause) == null ? void 0 : _c.desk,
          brand: (_d = opts.cause) == null ? void 0 : _d.brand,
          workspace: typeof ((_e = opts.cause) == null ? void 0 : _e.workspace) === "function" ? opts.cause.workspace(id) : (_f = opts.cause) == null ? void 0 : _f.workspace,
          itemId: id,
          generator: (_h = (_g = opts.cause) == null ? void 0 : _g.generator) != null ? _h : null,
          inputs: (i) => writingCauseInputs(i)
        },
        onPassed: opts.writeBack ? async (input) => {
          const wrote = await opts.writeBack(id, input.draft, origin);
          if (!wrote) console.info("[preflight] writer job passed, desk copy changed since; not written back", id);
        } : void 0,
        budgetMs: left,
        leaseMs: opts.leaseMs,
        now
      });
      out.push(result);
    } catch (err) {
      console.error("[preflight] writer job failed", id, err instanceof Error ? err.message.slice(0, 200) : err);
      out.push({ id, status: "pending", retries: 0, note: "The run errored; the next sweep tries again." });
    }
  }
  return out;
}
async function sweepWritingJobs(db, desk, opts) {
  var _a;
  const ids = await waitingWritingJobs(db, desk, { now: (_a = opts.now) == null ? void 0 : _a.call(opts) });
  return { waiting: ids.length, results: await runWritingJobs(db, ids, opts) };
}
function writingRewriteLines(req) {
  const head = req.mode === "regenerate" ? "Preflight retry: write this email again from scratch with the same purpose, and fix every problem below." : "Preflight retry: keep this email as close to the seed as you can, and change only what fixes the problems below.";
  return [
    head,
    ...req.problems.slice(0, 8).map((p) => `Problem: ${p}`),
    "Keep every {{merge_tag}} exactly as written. Never use em or en dashes. Never add a link that is not in the seed."
  ];
}
function memoryWritingJobsDb(opts = {}) {
  const rows = /* @__PURE__ */ new Map();
  let tick = 0;
  const parse = (v) => typeof v === "string" ? JSON.parse(v) : v;
  const leaseOf = (job) => job && typeof job === "object" ? job.leaseUntil : void 0;
  return {
    rows,
    async query(text, params = []) {
      var _a, _b;
      const sql = text.replace(/\s+/g, " ").trim();
      if (sql.startsWith("select to_regclass")) return { rows: [{ ok: opts.ready !== false }] };
      if (sql.startsWith("select id, desk, title, origin, draft, job, record")) {
        const r = rows.get(String(params[0]));
        return { rows: r ? [__spreadValues({}, r)] : [] };
      }
      if (sql.startsWith(`insert into ${WRITING_JOBS_TABLE}`)) {
        const [id, desk, title, origin, draft, job] = params;
        const causes = (_b = (_a = rows.get(id)) == null ? void 0 : _a.record) == null ? void 0 : _b.causes;
        rows.set(id, { id, desk, title, origin, draft: parse(draft), job: parse(job), record: causes ? { causes } : null, updated_at: ++tick });
        return { rows: [] };
      }
      if (sql.startsWith(`update ${WRITING_JOBS_TABLE} set draft`)) {
        const r = rows.get(String(params[0]));
        if (!r) return { rows: [] };
        r.draft = parse(params[1]);
        r.job = params[2] === null ? null : parse(params[2]);
        if (params[3] !== null) r.record = parse(params[3]);
        r.updated_at = ++tick;
        return { rows: [] };
      }
      if (sql.startsWith(`select id from ${WRITING_JOBS_TABLE}`)) {
        const now = Date.parse(String(params[1]));
        return {
          rows: [...rows.values()].filter((r) => r.desk === params[0] && r.job && (!leaseOf(r.job) || Date.parse(String(leaseOf(r.job))) <= now)).sort((a, b) => Number(a.updated_at) - Number(b.updated_at)).slice(0, Number(params[2]) || 50).map((r) => ({ id: r.id }))
        };
      }
      throw new Error(`memoryWritingJobsDb: unexpected statement: ${sql.slice(0, 80)}`);
    }
  };
}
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
function preflightCatalog(registry) {
  const checks = Array.isArray(registry) ? registry : registry.all();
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
    if (fresh && ran.has(e.id)) {
      rows.push(
        f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." })
      );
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
      else rows.push(f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." }));
    }
  }
  return rows;
}
function kindWords(kind) {
  return kind === "post-text" ? "text post" : kind === "brand-kit" ? "brand kit" : kind;
}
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
async function evaluatePreflightChecks(registry, input, target) {
  const out = {};
  for (const c of registry.forTarget(target.kind, target.channel)) {
    try {
      out[c.id] = await c.run(input);
    } catch (err) {
      out[c.id] = { pass: false, reason: `The check itself errored: ${String(err instanceof Error ? err.message : err).slice(0, 200)}`, blocker: "unknown" };
    }
  }
  return out;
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
function checklistReadinessProblems(checks) {
  const out = [];
  for (const c of checks) {
    const where = c.id || "(no id)";
    const title = String(c.title || "").trim();
    const how = String(c.howToPass || "").trim();
    if (!title) out.push(`${where}: no title.`);
    else if (title.length > 70) out.push(`${where}: title is ${title.length} characters (70 or fewer reads on a desk).`);
    if (how.length < 12) out.push(`${where}: howToPass is missing or too short to tell someone how to pass.`);
    if (!String(c.manualFix || "").trim()) out.push(`${where}: no manualFix.`);
    if (!preflightGroupOf(c)) out.push(`${where}: no checklist group (set group or use a known id prefix).`);
    for (const [field, text] of [["title", title], ["howToPass", how]]) {
      if (/\b[a-z]+\.[a-z]+-[a-z-]+\b/.test(text)) out.push(`${where}: ${field} names a check id; say it in plain words.`);
      if (/\b[a-z]+[A-Z][a-zA-Z]*\(|\$\{|\bundefined\b|\bnull\b/.test(text)) out.push(`${where}: ${field} has code in it; say it in plain words.`);
    }
  }
  return out;
}
function catalogRequirements(catalog, kind, channel) {
  const rows = catalog.filter((e) => catalogEntryApplies(e, kind, channel));
  return PREFLIGHT_GROUPS.flatMap((g) => rows.filter((e) => e.group === g).map((e) => ({ group: g, text: `${e.title}: ${e.howToPass}` })));
}
async function preflightFixGaps(opts) {
  var _a, _b, _c, _d, _e, _f;
  const supported = opts.supported || (() => true);
  let input = opts.input;
  const failing = async () => {
    const res = await evaluatePreflightChecks(opts.registry, input, opts.target(input));
    return Object.entries(res).filter(
      ([id, r]) => {
        var _a2, _b2;
        return !r.pass && !r.skipped && (!((_a2 = opts.only) == null ? void 0 : _a2.length) || opts.only.includes(id)) && !((_b2 = opts.skip) == null ? void 0 : _b2.includes(id));
      }
    );
  };
  let now = await failing();
  const start = new Set(now.map(([id]) => id));
  const next = /* @__PURE__ */ new Map();
  const applied = [];
  const causeAttempts = [];
  for (let round = 1; round <= ((_a = opts.rounds) != null ? _a : 3) && now.length; round++) {
    const directives = [];
    const failures = [];
    const tried = /* @__PURE__ */ new Map();
    for (const [id, r] of now) {
      const check = opts.registry.get(id);
      if (!check) continue;
      let k = (_b = next.get(id)) != null ? _b : 0;
      while (k < check.ladder.length) {
        const step3 = check.ladder[k++];
        if (step3.directives.every(supported)) {
          directives.push(...step3.directives);
          applied.push(step3.label);
          tried.set(id, `Step ${k}: ${step3.label}`);
          break;
        }
      }
      next.set(id, k);
      failures.push({ checkId: id, version: check.version, title: check.title, measured: (_c = r.measured) != null ? _c : null, limit: (_d = r.limit) != null ? _d : null, reason: r.reason, blocker: (_e = r.blocker) != null ? _e : check.ladder[0].blocker });
    }
    if (!directives.length) break;
    const out = await opts.apply(input, directives, failures, round);
    input = out.input;
    now = await failing();
    const at = (/* @__PURE__ */ new Date()).toISOString();
    const after = new Map(now);
    for (const f of failures) {
      if (!tried.has(f.checkId)) continue;
      const still2 = after.get(f.checkId);
      causeAttempts.push(__spreadValues({
        checkId: f.checkId,
        title: f.title,
        version: f.version,
        via: "fix-gaps",
        n: round,
        at,
        changed: tried.get(f.checkId),
        passed: !still2,
        failure: f
      }, still2 ? { measured: (_f = still2.measured) != null ? _f : null, reason: still2.reason } : {}));
    }
  }
  const still = new Set(now.map(([id]) => id));
  return {
    input,
    applied: [...new Set(applied)],
    fixed: [...start].filter((id) => !still.has(id)),
    remaining: now.map(([id, r]) => {
      var _a2, _b2;
      return { id, title: ((_a2 = opts.registry.get(id)) == null ? void 0 : _a2.title) || id, reason: r.reason, howToPass: ((_b2 = opts.registry.get(id)) == null ? void 0 : _b2.howToPass) || "" };
    }),
    causeAttempts
  };
}
function writingDirectiveSupported(d2, hooks = {}) {
  const s = d2.set;
  if (d2.kind === "text") return s.repair === "rewrite" || s.repair === "regenerate" ? Boolean(hooks.rewrite) : true;
  if (d2.kind === "image") return Boolean(s.addCaption || s.drop === "unconfirmed");
  if (d2.kind === "link") return s.repair === "unlink-gone";
  if (d2.kind === "email") {
    if (s.repair === "footer" || s.repair === "rebuild-footer") return Boolean(hooks.footer);
    if (s.repair === "unsubscribe-headers") return Boolean(hooks.headers);
    if (s.refresh) return Boolean(hooks.refresh);
    return s.senderFallback === "company";
  }
  return false;
}
async function writingFixGaps(opts) {
  var _a, _b;
  const hooks = opts.hooks || {};
  const out = await preflightFixGaps({
    registry: opts.registry,
    input: opts.input,
    target: () => opts.target,
    supported: (d2) => writingDirectiveSupported(d2, hooks),
    apply: (i, d2, f, n) => applyWritingDirectives(i, d2, f, hooks, n),
    only: opts.only,
    skip: ["writing.suppression"]
  });
  const before = opts.input.draft;
  const after = out.input.draft;
  const changes = {};
  for (const k of ["subject", "body", "fromName", "html"]) if (((_a = after[k]) != null ? _a : "") !== ((_b = before[k]) != null ? _b : "")) changes[k] = after[k];
  return __spreadProps(__spreadValues({}, out), { changes });
}
var AF_VIDEO_OUTPUT_SOURCE = {
  repo: "hskrg/auraflux",
  commit: "00538b30bd4befaf6b408424b4ebc2877cb14b2e"
};
var AF_EXPECTED_VERTICAL = { width: 1080, height: 1920 };
var AF_PLATFORM_UI_BOTTOM_SHARE = 0.25;
var AF_NAME_BAR_BOTTOM_SHARE = 0.05520833333333333;
var AF_NAME_BAR_MAX_SHARE = 0.07;
var AF_MAX_UPSCALE_RATIO = 1.75;
var AF_UPSCALE_SLACK = 1e-3;
var AF_AV_SYNC_TOLERANCE_SEC = 0.25;
var AF_LOUDNORM = { I: -14, TP: -1, LRA: 11 };
var AF_END_CARD_SEC = 1.5;
var AF_OUTPUT_CHECK_IDS = ["af.output.resolution", "af.output.features", "af.output.captions_safe"];
var AF_PIPELINE_CHECK_IDS = ["af.output.crop_upscale", "af.output.av_sync"];
var afResult = (id, ok, severity, message, details = {}) => ({
  id,
  ok,
  severity,
  message,
  details
});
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
  const missing = s.featuresNotApplied || [];
  return afResult(
    id,
    missing.length === 0,
    "blocker",
    missing.length ? `Ordered but not applied: ${missing.join(", ")}.` : `All ${ordered.length} ordered features applied.`,
    { ordered, applied: s.featuresApplied || [], missing }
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
var AF_VIDEO_OUTPUT_CHECKS = {
  "af.output.resolution": checkOutputResolution,
  "af.output.features": checkFeaturesDelivered,
  "af.output.captions_safe": checkCaptionsSafeZone,
  "af.output.crop_upscale": checkCropUpscale,
  "af.output.av_sync": checkAvSync
};
var OTHER_BRAND_RUN_MIN = 6;
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
function otherBrandStems(text) {
  return (String(text || "").toLowerCase().replace(/https?:\/\/\S+/g, " ").replace(/[’']s\b/g, "").match(/[\p{L}\p{N}]+/gu) || []).filter((w) => !STOP.has(w)).map((w) => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("es") && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  });
}
function otherBrandUnits(text) {
  return String(text || "").split("\n").flatMap((l) => l.split(new RegExp("(?<=[.!?\u2026])\\s+"))).map((x) => x.trim()).filter(Boolean);
}
function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function nameIn(text, name) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escape(name)}($|[^\\p{L}\\p{N}])`, "iu").test(text);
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
function findOtherBrandLines(text, others, own = {}) {
  const units = (Array.isArray(text) ? text : [text]).flatMap((t) => otherBrandUnits(t));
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
function modelQaJson(text) {
  const raw = String(text != null ? text : "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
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

// src/creative-specs.ts
var CREATIVE_OUTPUT_SAR = "1:1";
var MB = 1024 * 1024;
var GB = 1024 * MB;
var SHORT_FORM_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.34,
  left: 0.11,
  right: 0.28,
  note: "Ads-template figures (TikTok In-Feed, Meta Reels). Organic help publishes no pixels."
};
var FEED_SAFE_ZONE = { top: 0.04, bottom: 0.04, left: 0.04, right: 0.04, note: "HOUSE edge inset." };
var GBP_SQUARE_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.125,
  left: 0.04,
  right: 0.04,
  note: "HOUSE centered 4:3 box (a 1:1 to 4:3 center crop removes 12.5% top and bottom). Live crop unconfirmed."
};
var HOUSE_SHORT = { minDurationSec: 25, maxDurationSec: 62 };
var HOUSE_LONG = { minDurationSec: 55, maxDurationSec: 95 };
var VERTICAL_720_FALLBACK = { width: 720, height: 1280, note: "720x1280 OOM fallback (video/layout.ts)" };
var CREATIVE_PRESETS = [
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
function logoBox(preset, width, height, markAspect = 1) {
  const box = safeBox(preset, width, height);
  const w = Math.round(width * 0.1);
  const h = Math.round(w / Math.max(0.2, markAspect));
  const clear = Math.round(h * 0.5);
  return { x: box.x + clear, y: box.y + box.h - h - clear, w, h };
}
var ASPECT_TOLERANCE = 0.02;
function within(inner, outer) {
  return inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.w <= outer.x + outer.w && inner.y + inner.h <= outer.y + outer.h;
}
function mb(n) {
  return n >= MB ? `${Math.round(n / MB * 10) / 10} MB` : `${Math.round(n / 1024)} KB`;
}
function validateCreative(input) {
  var _a, _b, _c;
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
        errors.push({ field: "fps", code: "fps_out_of_range", message: `${preset.label} is ${media.fps} fps. Allowed is ${(_a = cap.minFps) != null ? _a : 1} to ${(_b = cap.maxFps) != null ? _b : 120} fps.` });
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
function creativeCheckMessage(check) {
  return check.errors.map((e) => e.message).join(" ");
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
async function publishCreativeProblems(post, fetchImpl = fetch) {
  const errors = [];
  const warnings = [];
  const run = async (url, kind, thumbnail = false) => {
    if (!/^https:\/\//i.test(url)) return;
    const probed = await probeRemoteMedia(url, kind, fetchImpl);
    const check = validateCreative({
      channel: post.channel,
      format: post.format,
      linkUrl: post.linkUrl,
      thumbnail,
      stage: "publish",
      media: __spreadValues({ kind, url }, probed)
    });
    if (thumbnail) warnings.push(...check.errors);
    else errors.push(...check.errors);
    warnings.push(...check.warnings);
  };
  if (post.videoUrl) await run(post.videoUrl, "video");
  for (const url of (post.imageUrls || []).slice(0, 10)) await run(url, "image");
  if (post.thumbnailUrl) await run(post.thumbnailUrl, "image", true);
  return { errors, warnings };
}
async function bufferCreativeProblem(post, fetchImpl = fetch) {
  const res = await publishCreativeProblems(
    {
      channel: post.channel,
      format: post.channel === "tiktok" ? "short" : post.channel === "instagram" && post.mediaKind === "video" ? "reel" : "feed",
      imageUrls: post.mediaKind === "image" ? [post.mediaUrl] : [],
      videoUrl: post.mediaKind === "video" ? post.mediaUrl : null
    },
    fetchImpl
  );
  return res.errors.length ? res.errors.map((e) => e.message).join(" ") : null;
}
var ASPECT_SIZES = {
  "9:16": { width: 1080, height: 1920 },
  "16:9": { width: 1920, height: 1080 },
  "1:1": { width: 1080, height: 1080 },
  "4:5": { width: 1080, height: 1350 }
};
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

// ../brand-kit/src/known.ts
var HOUSE_TONE = "Plain words. No em or en dashes. Answer first. No invented stats or offers.";
var COMPANY_BRAND_INTAKES = {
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
var LEGACY_CUSTOMER_INTAKES = {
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
function cloneIntake(known) {
  return __spreadProps(__spreadValues({}, known), { competitors: known.competitors.map((c) => __spreadValues({}, c)) });
}
function companyBrandIntake(product) {
  return cloneIntake(COMPANY_BRAND_INTAKES[product]);
}

// ../brand-kit/src/types.ts
var BRAND_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];

// src/brand-identity.ts
var norm2 = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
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
function brandProductOf(text) {
  const raw = String(text || "").toLowerCase();
  const flat = norm2(raw);
  if (!flat) return null;
  for (const p of BRAND_PRODUCTS) {
    const label = brandHost(p).split(".")[0] || "";
    const names = [p, norm2(companyBrandIntake(p).brandName), norm2(label)].filter((n) => n.length >= 3);
    if (names.some((n) => flat.includes(n))) return p;
  }
  return null;
}

// src/policy.ts
var SOCIAL_CHANNEL_RULES = {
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
function isForcedHandPostChannel(handPost, channel) {
  return handPost.includes(channel);
}
function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch (e) {
    return false;
  }
}
var YOUTUBE_TITLE_MAX = 70;
var YOUTUBE_CATEGORY_SCIENCE_TECH = "28";
function youtubeTitle(post) {
  return (post.title || "").replace(/[<>]/g, "").trim().slice(0, SOCIAL_CHANNEL_RULES.youtube.titleMax);
}
var YOUTUBE_TAG_BUDGET = 495;
function youtubeTags(tags, caption = "") {
  var _a, _b;
  const fromCaption = (_b = (_a = caption.match(/#([\p{L}\p{N}_]+)/gu)) == null ? void 0 : _a.map((tag) => tag.slice(1))) != null ? _b : [];
  const out = [];
  let total = 0;
  for (const raw of [...tags || [], ...fromCaption]) {
    let tag = String(raw || "").replace(/^#+/, "").replace(/[<>,"]/g, "").replace(/\s+/g, " ").trim();
    if (!tag || tag.includes("@")) continue;
    if (tag.length > 100) tag = tag.slice(0, 100);
    if (out.some((existing) => existing.toLowerCase() === tag.toLowerCase())) continue;
    const cost = tag.length + (tag.includes(" ") ? 2 : 0) + 1;
    if (total + cost > YOUTUBE_TAG_BUDGET) break;
    out.push(tag);
    total += cost;
    if (out.length >= 30) break;
  }
  return out;
}
function youtubeCategoryId(categoryId) {
  const id = String(categoryId || "").trim();
  return /^\d{1,2}$/.test(id) ? id : YOUTUBE_CATEGORY_SCIENCE_TECH;
}
var DANGLING_TITLE_WORD = /^(a|an|the|and|or|for|with|to|in|of|on|at|by|from|your|our|into|onto)$/i;
var PAIN_TITLE = /^(stop|tired of|are you|discover|demonstrate|showcase|educate|transform|see how|show how|difficulty|lack of|struggling|fragmented)\b/i;
var YOUTUBE_INTERNAL_PAGE_NAMES = [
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
var YOUTUBE_STAFF_NAV_SECTION_LABELS = [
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
function findYoutubeInternalPageName(text) {
  const lower = String(text || "").toLowerCase();
  const direct = YOUTUBE_INTERNAL_PAGE_NAMES.find((name) => lower.includes(name));
  if (direct) return direct;
  const hits = [];
  for (const label of YOUTUBE_STAFF_NAV_SECTION_LABELS) {
    if (label.includes(" ")) {
      if (lower.includes(label)) hits.push(label);
    } else if (new RegExp(`\\b${label}\\b`, "i").test(text)) {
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
  const text = title.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (!text) return null;
  if (text.length > YOUTUBE_TITLE_MAX) return "YouTube title is over 70 characters.";
  if (/[.?!]$/.test(text) || PAIN_TITLE.test(text)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.topic) && sameBrief(text, context.topic)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.brief) && sameBrief(text, context.brief)) return "YouTube title repeats the topic brief.";
  if (findYoutubeInternalPageName(text)) {
    return "YouTube title uses an internal page name.";
  }
  const key = normTitle(text);
  if (((context == null ? void 0 : context.queuedTitles) || []).some((other) => normTitle(other) === key)) {
    return "YouTube title duplicates another queued video.";
  }
  return null;
}
function fitYoutubeTitle(raw) {
  let text = raw.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (text.length <= YOUTUBE_TITLE_MAX) return text;
  const branded = text.match(/^(.*?)\s+\|\s+\S.*$/);
  if (branded && branded[1].length >= 12 && branded[1].length <= YOUTUBE_TITLE_MAX) return branded[1];
  for (const mark of [" | ", " With ", " for ", " in ", " and "]) {
    const at = text.lastIndexOf(mark);
    if (at >= 12) {
      const left = text.slice(0, at).trim();
      if (left.length >= 12 && left.length <= YOUTUBE_TITLE_MAX) return left;
    }
  }
  const words = text.split(" ");
  while (words.length > 3 && words.join(" ").length > YOUTUBE_TITLE_MAX) words.pop();
  while (words.length > 3 && DANGLING_TITLE_WORD.test(words[words.length - 1] || "")) words.pop();
  return words.join(" ");
}
function scriptSentences(text) {
  return text.replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").split(new RegExp("(?<=[.!?])\\s+")).map((s) => s.trim()).filter((s) => s.length > 0);
}
function stamp(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function chapterLabel(text) {
  const words = text.replace(/[<>]/g, "").split(/\s+/).filter(Boolean).slice(0, 8);
  return words.join(" ").replace(/[.!?]+$/, "").slice(0, 48).trim();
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
function chunkWords(text, n) {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < n) return [];
  const size = Math.ceil(words.length / n);
  const out = [];
  for (let i = 0; i < n; i++) {
    const slice = words.slice(i * size, (i + 1) * size);
    if (slice.length) out.push(slice.join(" "));
  }
  return out;
}
var YOUTUBE_DRAFT_MIN_WORDS = 200;
var YOUTUBE_DRAFT_TAGS = { min: 10, max: 15 };
var TAG_STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had dont don\u2019t it\u2019s that\u2019s youre you\u2019re lets let\u2019s".split(" ")
);
function youtubeTagsDraft(input) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (raw) => {
    const t = String(raw || "").replace(/^#/, "").replace(/[_]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\s+/g, " ").trim();
    const k = t.toLowerCase();
    if (!t || t.length > 30 || seen.has(k) || out.length >= YOUTUBE_DRAFT_TAGS.max) return;
    seen.add(k);
    out.push(t);
  };
  for (const k of input.keywords || []) add(k);
  for (const h of input.hashtags || []) add(h);
  if (input.brand) add(input.brand);
  const words = (String(input.text || "").toLowerCase().replace(/https?:\/\/\S+/g, " ").match(/[\p{L}\p{N}’']+/gu) || []).map((w) => w.replace(/[’']s$/, ""));
  const counts = /* @__PURE__ */ new Map();
  const bump = (k, i) => {
    const c = counts.get(k);
    if (c) c.n++;
    else counts.set(k, { n: 1, first: i });
  };
  words.forEach((w, i) => {
    const next = words[i + 1];
    if (next && !TAG_STOP.has(w) && !TAG_STOP.has(next) && w.length > 2 && next.length > 2) bump(`${w} ${next}`, i);
  });
  words.forEach((w, i) => {
    if (!TAG_STOP.has(w) && w.length > 3 && !/^\d+$/.test(w)) bump(w, i);
  });
  const ranked = [...counts.entries()].sort((a, b) => (b[0].includes(" ") ? b[1].n * 2 : b[1].n) - (a[0].includes(" ") ? a[1].n * 2 : a[1].n) || a[1].first - b[1].first);
  for (const [k, c] of ranked) {
    if (out.length >= YOUTUBE_DRAFT_TAGS.max) break;
    if (k.includes(" ") && c.n < 2) continue;
    add(k);
  }
  return out;
}
var KNOWN_FILLER_HOOKS = [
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
function youtubeBrandName(brandUrl) {
  const product = brandProductOf(brandUrl);
  return product && product !== "rcg" ? brandDisplayName(product) : "";
}
function titled(core, brand, format) {
  const clean = core.replace(/\s+/g, " ").trim();
  if (format === "short" || !brand) return fitYoutubeTitle(clean);
  const full = `${clean} | ${brand}`;
  return full.length <= YOUTUBE_TITLE_MAX ? full : fitYoutubeTitle(clean);
}
function normFiller(text) {
  return String(text || "").toLowerCase().replace(/[’']/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim();
}
function knownFillerHookIn(line) {
  const text = normFiller(line);
  if (!text) return "";
  for (const hook of KNOWN_FILLER_HOOKS) {
    const h = normFiller(hook);
    if (h && text.startsWith(h)) return hook;
  }
  return "";
}
function writerTitle(candidates, format, brand, context) {
  for (const raw of candidates) {
    const sentence = raw.replace(/#[\p{L}\p{N}_]+/gu, "").replace(/[\s.!?…]+$/u, "").trim();
    if (!sentence || knownFillerHookIn(sentence)) continue;
    const title = titled(sentence, brand, format).replace(/[\s.!?…]+$/u, "").trim();
    if (title && !youtubeTitleBlocked(title, context)) return title;
  }
  return "";
}
function draftYoutubeSeo(input) {
  const categoryId = youtubeCategoryId(input.categoryId);
  const format = input.format === "short" || input.format === "reel" ? "short" : "video";
  const topic = (input.topic || "").trim();
  const brief = (input.brief || "").trim();
  const context = {
    topic,
    brief,
    queuedTitles: input.avoidTitles
  };
  const supplied = (input.title || "").trim();
  const fitted = supplied ? fitYoutubeTitle(supplied) : "";
  const usable = Boolean(fitted) && !youtubeTitleBlocked(fitted, context) && !knownFillerHookIn(fitted);
  const hook = (input.hook || "").trim();
  const spoken = (input.voiceover || "").trim() || (input.caption || "").trim();
  const title = usable ? fitted : writerTitle([hook, ...scriptSentences(spoken).slice(0, 2)], format, youtubeBrandName(input.brandUrl), context);
  const script = (input.voiceover || input.caption || "").trim();
  const chapters = format === "short" ? null : youtubeChapterLines(script, input.durationSeconds || 0);
  const description = youtubeDescriptionDraft({
    caption: input.caption || "",
    hook,
    voiceover: input.voiceover || "",
    brandUrl: input.brandUrl,
    chapters,
    expand: format === "video",
    linkLine: input.linkLine,
    ctaLine: input.ctaLine
  });
  const tags = format === "video" ? youtubeTagsDraft({ keywords: input.keywords, hashtags: input.hashtags, text: [input.voiceover, input.caption, topic].filter(Boolean).join("\n"), brand: youtubeBrandName(input.brandUrl) }) : void 0;
  if (!title) {
    return __spreadProps(__spreadValues({
      title: "",
      description,
      categoryId
    }, tags ? { tags } : {}), {
      problem: "needs_title",
      reason: "No title could be taken from the writer hook or the voiceover (each was empty, a known filler line, or blocked by the title rules). Write a title."
    });
  }
  return __spreadValues({ title, description, categoryId }, tags ? { tags } : {});
}
function draftProseWords(text) {
  return String(text || "").split("\n").filter((l) => !/^\s*(\d{1,2}:)?\d{1,2}:\d{2}\s+\S/.test(l)).join(" ").replace(/https?:\/\/\S+/g, " ").replace(/#[\p{L}\p{N}_]+/gu, " ").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}
function expandFromVoiceover(description, voiceover) {
  if (draftProseWords(description) >= YOUTUBE_DRAFT_MIN_WORDS) return description;
  const have = description.toLowerCase().replace(/\s+/g, " ");
  const extra = scriptSentences(voiceover).filter((s) => s && !have.includes(s.toLowerCase().replace(/\s+/g, " ")));
  return extra.length ? `${description.trim()}

${extra.join(" ")}` : description;
}
function youtubeDescriptionDraft(input) {
  const brandUrl = input.linkLine === false ? "" : typeof input.linkLine === "string" ? input.linkLine.trim() : input.brandUrl.trim();
  const existing = input.caption.trim();
  const cta = input.ctaLine === false ? "" : typeof input.ctaLine === "string" ? input.ctaLine.trim() : `Get the details at ${input.brandUrl.trim()}`;
  if (!existing) {
    const opening = [];
    for (const line of [input.hook.trim(), ...scriptSentences(input.voiceover.trim())]) {
      if (opening.length >= 2) break;
      if (line && !opening.includes(line)) opening.push(line);
    }
    const parts2 = input.expand ? expandFromVoiceover(opening.join("\n"), input.voiceover).split("\n") : [...opening];
    if (brandUrl) parts2.push("", brandUrl);
    if (input.chapters) parts2.push("", ...input.chapters);
    if (cta) parts2.push("", cta);
    return parts2.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }
  const parts = [input.expand ? expandFromVoiceover(existing, input.voiceover) : existing];
  if (brandUrl && !existing.includes(brandUrl)) parts.push("", brandUrl);
  if (input.chapters && !/[0-9]+:[0-9]{2}/.test(existing)) parts.push("", ...input.chapters);
  if (cta && !existing.toLowerCase().includes(cta.toLowerCase().slice(0, 15))) parts.push("", cta);
  return parts.join("\n");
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
  var _a, _b;
  const rule = SOCIAL_CHANNEL_RULES[post.channel];
  if (!rule) return [`Unknown channel ${String(post.channel)}.`];
  const problems = [];
  const images = (_a = post.imageUrls) != null ? _a : [];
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
var DEMO_SOCIAL_WORKSPACES = ["fieldlane", "cedar-grove", "riverside", "northline"];
var UNPUBLISHED_SOCIAL_WORKSPACES = ["riverside", "northline"];
function isDemoSocialWorkspace(workspaceId) {
  const key = String(workspaceId || "").trim().toLowerCase();
  if (!key) return false;
  return DEMO_SOCIAL_WORKSPACES.includes(key) || key.startsWith("demo-") || key.startsWith("hskrg-test");
}
var SOCIAL_MAX_ATTEMPTS = 3;
var RETRY_DELAYS_MINUTES = [10, 30, 90];
function socialRetryDelayMinutes(attempts, retryable) {
  var _a;
  if (!retryable || attempts >= SOCIAL_MAX_ATTEMPTS) return null;
  return (_a = RETRY_DELAYS_MINUTES[Math.max(0, attempts - 1)]) != null ? _a : RETRY_DELAYS_MINUTES[RETRY_DELAYS_MINUTES.length - 1];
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

// src/media-conform.ts
var NEAR = 0.02;
function describeMeasured(m) {
  const sar = m.sar && Math.abs(m.sar - 1) > 1e-6 ? m.sar : 1;
  const coded = m.codedWidth && m.codedHeight ? `${m.codedWidth}x${m.codedHeight}` : `${m.width}x${m.height}`;
  if (m.kind === "image") return `${m.width}x${m.height}`;
  return sar === 1 ? `${coded} (SAR 1:1)` : `coded ${coded}, SAR ${sar.toFixed(4)}, display ${m.width}x${m.height}`;
}
function aspectLabel(w, h) {
  const g = (a, b) => b ? g(b, a % b) : a;
  const d2 = g(w, h);
  return `${w / d2}:${h / d2}`;
}
function exactSizes(t) {
  return [{ width: t.width, height: t.height }, ...t.accept || []];
}
function conformPlan(m, t, mode = "auto") {
  if (m.kind !== t.kind) {
    return { action: "reject", reason: `${t.label} needs ${t.kind === "video" ? "a video" : "an image"}.`, canCropOrPad: false };
  }
  const squarePixels = m.kind === "image" || !m.sar || Math.abs(m.sar - 1) < 1e-6;
  const codedW = m.codedWidth || m.width;
  const codedH = m.codedHeight || m.height;
  const exact = exactSizes(t).some((s) => s.width === codedW && s.height === codedH);
  if (exact && squarePixels) return { action: "keep" };
  const ratio = m.width / m.height;
  const want = t.width / t.height;
  const off = Math.abs(ratio - want) / want;
  if (off <= NEAR) {
    return { action: "scale", note: `Scaled ${describeMeasured(m)} to ${t.width}x${t.height}${squarePixels ? "" : ", SAR 1:1"}.` };
  }
  if (mode === "crop") return { action: "crop", note: `Cropped ${describeMeasured(m)} to fill ${t.width}x${t.height}.` };
  if (mode === "pad") return { action: "pad", note: `Padded ${describeMeasured(m)} to fit ${t.width}x${t.height}.` };
  return {
    action: "reject",
    reason: `${t.label} must be exactly ${t.width}x${t.height} (${aspectLabel(t.width, t.height)}, square pixels). This file is ${describeMeasured(m)}. Choose Crop to fill or Pad to fit, or upload a file at that size.`,
    canCropOrPad: true
  };
}
function ffmpegConformFilter(action, t) {
  const { width: w, height: h } = t;
  if (action === "pad") {
    return `scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`;
  }
  if (action === "crop") return `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1`;
  return `scale=${w}:${h},setsar=1`;
}
function ffmpegConformArgs(input, output, action, t) {
  return [
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    "-i",
    input,
    "-vf",
    ffmpegConformFilter(action, t),
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "20",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-movflags",
    "+faststart",
    output
  ];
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
function strictSizeProblem(measured, target) {
  if (!target) return null;
  if (exactSizes(target).some((s) => s.width === measured.width && s.height === measured.height)) return null;
  return `${target.label} must be exactly ${target.width}x${target.height}. The attached file is ${measured.width}x${measured.height}. Use Conform in Write or upload it again so Staff conforms it.`;
}
async function conformImageBytes(sharp, bytes, action, t, png = false, padColor) {
  const hex = /^#[0-9a-f]{6}$/i.test(padColor || "") ? padColor : "#000000";
  const background = { r: parseInt(hex.slice(1, 3), 16), g: parseInt(hex.slice(3, 5), 16), b: parseInt(hex.slice(5, 7), 16), alpha: 1 };
  const img = sharp(bytes, { failOn: "error" }).rotate().resize({
    width: t.width,
    height: t.height,
    // A near miss crops at most 2% rather than stretching.
    fit: action === "pad" ? "contain" : "cover",
    position: "attention",
    background
  });
  return png ? img.png().toBuffer() : img.jpeg({ quality: 90, mozjpeg: true }).toBuffer();
}
async function conformImageForChannel(input) {
  const size = imageSizeFromBytes(input.bytes);
  if (!size) return { ok: false, error: "That file is not a PNG, JPEG, WebP or GIF image.", canCropOrPad: false };
  const resolved = conformTargetFor({ channel: input.channel, format: input.format, kind: "image", linkUrl: input.linkUrl, env: input.env });
  if (!resolved.ok) return { ok: false, error: resolved.error, canCropOrPad: false };
  const target = resolved.target;
  if (!target) return { ok: true, bytes: input.bytes, mime: size.mime, width: size.width, height: size.height, note: "", target: null };
  const plan = conformPlan({ kind: "image", width: size.width, height: size.height }, target, input.mode || "auto");
  if (plan.action === "reject") return { ok: false, error: plan.reason, canCropOrPad: plan.canCropOrPad };
  if (plan.action === "keep" && (size.mime === "image/png" || size.mime === "image/jpeg")) {
    return { ok: true, bytes: input.bytes, mime: size.mime, width: size.width, height: size.height, note: "", target };
  }
  const action = plan.action === "keep" ? "scale" : plan.action;
  const png = size.mime === "image/png";
  const bytes = await conformImageBytes(input.sharp, input.bytes, action, target, png, input.padColor);
  const note = plan.action === "keep" ? `Re-encoded ${size.mime.replace("image/", "").toUpperCase()} as JPEG.` : plan.note;
  return { ok: true, bytes, mime: png ? "image/png" : "image/jpeg", width: target.width, height: target.height, note, target };
}
function captionMaxFor(channel) {
  const limits = staffNetworks(channel).map((n) => socialChannelOf(n)).filter((c) => Boolean(c)).map((c) => SOCIAL_CHANNEL_RULES[c].captionMax);
  return limits.length ? Math.min(...limits) : 0;
}
function mergedSafeZone(presets) {
  if (presets.length === 1) return presets[0].safeZone;
  const z = presets.map((p) => p.safeZone);
  return {
    top: Math.max(...z.map((s) => s.top)),
    bottom: Math.max(...z.map((s) => s.bottom)),
    left: Math.max(...z.map((s) => s.left)),
    right: Math.max(...z.map((s) => s.right)),
    note: [...new Set(z.map((s) => s.note))].join(" ")
  };
}
function staffMediaSpecs(channels, opts = {}) {
  const out = [];
  for (const c of channels) {
    for (const format of c.formats) {
      for (const kind of ["image", "video"]) {
        const resolved = conformTargetFor({ channel: c.id, format, kind, env: opts.env });
        if (!resolved.presets.length) continue;
        const base = {
          channel: c.id,
          format,
          kind,
          safeZone: mergedSafeZone(resolved.presets),
          source: [...new Set(resolved.presets.map((p) => p.source))].join(" "),
          captionMax: captionMaxFor(c.id)
        };
        if (!resolved.ok) {
          const p = resolved.presets[0];
          out.push(__spreadProps(__spreadValues({}, base), { label: resolved.presets.map((x) => x.label).join(" + "), width: p.width, height: p.height, accept: [], error: resolved.error }));
        } else if (resolved.target) {
          const t = resolved.target;
          out.push(__spreadProps(__spreadValues({}, base), { label: t.label, width: t.width, height: t.height, accept: [...t.accept || []] }));
        }
      }
    }
  }
  return out;
}
var CONFORM_PRESET_IDS = CREATIVE_PRESETS.filter((p) => p.verified !== false).map((p) => p.id);

export {
  brandDisplayName,
  brandIdentityNames,
  brandProductOf,
  SOCIAL_CHANNEL_RULES,
  isForcedHandPostChannel,
  YOUTUBE_TITLE_MAX,
  YOUTUBE_CATEGORY_SCIENCE_TECH,
  youtubeTitle,
  youtubeTags,
  youtubeCategoryId,
  YOUTUBE_INTERNAL_PAGE_NAMES,
  YOUTUBE_STAFF_NAV_SECTION_LABELS,
  findYoutubeInternalPageName,
  youtubeTitleBlocked,
  youtubeChapterLines,
  YOUTUBE_DRAFT_MIN_WORDS,
  YOUTUBE_DRAFT_TAGS,
  youtubeTagsDraft,
  KNOWN_FILLER_HOOKS,
  knownFillerHookIn,
  draftYoutubeSeo,
  youtubeSeoFromAiMeta,
  validateSocialPost,
  DEMO_SOCIAL_WORKSPACES,
  UNPUBLISHED_SOCIAL_WORKSPACES,
  isDemoSocialWorkspace,
  SOCIAL_MAX_ATTEMPTS,
  socialRetryDelayMinutes,
  withSocialUtm,
  PREFLIGHT_BLOCKER_LABEL,
  directivesKey,
  assertPreflightCheck,
  preflightSourceApplies,
  preflightSourceNotApplicableReason,
  createPreflightRegistry,
  PREFLIGHT_CAUSE_MAX,
  PREFLIGHT_CAUSE_ATTEMPTS_MAX,
  safeCauseInputs,
  safeCauseMeasured,
  preflightGeneratorKey,
  preflightCausesFromAttempts,
  mergePreflightCauses,
  appendPreflightCauseAttempts,
  readPreflightCauses,
  summarizePreflightCauses,
  formatPreflightCauseLine,
  PREFLIGHT_MAX_RETRIES,
  safePreflightText,
  runPreflight,
  nextDirectives,
  runPreflightWithRetries,
  whyFailedText,
  buildPreflightRecord,
  PREFLIGHT_OVERRIDE_REASON_MIN,
  sha256Hex,
  preflightHash,
  readPreflightRecord,
  preflightGate,
  overridePreflight,
  reviewItemLines,
  renderPreflightMarkdown,
  readPreflightJob,
  newPreflightJob,
  preflightJobWaiting,
  stepPreflightJob,
  preflightNow,
  announcePreflight,
  queuePreflightJob,
  runPreflightJob,
  previousForCauses,
  sweepPreflightJobs,
  preflightSummary,
  OVERLAY_PNG_KEY,
  FIT_PNG_KEY,
  withPngText,
  readPngText,
  readStillFit,
  isScreenshotStill,
  STILL_CROPPED_MESSAGE,
  STILL_UNVERIFIED_MESSAGE,
  stillFramingProblem,
  imageSizeFromBytes,
  galleryPickConfirmed,
  IMAGE_PICKER_HOSTS,
  imageSourceProblem,
  probeImage,
  probeImages,
  markdownPictures,
  htmlPictures,
  setMarkdownPictureAlt,
  dropMarkdownPicture,
  setHtmlPictureAlt,
  dropHtmlPicture,
  altTextFrom,
  IMAGE_DIRECTIVE,
  IMAGE_CAPTION_LADDER,
  IMAGE_FRAMED_LADDER,
  IMAGE_SIZE_LADDER,
  IMAGE_GALLERY_LADDER,
  imageCaptionCheck,
  imageFramedStillCheck,
  imageExactSizeCheck,
  imageGalleryConfirmedCheck,
  imagePreflightChecks,
  IMAGE_CHECK_IDS,
  pictureSubject,
  renderOutreachFallbacks,
  splitOutreachFooter,
  outreachSignerName,
  hasOutreachSignOff,
  addOutreachSignOff,
  appendOutreachSignature,
  findPlaceholderOpener,
  repairPlaceholderOpener,
  OUTREACH_PLACEHOLDER_PHRASES,
  findPlaceholderValues,
  repairPlaceholderValues,
  OUTREACH_SUBJECT_MAX,
  shortenOutreachSubject,
  findTrackingClaims,
  findDoubledWords,
  repairDoubledWords,
  readableWritingText,
  writingBanFromPatterns,
  findWritingTermHits,
  voiceDontTerms,
  findFirstPersonPlural,
  toFirstPersonSingular,
  replaceWritingDashes,
  findUnresolvedMergeTags,
  fillMergeTagFallbacks,
  dropSentences,
  writingLinks,
  isGoneLink,
  probeWritingLinks,
  writingLinkWarnings,
  WRITING_DIRECTIVE,
  WRITING_RECIPIENT_CHECKS,
  writingPreflightChecks,
  OUTREACH_CHECK_IDS,
  outreachCopyChecks,
  writingPictures,
  writingImageSubjects,
  writingImageChecks,
  probeWritingImages,
  writingPreflightRegistry,
  writingPreflightFingerprint,
  applyWritingDirectives,
  writingCauseInputs,
  WRITING_JOBS_TABLE,
  WRITING_JOBS_SQL,
  writingJobsReady,
  writingOrigin,
  queueWritingJob,
  waitingWritingJobs,
  readWritingJob,
  runWritingJobs,
  sweepWritingJobs,
  writingRewriteLines,
  memoryWritingJobsDb,
  PREFLIGHT_GROUPS,
  preflightGroupOf,
  preflightCatalog,
  catalogEntryApplies,
  preflightRetryHistory,
  buildPreflightChecklist,
  preflightChecklistSummary,
  groupPreflightRows,
  evaluatePreflightChecks,
  measuredVsLimit,
  checklistReadinessProblems,
  catalogRequirements,
  preflightFixGaps,
  writingDirectiveSupported,
  writingFixGaps,
  AF_VIDEO_OUTPUT_SOURCE,
  AF_EXPECTED_VERTICAL,
  AF_PLATFORM_UI_BOTTOM_SHARE,
  AF_NAME_BAR_BOTTOM_SHARE,
  AF_NAME_BAR_MAX_SHARE,
  AF_MAX_UPSCALE_RATIO,
  AF_UPSCALE_SLACK,
  AF_AV_SYNC_TOLERANCE_SEC,
  AF_LOUDNORM,
  AF_END_CARD_SEC,
  AF_OUTPUT_CHECK_IDS,
  AF_PIPELINE_CHECK_IDS,
  checkOutputResolution,
  checkFeaturesDelivered,
  checkCaptionsSafeZone,
  checkCropUpscale,
  checkAvSync,
  AF_VIDEO_OUTPUT_CHECKS,
  OTHER_BRAND_RUN_MIN,
  otherBrandStems,
  otherBrandUnits,
  unitCarriesLine,
  findOtherBrandLines,
  MODEL_QA_DEFAULT_TRIES,
  MODEL_QA_TIMEOUT_MS,
  MODEL_QA_MAX_OUTPUT_TOKENS,
  GEMINI_QA_DEFAULT_MODEL,
  modelQaResult,
  withModelQaTimeout,
  geminiQaApiKey,
  askHookCaller,
  geminiGenerateCaller,
  modelQaTries,
  runModelQaTries,
  modelQaJson,
  parseModelQaBooleans,
  coerceModelQaResult,
  modelQaCacheKey,
  createModelQaCache,
  MODEL_QA_NOT_A_FALSE_POSITIVE,
  modelQaFalsePositiveCodes,
  modelQaFalsePositiveBody,
  CREATIVE_OUTPUT_SAR,
  SHORT_FORM_SAFE_ZONE,
  FEED_SAFE_ZONE,
  GBP_SQUARE_SAFE_ZONE,
  CREATIVE_PRESETS,
  gbp4x3Enabled,
  creativePresetFor,
  safeBox,
  logoBox,
  validateCreative,
  creativeCheckMessage,
  probeRemoteMedia,
  publishCreativeProblems,
  bufferCreativeProblem,
  approveCreativeProblems,
  describeMeasured,
  conformPlan,
  ffmpegConformFilter,
  ffmpegConformArgs,
  socialChannelOf,
  staffNetworks,
  conformTargetFor,
  strictSizeProblem,
  conformImageBytes,
  conformImageForChannel,
  staffMediaSpecs,
  CONFORM_PRESET_IDS
};
