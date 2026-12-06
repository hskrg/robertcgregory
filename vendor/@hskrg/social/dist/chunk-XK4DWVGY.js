// src/image-overlay.ts
var OVERLAY_TEXT_MAX = 48;
function postOverlayText(overlayText, fallback) {
  const pick = (raw) => {
    const text = String(raw || "").replace(/https?:\/\/\S+/g, "").replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").trim();
    if (!text) return "";
    const first = text.split(new RegExp("(?<=[.!?])\\s"))[0] || text;
    if (first.length <= OVERLAY_TEXT_MAX) return first.replace(/[.,;:]+$/, "");
    const words = first.split(" ");
    let out = "";
    for (const w of words) {
      if ((out ? `${out} ${w}` : w).length > OVERLAY_TEXT_MAX) break;
      out = out ? `${out} ${w}` : w;
    }
    return (out || first.slice(0, OVERLAY_TEXT_MAX)).replace(/[.,;:!?-]+$/, "");
  };
  return pick(overlayText) || pick(fallback);
}
function isTextImagePost(post) {
  const fmt = String(post.format || "");
  if (String(post.videoUrl || "").trim()) return false;
  if (["video", "short", "reel", "long"].includes(fmt)) return false;
  return (post.imageUrls || []).some((u) => String(u || "").trim());
}
function imageOverlayFromMeta(aiMeta, imageUrl) {
  var _a, _b;
  const meta = aiMeta && typeof aiMeta === "object" ? aiMeta : {};
  if (meta.imageOverlayConfirmed === true) return true;
  const url = String(imageUrl || "").trim();
  const stamp = meta.imageOverlay;
  if (stamp && typeof stamp === "object" && stamp.text && url && stamp.url === url) return true;
  const post = meta.post;
  if (meta.imageSource === "ai" && ((_a = post == null ? void 0 : post.visual) == null ? void 0 : _a.type) !== "video" && String(((_b = post == null ? void 0 : post.visual) == null ? void 0 : _b.overlayText) || "").trim()) return true;
  return null;
}
var IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";
var IMAGE_OVERLAY_WARNING = "No on-screen caption: add one when Add caption is available.";

export {
  OVERLAY_TEXT_MAX,
  postOverlayText,
  isTextImagePost,
  imageOverlayFromMeta,
  IMAGE_OVERLAY_MESSAGE,
  IMAGE_OVERLAY_WARNING
};
