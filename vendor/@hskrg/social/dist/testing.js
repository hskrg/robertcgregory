import {
  withSocialNetworkVersion
} from "./chunk-A37MZATJ.js";
import {
  SOCIAL_PUBLISH_REQUIRED_RESULTS,
  normalizeGateMediaUrl,
  recordPublishApproval,
  recordPublishResult,
  socialPublishGate,
  socialVersionHash
} from "./chunk-N2J45HAW.js";
import "./chunk-2T5FBXD5.js";
import {
  socialPreflightRegistry
} from "./chunk-PJKTVM23.js";
import "./chunk-ZNYEEUKC.js";
import "./chunk-H4H2ET7G.js";
import "./chunk-WPTYTXJM.js";
import {
  sha256Hex
} from "./chunk-VWYTJOEE.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/publish-gate-testing.ts
function testMediaBytes(url) {
  return new TextEncoder().encode(`media:${normalizeGateMediaUrl(url)}`);
}
var testMediaFetch = async (url) => {
  const b = testMediaBytes(url);
  return { ok: true, status: 200, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) };
};
function allRequiredCheckIds() {
  return socialPreflightRegistry().all().filter((c) => c.required).map((c) => c.id);
}
function gatePassedMeta(post, extra = {}, results = SOCIAL_PUBLISH_REQUIRED_RESULTS) {
  const media = [...post.imageUrls || [], ...post.videoUrl ? [post.videoUrl] : []].map((u) => String(u || "").trim()).filter(Boolean);
  const hashes = Object.fromEntries(media.map((u) => [normalizeGateMediaUrl(u), sha256Hex(testMediaBytes(u))]));
  const base = __spreadProps(__spreadValues(__spreadValues({}, post.aiMeta || {}), extra), { mediaContentHashes: hashes });
  const versionHash = socialVersionHash(__spreadProps(__spreadValues({}, post), { aiMeta: base }));
  let meta = __spreadProps(__spreadValues({}, base), {
    preflight: { schema: 1, status: "passed", target: { kind: "post-text" }, fingerprint: "test", checks: [], attempts: [], review: [], howToPass: [], at: "2026-12-05T00:00:00.000Z", requiredPassed: allRequiredCheckIds() }
  });
  for (const name of results) meta = recordPublishResult(meta, name, { status: "passed", versionHash, at: "2026-12-05T00:00:00.000Z" });
  return recordPublishApproval(meta, { by: "test@hskrg.com", versionHash, at: "2026-12-05T00:00:00.000Z" });
}
function gateApproved(post, extra = {}) {
  return __spreadProps(__spreadValues({}, post), { aiMeta: gatePassedMeta(post, extra) });
}
function gateApprovedNetworks(aiMeta, versions) {
  let meta = __spreadValues({}, aiMeta || {});
  for (const v of versions) meta = withSocialNetworkVersion(meta, v.channel, gatePassedMeta(__spreadProps(__spreadValues({}, v), { aiMeta: __spreadValues(__spreadValues({}, aiMeta || {}), v.aiMeta || {}) })));
  return meta;
}
function passForPayload(channel, input) {
  var _a, _b, _c, _d;
  const mediaUrl = ((_b = (_a = input.asset) == null ? void 0 : _a.video) == null ? void 0 : _b.url) || ((_d = (_c = input.asset) == null ? void 0 : _c.image) == null ? void 0 : _d.url) || "";
  const g = socialPublishGate({
    post: gateApproved({ channel, caption: input.text, imageUrls: mediaUrl ? [mediaUrl] : [] }),
    send: { text: input.text, mediaUrl },
    mediaBytes: mediaUrl ? { [mediaUrl]: testMediaBytes(mediaUrl) } : {}
  });
  if (!g.ok) throw new Error(g.reason);
  return g;
}
var passingFinalQa = async () => ({ status: "passed", failures: [], model: "test", at: "2026-12-05T00:00:00.000Z" });
function passingImageSize(channel, linkUrl) {
  const c = String(channel || "").toLowerCase();
  if (c === "linkedin") return linkUrl ? { width: 1200, height: 627 } : { width: 1080, height: 1080 };
  if (c === "instagram") return { width: 1080, height: 1350 };
  if (c === "google_business" || c === "gbp") return { width: 1200, height: 900 };
  return { width: 1080, height: 1080 };
}
function measuredFacts(post) {
  const video = String(post.videoUrl || "").trim();
  const images = (post.imageUrls || []).map((u) => String(u || "").trim()).filter(Boolean);
  const mediaStatus = {};
  const mediaContentType = {};
  if (video) {
    mediaStatus[video] = 200;
    mediaContentType[video] = "video/mp4";
  }
  for (const u of images) {
    mediaStatus[u] = 200;
    mediaContentType[u] = "image/png";
  }
  return __spreadProps(__spreadValues(__spreadProps(__spreadValues({
    mediaStatus,
    mediaContentType,
    creativeErrors: [],
    imageVision: images[0] ? { url: images[0], screenshot: false, outdatedUi: false, outdatedReason: "", matchesCaption: true, mismatchReason: "", uiVersion: "", model: "test" } : null
  }, video ? { videoShake: { score: 0.1 }, videoTiming: { durationSec: 40, voiceoverSec: 33, words: 90, minSceneSec: 3 } } : {}), {
    // PLAT-876 S2: the brand's queued captions were read (none collide).
    queuedCaptions: []
  }), images[0] ? { imageSizes: { [images[0]]: passingImageSize(post.channel, post.linkUrl) } } : {}), {
    instagramFraming: "",
    thumbnailBytes: 1e5,
    // PLAT-931: measured colors (neutral, so any brand palette passes).
    imageColors: images[0] ? { colors: [{ hex: "#808080", share: 1, chroma: false }], chromaticShare: 0 } : null
  });
}
var AF_SHORT_STAMPS = {
  videoWidth: 1080,
  videoHeight: 1920,
  videoCaptionsBurned: false,
  videoFeatureSummary: { featuresOrdered: [], featuresNotApplied: [] },
  videoCrops: [{ srcW: 1080, srcH: 1920, slotW: 1080, slotH: 1920 }],
  videoStreamDurations: { v: 40, a: 40.1 }
};
function withMeasuredFacts(fn) {
  return (o) => fn(__spreadValues(__spreadProps(__spreadValues({}, o), {
    // A video post gets the AF render stamps it does not already carry (PLAT-866 checks measure them).
    post: withTestKeyword(o.post.videoUrl ? __spreadProps(__spreadValues({}, o.post), { aiMeta: __spreadValues(__spreadValues({}, AF_SHORT_STAMPS), o.post.aiMeta || {}) }) : o.post),
    facts: __spreadValues(__spreadValues({}, measuredFacts(o.post)), o.facts || {}),
    brand: o.stage === "draft" ? o.brand : __spreadValues(__spreadValues({}, seoBrandFor(o.post.caption, o.post.title)), o.brand || {})
  }), o.gatherFacts ? { gatherFacts: async (p) => __spreadValues(__spreadValues({}, measuredFacts(p)), await o.gatherFacts(p)) } : {}));
}
function seoBrandFor(caption, title = "") {
  const text = `${caption || ""}
${title || ""}`;
  const head = String(caption || "").slice(0, 100);
  const words = (head.match(/(^|[^#\w])([A-Za-z][A-Za-z']+)/g) || []).map((w) => w.replace(/^[^A-Za-z]+/, ""));
  const count = (w) => (text.match(new RegExp(`\\b${w}\\b`, "gi")) || []).length;
  const word = words.find((w) => count(w) >= 1 && count(w) <= 2) || "Brand";
  return { brandNames: [word], palette: ["#1f6f50"] };
}
function testKeywordFor(caption) {
  return { primaryKeyword: seoBrandFor(caption).brandNames[0], secondaryKeywords: [], keywordSource: "writer", keywordRationale: "test fixture" };
}
function withTestKeyword(post) {
  var _a;
  const p = post;
  const meta = p.aiMeta || {};
  const existing = ((_a = meta.post) == null ? void 0 : _a.primaryKeyword) || meta.primaryKeyword;
  if (existing) return post;
  return __spreadProps(__spreadValues({}, post), { aiMeta: __spreadProps(__spreadValues({}, meta), { post: __spreadValues(__spreadValues({}, meta.post || {}), testKeywordFor(p.caption)) }) });
}
export {
  AF_SHORT_STAMPS,
  allRequiredCheckIds,
  gateApproved,
  gateApprovedNetworks,
  gatePassedMeta,
  measuredFacts,
  passForPayload,
  passingFinalQa,
  passingImageSize,
  seoBrandFor,
  testKeywordFor,
  testMediaBytes,
  testMediaFetch,
  withMeasuredFacts,
  withTestKeyword
};
