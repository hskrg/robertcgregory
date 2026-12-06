import {
  fetchMediaContent,
  recordPublishApproval,
  recordPublishResult,
  socialVersionHash,
  withMediaContentHashes
} from "./chunk-WCNJC3XW.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/network-versions.ts
var SOCIAL_NETWORK_VERSION_KEYS = ["preflight", "publishResults", "publishApproval", "mediaContentHashes", "publishHistory"];
function versionsOf(aiMeta) {
  const v = aiMeta == null ? void 0 : aiMeta.networkVersions;
  return v && typeof v === "object" && !Array.isArray(v) ? v : null;
}
function socialNetworkVersionMeta(aiMeta, channel) {
  const base = __spreadValues({}, aiMeta || {});
  delete base.networkVersions;
  const versions = versionsOf(aiMeta);
  const own = versions == null ? void 0 : versions[String(channel || "").toLowerCase()];
  if (!versions) return base;
  for (const k of SOCIAL_NETWORK_VERSION_KEYS) delete base[k];
  if (!own || typeof own !== "object") return base;
  const out = __spreadValues({}, base);
  for (const k of SOCIAL_NETWORK_VERSION_KEYS) if (own[k] !== void 0) out[k] = own[k];
  return out;
}
function withSocialNetworkVersion(aiMeta, channel, versionMeta) {
  const own = {};
  for (const k of SOCIAL_NETWORK_VERSION_KEYS) if (versionMeta[k] !== void 0) own[k] = versionMeta[k];
  return __spreadProps(__spreadValues({}, aiMeta || {}), { networkVersions: __spreadProps(__spreadValues({}, versionsOf(aiMeta) || {}), { [String(channel || "").toLowerCase()]: own }) });
}
function clearSocialNetworkVersions(aiMeta) {
  const next = __spreadValues({}, aiMeta || {});
  delete next.networkVersions;
  return next;
}
async function stampSocialNetworkVersion(input) {
  var _a;
  const at = () => (input.now ? input.now() : /* @__PURE__ */ new Date()).toISOString();
  let meta = __spreadProps(__spreadValues({}, input.subject.aiMeta || {}), { preflight: input.record });
  delete meta.publishApproval;
  try {
    const urls = [...input.subject.imageUrls || [], ...input.subject.videoUrl ? [input.subject.videoUrl] : []].map((u) => String(u || "").trim()).filter(Boolean);
    if (urls.length) {
      const got = await fetchMediaContent(urls, input.mediaFetch);
      if (!got.ok) {
        const versionHash2 = socialVersionHash(__spreadProps(__spreadValues({}, input.subject), { aiMeta: meta }));
        return { ok: false, versionHash: versionHash2, meta, reason: `Media could not be fetched to hash it (${got.reason}).` };
      }
      meta = withMediaContentHashes(meta, got.hashes);
    }
    const versionHash = socialVersionHash(__spreadProps(__spreadValues({}, input.subject), { aiMeta: meta }));
    const passed = input.record.status === "passed";
    meta = recordPublishResult(meta, "preflight", __spreadValues({
      status: passed ? "passed" : "failed",
      versionHash,
      at: at()
    }, passed ? {} : { detail: input.record.review.map((r) => r.checkId).join(", ") || input.record.status }));
    if (!passed) return { ok: false, versionHash, meta, reason: `Preflight failed (${input.record.review.map((r) => r.checkId).join(", ") || input.record.status}).` };
    if (!input.finalQa) return { ok: false, versionHash, meta, reason: "No final QA was run for this network version." };
    let qa;
    try {
      qa = await input.finalQa(__spreadProps(__spreadValues({}, qaAsset(input.subject)), { versionHash }));
    } catch (err) {
      qa = { status: "error", failures: [{ check: "qa.model", reason: err instanceof Error ? err.message.slice(0, 200) : "error" }], model: "", at: at() };
    }
    const detail = qa.failures.map((f) => `${f.check}: ${f.reason}`).join("; ").slice(0, 500) || qa.status;
    meta = recordPublishResult(meta, "gemini-qa", __spreadValues({ status: qa.status, versionHash, at: at(), detail }, qa.model ? { by: `model:${qa.model}` } : {}));
    if (qa.status !== "passed") return { ok: false, versionHash, meta, reason: `Final QA ${qa.status === "error" ? "could not run" : "failed"}: ${detail}` };
    if ((_a = input.by) == null ? void 0 : _a.trim()) meta = recordPublishApproval(meta, { by: input.by.trim(), versionHash, at: at() });
    return { ok: true, versionHash, meta };
  } catch (err) {
    return { ok: false, versionHash: "", meta, reason: `The network version could not be stamped: ${err instanceof Error ? err.message.slice(0, 200) : "error"}` };
  }
}
function qaAsset(s) {
  var _a;
  return {
    channel: s.channel,
    format: String(s.format || ""),
    caption: s.caption,
    title: s.title,
    imageUrls: s.imageUrls || [],
    videoUrl: s.videoUrl,
    transcript: typeof ((_a = s.aiMeta) == null ? void 0 : _a.voiceoverScript) === "string" ? s.aiMeta.voiceoverScript : void 0
  };
}

export {
  SOCIAL_NETWORK_VERSION_KEYS,
  socialNetworkVersionMeta,
  withSocialNetworkVersion,
  clearSocialNetworkVersions,
  stampSocialNetworkVersion
};
