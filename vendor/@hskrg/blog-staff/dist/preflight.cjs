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

// src/preflight.ts
var preflight_exports = {};
__export(preflight_exports, {
  BLOG_HERO_ASPECT: () => BLOG_HERO_ASPECT,
  BLOG_IMAGE_CHECKS: () => BLOG_IMAGE_CHECKS,
  BLOG_OVERFLOW_WEEKS: () => BLOG_OVERFLOW_WEEKS,
  BLOG_POST_GENERATOR: () => BLOG_POST_GENERATOR,
  BLOG_PREFLIGHT_CHECKS: () => BLOG_PREFLIGHT_CHECKS,
  BLOG_STRICT_LIMITS: () => BLOG_STRICT_LIMITS,
  addBlogSiblingLinks: () => addBlogSiblingLinks,
  announceBlogNeedsReview: () => announceBlogNeedsReview,
  announceBlogPreflightPassed: () => announceBlogPreflightPassed,
  applyBlogDirectives: () => applyBlogDirectives,
  blogBodyLinks: () => blogBodyLinks,
  blogBrokenLinksCheck: () => blogBrokenLinksCheck,
  blogCauseContext: () => blogCauseContext,
  blogCauseInputs: () => blogCauseInputs,
  blogChecklistRows: () => blogChecklistRows,
  blogDraftGreen: () => blogDraftGreen,
  blogDuplicateTopicCheck: () => blogDuplicateTopicCheck,
  blogFirstPersonCheck: () => blogFirstPersonCheck,
  blogImageHosts: () => blogImageHosts,
  blogImageSubjects: () => blogImageSubjects,
  blogLinkWarnings: () => blogLinkWarnings,
  blogPictures: () => blogPictures,
  blogPreflightFingerprint: () => blogPreflightFingerprint,
  blogPreflightGate: () => blogPreflightGate,
  blogPreflightJobWaiting: () => blogPreflightJobWaiting,
  blogPreflightRegistry: () => blogPreflightRegistry,
  blogPreflightSummary: () => blogPreflightSummary,
  blogRepairProblems: () => blogRepairProblems,
  blogSiblingLinksCheck: () => blogSiblingLinksCheck,
  blogTitleReadsCheck: () => blogTitleReadsCheck,
  checkBlogPreflight: () => checkBlogPreflight,
  findDuplicateBlogTopic: () => findDuplicateBlogTopic,
  fitBlogSnippet: () => fitBlogSnippet,
  isDefiniteBrokenLink: () => isDefiniteBrokenLink,
  keepBlogPictures: () => keepBlogPictures,
  newBlogPreflightJob: () => newBlogPreflightJob,
  placeGreenBlogDraft: () => placeGreenBlogDraft,
  planBlogSlotSweep: () => planBlogSlotSweep,
  planGreenBlogSlot: () => planGreenBlogSlot,
  preflightBlogPost: () => preflightBlogPost,
  probeBlogFacts: () => probeBlogFacts,
  probeBlogLinks: () => probeBlogLinks,
  queueBlogPreflight: () => queueBlogPreflight,
  readBlogPreflightJob: () => readBlogPreflightJob,
  readPreflightRecord: () => readPreflightRecord,
  replaceBlogDashes: () => replaceBlogDashes,
  runBlogPreflightJob: () => runBlogPreflightJob,
  stepBlogPreflight: () => stepBlogPreflight,
  sweepBlogPreflightJobs: () => sweepBlogPreflightJobs,
  sweepGreenBlogDrafts: () => sweepGreenBlogDrafts,
  truncateAtWord: () => truncateAtWord,
  unlinkBlogUrls: () => unlinkBlogUrls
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
var escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function setMarkdownPictureAlt(markdown, url, alt) {
  const clean = alt.replace(/[[\]\n]/g, " ").replace(/\s+/g, " ").trim();
  return String(markdown || "").replace(new RegExp(`!\\[[^\\]]*\\]\\((\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*)\\)`, "g"), (_m, rest) => `![${clean}](${rest})`);
}
function dropMarkdownPicture(markdown, url) {
  return String(markdown || "").replace(new RegExp(`[ \\t]*!\\[[^\\]]*\\]\\(\\s*<?${escapeRe(url)}>?(?:\\s+"[^"]*")?\\s*\\)[ \\t]*\\n?`, "g"), "").replace(/\n{3,}/g, "\n\n");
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
function excerptAround(text, index, len) {
  const start = Math.max(0, index - 30);
  return text.slice(start, index + len + 30).replace(/\s+/g, " ").trim();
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
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);

// ../contracts/dist/chunk-ORMEWXMH.js
var __defProp2 = Object.defineProperty;
var __defProps2 = Object.defineProperties;
var __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues2 = (a, b) => {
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
var __spreadProps2 = (a, b) => __defProps2(a, __getOwnPropDescs2(b));

// ../contracts/dist/index.js
var PROGRAM_MODULE_CONTRACT_VERSION = "programs.v1";
var PROGRAM_MODULE_CAPABILITY = {
  catalog: "programs.catalog",
  rollingEnrollment: "programs.rolling_enrollment",
  expressCheckout: "programs.express_checkout",
  roster: "programs.roster"
};
var PROGRAM_MODULE_CONTRACTS = {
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
var MODULE_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MODULE_GROUPS = [
  "website",
  "portal",
  "staff",
  "commerce",
  "comms",
  "finance",
  "connect",
  "platform"
];
var PRODUCT_MODULE_IDS = [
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
var ALL = ["pavilion", "businessrocket", "auraflux"];
var PAVILION = ["pavilion"];
var PAVILION_BR = ["pavilion", "businessrocket"];
var BR = ["businessrocket"];
var AF = ["auraflux"];
var RCG = ["rcg"];
var MODULE_DEFINITIONS = [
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
function defaultSurfaces(group) {
  if (group === "website") return ["website"];
  if (group === "portal") return ["portal"];
  if (group === "connect") return ["connect"];
  if (group === "platform") return ["platform"];
  return ["staff"];
}
var MODULE_CATALOG = MODULE_DEFINITIONS.map(
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues2(__spreadValues2({
    id,
    label,
    group,
    products: [...products],
    summary,
    surfaces: surfaces ? [...surfaces] : defaultSurfaces(group)
  }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
);
var MODULE_PRESET_PAVILION_DEMO = {
  id: "pavilion-demo",
  label: "Pavilion demo",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "The Pavilion demo. Not a trial, and not a separate customer set."
};
var CUSTOMER_EXCLUDED_MODULES = ["connect.legacyCms", "platform.fleet"];
var MODULE_PRESET_PAVILION_CUSTOMER = {
  id: "pavilion-customer",
  label: "Pavilion customer",
  product: "pavilion",
  modules: MODULE_PRESET_PAVILION_DEMO.modules.filter(
    (id) => !CUSTOMER_EXCLUDED_MODULES.includes(id)
  ),
  notes: "New Pavilion customer. Everything in the demo except legacy CMS and the owner fleet console."
};
var MODULE_PRESET_DEDICATED_SCHOOL = {
  id: "dedicated-school",
  label: "Dedicated school",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("businessrocket") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("auraflux") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Video production in the member portal. Not a website builder. Not a trial."
};
var MODULE_PRESET_FLIPPA_LEAD_SITE = {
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
var MODULE_PRESET_FLIPPA_TRADES_OS = {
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
var MODULE_PRESET_FLIPPA_MEMBERSHIP = {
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
var MODULE_PRESET_FLIPPA_PROGRAMS = {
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
var MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER = {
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
var MODULE_PRESET_FLIPPA_RETAIL = {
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
var MODULE_PRESET_FLIPPA_FUNDRAISING = {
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
var MODULE_PRESET_FLIPPA_SCHOOL_FULL = {
  id: "flippa-school-full",
  label: "Flippa: School / PTO Full Stack",
  product: "pavilion",
  modules: [...MODULE_PRESET_PAVILION_CUSTOMER.modules],
  notes: "App A8. Full pavilion-customer three surfaces (no legacy CMS, no fleet). Highest Flippa ask."
};
var MODULE_PRESET_CEDAR_GROVE = {
  id: "cedar-grove",
  label: "Cedar Grove (community portal)",
  product: "pavilion",
  modules: [...MODULE_PRESET_FLIPPA_SCHOOL_FULL.modules],
  brandPackSlug: "cedar-grove",
  notes: "Clones the Cedar Grove baseline: pages, copy, role cards, and modules. Your organization name replaces Cedar Grove."
};
var MODULE_PRESET_FIELDLANE = {
  id: "fieldlane",
  label: "Fieldlane (field service)",
  product: "businessrocket",
  modules: [...MODULE_PRESET_FLIPPA_TRADES_OS.modules],
  brandPackSlug: "fieldlane",
  notes: "Clones the Fieldlane baseline: pages, copy, role cards, and modules. Your business name replaces Fieldlane."
};
var LISTING_BASELINE_PRESETS = [
  MODULE_PRESET_CEDAR_GROVE,
  MODULE_PRESET_FIELDLANE
];
var FLIPPA_MARKETPLACE_PRESETS = [
  MODULE_PRESET_FLIPPA_LEAD_SITE,
  MODULE_PRESET_FLIPPA_TRADES_OS,
  MODULE_PRESET_FLIPPA_MEMBERSHIP,
  MODULE_PRESET_FLIPPA_PROGRAMS,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
  MODULE_PRESET_FLIPPA_RETAIL,
  MODULE_PRESET_FLIPPA_FUNDRAISING,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL
];
var MODULE_PRESETS = [
  MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_AF_STARTER,
  ...FLIPPA_MARKETPLACE_PRESETS,
  ...LISTING_BASELINE_PRESETS
];
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
var BLOG_PILLARS = [
  {
    id: "strategic-leadership",
    name: "Strategic Leadership & Stack Audits",
    audience: "Board chairs, treasurers, tool consolidation",
    focus: "Tech audits, financial continuity, Square merchant setups, eliminating tool sprawl.",
    keywords: ["PTO tech stack audit", "booster club treasurer handoff", "school non-profit merchant setup"]
  },
  {
    id: "parent-experience",
    name: "Parent Experience & Conversion",
    audience: "Enrolled families, volunteer chairs",
    focus: "Reducing app fatigue, mobile checkout optimization, family portals, shift signup conversion.",
    keywords: ["school parent app fatigue", "PTO mobile volunteer signup", "family portal user experience"]
  },
  {
    id: "regional-authority",
    name: "Regional & District Authority",
    audience: "Hyper-local PTOs and regional groups",
    focus: "District-specific compliance, regional community standards, localized multi-school coordination.",
    keywords: ["Fairfax County PTO technology guidelines", "regional booster club management"]
  },
  {
    id: "tactical-how-to",
    name: "Tactical How-To & Action Checklists",
    audience: "Incoming committee chairs",
    focus: "Step-by-step administrative guides, June officer handoff workflows, roster migration.",
    keywords: ["fall PTO dues checklist", "June PTO officer handoff guide", "migrating spreadsheets to portal"]
  }
];
var BLOG_TITLE_BENEFIT_PATTERN = /\b(how|guide to|checklist|playbook|step by step|turn|turns|turning|simplify|simplifies|simplifying|streamline|streamlines|build|builds|building|grow|grows|growing|boost|boosts|fix|fixes|fixing|run|runs|running|manage|manages|managing|migrat\w+|move|moves|moving|switch|switches|get|gets|getting|start|starts|starting|stop|stops|cut|cuts|fill|fills|filling|win|wins|save|saves|saving|plan|plans|planning|launch|set up|setup|organize|organizes|recruit|recruits|keep|keeps|keeping|make|makes|making|create|creates|ditch|replace|replaces|bring|brings|sell|sells|book|books|booking|raise|raises|collect|collects|track|tracks|end|ends|eliminate|eliminates|eliminating|reduce|reduces|reducing|avoid|avoids|avoiding|without)\b/i;
function blogTitlePromisesBenefit(title) {
  return BLOG_TITLE_BENEFIT_PATTERN.test(title.trim());
}
var BLOG_TITLE_BENEFIT_VERBS = ["Simplify", "Build", "Streamline", "Migrate"];
var BRIEF_IMPERATIVES = [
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
var BRIEF_PAIN_LEADS = ["worrying", "struggling", "dealing", "inconvenient"];
var BRIEF_LEAD_RE = new RegExp(`^(?:${[...BRIEF_IMPERATIVES, ...BRIEF_PAIN_LEADS].join("|")})\\b`, "i");
var BENEFIT_VERB_RE = new RegExp(`^(?:${BLOG_TITLE_BENEFIT_VERBS.join("|")})\\b`);
var SENTENCE_BREAK_RE = /[.!?]\s+\S/;
var ABBREVIATION_RE = /\b(?:vs|etc|inc|ltd|co|no|st|mr|mrs|dr|e\.g|i\.e)\.(?=\s)/gi;
var TITLE_MINOR_WORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "but",
  "nor",
  "for",
  "of",
  "in",
  "on",
  "at",
  "to",
  "by",
  "with",
  "from",
  "as",
  "vs",
  "via",
  "per",
  "is",
  "are",
  "your",
  "you",
  "my",
  "our",
  "it",
  "its"
]);
function withoutAbbreviations(text3) {
  return text3.replace(ABBREVIATION_RE, (m) => m.replace(".", ""));
}
function tidyBlogTitle(title) {
  return title.replace(/\s+/g, " ").trim().replace(/[.\s]+$/g, "");
}
function wordsOf(title) {
  return title.split(/\s+/).filter(Boolean);
}
function inconsistentTitleCase(title) {
  const words2 = wordsOf(title).slice(1);
  const kind = (raw) => {
    const w = raw.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
    if (w.length < 2 || TITLE_MINOR_WORDS.has(w.toLowerCase())) return "skip";
    if (w === w.toUpperCase()) return "skip";
    if (/^[A-Z]/.test(w)) return "cap";
    return /^[a-z]/.test(w) ? "low" : "skip";
  };
  const kinds = words2.map(kind).filter((k) => k !== "skip");
  const firstCap = kinds.indexOf("cap");
  const lastCap = kinds.lastIndexOf("cap");
  if (firstCap === -1 || kinds.filter((k) => k === "cap").length < 3) return false;
  return kinds.slice(firstCap, lastCap + 1).includes("low");
}
function blogTitleReadsProblems(title) {
  const text3 = title.replace(/\s+/g, " ").trim();
  if (!text3) return [];
  const problems = [];
  const first = wordsOf(text3);
  if (BENEFIT_VERB_RE.test(text3) && first.length > 1) {
    const next = first[1].replace(/^[^A-Za-z]+/, "");
    if (/^[a-z]/.test(next) || BRIEF_LEAD_RE.test(next)) {
      problems.push(`"${first[0]} ${first[1]}" glues a verb onto a fragment (${/^[a-z]/.test(next) ? "a lowercase phrase" : "an imperative or pain point from a brief"})`);
    }
  }
  if (/\.$/.test(text3)) problems.push("the title ends with a period");
  if (SENTENCE_BREAK_RE.test(withoutAbbreviations(text3))) problems.push("the title has a sentence break in the middle");
  if (inconsistentTitleCase(text3)) problems.push("the title mixes Title Case and lowercase words");
  return problems;
}
function blogTitleBenefitVerb(title) {
  var _a;
  const first = title.trim().split(/\s+/)[0] || "";
  return (_a = BLOG_TITLE_BENEFIT_VERBS.find((v) => v.toLowerCase() === first.toLowerCase())) != null ? _a : null;
}
function blogTitleRepeatsVerbPattern(title, recentTitles) {
  const verb = blogTitleBenefitVerb(title);
  if (!verb) return null;
  const same = recentTitles.slice(0, 5).filter((t) => blogTitleBenefitVerb(t) === verb).length;
  return same > 1 ? verb : null;
}
var BLOG_INTERNAL_LINKS_MIN = 3;
var BLOG_INTERNAL_LINKS_SHORT_MAX = 5;
var BLOG_INTERNAL_LINKS_LONG_MAX = 8;
var BLOG_INTERNAL_LINKS_MAX = 10;
var BLOG_INTERNAL_LINKS_LONG_WORDS = 1e3;
var BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS = 2e3;
function blogInternalLinksMax(wordCount) {
  if (wordCount > BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS) return BLOG_INTERNAL_LINKS_MAX;
  if (wordCount > BLOG_INTERNAL_LINKS_LONG_WORDS) return BLOG_INTERNAL_LINKS_LONG_MAX;
  return BLOG_INTERNAL_LINKS_SHORT_MAX;
}
function blogLinkHosts(ctx) {
  const hosts = /* @__PURE__ */ new Set();
  for (const host of (ctx == null ? void 0 : ctx.siteHosts) || []) hosts.add(host.replace(/^www\./, "").toLowerCase());
  for (const url of (ctx == null ? void 0 : ctx.offerUrls) || []) {
    try {
      hosts.add(new URL(url).hostname.replace(/^www\./, "").toLowerCase());
    } catch (e) {
    }
  }
  return hosts;
}
function blogLinkPath(href, hosts) {
  if (href.startsWith("/")) return href.split(/[?#]/)[0];
  try {
    const url = new URL(href);
    if (!hosts.has(url.hostname.replace(/^www\./, "").toLowerCase())) return null;
    return url.pathname;
  } catch (e) {
    return null;
  }
}
function normalizeBlogPath(path) {
  if (!path) return path;
  const trimmed = path.split(/[?#]/)[0];
  if (trimmed.length > 1 && /\/+$/.test(trimmed)) return trimmed.replace(/\/+$/, "") || "/";
  return trimmed;
}
function blogOfferPaths(ctx) {
  const paths = [];
  for (const url of (ctx == null ? void 0 : ctx.offerUrls) || []) {
    if (url.startsWith("/")) paths.push(normalizeBlogPath(url));
    else {
      try {
        paths.push(normalizeBlogPath(new URL(url).pathname));
      } catch (e) {
      }
    }
  }
  return paths.filter(Boolean);
}
function pathMatchesOffer(path, offer) {
  const p = normalizeBlogPath(path);
  const o = normalizeBlogPath(offer);
  if (o === "/") return p === "/";
  return p === o || p.startsWith(`${o}/`);
}
function isBlogInternalTarget(href, ctx) {
  const path = blogLinkPath(href, blogLinkHosts(ctx));
  if (!path) return false;
  const normalized = normalizeBlogPath(path);
  if (normalized === "/blog" || normalized.startsWith("/blog/")) return true;
  const offers = blogOfferPaths(ctx);
  if (offers.length) return offers.some((offer) => pathMatchesOffer(normalized, offer));
  return pathMatchesOffer(normalized, "/pricing") || pathMatchesOffer(normalized, "/product") || pathMatchesOffer(normalized, "/solutions/pto-pta");
}
var STORE_KEY = /* @__PURE__ */ Symbol.for("@hskrg/contracts/client-orgs");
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
var GSC_STALE_DAYS = 4;
var GA4_STALE_DAYS = 2;
var ADS_STALE_DAYS = 2;
function def(label, unit, direction, desk, source, staleDays, window) {
  return { label, unit, direction, desk, source, staleDays, window };
}
var KPI_METRICS = {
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
var EXTRA_METRICS = {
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
var METRICS = __spreadValues2(__spreadValues2({}, KPI_METRICS), EXTRA_METRICS);
var METRIC_IDS = Object.keys(METRICS);
var BANNED_MARKETING_PHRASES = [
  "Delve",
  "Game-changer",
  "Unleash",
  "In today's fast-paced world",
  "Unlock your potential"
];
var HOUSE_STYLE_SYSTEM_LINES = [
  "Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.",
  "Never use em dashes or en dashes.",
  "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.",
  `Banned words and phrases: ${BANNED_MARKETING_PHRASES.join(", ")}, and passive academic filler.`,
  "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."
];
var BANNED_RE = new RegExp(
  `\\b(${BANNED_MARKETING_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?

Best,
{{sender_name|Rob}}`;
var AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?

Best,
{{sender_name|Rob}}`;
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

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
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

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
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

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
var AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
var OUTBOUND_COLD_STARTERS = {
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
var PAV_FU_DEFAULT = `Hi {{first_name|there}},

I know running the parent board keeps you buried, so I will keep this brief.

Did you get a chance to look over the continuity note for {{company|your school}}? It covers how files, forms, and the parent site stay with the board when officers change.

If you have 60 seconds, is that something your board would want this term? A simple yes or no is fine.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_FU_ENGAGED = `Hi {{first_name|there}},

I will keep this even shorter.

Is board continuity still on the list for {{company|your school}} this year? I can send the short playbook if that would help the officers.

A one-word reply works.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_BYE = `Hi {{first_name|there}},

I have not heard back, so I am assuming your calendar is packed or the timing is not right for {{company|your school}} right now.

I am closing this thread so I do not clutter your inbox.

If things open up later and you want to revisit how we help parent groups keep board continuity, you can reach me here.

Thanks for everything you do for the local school community.

Best,
{{sender_name|Rob}}`;
var BR_FU_DEFAULT = `Hi {{first_name|there}},

Following up on my last note. I know you're likely on a job site right now.

Business Rocket keeps dispatch, job updates and customer messages in one place, so your crew isn't chasing group texts and customers get updates without having to call.

Worth a quick look? Reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Circling back once on dispatch at {{company|your shop}}.

When job updates and customer messages live in one place, the office stops relaying texts and customers stop calling to ask where the crew is.

If that would help, reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `Hi {{first_name|there}},

I'll stop checking in for now. It sounds like the timing isn't right.

If dispatch and customer updates start piling up in group texts again, reply here and I'll send a quick walkthrough of Business Rocket.

Take care out there,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
var OUTBOUND_BRAND_SEQUENCES = {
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
var MARKETING_BRAND_ORG_IDS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MARKETING_BRAND_LABELS = {
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux",
  rcg: "RCG"
};
function scorecardClients(clients) {
  return resolveClientOrgs(clients).filter((p) => p.scorecard !== false);
}
function marketingOrgIds(clients) {
  const ids = [...MARKETING_BRAND_ORG_IDS];
  for (const p of scorecardClients(clients)) if (!ids.includes(p.id)) ids.push(p.id);
  return ids;
}
function marketingOrgLabel(orgId, clients) {
  var _a;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a.label) || orgId;
}
var MARKETING_ORG_IDS = marketingOrgIds();
var MARKETING_ORG_LABELS = __spreadValues2({}, MARKETING_BRAND_LABELS);
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
syncMarketingOrgs();
onClientOrgsChange(syncMarketingOrgs);
var ORDER_PRODUCTS = ["pavilion", "businessrocket"];
var labelPattern = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
var ORDER_BILLING_EVENTS = [
  "payment_failed",
  "payment_recovered",
  "cancelled",
  "reactivated"
];
var productSet2 = new Set(ORDER_PRODUCTS);
var eventSet = new Set(ORDER_BILLING_EVENTS);
var AF_LONG_FORM_MIN_SECONDS = 20 * 60;
var AF_TWITCH_AVG_STREAM_MIN_SECONDS = 60 * 60;
var NOVA_PROSPECT_COUNTIES = ["Loudoun", "Fairfax", "Prince William"];
var MIDATLANTIC_PROSPECT_COUNTIES = [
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
var SITE_BUILDER_LABEL = String.fromCharCode(119, 105, 120);
var PAVILION_JUNK_EMAIL = new RegExp(
  `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
  "i"
);
var NOISE_DOMAINS = [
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
var SEO_FIX_CODE_CHANGE_ISSUE_IDS = [
  "css_broken",
  "js_broken",
  "page_has_broken_resource",
  "image_broken",
  "slow_page",
  "page_5xx",
  "crawl_blocked"
];
var CODE_CHANGE_SET = new Set(SEO_FIX_CODE_CHANGE_ISSUE_IDS);
var ENTERPRISE_ROLES = Object.freeze({
  CUSTOMER: "customer",
  STAFF: "staff",
  SUPERADMIN: "superadmin"
});
var ENTERPRISE_ROLE_LEVEL = Object.freeze({
  customer: 1,
  staff: 2,
  superadmin: 3
});
var BRAND_STAFF_ALLOWLIST_SOURCE = Object.freeze({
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

// src/fixers.ts
var LINK = /(!?)\[([^\]]*)\]\(([^)\s]+)\)/g;
function blogSentenceWithLink(markdown, url) {
  for (const block of String(markdown || "").split(/\n{2,}/)) {
    if (!block.includes(`](${url})`)) continue;
    for (const s of block.split(new RegExp("(?<=[.!?])\\s+"))) if (s.includes(`](${url})`)) return s.replace(LINK, (_a, _b, text) => text).trim();
  }
  return "";
}
function escapeRe2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function blogDropCitation(markdown, url) {
  const src = String(markdown || "").split(/(\n{2,})/).map((block) => {
    if (!block.includes(`](${url})`)) return block;
    return block.split(new RegExp("(?<=[.!?])(\\s+)")).map((sent) => {
      if (!sent.includes(`](${url})`)) return sent;
      return sent.replace(/^(\s*)(?:According to|As reported by|Per)\s+[^,\[\]]{1,80},\s+([a-z])/, (_m, lead, c) => `${lead}${c.toUpperCase()}`).replace(/,\s+(?:according to|as reported by|per)\s+[^,.!?\[\]]{1,80}(?=[.!?]|\s*\(?\[)/, "");
    }).join("");
  }).join("");
  let anchors = [];
  let out = src.replace(LINK, (all, bang, text, u) => {
    if (bang || u !== url) return all;
    anchors.push(text);
    return text;
  });
  anchors = [...new Set(anchors.map((a) => a.trim()).filter(Boolean))];
  for (const a of anchors) {
    const name = escapeRe2(a);
    out = out.replace(new RegExp(`(^|[.!?]\\s+|\\n)(?:According to|As reported by|Per|As) ${name}(?: (?:reports?|found|notes?|shows?))?,\\s+([a-z])`, "g"), (_m, lead, c) => `${lead}${c.toUpperCase()}`);
    out = out.replace(new RegExp(`,\\s+(?:according to|as reported by|per) ${name}(?=[.!?])`, "g"), "");
    out = out.replace(new RegExp(`(^|[.!?]\\s+|\\n)${name} (?:reports?|found|notes?|says|shows?|estimates?) that\\s+([a-z])`, "g"), (_m, lead, c) => `${lead}${c.toUpperCase()}`);
    out = out.replace(new RegExp(`\\s*\\(${name}\\)`, "g"), "");
  }
  return out;
}
function blogSwapLink(markdown, from, to) {
  return String(markdown || "").replace(LINK, (all, bang, text, u) => bang || u !== from ? all : `[${text}](${to})`);
}
var cell = (s) => s.replace(/\|/g, "/").replace(/\s+/g, " ").trim();
var plain = (s) => String(s || "").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(LINK, (_a, _b, text) => text).replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();
function firstSentence(text, max = 140) {
  const p = plain(text);
  const s = (p.split(new RegExp("(?<=[.!?])\\s+"))[0] || p).trim();
  if (s.length <= max) return s;
  const cut2 = s.slice(0, max + 1);
  const at = cut2.lastIndexOf(" ");
  return `${(at > max * 0.5 ? cut2.slice(0, at) : s.slice(0, max)).replace(/[\s,;:]+$/, "")}\u2026`;
}
function fromLabeledList(lines) {
  let start = -1;
  const items = [];
  const flush = () => items.length >= 3 ? { header: ["Option", "What it means"], rows: items.slice(0, 5).map((i) => [i.label, i.detail]), insertAfter: items[items.length - 1].at } : null;
  for (let i = 0; i < lines.length; i++) {
    const m = /^\s*(?:[-*+]|\d+[.)])\s+(?:\*\*([^*]{2,60})\*\*:?|([A-Z][^:]{1,58}):)\s*(.+)$/.exec(lines[i]);
    if (m) {
      if (start < 0) start = i;
      items.push({ at: i, label: cell(plain(m[1] || m[2] || "").replace(/:$/, "")), detail: cell(firstSentence(m[3])) });
      continue;
    }
    if (lines[i].trim() === "" && items.length && i + 1 < lines.length && /^\s*(?:[-*+]|\d+[.)])\s/.test(lines[i + 1])) continue;
    const done = flush();
    if (done) return done;
    items.length = 0;
    start = -1;
  }
  return flush();
}
function fromSubsections(lines) {
  const faq = lines.findIndex((l) => /^##\s+Frequently asked questions\s*$/i.test(l));
  const h3 = lines.map((l, i) => /^###\s+\S/.test(l) && (faq < 0 || i < faq) ? i : -1).filter((i) => i >= 0);
  if (h3.length < 3) return null;
  const rows = [];
  let last = h3[0];
  for (const at of h3.slice(0, 5)) {
    const body = lines.slice(at + 1).find((l) => l.trim() && !/^#/.test(l) && !/^\s*!\[/.test(l)) || "";
    if (!body) continue;
    rows.push([cell(plain(lines[at].replace(/^###\s+/, ""))), cell(firstSentence(body))]);
    last = at;
  }
  if (rows.length < 3) return null;
  let end = last + 1;
  while (end < lines.length && !/^#{2,3}\s/.test(lines[end])) end++;
  return { header: ["Option", "What it means"], rows, insertAfter: end - 1 };
}
function fromSections(lines) {
  const faq = lines.findIndex((l) => /^##\s+Frequently asked questions\s*$/i.test(l));
  const h2 = lines.map((l, i) => /^##(?!#)\s+\S/.test(l) && (faq < 0 || i < faq) ? i : -1).filter((i) => i >= 0);
  if (h2.length < 3) return null;
  const rows = [];
  for (const at2 of h2.slice(0, 5)) {
    const body = lines.slice(at2 + 1).find((l) => l.trim() && !/^#/.test(l) && !/^\s*!\[/.test(l) && !/^\s*[-*+|]/.test(l)) || "";
    if (body) rows.push([cell(plain(lines[at2].replace(/^##\s+/, ""))), cell(firstSentence(body))]);
  }
  if (rows.length < 3) return null;
  const before = faq >= 0 ? faq : lines.length;
  let at = before - 1;
  while (at > 0 && !lines[at].trim()) at--;
  return { header: ["Topic", "Key point"], rows, insertAfter: at };
}
function blogTableFromContent(markdown) {
  const body = String(markdown || "").replace(/\r\n/g, "\n");
  if (/^\s*\|.+\|\s*$/m.test(body) && /^\s*\|?[\s:|-]+\|\s*$/m.test(body)) return null;
  const lines = body.split("\n");
  const t = fromLabeledList(lines) || fromSubsections(lines) || fromSections(lines);
  if (!t) return null;
  const table = [`| ${t.header[0]} | ${t.header[1]} |`, "| --- | --- |", ...t.rows.map(([a, b]) => `| ${a} | ${b} |`)];
  const out = [...lines.slice(0, t.insertAfter + 1), "", ...table, "", ...lines.slice(t.insertAfter + 1)];
  return out.join("\n").replace(/\n{3,}/g, "\n\n");
}
function blogTitleWithoutBreak(title, searchPhrase) {
  const t = tidyBlogTitle(String(title || ""));
  const clauses = t.split(new RegExp("(?<=[a-z0-9)])[.!?]\\s+(?=[A-Z])")).map((c) => tidyBlogTitle(c)).filter(Boolean);
  if (clauses.length < 2) return t;
  const phrase = String(searchPhrase || "").trim().toLowerCase();
  const ordered = [...phrase ? clauses.filter((c) => c.toLowerCase().includes(phrase)) : [], ...clauses];
  for (const c of ordered) if (c.split(/\s+/).length >= 3 && !blogTitleReadsProblems(c).length) return c;
  return t;
}
function blogTitleRewriteProblems(next, before, max = 60) {
  const t = tidyBlogTitle(String(next || ""));
  const out = [];
  if (!t) return ["the rewrite is empty"];
  if (t.length > max) out.push(`the rewrite is ${t.length} characters (max ${max})`);
  out.push(...blogTitleReadsProblems(t));
  const phrase = String(before.searchPhrase || "").trim().toLowerCase();
  if (phrase && before.title.toLowerCase().includes(phrase) && !t.toLowerCase().includes(phrase)) out.push(`the rewrite drops the search phrase "${before.searchPhrase}"`);
  return out;
}

// src/checklist.ts
var DASH = /[\u2013\u2014]/;
var WEAK_CTA = [
  /what do you think/i,
  /hope this helps/i,
  /let us know in the comments/i,
  /\bto learn more\b/i,
  /^\s*learn more\.?\s*$/i,
  /\bvisit (our|the) (site|website)\b/i,
  /\bcheck (us|it) out\b/i,
  /\b(discover|explore)\b/i,
  /\bfind out more\b/i
];
var OWN_HOSTS = /* @__PURE__ */ new Set(["onpavilion.com", "businessrocket.ai", "auraflux.co", "demo.onpavilion.com"]);
var BANNED_TITLE = /^(why choose|best |top \d+|is )\b/i;
var ALTERNATIVE_TITLE = /\balternative\b/i;
function stripLeadingBlogH1(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const first = lines.findIndex((line) => line.trim());
  if (first === -1 || !/^#(?!#)[ \t]+\S/.test(lines[first].trim())) return markdown;
  lines.splice(first, 1);
  return lines.join("\n").replace(/^\n+/, "");
}
function words(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}
function blogOpeningText(markdown) {
  const at = markdown.search(/^##(?!#)[ \t]+/m);
  return (at === -1 ? markdown : markdown.slice(0, at)).trim();
}
function countPhrase(haystack, phrase) {
  const needle = phrase.trim().toLowerCase();
  if (!needle) return 0;
  let count = 0;
  let at = haystack.toLowerCase().indexOf(needle);
  while (at !== -1) {
    count += 1;
    at = haystack.toLowerCase().indexOf(needle, at + needle.length);
  }
  return count;
}
function hostOf2(href) {
  try {
    return new URL(href).hostname.replace(/^www\./, "").toLowerCase();
  } catch (e) {
    return null;
  }
}
function internalPath(href, hosts) {
  if (href.startsWith("/")) return href.split(/[?#]/)[0];
  const host = hostOf2(href);
  if (!host || !hosts.has(host)) return null;
  try {
    return new URL(href).pathname;
  } catch (e) {
    return null;
  }
}
function secondaryList(raw) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const part of raw.split(/[,;\n]/)) {
    const phrase = part.trim();
    const key = phrase.toLowerCase();
    if (phrase.length < 2 || seen.has(key)) continue;
    seen.add(key);
    out.push(phrase);
  }
  return out;
}
function blogEditorChecks(post) {
  var _a, _b, _c, _d;
  const title = post.title.trim();
  const body = post.bodyMarkdown.trim();
  const snippet = (post.seoDescription || post.excerpt).trim();
  const query = ((_a = post.targetQuery) == null ? void 0 : _a.trim()) || "";
  const hosts = /* @__PURE__ */ new Set([...OWN_HOSTS, ...(post.siteHosts || []).map((host) => host.replace(/^www\./, "").toLowerCase())]);
  for (const url of post.offerUrls || []) {
    const host = hostOf2(url);
    if (host) hosts.add(host);
  }
  const hrefs = [...body.replace(/!\[[^\]]*\]\([^)\s]+\)/g, "").matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1]);
  const linkCtx = { siteHosts: [...hosts], offerUrls: post.offerUrls };
  const ctaRaw = hrefs.length ? internalPath(hrefs[hrefs.length - 1], hosts) : null;
  const ctaPath = ctaRaw ? normalizeBlogPath(ctaRaw) : null;
  const internalHrefs = hrefs.filter((href) => {
    if (!isBlogInternalTarget(href, linkCtx)) return false;
    const path = internalPath(href, hosts);
    if (ctaPath && path && normalizeBlogPath(path) === ctaPath) return false;
    return true;
  });
  const internal = internalHrefs.length;
  const internalList = [
    ...new Set(internalHrefs.map((href) => normalizeBlogPath(internalPath(href, hosts) || href)))
  ].join(", ");
  const cited = hrefs.filter((href) => {
    const host = hostOf2(href);
    return Boolean(host) && !hosts.has(host);
  }).length;
  const phraseTooLong = query.length > 60;
  const phrasePlacement = (() => {
    if (!query) return { missing: ["the title, the search snippet, and the opening"] };
    if (phraseTooLong) {
      return { missing: ["the title (search phrase is over 60 characters and cannot fit)"] };
    }
    const needle = query.toLowerCase();
    const missing = [];
    if (!title.toLowerCase().includes(needle)) missing.push("the title");
    if (!snippet.toLowerCase().includes(needle)) missing.push("the search snippet");
    if (!blogOpeningText(body).toLowerCase().includes(needle)) missing.push("the opening");
    return { missing };
  })();
  const secondary = secondaryList(post.secondaryKeywords || "");
  const secondaryHits = secondary.filter((phrase) => countPhrase(body, phrase) > 0);
  const opening = blogOpeningText(body);
  const openingWords = words(opening);
  const h2Count = (body.match(/^##(?!#)[ \t]+\S/gm) || []).length;
  const faqStart = body.search(/^##\s+Frequently asked questions\s*$/im);
  const faqCount = faqStart === -1 ? 0 : (body.slice(faqStart).match(/^###\s+/gm) || []).length;
  const bodyWords = words(body);
  const internalMax = blogInternalLinksMax(bodyWords);
  const cta = ((_b = [...body.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].at(-1)) == null ? void 0 : _b[1]) || "";
  const inlineImages = (body.match(/!\[[^\]]*\]\((?:https?:\/\/|\/)[^)\s]+\)/g) || []).length;
  const hasFeatured = Boolean((_c = post.featuredImage) == null ? void 0 : _c.trim());
  const hasTable = /^\s*\|.+\|\s*$/m.test(body) && /^\s*\|?[\s:|-]+\|\s*$/m.test(body);
  const pillarOk = !post.requirePillar || BLOG_PILLARS.some((pillar) => pillar.id === post.pillar);
  const phraseInTitle = Boolean(query) && title.toLowerCase().includes(query.toLowerCase());
  const titleOk = Boolean(title) && title.length <= 60 && !BANNED_TITLE.test(title) && !ALTERNATIVE_TITLE.test(title) && phraseInTitle && blogTitlePromisesBenefit(title);
  const titleDetail = !title ? "Add a title that contains the primary search phrase and promises a clear benefit." : title.length > 60 ? "Keep the title to 60 characters so search results do not cut it off." : BANNED_TITLE.test(title) ? "Do not start with Why choose, Best, Top, or Is." : ALTERNATIVE_TITLE.test(title) ? "State the benefit. Do not use a formulaic Alternative title." : !query ? "Add the primary search phrase first. The title must contain it." : !phraseInTitle ? `Title must contain the primary search phrase "${query}".` : !blogTitlePromisesBenefit(title) ? "Title must promise a clear, action-oriented benefit. Lead with the outcome or a verb like Simplify, Build, or Migrate." : "Title contains the search phrase and promises a clear benefit.";
  const startsWithH1 = /^#(?!#)[ \t]+\S/.test(body.trimStart());
  const facts = {
    title: {
      actual: title ? `"${title}" (${title.length} characters)` : "no title",
      required: `60 characters or fewer, contains the search phrase${query ? ` "${query}"` : ""}, and promises a benefit`
    },
    h1: { actual: startsWithH1 ? "the body starts with an # H1" : "no H1 in the body", required: "no H1 in the body" },
    pillar: { actual: post.pillar || "none", required: "exactly one content pillar" },
    table: { actual: hasTable ? "one table" : "no table", required: "one markdown comparison table" },
    citations: { actual: `${cited} external sources`, required: "2 to 3 external sources" },
    phrase: {
      actual: !query ? "no search phrase" : phraseTooLong ? `a ${query.length}-character phrase` : phrasePlacement.missing.length ? `missing from ${phrasePlacement.missing.join(", ")}` : "in the title, snippet, and opening",
      required: "a phrase of 60 characters or fewer in the title, the search snippet, and the opening"
    },
    secondary: { actual: `${secondaryHits.length} secondary keywords used`, required: "at least 2 used in the post" },
    internal: { actual: `${internal} internal links`, required: `${BLOG_INTERNAL_LINKS_MIN} to ${internalMax} internal links` },
    snippet: { actual: `${snippet.length} characters`, required: "120 to 155 characters" },
    opening: { actual: `${openingWords} words`, required: "1 to 150 words before the first H2" },
    headings: { actual: `${h2Count} H2 headings`, required: "at least 5 H2 headings" },
    faq: { actual: `${faqCount} questions`, required: "4 to 5 questions" },
    length: { actual: `${bodyWords} words`, required: "1200 to 2500 words" },
    cta: { actual: cta ? `"${cta}"` : "no call to action link", required: "one direct call to action link at the end" },
    picture: {
      actual: `${hasFeatured ? "a header image" : "no header image"} and ${inlineImages} inline pictures`,
      required: "a header image and at least 2 inline pictures"
    },
    dashes: {
      actual: DASH.test([title, snippet, body].join("\n")) ? "em or en dashes" : "no em or en dashes",
      required: "no em or en dashes"
    }
  };
  const rows = [
    { id: "title", label: "Title", detail: titleDetail, ok: titleOk },
    {
      id: "h1",
      label: "No H1 in the body",
      detail: startsWithH1 ? "The body starts with an # H1 heading. Remove it. The Title field is the H1, and the body starts with a paragraph or an ## heading." : "The body does not start with an H1. The Title field is the H1.",
      ok: !startsWithH1
    },
    ...post.requirePillar ? [
      {
        id: "pillar",
        label: "Content pillar",
        detail: pillarOk ? `${(_d = BLOG_PILLARS.find((pillar) => pillar.id === post.pillar)) == null ? void 0 : _d.name}. One pillar only.` : "Assign exactly one content pillar.",
        ok: pillarOk
      }
    ] : [],
    {
      id: "table",
      label: "Comparison table",
      detail: hasTable ? "One markdown comparison table is in the post." : "Add one markdown comparison table that helps the reader decide (options, plans, before/after, or criteria). Required to publish.",
      ok: hasTable
    },
    {
      id: "citations",
      label: "External citations",
      detail: `${cited} / 2-3 required external sources`,
      ok: cited >= 2 && cited <= 3
    },
    {
      id: "phrase",
      label: "Search phrase",
      detail: !query ? "Add the primary search phrase." : phraseTooLong ? `Search phrase is ${query.length} characters. Shorten it to 60 or fewer so it can fit in the title (3 to 6 words). Fix gaps will shorten it for you.` : phrasePlacement.missing.length === 0 ? `"${query}" is in the title, the search snippet, and the opening. The body uses natural variants after that.` : `"${query}" must appear in the title, the search snippet, and the opening. Missing from: ${phrasePlacement.missing.join(", ")}.`,
      ok: Boolean(query) && !phraseTooLong && phrasePlacement.missing.length === 0
    },
    {
      id: "secondary",
      label: "Secondary keywords",
      detail: secondaryHits.length >= 2 ? `${secondaryHits.length} secondary keywords appear in the post.` : "Add at least two secondary keywords and use each one in the post.",
      ok: secondaryHits.length >= 2
    },
    {
      id: "internal",
      label: "Internal links",
      detail: internal >= BLOG_INTERNAL_LINKS_MIN && internal <= internalMax ? `${internal} links to offer pages or another post: ${internalList}.` : `${internal} links to offer pages or another post: ${internalList}. Use ${BLOG_INTERNAL_LINKS_MIN} to ${internalMax} for a ${bodyWords}-word post.`,
      ok: internal >= BLOG_INTERNAL_LINKS_MIN && internal <= internalMax
    },
    {
      id: "snippet",
      label: "Search snippet",
      detail: snippet.length >= 120 && snippet.length <= 155 ? `${snippet.length} characters.` : `${snippet.length} characters. Use 120 to 155.`,
      ok: snippet.length >= 120 && snippet.length <= 155
    },
    {
      id: "opening",
      label: `Opening: ${openingWords} / 150 words maximum (all text before the first H2 heading)`,
      detail: `Opening: ${openingWords} / 150 words maximum (all text before the first H2 heading)`,
      ok: openingWords > 0 && openingWords <= 150
    },
    {
      id: "headings",
      label: "Subheadings",
      detail: h2Count >= 5 ? `${h2Count} H2 headings.` : `${h2Count} H2 headings. Use at least 5.`,
      ok: h2Count >= 5
    },
    {
      id: "faq",
      label: "FAQ",
      detail: faqCount >= 4 && faqCount <= 5 ? `${faqCount} questions.` : faqCount > 5 ? `${faqCount} questions. Keep the FAQ to 4 to 5 questions.` : "Add Frequently asked questions with 4 to 5 questions.",
      ok: faqCount >= 4 && faqCount <= 5
    },
    {
      id: "length",
      label: "Length",
      detail: `${bodyWords} words. Aim for 1200 to 2500.`,
      ok: bodyWords >= 1200 && bodyWords <= 2500
    },
    {
      id: "cta",
      label: "Call to action",
      detail: cta && !WEAK_CTA.some((pattern) => pattern.test(cta)) ? cta : "End with one direct action. Do not use learn more, discover, or explore.",
      ok: Boolean(cta) && !WEAK_CTA.some((pattern) => pattern.test(cta))
    },
    {
      id: "picture",
      label: "Pictures",
      detail: hasFeatured && inlineImages >= 2 ? `${inlineImages} pictures in the post, plus the header.` : !hasFeatured && inlineImages < 2 ? "Add a header image and at least 2 inline pictures (gallery screenshots, Canva brand shots, or Unsplash). Required to publish." : !hasFeatured ? `${inlineImages} inline pictures, but no header yet. Add a featured header image.` : `${inlineImages} pictures in the post, plus the header. Add at least 2 inline pictures.`,
      ok: hasFeatured && inlineImages >= 2
    },
    {
      id: "dashes",
      label: "Dashes",
      detail: DASH.test([title, snippet, body].join("\n")) ? "Remove em dashes and en dashes." : "No em or en dashes.",
      ok: !DASH.test([title, snippet, body].join("\n"))
    }
  ];
  return rows.map((row) => __spreadValues(__spreadValues({}, row), facts[row.id]));
}
function linkLabelFor(url) {
  try {
    const path = normalizeBlogPath(url.startsWith("/") ? url : new URL(url).pathname);
    const slug = path.split("/").filter(Boolean).pop() || "";
    return slug.replace(/[-_]+/g, " ").trim() || "our homepage";
  } catch (e) {
    return "this page";
  }
}
function ensureBlogInternalLinkFloor(post, candidateUrls = []) {
  const check = () => blogEditorChecks(post).find((row) => row.id === "internal");
  const first = check();
  if (!first || first.ok) return { bodyMarkdown: post.bodyMarkdown, added: [] };
  const hosts = /* @__PURE__ */ new Set([...OWN_HOSTS, ...(post.siteHosts || []).map((host) => host.replace(/^www\./, "").toLowerCase())]);
  for (const url of post.offerUrls || []) {
    const host = hostOf2(url);
    if (host) hosts.add(host);
  }
  const linkCtx = { siteHosts: [...hosts], offerUrls: post.offerUrls };
  const body = post.bodyMarkdown;
  const hrefs = [...body.replace(/!\[[^\]]*\]\([^)\s]+\)/g, "").matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
  const linked = new Set(
    hrefs.map((href) => internalPath(href, hosts)).filter((p) => Boolean(p)).map(normalizeBlogPath)
  );
  const ctaRaw = hrefs.length ? internalPath(hrefs[hrefs.length - 1], hosts) : null;
  const ctaPath = ctaRaw ? normalizeBlogPath(ctaRaw) : null;
  const have = Number.parseInt(first.actual || "0", 10) || 0;
  const words2 = body.trim() ? body.trim().split(/\s+/).length : 0;
  const need = Math.min(BLOG_INTERNAL_LINKS_MIN, blogInternalLinksMax(words2)) - have;
  if (need <= 0) return { bodyMarkdown: body, added: [] };
  const seen = /* @__PURE__ */ new Set();
  const pool = [...post.offerUrls || [], ...candidateUrls].filter((url) => {
    const path = internalPath(url, hosts);
    if (!path) return false;
    const norm2 = normalizeBlogPath(path);
    if (norm2 === "/" || norm2 === ctaPath || linked.has(norm2) || seen.has(norm2)) return false;
    if (!isBlogInternalTarget(url, linkCtx)) return false;
    seen.add(norm2);
    return true;
  });
  const toAdd = pool.slice(0, need);
  if (!toAdd.length) return { bodyMarkdown: body, added: [] };
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const h2 = lines.map((line, i) => /^##(?!#)[ \t]+\S/.test(line) ? i : -1).filter((i) => i >= 0);
  const faqAt = lines.findIndex((line) => /^##\s+Frequently asked questions\s*$/i.test(line));
  const sections = h2.filter((i) => faqAt === -1 || i < faqAt);
  let lastLinkLine = lines.length;
  for (let i = lines.length - 1; i >= 0; i--) {
    if (/\]\([^)\s]+\)/.test(lines[i].replace(/!\[[^\]]*\]\([^)\s]+\)/g, ""))) {
      lastLinkLine = i;
      break;
    }
  }
  const inserts = [];
  toAdd.forEach((url, n) => {
    const text = `See our [${linkLabelFor(url)}](${url}) for the next step on this site.`;
    if (sections.length) {
      const start = sections[n % sections.length];
      const next = h2.find((i) => i > start);
      inserts.push({ at: next === void 0 ? lastLinkLine : next, text });
    } else {
      inserts.push({ at: 0, text });
    }
  });
  inserts.sort((a, b) => b.at - a.at);
  for (const ins of inserts) lines.splice(ins.at, 0, "", ins.text, "");
  return { bodyMarkdown: lines.join("\n"), added: toAdd };
}

// src/cadence.ts
var BLOG_POSTING_WEEKDAY = 2;
var BLOG_POSTING_HOUR = 9;
var BLOG_POSTING_MINUTE = 30;
var BLOG_POSTING_TIME_ZONE = "America/New_York";
var BLOG_FILL_WINDOW_WEEKS = 4;
var wallFormat = /* @__PURE__ */ new Map();
function wallFormatter(timeZone) {
  let f = wallFormat.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
    wallFormat.set(timeZone, f);
  }
  return f;
}
function wallOf(d2, timeZone = BLOG_POSTING_TIME_ZONE) {
  const parts = {};
  for (const p of wallFormatter(timeZone).formatToParts(d2)) {
    if (p.type !== "literal") parts[p.type] = Number(p.value);
  }
  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour === 24 ? 0 : parts.hour,
    minute: parts.minute
  };
}
function blogZonedInstant(year, month, day, hour, minute, timeZone = BLOG_POSTING_TIME_ZONE) {
  const target = Date.UTC(year, month - 1, day, hour, minute);
  let guess = target;
  for (let i = 0; i < 3; i++) {
    const w = wallOf(new Date(guess), timeZone);
    const seen = Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute);
    const diff = target - seen;
    if (diff === 0) break;
    guess += diff;
  }
  return new Date(guess);
}
var pad = (n) => String(n).padStart(2, "0");
var HAS_ZONE = /(?:[zZ]|[+-]\d{2}:?\d{2})$/;
var WALL_VALUE = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::\d{2}(?:\.\d+)?)?)?$/;
function toLocalInput(value) {
  const d2 = typeof value === "string" ? blogSlotInstant(value) : value;
  if (Number.isNaN(d2.getTime())) return "";
  const w = wallOf(d2);
  return `${w.year}-${pad(w.month)}-${pad(w.day)}T${pad(w.hour)}:${pad(w.minute)}`;
}
function blogSlotInstant(value) {
  if (value instanceof Date) return new Date(value.getTime());
  const raw = String(value || "").trim();
  if (!raw) return /* @__PURE__ */ new Date(NaN);
  if (HAS_ZONE.test(raw)) return new Date(raw);
  const m = WALL_VALUE.exec(raw);
  if (!m) return new Date(raw);
  const hour = m[4] === void 0 ? BLOG_POSTING_HOUR : Number(m[4]);
  const minute = m[5] === void 0 ? BLOG_POSTING_MINUTE : Number(m[5]);
  return blogZonedInstant(Number(m[1]), Number(m[2]), Number(m[3]), hour, minute);
}
function normalizeBlogSlotIso(value) {
  if (value == null || value === "") return null;
  const d2 = blogSlotInstant(value);
  if (Number.isNaN(d2.getTime())) return null;
  const w = wallOf(d2);
  return blogZonedInstant(w.year, w.month, w.day, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE).toISOString();
}
function dayKeyFromLocal(localValue) {
  return localValue.slice(0, 10);
}
function weekdayOfDay(year, month, day) {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay() || 7;
}
function calendarDay(from) {
  if (typeof from === "string") {
    const raw = from.trim();
    const m = WALL_VALUE.exec(raw);
    if (m && !HAS_ZONE.test(raw)) return [Number(m[1]), Number(m[2]), Number(m[3])];
    const w2 = wallOf(new Date(raw));
    return [w2.year, w2.month, w2.day];
  }
  const w = wallOf(from);
  return [w.year, w.month, w.day];
}
function blogWeekKey(from) {
  const [y, m, d2] = calendarDay(from);
  const utc = new Date(Date.UTC(y, m - 1, d2));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((utc.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return `${utc.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
function formatBlogSlotWhen(value) {
  if (value == null || value === "") return "";
  const d2 = blogSlotInstant(value);
  if (Number.isNaN(d2.getTime())) return String(value);
  const day = new Intl.DateTimeFormat("en-US", {
    timeZone: BLOG_POSTING_TIME_ZONE,
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(d2);
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: BLOG_POSTING_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit"
  }).format(d2);
  return `${day} \xB7 ${time} ET`;
}
function slotFor(instant) {
  const value = toLocalInput(instant);
  return {
    value,
    iso: instant.toISOString(),
    dayKey: dayKeyFromLocal(value),
    weekKey: blogWeekKey(instant),
    label: formatBlogSlotWhen(instant)
  };
}
function blogCadenceSlotAt(value) {
  const iso = normalizeBlogSlotIso(value);
  return iso ? slotFor(new Date(iso)) : null;
}
function* tuesdaySlotsAfter(now, maxDays) {
  const start = wallOf(now);
  for (let add = 0; add < maxDays; add++) {
    if (weekdayOfDay(start.year, start.month, start.day + add) !== BLOG_POSTING_WEEKDAY) continue;
    const at = blogZonedInstant(start.year, start.month, start.day + add, BLOG_POSTING_HOUR, BLOG_POSTING_MINUTE);
    if (at.getTime() <= now.getTime()) continue;
    yield at;
  }
}
function listBlogCadenceSlots(count = 12, now = /* @__PURE__ */ new Date()) {
  const out = [];
  for (const at of tuesdaySlotsAfter(now, Math.max(120, count * 7 + 7))) {
    if (out.length >= count) break;
    out.push(slotFor(at));
  }
  return out;
}
function occupiedBlogWeekKeys(posts, opts) {
  const keys = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if ((opts == null ? void 0 : opts.excludeId) && p.id === opts.excludeId) continue;
    if (p.archived) continue;
    if (!p.active && p.held) continue;
    if (p.scheduledAt) {
      keys.add(blogWeekKey(p.scheduledAt));
      continue;
    }
    if (p.active && p.date) keys.add(blogWeekKey(p.date));
  }
  return keys;
}

// src/green-slot.ts
var BLOG_OVERFLOW_WEEKS = 52;
var dayOf = (d2) => toLocalInput(d2).slice(0, 10);
function planGreenBlogSlot(posts, id, opts = {}) {
  var _a, _b, _c;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const windowWeeks = (_b = opts.windowWeeks) != null ? _b : BLOG_FILL_WINDOW_WEEKS;
  const taken = occupiedBlogWeekKeys([...posts], { excludeId: id });
  const window = listBlogCadenceSlots(windowWeeks, now);
  const windowEnd = window.length ? window[window.length - 1].weekKey : "";
  const beyond = (s) => !windowEnd || s.weekKey > windowEnd;
  const held = blogCadenceSlotAt(opts.heldFrom);
  if (held && !taken.has(held.weekKey)) {
    const at = blogSlotInstant(held.iso).getTime();
    if (dayOf(held.iso) === dayOf(now)) return { slot: held, via: "original", due: at <= now.getTime(), beyondWindow: false };
    if (at > now.getTime()) return { slot: held, via: "original", due: false, beyondWindow: beyond(held) };
  }
  const wanted = blogCadenceSlotAt(opts.wanted);
  if (wanted && !taken.has(wanted.weekKey) && blogSlotInstant(wanted.iso).getTime() > now.getTime()) {
    return { slot: wanted, via: "wanted", due: false, beyondWindow: beyond(wanted) };
  }
  const all = listBlogCadenceSlots(windowWeeks + ((_c = opts.maxWeeks) != null ? _c : BLOG_OVERFLOW_WEEKS), now);
  const next = all.find((s) => !taken.has(s.weekKey));
  return next ? { slot: next, via: "next", due: false, beyondWindow: beyond(next) } : null;
}
function planBlogSlotSweep(posts, opts = {}) {
  var _a, _b, _c;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const windowWeeks = (_b = opts.windowWeeks) != null ? _b : BLOG_FILL_WINDOW_WEEKS;
  const rows = posts.map((p) => __spreadValues({}, p));
  const moves = [];
  const window = listBlogCadenceSlots(windowWeeks, now);
  const windowEnd = window.length ? window[window.length - 1].weekKey : "";
  const eligible = (p) => p.green && !p.active && !p.archived;
  if (opts.pullForward !== false && windowEnd) {
    const parked = rows.filter((p) => {
      var _a2, _b2;
      return eligible(p) && !p.held && p.scheduledAt && ((_b2 = (_a2 = blogCadenceSlotAt(p.scheduledAt)) == null ? void 0 : _a2.weekKey) != null ? _b2 : "") > windowEnd;
    }).sort((a, b) => String(a.scheduledAt).localeCompare(String(b.scheduledAt)));
    for (const p of parked) {
      const taken = occupiedBlogWeekKeys(rows, { excludeId: p.id });
      const open = window.find((s) => !taken.has(s.weekKey));
      if (!open) break;
      moves.push({ id: p.id, from: (_c = p.scheduledAt) != null ? _c : null, plan: { slot: open, via: "next", due: false, beyondWindow: false }, kind: "pull-forward" });
      p.scheduledAt = open.iso;
    }
  }
  const stuck = rows.filter((p) => eligible(p) && !p.scheduledAt).sort((a, b) => String(a.date).localeCompare(String(b.date)) || a.id.localeCompare(b.id));
  for (const p of stuck) {
    const plan = planGreenBlogSlot(rows, p.id, { now, windowWeeks, maxWeeks: opts.maxWeeks });
    if (!plan) break;
    moves.push({ id: p.id, from: null, plan, kind: "stuck" });
    p.scheduledAt = plan.slot.iso;
    p.held = false;
  }
  return moves;
}
async function placeGreenBlogDraft(desk, id, opts = {}) {
  const all = await desk.list();
  const post = all.find((p) => p.id === id);
  if (!post) return null;
  const own = desk.cadence(post);
  if (own.active || own.scheduledAt || own.archived) return null;
  const rows = all.map((p) => desk.cadence(p));
  let plan = planGreenBlogSlot(rows, id, opts);
  if ((plan == null ? void 0 : plan.due) && !desk.releaseNow) plan = planGreenBlogSlot(rows, id, __spreadProps(__spreadValues({}, opts), { heldFrom: null }));
  if (!plan) return null;
  if (plan.due && desk.releaseNow) await desk.releaseNow(post, plan.slot);
  else await desk.schedule(post, plan.slot);
  return plan;
}
async function sweepGreenBlogDrafts(desk, opts = {}) {
  const all = await desk.list();
  const byId = new Map(all.map((p) => [p.id, p]));
  const moves = planBlogSlotSweep(
    all.map((p) => __spreadProps(__spreadValues({}, desk.cadence(p)), { green: desk.green(p) })),
    opts
  );
  const done = [];
  for (const m of moves) {
    const post = byId.get(m.id);
    if (!post) continue;
    try {
      await desk.schedule(post, m.plan.slot);
      done.push(m);
    } catch (err) {
      console.error("[blog-preflight] slot sweep failed", m.id, err instanceof Error ? err.message.slice(0, 200) : err);
    }
  }
  return done;
}

// src/preflight.ts
var BLOG_POST_GENERATOR = { fn: "writeBlogPost", pkg: "@hskrg/social", template: "blog-draft.v1" };
function causeHostOf(url) {
  const m = /^https?:\/\/([^/?#]+)/i.exec(String(url || "").trim());
  return m ? m[1].toLowerCase().replace(/^www\./, "").slice(0, 40) : null;
}
function blogCauseInputs(i) {
  var _a;
  const p = i.post;
  const body = stripLeadingBlogH1(String(p.bodyMarkdown || ""));
  return {
    stage: i.stage,
    bodyWords: body.trim() ? body.trim().split(/\s+/).length : 0,
    h2Count: (body.match(/^##(?!#)\s+\S/gm) || []).length,
    linkCount: (body.match(/\]\((https?:\/\/|\/)[^)]+\)/g) || []).length,
    pictureCount: (body.match(/!\[[^\]]*\]\([^)]+\)/g) || []).length,
    titleChars: String(p.title || "").length,
    seoDescriptionChars: String(p.seoDescription || "").length,
    hasTargetQuery: Boolean(String(p.targetQuery || "").trim()),
    secondaryKeywords: String(p.secondaryKeywords || "").split(",").filter((x) => x.trim()).length,
    hasFeaturedImage: Boolean(String(p.featuredImage || "").trim()),
    featuredImageHost: causeHostOf(p.featuredImage),
    brokenLinks: ((_a = i.facts) == null ? void 0 : _a.brokenLinks) ? i.facts.brokenLinks.length : null
  };
}
function blogCauseContext(postId, cause, notify) {
  return {
    desk: (cause == null ? void 0 : cause.desk) || (notify == null ? void 0 : notify.desk) || "Blog",
    brand: (cause == null ? void 0 : cause.brand) || (notify == null ? void 0 : notify.brand),
    workspace: cause == null ? void 0 : cause.workspace,
    itemId: postId,
    generator: (cause == null ? void 0 : cause.generator) !== void 0 ? cause.generator : BLOG_POST_GENERATOR,
    inputs: (i) => blogCauseInputs(i)
  };
}
var FIX_GAPS = { kind: "text", set: { repair: "fix-gaps" } };
var REGENERATE = { kind: "text", set: { repair: "regenerate", strict: true } };
var rewrite = (target) => ({ kind: "text", set: { repair: "rewrite-section", target } });
var fixGapsStep = (what) => ({
  label: `Fix gaps repair for ${what}`,
  directives: [FIX_GAPS],
  blocker: "source-material"
});
var rewriteStep = (target, what) => ({
  label: `Targeted rewrite of ${what} only`,
  directives: [rewrite(target)],
  blocker: "source-material"
});
var regenerateStep = {
  label: "Regenerate the post with stricter limits",
  directives: [REGENERATE],
  blocker: "source-material"
};
var BLOG_STRICT_LIMITS = "Hard limits: title 60 characters or fewer with the search phrase and a clear benefit; search snippet 120 to 155 characters; opening under 150 words; 6 to 7 H2 sections of 200 to 260 words each so the body is 1300 to 1700 words; one comparison table; 2 to 3 external sources; 3 or more internal links to offer pages or other posts, every same-theme post linked; a FAQ of 4 to 5 questions; no H1 in the body; no em or en dashes; end with one direct call to action.";
var rowsCache = /* @__PURE__ */ new WeakMap();
function rowsOf(post) {
  let rows = rowsCache.get(post);
  if (!rows) {
    rows = blogEditorChecks(post);
    rowsCache.set(post, rows);
  }
  return rows;
}
function rowResult(post, id) {
  var _a, _b, _c, _d;
  const row = rowsOf(post).find((r) => r.id === id);
  if (!row) return { pass: true, reason: "Not required here." };
  if (row.ok) return { pass: true, reason: row.detail, measured: (_a = row.actual) != null ? _a : null, limit: (_b = row.required) != null ? _b : null };
  return {
    pass: false,
    measured: (_c = row.actual) != null ? _c : null,
    limit: (_d = row.required) != null ? _d : null,
    reason: `${row.label.startsWith("Opening") ? "Opening" : row.label}: has ${row.actual || "nothing"}, needs ${row.required || "the rule"}. ${row.detail}`.trim()
  };
}
var contentLadder = (target, what) => [fixGapsStep(what), rewriteStep(target, what), regenerateStep];
var ROW_SPECS = [
  {
    row: "title",
    id: "blog.title",
    title: "Title length and phrase",
    howToPass: "Title is 60 characters or fewer, contains the primary search phrase, does not start with Why choose, Best, Top or Is, and promises a clear benefit.",
    manualFix: "Edit the Title field: lead with the outcome, keep the search phrase, and cut it to 60 characters.",
    ladder: [
      fixGapsStep("the title"),
      rewriteStep("title", "the title, with a hard 60-character limit"),
      { label: "Trim the title at a word boundary to 60 characters and re-check", directives: [{ kind: "text", set: { repair: "truncate", field: "title", max: 60 } }], blocker: "channel-or-brand-rule" }
    ]
  },
  {
    row: "h1",
    id: "blog.h1",
    title: "No H1 in the body",
    howToPass: "The body does not start with an # H1 heading. The Title field is the only H1.",
    manualFix: "Delete the # heading at the top of the body.",
    ladder: [
      { label: "Remove the leading # heading in code", directives: [{ kind: "text", set: { repair: "strip-h1" } }], blocker: "unknown" },
      fixGapsStep("the H1"),
      regenerateStep
    ]
  },
  {
    row: "pillar",
    id: "blog.pillar",
    title: "Content pillar",
    howToPass: "The post is assigned exactly one content pillar.",
    manualFix: "Pick the one pillar this post serves in the Pillar field.",
    ladder: contentLadder("pillar", "the content pillar")
  },
  {
    row: "table",
    id: "blog.table",
    version: 2,
    title: "Comparison table",
    howToPass: "The body has one markdown comparison table (header row, separator row, 3 to 5 data rows).",
    manualFix: "Add a table comparing the options, plans or before/after the reader is deciding between.",
    // PLAT-1102 (PLAT-995): the writer ignored "add a table" 3 times. Rung 1 now builds the table in code from
    // the post's own labelled list, subsections or sections (nothing invented); the writer only if that cannot.
    ladder: [
      { label: "Insert one comparison table built from the post's own lists or sections (code, nothing invented)", directives: [{ kind: "text", set: { repair: "insert-table" } }], blocker: "source-material" },
      rewriteStep("table", "the comparison table section"),
      regenerateStep
    ]
  },
  {
    row: "citations",
    id: "blog.citations",
    title: "External citations",
    howToPass: "The body links 2 to 3 real external sources (not a competitor or a listicle).",
    manualFix: "Link 2 or 3 primary sources (a standards body, a government page, a study) where a claim needs backing.",
    ladder: contentLadder("citations", "the claims that need sources")
  },
  {
    row: "phrase",
    id: "blog.phrase",
    title: "Search phrase placement",
    howToPass: "A search phrase of 60 characters or fewer appears in the title, the search snippet and the opening.",
    manualFix: "Set the Search phrase (3 to 6 words) and use it once in the title, the snippet and the first paragraph.",
    ladder: contentLadder("phrase", "the title, snippet and opening")
  },
  {
    row: "secondary",
    id: "blog.secondary",
    title: "Secondary keywords",
    howToPass: "At least 2 secondary keywords are set and each appears word for word in the body.",
    manualFix: "Add 2 to 4 natural variants of the search phrase to Secondary keywords and use each in the body.",
    ladder: contentLadder("secondary", "the secondary keywords")
  },
  {
    row: "internal",
    id: "blog.internal-links",
    title: "Internal link floor",
    howToPass: "The body has at least 3 internal links to offer pages or other posts (the call to action does not count), up to the length cap.",
    manualFix: "Link 3 offer pages or related posts on this site in the body, not in the call to action.",
    ladder: [
      { label: "Add offer-page, cluster and related-post links in code up to the floor", directives: [{ kind: "link", set: { repair: "link-floor" } }], blocker: "missing-asset" },
      fixGapsStep("the internal links"),
      regenerateStep
    ]
  },
  {
    row: "snippet",
    id: "blog.meta-length",
    title: "Meta description length",
    howToPass: "The search snippet (meta description) is 120 to 155 characters.",
    manualFix: "Rewrite the Search snippet to 120 to 155 characters with the search phrase and the benefit.",
    ladder: [
      fixGapsStep("the search snippet"),
      rewriteStep("snippet", "the search snippet, 120 to 155 characters"),
      { label: "Fit the snippet to 120 to 155 characters in code and re-check", directives: [{ kind: "text", set: { repair: "fit-snippet" } }], blocker: "source-material" }
    ]
  },
  {
    row: "opening",
    id: "blog.opening",
    title: "Opening length",
    howToPass: "The opening (all text before the first H2) is 1 to 150 words.",
    manualFix: "Cut the opening to a direct answer of under 150 words, then start the first ## section.",
    ladder: contentLadder("opening", "the opening")
  },
  {
    row: "headings",
    id: "blog.headings",
    title: "Subheadings",
    howToPass: "The body has at least 5 H2 headings.",
    manualFix: "Split the body into at least 5 ## sections.",
    ladder: contentLadder("headings", "the section headings")
  },
  {
    row: "faq",
    id: "blog.faq",
    title: "FAQ",
    howToPass: 'A "Frequently asked questions" H2 with 4 to 5 ### questions.',
    manualFix: "Add ## Frequently asked questions with 4 or 5 ### questions and short answers.",
    ladder: contentLadder("faq", "the FAQ")
  },
  {
    row: "length",
    id: "blog.word-count",
    title: "Word count",
    howToPass: "The body is 1200 to 2500 words.",
    manualFix: "Expand the shortest sections with concrete steps and examples (or cut repetition when over 2500).",
    ladder: [
      fixGapsStep("the word count"),
      rewriteStep("length", "the shortest sections, to 200 to 260 words each"),
      regenerateStep
    ]
  },
  {
    row: "cta",
    id: "blog.cta",
    title: "Call to action",
    howToPass: "The post ends with one direct call-to-action link (not learn more, discover or explore).",
    manualFix: 'End with one direct action link to an offer page, e.g. "Book a demo".',
    ladder: contentLadder("cta", "the closing call to action")
  },
  {
    row: "picture",
    id: "blog.pictures",
    title: "Pictures",
    howToPass: "A header image plus at least 2 inline pictures in the body.",
    manualFix: "Attach a header image and add 2 inline pictures (gallery, Canva brand shots, or Unsplash).",
    ladder: [
      { label: "Attach inline pictures from the gallery, site and Unsplash", directives: [{ kind: "image", set: { repair: "pictures", mode: "attach" } }], blocker: "missing-asset" },
      { label: "Make a header image", directives: [{ kind: "image", set: { repair: "pictures", mode: "hero" } }], blocker: "missing-asset" },
      { label: "Pick fresh pictures from another source", directives: [{ kind: "image", set: { repair: "pictures", mode: "fresh" } }], blocker: "missing-asset" }
    ]
  },
  {
    row: "dashes",
    id: "blog.dashes",
    title: "No em or en dashes",
    howToPass: "No em dashes or en dashes in the title, snippet or body.",
    manualFix: "Replace each dash with a comma, a period or a colon.",
    ladder: [
      { label: "Replace em and en dashes in code", directives: [{ kind: "text", set: { repair: "replace-dashes" } }], blocker: "unknown" },
      fixGapsStep("the dashes"),
      regenerateStep
    ]
  }
];
function rowCheck(spec) {
  var _a;
  return {
    id: spec.id,
    version: (_a = spec.version) != null ? _a : 1,
    title: spec.title,
    appliesTo: { kinds: ["blog"] },
    run: (input) => rowResult(input.post, spec.row),
    howToPass: spec.howToPass,
    manualFix: spec.manualFix,
    ladder: spec.ladder
  };
}
function hostOf3(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch (e) {
    return "";
  }
}
function pathOf(url) {
  try {
    return normalizeBlogPath(url.startsWith("/") ? url.split(/[?#]/)[0] : new URL(url).pathname);
  } catch (e) {
    return null;
  }
}
function blogBodyLinks(markdown) {
  return [...String(markdown || "").replace(/!\[[^\]]*\]\([^)\s]+\)/g, "").matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
}
function linkedPaths(post) {
  const own = new Set([...post.siteHosts || [], ...(post.offerUrls || []).map(hostOf3)].map((h) => h.replace(/^www\./, "").toLowerCase()).filter(Boolean));
  const out = /* @__PURE__ */ new Set();
  for (const href of blogBodyLinks(post.bodyMarkdown)) {
    if (!href.startsWith("/") && !own.has(hostOf3(href))) continue;
    const p = pathOf(href);
    if (p) out.add(p);
  }
  return out;
}
var blogSiblingLinksCheck = {
  id: "blog.sibling-links",
  version: 1,
  title: "Sibling and cluster links",
  appliesTo: { kinds: ["blog"] },
  run: (input) => {
    var _a;
    const siblings = [...new Set((((_a = input.context) == null ? void 0 : _a.siblingUrls) || []).filter(Boolean))];
    if (!siblings.length) return { pass: true, reason: "No live same-theme posts to link." };
    const linked = linkedPaths(input.post);
    const missing = siblings.filter((url) => {
      const p = pathOf(url);
      return p && !linked.has(p);
    });
    if (!missing.length) return { pass: true, reason: `All ${siblings.length} same-theme posts are linked.`, measured: siblings.length, limit: siblings.length };
    return {
      pass: false,
      measured: siblings.length - missing.length,
      limit: siblings.length,
      reason: `Links ${siblings.length - missing.length} of ${siblings.length} same-theme posts. Missing: ${missing.slice(0, 4).join(", ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: "The body links every live post of the same theme cluster (PLAT-461), plus the internal link floor.",
  manualFix: "Add a sentence linking each missing same-theme post where it deepens the answer.",
  ladder: [
    { label: "Add the missing same-theme links in code", directives: [{ kind: "link", set: { repair: "sibling-links" } }], blocker: "channel-or-brand-rule" },
    fixGapsStep("the same-theme links"),
    regenerateStep
  ]
};
function isDefiniteBrokenLink(status) {
  return status === 404 || status === 410;
}
function blogLinkWarnings(input) {
  var _a;
  const broken = (_a = input.facts) == null ? void 0 : _a.brokenLinks;
  if (!(broken == null ? void 0 : broken.length)) return [];
  const linked = new Set(blogBodyLinks(input.post.bodyMarkdown));
  return broken.filter((b) => linked.has(b.url) && !isDefiniteBrokenLink(b.status)).map((b) => ({ url: b.url, status: b.status }));
}
var blogBrokenLinksCheck = {
  id: "blog.broken-links",
  version: 3,
  title: "No broken links",
  appliesTo: { kinds: ["blog"] },
  run: (input) => {
    var _a;
    const broken = (_a = input.facts) == null ? void 0 : _a.brokenLinks;
    if (!broken) return { pass: true, skipped: true, reason: "Links were not probed at this stage." };
    const linked = new Set(blogBodyLinks(input.post.bodyMarkdown));
    const gone = broken.filter((b) => linked.has(b.url) && isDefiniteBrokenLink(b.status));
    const warn = blogLinkWarnings(input);
    if (!gone.length) {
      return {
        pass: true,
        measured: 0,
        limit: 0,
        reason: warn.length ? `No link is gone. ${warn.length} did not answer this time (warning only): ${warn.slice(0, 4).map((b) => `${b.url} (${b.status})`).join(", ")}.` : "Every link answered."
      };
    }
    return {
      pass: false,
      measured: gone.length,
      limit: 0,
      reason: `${gone.length} link${gone.length === 1 ? " is" : "s are"} gone (404 or 410): ${gone.slice(0, 4).map((b) => `${b.url} (${b.status})`).join(", ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: "No link in the body answers 404 or 410 (the page is gone). A 5xx, a timeout or an unreachable host does not fail the check; it is shown as a warning to look at.",
  manualFix: "Replace each gone link with a live source, or remove the link and keep the words.",
  // PLAT-1102 (PLAT-996): the old rung 1 unlinked only the links the PREVIOUS probe saw, after a writer had already
  // cited a new dead source; the re-probe then failed again, 3 times. Now every rung re-probes after its change,
  // swaps a gone link for a live source the claim still supports (brand hook, verified by the probe) or drops the
  // citation and its attribution clause, and the writer's own new links are probed and dropped when gone.
  ladder: [
    { label: "Swap each gone link for a verified live source, else drop the citation and its attribution (code)", directives: [{ kind: "link", set: { repair: "replace-broken" } }], blocker: "source-material" },
    { label: "Drop every gone citation and its attribution, re-probed after the change (code)", directives: [{ kind: "link", set: { repair: "unlink-broken" } }], blocker: "source-material" },
    regenerateStep
  ]
};
function withLinkWarnings(record, warnings) {
  return warnings.length ? __spreadProps(__spreadValues({}, record), { warnings }) : record;
}
function rawWarnings(record) {
  const w = record && typeof record === "object" ? record.warnings : void 0;
  return Array.isArray(w) ? w.filter((x) => x && typeof x.url === "string").map((x) => ({ url: x.url, status: x.status })) : [];
}
var STOP2 = /* @__PURE__ */ new Set(["a", "an", "the", "and", "or", "for", "to", "of", "in", "on", "with", "your", "you", "how", "what", "is", "are", "it", "by", "at", "from", "that", "this"]);
function topicWords(text) {
  return new Set(
    String(text || "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP2.has(w))
  );
}
function overlap(a, b) {
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const w of a) if (b.has(w)) shared += 1;
  return shared / Math.min(a.size, b.size);
}
var norm = (s) => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
function findDuplicateBlogTopic(post, others) {
  const title = norm(post.title);
  const query = norm(post.targetQuery);
  const slug = norm(post.slug);
  const words2 = topicWords(post.title);
  for (const o of others || []) {
    if (!o || o.id === post.id || o.removed) continue;
    if (slug && norm(o.slug) === slug) return { id: o.id, title: o.title, why: "the same slug" };
    if (title && norm(o.title) === title) return { id: o.id, title: o.title, why: "the same title" };
    if (query && norm(o.targetQuery) === query) return { id: o.id, title: o.title, why: `the same search phrase "${post.targetQuery}"` };
    if (words2.size >= 3 && overlap(words2, topicWords(o.title)) >= 0.85) return { id: o.id, title: o.title, why: "a near-identical title" };
  }
  return null;
}
var blogDuplicateTopicCheck = {
  id: "blog.duplicate-topic",
  version: 1,
  title: "No duplicate topic",
  appliesTo: { kinds: ["blog"] },
  run: (input) => {
    var _a;
    if (!((_a = input.context) == null ? void 0 : _a.otherPosts)) return { pass: true, skipped: true, reason: "No other posts to compare." };
    const dup = findDuplicateBlogTopic(input.post, input.context.otherPosts);
    if (!dup) return { pass: true, reason: "No other post has this topic." };
    return {
      pass: false,
      measured: dup.title,
      limit: "a topic no other post covers",
      reason: `Duplicates "${dup.title}" (${dup.why}).`,
      blocker: "source-material"
    };
  },
  howToPass: "No other post on this blog has the same slug, title or search phrase, or a near-identical title.",
  manualFix: "Pick a different search phrase and angle, or merge this draft into the existing post and remove it.",
  ladder: [
    rewriteStep("angle", "the title, search phrase and angle (a distinct sub-topic)"),
    { label: "Regenerate on the same theme with a different angle", directives: [{ kind: "text", set: { repair: "regenerate", strict: true, angle: "different" } }], blocker: "source-material" },
    { label: "Regenerate on a new topic", directives: [{ kind: "text", set: { repair: "regenerate", strict: true, newTopic: true } }], blocker: "source-material" }
  ]
};
var blogTitleReadsCheck = {
  id: "blog.title-reads",
  version: 2,
  title: "Title reads naturally",
  appliesTo: { kinds: ["blog"] },
  run: (input) => {
    var _a;
    const title = String(input.post.title || "").trim();
    if (!title) return { pass: true, skipped: true, reason: "No title yet." };
    const problems = blogTitleReadsProblems(title);
    const repeated = ((_a = input.context) == null ? void 0 : _a.recentTitles) ? blogTitleRepeatsVerbPattern(title, input.context.recentTitles) : null;
    if (repeated) problems.push(`"${repeated}" already leads more than 1 of the last 5 titles on this blog`);
    if (!problems.length) return { pass: true, reason: "The title reads as natural English.", measured: title };
    return {
      pass: false,
      measured: title,
      limit: "a natural English headline",
      reason: `"${title}": ${problems.join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: "The title is a natural English headline: no verb stuck on a lowercase or imperative fragment, no sentence break or period, one capitalization style, and not the same leading verb as the last few titles.",
  manualFix: "Rewrite the Title field as a plain headline that still contains the search phrase and promises a benefit.",
  // PLAT-1102 (PLAT-993): "High costs associated with fragmented solutions. Reduce Cost" survived tidy (it only
  // drops a trailing period) and two whole-post rewrites. Rung 1 now keeps one clean clause of the title itself;
  // rung 2 is a title-only rewrite (brand hook), accepted only when it reads, fits and keeps the search phrase.
  ladder: [
    { label: "Tidy the title in code: trailing period, and a sentence break keeps one clean clause", directives: [{ kind: "text", set: { repair: "tidy-title" } }, { kind: "text", set: { repair: "fix-title-break" } }], blocker: "unknown" },
    { label: "Rewrite the title only (no other field), as a natural English headline", directives: [{ kind: "text", set: { repair: "title-rewrite" } }], blocker: "source-material" },
    regenerateStep
  ]
};
var blogFirstPersonCheck = {
  id: "blog.first-person-singular",
  version: 1,
  title: "First person singular (I, never we/our/us)",
  appliesTo: { kinds: ["blog"] },
  run: (i) => {
    var _a;
    if (((_a = i.context) == null ? void 0 : _a.voice) !== "i") return { pass: true, reason: "Not a rule on this desk." };
    const p = i.post;
    const hits = findFirstPersonPlural([p.title, p.excerpt, p.seoDescription || "", p.bodyMarkdown].join("\n"));
    if (!hits.length) return { pass: true, reason: "First person singular throughout." };
    return {
      pass: false,
      measured: [...new Set(hits.map((h) => h.term.toLowerCase()))].join(", "),
      limit: "I, my, me",
      reason: `The post says ${hits.slice(0, 3).map((h) => `"${h.excerpt}"`).join("; ")}. It must be first person singular.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "Title, excerpt, snippet and body are first person singular: I, my, me. Never we, our, ours, ourselves or us.",
  manualFix: "Rewrite each we/our/us as I/my/me.",
  ladder: [
    { label: "Rewrite we/our/us as I/my/me in code", directives: [{ kind: "text", set: { repair: "first-person-singular" } }], blocker: "source-material" },
    rewriteStep("voice", "the sentences that say we, our or us"),
    regenerateStep
  ]
};
var BLOG_HERO_ASPECT = { width: 16, height: 9 };
var HERO_ASPECT_TOLERANCE = 0.02;
function blogImageHosts(opts) {
  const host = (u) => {
    try {
      return u ? new URL(u).hostname : "";
    } catch (e) {
      return "";
    }
  };
  return [...new Set([...opts.siteHosts || [], ...opts.staffHosts || [], host(opts.galleryBaseUrl), ...opts.extra || []].map((h) => String(h || "").trim().toLowerCase()).filter(Boolean))];
}
function blogPictures(post) {
  const out = [];
  const hero = String(post.featuredImage || "").trim();
  if (hero) out.push({ url: hero, alt: String(post.featuredImageAlt || post.title || "").trim(), label: "header image", hero: true });
  markdownPictures(post.bodyMarkdown || "").forEach((p, i) => out.push(__spreadProps(__spreadValues({}, p), { label: `inline picture ${i + 1}`, hero: false })));
  return out;
}
function blogImageSubjects(input) {
  var _a;
  if (input.stage === "publish") return [];
  const aspect = ((_a = input.context) == null ? void 0 : _a.heroAspect) === void 0 ? BLOG_HERO_ASPECT : input.context.heroAspect;
  return blogPictures(input.post).map((p) => {
    var _a2, _b, _c, _d;
    const facts = (_b = (_a2 = input.facts) == null ? void 0 : _a2.images) == null ? void 0 : _b[p.url];
    const subject = pictureSubject(p, facts, { caption: "alt", framed: true, hosts: (_d = (_c = input.context) == null ? void 0 : _c.imageHosts) != null ? _d : null });
    if (p.hero && aspect && (facts == null ? void 0 : facts.width) && (facts == null ? void 0 : facts.height) && facts.status && facts.status < 400) {
      const want = aspect.width / aspect.height;
      const off = Math.abs(facts.width / facts.height - want) / want;
      const height = Math.round(facts.width / want);
      subject.size = { width: facts.width, height: off <= HERO_ASPECT_TOLERANCE ? facts.height : height };
      subject.measured = { width: facts.width, height: facts.height };
    }
    return __spreadProps(__spreadValues({}, subject), { hero: p.hero });
  });
}
var BLOG_IMAGE_CHECKS = imagePreflightChecks({ kinds: ["blog"], subjects: blogImageSubjects });
async function probeBlogFacts(post, opts = {}) {
  const [links, images] = await Promise.all([
    probeBlogLinks(post.bodyMarkdown || "", opts),
    probeImages(blogPictures(post).map((p) => p.url), { fetch: opts.fetch, origin: opts.origin }).catch(() => void 0)
  ]);
  return __spreadValues(__spreadValues({}, links), images ? { images } : {});
}
var BLOG_PREFLIGHT_CHECKS = [
  ...ROW_SPECS.map(rowCheck),
  blogTitleReadsCheck,
  blogSiblingLinksCheck,
  blogBrokenLinksCheck,
  blogDuplicateTopicCheck,
  blogFirstPersonCheck,
  ...BLOG_IMAGE_CHECKS
];
function blogPreflightRegistry(extra = []) {
  return createPreflightRegistry([...BLOG_PREFLIGHT_CHECKS, ...extra]);
}
function blogPreflightFingerprint(post) {
  return preflightHash(
    JSON.stringify([
      String(post.title || "").trim(),
      String(post.seoDescription || "").trim(),
      String(post.excerpt || "").trim(),
      stripLeadingBlogH1(String(post.bodyMarkdown || "")).trim(),
      String(post.targetQuery || "").trim(),
      String(post.secondaryKeywords || "").trim(),
      String(post.featuredImage || "").trim(),
      String(post.pillar || "").trim()
    ])
  );
}
function blogPreflightGate(post, record) {
  return preflightGate(readPreflightRecord(record), blogPreflightFingerprint(post));
}
async function checkBlogPreflight(opts) {
  var _a, _b;
  const fingerprint = blogPreflightFingerprint(opts.post);
  const prior = readPreflightRecord(opts.stored);
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const registry = (_b = opts.registry) != null ? _b : blogPreflightRegistry();
  const input = { post: opts.post, stage: opts.stage, context: opts.context, facts: opts.facts };
  const run = await runPreflight(registry, input, { kind: "blog", channel: "blog" });
  const attempts = [{ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures }];
  const record = withLinkWarnings(
    buildPreflightRecord({
      registry,
      target: { kind: "blog", channel: "blog" },
      attempts,
      checks: run.checks,
      pass: run.pass,
      fingerprint,
      at: now(),
      // PLAT-876: the stored record's causes are kept and this check appended.
      cause: { context: blogCauseContext(opts.post.id, opts.cause), inputAt: () => input, previous: prior }
    }),
    blogLinkWarnings(input)
  );
  if (run.pass) return { ok: true, via: "passed", record };
  const failing = run.failures.map((f) => ({
    id: f.checkId,
    label: f.title,
    actual: f.measured === null || f.measured === void 0 ? "" : String(f.measured),
    required: f.limit === null || f.limit === void 0 ? "" : String(f.limit),
    detail: f.reason
  }));
  const rows = failing.map((f) => f.actual || f.required ? `${f.label}: has ${f.actual || "nothing"}, needs ${f.required}.` : `${f.label}: ${f.detail}`);
  return {
    ok: false,
    record,
    body: {
      error: `This post is not ready to publish. Preflight blocks Approve, Schedule and Publish until these pass: ${rows.join(" ")}`.trim(),
      problems: run.failures.map((f) => f.reason),
      failing,
      preflight: blogPreflightSummary(record, null)
    }
  };
}
var TARGET_LABEL = {
  title: "the title",
  pillar: "the content pillar",
  table: "the comparison table",
  citations: "the sentences that need external sources",
  phrase: "the title, the search snippet and the opening",
  secondary: "the secondary keywords and the sentences that use them",
  snippet: "the search snippet",
  opening: "the opening (text before the first H2)",
  headings: "the H2 section headings",
  faq: "the FAQ",
  length: "the shortest sections",
  cta: "the closing call to action",
  angle: "the title, search phrase and angle",
  voice: "the sentences that say we, our or us (write I, my, me)"
};
function blogRepairProblems(mode, failures, opts = {}) {
  const reasons = failures.map((f) => f.reason);
  if (mode === "fix-gaps") return reasons.length ? reasons : ["Bring this post up to the publish rules."];
  if (mode === "rewrite-section") {
    const what = (opts.targets || []).map((t) => TARGET_LABEL[t] || t).join(", ") || "the failing part";
    return [
      `Targeted rewrite: change only ${what}. Keep every other sentence, link and picture word for word.`,
      ...(opts.targets || []).includes("length") ? ["Expand each section under 200 words to 200 to 260 words with concrete steps and examples, so the body lands between 1300 and 1700 words."] : [],
      ...reasons
    ];
  }
  return [
    opts.newTopic ? "Regenerate: write a new post on a different sub-topic of the same theme, with a new title and search phrase." : "Regenerate: write the whole post again from the same search phrase, as a fresh draft that keeps the facts.",
    BLOG_STRICT_LIMITS,
    ...reasons
  ];
}
var DASHES = /\s*[–—]\s*/g;
function replaceBlogDashes(text) {
  return String(text || "").replace(/(\d)\s*[–]\s*(\d)/g, "$1 to $2").replace(DASHES, ", ");
}
function truncateAtWord(text, max) {
  const clean = String(text || "").trim().replace(/\s+/g, " ");
  if (clean.length <= max) return clean;
  let cut2 = clean.slice(0, max + 1);
  const space = cut2.lastIndexOf(" ");
  cut2 = (space > max * 0.5 ? cut2.slice(0, space) : clean.slice(0, max)).trim();
  return cut2.replace(/[\s,;:.-]+$/, "").replace(/\s+(and|or|for|to|of|in|with|the|a|an)$/i, "").trim();
}
function fitBlogSnippet(snippet, excerpt) {
  let s = String(snippet || excerpt || "").trim().replace(/\s+/g, " ");
  if (s.length > 155) {
    const sentence = s.slice(0, 156).lastIndexOf(". ");
    s = sentence >= 119 ? s.slice(0, sentence + 1) : `${truncateAtWord(s, 154)}.`;
  }
  if (s.length < 120) {
    const extra = String(excerpt || "").trim().replace(/\s+/g, " ");
    for (const sentence of extra.split(new RegExp("(?<=[.!?])\\s+"))) {
      if (!sentence || s.includes(sentence)) continue;
      const next = `${s.replace(/[.]?$/, ".")} ${sentence}`.trim();
      if (next.length > 155) {
        const room = 155 - s.length - 2;
        if (room > 20) s = `${s.replace(/[.]?$/, ".")} ${truncateAtWord(sentence, room - 1)}.`;
        break;
      }
      s = next;
      if (s.length >= 120) break;
    }
  }
  return s;
}
function unlinkBlogUrls(markdown, urls) {
  if (!urls.length) return markdown;
  const dead = new Set(urls);
  return String(markdown || "").replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (all, bang, text, url) => bang || !dead.has(url) ? all : text);
}
function addBlogSiblingLinks(post, siblingUrls) {
  const linked = linkedPaths(post);
  const missing = [...new Set(siblingUrls)].filter((url) => {
    const p = pathOf(url);
    return p && !linked.has(p);
  });
  if (!missing.length) return { bodyMarkdown: post.bodyMarkdown, added: [] };
  const lines = post.bodyMarkdown.replace(/\r\n/g, "\n").split("\n");
  const h2 = lines.map((l, i) => /^##(?!#)[ \t]+\S/.test(l) ? i : -1).filter((i) => i >= 0);
  const faqAt = lines.findIndex((l) => /^##\s+Frequently asked questions\s*$/i.test(l));
  const sections = h2.filter((i) => faqAt === -1 || i < faqAt);
  const inserts = missing.map((url, n) => {
    const slug = (pathOf(url) || "").split("/").filter(Boolean).pop() || "related post";
    const label = slug.replace(/[-_]+/g, " ");
    const text = `Related reading: [${label}](${url}).`;
    if (!sections.length) return { at: 0, text };
    const start = sections[Math.min(n + 1, sections.length - 1)];
    const next = h2.find((i) => i > start);
    return { at: next === void 0 ? lines.length : next, text };
  });
  inserts.sort((a, b) => b.at - a.at);
  for (const ins of inserts) lines.splice(ins.at, 0, "", ins.text, "");
  return { bodyMarkdown: lines.join("\n").replace(/\n{3,}/g, "\n\n"), added: missing };
}
var IMG = /!\[[^\]]*\]\([^)\s]+\)/g;
function keepBlogPictures(before, after) {
  const old = String(before || "").match(IMG) || [];
  const now = new Set(String(after || "").match(IMG) || []);
  const lost = old.filter((img) => !now.has(img));
  if (!lost.length) return after;
  const blocks = after.split(/\n{2,}/);
  const h2s = blocks.map((b, i) => /^##(?!#)\s/.test(b) ? i : -1).filter((i) => i >= 0);
  const spots = [h2s[1], h2s[3]].filter((i) => typeof i === "number");
  const out = [...blocks];
  lost.forEach((img, n) => {
    const at = spots[n];
    if (at !== void 0 && at + 1 < out.length) out[at + 1] = `${out[at + 1]}

${img}`;
    else out.splice(Math.max(0, out.length - 1), 0, img);
  });
  return out.join("\n\n");
}
function repairOf(d2) {
  return String(d2.set.repair || "");
}
async function applyBlogDirectives(input, directives, failures, hooks = {}, attempt = 1) {
  var _a, _b, _c, _d, _e;
  let post = __spreadValues({}, input.post);
  const unsupported = [];
  const regen = directives.find((d2) => repairOf(d2) === "regenerate");
  const rewrites = directives.filter((d2) => repairOf(d2) === "rewrite-section");
  const fix = directives.find((d2) => repairOf(d2) === "fix-gaps");
  const writerDirectives = [regen, ...rewrites, fix].filter(Boolean);
  if (writerDirectives.length) {
    const mode = regen ? "regenerate" : rewrites.length ? "rewrite-section" : "fix-gaps";
    const targets = rewrites.map((d2) => String(d2.set.target || "")).filter(Boolean);
    const newTopic = Boolean(regen == null ? void 0 : regen.set.newTopic);
    if (!hooks.repair) {
      for (const d2 of writerDirectives) {
        unsupported.push({ directive: d2, reason: "This desk has no blog writer, so a Fix gaps repair, rewrite or regenerate cannot run here.", blocker: "missing-generator-option" });
      }
    } else {
      const patch = await hooks.repair({
        post,
        mode,
        problems: blogRepairProblems(mode, failures, { targets, newTopic }),
        targets,
        strict: mode === "regenerate",
        newTopic,
        attempt
      });
      if (patch) {
        const body = patch.bodyMarkdown !== void 0 ? keepBlogPictures(post.bodyMarkdown, patch.bodyMarkdown) : post.bodyMarkdown;
        post = __spreadProps(__spreadValues(__spreadValues({}, post), patch), { bodyMarkdown: body });
        if (patch.bodyMarkdown !== void 0 && hooks.facts) {
          const fresh = await hooks.facts(post).catch(() => null);
          const dead = ((fresh == null ? void 0 : fresh.brokenLinks) || []).filter((b) => isDefiniteBrokenLink(b.status)).map((b) => b.url);
          let body2 = post.bodyMarkdown;
          for (const u of dead) body2 = blogDropCitation(body2, u);
          if (body2 !== post.bodyMarkdown) post = __spreadProps(__spreadValues({}, post), { bodyMarkdown: body2 });
        }
      } else {
        for (const d2 of writerDirectives) unsupported.push({ directive: d2, reason: "The writer returned no repaired draft.", blocker: "unknown" });
      }
    }
  }
  for (const d2 of directives) {
    const r = repairOf(d2);
    if (r === "strip-h1") post = __spreadProps(__spreadValues({}, post), { bodyMarkdown: stripLeadingBlogH1(post.bodyMarkdown) });
    else if (r === "replace-dashes") {
      post = __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, post), {
        title: replaceBlogDashes(post.title),
        excerpt: replaceBlogDashes(post.excerpt)
      }), post.seoDescription !== void 0 ? { seoDescription: replaceBlogDashes(post.seoDescription) } : {}), {
        bodyMarkdown: replaceBlogDashes(post.bodyMarkdown)
      });
    } else if (r === "first-person-singular") {
      post = __spreadProps(__spreadValues(__spreadProps(__spreadValues({}, post), {
        title: toFirstPersonSingular(post.title),
        excerpt: toFirstPersonSingular(post.excerpt)
      }), post.seoDescription !== void 0 ? { seoDescription: toFirstPersonSingular(post.seoDescription) } : {}), {
        bodyMarkdown: toFirstPersonSingular(post.bodyMarkdown)
      });
    } else if (r === "truncate") {
      const max = Number(d2.set.max) || 60;
      post = __spreadProps(__spreadValues({}, post), { title: truncateAtWord(post.title, max) });
    } else if (r === "tidy-title") {
      post = __spreadProps(__spreadValues({}, post), { title: tidyBlogTitle(post.title) });
    } else if (r === "fit-snippet") {
      post = __spreadProps(__spreadValues({}, post), { seoDescription: fitBlogSnippet(post.seoDescription || "", post.excerpt) });
    } else if (r === "unlink-broken" || r === "replace-broken") {
      const fresh = hooks.facts ? await hooks.facts(post).catch(() => null) : null;
      const dead = [...new Set([...((_a = input.facts) == null ? void 0 : _a.brokenLinks) || [], ...(fresh == null ? void 0 : fresh.brokenLinks) || []].filter((b) => isDefiniteBrokenLink(b.status)).map((b) => b.url))].filter(
        (u) => blogBodyLinks(post.bodyMarkdown).includes(u)
      );
      let body = post.bodyMarkdown;
      for (const url of dead) {
        let swapped = false;
        if (r === "replace-broken" && hooks.liveSource) {
          const live = await hooks.liveSource({ url, sentence: blogSentenceWithLink(body, url), post }).catch(() => null);
          if (live && live !== url && /^https?:\/\//i.test(live) && hooks.facts) {
            const candidate = blogSwapLink(body, url, live);
            const probe = await hooks.facts(__spreadProps(__spreadValues({}, post), { bodyMarkdown: candidate })).catch(() => null);
            const stillBad = !probe || (probe.brokenLinks || []).some((b) => b.url === live);
            if (!stillBad) {
              body = candidate;
              swapped = true;
            }
          }
        }
        if (!swapped) body = blogDropCitation(body, url);
      }
      post = __spreadProps(__spreadValues({}, post), { bodyMarkdown: body });
    } else if (r === "insert-table") {
      const withTable = blogTableFromContent(post.bodyMarkdown);
      if (withTable) post = __spreadProps(__spreadValues({}, post), { bodyMarkdown: withTable });
      else unsupported.push({ directive: d2, reason: "The post has no labelled list, subsections or sections to build a comparison table from (nothing is invented).", blocker: "source-material" });
    } else if (r === "fix-title-break") {
      post = __spreadProps(__spreadValues({}, post), { title: blogTitleWithoutBreak(post.title, post.targetQuery) });
    } else if (r === "title-rewrite") {
      const problems = blogTitleReadsProblems(post.title);
      const ask = hooks.rewriteTitle ? hooks.rewriteTitle : hooks.repair ? async (req) => {
        var _a2;
        const patch = await hooks.repair({ post: req.post, mode: "rewrite-section", problems: blogRepairProblems("rewrite-section", failures, { targets: ["title"] }), targets: ["title"], strict: false, newTopic: false, attempt: req.attempt });
        return (_a2 = patch == null ? void 0 : patch.title) != null ? _a2 : null;
      } : null;
      if (!ask) {
        unsupported.push({ directive: d2, reason: "This desk has no title-only rewrite and no writer.", blocker: "missing-generator-option" });
      } else {
        const next = await ask({ post, problems: problems.length ? problems : failures.map((f) => f.reason), attempt });
        const bad = next === null ? ["the writer returned no title"] : blogTitleRewriteProblems(next, { title: post.title, searchPhrase: post.targetQuery });
        if (next !== null && !bad.length) post = __spreadProps(__spreadValues({}, post), { title: tidyBlogTitle(next) });
        else unsupported.push({ directive: d2, reason: `The title-only rewrite was not used: ${bad.join("; ")}.`, blocker: "source-material" });
      }
    }
  }
  if (directives.some((d2) => repairOf(d2) === "sibling-links")) {
    const siblings = ((_b = input.context) == null ? void 0 : _b.siblingUrls) || [];
    const out = addBlogSiblingLinks(post, siblings);
    if (!out.added.length && siblings.length) {
      unsupported.push({ directive: { kind: "link", set: { repair: "sibling-links" } }, reason: "Every same-theme link it could add is already there or is not on this site.", blocker: "channel-or-brand-rule" });
    }
    post = __spreadProps(__spreadValues({}, post), { bodyMarkdown: out.bodyMarkdown });
  }
  if (directives.some((d2) => repairOf(d2) === "link-floor")) {
    const candidates = [...((_c = input.context) == null ? void 0 : _c.siblingUrls) || [], ...((_d = input.context) == null ? void 0 : _d.relatedUrls) || []];
    const out = ensureBlogInternalLinkFloor(post, candidates);
    if (((_e = input.context) == null ? void 0 : _e.voice) === "i") out.bodyMarkdown = out.bodyMarkdown.replace(/\bSee our \[/g, "See my [");
    if (!out.added.length) {
      unsupported.push({
        directive: { kind: "link", set: { repair: "link-floor" } },
        reason: "No offer page or other post on this site was left to link (all are linked, the homepage, or the call to action).",
        blocker: "missing-asset"
      });
    }
    post = __spreadProps(__spreadValues({}, post), { bodyMarkdown: out.bodyMarkdown });
  }
  for (const d2 of directives.filter((x) => x.kind === "image" && !repairOf(x))) {
    const r = await applyBlogImageDirective(__spreadProps(__spreadValues({}, input), { post }), d2, hooks, attempt);
    post = r.post;
    unsupported.push(...r.unsupported);
  }
  for (const d2 of directives.filter((x) => repairOf(x) === "pictures")) {
    const mode = String(d2.set.mode || "attach");
    if (!hooks.pictures) {
      unsupported.push({ directive: d2, reason: "This desk cannot pick or make pictures on its own.", blocker: "missing-generator-option" });
      continue;
    }
    const patch = await hooks.pictures({ post, mode, attempt });
    if (patch) post = __spreadValues(__spreadValues({}, post), patch);
    else unsupported.push({ directive: d2, reason: `No ${mode === "hero" ? "header image" : "picture"} was found or made.`, blocker: "missing-asset" });
  }
  return { post, unsupported };
}
function badPictures(input, d2) {
  const subjects = blogImageSubjects(__spreadProps(__spreadValues({}, input), { stage: input.stage === "publish" ? "approve" : input.stage }));
  const s = d2.set;
  if (s.replace === "unconfirmed" || s.drop === "unconfirmed") return subjects.filter((x) => x.gallery && x.confirmed === false);
  if (s.exactSize) return subjects.filter((x) => x.size && x.measured && (x.size.width !== x.measured.width || x.size.height !== x.measured.height));
  return subjects.filter((x) => x.framed && typeof x.stillProblem === "string" && x.stillProblem !== "");
}
async function applyBlogImageDirective(input, d2, hooks, attempt) {
  let post = input.post;
  const unsupported = [];
  const s = d2.set;
  if (s.addCaption) {
    if (!String(post.featuredImageAlt || "").trim() && post.featuredImage) post = __spreadProps(__spreadValues({}, post), { featuredImageAlt: altTextFrom(post.title, post.targetQuery) });
    let body = post.bodyMarkdown;
    const lines = body.split("\n");
    for (const p of markdownPictures(body).filter((x) => x.alt.length < 3)) {
      const at = lines.findIndex((l) => l.includes(p.url));
      const heading = lines.slice(0, Math.max(0, at)).reverse().find((l) => /^#{2,4}\s/.test(l));
      body = setMarkdownPictureAlt(body, p.url, altTextFrom(heading, post.title));
    }
    return { post: __spreadProps(__spreadValues({}, post), { bodyMarkdown: body }), unsupported };
  }
  const bad = badPictures(input, d2);
  if (!bad.length) return { post, unsupported };
  const drop = (p) => {
    let next2 = __spreadValues({}, p);
    for (const b of bad) next2 = b.hero ? __spreadProps(__spreadValues({}, next2), { featuredImage: "", featuredImageAlt: "" }) : __spreadProps(__spreadValues({}, next2), { bodyMarkdown: dropMarkdownPicture(next2.bodyMarkdown, b.url) });
    return next2;
  };
  if (s.drop === "unconfirmed") return { post: drop(post), unsupported };
  if (s.refit) {
    unsupported.push({ directive: d2, reason: "This desk cannot refit a blog picture to its canvas.", blocker: "missing-generator-option" });
    return { post, unsupported };
  }
  if (!hooks.pictures) {
    unsupported.push({ directive: d2, reason: "This desk cannot pick or make pictures on its own.", blocker: "missing-generator-option" });
    return { post, unsupported };
  }
  const generate = s.source === "generate";
  let next = drop(post);
  if (bad.some((b) => b.hero)) {
    const patch = await hooks.pictures({ post: next, mode: generate ? "hero" : "attach", attempt });
    if (patch) next = __spreadValues(__spreadValues({}, next), patch);
  }
  if (bad.some((b) => !b.hero)) {
    const patch = await hooks.pictures({ post: next, mode: generate ? "fresh" : "attach", attempt });
    if (patch) next = __spreadValues(__spreadValues({}, next), patch);
  }
  if (next.featuredImage === post.featuredImage && next.bodyMarkdown === post.bodyMarkdown) {
    unsupported.push({ directive: d2, reason: "No replacement picture was found or made.", blocker: "missing-asset" });
    return { post, unsupported };
  }
  return { post: next, unsupported };
}
function readBlogPreflightJob(raw) {
  if (!raw || typeof raw !== "object") return null;
  const j = raw;
  if (j.schema !== 1 || typeof j.key !== "string" || j.status !== "queued" && j.status !== "running") return null;
  return __spreadValues(__spreadValues(__spreadProps(__spreadValues({
    schema: 1,
    key: j.key,
    stage: ["draft", "approve", "schedule", "publish"].includes(String(j.stage)) ? j.stage : "draft",
    status: j.status,
    startedAt: String(j.startedAt || "")
  }, j.leaseUntil ? { leaseUntil: String(j.leaseUntil) } : {}), {
    attempts: Array.isArray(j.attempts) ? j.attempts : [],
    tried: Array.isArray(j.tried) ? j.tried.map(String) : [],
    usedSteps: j.usedSteps && typeof j.usedSteps === "object" ? j.usedSteps : {},
    checks: Array.isArray(j.checks) ? j.checks.map(String) : []
  }), j.slot !== void 0 ? { slot: j.slot === null ? null : String(j.slot) } : {}), j.reason ? { reason: String(j.reason) } : {});
}
function newBlogPreflightJob(postId, opts = {}) {
  var _a, _b;
  const at = ((_a = opts.now) != null ? _a : /* @__PURE__ */ new Date()).toISOString();
  return __spreadValues(__spreadValues({
    schema: 1,
    key: `${postId}@${at}`,
    stage: (_b = opts.stage) != null ? _b : "draft",
    status: "queued",
    startedAt: at,
    attempts: [],
    tried: [],
    usedSteps: {},
    checks: []
  }, opts.slot !== void 0 ? { slot: opts.slot } : {}), opts.reason ? { reason: opts.reason } : {});
}
async function stepBlogPreflight(opts) {
  var _a, _b, _c, _d, _e;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const registry = (_b = opts.registry) != null ? _b : blogPreflightRegistry();
  const target = { kind: "blog", channel: "blog" };
  const job = __spreadProps(__spreadValues({}, opts.job), { status: "running", attempts: [...opts.job.attempts], tried: [...opts.job.tried], usedSteps: __spreadValues({}, opts.job.usedSteps) });
  let post = opts.post;
  let facts = opts.facts;
  if (!facts && ((_c = opts.hooks) == null ? void 0 : _c.facts)) facts = await opts.hooks.facts(post).catch(() => void 0);
  const input = () => ({ post, stage: job.stage, context: opts.context, facts });
  const finish = (pass2) => {
    var _a2;
    return {
      job,
      post,
      record: withLinkWarnings(
        buildPreflightRecord({
          registry,
          target,
          attempts: job.attempts,
          checks: job.checks,
          pass: pass2,
          fingerprint: blogPreflightFingerprint(post),
          at: now(),
          cause: { context: blogCauseContext(post.id, opts.cause), inputAt: () => input(), previous: (_a2 = opts.previous) != null ? _a2 : null }
        }),
        blogLinkWarnings({ post, facts })
      )
    };
  };
  if (!job.attempts.length) {
    const run = await runPreflight(registry, input(), target);
    job.checks = run.checks;
    job.attempts.push({ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures });
    return run.pass ? finish(true) : { job, post, record: null };
  }
  const last = job.attempts[job.attempts.length - 1];
  const max = Math.min((_d = opts.maxRetries) != null ? _d : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  if (!last.failures.length) return finish(true);
  const n = job.attempts.length;
  if (n > max) return finish(false);
  const used = new Map(Object.entries(job.usedSteps));
  const pick = nextDirectives(registry, last.failures, n, new Set(job.tried), used);
  if (!pick) return finish(false);
  job.tried.push(pick.key);
  for (const s of pick.steps) job.usedSteps[s.checkId] = s.step;
  const attempt = { n, at: now().toISOString(), directives: pick.directives, steps: pick.steps, failures: last.failures };
  try {
    const applied = await applyBlogDirectives(input(), pick.directives, last.failures, opts.hooks, n);
    post = applied.post;
    if (applied.unsupported.length) attempt.unsupported = applied.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
    if ((_e = opts.hooks) == null ? void 0 : _e.facts) facts = await opts.hooks.facts(post).catch(() => facts);
    const run = await runPreflight(registry, input(), target);
    job.checks = run.checks;
    attempt.failures = run.failures;
  } catch (err) {
    attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
  }
  job.attempts.push(attempt);
  if (!attempt.failures.length) return finish(true);
  if (job.attempts.length > max) return finish(false);
  return { job, post, record: null };
}
async function preflightBlogPost(opts) {
  var _a;
  let job = newBlogPreflightJob(opts.post.id, { stage: opts.stage, now: (_a = opts.now) == null ? void 0 : _a.call(opts) });
  let post = opts.post;
  for (let i = 0; i <= PREFLIGHT_MAX_RETRIES + 1; i++) {
    const out = await stepBlogPreflight(__spreadProps(__spreadValues({}, opts), { job, post, maxRetries: opts.retry === false ? 0 : void 0 }));
    job = out.job;
    post = out.post;
    if (out.record) return { record: out.record, post, changed: blogPreflightFingerprint(post) !== blogPreflightFingerprint(opts.post) };
  }
  throw new Error("Blog preflight did not finish.");
}
async function announce(notify, post, e) {
  var _a;
  if (!(notify == null ? void 0 : notify.sink)) return;
  try {
    await notify.sink(__spreadValues({
      brand: notify.brand,
      brandLabel: notify.brandLabel,
      desk: notify.desk || "Blog",
      itemId: post.id,
      itemTitle: String(post.title || post.slug || post.id).replace(/\s+/g, " ").slice(0, 80),
      itemUrl: ((_a = notify.itemUrl) == null ? void 0 : _a.call(notify, post)) || ""
    }, e));
  } catch (err) {
    console.error("[blog-preflight] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
  }
}
async function announceBlogNeedsReview(record, post, notify) {
  var _a;
  if (!notify) return;
  const body = renderPreflightMarkdown(record, {
    id: post.id,
    title: post.title || post.slug || post.id,
    url: (_a = notify.itemUrl) == null ? void 0 : _a.call(notify, post),
    brand: notify.brandLabel || notify.brand,
    desk: notify.desk || "Blog"
  });
  await announce(notify, post, { event: "failed", checkIds: record.review.map((r) => r.checkId), body });
}
async function announceBlogPreflightPassed(prior, post, notify, reason = "Passed preflight after a change.") {
  await announce(notify, post, { event: "passed", checkIds: prior.review.map((r) => r.checkId), body: "Preflight passed.", reason });
}
function blogPreflightSummary(record, job, post) {
  const j = readBlogPreflightJob(job);
  const r = readPreflightRecord(record);
  if (j) return { status: j.status, at: j.startedAt, retries: Math.max(0, j.attempts.length - 1), review: [], howToPass: [] };
  if (!r) return { status: "none", retries: 0, review: [], howToPass: [] };
  const stale = Boolean(post && r.fingerprint && blogPreflightFingerprint(post) !== r.fingerprint);
  return __spreadValues(__spreadValues(__spreadValues({
    status: r.status,
    at: r.at,
    retries: Math.max(0, r.attempts.length - 1),
    review: r.review,
    howToPass: r.howToPass
  }, r.override ? { override: { by: r.override.by, at: r.override.at, reason: r.override.reason } } : {}), stale ? { stale } : {}), rawWarnings(record).length ? { warnings: rawWarnings(record) } : {});
}
var CHANGED_KEYS = ["title", "excerpt", "bodyMarkdown", "seoDescription", "targetQuery", "secondaryKeywords", "pillar", "featuredImage", "featuredImageAlt", "slug"];
function diffPatch(before, after) {
  const patch = {};
  for (const k of CHANGED_KEYS) if (after[k] !== before[k]) patch[k] = after[k];
  return patch;
}
async function queueBlogPreflight(store2, id, opts = {}) {
  var _a;
  const loaded = await store2.load(id);
  if (!loaded) return null;
  const running = readBlogPreflightJob(loaded.job);
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  if (running && running.leaseUntil && new Date(running.leaseUntil).getTime() > now.getTime()) return running;
  const job = newBlogPreflightJob(loaded.post.id, __spreadProps(__spreadValues({}, opts), { now }));
  await store2.save(id, { patch: {}, job });
  return job;
}
async function runBlogPreflightJob(id, opts) {
  var _a, _b, _c, _d, _e, _f, _g;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = (_b = opts.budgetMs) != null ? _b : 2e5;
  const leaseMs = (_c = opts.leaseMs) != null ? _c : 28e4;
  let steps = 0;
  for (; ; ) {
    const loaded = await opts.store.load(id);
    if (!loaded) return { id, status: "missing", retries: 0, note: "The post is gone." };
    let job = readBlogPreflightJob(loaded.job);
    if (!job) {
      const r = readPreflightRecord(loaded.record);
      return { id, status: r ? r.status : "idle", retries: r ? Math.max(0, r.attempts.length - 1) : 0, note: r ? `Preflight ${r.status}.` : "No preflight queued." };
    }
    const t = now().getTime();
    if (steps === 0 && job.leaseUntil && new Date(job.leaseUntil).getTime() > t) {
      return { id, status: "busy", retries: Math.max(0, job.attempts.length - 1), note: "Another worker is running this preflight." };
    }
    if (steps > 0 && t - started >= budget) {
      await opts.store.save(id, { patch: {}, job: __spreadProps(__spreadValues({}, job), { status: "queued", leaseUntil: void 0 }) });
      return { id, status: "pending", retries: Math.max(0, job.attempts.length - 1), note: "Paused between retries; the next sweep resumes it." };
    }
    job = __spreadProps(__spreadValues({}, job), { status: "running", leaseUntil: new Date(t + leaseMs).toISOString() });
    await opts.store.save(id, { patch: {}, job });
    const context = opts.store.context ? await opts.store.context(loaded.post).catch(() => void 0) : void 0;
    const out = await stepBlogPreflight({
      job,
      post: loaded.post,
      context,
      hooks: opts.hooks,
      registry: opts.registry,
      now,
      // PLAT-876: the causes name the writer; the stored record's causes are kept and appended to.
      cause: __spreadProps(__spreadValues({}, opts.cause), { desk: ((_d = opts.cause) == null ? void 0 : _d.desk) || ((_e = opts.notify) == null ? void 0 : _e.desk) || "Blog", brand: ((_f = opts.cause) == null ? void 0 : _f.brand) || ((_g = opts.notify) == null ? void 0 : _g.brand) }),
      previous: readPreflightRecord(loaded.record)
    });
    steps += 1;
    const patch = diffPatch(loaded.post, out.post);
    if (!out.record) {
      await opts.store.save(id, { patch, job: __spreadProps(__spreadValues({}, out.job), { leaseUntil: void 0 }) });
      continue;
    }
    const record = out.record;
    await opts.store.save(id, { patch, job: null, record });
    const prior = readPreflightRecord(loaded.record);
    if (record.status === "needs_review") {
      await announceBlogNeedsReview(record, out.post, opts.notify);
      return { id, status: "needs_review", retries: Math.max(0, record.attempts.length - 1), note: `Needs review: ${record.review.map((r) => r.checkId).join(", ")}.` };
    }
    if ((prior == null ? void 0 : prior.status) === "needs_review") await announceBlogPreflightPassed(prior, out.post, opts.notify);
    if (opts.onPassed) {
      try {
        await opts.onPassed(out.post, out.job, record);
      } catch (err) {
        console.error("[blog-preflight] auto-proceed failed", id, err instanceof Error ? err.message.slice(0, 200) : err);
      }
    }
    return { id, status: "passed", retries: Math.max(0, record.attempts.length - 1), note: "Preflight passed." };
  }
}
async function sweepBlogPreflightJobs(ids, opts) {
  var _a, _b;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const started = now().getTime();
  const budget = (_b = opts.budgetMs) != null ? _b : 2e5;
  const out = [];
  for (const id of ids) {
    const left = budget - (now().getTime() - started);
    if (left <= 0) break;
    out.push(await runBlogPreflightJob(id, __spreadProps(__spreadValues({}, opts), { budgetMs: left })));
  }
  return out;
}
function blogPreflightJobWaiting(job, now = /* @__PURE__ */ new Date()) {
  const j = readBlogPreflightJob(job);
  if (!j) return false;
  return !j.leaseUntil || new Date(j.leaseUntil).getTime() <= now.getTime();
}
async function probeBlogLinks(markdown, opts = {}) {
  var _a, _b, _c, _d;
  const f = (_a = opts.fetch) != null ? _a : typeof fetch === "function" ? fetch : null;
  if (!f) return {};
  const links = [...new Set(blogBodyLinks(markdown))].filter((u) => /^https?:\/\//i.test(u) || opts.origin && u.startsWith("/")).slice(0, (_b = opts.max) != null ? _b : 25);
  const broken = [];
  const timeout = (_c = opts.timeoutMs) != null ? _c : 6e3;
  const one = async (url) => {
    const abs = url.startsWith("/") ? `${String(opts.origin).replace(/\/$/, "")}${url}` : url;
    const go = async (method) => {
      const ctl = typeof AbortController === "function" ? new AbortController() : null;
      const timer = ctl ? setTimeout(() => ctl.abort(), timeout) : null;
      try {
        const res = await f(abs, __spreadValues({ method, redirect: "follow" }, ctl ? { signal: ctl.signal } : {}));
        return res.status;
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
  };
  const queue = [...links];
  const workers = Array.from({ length: Math.min((_d = opts.concurrency) != null ? _d : 4, queue.length) }, async () => {
    while (queue.length) await one(queue.shift());
  });
  await Promise.all(workers);
  return { brokenLinks: broken };
}
function blogDraftGreen(post, record, job) {
  if (readBlogPreflightJob(job)) return false;
  const gate = blogPreflightGate(post, record);
  return gate.ok && gate.via === "passed";
}
function blogChecklistRows(checks) {
  const specByRow = new Map(ROW_SPECS.map((s) => [s.row, s]));
  return checks.map((c) => {
    var _a, _b;
    const spec = specByRow.get(c.id);
    const group = preflightGroupOf({ id: (spec == null ? void 0 : spec.id) || `blog.${c.id}` }) || "Copy";
    return {
      id: (spec == null ? void 0 : spec.id) || `blog.${c.id}`,
      version: 1,
      title: (spec == null ? void 0 : spec.title) || c.label,
      group: c.id === "picture" ? "Media" : group,
      state: c.ok ? "pass" : "fail",
      source: "live",
      measured: (_a = c.actual) != null ? _a : null,
      limit: (_b = c.required) != null ? _b : null,
      reason: c.detail,
      howToPass: (spec == null ? void 0 : spec.howToPass) || c.detail,
      manualFix: (spec == null ? void 0 : spec.manualFix) || "",
      retries: []
    };
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BLOG_HERO_ASPECT,
  BLOG_IMAGE_CHECKS,
  BLOG_OVERFLOW_WEEKS,
  BLOG_POST_GENERATOR,
  BLOG_PREFLIGHT_CHECKS,
  BLOG_STRICT_LIMITS,
  addBlogSiblingLinks,
  announceBlogNeedsReview,
  announceBlogPreflightPassed,
  applyBlogDirectives,
  blogBodyLinks,
  blogBrokenLinksCheck,
  blogCauseContext,
  blogCauseInputs,
  blogChecklistRows,
  blogDraftGreen,
  blogDuplicateTopicCheck,
  blogFirstPersonCheck,
  blogImageHosts,
  blogImageSubjects,
  blogLinkWarnings,
  blogPictures,
  blogPreflightFingerprint,
  blogPreflightGate,
  blogPreflightJobWaiting,
  blogPreflightRegistry,
  blogPreflightSummary,
  blogRepairProblems,
  blogSiblingLinksCheck,
  blogTitleReadsCheck,
  checkBlogPreflight,
  findDuplicateBlogTopic,
  fitBlogSnippet,
  isDefiniteBrokenLink,
  keepBlogPictures,
  newBlogPreflightJob,
  placeGreenBlogDraft,
  planBlogSlotSweep,
  planGreenBlogSlot,
  preflightBlogPost,
  probeBlogFacts,
  probeBlogLinks,
  queueBlogPreflight,
  readBlogPreflightJob,
  readPreflightRecord,
  replaceBlogDashes,
  runBlogPreflightJob,
  stepBlogPreflight,
  sweepBlogPreflightJobs,
  sweepGreenBlogDrafts,
  truncateAtWord,
  unlinkBlogUrls
});
