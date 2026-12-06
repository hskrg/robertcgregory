import {
  applySocialDirectives,
  publishPlatformIdCheck,
  socialDirectiveSupport,
  socialPreflightKind,
  socialPreflightRegistry
} from "./chunk-7EASVVGR.js";
import {
  stampedVideoTiming
} from "./chunk-OHIRWCWI.js";
import {
  createPreflightRegistry,
  preflightGate,
  preflightHash,
  readPreflightRecord,
  renderPreflightMarkdown,
  runPreflightWithRetries
} from "./chunk-BGXPXL3N.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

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
  var _a;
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
    supports: (d, i) => socialDirectiveSupport(d, opts.hooks, i.post),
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
    const prev = readPreflightRecord((_a = opts.post.aiMeta) == null ? void 0 : _a.preflight);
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
  await announce(notify, post, { event: "failed", checkIds: record.review.map((r) => r.checkId), body });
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
  var _a;
  const registry = createPreflightRegistry([publishPlatformIdCheck]);
  const input = { post: opts.post, stage: "publish", facts: { publishProof: { ok: false, reason: opts.reason } } };
  const out = await runPreflightWithRetries({
    registry,
    input,
    target: { kind: socialPreflightKind(opts.post, "publish"), channel: String(opts.post.channel || "").toLowerCase() },
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, "publish"),
    regenerate: async (directives, _failures, ctx) => {
      const r = await applySocialDirectives(ctx.input, directives, opts.hooks);
      const facts = __spreadValues(__spreadValues({}, ctx.input.facts || {}), r.facts || {});
      return { input: __spreadProps(__spreadValues({}, ctx.input), { post: r.post, facts }), unsupported: r.unsupported };
    }
  });
  const proof = ((_a = out.input.facts) == null ? void 0 : _a.publishProof) || { ok: false, reason: opts.reason };
  if (out.record.status === "needs_review" && opts.notify) await announceNeedsReview(out.record, out.input.post, opts.notify);
  return { record: out.record, post: out.input.post, changed: JSON.stringify(out.input.post) !== JSON.stringify(opts.post), proof };
}

export {
  socialPreflightCheckSet,
  socialPreflightFingerprint,
  setPreflightCardSink,
  preflightCardSink,
  preflightSocialPost,
  socialPreflightResults,
  announceNeedsReview,
  announcePreflightOverride,
  socialPreflightRecordOf,
  socialPreflightGate,
  withPreflightRecord,
  flagUnverifiedPublish
};
