// src/render-version.ts
var SOCIAL_VIDEO_RENDER_VERSION = 2;
var SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF = "2026-11-29T23:22:27.000Z";
var envOf = () => typeof process !== "undefined" && process.env ? process.env : {};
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

// src/video/retention.ts
var UNAPPROVED_VIDEO_PREFIX = "staff-video/unapproved/";
var APPROVED_VIDEO_PREFIX = "staff-video/approved/";
var UNAPPROVED_VIDEO_RETENTION_MS = 14 * 24 * 60 * 60 * 1e3;
function videoObjectKey(url) {
  const raw = String(url || "").trim();
  if (!raw) return null;
  let path = raw;
  try {
    path = decodeURIComponent(new URL(raw).pathname);
  } catch (e) {
    try {
      path = decodeURIComponent(raw);
    } catch (e2) {
      path = raw;
    }
  }
  const at = path.indexOf("staff-video/");
  if (at < 0) return null;
  const key = path.slice(at).split("?")[0];
  if (key.includes("..")) return null;
  if (!/^staff-video\/(unapproved|approved)\/[a-zA-Z0-9._/-]+$/.test(key)) return null;
  return key;
}
function approvedVideoKey(key) {
  if (!key.startsWith(UNAPPROVED_VIDEO_PREFIX) || key.includes("..")) return null;
  const rest = key.slice(UNAPPROVED_VIDEO_PREFIX.length);
  if (!rest || rest.includes("..")) return null;
  return `${APPROVED_VIDEO_PREFIX}${rest}`;
}
function rewriteVideoUrl(url, fromKey, toKey) {
  const encodedFrom = fromKey.split("/").map(encodeURIComponent).join("/");
  const encodedTo = toKey.split("/").map(encodeURIComponent).join("/");
  const wholeFrom = encodeURIComponent(fromKey);
  const wholeTo = encodeURIComponent(toKey);
  if (wholeFrom !== fromKey && url.includes(wholeFrom)) return url.split(wholeFrom).join(wholeTo);
  if (url.includes(encodedFrom)) return url.split(encodedFrom).join(encodedTo);
  if (url.includes(fromKey)) return url.split(fromKey).join(toKey);
  return url;
}
function unapprovedVideoKeysToDelete(records, now = /* @__PURE__ */ new Date()) {
  const cutoff = now.getTime() - UNAPPROVED_VIDEO_RETENTION_MS;
  const protectedKeys = /* @__PURE__ */ new Set();
  for (const row of records) {
    const key = String(row.key || "").trim();
    if (!key) continue;
    if (row.live || row.approvedAt || key.startsWith(APPROVED_VIDEO_PREFIX)) {
      protectedKeys.add(key);
    }
  }
  const keys = [];
  const seen = /* @__PURE__ */ new Set();
  for (const row of records) {
    if (row.live || row.approvedAt) continue;
    const key = String(row.key || "").trim();
    if (!key || key.includes("..") || key.startsWith(APPROVED_VIDEO_PREFIX)) continue;
    if (protectedKeys.has(key) || seen.has(key)) continue;
    const written = Date.parse(row.lastModified);
    if (!Number.isFinite(written) || written >= cutoff) continue;
    const unapproved = key.startsWith(UNAPPROVED_VIDEO_PREFIX);
    if (!unapproved && !row.urlOnly) continue;
    seen.add(key);
    keys.push(key);
  }
  return keys;
}
async function moveVideoToApprovedPrefix(store, url) {
  const fromKey = videoObjectKey(url);
  if (!fromKey) return null;
  const toKey = approvedVideoKey(fromKey);
  if (!toKey) return null;
  await store.copy(fromKey, toKey);
  await store.remove(fromKey);
  return { url: rewriteVideoUrl(url, fromKey, toKey), fromKey, toKey };
}

export {
  SOCIAL_VIDEO_RENDER_VERSION,
  SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF,
  currentSocialRenderVersion,
  renderedByDesk,
  socialRenderVersionOf,
  socialVideoRenderOutdated,
  UNAPPROVED_VIDEO_PREFIX,
  APPROVED_VIDEO_PREFIX,
  UNAPPROVED_VIDEO_RETENTION_MS,
  videoObjectKey,
  approvedVideoKey,
  rewriteVideoUrl,
  unapprovedVideoKeysToDelete,
  moveVideoToApprovedPrefix
};
