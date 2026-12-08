import {
  BANNED_MARKETING_PHRASES,
  __spreadProps,
  __spreadValues
} from "./chunk-VVXT6JYI.js";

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
function readPreflightCauses(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((c) => Boolean(c && typeof c === "object" && typeof c.checkId === "string" && Array.isArray(c.attempts)));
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
var OVERLAY_PNG_KEY = "hskrg:overlay";
var FIT_PNG_KEY = "hskrg:fit";
var PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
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
var GREETING = "(?:hi|hello|hey|dear|good morning|good afternoon|good evening)";
var FIRST_NAME_TAG = "\\{\\{\\s*first_?name\\s*(?:\\|[^{}]*)?\\}\\}";
function firstLine(body) {
  const lines = String(body || "").replace(/\r/g, "").split("\n");
  const index = lines.findIndex((l) => l.trim());
  return { index, line: index >= 0 ? lines[index].trim() : "", lines };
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
function filledMessage(d2) {
  return !/\{\{[^{}]*\}\}/.test(`${d2.subject}
${d2.body}`);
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
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);

// src/preflight-registry.ts
var NEWSLETTER_PREFLIGHT_TARGET = { kind: "newsletter", channel: "newsletter" };
var registryCache = null;
function newsletterPreflightRegistry() {
  const scope = { kinds: ["newsletter"], channels: ["newsletter"] };
  registryCache != null ? registryCache : registryCache = writingPreflightRegistry(scope, writingImageChecks(scope));
  return registryCache;
}
function banRules(input) {
  var _a;
  if (!((_a = input.banPatterns) == null ? void 0 : _a.length)) return input.marketingBan ? { marketingBan: input.marketingBan } : {};
  const fromPatterns = writingBanFromPatterns(input.banPatterns);
  const own = input.marketingBan;
  return {
    marketingBan: own ? (text) => [...own(text), ...fromPatterns.marketingBan(text)] : fromPatterns.marketingBan,
    marketingBanRewrite: fromPatterns.marketingBanRewrite
  };
}
function newsletterBrandRules(input) {
  var _a, _b, _c, _d, _e;
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues({
    bannedTerms: [.../* @__PURE__ */ new Set([...((_b = (_a = input.kit) == null ? void 0 : _a.generation) == null ? void 0 : _b.bannedTerms) || [], ...voiceDontTerms((_d = (_c = input.kit) == null ? void 0 : _c.voice) == null ? void 0 : _d.donts), ...BANNED_MARKETING_PHRASES])]
  }, input.voice ? { voice: input.voice } : {}), ((_e = input.imageHosts) == null ? void 0 : _e.length) ? { imageHosts: input.imageHosts } : {}), banRules(input)), input.minWordsAfterDrop ? { minWordsAfterDrop: input.minWordsAfterDrop } : {});
}

export {
  preflightHash,
  preflightNow,
  announcePreflight,
  probeWritingLinks,
  WRITING_RECIPIENT_CHECKS,
  probeWritingImages,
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
  writingRewriteLines,
  memoryWritingJobsDb,
  preflightCatalog,
  buildPreflightChecklist,
  evaluatePreflightChecks,
  catalogRequirements,
  writingFixGaps,
  NEWSLETTER_PREFLIGHT_TARGET,
  newsletterPreflightRegistry,
  newsletterBrandRules
};
