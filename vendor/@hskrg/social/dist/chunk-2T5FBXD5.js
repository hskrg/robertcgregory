import {
  SOCIAL_PACKAGE_VERSION,
  applySocialDirectives,
  publishPlatformIdCheck,
  socialDirectiveSupport,
  socialPreflightKind,
  socialPreflightRegistry
} from "./chunk-PJKTVM23.js";
import {
  stampedVideoTiming
} from "./chunk-H4H2ET7G.js";
import {
  appendPreflightCauseAttempts,
  createPreflightRegistry,
  preflightGate,
  preflightHash,
  readPreflightRecord,
  renderPreflightMarkdown,
  runPreflightWithRetries
} from "./chunk-VWYTJOEE.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/final-qa-version.ts
var FINAL_QA_MODEL = "gemini-2.5-flash";
var FINAL_QA_PROMPT_VERSION = "final-qa/v2";

// src/preflight/cause.ts
var PKG = "@hskrg/social";
var FINAL_QA_CAUSE = { fn: "runSocialFinalQa", pkg: PKG, version: SOCIAL_PACKAGE_VERSION, template: FINAL_QA_PROMPT_VERSION, model: FINAL_QA_MODEL };
var str = (v, max = 60) => typeof v === "string" ? v.trim().slice(0, max) : typeof v === "number" && Number.isFinite(v) ? String(v) : "";
var obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : {};
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
function socialCausePart(checkId) {
  if (/^video\.|^youtube\.thumbnail/.test(checkId)) return "video";
  if (/^image\.|^media\./.test(checkId)) return "image";
  return "text";
}
function explicitOrigin(m) {
  const o = obj(m.origin);
  const fn = str(o.fn, 80);
  if (!fn) return null;
  const g = { fn };
  for (const k of ["pkg", "version", "template", "promptHash", "model"]) if (str(o[k], 80)) g[k] = str(o[k], 80);
  return g;
}
function kitTemplate(m) {
  const g = obj(m.generation);
  if (str(g.presetId)) return `preset:${str(g.presetId)}`;
  if (str(g.kitId)) return `kit:${str(g.kitId)}${str(g.kitUpdatedAt) ? `@${str(g.kitUpdatedAt).slice(0, 10)}` : ""}`;
  return "";
}
function socialCauseGenerator(aiMeta, checkId) {
  const m = obj(aiMeta);
  if (checkId === "qa.model" || checkId === "qa.opening-quote") return __spreadValues({}, FINAL_QA_CAUSE);
  const explicit = explicitOrigin(m);
  if (explicit) return explicit;
  const part = socialCausePart(checkId);
  if (part === "video" && (m.videoRenderVersion != null || str(m.renderHash))) {
    const rv = str(m.videoRenderVersion);
    const pkgVersion = str(m.videoRenderPkg, 20);
    return __spreadValues({
      fn: "renderSocialVideo",
      pkg: PKG
    }, pkgVersion ? __spreadValues({ version: pkgVersion }, rv ? { template: `render-v${rv}` } : {}) : rv ? { version: rv } : {});
  }
  if (part === "image" && str(m.imageSource)) {
    const source = str(m.imageSource);
    return __spreadValues(__spreadValues({
      fn: source === "ai" ? "generatePostImage" : `image:${source}`,
      pkg: PKG
    }, str(m.imageModel) ? { model: str(m.imageModel) } : {}), str(m.imageMixSource) ? { template: `mix:${str(m.imageMixSource)}` } : {});
  }
  const template = kitTemplate(m);
  const withTemplate = (g) => template && !g.template ? __spreadProps(__spreadValues({}, g), { template }) : g;
  if (m.laneReuse) return withTemplate({ fn: "laneReuse", pkg: PKG });
  if (str(m.recycledFrom)) return withTemplate({ fn: "recycle", pkg: PKG });
  if (m.feedPack) return withTemplate({ fn: "feedPack", pkg: PKG });
  if (m.post && (m.contract != null || str(m.model))) {
    return withTemplate(__spreadValues(__spreadValues(__spreadValues({
      fn: "draftAiPost",
      pkg: PKG
    }, str(m.contract) ? { version: str(m.contract) } : {}), str(m.promptHash, 64) ? { promptHash: str(m.promptHash, 64) } : {}), str(m.model) ? { model: str(m.model) } : {}));
  }
  for (const k of ["generator", "generatedBy", "source", "contentSource"]) {
    if (str(m[k])) return withTemplate({ fn: str(m[k], 80) });
  }
  if (str(m.assetOrigin)) return withTemplate({ fn: `asset:${str(m.assetOrigin)}` });
  return null;
}
function words(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}
function socialCauseInputs(input, checkId) {
  var _a, _b;
  const p = input.post;
  const m = obj(p.aiMeta);
  const caption = String(p.caption || "");
  const part = socialCausePart(checkId);
  const out = { format: str(p.format, 20) || null };
  if (part === "video") {
    const durationMs = num(m.videoDurationMs);
    const vo = num(m.voiceoverSeconds);
    const w = (_a = num(m.voiceoverWords)) != null ? _a : typeof m.voiceoverScript === "string" ? words(m.voiceoverScript) : null;
    out.hasVideo = Boolean(String(p.videoUrl || "").trim());
    out.videoSec = durationMs != null ? Math.round(durationMs / 100) / 10 : null;
    out.renderStamped = m.videoRenderVersion != null;
    if (/^video\.(af-|shake)/.test(checkId)) {
      out.videoWidth = num(m.videoWidth);
      out.videoHeight = num(m.videoHeight);
      out.sizeProbed = m.videoSizeSource === "probe";
      out.afStamps = ["videoCaptionsBurned", "videoFeatureSummary", "videoCrops", "videoStreamDurations"].filter((k) => m[k] !== void 0).length;
      out.sourceBound = typeof m.sourceTypeVideoUrl === "string" && m.sourceTypeVideoUrl === String(p.videoUrl || "");
      out.shakeBound = Boolean(m.videoShake && typeof m.videoShake === "object" && m.videoShake.videoUrl === String(p.videoUrl || ""));
      out.stillMotion = str(m.videoStillMotion, 20) || null;
      return out;
    }
    out.scriptWords = w;
    out.voiceoverSec = vo;
    out.wordsPerSec = w != null && vo ? Math.round(w / vo * 100) / 100 : null;
    out.minSceneSec = num(m.videoMinSceneSec);
    return out;
  }
  if (part === "image") {
    out.imageCount = (p.imageUrls || []).length;
    out.hasVideo = Boolean(String(p.videoUrl || "").trim());
    out.imageSource = str(m.imageSource, 30) || null;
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
  const kw = obj(m.post).primaryKeyword;
  if (/keyword/.test(checkId)) out.keywordStored = typeof kw === "string" && Boolean(kw.trim());
  return out;
}
function appendFixGapsCauses(aiMeta, attempts, context = {}) {
  const list = (attempts || []).filter((a) => a && typeof a.checkId === "string");
  if (!list.length) return null;
  const meta = obj(aiMeta);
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

// src/preflight/run.ts
var checkSet = null;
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
var cardSink = null;
function setPreflightCardSink(sink) {
  cardSink = sink;
}
function preflightCardSink() {
  return cardSink;
}
function withStampedTiming(post, facts) {
  if ((facts == null ? void 0 : facts.videoTiming) !== void 0) return facts;
  const videoTiming = stampedVideoTiming(post);
  return videoTiming ? __spreadProps(__spreadValues({}, facts || {}), { videoTiming }) : facts;
}
async function preflightSocialPost(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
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
      desk: (_c = (_a = opts.cause) == null ? void 0 : _a.desk) != null ? _c : ((_b = opts.notify) == null ? void 0 : _b.desk) || "Social",
      brand: (_g = (_d = opts.cause) == null ? void 0 : _d.brand) != null ? _g : ((_e = opts.notify) == null ? void 0 : _e.brand) || String(((_f = opts.brand) == null ? void 0 : _f.brandKey) || ""),
      workspace: (_i = (_h = opts.cause) == null ? void 0 : _h.workspace) != null ? _i : String(opts.post.workspaceId || ""),
      itemId: String(opts.post.id || ""),
      generator: ((_j = opts.cause) == null ? void 0 : _j.generator) !== void 0 ? opts.cause.generator : (checkId) => socialCauseGenerator(opts.post.aiMeta, checkId),
      inputs: (i, checkId) => socialCauseInputs(i, checkId)
    },
    previous: opts.previous !== void 0 ? opts.previous : readPreflightRecord((_k = opts.post.aiMeta) == null ? void 0 : _k.preflight),
    supports: (d, i) => socialDirectiveSupport(d, opts.hooks, i.post, i),
    regenerate: opts.retry === false ? void 0 : async (directives, _failures, ctx) => {
      const isRevoice = (d) => d.kind === "video" && d.set.regenerate === "script";
      const capped = revoices >= 1 ? directives.filter(isRevoice) : [];
      const run = capped.length ? directives.filter((d) => !isRevoice(d)) : directives;
      const r = await applySocialDirectives(ctx.input, run, opts.hooks, { now: (opts.now ? opts.now() : /* @__PURE__ */ new Date()).getTime() });
      if (run.some(isRevoice) && !(r.unsupported || []).some((u) => isRevoice(u.directive))) revoices += 1;
      const unsupported = [
        ...r.unsupported || [],
        ...capped.map((directive) => ({ directive, reason: "This preflight run already re-voiced the video once; a second rewrite is not made (one voice call per fix).", blocker: "source-material" }))
      ];
      let gathered = opts.gatherFacts ? await opts.gatherFacts(r.post) : ctx.input.facts;
      if (!opts.gatherFacts && r.post !== ctx.input.post && run.some((d) => d.kind === "video")) {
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
  return { record, post: out.input.post, changed };
}
async function socialPreflightResults(record, input, target) {
  var _a;
  const failures = ((_a = record.attempts[record.attempts.length - 1]) == null ? void 0 : _a.failures) || [];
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
var systemFixChecks = null;
function SYSTEM_FIX_CHECKS() {
  if (!systemFixChecks) systemFixChecks = new Set(socialPreflightRegistry().all().filter((c) => c.ladder.some((s) => s.directives.some((d) => d.kind === "post" && d.set.systemFix))).map((c) => c.id));
  return systemFixChecks;
}
async function announcePreflightOverride(record, post, notify) {
  if (!record.override) return;
  await announce(notify, post, {
    event: "overridden",
    checkIds: record.review.map((r) => r.checkId),
    body: "",
    by: record.override.by,
    reason: record.override.reason
  });
}
function socialPreflightRecordOf(aiMeta) {
  return readPreflightRecord(aiMeta == null ? void 0 : aiMeta.preflight);
}
function socialPreflightGate(post) {
  const record = socialPreflightRecordOf(post.aiMeta);
  return preflightGate(record, socialPreflightFingerprint(post, "approve"));
}
function withPreflightRecord(aiMeta, record) {
  return __spreadProps(__spreadValues({}, aiMeta || {}), { preflight: record });
}
async function flagUnverifiedPublish(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const registry = createPreflightRegistry([publishPlatformIdCheck]);
  const input = { post: opts.post, stage: "publish", facts: { publishProof: { ok: false, reason: opts.reason } } };
  const out = await runPreflightWithRetries({
    registry,
    input,
    target: { kind: socialPreflightKind(opts.post, "publish"), channel: String(opts.post.channel || "").toLowerCase() },
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, "publish"),
    // PLAT-876: the publish check's cause names the channel's publisher and is appended to the
    // post's earlier causes (this record replaces ai_meta.preflight, so without `previous` the
    // causes of every earlier run on the post were lost).
    cause: {
      desk: (_c = (_a = opts.cause) == null ? void 0 : _a.desk) != null ? _c : ((_b = opts.notify) == null ? void 0 : _b.desk) || "Social",
      brand: (_f = (_d = opts.cause) == null ? void 0 : _d.brand) != null ? _f : ((_e = opts.notify) == null ? void 0 : _e.brand) || "",
      workspace: (_h = (_g = opts.cause) == null ? void 0 : _g.workspace) != null ? _h : String(opts.post.workspaceId || ""),
      itemId: String(opts.post.id || ""),
      generator: ((_i = opts.cause) == null ? void 0 : _i.generator) !== void 0 ? opts.cause.generator : __spreadValues({ fn: "publishSocialPost", pkg: "@hskrg/social" }, opts.post.channel ? { template: `channel:${String(opts.post.channel).toLowerCase().slice(0, 30)}` } : {}),
      inputs: (i) => {
        var _a2, _b2, _c2, _d2, _e2, _f2;
        return { channel: String(i.post.channel || "").toLowerCase().slice(0, 30) || null, hasExternalId: Boolean((_b2 = (_a2 = i.facts) == null ? void 0 : _a2.publishProof) == null ? void 0 : _b2.externalId), hasUrl: Boolean((_d2 = (_c2 = i.facts) == null ? void 0 : _c2.publishProof) == null ? void 0 : _d2.url), proofOk: ((_f2 = (_e2 = i.facts) == null ? void 0 : _e2.publishProof) == null ? void 0 : _f2.ok) === true };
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

export {
  FINAL_QA_MODEL,
  FINAL_QA_PROMPT_VERSION,
  socialCausePart,
  socialCauseGenerator,
  socialCauseInputs,
  appendFixGapsCauses,
  socialPreflightCheckSet,
  socialPreflightFingerprint,
  setPreflightCardSink,
  preflightCardSink,
  preflightSocialPost,
  socialPreflightResults,
  announceNeedsReview,
  SYSTEM_FIX_CHECKS,
  announcePreflightOverride,
  socialPreflightRecordOf,
  socialPreflightGate,
  withPreflightRecord,
  flagUnverifiedPublish
};
