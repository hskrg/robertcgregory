import {
  normalizeGateMediaUrl,
  socialVersionContentBound,
  socialVersionHash
} from "./chunk-YB2RZV4I.js";
import {
  SOCIAL_PACKAGE_VERSION
} from "./chunk-67UJ4XWG.js";
import {
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/preflight/image-facts-stamp.ts
var IMAGE_FACTS_STAMP_KEY = "imageFactsStamp";
function measuredOnStoredBytes(post, measured) {
  var _a;
  if (!measured || typeof measured !== "object") return false;
  const stored = ((_a = post.aiMeta) == null ? void 0 : _a.mediaContentHashes) || {};
  const norm = (m2) => Object.fromEntries(Object.entries(m2).map(([k, v]) => [normalizeGateMediaUrl(k), String(v || "").toLowerCase()]));
  const s = norm(stored);
  const m = norm(measured);
  const media = [...post.imageUrls || [], ...post.videoUrl ? [post.videoUrl] : []].map((u) => normalizeGateMediaUrl(String(u || "").trim())).filter(Boolean);
  return media.length > 0 && media.every((u) => Boolean(s[u]) && s[u] === m[u]);
}
var firstImage = (post) => {
  var _a;
  return String(((_a = post.imageUrls) == null ? void 0 : _a[0]) || "").trim();
};
var posNum = (v) => typeof v === "number" && Number.isFinite(v) && v > 0;
function imageFactsStampMeta(post, facts, opts = {}) {
  var _a, _b;
  const image = firstImage(post);
  if (!image || String(post.videoUrl || "").trim() || !facts) return {};
  if (!socialVersionContentBound(post)) return {};
  if (!measuredOnStoredBytes(post, facts.measuredMediaHashes)) return {};
  const size = (_a = facts.imageSizes) == null ? void 0 : _a[image];
  const creative = facts.creativeErrors;
  const colors = facts.imageColors;
  const text = facts.screenshotText;
  const vision = facts.imageVision;
  const stamp = __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
    versionHash: socialVersionHash(post),
    imageUrl: image,
    at: ((_b = opts.now) != null ? _b : /* @__PURE__ */ new Date()).toISOString(),
    pkg: SOCIAL_PACKAGE_VERSION
  }, size && posNum(size.width) && posNum(size.height) ? { imageSize: { width: size.width, height: size.height } } : {}), Array.isArray(creative) ? { creativeErrors: creative.map((e) => ({ message: String((e == null ? void 0 : e.message) || "") })) } : {}), colors && Array.isArray(colors.colors) ? { imageColors: { colors: colors.colors.map((c) => __spreadValues({}, c)), chromaticShare: colors.chromaticShare } } : {}), text && posNum(text.imageWidth) && typeof text.lineHeightPx === "number" ? { screenshotText: { imageWidth: text.imageWidth, lineHeightPx: text.lineHeightPx } } : {}), vision && String(vision.url || "").trim() === image ? { imageVision: __spreadValues({}, vision) } : {});
  if (!stamp.imageSize && !stamp.creativeErrors && !stamp.imageColors && !stamp.screenshotText && !stamp.imageVision) return {};
  return { imageFactsStamp: stamp };
}
function imageFactsStampProblem(post) {
  var _a;
  const raw = (_a = post.aiMeta) == null ? void 0 : _a[IMAGE_FACTS_STAMP_KEY];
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
  var _a;
  if (imageFactsStampProblem(post) !== null) return {};
  const s = post.aiMeta[IMAGE_FACTS_STAMP_KEY];
  const image = firstImage(post);
  const out = {};
  if (s.imageSize && posNum(s.imageSize.width) && posNum(s.imageSize.height)) out.imageSizes = { [image]: { width: s.imageSize.width, height: s.imageSize.height } };
  if (Array.isArray(s.creativeErrors)) out.creativeErrors = s.creativeErrors.map((e) => ({ message: String((e == null ? void 0 : e.message) || "") }));
  if (s.imageColors && Array.isArray(s.imageColors.colors)) out.imageColors = s.imageColors;
  if (s.screenshotText && posNum(s.screenshotText.imageWidth) && typeof s.screenshotText.lineHeightPx === "number") out.screenshotText = s.screenshotText;
  const ui = String(((_a = brand.currentUi) == null ? void 0 : _a.version) || "");
  if (s.imageVision && typeof s.imageVision === "object" && s.imageVision.url === image && String(s.imageVision.uiVersion || "") === ui) out.imageVision = s.imageVision;
  return out;
}

export {
  IMAGE_FACTS_STAMP_KEY,
  measuredOnStoredBytes,
  imageFactsStampMeta,
  imageFactsStampProblem,
  stampedImageFacts
};
