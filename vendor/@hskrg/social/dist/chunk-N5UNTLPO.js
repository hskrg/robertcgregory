import {
  SOCIAL_SPEC_CHECK_IDS,
  recordPredatesSpecCutoff,
  socialPreflightKind,
  socialPreflightRecordOf,
  socialPreflightRegistry
} from "./chunk-CUFZ3ODB.js";
import {
  sha256Hex
} from "./chunk-VWYTJOEE.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/publish-gate.ts
var SOCIAL_PUBLISH_REQUIRED_RESULTS = ["preflight", "gemini-qa"];
var SOCIAL_PUBLISH_HISTORY_MAX = 100;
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
function recordPublishResult(aiMeta, name, result) {
  const at = result.at || (/* @__PURE__ */ new Date()).toISOString();
  const stored = __spreadValues(__spreadProps(__spreadValues({ contentHashes: storedContentHashes(aiMeta) }, result), { at }), result.detail ? { detail: result.detail.slice(0, 500) } : {});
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
function noteSocialVersionChange(before, after, why) {
  const meta = after.aiMeta || before.aiMeta || {};
  const prev = socialVersionHash(before);
  const next = socialVersionHash(__spreadProps(__spreadValues({}, after), { aiMeta: meta }));
  if (prev === next) return meta;
  const changed = withHistory(meta, { at: why.at || (/* @__PURE__ */ new Date()).toISOString(), event: "changed", versionHash: next, by: why.by, detail: why.reason });
  return clearPublishApproval(changed, { reason: `Changed after approval: ${why.reason}`, versionHash: next, by: why.by, at: why.at });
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
  const missing = [...expected].filter((id) => !passed.has(id));
  return missing.length ? `Required checks did not measure a pass: ${missing.join(", ")}. Skipped or unmeasured is not a pass.` : "";
}
var MEDIA_REQUIRED_CHANNELS = /* @__PURE__ */ new Set(["tiktok", "instagram", "youtube", "pinterest"]);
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
      const missing = socialRequiredChecksProblem(record, { id: String(post.id || ""), channel, format: String(post.format || ""), caption: String(post.caption || ""), imageUrls: post.imageUrls || [], videoUrl: post.videoUrl, aiMeta: meta }, input.brand || {});
      if (missing) return block("preflight.required", missing, versionHash);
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
        var _a, _b;
        return Boolean(((_a = input.mediaBytes) == null ? void 0 : _a[u]) || ((_b = input.mediaBytes) == null ? void 0 : _b[normalizeGateMediaUrl(u)]));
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
function publishPassCovers(pass, send) {
  if (!pass || pass.ok !== true || !pass.sendHash || !pass.channel) return false;
  if (text(send.mediaUrl) && pass.contentVerified !== true) return false;
  return pass.sendHash === socialSendHash(pass.channel, send);
}
function publishBlockText(b) {
  return `Blocked before send (${b.check}): ${b.reason}`;
}
async function fetchMediaContent(urls, fetchImpl = fetch, opts = {}) {
  var _a, _b, _c;
  const hashes = {};
  const bytes = {};
  for (const raw of urls.map((u) => String(u || "").trim()).filter(Boolean)) {
    try {
      const timeout = typeof AbortSignal !== "undefined" && "timeout" in AbortSignal ? AbortSignal.timeout((_a = opts.timeoutMs) != null ? _a : 3e4) : void 0;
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
function withMediaContentHashes(aiMeta, hashes) {
  return __spreadProps(__spreadValues({}, aiMeta || {}), { mediaContentHashes: __spreadValues(__spreadValues({}, storedContentHashes(aiMeta)), hashes) });
}

export {
  SOCIAL_PUBLISH_REQUIRED_RESULTS,
  SOCIAL_PUBLISH_HISTORY_MAX,
  normalizeGateMediaUrl,
  socialVersionHash,
  socialVersionContentBound,
  socialSendHash,
  readPublishApproval,
  readPublishResults,
  readPublishHistory,
  appendPublishHistory,
  recordPublishResult,
  recordPublishApproval,
  clearPublishApproval,
  noteSocialVersionChange,
  socialRequiredChecksProblem,
  socialPublishGate,
  publishPassCovers,
  publishBlockText,
  fetchMediaContent,
  socialPublishGateVerified,
  withMediaContentHashes
};
