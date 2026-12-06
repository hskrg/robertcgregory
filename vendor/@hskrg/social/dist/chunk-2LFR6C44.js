import {
  IMAGE_OVERLAY_MESSAGE,
  fillSlotKey,
  isTextImagePost
} from "./chunk-JOP3VZEC.js";
import {
  SOCIAL_VIDEO_RENDER_VERSION,
  UNAPPROVED_VIDEO_PREFIX,
  currentSocialRenderVersion,
  socialRenderVersionOf,
  socialVideoRenderOutdated,
  videoObjectKey
} from "./chunk-X3AH7HJ6.js";
import {
  VIDEO_SHAKE_MAX_PX,
  videoShakeMessage
} from "./chunk-4YJTYG4G.js";
import {
  SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS,
  SHORT_SCRIPT_RETRY_STEPS,
  SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS,
  SOCIAL_HASHTAGS_MAX,
  countScriptWords,
  gbpHashtagMessage,
  gbpSendText,
  isShortVideo,
  shortPaceVerdict,
  shortScriptGate,
  socialChannelDayClash,
  socialChannelDaysTaken,
  socialSlotDayKey,
  stripGbpHashtags,
  voiceoverScriptOf
} from "./chunk-7QX4NS5Q.js";
import {
  findBannedPavilionMarketingTerms
} from "./chunk-WPTYTXJM.js";
import {
  AF_AV_SYNC_TOLERANCE_SEC,
  AF_EXPECTED_VERTICAL,
  AF_MAX_UPSCALE_RATIO,
  AF_PLATFORM_UI_BOTTOM_SHARE,
  IMAGE_SIZE_LADDER,
  SOCIAL_CHANNEL_RULES,
  YOUTUBE_TITLE_MAX,
  checkAvSync,
  checkCaptionsSafeZone,
  checkCropUpscale,
  checkFeaturesDelivered,
  checkOutputResolution,
  conformTargetFor,
  createPreflightRegistry,
  galleryPickConfirmed,
  imageCaptionCheck,
  imageFramedStillCheck,
  imageGalleryConfirmedCheck,
  imageSizeFromBytes,
  preflightGate,
  preflightHash,
  readPreflightRecord,
  renderPreflightMarkdown,
  runPreflight,
  runPreflightWithRetries,
  socialChannelOf,
  strictSizeProblem,
  validateSocialPost,
  withSocialUtm,
  youtubeTitleBlocked
} from "./chunk-CFAXQZHH.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/pre-publish.ts
function socialFixFieldFor(message) {
  const m = message.toLowerCase();
  if (m.includes("youtube title") || m === "youtube needs a title.") return "title";
  if (m.includes("thumbnail")) return "thumbnail";
  if (m.includes("publishing is not available")) return "channel";
  if (m.includes("does not support") || m.includes("post as a reel")) return "format";
  if (m.includes("private posts")) return "visibility";
  if (m.includes("not a public https url")) return "media";
  if (m.includes("needs a video") || m.includes("needs an image") || m.includes("take a video") || m.includes("at most") || m.includes("carousel") || m.includes("reel needs") || m.includes("story takes")) {
    return "media";
  }
  return "caption";
}
var MEDIA_FIELDS = ["media", "thumbnail"];
function socialHoldReason(flags, post) {
  if (!flags.length) return "";
  const parts = flags.map((f) => {
    if (f.message === "YouTube title is over 70 characters.") {
      const n = ((post == null ? void 0 : post.title) || "").replace(/\s+/g, " ").trim().length;
      return `YouTube title is over ${YOUTUBE_TITLE_MAX} characters${n ? ` (${n})` : ""}. Shorten the title.`;
    }
    return f.message;
  });
  return `Held: ${parts.join(" ")}`;
}
function prePublishCheck(post, opts = {}) {
  var _a2, _b, _c;
  const stage = (_a2 = opts.stage) != null ? _a2 : "publish";
  const link = ((_b = post.linkUrl) == null ? void 0 : _b.trim()) || "";
  let flags = validateSocialPost(post).map((message) => ({
    field: link && message === `${post.linkUrl} is not a public https URL.` ? "link" : socialFixFieldFor(message),
    message
  }));
  if (stage !== "publish") flags = flags.filter((f) => !MEDIA_FIELDS.includes(f.field));
  if (post.videoUrl && ((_c = post.videoShake) == null ? void 0 : _c.shaky)) flags.push({ field: "media", message: videoShakeMessage(post.videoShake) });
  if (post.imageOverlay === false && isTextImagePost(post)) flags.push({ field: "media", message: IMAGE_OVERLAY_MESSAGE });
  if (post.stillProblem && isTextImagePost(post)) flags.push({ field: "media", message: post.stillProblem });
  if (post.channel === "google_business") {
    const gbp = gbpSendText(post.caption);
    if (!gbp.ok) flags.push({ field: "caption", message: gbpHashtagMessage(gbp.tags) });
  }
  return { ok: flags.length === 0, flags, reason: socialHoldReason(flags, post) };
}
function socialPrePublishHold(result, stage, at = /* @__PURE__ */ new Date()) {
  return { reason: result.reason, flags: result.flags, stage, at: at.toISOString() };
}
function readSocialPrePublishHold(aiMeta) {
  const raw = aiMeta && typeof aiMeta === "object" ? aiMeta.prePublishHold : null;
  if (!raw || typeof raw !== "object") return null;
  const h = raw;
  if (typeof h.reason !== "string" || !h.reason) return null;
  const flags = Array.isArray(h.flags) ? h.flags.filter((f) => Boolean(f) && typeof f === "object").map((f) => ({ field: String(f.field || "caption"), message: String(f.message || "") })) : [];
  const stage = h.stage === "draft" || h.stage === "approve" ? h.stage : "publish";
  return { reason: h.reason, flags, stage, at: typeof h.at === "string" ? h.at : "" };
}
function youtubeTitleCount(title) {
  const length = title.replace(/\s+/g, " ").trim().length;
  return { length, max: YOUTUBE_TITLE_MAX, over: length > YOUTUBE_TITLE_MAX, label: `${length} / ${YOUTUBE_TITLE_MAX}` };
}
function captionTitleLine(caption) {
  return caption.split("\n").map((l) => l.trim()).find(Boolean) || "";
}
function withCaptionTitleLine(caption, title) {
  const next = title.replace(/\s+/g, " ").trim();
  const lines = caption.split("\n");
  const at = lines.findIndex((l) => l.trim());
  if (at < 0) return next;
  lines[at] = next;
  return lines.join("\n");
}
var _a;
var YOUTUBE_PLATFORM_TITLE_MAX = (_a = SOCIAL_CHANNEL_RULES.youtube.titleMax) != null ? _a : 100;
function youtubeCaptionTitleProblem(caption, context) {
  const title = captionTitleLine(caption);
  if (!title) return "YouTube needs a title. The first line of the caption is the YouTube title.";
  const blocked = youtubeTitleBlocked(title, context);
  if (!blocked) return null;
  if (blocked === "YouTube title is over 70 characters.") {
    return `YouTube title is over ${YOUTUBE_TITLE_MAX} characters (${youtubeTitleCount(title).length}). Shorten the first line of the caption.`;
  }
  return `${blocked} The first line of the caption is the YouTube title.`;
}

// src/youtube-thumbnail.ts
var YOUTUBE_THUMBNAIL_MAX_BYTES = 2 * 1024 * 1024;
var BOXES = [
  { width: 1920, height: 1080 },
  { width: 1280, height: 720 }
];
var QUALITIES = [88, 80, 72, 64, 56, 48];
function mb(n) {
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function thumbnailContentType(bytes, url = "") {
  var _a2;
  const sniffed = (_a2 = imageSizeFromBytes(bytes)) == null ? void 0 : _a2.mime;
  if (sniffed === "image/png") return "image/png";
  if (sniffed === "image/jpeg") return "image/jpeg";
  return /\.png(\?|$)/i.test(url) ? "image/png" : "image/jpeg";
}
async function loadSharp() {
  var _a2;
  try {
    const mod = await import("sharp");
    return ((_a2 = mod.default) != null ? _a2 : mod) || null;
  } catch (e) {
    return null;
  }
}
async function fitYouTubeThumbnail(input, opts = {}) {
  var _a2;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  if (bytes.byteLength <= maxBytes) {
    return { bytes, contentType: thumbnailContentType(bytes, opts.url), note: "" };
  }
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  if (!sharp) {
    throw new Error(`YouTube thumbnail is ${mb(bytes.byteLength)}. The limit is ${mb(maxBytes)}, and no image encoder is available to shrink it.`);
  }
  const source = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let smallest = bytes.byteLength;
  for (const box of BOXES) {
    for (const quality of QUALITIES) {
      const out = await sharp(source, { failOn: "none" }).rotate().resize({ width: box.width, height: box.height, fit: "inside", withoutEnlargement: true }).jpeg({ quality, mozjpeg: true }).toBuffer();
      smallest = Math.min(smallest, out.byteLength);
      if (out.byteLength <= maxBytes) {
        return {
          bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength),
          contentType: "image/jpeg",
          note: `Thumbnail was ${mb(bytes.byteLength)}; sent as a ${mb(out.byteLength)} JPEG (quality ${quality}, within ${box.width}x${box.height}).`
        };
      }
    }
  }
  throw new Error(`YouTube thumbnail is ${mb(bytes.byteLength)} and could not be brought under ${mb(maxBytes)} (best ${mb(smallest)}).`);
}
var YOUTUBE_THUMBNAIL_MIN_WIDTH = 1280;
function ladderPlan(step, src) {
  const hd = { width: YOUTUBE_THUMBNAIL_MIN_WIDTH, height: 720 };
  if (step === 1) {
    const box = src ? { width: src.width, height: src.height } : { width: 3840, height: 2160 };
    return [85, 78].map((quality) => ({ box, fit: "inside", quality }));
  }
  if (step === 2) return [82, 75].map((quality) => ({ box: hd, fit: "cover", quality }));
  return [
    ...[65, 55, 45, 35].map((quality) => ({ box: hd, fit: "cover", quality })),
    ...[50, 35].map((quality) => ({ box: { width: 960, height: 540 }, fit: "cover", quality }))
  ];
}
async function remediateYouTubeThumbnail(input, step, opts = {}) {
  var _a2, _b, _c;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  if (!sharp) throw new Error("No image encoder (sharp) is available on this host to re-encode the thumbnail.");
  const src = imageSizeFromBytes(bytes);
  const source = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let best = null;
  for (const enc2 of ladderPlan(step, src)) {
    const out2 = await sharp(source, { failOn: "none" }).rotate().resize({ width: enc2.box.width, height: enc2.box.height, fit: enc2.fit, withoutEnlargement: true, position: "centre" }).jpeg({ quality: enc2.quality, mozjpeg: true }).toBuffer();
    if (!best || out2.byteLength < best.out.byteLength) best = { out: out2, enc: enc2 };
    if (out2.byteLength <= maxBytes) {
      best = { out: out2, enc: enc2 };
      break;
    }
  }
  const { out, enc } = best;
  const size = imageSizeFromBytes(out);
  const width = (_b = size == null ? void 0 : size.width) != null ? _b : src ? Math.min(src.width, enc.box.width) : enc.box.width;
  const height = (_c = size == null ? void 0 : size.height) != null ? _c : src ? Math.min(src.height, enc.box.height) : enc.box.height;
  const fits = out.byteLength <= maxBytes;
  const what = step === 1 ? "Re-encoded" : step === 2 ? "Resized and re-encoded" : "Aggressively re-encoded";
  const small = width < YOUTUBE_THUMBNAIL_MIN_WIDTH ? ` (under the ${YOUTUBE_THUMBNAIL_MIN_WIDTH} px width YouTube recommends)` : "";
  const note = `${what} the thumbnail: ${mb(bytes.byteLength)} to ${mb(out.byteLength)} JPEG, quality ${enc.quality}, ${width}x${height}${small}${fits ? "" : `, still over ${mb(maxBytes)}`}.`;
  return { bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength), contentType: "image/jpeg", fits, width, height, note };
}
async function youtubeThumbnailForUpload(input, opts = {}) {
  var _a2;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  if (bytes.byteLength <= maxBytes) {
    return { thumb: { bytes, contentType: thumbnailContentType(bytes, opts.url), note: "" } };
  }
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  const skipped = (why) => `Published without the custom thumbnail: it is ${mb(bytes.byteLength)} (limit ${mb(maxBytes)}) and ${why} Set a smaller thumbnail in YouTube Studio.`;
  if (!sharp) return { thumb: null, warning: skipped("no image encoder (sharp) was available to shrink it.") };
  let smallest = bytes.byteLength;
  for (const step of [1, 2, 3]) {
    try {
      const out = await remediateYouTubeThumbnail(bytes, step, { maxBytes, sharp });
      smallest = Math.min(smallest, out.bytes.byteLength);
      if (out.fits) return { thumb: { bytes: out.bytes, contentType: "image/jpeg", note: out.note } };
    } catch (err) {
      const why = err instanceof Error ? err.message : String(err);
      return { thumb: null, warning: skipped(`it could not be re-encoded (${why.replace(/\.$/, "")}).`) };
    }
  }
  return { thumb: null, warning: skipped(`recompress, resize and aggressive re-encode could not get it under (best ${mb(smallest)}).`) };
}

// src/brand-fit.ts
var FLEET_BRAND_FIT = {
  pavilion: {
    label: "Pavilion",
    names: ["Pavilion", "onpavilion", "onpavilion.com"],
    terms: [
      "PTO",
      "PTOs",
      "PTA",
      "PTAs",
      "booster club",
      "booster clubs",
      "class roster",
      "class rosters",
      "room parent",
      "room parents",
      "school families",
      "school organization",
      "school organizations",
      "parent volunteers",
      "school year"
    ]
  },
  businessrocket: {
    label: "Business Rocket",
    names: ["Business Rocket", "businessrocket", "businessrocket.ai"],
    terms: ["trade contractor", "trade contractors", "home service contractors", "job tracking", "staff dispatch", "dispatch board", "service calls"]
  },
  auraflux: {
    label: "AuraFlux",
    names: ["AuraFlux", "auraflux.co"],
    terms: ["streamer", "streamers", "live viewers", "Twitch", "Kick streamers", "stream clips", "your stream", "livestream peaks"]
  }
};
function fleetBrandKeyOf(id) {
  const k = String(id || "").trim().toLowerCase();
  if (!k) return null;
  if (k === "br" || k === "businessrocket" || k === "business-rocket") return "businessrocket";
  if (k === "pavilion" || k === "onpavilion") return "pavilion";
  if (k === "auraflux" || k === "af") return "auraflux";
  return null;
}
function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRe(term) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])(${escape(term).replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}])`, "iu");
}
function excerptAround(text, index, len) {
  const start = Math.max(0, index - 30);
  const end = Math.min(text.length, index + len + 30);
  return `${start > 0 ? "..." : ""}${text.slice(start, end).replace(/\s+/g, " ").trim()}${end < text.length ? "..." : ""}`;
}
function findOffBrandTerms(text, rules) {
  const key = String(rules.brandKey || "").trim().toLowerCase();
  const own = FLEET_BRAND_FIT[key];
  if (!own) return [];
  const hay = String(text || "");
  if (!hay.trim()) return [];
  const allowed = new Set([...own.names, ...own.terms, ...rules.ownTerms || []].map((t) => t.toLowerCase()));
  const others = [
    ...Object.entries(FLEET_BRAND_FIT).filter(([k]) => k !== key).map(([, b]) => ({ brand: b.label, terms: [...b.names, ...b.terms] })),
    ...rules.otherBrands || []
  ];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const other of others) {
    for (const term of other.terms) {
      const t = String(term || "").trim();
      if (!t || allowed.has(t.toLowerCase()) || seen.has(t.toLowerCase())) continue;
      const m = termRe(t).exec(hay);
      if (!m) continue;
      seen.add(t.toLowerCase());
      hits.push({ brand: other.brand, term: t, excerpt: excerptAround(hay, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
function dropOffBrandSentences(text, rules) {
  return String(text || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => !findOffBrandTerms(s, rules).length).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}

// src/unsplash.ts
var UNSPLASH_NOT_CONFIGURED = "Unsplash is not configured in this environment.";
function unsplashOrientation(width, height) {
  const r = width / height;
  if (r > 1.15) return "landscape";
  if (r < 0.87) return "portrait";
  return "squarish";
}
function unsplashImageSpec(input) {
  const fmt = String(input.format || "feed");
  if (fmt === "short" || fmt === "reel" || fmt === "video") {
    return { ok: false, error: "Find image is for image posts. Video posts get their frames from Make video." };
  }
  const resolved = conformTargetFor({ channel: input.channel, format: fmt, kind: "image", linkUrl: input.linkUrl });
  if (!resolved.ok) return { ok: false, error: resolved.error };
  const t = resolved.target;
  if (!t) return { ok: false, error: "Find image works for channels with an image size in the spec registry." };
  return {
    ok: true,
    spec: {
      role: "media",
      width: t.width,
      height: t.height,
      orientation: unsplashOrientation(t.width, t.height),
      label: `${t.label} ${t.width}x${t.height}`
    }
  };
}
function unsplashUtm(url, utmSource) {
  if (!url) return "";
  const u = new URL(url);
  u.searchParams.set("utm_source", utmSource);
  u.searchParams.set("utm_medium", "referral");
  return u.toString();
}
function unsplashSearchUrl(query, orientation, page = 1) {
  const q = new URLSearchParams({
    query: query.trim().slice(0, 100),
    per_page: "18",
    page: String(Math.max(1, Math.min(10, page))),
    orientation,
    content_filter: "high"
  });
  return `https://api.unsplash.com/search/photos?${q}`;
}
function unsplashCropUrl(rawUrl, spec) {
  const u = new URL(rawUrl);
  u.searchParams.set("w", String(spec.width));
  u.searchParams.set("h", String(spec.height));
  u.searchParams.set("fit", "crop");
  u.searchParams.set("crop", "entropy");
  u.searchParams.set("fm", "jpg");
  u.searchParams.set("q", "85");
  return u.toString();
}
function mapUnsplashResults(json, utmSource) {
  var _a2;
  const rows = (_a2 = json == null ? void 0 : json.results) != null ? _a2 : [];
  return rows.filter((r) => {
    var _a3, _b;
    return r.id && ((_a3 = r.urls) == null ? void 0 : _a3.raw) && ((_b = r.links) == null ? void 0 : _b.download_location);
  }).map((r) => {
    var _a3, _b, _c, _d, _e, _f;
    return {
      id: String(r.id),
      thumb: ((_a3 = r.urls) == null ? void 0 : _a3.small) || ((_b = r.urls) == null ? void 0 : _b.thumb) || "",
      width: Number(r.width) || 0,
      height: Number(r.height) || 0,
      alt: String(r.alt_description || r.description || "").trim(),
      photographer: String(((_c = r.user) == null ? void 0 : _c.name) || "Unknown").trim(),
      profileUrl: unsplashUtm(((_e = (_d = r.user) == null ? void 0 : _d.links) == null ? void 0 : _e.html) || "https://unsplash.com", utmSource),
      photoUrl: unsplashUtm(((_f = r.links) == null ? void 0 : _f.html) || `https://unsplash.com/photos/${r.id}`, utmSource)
    };
  });
}
function unsplashPhotoUrl(id) {
  return /^[A-Za-z0-9_-]{6,40}$/.test(id) ? `https://api.unsplash.com/photos/${id}` : null;
}
function pickedUnsplashPhoto(json, utmSource) {
  var _a2, _b;
  const r = json;
  const [result] = mapUnsplashResults({ results: r ? [r] : [] }, utmSource);
  if (!result || !((_a2 = r == null ? void 0 : r.urls) == null ? void 0 : _a2.raw) || !((_b = r.links) == null ? void 0 : _b.download_location)) return null;
  return { raw: r.urls.raw, downloadLocation: r.links.download_location, result };
}
function unsplashErrorMessage(status) {
  if (status === 401) return UNSPLASH_NOT_CONFIGURED;
  if (status === 403 || status === 429) return "Unsplash says the hourly limit is used up. Try again in a little while.";
  return `Unsplash did not answer (HTTP ${status}). Try again.`;
}
function readImageCredit(value) {
  if (!value || typeof value !== "object") return null;
  const v = value;
  if (v.source !== "unsplash" || typeof v.photoId !== "string" || !/^[A-Za-z0-9_-]{6,40}$/.test(v.photoId)) return null;
  const str = (k) => typeof v[k] === "string" ? String(v[k]).slice(0, 300) : "";
  const safeUrl = (u) => /^https:\/\/unsplash\.com\//.test(u) ? u : "";
  return {
    source: "unsplash",
    photoId: v.photoId,
    photographer: str("photographer") || "Unknown",
    profileUrl: safeUrl(str("profileUrl")),
    photoUrl: safeUrl(str("photoUrl"))
  };
}
function withPhotoCredit(caption, credit, add) {
  if (!add || !credit) return caption;
  const line = `Photo: ${credit.photographer} on Unsplash`;
  return caption.includes(line) ? caption : `${caption.trimEnd()}

${line}`;
}
async function unsplashSearch(input) {
  const key = String(input.key || "").trim();
  if (!key) return { ok: false, status: 503, error: UNSPLASH_NOT_CONFIGURED };
  const query = String(input.query || "").trim();
  if (!query) return { ok: false, status: 400, error: "Type what the photo should show." };
  const f = input.fetchImpl || fetch;
  try {
    const res = await f(unsplashSearchUrl(query, input.spec.orientation, Number(input.page) || 1), {
      headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" },
      signal: AbortSignal.timeout(1e4)
    });
    if (!res.ok) return { ok: false, status: res.status === 401 ? 503 : 502, error: unsplashErrorMessage(res.status) };
    return { ok: true, results: mapUnsplashResults(await res.json(), input.utmSource) };
  } catch (e) {
    return { ok: false, status: 502, error: "Find image failed. Try again." };
  }
}
async function unsplashPick(input) {
  var _a2;
  const key = String(input.key || "").trim();
  if (!key) return { ok: false, status: 503, error: UNSPLASH_NOT_CONFIGURED };
  const url = unsplashPhotoUrl(String(input.photoId || ""));
  if (!url) return { ok: false, status: 400, error: "Pick a photo from the results." };
  const f = input.fetchImpl || fetch;
  const auth = { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" };
  try {
    const meta = await f(url, { headers: auth, signal: AbortSignal.timeout(1e4) });
    if (!meta.ok) return { ok: false, status: meta.status === 401 ? 503 : 502, error: unsplashErrorMessage(meta.status) };
    const photo = pickedUnsplashPhoto(await meta.json(), input.utmSource);
    if (!photo) return { ok: false, status: 502, error: "Unsplash did not return that photo. Pick another." };
    const tracked = await f(photo.downloadLocation, { headers: auth, signal: AbortSignal.timeout(1e4) }).catch(() => null);
    const trackedOk = Boolean(tracked == null ? void 0 : tracked.ok);
    (_a2 = input.onTracked) == null ? void 0 : _a2.call(input, { photoId: photo.result.id, ok: trackedOk });
    const image = await f(unsplashCropUrl(photo.raw, input.spec), { signal: AbortSignal.timeout(2e4) });
    if (!image.ok) return { ok: false, status: 502, error: "Could not download the photo from Unsplash. Try again." };
    const bytes = Buffer.from(await image.arrayBuffer());
    const credit = {
      source: "unsplash",
      photoId: photo.result.id,
      photographer: photo.result.photographer,
      profileUrl: photo.result.profileUrl,
      photoUrl: photo.result.photoUrl
    };
    return __spreadValues({
      ok: true,
      bytes,
      credit
    }, trackedOk ? {} : { warning: "Unsplash did not confirm the download count for this photo. The image was still attached." });
  } catch (e) {
    return { ok: false, status: 502, error: "Find image failed. Try again." };
  }
}

// src/preflight/content-checks.ts
var ALL = ["post-text", "image", "video"];
var pass = (reason = "OK") => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
var DEFAULT_NO_EMOJI_CHANNELS = ["linkedin", "google_business", "facebook"];
function channelOf(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function readerText(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : ""].filter(Boolean).join("\n");
}
function stripUrls(text) {
  return String(text || "").replace(/https?:\/\/\S+/g, " ");
}
function hashtagsIn(text) {
  return stripUrls(text).match(/[#＃][\p{L}\p{N}_]+/gu) || [];
}
function isHashtagLine(line) {
  const t = line.trim();
  return Boolean(t) && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(t);
}
function hashtagDuplicates(text) {
  const seen = /* @__PURE__ */ new Map();
  for (const tag of hashtagsIn(text)) {
    const k = tag.slice(1).toLowerCase();
    seen.set(k, (seen.get(k) || 0) + 1);
  }
  const repeated = [...seen.entries()].filter(([, n]) => n > 1).map(([k]) => `#${k}`);
  let blocks = 0;
  let inBlock = false;
  for (const line of String(text || "").split("\n")) {
    const tagLine = isHashtagLine(line);
    const trailing = !tagLine && /([#＃][\p{L}\p{N}_]+\s*){3,}$/u.test(line.trim());
    if (tagLine || trailing) {
      if (!inBlock) blocks += 1;
      inBlock = tagLine;
    } else if (line.trim()) inBlock = false;
  }
  return { repeated, blocks };
}
function dedupeHashtags(text) {
  const seen = /* @__PURE__ */ new Set();
  const lines = String(text || "").split("\n");
  const blockTags = [];
  const out = [];
  for (const line of lines) {
    if (isHashtagLine(line)) {
      for (const tag of hashtagsIn(line)) blockTags.push(tag);
      continue;
    }
    const parts = line.split(/(https?:\/\/\S+)/g);
    const kept = parts.map((part) => {
      if (/^https?:\/\//.test(part)) return part;
      const m = part.match(/((?:\s*[#＃][\p{L}\p{N}_]+){3,})\s*$/u);
      let body2 = part;
      if (m) {
        for (const tag of hashtagsIn(m[1])) blockTags.push(tag);
        body2 = part.slice(0, part.length - m[0].length);
      }
      return body2.replace(/(^|\s)([#＃][\p{L}\p{N}_]+)/gu, (all, pre, tag) => {
        const k = tag.slice(1).toLowerCase();
        if (seen.has(k)) return pre;
        seen.add(k);
        return all;
      });
    }).join("");
    out.push(kept.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, ""));
  }
  const block = [];
  for (const tag of blockTags) {
    const k = tag.slice(1).toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    block.push(tag);
  }
  let body = out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  if (block.length) body = `${body}

${block.join(" ")}`;
  return body.trim();
}
var hashtagDuplicatesCheck = {
  id: "text.hashtag-duplicates",
  version: 1,
  title: "No repeated hashtags or hashtag block",
  appliesTo: { kinds: ALL },
  run(input) {
    const { repeated, blocks } = hashtagDuplicates(input.post.caption);
    if (!repeated.length && blocks <= 1) return pass();
    const parts = [];
    if (repeated.length) parts.push(`${repeated.join(" ")} used more than once`);
    if (blocks > 1) parts.push(`${blocks} hashtag blocks`);
    return { pass: false, measured: parts.join("; "), limit: "each hashtag once, one block", reason: `The caption repeats hashtags: ${parts.join("; ")}.`, blocker: "source-material" };
  },
  howToPass: "Each hashtag appears once, and the caption has at most one hashtag block (at the end).",
  manualFix: "Delete the repeated hashtags so one block of unique hashtags is left at the end of the caption.",
  ladder: [
    { label: "Remove repeated hashtags in code and fold them into one block", directives: [{ kind: "text", set: { dedupeHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one hashtag block", directives: [{ kind: "text", set: { rewrite: "hashtags-once" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRegex(term) {
  const t = String(term || "").trim();
  const caps = t.length > 1 && t === t.toUpperCase() && /[A-Z]/.test(t);
  return new RegExp(`(?<![\\p{L}\\p{N}_#\uFF03])${escapeRe(t)}(?![\\p{L}\\p{N}_])`, caps ? "gu" : "giu");
}
function findBannedWords(text, words2) {
  const hay = stripUrls(text);
  const out = [];
  for (const w of words2 || []) {
    if (!String(w || "").trim()) continue;
    const re = termRegex(w);
    const m = re.exec(hay);
    const caps = w === w.toUpperCase();
    const tagHit = !caps ? hashtagsIn(hay).find((t) => t.slice(1).toLowerCase().includes(w.toLowerCase())) : void 0;
    if (m) out.push({ term: w, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + w.length + 25).replace(/\s+/g, " ").trim() });
    else if (tagHit) out.push({ term: w, excerpt: tagHit });
  }
  return out;
}
function dropSentencesWith(text, has) {
  return String(text || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).map((s) => isHashtagLine(s) ? s.split(/\s+/).filter((t) => !has(t)).join(" ") : s).filter((s) => !has(s) || isHashtagLine(s)).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
var bannedWordsCheck = {
  id: "text.banned-words",
  version: 1,
  title: "No banned words",
  appliesTo: { kinds: ALL },
  run(input) {
    var _a2;
    const words2 = (_a2 = input.brand) == null ? void 0 : _a2.bannedWords;
    if (!(words2 == null ? void 0 : words2.length)) return pass("No banned words for this brand.");
    const hits = findBannedWords(readerText(input.post), words2);
    if (!hits.length) return pass();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned word${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `"${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "None of the brand's banned words (for AuraFlux: viral, AI) appear in the caption, title, hashtags or on-image text.",
  manualFix: "Rewrite the sentence without the word (say what the feature does instead), and remove any hashtag that contains it.",
  ladder: [
    { label: "Rewrite the copy avoiding the banned words", directives: [{ kind: "text", set: { rewrite: "avoid-banned-words" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence and hashtag that uses a banned word", directives: [{ kind: "text", set: { dropBannedWordSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var EMOJI_RE = new RegExp("(?:\\p{Extended_Pictographic}|\\p{Regional_Indicator})(?:\uFE0F|\u200D(?:\\p{Extended_Pictographic})|[\\u{1F3FB}-\\u{1F3FF}])*", "gu");
function findEmoji(text) {
  return (String(text || "").match(EMOJI_RE) || []).filter((e) => !/^[©®™]$/.test(e));
}
function stripEmoji(text) {
  return String(text || "").replace(EMOJI_RE, (e) => /^[©®™]$/.test(e) ? e : "").replace(/️/g, "").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+([.!?,])/g, "$1").replace(/[ \t]+\n/g, "\n").trim();
}
function noEmojiChannelsOf(input) {
  var _a2, _b;
  return (_b = (_a2 = input.brand) == null ? void 0 : _a2.noEmojiChannels) != null ? _b : DEFAULT_NO_EMOJI_CHANNELS;
}
var emojiPolicyCheck = {
  id: "text.emoji-policy",
  version: 1,
  title: "Emoji policy for the channel",
  appliesTo: { kinds: ALL },
  run(input) {
    const ch2 = channelOf(input.post);
    const banned = noEmojiChannelsOf(input).map((c) => socialChannelOf(c) || c.toLowerCase());
    if (!banned.includes(ch2)) return pass(`Emoji are allowed on ${ch2}.`);
    const found = findEmoji(readerText(input.post));
    if (!found.length) return pass();
    return { pass: false, measured: found.join(" "), limit: "no emoji", reason: `${found.length} emoji (${found.slice(0, 6).join(" ")}) on ${ch2}, where this brand posts no emoji.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No emoji in the caption or title on channels the brand keeps emoji-free (LinkedIn, Google Business and Facebook unless the brand rules say otherwise).",
  manualFix: "Delete the emoji from the caption and title.",
  ladder: [
    { label: "Strip the emoji in code", directives: [{ kind: "text", set: { stripEmoji: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with no emoji", directives: [{ kind: "text", set: { rewrite: "no-emoji" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function findComingSoonClaims(text, claims) {
  const hay = stripUrls(text);
  const out = [];
  for (const c of claims || []) {
    for (const src of c.patterns) {
      let re;
      try {
        re = new RegExp(src, "iu");
      } catch (e) {
        continue;
      }
      const m = re.exec(hay);
      if (m) {
        out.push({ feature: c.feature, excerpt: hay.slice(Math.max(0, m.index - 25), m.index + m[0].length + 25).replace(/\s+/g, " ").trim() });
        break;
      }
    }
  }
  return out;
}
var productFactsCheck = {
  id: "claims.product-facts",
  version: 1,
  title: "Claims match the product facts (nothing coming soon promoted as live)",
  appliesTo: { kinds: ALL },
  run(input) {
    var _a2;
    const claims = (_a2 = input.brand) == null ? void 0 : _a2.comingSoonClaims;
    if (!(claims == null ? void 0 : claims.length)) return pass("Nothing is coming soon for this brand.");
    const hits = findComingSoonClaims(readerText(input.post), claims);
    if (!hits.length) return pass();
    return {
      pass: false,
      measured: hits.map((h) => h.feature).join(", "),
      limit: "only live features",
      reason: `The copy promotes ${hits.map((h) => `${h.feature} ("${h.excerpt}")`).join("; ")}, which the product facts list as coming soon.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The copy only promises what the product does today. Features the product facts list as coming soon (for AuraFlux: Instagram and Reels publishing) are not promoted.",
  manualFix: "Remove the sentence that promises the coming-soon feature, or name only the live channels (YouTube and TikTok on AuraFlux).",
  ladder: [
    { label: "Rewrite the copy to name only live features", directives: [{ kind: "text", set: { rewrite: "live-features-only" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence that promotes a coming-soon feature", directives: [{ kind: "text", set: { dropComingSoonSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function imageOf(post) {
  var _a2;
  return String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
}
function retiredUiMatch(post, ui) {
  if (!ui) return "";
  const meta = post.aiMeta || {};
  const urls = [imageOf(post), typeof meta.imageSourceUrl === "string" ? meta.imageSourceUrl : "", typeof meta.galleryUrl === "string" ? meta.galleryUrl : ""].map((u) => String(u || "").split("?")[0].toLowerCase()).filter(Boolean);
  for (const f of ui.retiredFiles || []) {
    const needle = String(f || "").toLowerCase();
    if (needle && urls.some((u) => u.includes(needle))) return `the image comes from ${needle}, a gallery still of a retired screen`;
  }
  const alt = [meta.imageAlt, meta.galleryAlt, meta.imageCaption].filter((v) => typeof v === "string").join(" ").toLowerCase();
  for (const r of ui.retired) {
    if (r && alt.includes(r.toLowerCase())) return `the image is described as "${r}", which is a retired screen`;
  }
  return "";
}
function visionFor(input) {
  var _a2;
  const v = (_a2 = input.facts) == null ? void 0 : _a2.imageVision;
  if (!v) return v;
  return v.url && v.url.split("?")[0] !== imageOf(input.post).split("?")[0] ? void 0 : v;
}
function isImagePost(post) {
  return Boolean(imageOf(post)) && !post.videoUrl;
}
var currentUiCheck = {
  id: "image.current-ui",
  version: 1,
  title: "App screenshots show the current UI",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    if (!isImagePost(input.post)) return pass("Not an image post.");
    const ui = (_a2 = input.brand) == null ? void 0 : _a2.currentUi;
    const retired = retiredUiMatch(input.post, ui);
    if (retired) return { pass: false, measured: "retired screen", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${retired}.`, blocker: "missing-asset" };
    if (input.stage === "draft") return skip("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if (((_b = input.brand) == null ? void 0 : _b.requireImageVision) && ui) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be checked against the current UI (the vision check did not run).", blocker: "unknown" };
      }
      return skip("Image not checked against the UI.");
    }
    if (!v.outdatedUi) return pass();
    return { pass: false, measured: "outdated UI", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${v.outdatedReason || "it shows screens that are no longer in the app"}.`, blocker: "missing-asset" };
  },
  howToPass: 'Any app screenshot in the image shows the app as it is today (current navigation, no retired screens or buttons such as the old "Create a video" wizard, "Start production" or the old Help/Assist header).',
  manualFix: "Replace the image with a current gallery still (or take a new screenshot of the current app), then preflight again.",
  ladder: [
    { label: "Pick another gallery image that shows the current UI", directives: [{ kind: "image", set: { source: "gallery", avoid: "outdated-ui" } }], blocker: "missing-asset" },
    { label: "Make a new image (no app screenshot)", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" },
    { label: "Pick a gallery image at the exact channel size, current UI only", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "outdated-ui" } }], blocker: "missing-asset" }
  ]
};
var imageMatchesCaptionCheck = {
  id: "image.matches-caption",
  version: 1,
  title: "The image matches the caption's claims",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2;
    if (!isImagePost(input.post)) return pass("Not an image post.");
    if (input.stage === "draft") return skip("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if ((_a2 = input.brand) == null ? void 0 : _a2.requireImageVision) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be compared with the caption (the vision check did not run).", blocker: "unknown" };
      }
      return skip("Image not compared with the caption.");
    }
    if (v.matchesCaption) return pass();
    return { pass: false, measured: "mismatch", limit: "image shows what the caption says", reason: `The image does not match the caption: ${v.mismatchReason || "it shows something the caption does not describe"}.`, blocker: "source-material" };
  },
  howToPass: "The image shows the feature or moment the caption talks about (a caption about Shorts from live streams shows that flow, not an unrelated screen).",
  manualFix: "Pick a gallery image of the feature the caption names, or rewrite the caption to describe the image.",
  ladder: [
    { label: "Pick a gallery image that matches the caption", directives: [{ kind: "image", set: { source: "gallery", avoid: "caption-mismatch" } }], blocker: "missing-asset" },
    { label: "Rewrite the caption to describe what the image shows", directives: [{ kind: "text", set: { rewrite: "match-image" } }], blocker: "missing-generator-option" },
    { label: "Make a new image for the caption", directives: [{ kind: "image", set: { source: "generate" } }], blocker: "missing-generator-option" }
  ]
};
var CONTENT_PREFLIGHT_CHECKS = [
  hashtagDuplicatesCheck,
  bannedWordsCheck,
  emojiPolicyCheck,
  productFactsCheck,
  currentUiCheck,
  imageMatchesCaptionCheck
];

// src/preflight/apply.ts
async function fetchThumbnail(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(2e4) });
  if (!res.ok) throw new Error(`Thumbnail could not be read (HTTP ${res.status}).`);
  return new Uint8Array(await res.arrayBuffer());
}
function truncateAtWord(text, max) {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  const at = cut.lastIndexOf(" ");
  const base = (at > max * 0.5 ? cut.slice(0, at) : t.slice(0, max)).trim();
  return base.replace(/[\s,;:\-–—|/]+$/, "").trim();
}
function youtubeTitleFromCaption(caption, max = 70) {
  var _a2;
  const first = String(caption || "").split("\n").map((l) => l.trim()).find((l) => stripHashtags(l)) || "";
  const line = stripHashtags(first);
  const sentence = ((_a2 = line.match(/^.+?[.!?…](?=\s|$)/u)) == null ? void 0 : _a2[0]) || line;
  return truncateAtWord(sentence, max).replace(/[\s.!?…]+$/u, "").trim();
}
function socialCodeFixBodyProblem(channel, before, after, opts = {}) {
  const ch2 = socialChannelOf(channel) || channel;
  const rule = SOCIAL_CHANNEL_RULES[ch2];
  const label = (rule == null ? void 0 : rule.label) || channel;
  const b = String(before || "");
  const a = String(after || "");
  const tags = (t) => new Set((stripHashtagsOff(t).match(/[#＃][\p{L}\p{N}_]+/gu) || []).map((x) => x.slice(1).toLowerCase()));
  const overMax = Boolean((rule == null ? void 0 : rule.captionMax) && b.length > rule.captionMax);
  if (ch2 !== "google_business" && !opts.allowSentenceDrops && !overMax) {
    const kept = tags(a);
    const dropped = [...tags(b)].filter((t) => !kept.has(t));
    if (dropped.length) return `The code fix dropped hashtags ${dropped.map((t) => `#${t}`).join(" ")}, and ${label} allows hashtags.`;
  }
  if (a.length >= b.length || opts.allowSentenceDrops) return null;
  const base = ch2 === "google_business" ? stripHashtags(b) : b;
  const max = rule == null ? void 0 : rule.captionMax;
  if (max && base.length > max) {
    if (a.length >= max - 40) return null;
    return `The code fix cut the body to ${a.length} characters; ${label} only needs it at ${max} or fewer.`;
  }
  if (a === base) return null;
  return `The code fix shortened the body from ${b.length} to ${a.length} characters, and it was within ${label}'s limit${max ? ` of ${max}` : ""}.`;
}
function stripHashtagsOff(text) {
  return String(text || "").split(/(https?:\/\/\S+)/g).filter((part) => !/^https?:\/\//.test(part)).join(" ");
}
function stripHashtags(text) {
  return String(text || "").split(/(https?:\/\/\S+)/g).map((part) => /^https?:\/\//.test(part) ? part : part.replace(/(^|\s)[#＃][\p{L}\p{N}_]+/gu, "$1")).join("").replace(/[ \t]{2,}/g, " ").replace(/[ \t]+\n/g, "\n").trim();
}
function dropBannedSentences(text) {
  return String(text || "").split("\n").map(
    (line) => line.split(new RegExp("(?<=[.!?])\\s+")).filter((s) => !findBannedPavilionMarketingTerms(s).length).join(" ")
  ).filter((line, i, all) => line.trim() || i > 0 && all[i - 1].trim()).join("\n").trim();
}
function nextFreeDay(post, siblings, startDays, timeZone = "America/New_York", notBefore = Number.NEGATIVE_INFINITY) {
  const t = Date.parse(String(post.scheduledAt || ""));
  if (!Number.isFinite(t)) return null;
  const ch2 = socialChannelOf(post.channel) || post.channel;
  const rows = siblings.map((s) => __spreadProps(__spreadValues({}, s), { channel: socialChannelOf(s.channel) || s.channel }));
  const taken = socialChannelDaysTaken(rows, { id: post.id, channel: ch2 }, { timeZone });
  for (let d = startDays; d < startDays + 60; d++) {
    const next = t + d * 864e5;
    if (next <= notBefore) continue;
    if (!taken.has(socialSlotDayKey(new Date(next), timeZone))) return new Date(next).toISOString();
  }
  return null;
}
function postScriptWords(post) {
  const m = post.aiMeta || {};
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  return countScriptWords(script) || (Number(m.voiceoverWords) > 0 ? Number(m.voiceoverWords) : 0);
}
function revoiceRefusal(d, post) {
  if (d.kind !== "video" || d.set.revoice !== "script-out-of-band") return null;
  const words2 = postScriptWords(post);
  if (!words2 || words2 < SHORT_SCRIPT_WORDS.min || words2 > SHORT_SCRIPT_WORDS.max) return null;
  return {
    directive: d,
    reason: `The script is ${words2} words, inside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max}, so the words are not the problem: no rewrite and no new voice call.`,
    blocker: "source-material"
  };
}
function socialDirectiveSupport(d, hooks = {}, post) {
  const s = d.set;
  if (post) {
    const refused = revoiceRefusal(d, post);
    if (refused) return refused;
  }
  const need = (has, what) => has ? null : nohook(d, what);
  switch (d.kind) {
    case "text":
      if (s.titleTruncate === "word" || s.stripHashtags || s.trimToChannelMax || s.dropOffBrandSentences || s.dropBannedSentences || s.restoreBody) return null;
      if (s.dedupeHashtags || s.stripEmoji || s.dropBannedWordSentences || s.dropComingSoonSentences) return null;
      return need(hooks.rewriteText, "copy rewrite (Write with limits)");
    case "link":
    case "schedule":
      return null;
    case "post":
      return null;
    case "video":
      if (s.promote || s.reupload) return need(hooks.promoteMedia, s.reupload ? "media re-upload" : "move-to-approved-path");
      if (s.uniqueFile) return need(hooks.copyVideo, "copy-video-to-its-own-file");
      return need(hooks.renderVideo, "Make video");
    case "image":
      if (s.source === "gallery") return need(hooks.pickGalleryImage, "gallery pick");
      if (s.source === "generate") return need(hooks.generateImage, "new image");
      if (s.addCaption) return need(hooks.addCaption, "Add caption");
      if (s.refit) return need(hooks.refitImage, "Refit to platform canvas");
      return null;
    case "publish":
      if (s.hold) return null;
      return need(hooks.readBackPublish, s.readBack === "channel-search" ? "channel search" : "publish read-back");
    case "thumbnail":
      return need(hooks.fixThumbnail || hooks.storeThumbnail, "thumbnail store (storeThumbnail) for the recompress / resize ladder");
    default:
      return null;
  }
}
var VIDEO_FILE = /\.(mp4|mov|m4v|webm)(\?|#|$)/i;
var VIDEO_FORMATS = /* @__PURE__ */ new Set(["video", "short", "reel", "story"]);
function formatMediaMisfit(post, format) {
  var _a2;
  const ch2 = socialChannelOf(post.channel) || post.channel;
  const label = ((_a2 = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _a2.label) || String(post.channel);
  if (VIDEO_FORMATS.has(format)) return "";
  const hasVideo = Boolean(String(post.videoUrl || "").trim()) || (post.imageUrls || []).some((u) => VIDEO_FILE.test(String(u)));
  if (hasVideo) return `The attached video does not fit a ${label} ${format} post (text and an image). Attach an image instead, then run preflight again.`;
  return "";
}
var nohook = (directive, what) => ({
  directive,
  reason: `This desk has no ${what} option wired for preflight retries.`,
  blocker: "missing-generator-option"
});
async function applySocialDirectives(input, directives, hooks = {}, opts = {}) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w;
  let post = __spreadProps(__spreadValues({}, input.post), { imageUrls: [...input.post.imageUrls || []] });
  const unsupported = [];
  const applied = [];
  const facts = {};
  const merge = (p) => {
    if (p) post = __spreadProps(__spreadValues(__spreadValues({}, post), p), { imageUrls: p.imageUrls ? [...p.imageUrls] : post.imageUrls });
  };
  const ch2 = socialChannelOf(post.channel) || post.channel;
  const videoSet = {};
  const videoDirs = [];
  for (const d of directives) {
    const s = d.set;
    if (d.kind === "text") {
      if (s.titleTruncate === "word") {
        const max = Number(s.titleMax) || 70;
        if (post.title) {
          post.title = truncateAtWord(post.title, max);
          applied.push("title truncated at a word boundary");
        } else {
          const derived = youtubeTitleFromCaption(post.caption, max);
          if (!derived) {
            unsupported.push({ directive: d, reason: "The post has no title and no caption sentence to take one from. Add a title.", blocker: "source-material" });
            continue;
          }
          post.title = derived;
          applied.push("title set from the caption's first sentence (caption unchanged)");
        }
      } else if (s.restoreBody) {
        const stored = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
        if (typeof stored !== "string") {
          unsupported.push({ directive: d, reason: "The desk did not pass the stored body.", blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = stored;
        applied.push("stored body put back");
      } else if (s.stripHashtags || s.trimToChannelMax) {
        let next = post.caption;
        if (s.stripHashtags && ch2 === "google_business") next = stripHashtags(next);
        const max = (_b = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _b.captionMax;
        if (s.trimToChannelMax && max && next.length > max) next = truncateAtWord(next, max);
        if (next === post.caption) {
          unsupported.push({
            directive: d,
            reason: `Nothing to strip or trim: ${((_c = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _c.label) || ch2} allows hashtags and the caption is within its limit.`,
            blocker: "channel-or-brand-rule"
          });
          continue;
        }
        const problem = socialCodeFixBodyProblem(ch2, post.caption, next);
        if (problem) {
          unsupported.push({ directive: d, reason: problem, blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = next;
        applied.push(ch2 === "google_business" && s.stripHashtags ? "hashtags stripped (Google Business)" : `caption trimmed to the ${max}-character limit`);
      } else if (s.dropOffBrandSentences) {
        const rules = { brandKey: (_d = input.brand) == null ? void 0 : _d.brandKey, ownTerms: (_e = input.brand) == null ? void 0 : _e.brandOwnTerms, otherBrands: (_f = input.brand) == null ? void 0 : _f.brandOtherBrands };
        post.caption = dropOffBrandSentences(post.caption, rules);
        facts.sentenceDropApplied = true;
        if (post.title && findOffBrandTerms(post.title, rules).length) post.title = "";
        applied.push("sentences with another brand's terms dropped");
      } else if (s.dedupeHashtags) {
        const next = dedupeHashtags(post.caption);
        if (next === post.caption) {
          unsupported.push({ directive: d, reason: "No repeated hashtag to remove in code.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        applied.push("repeated hashtags removed (one block kept)");
      } else if (s.stripEmoji) {
        const before = post.caption;
        post.caption = stripEmoji(post.caption);
        if (post.title && findEmoji(post.title).length) post.title = stripEmoji(post.title);
        if (post.caption === before) {
          unsupported.push({ directive: d, reason: "No emoji to strip in the caption.", blocker: "source-material" });
          continue;
        }
        facts.sentenceDropApplied = true;
        applied.push("emoji stripped");
      } else if (s.dropBannedWordSentences) {
        const words2 = ((_g = input.brand) == null ? void 0 : _g.bannedWords) || [];
        const has = (t) => findBannedWords(t, words2).length > 0;
        post.caption = dropSentencesWith(post.caption, has);
        if (post.title && has(post.title)) post.title = "";
        facts.sentenceDropApplied = true;
        applied.push("sentences and hashtags with banned words dropped");
      } else if (s.dropComingSoonSentences) {
        const claims = ((_h = input.brand) == null ? void 0 : _h.comingSoonClaims) || [];
        const has = (t) => findComingSoonClaims(t, claims).length > 0;
        post.caption = dropSentencesWith(post.caption, has);
        if (post.title && has(post.title)) post.title = "";
        facts.sentenceDropApplied = true;
        applied.push("sentences promoting coming-soon features dropped");
      } else if (s.dropBannedSentences) {
        post.caption = dropBannedSentences(post.caption);
        facts.sentenceDropApplied = true;
        if (post.title && findBannedPavilionMarketingTerms(post.title).length) post.title = "";
        applied.push("sentences with banned names dropped");
      } else if (hooks.rewriteText) {
        const text = `${post.caption}
${post.title || ""}`;
        const avoidTerms = s.rewrite === "avoid-banned-terms" ? findBannedPavilionMarketingTerms(text).map((h) => h.term) : s.rewrite === "avoid-banned-words" ? findBannedWords(text, (_i = input.brand) == null ? void 0 : _i.bannedWords).map((h) => h.term) : s.rewrite === "live-features-only" ? findComingSoonClaims(text, (_j = input.brand) == null ? void 0 : _j.comingSoonClaims).map((h) => h.feature) : s.rewrite === "brand-fit" || s.rewrite === "brand-fresh" ? findOffBrandTerms(text, { brandKey: (_k = input.brand) == null ? void 0 : _k.brandKey, ownTerms: (_l = input.brand) == null ? void 0 : _l.brandOwnTerms, otherBrands: (_m = input.brand) == null ? void 0 : _m.brandOtherBrands }).map((h) => h.term) : void 0;
        merge(
          await hooks.rewriteText(post, {
            field: s.field === "title" ? "title" : s.field === "caption" ? "caption" : void 0,
            titleMax: typeof s.titleMax === "number" ? s.titleMax : void 0,
            titleTemplate: typeof s.titleTemplate === "string" ? s.titleTemplate : void 0,
            rewrite: typeof s.rewrite === "string" ? s.rewrite : void 0,
            avoidTerms
          })
        );
        applied.push("copy regenerated");
      } else unsupported.push(nohook(d, "copy rewrite (Write with limits)"));
    } else if (d.kind === "link") {
      const link = String(post.linkUrl || "").trim();
      if (s.drop) {
        post.linkUrl = "";
        applied.push("link dropped");
        continue;
      }
      let target = link;
      if (s.replace === "brand-home") {
        if (!((_n = input.brand) == null ? void 0 : _n.homeUrl)) {
          unsupported.push({ directive: d, reason: "No brand home page is set for this desk.", blocker: "missing-asset" });
          continue;
        }
        target = input.brand.homeUrl;
      }
      if (s.addUtm && target) {
        target = withSocialUtm(target, { channel: ch2, campaign: ((_o = input.brand) == null ? void 0 : _o.utmCampaign) || "staff", content: post.id });
      }
      post.linkUrl = target;
      applied.push("link tagged");
    } else if (d.kind === "schedule") {
      const tz = ((_p = input.brand) == null ? void 0 : _p.timeZone) || "America/New_York";
      if (s.clear) {
        post.scheduledAt = null;
        applied.push("time cleared");
      } else {
        const at = nextFreeDay(post, input.siblings || [], s.shift === "next-free-week" ? 7 : 1, tz, opts.now);
        if (!at) unsupported.push({ directive: d, reason: "No free day for this channel in the next 60 days.", blocker: "channel-or-brand-rule" });
        else {
          post.scheduledAt = at;
          applied.push(`moved to ${at.slice(0, 10)}`);
        }
      }
    } else if (d.kind === "post") {
      if (s.format === "channel-default") {
        if (hooks.conformFormat) {
          const r = await hooks.conformFormat(post);
          if (r && "unsupported" in r && typeof r.unsupported === "string") {
            unsupported.push({ directive: d, reason: r.unsupported, blocker: (_q = r.blocker) != null ? _q : "missing-asset" });
            continue;
          }
          merge(r);
          applied.push("format converted");
        } else {
          const fmt = (_s = (_r = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _r.formats) == null ? void 0 : _s[0];
          if ((_u = (_t = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _t.formats) == null ? void 0 : _u.includes(post.format)) {
            unsupported.push({ directive: d, reason: `The post is already in a format ${SOCIAL_CHANNEL_RULES[ch2].label} takes, so a format change cannot fix it.`, blocker: "channel-or-brand-rule" });
            continue;
          }
          const misfit = fmt && fmt !== post.format ? formatMediaMisfit(post, fmt) : "";
          if (misfit) unsupported.push({ directive: d, reason: misfit, blocker: "missing-asset" });
          else if (fmt && fmt !== post.format) {
            post.format = fmt;
            applied.push(`format converted to ${fmt}`);
          } else unsupported.push({ directive: d, reason: "The post is already in the channel default format.", blocker: "channel-or-brand-rule" });
        }
      } else if (hooks.retarget) merge(await hooks.retarget(post, String(s.retarget || s.hold || "")));
      else unsupported.push({ directive: d, reason: "Moving a post to another channel needs an operator (a channel or brand rule).", blocker: "channel-or-brand-rule" });
    } else if (d.kind === "video") {
      if (s.promote || s.reupload) {
        if (hooks.promoteMedia) merge(await hooks.promoteMedia(post, s.reupload ? "reupload" : "approved"));
        else unsupported.push(nohook(d, s.reupload ? "media re-upload" : "move-to-approved-path"));
      } else if (s.uniqueFile) {
        if (hooks.copyVideo) merge(await hooks.copyVideo(post));
        else unsupported.push(nohook(d, "copy-video-to-its-own-file"));
      } else {
        const refused = revoiceRefusal(d, post);
        if (refused) {
          unsupported.push(refused);
          continue;
        }
        Object.assign(videoSet, s);
        videoDirs.push(d);
      }
    } else if (d.kind === "image") {
      if (s.source === "gallery") {
        if (hooks.pickGalleryImage) merge(await hooks.pickGalleryImage(post, { exactSize: s.exactSize === true, avoid: typeof s.avoid === "string" ? s.avoid : void 0 }));
        else unsupported.push(nohook(d, "gallery pick"));
      } else if (s.source === "generate") {
        if (hooks.generateImage) merge(await hooks.generateImage(post, { exactSize: s.exactSize === true, addCaption: s.addCaption === true }));
        else unsupported.push({ directive: d, reason: "Generating a new image is off for this desk.", blocker: "missing-generator-option" });
      } else if (s.addCaption) {
        if (s.refit && hooks.refitImage) merge(await hooks.refitImage(post, "canvas"));
        if (hooks.addCaption) merge(await hooks.addCaption(post, { refit: s.refit === "canvas" }));
        else unsupported.push(nohook(d, "Add caption"));
      } else if (s.refit) {
        if (hooks.refitImage) merge(await hooks.refitImage(post, s.refit === "framed" ? "framed" : "canvas"));
        else unsupported.push(nohook(d, "Refit to platform canvas"));
      } else if (s.drop === "unconfirmed") {
        unsupported.push({ directive: d, reason: "A person confirms the suggested image or picks one from the gallery (Confirm or Gallery on the post).", blocker: "missing-asset" });
      } else unsupported.push(nohook(d, `image ${JSON.stringify(s)}`));
    } else if (d.kind === "publish") {
      if (s.hold) {
        unsupported.push({ directive: d, reason: "Held as Not verified: a person checks the channel (sending again could post twice).", blocker: "account-or-connection" });
      } else if (hooks.readBackPublish) {
        const patch = await hooks.readBackPublish(post, s.readBack === "channel-search" ? "channel-search" : "platform");
        merge(patch);
        const proof = (_v = patch == null ? void 0 : patch.aiMeta) == null ? void 0 : _v.publishProof;
        if (proof) facts.publishProof = proof;
        applied.push(s.readBack === "channel-search" ? "searched the channel for the post" : "read the post back from the platform");
      } else unsupported.push(nohook(d, s.readBack === "channel-search" ? "channel search" : "publish read-back"));
    } else if (d.kind === "thumbnail") {
      const step = [1, 2, 3].includes(Number(s.step)) ? Number(s.step) : null;
      const thumbUrl = typeof ((_w = post.aiMeta) == null ? void 0 : _w.thumbnailUrl) === "string" ? String(post.aiMeta.thumbnailUrl) : "";
      if (hooks.fixThumbnail) {
        merge(
          await hooks.fixThumbnail(post, {
            step: step != null ? step : void 0,
            quality: typeof s.quality === "number" ? s.quality : void 0,
            resize: typeof s.resize === "string" ? s.resize : void 0,
            source: typeof s.source === "string" ? s.source : void 0,
            aggressive: s.aggressive === true
          })
        );
        applied.push(`thumbnail fixed by the desk (step ${step != null ? step : "?"})`);
      } else if (!hooks.storeThumbnail || !step) {
        unsupported.push(nohook(d, "thumbnail store (storeThumbnail) for the recompress / resize ladder"));
      } else if (!thumbUrl) {
        unsupported.push({ directive: d, reason: "The post has no thumbnail URL to re-encode.", blocker: "missing-asset" });
      } else {
        const src = hooks.loadThumbnail ? await hooks.loadThumbnail(post, thumbUrl) : await fetchThumbnail(thumbUrl);
        let out;
        try {
          out = await remediateYouTubeThumbnail(src, step, { sharp: hooks.thumbnailEncoder });
        } catch (err) {
          unsupported.push({ directive: d, reason: err instanceof Error ? err.message : "Thumbnail re-encode failed.", blocker: "missing-generator-option" });
          continue;
        }
        merge(await hooks.storeThumbnail(post, { bytes: out.bytes, contentType: out.contentType, note: out.note }));
        facts.thumbnailBytes = out.bytes.byteLength;
        applied.push(out.note);
      }
    }
  }
  if (videoDirs.length) {
    if (!hooks.renderVideo) {
      for (const d of videoDirs) unsupported.push(nohook(d, "Make video"));
    } else {
      const motion = {};
      if (typeof videoSet.supersample === "number") motion.supersample = videoSet.supersample;
      if (videoSet.kenBurns === "off") motion.mode = "gentle";
      if (videoSet.motion === "static") motion.mode = "static";
      const scriptMode = String(videoSet.script || "");
      const modes = ["lengthen", "more-scenes", "fresh-angle", "pauses"];
      const mode = modes.find((m) => m === scriptMode);
      const script = mode ? { mode, minWords: Number(videoSet.minWords) || 70, maxWords: Number(videoSet.maxWords) || 110 } : void 0;
      merge(
        await hooks.renderVideo(post, __spreadValues(__spreadValues(__spreadValues(__spreadValues({
          motion: Object.keys(motion).length ? motion : void 0,
          seed: videoSet.seed ? `${post.id}:${Date.now()}` : void 0,
          freshScript: videoSet.regenerate === "script"
        }, script ? { script } : {}), videoSet.voiceSpeed === "natural" ? { voiceSpeed: "natural" } : {}), videoSet.scenes === "fewer" || videoSet.scenes === "more" ? { scenes: videoSet.scenes } : {}), (videoSet.retime === "pauses" || videoSet.retime === "slower") && videoSet.regenerate !== "script" ? { retime: videoSet.retime } : {}))
      );
      applied.push("video made again");
    }
  }
  return { post, unsupported, applied, facts: Object.keys(facts).length ? facts : void 0 };
}

// src/preflight/pace-checks.ts
var pass2 = (reason = "OK") => ({ pass: true, reason });
var skip2 = (reason) => ({ pass: true, skipped: true, reason });
function stampedVideoTiming(post) {
  var _a2, _b;
  if (!String(post.videoUrl || "").trim()) return null;
  const m = post.aiMeta || {};
  const num2 = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
  const durationSec = num2(m.videoDurationMs) != null ? num2(m.videoDurationMs) / 1e3 : null;
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  const words2 = (_a2 = num2(m.voiceoverWords)) != null ? _a2 : countScriptWords(script) || null;
  const voiceoverSec = (_b = num2(m.voiceoverSeconds)) != null ? _b : num2(m.videoVoiceoverSeconds);
  const minSceneSec = num2(m.videoMinSceneSec);
  if (durationSec == null && voiceoverSec == null && minSceneSec == null) return null;
  return { durationSec, voiceoverSec, words: words2, minSceneSec };
}
function socialPostIsShort(post) {
  const m = post.aiMeta || {};
  const w = Number(m.videoWidth);
  const h = Number(m.videoHeight);
  if (w > 0 && h > 0) return h > w;
  const aspect = typeof m.aspectRatio === "string" ? m.aspectRatio : void 0;
  const form = typeof m.videoForm === "string" ? m.videoForm : void 0;
  return isShortVideo({ aspectRatio: aspect, videoForm: form, format: post.format, channel: post.channel });
}
function verdictFor(input) {
  var _a2;
  if (!String(input.post.videoUrl || "").trim()) return { skip: "No video." };
  if (!socialPostIsShort(input.post)) return { skip: "Not a Short (long-form keeps its own 60 to 90 s rule)." };
  const t = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming;
  if (!t) return { skip: "Video timing not measured (no render stamp and ffmpeg could not read the file)." };
  return { verdict: shortPaceVerdict({ words: t.words, durationSec: t.durationSec, voiceoverSec: t.voiceoverSec, minSceneSec: t.minSceneSec }) };
}
var [LENGTHEN, MORE_SCENES, FRESH] = SHORT_SCRIPT_RETRY_STEPS;
var REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND = "script-out-of-band";
var scriptSet = (s) => ({ regenerate: "script", script: s.mode, minWords: s.minWords, maxWords: s.maxWords, voiceSpeed: "natural" });
var minDurationCheck = {
  id: "video.min-duration",
  version: 1,
  title: `Short runs ${SHORT_MIN_SECONDS} s or more`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." ? pass2(v.skip) : skip2(v.skip);
    const d = v.verdict.duration;
    if (!d) return skip2("Video length not measured.");
    if (d.ok) return pass2();
    return { pass: false, measured: (_a2 = d.measured) != null ? _a2 : 0, limit: d.limit, reason: d.reason, blocker: "source-material" };
  },
  howToPass: `The Short runs ${SHORT_MIN_SECONDS} seconds or more, measured on the rendered video (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} s): a ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} word script read at the voice's natural speed, with scenes planned to fill the time.`,
  manualFix: `Rewrite the voiceover to ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words (same idea, a concrete example), then Make video again. Never speed the voice up or pad with silence.`,
  ladder: [
    { label: LENGTHEN.label, directives: [{ kind: "video", set: scriptSet(LENGTHEN) }], blocker: "source-material" },
    { label: MORE_SCENES.label, directives: [{ kind: "video", set: __spreadProps(__spreadValues({}, scriptSet(MORE_SCENES)), { scenes: "more" }) }], blocker: "source-material" },
    { label: FRESH.label, directives: [{ kind: "video", set: scriptSet(FRESH) }], blocker: "source-material" }
  ]
};
var voicePaceCheck = {
  id: "video.voice-pace",
  version: 1,
  title: `Voice pace ${SHORT_MAX_WORDS_PER_SECOND} words a second or slower`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." ? pass2(v.skip) : skip2(v.skip);
    const p = v.verdict.pace;
    if (!p) return skip2("Voiceover words or length not measured.");
    if (p.ok) return pass2();
    return { pass: false, measured: (_a2 = p.measured) != null ? _a2 : 0, limit: p.limit, reason: p.reason, blocker: "source-material" };
  },
  howToPass: `The voice speaks ${SHORT_MAX_WORDS_PER_SECOND} words a second or slower over the measured voiceover: natural voice speed (1.0, no speed-up) and a script that fits the time.`,
  manualFix: `Make video again: the same voice is re-timed with wider pauses (no new voice call). Rewrite the script only when it is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words.`,
  ladder: [
    { label: "Re-time the same voice with wider pauses (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "pauses", voiceSpeed: "natural" } }], blocker: "source-material" },
    { label: "Re-time the same voice: wider pauses and playback up to 3% slower (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "slower", voiceSpeed: "natural" } }], blocker: "source-material" },
    {
      label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: rewrite it in short sentences (75 to 90 words) and voice it once`,
      directives: [{ kind: "video", set: { regenerate: "script", script: "pauses", minWords: 75, maxWords: 90, voiceSpeed: "natural", revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND } }],
      blocker: "source-material"
    }
  ]
};
var sceneReadableCheck = {
  id: "video.scene-readable",
  version: 1,
  title: `Every scene ${SHORT_MIN_SCENE_SECONDS} s or longer`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." ? pass2(v.skip) : skip2(v.skip);
    const s = v.verdict.scene;
    if (!s) return skip2("Scene lengths not measured.");
    if (s.ok) return pass2();
    return { pass: false, measured: (_a2 = s.measured) != null ? _a2 : 0, limit: s.limit, reason: s.reason, blocker: "source-material" };
  },
  howToPass: `No scene of the Short is on screen for less than ${SHORT_MIN_SCENE_SECONDS} seconds, so each one can be read.`,
  manualFix: `Make video again with fewer scenes on the same voice (no new voice call). Lengthen the script only when it is under ${SHORT_SCRIPT_WORDS.min} words.`,
  ladder: [
    { label: "Make the video again with fewer, longer scenes on the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer" } }], blocker: "source-material" },
    { label: "Merge short scenes into their neighbours and re-time the same voice (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", scenes: "fewer", retime: "slower" } }], blocker: "source-material" },
    {
      label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: ${LENGTHEN.label.charAt(0).toLowerCase()}${LENGTHEN.label.slice(1)}, voiced once`,
      directives: [{ kind: "video", set: __spreadProps(__spreadValues({}, scriptSet(LENGTHEN)), { revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND }) }],
      blocker: "source-material"
    }
  ]
};
var PACE_PREFLIGHT_CHECKS = [minDurationCheck, voicePaceCheck, sceneReadableCheck];

// src/preflight/af-video-checks.ts
var pass3 = (reason = "OK") => ({ pass: true, reason });
var skip3 = (reason) => ({ pass: true, skipped: true, reason });
var ALREADY_SCHEDULED = ["scheduled", "queued", "published"];
function afVideoStandardScope(input) {
  if (input.stage !== "approve") return "Checked at Approve only; publish checks the official hard caps.";
  if (!String(input.post.videoUrl || "").trim()) return "No video.";
  if (ALREADY_SCHEDULED.includes(String(input.post.status || "").toLowerCase())) return "Already scheduled; the AF video standard applies to new drafts.";
  if (!socialPostIsShort(input.post)) return "Not a Short.";
  return null;
}
var metaOf = (input) => input.post.aiMeta || {};
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
function verdict(r, measured, limit) {
  if (r.ok) return pass3(r.message);
  return { pass: false, measured, limit, reason: r.message, blocker: "source-material" };
}
function scoped(input, run) {
  const out = afVideoStandardScope(input);
  if (out) return out === "No video." ? pass3(out) : skip3(out);
  return run(metaOf(input));
}
var afResolutionCheck = {
  id: "video.af-resolution",
  version: 1,
  title: `Short is ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height} (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    var _a2;
    const w = num(meta.videoWidth);
    const h = num(meta.videoHeight);
    if (w == null || h == null) return skip3("Rendered size not stamped.");
    const r = checkOutputResolution({ width: w, height: h }, { vertical: true });
    if (!r.ok && ((_a2 = input.env) == null ? void 0 : _a2.SOCIAL_AF_RESOLUTION_GATE) !== "hold") return skip3(`${r.message} (not held: SOCIAL_AF_RESOLUTION_GATE is not "hold").`);
    return verdict(r, `${w}x${h}`, `${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}`);
  }),
  howToPass: `The Short is rendered at exactly ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}, the same as AuraFlux customer videos.`,
  manualFix: `Make video again at ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height} (9:16). Do not upload a smaller file.`,
  ladder: [
    { label: "Make the video again at 1080x1920", directives: [{ kind: "video", set: { rerender: "current", width: 1080, height: 1920 } }], blocker: "missing-generator-option" },
    { label: "Conform the rendered file to 1080x1920", directives: [{ kind: "video", set: { conform: "1080x1920" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to render it at 1080x1920", directives: [{ kind: "post", set: { hold: "af-resolution" } }], blocker: "source-material" }
  ]
};
var afCaptionsSafeCheck = {
  id: "video.af-captions-safe",
  version: 1,
  title: "Burned captions clear the platform UI and name bar (AF standard)",
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    if (typeof meta.videoCaptionsBurned !== "boolean") return skip3("Burned captions not stamped.");
    const p = meta.videoCaptionPlacement;
    const placement = p && typeof p.bottomShare === "number" ? { vertical: p.vertical !== false, bottomShare: p.bottomShare } : null;
    const bar = num(meta.videoNameBarShare);
    const r = checkCaptionsSafeZone(__spreadValues({
      captionsOrdered: meta.videoCaptionsBurned,
      captionsApplied: meta.videoCaptionsBurned,
      placement
    }, bar != null ? { nameBarShare: bar } : {}));
    return verdict(r, placement ? placement.bottomShare : "not recorded", AF_PLATFORM_UI_BOTTOM_SHARE);
  }),
  howToPass: `Burned-in captions have their bottom edge at least ${AF_PLATFORM_UI_BOTTOM_SHARE * 100}% up the frame, above the brand name bar, and their placement is recorded by the render.`,
  manualFix: "Make video again without burned-in captions (brand Shorts use the platform captions), or with captions placed in the lower-middle safe zone.",
  ladder: [
    { label: "Make the video again without burned-in captions", directives: [{ kind: "video", set: { rerender: "current", burnedCaptions: false } }], blocker: "source-material" },
    { label: "Make the video again with captions in the safe zone", directives: [{ kind: "video", set: { rerender: "current", captionPlacement: "safe-zone" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to fix the captions", directives: [{ kind: "post", set: { hold: "af-captions" } }], blocker: "source-material" }
  ]
};
var afFeaturesCheck = {
  id: "video.af-features",
  version: 1,
  title: "Every ordered video feature was applied (AF standard)",
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    const s = meta.videoFeatureSummary;
    if (!s || typeof s !== "object") return skip3("Feature summary not stamped.");
    const r = checkFeaturesDelivered(s);
    return verdict(r, (s.featuresNotApplied || []).length, 0);
  }),
  howToPass: "Every feature asked for on the video (captions, grade, loudness, ducking) is recorded as applied by the render.",
  manualFix: "Make video again; if a feature keeps failing, remove it from the request.",
  ladder: [
    { label: "Make the video again with the missing features", directives: [{ kind: "video", set: { rerender: "current", features: "missing" } }], blocker: "source-material" },
    { label: "Make the video again from scratch with the same request", directives: [{ kind: "video", set: { rerender: "fresh" } }], blocker: "source-material" },
    { label: "Hold the post for a person to check the features", directives: [{ kind: "post", set: { hold: "af-features" } }], blocker: "source-material" }
  ]
};
var afCropUpscaleCheck = {
  id: "video.af-crop-upscale",
  version: 1,
  title: `No crop scaled past ${AF_MAX_UPSCALE_RATIO}x (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    if (!Array.isArray(meta.videoCrops)) return skip3("Crops not stamped.");
    const r = checkCropUpscale(meta.videoCrops);
    const worst = r.details.over.reduce((m, o) => Math.max(m, o.fill), 0);
    return verdict(r, worst, AF_MAX_UPSCALE_RATIO);
  }),
  howToPass: `Every cropped part of the frame is scaled ${AF_MAX_UPSCALE_RATIO}x or less to fill its slot, so nothing looks blurry.`,
  manualFix: "Use a larger or sharper source clip, or a wider crop, then Make video again.",
  ladder: [
    { label: "Make the video again with a wider crop", directives: [{ kind: "video", set: { rerender: "current", crop: "wider" } }], blocker: "source-material" },
    { label: "Make the video again with padded panels instead of stretching", directives: [{ kind: "video", set: { rerender: "current", crop: "pad" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to pick a sharper source", directives: [{ kind: "post", set: { hold: "af-crop" } }], blocker: "source-material" }
  ]
};
var afAvSyncCheck = {
  id: "video.af-av-sync",
  version: 1,
  title: `Audio and video end within ${AF_AV_SYNC_TOLERANCE_SEC} s (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    const d = meta.videoStreamDurations;
    if (!d || typeof d !== "object") return skip3("Stream durations not stamped.");
    const r = checkAvSync({ v: num(d.v), a: num(d.a) });
    return verdict(r, typeof r.details.gap === "number" ? Math.round(r.details.gap * 100) / 100 : 0, AF_AV_SYNC_TOLERANCE_SEC);
  }),
  howToPass: `The audio and video streams of the Short are the same length, within ${AF_AV_SYNC_TOLERANCE_SEC} seconds.`,
  manualFix: "Make video again; if the voice is longer than the scenes, shorten the script.",
  ladder: [
    { label: "Make the video again on the same voice", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "source-material" },
    { label: "Make the video again and trim audio to the video length", directives: [{ kind: "video", set: { rerender: "current", audio: "trim-to-video" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to fix the sync", directives: [{ kind: "post", set: { hold: "af-av-sync" } }], blocker: "source-material" }
  ]
};
var AF_VIDEO_PREFLIGHT_CHECKS = [afResolutionCheck, afCaptionsSafeCheck, afFeaturesCheck, afCropUpscaleCheck, afAvSyncCheck];

// src/preflight/checks.ts
var ALL2 = ["post-text", "image", "video"];
var MEDIA = ["image", "video"];
var pass4 = (reason = "OK") => ({ pass: true, reason });
var skip4 = (reason) => ({ pass: true, skipped: true, reason });
function channelOf2(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function isVideoPost(post) {
  var _a2;
  return Boolean((_a2 = post.videoUrl) == null ? void 0 : _a2.trim()) || ["video", "short", "reel"].includes(String(post.format));
}
var FEED_IMAGE_REQUIRED_CHANNELS = ["facebook", "instagram", "linkedin", "google_business"];
function hasMedia(post) {
  return Boolean(String(post.videoUrl || "").trim()) || (post.imageUrls || []).some((u) => String(u || "").trim());
}
function isFeedFormat(format) {
  const f = String(format || "feed").toLowerCase();
  return f === "feed" || f === "carousel" || f === "";
}
function socialDeclaredMediaKind(post, brand = {}) {
  var _a2;
  if (["video", "short", "reel", "long"].includes(String(post.format || "").toLowerCase())) return "video";
  const ch2 = channelOf2(post);
  const textOk = (brand.textOnlyChannels || []).map((c) => c.toLowerCase()).includes(ch2);
  if (textOk) return "post-text";
  if (((_a2 = post.aiMeta) == null ? void 0 : _a2.needsImage) === true) return "image";
  const required = (brand.imageRequiredChannels || FEED_IMAGE_REQUIRED_CHANNELS).map((c) => c.toLowerCase());
  if (isFeedFormat(post.format) && required.includes(ch2)) return "image";
  return "post-text";
}
function socialPreflightKind(post, stage, brand = {}) {
  var _a2;
  if (stage === "draft") return "post-text";
  if (isVideoPost(post)) return "video";
  if ((_a2 = post.imageUrls) == null ? void 0 : _a2.length) return "image";
  if (socialDeclaredMediaKind(post, brand) === "image") return "image";
  return "post-text";
}
function dayIn(iso, timeZone) {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function asSocialPost(post) {
  const meta = post.aiMeta || {};
  return {
    channel: channelOf2(post),
    format: String(post.format || "feed"),
    caption: String(post.caption || ""),
    title: post.title || void 0,
    linkUrl: post.linkUrl || void 0,
    imageUrls: [...post.imageUrls || []],
    videoUrl: post.videoUrl || void 0,
    thumbnailUrl: typeof meta.thumbnailUrl === "string" ? meta.thumbnailUrl : void 0
  };
}
function youtubeTitleOf(input) {
  var _a2;
  const t = input.post.title || (((_a2 = input.brand) == null ? void 0 : _a2.captionTitle) ? captionTitleLine(input.post.caption) : "");
  return String(t || "").replace(/\s+/g, " ").trim();
}
var channelPolicyCheck = {
  id: "post.channel-policy",
  version: 1,
  title: "Channel publishing rules",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const stage = input.stage === "draft" ? "draft" : "publish";
    const flags = prePublishCheck(asSocialPost(input.post), { stage }).flags.filter(
      (f) => f.message !== "YouTube title is over 70 characters." && !/is not a public https URL/.test(f.message)
    );
    if (!flags.length) return pass4();
    return { pass: false, measured: flags.length, limit: 0, reason: flags.map((f) => f.message).join(" "), blocker: "channel-or-brand-rule" };
  },
  howToPass: "The post meets every publishing rule for its channel and format (media type and count, format, visibility, caption length, no hashtags on Google Business).",
  manualFix: "Open the post, fix the field named in the reason (caption, format or media), then preflight again.",
  ladder: [
    { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "channel-or-brand-rule" },
    { label: "Strip hashtags and trim the caption to the channel maximum", directives: [{ kind: "text", set: { stripHashtags: true, trimToChannelMax: true } }], blocker: "channel-or-brand-rule" },
    { label: "Switch to the channel default format", directives: [{ kind: "post", set: { format: "channel-default" } }], blocker: "channel-or-brand-rule" }
  ]
};
var youtubeTitleCheck = {
  id: "text.youtube-title-length",
  version: 1,
  title: "YouTube title length",
  appliesTo: { kinds: ALL2, channels: ["youtube"] },
  run(input) {
    const title = youtubeTitleOf(input);
    if (!title) return { pass: false, measured: 0, limit: YOUTUBE_TITLE_MAX, reason: "YouTube needs a title.", blocker: "source-material" };
    if (title.length <= YOUTUBE_TITLE_MAX) return pass4();
    return { pass: false, measured: title.length, limit: YOUTUBE_TITLE_MAX, reason: `YouTube title is ${title.length} characters, limit ${YOUTUBE_TITLE_MAX}.` };
  },
  howToPass: `A YouTube title of 1 to ${YOUTUBE_TITLE_MAX} characters.`,
  manualFix: `Edit the title to ${YOUTUBE_TITLE_MAX} characters or fewer, keeping the main keyword first.`,
  ladder: [
    { label: `Regenerate the title with a hard ${YOUTUBE_TITLE_MAX}-character limit in the prompt`, directives: [{ kind: "text", set: { field: "title", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "missing-generator-option" },
    { label: "Use the shorter title template", directives: [{ kind: "text", set: { field: "title", titleTemplate: "short" } }], blocker: "missing-generator-option" },
    { label: "Truncate at a word boundary", directives: [{ kind: "text", set: { field: "title", titleTruncate: "word", titleMax: YOUTUBE_TITLE_MAX } }], blocker: "source-material" }
  ]
};
var linkUtmCheck = {
  id: "link.valid-utm",
  version: 1,
  title: "Link valid with UTM",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const link = String(input.post.linkUrl || "").trim();
    if (!link) return pass4("No link.");
    let u;
    try {
      u = new URL(link);
    } catch (e) {
      return { pass: false, measured: link, limit: "https URL", reason: `The link "${link}" is not a valid URL.`, blocker: "source-material" };
    }
    if (u.protocol !== "https:" || /^(localhost|127\.|10\.|192\.168\.)/.test(u.hostname)) {
      return { pass: false, measured: link, limit: "public https URL", reason: `The link ${link} is not a public https URL.`, blocker: "source-material" };
    }
    if (((_a2 = input.brand) == null ? void 0 : _a2.requireUtm) === true && !u.searchParams.get("utm_source")) {
      return { pass: false, measured: "no utm_source", limit: "utm_source, utm_medium, utm_campaign", reason: "The link has no UTM tags, so clicks are not attributed to this channel.", blocker: "source-material" };
    }
    return pass4();
  },
  howToPass: "Any link is a valid public https URL (UTM tags are added at publish when missing; desks that require them up front need utm_source, utm_medium and utm_campaign).",
  manualFix: "Replace the link with the public page URL and add ?utm_source=<channel>&utm_medium=social&utm_campaign=<campaign>.",
  ladder: [
    { label: "Add UTM tags to the link", directives: [{ kind: "link", set: { addUtm: true } }], blocker: "source-material" },
    { label: "Use the brand home page with UTM tags", directives: [{ kind: "link", set: { replace: "brand-home", addUtm: true } }], blocker: "missing-asset" },
    { label: "Drop the link", directives: [{ kind: "link", set: { drop: true } }], blocker: "channel-or-brand-rule" }
  ]
};
var marketingBanCheck = {
  id: "text.marketing-ban",
  version: 1,
  title: "Banned names (Pavilion marketing ban)",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    if (((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) !== "pavilion") return pass4("No ban list for this brand.");
    const p = input.post;
    const meta = p.aiMeta || {};
    const hay = [p.caption, p.title, p.linkUrl, ...p.imageUrls || [], p.videoUrl, meta.imageSourceUrl, meta.overlayText].filter(Boolean).join("\n");
    const hits = findBannedPavilionMarketingTerms(String(hay));
    if (!hits.length) return pass4();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned name${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `${h.term} ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "No name from the brand's banned list (customer and demo names) anywhere in the caption, title, link, image or video source.",
  manualFix: "Rewrite the sentence without the name and pick a gallery image that is not a demo or internal capture.",
  ladder: [
    { label: "Rewrite the copy avoiding the banned names", directives: [{ kind: "text", set: { rewrite: "avoid-banned-terms" } }], blocker: "source-material" },
    { label: "Pick another gallery image (no demo or internal captures)", directives: [{ kind: "image", set: { source: "gallery", avoid: "banned-captures" } }], blocker: "missing-asset" },
    { label: "Drop every sentence that names a banned term", directives: [{ kind: "text", set: { dropBannedSentences: true } }], blocker: "source-material" }
  ]
};
var channelAllowedCheck = {
  id: "channel.allowed-for-brand",
  version: 1,
  title: "Channel allowed for this brand",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const allowed = (_a2 = input.brand) == null ? void 0 : _a2.allowedChannels;
    if (!(allowed == null ? void 0 : allowed.length)) return pass4("Every channel allowed.");
    const ch2 = channelOf2(input.post);
    const ok = allowed.some((a) => (socialChannelOf(a) || a.toLowerCase()) === ch2);
    if (ok) return pass4();
    return { pass: false, measured: ch2, limit: allowed.join(", "), reason: `This brand does not post to ${ch2}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The post goes to a channel this brand posts to.",
  manualFix: "Cancel this post, or move its copy to a channel the brand uses.",
  ladder: [
    { label: "Move the post to an allowed channel with the same format", directives: [{ kind: "post", set: { retarget: "same-format" } }], blocker: "channel-or-brand-rule" },
    { label: "Move the post to the brand's primary channel", directives: [{ kind: "post", set: { retarget: "brand-primary" } }], blocker: "channel-or-brand-rule" },
    { label: "Hold the post as by-hand only", directives: [{ kind: "post", set: { hold: "by-hand" } }], blocker: "channel-or-brand-rule" }
  ]
};
var onePerDayCheck = {
  id: "schedule.one-per-channel-per-day",
  version: 1,
  title: "One post per channel per day",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const at = input.post.scheduledAt;
    if (!at) return pass4("Not scheduled yet.");
    const tz = ((_a2 = input.brand) == null ? void 0 : _a2.timeZone) || "America/New_York";
    const day = dayIn(at, tz);
    const ch2 = channelOf2(input.post);
    const fmt = String(input.post.format || "");
    const clash = (input.siblings || []).filter(
      (s) => Boolean(socialChannelDayClash([s], { id: input.post.id, channel: ch2, scheduledAt: at }, { timeZone: tz }))
    );
    if (!clash.length) return pass4();
    return { pass: false, measured: clash.length + 1, limit: 1, reason: `${clash.length + 1} ${ch2}${fmt ? ` ${fmt}` : ""} posts on ${day}, limit 1 per channel per day.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No other scheduled or published post on this channel on the same day (brand time zone).",
  manualFix: "Move this post to an open day on the calendar.",
  ladder: [
    { label: "Move to the next free day", directives: [{ kind: "schedule", set: { shift: "next-free-day" } }], blocker: "channel-or-brand-rule" },
    { label: "Move to the same weekday next week (or the next free day after it)", directives: [{ kind: "schedule", set: { shift: "next-free-week" } }], blocker: "channel-or-brand-rule" },
    { label: "Clear the time so it waits for a slot", directives: [{ kind: "schedule", set: { clear: true } }], blocker: "channel-or-brand-rule" }
  ]
};
function isUnapprovedVideoUrl(url) {
  const key = videoObjectKey(url);
  return Boolean(key && key.startsWith(UNAPPROVED_VIDEO_PREFIX));
}
var publicPathCheck = {
  id: "media.public-path",
  version: 2,
  title: "Media on a public, readable path",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const urls = [input.post.videoUrl, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass4("No media.");
    for (const url of urls) {
      if (!/^https:\/\//i.test(url)) return { pass: false, measured: url, limit: "https URL", reason: `Media ${url} is not on a public https URL.`, blocker: "missing-asset" };
      const unapproved = isUnapprovedVideoUrl(url);
      if (input.stage === "publish" && unapproved) {
        return { pass: false, measured: url, limit: "staff-video/approved/", reason: "The video still sits under staff-video/unapproved/, which only Staff can read; the platform would get a 401.", blocker: "missing-asset" };
      }
      const status = (_b = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus) == null ? void 0 : _b[url];
      if (input.stage !== "publish" && unapproved && (status === 401 || status === 403)) continue;
      if (typeof status === "number" && (status < 200 || status >= 400)) {
        return { pass: false, measured: status, limit: "2xx", reason: `Media ${url} answers HTTP ${status}, so the platform cannot fetch it.`, blocker: status === 401 || status === 403 ? "account-or-connection" : "missing-asset" };
      }
    }
    return pass4();
  },
  howToPass: "Every image and video URL is public https and answers 200. A draft render under staff-video/unapproved/ may answer 401 before Approve (Approve moves it to staff-video/approved/); at publish it must be on the approved path and answer 200.",
  manualFix: "Approve the post again (it moves the video to the approved path), or re-upload the file from the Library.",
  ladder: [
    { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
    { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
  ]
};
function isMediaContentType(contentType, kind = "any") {
  const t = String(contentType || "").split(";")[0].trim().toLowerCase();
  if (!t) return false;
  if (kind === "image") return t.startsWith("image/");
  if (kind === "video") return t.startsWith("video/") || t === "application/octet-stream";
  return t.startsWith("image/") || t.startsWith("video/") || t === "application/octet-stream";
}
var publicFetchCheck = {
  id: "media.public-fetch",
  version: 1,
  title: "Media fetchable anonymously",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const video = String(input.post.videoUrl || "").trim();
    const urls = [video, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass4("No media.");
    const status = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus;
    if (!status) return skip4("Media not fetched.");
    const types = ((_b = input.facts) == null ? void 0 : _b.mediaContentType) || {};
    let measured = 0;
    for (const url of urls) {
      const code = status[url];
      if (typeof code !== "number") continue;
      measured += 1;
      const unapproved = isUnapprovedVideoUrl(url);
      if (input.stage !== "publish" && unapproved && (code === 401 || code === 403)) continue;
      if (code !== 200 && code !== 206) {
        return { pass: false, measured: code, limit: "200 or 206", reason: `Media ${url.slice(0, 160)} answers HTTP ${code} to an anonymous fetch, so Buffer and the networks cannot read it.`, blocker: code === 401 || code === 403 ? "account-or-connection" : "missing-asset" };
      }
      const kind = url === video ? "video" : "image";
      const type = types[url];
      if (type && !isMediaContentType(type, kind)) {
        return { pass: false, measured: type || "(none)", limit: `${kind}/*`, reason: `Media ${url.slice(0, 160)} answers ${type || "no Content-Type"}, not ${kind}/*; the platform would reject it.`, blocker: "missing-asset" };
      }
    }
    return measured ? pass4() : skip4("Media could not be reached (network); re-checked before send.");
  },
  howToPass: "Every image and video URL answers an anonymous GET with 200 or 206 and an image/* or video/* Content-Type (no sign-in, no JSON error body).",
  manualFix: "Approve the render so the public copy exists (staff-video/approved/), or re-upload the file to public storage from the Library.",
  ladder: [
    { label: "Move the media to the approved public path", directives: [{ kind: "video", set: { promote: "approved" } }], blocker: "missing-asset" },
    { label: "Re-upload the media to public storage", directives: [{ kind: "video", set: { reupload: "public" } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" }
  ]
};
var imageRequiredForFeedCheck = {
  id: "image.required-for-feed",
  version: 1,
  title: "Feed post carries an image",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    if (input.stage === "draft") return skip4("Media is added after the draft.");
    if (hasMedia(input.post)) return pass4();
    if (socialDeclaredMediaKind(input.post, input.brand) !== "image") return pass4("Text-only is allowed here.");
    const ch2 = channelOf2(input.post);
    const flagged = ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.needsImage) === true;
    return {
      pass: false,
      measured: "no image or video",
      limit: "one image or video",
      reason: `${ch2} feed post has no image or video${flagged ? " (ai_meta.needsImage is set: the image step failed)" : ""}; it would publish text-only.`,
      blocker: "missing-asset"
    };
  },
  howToPass: "The post carries an image (a gallery still, a site screenshot or a new image) or a video. Text-only is allowed only on channels the brand lists in textOnlyChannels.",
  manualFix: "Pick a gallery image on the post (or New image), then preflight again.",
  ladder: [
    { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
    { label: "Attach a different gallery still (one not used on this channel)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "used-on-channel" } }], blocker: "missing-asset" },
    { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var targetMatchesPostCheck = {
  id: "preflight.target-matches-post",
  version: 1,
  title: "Preflight kind matches the post",
  appliesTo: { kinds: ALL2 },
  run(input) {
    if (input.stage === "draft") return skip4("Media is added after the draft.");
    const declared = socialDeclaredMediaKind(input.post, input.brand);
    const carried = String(input.post.videoUrl || "").trim() ? "video" : (input.post.imageUrls || []).some((u) => String(u || "").trim()) ? "image" : "post-text";
    if (declared === "post-text" || declared === carried) return pass4();
    if (declared === "image" && carried === "video") return pass4();
    return { pass: false, measured: carried, limit: declared, reason: `The post is a ${declared} post but carries ${carried === "post-text" ? "text only" : `a ${carried}`}.`, blocker: "missing-asset" };
  },
  howToPass: "A video post carries its video; an image post carries its image.",
  manualFix: "Attach the missing image or Make video on the post, then preflight again.",
  ladder: [
    { label: "Attach a gallery still at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true } }], blocker: "missing-asset" },
    { label: "Make the media again", directives: [{ kind: "video", set: { regenerate: "media" } }], blocker: "missing-asset" },
    { label: "Make a new image for the post", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var sharedVideoCheck = {
  id: "video.not-shared-same-channel",
  version: 1,
  title: "No video file shared by two posts on one channel",
  appliesTo: { kinds: ["video"] },
  run(input) {
    const url = String(input.post.videoUrl || "").trim();
    if (!url) return pass4("No video.");
    const ch2 = channelOf2(input.post);
    const twins = (input.siblings || []).filter(
      (s) => s.id !== input.post.id && s.status !== "cancelled" && (socialChannelOf(s.channel) || s.channel) === ch2 && String(s.videoUrl || "").trim() === url
    );
    if (!twins.length) return pass4();
    return { pass: false, measured: twins.length + 1, limit: 1, reason: `${twins.length + 1} ${ch2} posts use the same video file (${twins.map((t) => t.id).join(", ")} and this one).`, blocker: "source-material" };
  },
  howToPass: "Each post on a channel has its own video file.",
  manualFix: "Make video again on this post so it gets its own render, or cancel the duplicate.",
  ladder: [
    { label: "Copy the render to a file of its own", directives: [{ kind: "video", set: { uniqueFile: "copy" } }], blocker: "missing-generator-option" },
    { label: "Render again with a new scene order", directives: [{ kind: "video", set: { rerender: "unique", seed: "post" } }], blocker: "source-material" },
    { label: "Write a fresh script and make the video again", directives: [{ kind: "video", set: { regenerate: "script" } }], blocker: "source-material" }
  ]
};
var shakeCheck = {
  id: "video.shake",
  version: 1,
  title: "Video shake",
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a2;
    if (!input.post.videoUrl) return pass4("No video.");
    const s = (_a2 = input.facts) == null ? void 0 : _a2.videoShake;
    if (!s || !Number.isFinite(s.score)) return skip4("Shake not measured (no ffmpeg or the file could not be read).");
    if (s.score <= VIDEO_SHAKE_MAX_PX) return pass4();
    return { pass: false, measured: Math.round(s.score * 100) / 100, limit: VIDEO_SHAKE_MAX_PX, reason: `Frame jitter ${s.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX} px.`, blocker: "source-material" };
  },
  howToPass: `Frame jitter of ${VIDEO_SHAKE_MAX_PX} px or less, measured on the rendered file.`,
  manualFix: "Make video again with static framed stills, or replace a shaky source clip in the scene list.",
  ladder: [
    { label: "Supersample the Ken Burns move 8x", directives: [{ kind: "video", set: { supersample: 8 } }], blocker: "source-material" },
    { label: "Drop the zoom and pan: gentle cuts between stills", directives: [{ kind: "video", set: { kenBurns: "off" } }], blocker: "source-material" },
    { label: "Static framed stills", directives: [{ kind: "video", set: { motion: "static" } }], blocker: "source-material" }
  ]
};
var renderVersionCheck = {
  id: "video.render-version",
  version: 1,
  title: "Render version current",
  appliesTo: { kinds: ["video"] },
  run(input) {
    if (!socialVideoRenderOutdated({ videoUrl: input.post.videoUrl, aiMeta: input.post.aiMeta }, input.env)) return pass4();
    const have = socialRenderVersionOf(input.post.aiMeta, input.env);
    const want = currentSocialRenderVersion(input.env);
    return { pass: false, measured: have, limit: want, reason: `Video made with render version ${have}; the current version is ${want} (made before the latest render fix).`, blocker: "missing-asset" };
  },
  howToPass: "The video was made with the current render version.",
  manualFix: "Make video again.",
  ladder: [
    { label: "Make the video again with the current renderer", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "missing-asset" },
    { label: "Make it again with gentle cuts (no zoom or pan)", directives: [{ kind: "video", set: { rerender: "current", kenBurns: "off" } }], blocker: "missing-asset" },
    { label: "Make it again from static framed stills", directives: [{ kind: "video", set: { rerender: "current", motion: "static" } }], blocker: "missing-asset" }
  ]
};
function firstStill(post) {
  var _a2;
  return isTextImagePost(post) ? String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim() : "";
}
var captionRequiredCheck = imageCaptionCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireImageCaption) || !url) return [];
    return [{ url, label: "image", caption: "overlay", overlay: (_b = input.facts) == null ? void 0 : _b.imageOverlay }];
  }
});
var framedStillCheck = imageFramedStillCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireFramedStills) || !url) return [];
    return [{ url, label: "image", framed: true, stillProblem: (_b = input.facts) == null ? void 0 : _b.stillProblem }];
  }
});
function aiImageRecorded(meta) {
  var _a2;
  const m = meta || {};
  if (String(m.imageSource || "") !== "ai") return false;
  if (!(typeof m.imageModel === "string" && m.imageModel.trim())) return false;
  const post = m.post && typeof m.post === "object" ? m.post : null;
  const prompt = typeof m.imagePrompt === "string" ? m.imagePrompt : typeof ((_a2 = post == null ? void 0 : post.visual) == null ? void 0 : _a2.imagePrompt) === "string" ? post.visual.imagePrompt : "";
  return Boolean(prompt.trim());
}
var galleryConfirmedCheck = imageGalleryConfirmedCheck({
  kinds: ["image"],
  subjects: (input) => {
    var _a2, _b;
    const url = firstStill(input.post);
    const meta = input.post.aiMeta || {};
    if (!((_a2 = input.brand) == null ? void 0 : _a2.requireGalleryConfirmed) || !url || !meta.post || typeof meta.post !== "object" || Array.isArray(meta.post)) return [];
    const ok = galleryPickConfirmed(meta) || ((_b = input.brand) == null ? void 0 : _b.confirmAiImages) === true && aiImageRecorded(meta);
    return [__spreadValues({ url, label: "image", gallery: true, confirmed: ok }, ok ? {} : { confirmProblem: "the Fill suggestion was never confirmed" })];
  }
});
var channelAspectCheck = {
  id: "media.channel-aspect",
  version: 1,
  title: "Exact channel size and aspect",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2;
    const errs = (_a2 = input.facts) == null ? void 0 : _a2.creativeErrors;
    if (!errs) return skip4("Media size not measured.");
    if (!errs.length) return pass4();
    return { pass: false, measured: errs.length, limit: 0, reason: errs.map((e) => e.message).join(" "), blocker: "source-material" };
  },
  howToPass: "Each file is the exact size and aspect the channel needs (for example LinkedIn 1200x627, Instagram 1080x1350, Shorts 1080x1920) and within its file and duration caps.",
  manualFix: "Use Refit to platform canvas, or pick a gallery image already at the channel size.",
  ladder: IMAGE_SIZE_LADDER
};
var thumbnailSizeCheck = {
  id: "media.youtube-thumbnail-size",
  // v2 (PLAT-618, Grok 11/30 22:44): recompress, then resize, then aggressive recompress + resize.
  version: 2,
  title: "YouTube thumbnail 2 MB or less",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    var _a2;
    const bytes = (_a2 = input.facts) == null ? void 0 : _a2.thumbnailBytes;
    if (bytes === null || bytes === void 0) return skip4("No thumbnail, or its size could not be read.");
    if (bytes <= YOUTUBE_THUMBNAIL_MAX_BYTES) return pass4();
    const mb2 = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
    return { pass: false, measured: mb2(bytes), limit: "2 MB", reason: `The thumbnail is ${mb2(bytes)}, YouTube's limit is 2 MB.`, blocker: "source-material" };
  },
  howToPass: "The custom thumbnail is 2 MB or less (JPEG or PNG, 16:9, ideally 1280x720).",
  manualFix: "Re-export the thumbnail as a 1280x720 JPEG at quality 80 or lower (usually well under 1 MB), or pick a simpler cover frame.",
  ladder: [
    {
      label: "Recompress the thumbnail as JPEG (quality 85, then 78), same size",
      directives: [{ kind: "thumbnail", set: { step: 1, recompress: "jpeg", quality: 85 } }],
      blocker: "missing-generator-option"
    },
    {
      label: "Resize to 1280x720 (16:9) at JPEG quality 82, then 75",
      directives: [{ kind: "thumbnail", set: { step: 2, resize: "1280x720", aspect: "16:9", quality: 82 } }],
      blocker: "missing-generator-option"
    },
    {
      label: "Aggressive: 1280x720 at JPEG quality 65 down to 35, then 960x540 as a last resort",
      directives: [{ kind: "thumbnail", set: { step: 3, resize: "1280x720", aspect: "16:9", quality: 35, aggressive: true } }],
      blocker: "source-material"
    }
  ]
};
function readerText2(post) {
  const meta = post.aiMeta || {};
  return [post.caption, post.title, typeof meta.overlayText === "string" ? meta.overlayText : "", typeof meta.title === "string" ? meta.title : ""].filter(Boolean).join("\n");
}
var brandFitCheck = {
  id: "text.brand-fit",
  version: 1,
  title: "Copy fits this brand (no other brand's names or audience)",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const b = input.brand;
    const key = String((b == null ? void 0 : b.brandKey) || "").toLowerCase();
    if (!key || !FLEET_BRAND_FIT[key]) return pass4("No brand-fit rules for this desk.");
    const hits = findOffBrandTerms(readerText2(input.post), { brandKey: key, ownTerms: b == null ? void 0 : b.brandOwnTerms, otherBrands: b == null ? void 0 : b.brandOtherBrands });
    if (!hits.length) return pass4();
    const label = FLEET_BRAND_FIT[key].label;
    return {
      pass: false,
      measured: hits.map((h) => `${h.term} (${h.brand})`).join(", "),
      limit: `${label} terms only`,
      reason: `This is a ${label} post, but it uses ${hits.map((h) => `${h.brand}'s "${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The caption, title and on-image text speak to this brand's own audience and never name or target another fleet brand (for example no PTO or class-roster copy on Business Rocket, no contractor copy on Pavilion).",
  manualFix: "Rewrite the post from this brand's own brief, or cancel it and write a new one. Check the image too: it must come from this brand's gallery.",
  ladder: [
    { label: "Rewrite the copy for this brand, avoiding the other brand's terms", directives: [{ kind: "text", set: { rewrite: "brand-fit" } }], blocker: "source-material" },
    { label: "Drop every sentence that uses another brand's name or term", directives: [{ kind: "text", set: { dropOffBrandSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from this brand's own brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var instagramFramingCheck = {
  id: "image.instagram-framing",
  version: 1,
  title: "Instagram image framed, nothing clipped",
  appliesTo: { kinds: ["image"], channels: ["instagram"] },
  run(input) {
    var _a2;
    if (!isTextImagePost(input.post)) return pass4("Not an image post.");
    const p = (_a2 = input.facts) == null ? void 0 : _a2.instagramFraming;
    if (p === null || p === void 0) return skip4("Framing not measured.");
    if (!p) return pass4();
    return { pass: false, measured: "clipped", limit: "framed on the 1080x1350 canvas", reason: p, blocker: "source-material" };
  },
  howToPass: "A Staff screenshot on Instagram is framed whole on the 1080x1350 (4:5) brand canvas, so no edge of the screen is cut off.",
  manualFix: "Use Refit to platform canvas (framed) on the post, or pick a gallery image already framed at 1080x1350.",
  ladder: [
    { label: "Refit the still to the Instagram canvas, framed (whole screenshot on the brand background)", directives: [{ kind: "image", set: { refit: "framed" } }], blocker: "source-material" },
    { label: "Pick another gallery image already framed at the channel size", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "cover-cropped" } }], blocker: "missing-asset" },
    { label: "Make a new framed still at exactly 1080x1350", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" }
  ]
};
var publishPlatformIdCheck = {
  id: "publish.platform-id",
  version: 1,
  title: "Published only with a platform post id",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const proof = (_a2 = input.facts) == null ? void 0 : _a2.publishProof;
    if (!proof) return skip4("Not published yet.");
    if (proof.ok) return pass4();
    return { pass: false, measured: "no post id or link", limit: "platform post id or live URL", reason: proof.reason || "The platform returned no post id.", blocker: "account-or-connection" };
  },
  howToPass: "The publish response (direct, or Buffer's sent post) carries the platform's own post id or a live link, and Staff stores it on the post.",
  manualFix: "Open the channel and look for the post. If it is live, use Mark posted with its link; if it is not, fix the account and publish again (never twice: check the channel first).",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Hold the post as Not verified for a person to check the channel (no second send)", directives: [{ kind: "publish", set: { hold: "unverified" } }], blocker: "account-or-connection" }
  ]
};
var publishNoDuplicateCheck = {
  id: "publish.no-duplicate",
  version: 1,
  title: "Republish never sends a post that is already live",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const guard = (_a2 = input.facts) == null ? void 0 : _a2.republishGuard;
    if (!guard) return skip4("Not a republish.");
    if (guard.ok) return pass4();
    return {
      pass: false,
      measured: "live copy or upload in doubt",
      limit: "no platform id, live link or unsaved upload on the networks to send",
      reason: guard.reason || "This post already has a live copy on the platform.",
      blocker: "account-or-connection"
    };
  },
  howToPass: "Republish only a network with no platform post id, no live link and no upload in doubt. When the post is already live, record its link on the post (Mark posted, or the repair script) instead of sending it again.",
  manualFix: "Open the live link (or the channel) and confirm the post. If it is live, record its link so Staff shows Published. Only if the platform has no copy, clear the stale id with a person and then republish.",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Hold the post for a person to record the live link (no second send)", directives: [{ kind: "publish", set: { hold: "live-copy" } }], blocker: "account-or-connection" }
  ]
};
function republishNoDuplicateRefusal(guard) {
  if (!guard || guard.ok) return null;
  const c = publishNoDuplicateCheck;
  return `Preflight ${c.id} v${c.version}: ${guard.reason || "This post already has a live copy."} How to pass: ${c.howToPass}`;
}
var codeFixKeepsBodyCheck = {
  id: "post.code-fix-keeps-body",
  version: 1,
  title: "A code fix keeps the post's body",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2, _b;
    const before = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
    if (typeof before !== "string") return skip4("No stored body given.");
    const problem = socialCodeFixBodyProblem(String(input.post.channel || ""), before, String(input.post.caption || ""), {
      allowSentenceDrops: ((_b = input.facts) == null ? void 0 : _b.sentenceDropApplied) === true
    });
    if (!problem) return pass4();
    return { pass: false, measured: String(input.post.caption || "").length, limit: before.length, reason: problem, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The body is as long as it was, or cut only to the channel's caption limit; hashtags stay on every channel except Google Business. A YouTube title fix changes only the title.",
  manualFix: "Open the post, put the body back as it was (the post event has the before text), set the title in its own box, then preflight again.",
  ladder: [
    { label: "Put the stored body back (keep the title fix)", directives: [{ kind: "text", set: { restoreBody: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Hold the post for a person to restore the body", directives: [{ kind: "post", set: { hold: "body-restore" } }], blocker: "channel-or-brand-rule" }
  ]
};
function gbpHashtagReason(caption) {
  const r = gbpSendText(caption);
  return r.ok ? null : gbpHashtagMessage(r.tags);
}
var SOCIAL_PREFLIGHT_CHECKS = [
  channelAllowedCheck,
  channelPolicyCheck,
  youtubeTitleCheck,
  linkUtmCheck,
  marketingBanCheck,
  brandFitCheck,
  onePerDayCheck,
  publicPathCheck,
  publicFetchCheck,
  imageRequiredForFeedCheck,
  targetMatchesPostCheck,
  sharedVideoCheck,
  renderVersionCheck,
  shakeCheck,
  captionRequiredCheck,
  framedStillCheck,
  galleryConfirmedCheck,
  instagramFramingCheck,
  channelAspectCheck,
  thumbnailSizeCheck,
  publishPlatformIdCheck,
  publishNoDuplicateCheck,
  codeFixKeepsBodyCheck,
  // PLAT-771: hashtags, banned words, emoji, product-fact claims, current UI, image vs caption.
  ...CONTENT_PREFLIGHT_CHECKS,
  // PLAT-860: Shorts run 25 s or more, at 2.8 words a second or slower, with readable scenes.
  ...PACE_PREFLIGHT_CHECKS,
  // PLAT-866: the AuraFlux customer-production video standard, at Approve for new drafts.
  ...AF_VIDEO_PREFLIGHT_CHECKS
];
var registry = null;
function socialPreflightRegistry() {
  if (!registry) registry = createPreflightRegistry(SOCIAL_PREFLIGHT_CHECKS);
  return registry;
}

// src/image-provenance.ts
var IMAGE_PROVENANCE_META = [
  "imageSource",
  "imageSourceUrl",
  "imageOriginalUrl",
  "imageAlt",
  "imageModel",
  "galleryUrl",
  "galleryConfirmed",
  "galleryConfirmedAt",
  "screenshot",
  "syntheticMedia",
  // PLAT-836 source mix: own | unsplash | ai | recycled travels with the image.
  "imageMixSource"
];
function imageProvenanceOf(meta) {
  const out = {};
  const m = meta && typeof meta === "object" ? meta : {};
  for (const k of IMAGE_PROVENANCE_META) if (m[k] !== void 0 && m[k] !== null && m[k] !== "") out[k] = m[k];
  return out;
}
function withImageProvenance(target, source, imageUrl) {
  const next = __spreadValues({}, target || {});
  for (const k of IMAGE_PROVENANCE_META) delete next[k];
  Object.assign(next, imageProvenanceOf(source));
  if (imageUrl && !next.imageOriginalUrl) next.imageOriginalUrl = imageUrl;
  next.needsImage = false;
  next.imageError = null;
  return next;
}

// src/feed-reuse.ts
var FEED_REUSE_CHANNELS = ["instagram", "facebook", "linkedin", "google_business", "x", "twitter"];
var MASTER_ORDER = ["instagram", "facebook", "linkedin", "google_business", "x", "twitter"];
var LINK_MODE = { instagram: "bio", google_business: "button" };
var MAX_TAGS = { instagram: SOCIAL_HASHTAGS_MAX, facebook: 3, linkedin: 3, google_business: 0, x: 2, twitter: 2 };
var X_MAX_CHARS = 280;
function channelKey(channel) {
  const c = String(channel || "").trim().toLowerCase();
  return socialChannelOf(c) || c;
}
function feedReuseRule(channel, opts = {}) {
  var _a2, _b, _c, _d;
  const ch2 = channelKey(channel);
  const noEmoji = ((_a2 = opts.noEmojiChannels) != null ? _a2 : DEFAULT_NO_EMOJI_CHANNELS).map(channelKey);
  const known = SOCIAL_CHANNEL_RULES[ch2];
  const target = known ? conformTargetFor({ channel: ch2, format: "feed", kind: "image", linkUrl: (_b = opts.linkUrl) != null ? _b : null, env: opts.env }) : null;
  const size = target && target.ok && target.target ? { width: target.target.width, height: target.target.height, label: target.target.label } : null;
  return {
    channel: ch2,
    label: (known == null ? void 0 : known.label) || (ch2 === "x" || ch2 === "twitter" ? "X" : ch2),
    emoji: !noEmoji.includes(ch2),
    maxHashtags: (_c = MAX_TAGS[ch2]) != null ? _c : SOCIAL_HASHTAGS_MAX,
    maxChars: ch2 === "x" || ch2 === "twitter" ? X_MAX_CHARS : (_d = known == null ? void 0 : known.captionMax) != null ? _d : 2200,
    link: LINK_MODE[ch2] || "inline",
    size
  };
}
var URL_RE = /https?:\/\/\S+/g;
function isTagLine(line) {
  const t = line.trim();
  return Boolean(t) && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(t);
}
function cutProse(text, max) {
  if (text.length <= max) return text;
  const head = text.slice(0, Math.max(0, max - 1));
  const sentence = Math.max(head.lastIndexOf(". "), head.lastIndexOf("! "), head.lastIndexOf("? "), head.lastIndexOf("\n"));
  if (sentence > max * 0.5) return head.slice(0, sentence + 1).trim();
  const word = head.lastIndexOf(" ");
  return `${head.slice(0, word > 0 ? word : head.length).trim()}\u2026`;
}
function adaptFeedCopy(text, channel, opts = {}) {
  const rule = feedReuseRule(channel, opts);
  const changes = [];
  let out = String(text || "").replace(/\r\n/g, "\n").trim();
  if (!rule.emoji && findEmoji(out).length) {
    out = stripEmoji(out);
    changes.push("emoji removed");
  }
  const urls = out.match(URL_RE) || [];
  if (rule.link === "bio") {
    if (urls.length) {
      out = out.replace(URL_RE, "").replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ");
      changes.push("link moved to bio");
    }
    if ((urls.length || opts.linkUrl) && !/link in (our |the )?bio/i.test(out)) {
      const lines = out.split("\n");
      const tagAt = lines.length && isTagLine(lines[lines.length - 1]) ? lines.length - 1 : lines.length;
      lines.splice(tagAt, 0, "Link in bio.");
      out = lines.join("\n");
    }
  } else if (rule.link === "button" && urls.length && opts.linkUrl) {
    out = out.replace(URL_RE, "").replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ");
    changes.push("link moved to the button");
  }
  if (rule.maxHashtags === 0) {
    const before = hashtagsIn(out).length;
    out = stripGbpHashtags(out, "google_business").replace(/(^|\n)[ \t]*[#＃][\p{L}\p{N}_]+[ \t]*(?=\n|$)/gu, "$1");
    if (before) changes.push("hashtags removed");
  } else {
    const deduped = dedupeHashtags(out);
    if (deduped !== out) changes.push("hashtags deduped");
    out = deduped;
    const lines = out.split("\n");
    const last = lines.length - 1;
    if (last >= 0 && isTagLine(lines[last])) {
      const inline = hashtagsIn(lines.slice(0, last).join("\n")).length;
      const block = hashtagsIn(lines[last]);
      const keep = Math.max(0, rule.maxHashtags - inline);
      if (block.length > keep) {
        changes.push(`hashtags ${inline + block.length} to ${inline + keep}`);
        lines[last] = block.slice(0, keep).join(" ");
      }
      out = lines.join("\n");
    }
  }
  out = out.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (out.length > rule.maxChars) {
    const lines = out.split("\n");
    const block = lines.length > 1 && isTagLine(lines[lines.length - 1]) ? lines.pop() : "";
    const room = rule.maxChars - (block ? block.length + 2 : 0);
    out = [cutProse(lines.join("\n").trim(), Math.max(20, room)), block].filter(Boolean).join("\n\n");
    if (out.length > rule.maxChars) out = cutProse(out, rule.maxChars);
    changes.push(`cut to ${rule.maxChars} characters`);
  }
  return { text: out, changes, rule };
}
function dayOf(slot) {
  if (slot.dayKey) return slot.dayKey;
  return fillSlotKey({ channels: slot.channels, scheduledAt: slot.scheduledAt, kind: "feed" }).split("|")[0];
}
function dayNumber(day) {
  const t = Date.parse(`${day}T12:00:00Z`);
  return Number.isFinite(t) ? Math.round(t / 864e5) : NaN;
}
function feedSlotKey(slot) {
  return fillSlotKey({ channels: slot.channels, scheduledAt: slot.scheduledAt, dayKey: slot.dayKey, kind: "feed" });
}
function planFeedPacks(slots, opts = {}) {
  var _a2, _b;
  const maxDays = Math.max(0, (_a2 = opts.maxDaysApart) != null ? _a2 : 0);
  const allowed = new Set(((_b = opts.channels) != null ? _b : FEED_REUSE_CHANNELS).map(channelKey));
  const feed = slots.filter((s) => (s.kind || "feed") === "feed" && s.channels.length === 1).slice().sort((a, b) => dayOf(a).localeCompare(dayOf(b)) || String(a.channels[0]).localeCompare(String(b.channels[0])));
  const groups = [];
  for (const s of feed) {
    const ch2 = channelKey(s.channels[0]);
    const day = dayNumber(dayOf(s));
    const shareable = allowed.has(ch2);
    let best = null;
    let bestGap = Infinity;
    if (shareable) {
      for (const g of groups) {
        if (!g.shareable || g.channels.has(ch2)) continue;
        if (s.week && g.week && s.week !== g.week) continue;
        const gap = Math.abs(day - g.day);
        if (!(gap <= maxDays) || gap >= bestGap) continue;
        best = g;
        bestGap = gap;
      }
    }
    if (best) {
      best.members.push(s);
      best.channels.add(ch2);
    } else groups.push({ day, week: s.week, members: [s], channels: /* @__PURE__ */ new Set([ch2]), shareable });
  }
  return groups.map((g) => {
    const rank = (m) => {
      const i = MASTER_ORDER.indexOf(channelKey(m.channels[0]));
      return i < 0 ? MASTER_ORDER.length : i;
    };
    const master = g.members.slice().sort((a, b) => rank(a) - rank(b) || dayOf(a).localeCompare(dayOf(b)))[0];
    const siblings = g.members.filter((m) => m !== master);
    return { id: `feed:${feedSlotKey(master)}`, master, siblings };
  });
}
function expectedFeedPreflight(channel, opts = {}) {
  const rule = feedReuseRule(channel, opts);
  const out = [
    { checkId: "post.channel-policy", expect: "pass", how: `caption cut to ${rule.maxChars} characters${rule.maxHashtags === 0 ? ", no hashtags" : ""}` },
    { checkId: "text.hashtag-duplicates", expect: "pass", how: rule.maxHashtags ? `one block, each tag once, at most ${rule.maxHashtags}` : "no hashtags" },
    { checkId: "text.emoji-policy", expect: "pass", how: rule.emoji ? "emoji allowed" : "emoji removed" },
    {
      checkId: "media.channel-aspect",
      expect: "pass",
      how: rule.size ? `${rule.size.width}x${rule.size.height}: kept when the master already is, else refit or padded from it` : "no registry size; master kept"
    },
    { checkId: "month.repeat", expect: "pass", how: "checked before the draft is made: same image or idea already on this channel this month is not reused" }
  ];
  if (opts.bannedWords && opts.bannedWords.length) out.push({ checkId: "text.banned-words", expect: "decided at --apply", how: `the copy is checked for ${opts.bannedWords.join(", ")}` });
  if (opts.vision !== false) {
    out.push({ checkId: "image.current-ui", expect: "decided at --apply", how: "Gemini vision on the reused image (once per image; a fail holds every placement of it)" });
    out.push({ checkId: "image.matches-caption", expect: "decided at --apply", how: "Gemini vision on each placement copy" });
  }
  return out;
}

// src/idea-pool.ts
var MIN_IDEA = 8;
var MAX_IDEA = 160;
function cleanIdeaText(t) {
  let v = String(t != null ? t : "").replace(/\s+/g, " ").trim().replace(/^["'“”‘’]+|["'“”‘’]+$/g, "").trim();
  v = v.replace(/^simplify\s+/i, "").replace(/\.\s*simplify\s+/i, ": ");
  v = v.replace(/[.!]+$/, "").trim();
  if (!v) return "";
  v = v.charAt(0).toUpperCase() + v.slice(1);
  return v.length >= MIN_IDEA && v.length <= MAX_IDEA ? v : "";
}
var PRODUCT_TEMPLATES = [
  (n) => `How to choose the right ${n} for your home`,
  (n) => `${n}: what to check before you buy`,
  (n) => `${n} care: simple habits that make it last`,
  (n) => `Where ${n} works best, room by room`,
  (n) => `${n}: the questions customers ask us most`
];
var SERVICE_TEMPLATES = [
  (n) => `How ${n} works, step by step`,
  (n) => `${n}: what to have ready before you call`,
  (n) => `${n}: the questions customers ask us most`,
  (n) => `${n}: common mistakes to avoid`
];
var SEASONAL = {
  "01": ["New year, new {n} plans: where to start", "January deals on {n}: what to look for", "Winter and {n}: what the cold changes"],
  "02": ["Planning {n} before the spring rush", "Winter wear and {n}: what to check now"],
  "03": ["Spring planning for {n}: start here", "Spring cleaning and your {n}"],
  "04": ["Spring {n} projects that pay off", "Getting ahead of the busy season for {n}"],
  "05": ["Summer-ready {n}: what to sort out now", "Long weekend {n} projects"],
  "06": ["Summer {n}: what works in the heat", "Quick summer {n} wins"],
  "07": ["Mid-summer {n} check-up", "Summer {n} projects before school starts"],
  "08": ["Back-to-school season and your {n}", "End-of-summer {n} deals"],
  "09": ["Fall {n} plans before the cold sets in", "Fall checklist for {n}"],
  "10": ["Before winter: {n} projects to finish now", "Fall weather and {n}: what to know"],
  "11": ["Getting {n} done before the holidays", "Winter prep for {n}"],
  "12": ["Holiday season and your {n} plans", "Year-end {n} projects to finish before January", "Winter weather and {n}: what the cold changes", "Planning {n} for the new year"]
};
var LOCAL_TEMPLATES = [
  (n, c) => `${capFirst(n)} in ${c}: what locals ask us most`,
  (n, c) => `Shopping local for ${n} in ${c}`,
  (n, c) => `${c} weather and your ${n}`
];
function capFirst(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function ideaKey(text) {
  return socialContentHash(text);
}
function buildIdeaPool(src) {
  var _a2, _b, _c, _d, _e;
  const groups = { kit: [], catalog: [], compare: [], seasonal: [], local: [], blog: [], capability: [], fact: [] };
  const kit = src.kit || {};
  const kitLists = [(_b = (_a2 = kit.growth) == null ? void 0 : _a2.smm) == null ? void 0 : _b.angles, (_d = (_c = kit.growth) == null ? void 0 : _c.ads) == null ? void 0 : _d.hooks, (_e = kit.icp) == null ? void 0 : _e.pains].map((l) => (l || []).map(cleanIdeaText).filter(Boolean));
  for (let i = 0; kitLists.some((l) => i < l.length); i++) for (const l of kitLists) if (l[i]) groups.kit.push(l[i]);
  const items = (src.catalog || []).map((c) => __spreadProps(__spreadValues({}, c), { name: String(c.name || "").trim() })).filter((c) => c.name);
  const perItem = items.map((c) => {
    const lower = c.name;
    const templates = c.kind === "service" ? SERVICE_TEMPLATES : PRODUCT_TEMPLATES;
    return [...c.angles || [], ...templates.map((t) => t(lower))].map(cleanIdeaText).filter(Boolean);
  });
  for (let i = 0; perItem.some((l) => i < l.length); i++) for (const l of perItem) if (l[i]) groups.catalog.push(l[i]);
  const products = items.filter((c) => c.kind !== "service");
  for (let i = 0; i < products.length; i++)
    for (let j = i + 1; j < products.length; j++) {
      const v = cleanIdeaText(`${products[i].name} or ${products[j].name}: which fits your space`);
      if (v) groups.compare.push(v);
    }
  const noun = String(src.noun || "").trim();
  const mm = String(src.month || "").slice(5, 7);
  if (noun && SEASONAL[mm]) for (const t of SEASONAL[mm]) groups.seasonal.push(cleanIdeaText(t.replace(/\{n\}/g, noun)));
  const city = String(src.city || "").trim();
  if (noun && city) for (const t of LOCAL_TEMPLATES) groups.local.push(cleanIdeaText(t(noun, city)));
  for (const b of src.blogTitles || []) groups.blog.push(cleanIdeaText(b));
  for (const c of src.capabilities || []) {
    groups.capability.push(cleanIdeaText(c.problem));
    if (c.solution) groups.capability.push(cleanIdeaText(`${c.title}: ${c.solution}`));
  }
  for (const f of src.facts || []) groups.fact.push(cleanIdeaText(f));
  const order = ["kit", "catalog", "seasonal", "local", "blog", "compare", "capability", "fact"];
  const lists = order.map((s) => ({ s, l: groups[s].filter(Boolean) }));
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (let i = 0; lists.some((x) => i < x.l.length); i++) {
    for (const { s, l } of lists) {
      const t = l[i];
      if (!t) continue;
      const k = ideaKey(t);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      out.push({ text: t, source: s });
    }
  }
  return out;
}
var DEAD = /* @__PURE__ */ new Set(["canceled", "cancelled", "failed", "deleted", "rejected", "archived"]);
var DAY_MS = 864e5;
function monthKey(at, timeZone) {
  if (!at) return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit" }).format(new Date(t)).slice(0, 7);
}
function atMs(p) {
  const at = String(p.status) === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt;
  if (!at) return NaN;
  return at instanceof Date ? at.getTime() : Date.parse(String(at));
}
function topicKey(p) {
  const meta = p.aiMeta || {};
  const topic = typeof meta.topic === "string" ? meta.topic : "";
  const hook = String(p.caption || p.title || "").split("\n").find((l) => l.trim()) || "";
  const basis = topic || hook;
  return basis ? socialContentHash(basis) : "";
}
function channelUses(posts, timeZone) {
  var _a2;
  const out = /* @__PURE__ */ new Map();
  for (const p of posts) {
    if (DEAD.has(String(p.status || "").toLowerCase())) continue;
    const k = topicKey(p);
    if (!k) continue;
    const ch2 = String(p.channel || "");
    const u = out.get(ch2) || { month: /* @__PURE__ */ new Map(), last: /* @__PURE__ */ new Map(), video: /* @__PURE__ */ new Set() };
    out.set(ch2, u);
    const t = atMs(p);
    const m = monthKey(Number.isFinite(t) ? new Date(t) : null, timeZone);
    if (m) {
      const s = u.month.get(m) || /* @__PURE__ */ new Set();
      s.add(k);
      u.month.set(m, s);
    }
    if (Number.isFinite(t)) u.last.set(k, Math.max((_a2 = u.last.get(k)) != null ? _a2 : -Infinity, t));
    if (isVideoPost2(p)) u.video.add(k);
  }
  return out;
}
function planIdeasForSlots(opts) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const recentMs = ((_a2 = opts.recentDays) != null ? _a2 : 90) * DAY_MS;
  const pool = opts.pool.map((p) => typeof p === "string" ? cleanIdeaText(p) || String(p).trim() : p.text).filter(Boolean).map((text) => ({ text, key: ideaKey(text) })).filter((p) => p.key);
  const avoid = new Set((opts.avoid || []).map(ideaKey).filter(Boolean));
  const uses = channelUses(opts.posts, tz);
  const planned = /* @__PURE__ */ new Map();
  const ideas = [];
  let shortfall = 0;
  for (const slot of opts.slots) {
    const at = slot.scheduledAt instanceof Date ? slot.scheduledAt.getTime() : Date.parse(String(slot.scheduledAt));
    const month = monthKey(Number.isFinite(at) ? new Date(at) : null, tz);
    const channels = slot.channels.map(String);
    const blocked = (k) => avoid.has(k) || channels.some((c) => {
      var _a3, _b;
      const u = uses.get(c);
      if ((_a3 = u == null ? void 0 : u.month.get(month)) == null ? void 0 : _a3.has(k)) return true;
      if (slot.video && (u == null ? void 0 : u.video.has(k))) return true;
      return Boolean((_b = planned.get(`${c}|${month}`)) == null ? void 0 : _b.has(k));
    });
    const lastUse = (k) => Math.max(-Infinity, ...channels.map((c) => {
      var _a3, _b;
      return (_b = (_a3 = uses.get(c)) == null ? void 0 : _a3.last.get(k)) != null ? _b : -Infinity;
    }));
    const open = pool.filter((p) => !blocked(p.key));
    const fresh = open.find((p) => !Number.isFinite(lastUse(p.key)) || at - lastUse(p.key) >= recentMs);
    const fallback = fresh ? void 0 : [...open].sort((a, b) => lastUse(a.key) - lastUse(b.key))[0];
    const pick = fresh || fallback;
    if (!pick) {
      ideas.push("");
      shortfall += 1;
      continue;
    }
    for (const c of channels) {
      const key = `${c}|${month}`;
      const s = planned.get(key) || /* @__PURE__ */ new Set();
      s.add(pick.key);
      planned.set(key, s);
    }
    ideas.push(pick.text);
  }
  return { ideas, shortfall };
}
function ideaPoolCapacity(opts) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const recentMs = ((_a2 = opts.recentDays) != null ? _a2 : 90) * DAY_MS;
  const keys = [...new Set(opts.pool.map((p) => ideaKey(typeof p === "string" ? p : p.text)).filter(Boolean))];
  const uses = channelUses(opts.posts, tz);
  const groups = /* @__PURE__ */ new Map();
  for (const s of opts.slots) {
    const month = monthKey(s.scheduledAt instanceof Date ? s.scheduledAt : String(s.scheduledAt), tz);
    for (const c of s.channels.map(String)) {
      const g = groups.get(`${c}|${month}`) || { channel: c, month, slots: [] };
      g.slots.push(__spreadProps(__spreadValues({}, s), { channels: [c] }));
      groups.set(`${c}|${month}`, g);
    }
  }
  const rows = [];
  for (const g of groups.values()) {
    const u = uses.get(g.channel);
    const usedMonth = (u == null ? void 0 : u.month.get(g.month)) || /* @__PURE__ */ new Set();
    const available = keys.filter((k) => !usedMonth.has(k));
    const firstAt = Math.min(...g.slots.map((s) => Date.parse(String(s.scheduledAt instanceof Date ? s.scheduledAt.toISOString() : s.scheduledAt))));
    const fresh = available.filter((k) => {
      const last = u == null ? void 0 : u.last.get(k);
      return last === void 0 || firstAt - last >= recentMs;
    });
    const plan = planIdeasForSlots({ pool: opts.pool, posts: opts.posts, slots: g.slots, timeZone: tz, recentDays: opts.recentDays });
    rows.push({ channel: g.channel, month: g.month, open: g.slots.length, available: available.length, fresh: fresh.length, shortfall: plan.shortfall });
  }
  return rows.sort((a, b) => a.month.localeCompare(b.month) || a.channel.localeCompare(b.channel));
}
function ideaCapacityLines(rows) {
  return rows.map((r) => `${r.channel} ${r.month}: ${r.open} open, ${r.available} ideas (${r.fresh} not used in 90 days), short ${r.shortfall}`);
}
function ideaCapacityPreflightEvent(input) {
  const short = input.rows.filter((r) => r.shortfall > 0);
  if (!short.length) return null;
  const month = short[0].month;
  const label = input.brandLabel || input.brand;
  return __spreadProps(__spreadValues({
    brand: input.brand
  }, input.brandLabel ? { brandLabel: input.brandLabel } : {}), {
    desk: "Social",
    itemId: `idea-capacity:${month}`,
    itemTitle: `${label} idea pool is short for ${month}`,
    itemUrl: input.itemUrl || "",
    checkIds: ["month.idea-capacity"],
    body: [
      `Why it failed: the idea pool cannot fill every open slot without repeating an idea on its channel this month (month.repeat-idea holds).`,
      ...short.map((r) => `- ${r.channel} ${r.month}: ${r.open} open slot(s), ${r.available} unused idea(s), short ${r.shortfall}.`),
      `What it takes to pass: add products or services to the brand's idea catalog, publish blog posts, or add social angles, ad hooks or pains to the brand kit. Then run the fill again.`
    ].join("\n"),
    event: "failed"
  });
}

// src/image-source-mix.ts
var IMAGE_MIX_SOURCES = ["own", "unsplash", "ai", "recycled"];
var DEFAULT_IMAGE_MIX_MAX_SHARE = 0.5;
var DEFAULT_IMAGE_MIX_WEIGHTS = { own: 1, unsplash: 1, ai: 1, recycled: 0.5 };
function imageMixRuleFor(policy, channel) {
  var _a2, _b, _c;
  const base = policy || {};
  const ch2 = ((_a2 = base.channels) == null ? void 0 : _a2[String(channel || "").toLowerCase()]) || {};
  const forbidden = [.../* @__PURE__ */ new Set([...base.forbidden || [], ...ch2.forbidden || []])];
  return __spreadValues(__spreadValues({
    maxShare: clampShare((_c = (_b = ch2.maxShare) != null ? _b : base.maxShare) != null ? _c : DEFAULT_IMAGE_MIX_MAX_SHARE),
    weights: __spreadValues(__spreadValues(__spreadValues({}, DEFAULT_IMAGE_MIX_WEIGHTS), base.weights || {}), ch2.weights || {})
  }, ch2.allowed || base.allowed ? { allowed: ch2.allowed || base.allowed } : {}), forbidden.length ? { forbidden } : {});
}
function clampShare(n) {
  return Number.isFinite(n) ? Math.min(1, Math.max(0.05, n)) : DEFAULT_IMAGE_MIX_MAX_SHARE;
}
function mixSourceOfPool(source) {
  if (source === "unsplash") return "unsplash";
  if (source === "recycled") return "recycled";
  return "own";
}
var MIX = new Set(IMAGE_MIX_SOURCES);
var OWN_SOURCES = /* @__PURE__ */ new Set(["gallery", "screenshot", "screenshots", "site", "wp", "wordpress", "library", "staff_screenshot", "client_site", "feature_proof", "portal"]);
function imageMixSourceOf(meta) {
  const m = meta || {};
  const explicit = String(m.imageMixSource || "");
  if (MIX.has(explicit)) return explicit;
  const pool = m.imagePool && typeof m.imagePool === "object" ? m.imagePool : null;
  if (typeof m.recycledFrom === "string" && m.recycledFrom || m.recycledImageFrom && typeof m.recycledImageFrom === "object" || (pool == null ? void 0 : pool.source) === "recycled") return "recycled";
  const src = String(m.imageSource || "").toLowerCase();
  const credit = m.imageCredit && typeof m.imageCredit === "object" ? m.imageCredit : null;
  if (src === "unsplash" || (credit == null ? void 0 : credit.source) === "unsplash" || (pool == null ? void 0 : pool.source) === "unsplash") return "unsplash";
  if (src === "ai" || m.syntheticMedia === true) return "ai";
  if (OWN_SOURCES.has(src) || (pool == null ? void 0 : pool.source) || m.galleryUrl || m.imageSourceUrl || m.screenshot === true) return "own";
  return null;
}
function postImageMixSource(post) {
  if (isVideoPost2(post)) return null;
  const hasImage = (post.imageUrls || []).some((u) => String(u || "").trim()) || Boolean((post.aiMeta || {}).imageSourceUrl);
  return hasImage ? imageMixSourceOf(post.aiMeta) : null;
}
var DEAD2 = /* @__PURE__ */ new Set(["canceled", "cancelled", "failed", "deleted", "rejected", "archived"]);
function monthKey2(at, tz) {
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at || ""));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit" }).format(new Date(t)).slice(0, 7);
}
function postTime(p) {
  return String(p.status || "") === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt;
}
function emptyMixCounts() {
  return { own: 0, unsplash: 0, ai: 0, recycled: 0 };
}
function channelImageSourceMix(posts, opts) {
  const tz = opts.timeZone || "America/New_York";
  const channel = String(opts.channel || "").toLowerCase();
  const month = monthKey2(opts.at, tz);
  const skip5 = new Set(opts.excludeIds || []);
  const counts = emptyMixCounts();
  let unknown = 0;
  for (const p of posts) {
    if (skip5.has(p.id) || String(p.channel || "").toLowerCase() !== channel || DEAD2.has(String(p.status || "").toLowerCase())) continue;
    if (!month || monthKey2(postTime(p), tz) !== month) continue;
    if (isVideoPost2(p)) continue;
    const s = postImageMixSource(p);
    if (s) counts[s] += 1;
    else if ((p.imageUrls || []).some((u) => String(u || "").trim())) unknown += 1;
  }
  return { month, counts, total: IMAGE_MIX_SOURCES.reduce((n, s) => n + counts[s], 0), unknown };
}
function imageSourceOrder(input) {
  var _a2;
  const rule = input.rule || {};
  const maxShare = clampShare((_a2 = rule.maxShare) != null ? _a2 : DEFAULT_IMAGE_MIX_MAX_SHARE);
  const weights = __spreadValues(__spreadValues({}, DEFAULT_IMAGE_MIX_WEIGHTS), rule.weights || {});
  const forbidden = /* @__PURE__ */ new Set([...rule.forbidden || [], ...input.forbidden || []]);
  const allowedOnly = rule.allowed ? new Set(rule.allowed) : null;
  const avail = new Set(input.available);
  const skipped = [];
  const usable = [];
  for (const s of IMAGE_MIX_SOURCES) {
    if (forbidden.has(s)) skipped.push({ source: s, reason: "spec-forbidden on this channel" });
    else if (allowedOnly && !allowedOnly.has(s)) skipped.push({ source: s, reason: "not in the brand mix for this channel" });
    else if (!avail.has(s)) skipped.push({ source: s, reason: "not available here" });
    else if (!(weights[s] > 0)) skipped.push({ source: s, reason: "weight 0 in the brand mix" });
    else usable.push(s);
  }
  const counts = input.counts;
  const total = IMAGE_MIX_SOURCES.reduce((n, s) => n + (counts[s] || 0), 0);
  const wsum = usable.reduce((n, s) => n + weights[s], 0) || 1;
  const score = (s) => {
    const target = weights[s] / wsum;
    const after = ((counts[s] || 0) + 1) / (total + 1);
    return { over: usable.length > 1 && after > maxShare + 1e-9, deficit: (counts[s] || 0) - target * (total + 1), target };
  };
  const order = [...usable].sort((a, b) => {
    const A = score(a);
    const B = score(b);
    if (A.over !== B.over) return A.over ? 1 : -1;
    if (Math.abs(A.deficit - B.deficit) > 1e-9) return A.deficit - B.deficit;
    return IMAGE_MIX_SOURCES.indexOf(a) - IMAGE_MIX_SOURCES.indexOf(b);
  });
  return { order, counts, total, skipped, maxShare };
}
function forbiddenMixSourcesForSpec(input) {
  if (input.allowAi === false) return ["ai"];
  if (input.allowedSources && !input.allowedSources.includes("ai")) return ["ai"];
  return [];
}
async function imageMixCandidates(opts) {
  var _a2, _b;
  const forbidden = [...opts.forbidden || [], ...opts.allowAi === false ? ["ai"] : []];
  const byMix = (s) => opts.pool.filter((p) => mixSourceOfPool(p.source) === s);
  const available = [];
  if (byMix("own").length) available.push("own");
  if (byMix("recycled").length) available.push("recycled");
  if (opts.unsplash || byMix("unsplash").length) available.push("unsplash");
  if (opts.ai) available.push("ai");
  const mix = channelImageSourceMix(opts.posts, { channel: opts.channel, at: opts.at, timeZone: opts.timeZone, excludeIds: opts.excludeIds });
  const order = imageSourceOrder({ counts: mix.counts, available, rule: opts.rule, forbidden });
  const notes = order.skipped.map((s) => ({ source: s.source, reason: s.source === "ai" && s.reason === "not available here" ? "no AI image maker is wired" : s.source === "own" && s.reason === "not available here" ? "no own stills in the pool" : s.source === "recycled" && s.reason === "not available here" ? "no past stills to recycle" : s.source === "unsplash" && s.reason === "not available here" ? "Unsplash is not configured" : s.reason }));
  const per = Math.max(1, (_a2 = opts.perSource) != null ? _a2 : 3);
  const need = Math.max(1, (_b = opts.need) != null ? _b : 3);
  const candidates = [];
  const rankOpts = __spreadProps(__spreadValues({}, opts), { allowAi: forbidden.includes("ai") ? false : opts.allowAi });
  for (const s of order.order) {
    if (s === "ai") {
      candidates.push({ source: "ai", image: null });
      continue;
    }
    let items = byMix(s);
    if (s === "unsplash" && opts.unsplash && candidates.length < need) {
      const found = await opts.unsplash().catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "search failed" }));
      if (found.ok) items = [...items, ...found.images];
      else notes.push({ source: "unsplash", reason: `search failed: ${found.error}` });
      if (found.ok && !found.images.length) notes.push({ source: "unsplash", reason: "the search found no photo for this idea" });
    }
    const offTopic = [];
    const ranked = rankImagePool(items, __spreadProps(__spreadValues({}, rankOpts), {
      onRelevanceSkip: (img, reason) => {
        var _a3;
        offTopic.push(reason);
        (_a3 = opts.onRelevanceSkip) == null ? void 0 : _a3.call(opts, img, reason);
      }
    }));
    if (offTopic.length) notes.push({ source: s, reason: `${offTopic.length} ${offTopic[0]}` });
    if (!ranked.length) {
      if (items.length && !offTopic.length) notes.push({ source: s, reason: `no ${s} still is free on ${opts.channel} (all used this month or within 90 days, or already tried)` });
      continue;
    }
    for (const image of ranked.slice(0, per)) candidates.push({ source: s, image });
  }
  return { order, candidates, notes };
}
function mixCountsLine(counts) {
  const parts = IMAGE_MIX_SOURCES.filter((s) => (counts[s] || 0) > 0).map((s) => `${s} ${counts[s]}`);
  return parts.length ? parts.join(", ") : "none";
}
function imageSourceMixRows(posts, opts = {}) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const maxShare = clampShare((_a2 = opts.maxShare) != null ? _a2 : DEFAULT_IMAGE_MIX_MAX_SHARE);
  const groups = /* @__PURE__ */ new Map();
  for (const p of posts) {
    const channel = String(p.channel || "").toLowerCase();
    if (opts.channels && !opts.channels.includes(channel)) continue;
    const at = postTime(p);
    const month = monthKey2(at, tz);
    if (!month || opts.months && !opts.months.includes(month)) continue;
    if (!groups.has(`${channel}|${month}`)) groups.set(`${channel}|${month}`, { channel, month, at });
  }
  const rows = [];
  for (const g of groups.values()) {
    const m = channelImageSourceMix(posts, { channel: g.channel, at: g.at, timeZone: tz });
    if (!m.total && !m.unknown) continue;
    let topSource = null;
    for (const s of IMAGE_MIX_SOURCES) if (!topSource || m.counts[s] > m.counts[topSource]) topSource = s;
    const topShare = m.total ? m.counts[topSource] / m.total : 0;
    rows.push({ channel: g.channel, month: g.month, counts: m.counts, total: m.total, unknown: m.unknown, topShare: Math.round(topShare * 100) / 100, topSource: m.total ? topSource : null, overShare: m.total >= 3 && topShare > maxShare + 1e-9 });
  }
  return rows.sort((a, b) => a.month.localeCompare(b.month) || a.channel.localeCompare(b.channel));
}
function imageSourceMixLines(rows) {
  return rows.map((r) => `${r.channel} ${r.month}: ${mixCountsLine(r.counts)}${r.unknown ? `, no provenance ${r.unknown}` : ""}${r.topSource ? ` (top ${r.topSource} ${Math.round(r.topShare * 100)}%${r.overShare ? ", above the mix cap" : ""})` : ""}`);
}

// src/image-pool.ts
var STOP = new Set(
  "the and for with your you our from that this what when where how why are was were will can into about just than then them they their have has had not but all any its it\u2019s it's out who more most what\u2019s here there one two get got new best tips need know before after day days week month year make made use using some also each every very much many over under only".split(" ")
);
function poolWords(text) {
  const out = [];
  for (const raw of String(text != null ? text : "").toLowerCase().split(/[^a-z0-9]+/)) {
    if (raw.length < 3 || STOP.has(raw)) continue;
    out.push(raw.length > 4 && raw.endsWith("s") && !raw.endsWith("ss") ? raw.slice(0, -1) : raw);
  }
  return out;
}
var GENERIC_POOL_WORDS = new Set(
  "work working already thing things stuff people person someone anyone everyone time day days week weeks year years today now make makes making made get gets getting got need needs want wants way ways good great better best new real really right big small little lot lots much many more most first last next every each other another one two three know knows think look looks see use uses using used take takes give gives help helps start stop keep going come back still even ever never always here there business company brand team become without second hand part kind".split(
    " "
  )
);
function poolContentWords(text) {
  return [...new Set(poolWords(text).filter((w) => !GENERIC_POOL_WORDS.has(w) && !/^\d+$/.test(w)))];
}
function words(list) {
  return [...new Set(list.flatMap(poolWords))];
}
function pathWords(url) {
  var _a2;
  try {
    const p = new URL(url).pathname;
    return poolWords(((_a2 = p.split("/").pop()) == null ? void 0 : _a2.replace(/\.[a-z0-9]+$/i, "")) || "");
  } catch (e) {
    return [];
  }
}
function https(url) {
  const u = String(url || "").trim();
  return /^https:\/\//i.test(u) ? u : "";
}
function poolImageFromGallery(item) {
  const url = https(item.url);
  if (!url) return null;
  const group = String(item.group || "");
  const screen = group === "brand_staff" || group === "client_staff" || group === "member";
  const site = group === "marketing_site" || group === "client_site";
  const source = screen ? "staff_screenshot" : site ? "site" : "gallery";
  const alt = String(item.alt || "").trim();
  return __spreadProps(__spreadValues({
    url,
    alt,
    source,
    keywords: words([alt, ...item.keywords || [], ...pathWords(url)])
  }, item.page ? { page: item.page } : {}), {
    hasOwnText: true,
    provenance: __spreadProps(__spreadValues({
      imageSource: "gallery",
      imageSourceUrl: url,
      galleryUrl: url,
      galleryConfirmed: true,
      screenshot: screen || site
    }, alt ? { imageAlt: alt } : {}), {
      imagePool: { source, group: group || null }
    })
  });
}
function poolImageFromSite(img) {
  const url = https(img.url);
  if (!url) return null;
  const alt = String(img.alt || "").trim();
  return __spreadProps(__spreadValues(__spreadValues({
    url,
    alt,
    source: "site",
    keywords: words([alt, ...pathWords(url), ...pathWords(img.page || "")])
  }, img.page ? { page: img.page } : {}), img.width && img.height ? { width: img.width, height: img.height } : {}), {
    provenance: __spreadProps(__spreadValues({
      imageSource: "gallery",
      imageSourceUrl: url,
      galleryUrl: url,
      galleryConfirmed: true,
      syntheticMedia: false
    }, alt ? { imageAlt: alt } : {}), {
      imagePool: { source: "site", page: img.page || null, crawledAt: img.crawledAt || null }
    })
  });
}
var DEAD3 = /* @__PURE__ */ new Set(["canceled", "cancelled", "failed", "deleted", "rejected", "archived"]);
function recycledPoolImages(posts) {
  var _a2;
  const rows = posts.filter((p) => !isVideoPost2(p) && !DEAD3.has(String(p.status || "").toLowerCase()) && String(p.status || "") !== "draft").map((p) => {
    const m = p.aiMeta || {};
    const url = https(m.imageSourceUrl) || https(m.galleryUrl) || https(m.imageOriginalUrl);
    const at = String(p.status) === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt;
    const ms2 = at ? Date.parse(at instanceof Date ? at.toISOString() : String(at)) : NaN;
    return { p, m, url, ms: ms2, at: Number.isFinite(ms2) ? new Date(ms2).toISOString() : null };
  }).filter((r) => r.url).sort((a, b) => (Number.isFinite(b.ms) ? b.ms : 0) - (Number.isFinite(a.ms) ? a.ms : 0));
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const r of rows) {
    const key = imageSourceKey(r.url);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const alt = String(r.m.imageAlt || "").trim();
    const prov = imageProvenanceOf(r.m);
    out.push({
      url: r.url,
      alt,
      source: "recycled",
      keywords: words([alt, typeof r.m.topic === "string" ? r.m.topic : "", ...pathWords(r.url)]),
      hasOwnText: r.m.screenshot === true,
      provenance: __spreadProps(__spreadValues({}, prov), {
        imageSourceUrl: r.url,
        recycledImageFrom: { postId: r.p.id, channel: r.p.channel, at: r.at },
        imagePool: { source: "recycled", originalSource: (_a2 = prov.imageSource) != null ? _a2 : null }
      }),
      recycledFrom: { postId: r.p.id, channel: r.p.channel, at: r.at }
    });
  }
  return out;
}
function unsplashQueryForPost(input) {
  const industry = poolWords(input.industry);
  const city = poolWords(input.city);
  const title = poolContentWords(input.topic).slice(0, 4);
  const taken = /* @__PURE__ */ new Set([...industry, ...title, ...city]);
  const counts = /* @__PURE__ */ new Map();
  poolWords(input.body).forEach((w, i) => {
    if (GENERIC_POOL_WORDS.has(w) || /^\d+$/.test(w) || taken.has(w)) return;
    const c = counts.get(w);
    if (c) c.n += 1;
    else counts.set(w, { n: 1, first: i });
  });
  const score = (w, c) => c.n * 2 + (w.length >= 6 ? 1 : 0);
  const body = [...counts.entries()].sort((a, b) => score(b[0], b[1]) - score(a[0], a[1]) || a[1].first - b[1].first).map(([w]) => w).slice(0, Math.max(2, 4 - title.length));
  const given = Boolean(String(input.topic || "").trim() || String(input.body || "").trim());
  if (given && !title.length && !body.length) return "";
  const all = [.../* @__PURE__ */ new Set([...industry, ...title.filter((w) => !industry.includes(w)), ...body, ...city])];
  return all.slice(0, 8).join(" ");
}
function isGenericImageQuery(query) {
  return poolContentWords(query).length === 0;
}
function poolImagesFromUnsplash(json, input) {
  var _a2, _b, _c;
  const raw = ((_a2 = json == null ? void 0 : json.results) != null ? _a2 : []).filter((r) => {
    var _a3, _b2;
    return r.id && ((_a3 = r.urls) == null ? void 0 : _a3.raw) && ((_b2 = r.links) == null ? void 0 : _b2.download_location);
  });
  const byId = new Map(raw.map((r) => [String(r.id), r]));
  const out = [];
  for (const r of mapUnsplashResults({ results: raw }, input.utmSource)) {
    const api = byId.get(r.id);
    const rawUrl = String(((_b = api == null ? void 0 : api.urls) == null ? void 0 : _b.raw) || "");
    const url = https(rawUrl.split("?")[0]);
    if (!url) continue;
    const credit = { source: "unsplash", photoId: r.id, photographer: r.photographer, profileUrl: r.profileUrl, photoUrl: r.photoUrl };
    out.push(__spreadProps(__spreadValues({
      url,
      alt: r.alt,
      source: "unsplash",
      keywords: words([r.alt, input.query])
    }, r.width && r.height ? { width: r.width, height: r.height } : {}), {
      provenance: __spreadProps(__spreadValues({
        imageSource: "unsplash",
        imageSourceUrl: url,
        syntheticMedia: false
      }, r.alt ? { imageAlt: r.alt } : {}), {
        imageCredit: credit,
        imagePool: { source: "unsplash", query: input.query }
      }),
      unsplash: { photoId: r.id, downloadLocation: String(((_c = api == null ? void 0 : api.links) == null ? void 0 : _c.download_location) || ""), raw: rawUrl, query: input.query }
    }));
  }
  return out;
}
async function unsplashPoolSearch(input) {
  const key = String(input.key || "").trim();
  const query = String(input.query || "").trim();
  if (!key) return { ok: false, error: "Unsplash is not configured in this environment." };
  if (!query) return { ok: false, error: "No Unsplash query for this post." };
  try {
    const res = await (input.fetchImpl || fetch)(unsplashSearchUrl(query, input.orientation, input.page || 1), {
      headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" },
      signal: AbortSignal.timeout(1e4)
    });
    if (!res.ok) return { ok: false, error: `Unsplash did not answer (HTTP ${res.status}).` };
    return { ok: true, images: poolImagesFromUnsplash(await res.json(), { utmSource: input.utmSource, query }) };
  } catch (e) {
    return { ok: false, error: "Unsplash search failed." };
  }
}
function buildImagePool(src) {
  var _a2;
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const banned = src.bannedSources || [];
  const push = (img) => {
    if (!img) return;
    const key = imageSourceKey(img.url);
    if (!key || seen.has(key)) return;
    const hay = `${img.url}
${img.alt}
${img.page || ""}`;
    if (banned.some((b) => b.pattern.test(hay))) return;
    seen.add(key);
    out.push(img);
  };
  for (const s of src.sitePhotos || []) push(poolImageFromSite(s));
  for (const g of src.gallery || []) {
    const img = poolImageFromGallery(g);
    if (img && src.kind === "client" && img.source === "staff_screenshot") continue;
    push(img);
  }
  if ((_a2 = src.recycle) != null ? _a2 : src.kind === "client") for (const r of recycledPoolImages(src.posts || [])) push(r);
  for (const u of src.unsplash || []) push(u);
  return out;
}
function channelCanvas(channel) {
  const r = conformTargetFor({ channel, format: "feed", kind: "image" });
  return r.ok && r.target ? { width: r.target.width, height: r.target.height } : null;
}
function poolAspectFit(img, canvas) {
  if (!canvas) return 1;
  if (!img.width || !img.height) return 0.5;
  const ratio = Math.abs(Math.log(img.width / img.height / (canvas.width / canvas.height)));
  const aspect = Math.max(0, 1 - ratio);
  const scale = Math.min(img.width / canvas.width, img.height / canvas.height);
  return Math.round((aspect * 0.7 + Math.min(1, scale) * 0.3) * 100) / 100;
}
function poolRelevance(img, topic) {
  const want = new Set(poolWords(topic));
  if (!want.size) return 0;
  return new Set(img.keywords.filter((k) => want.has(k))).size;
}
function poolStem(word) {
  let w = String(word || "").toLowerCase();
  if (w.length > 5 && w.endsWith("ing")) w = w.slice(0, -3);
  else if (w.length > 4 && w.endsWith("ed")) w = w.slice(0, -2);
  else if (w.length > 4 && w.endsWith("es")) w = w.slice(0, -2);
  else if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) w = w.slice(0, -1);
  if (w.length > 3 && w[w.length - 1] === w[w.length - 2] && !/[aeiouls]/.test(w[w.length - 1])) w = w.slice(0, -1);
  return w;
}
var RELEVANCE_FLOOR_SOURCES = /* @__PURE__ */ new Set(["unsplash", "recycled"]);
function poolRelevanceProblem(img, caption) {
  if (!RELEVANCE_FLOOR_SOURCES.has(img.source)) return null;
  const body = String(caption.body || "").trim();
  const topic = String(caption.topic || "").trim();
  if (!body && !topic) return null;
  const want = poolContentWords(body || topic);
  const label = img.source === "unsplash" ? "stock photo" : "recycled image";
  if (!want.length) return `${label} skipped: the caption has no content words to match a picture to`;
  const shown = img.source === "unsplash" ? poolWords(img.alt) : img.keywords;
  if (img.source === "unsplash" && !shown.length) return `${label} skipped: it has no description to check against the caption`;
  const have = new Set(shown.filter((w) => !GENERIC_POOL_WORDS.has(w)).map(poolStem));
  if (want.some((w) => have.has(poolStem(w)))) return null;
  return `${label} skipped: nothing it shows matches the caption${body ? " body" : ""} (${want.slice(0, 5).join(", ")})`;
}
var TIER = { site: 0, gallery: 1, staff_screenshot: 2, recycled: 3, unsplash: 4 };
function rankImagePool(pool, opts) {
  var _a2;
  const channel = String(opts.channel || "").toLowerCase();
  const use = imageSourcesUsedOnChannel(opts.posts, { channel, at: opts.at, timeZone: opts.timeZone, minDays: (_a2 = opts.minDays) != null ? _a2 : RECYCLE_MIN_DAYS, excludeIds: opts.excludeIds });
  const exclude = new Set((opts.exclude || []).map((u) => imageSourceKey(u) || String(u).toLowerCase()).filter(Boolean));
  const canvas = channelCanvas(channel);
  const banned = opts.bannedSources || [];
  const seen = /* @__PURE__ */ new Set();
  const ranked = [];
  pool.forEach((img, i) => {
    var _a3;
    const key = imageSourceKey(img.url);
    if (!key || seen.has(key) || use.blocked.has(key) || exclude.has(key)) return;
    if (opts.allowAi === false && String(img.provenance.imageSource || "") === "ai") return;
    const hay = `${img.url}
${img.alt}
${img.page || ""}`;
    if (banned.some((b) => b.pattern.test(hay))) return;
    if (opts.relevanceFloor !== false) {
      const off = poolRelevanceProblem(img, { topic: opts.topic, body: opts.body });
      if (off) {
        (_a3 = opts.onRelevanceSkip) == null ? void 0 : _a3.call(opts, img, off);
        return;
      }
    }
    seen.add(key);
    const u = use.onChannel.get(key);
    ranked.push(__spreadProps(__spreadValues({}, img), {
      i,
      rank: {
        unused: !u,
        lastUsedAt: u && u.lastMs ? new Date(u.lastMs).toISOString() : null,
        relevance: poolRelevance(img, [opts.topic, opts.body].filter(Boolean).join(" ")),
        fit: poolAspectFit(img, canvas),
        channelsThisMonth: use.monthAnyChannel.get(key) || 0
      }
    }));
  });
  ranked.sort((a, b) => {
    if (a.rank.unused !== b.rank.unused) return a.rank.unused ? -1 : 1;
    if (!a.rank.unused) {
      const la = a.rank.lastUsedAt ? Date.parse(a.rank.lastUsedAt) : 0;
      const lb = b.rank.lastUsedAt ? Date.parse(b.rank.lastUsedAt) : 0;
      if (la !== lb) return la - lb;
    }
    if (a.rank.relevance !== b.rank.relevance) return b.rank.relevance - a.rank.relevance;
    if (TIER[a.source] !== TIER[b.source]) return TIER[a.source] - TIER[b.source];
    if (a.rank.fit !== b.rank.fit) return b.rank.fit - a.rank.fit;
    if (a.rank.channelsThisMonth !== b.rank.channelsThisMonth) return a.rank.channelsThisMonth - b.rank.channelsThisMonth;
    return a.i - b.i;
  });
  return ranked.map((_b) => {
    var _c = _b, { i: _i } = _c, r = __objRest(_c, ["i"]);
    return r;
  });
}
function poolImageMeta(img, at = /* @__PURE__ */ new Date()) {
  return __spreadProps(__spreadValues({}, img.provenance), {
    imageSourceUrl: img.url,
    // PLAT-836 source mix: the post records which source its image came from.
    imageMixSource: mixSourceOfPool(img.source),
    galleryConfirmedAt: at.toISOString(),
    needsImage: false,
    imageError: null
  });
}
function planImagesForSlots(opts) {
  const planned = [];
  const picks = [];
  let shortfall = 0;
  opts.slots.forEach((slot, n) => {
    var _a2, _b, _c;
    const posts = [...opts.posts, ...planned];
    const rankOpts = {
      channel: slot.channel,
      at: slot.scheduledAt,
      posts,
      topic: slot.topic,
      body: slot.body,
      timeZone: opts.timeZone,
      minDays: opts.minDays,
      allowAi: (_a2 = opts.allowAi) == null ? void 0 : _a2.call(opts, slot.channel),
      bannedSources: opts.bannedSources
    };
    let image = null;
    let source;
    if (opts.mix) {
      const m = opts.mix;
      const forbidden = [...((_b = m.forbidden) == null ? void 0 : _b.call(m, slot.channel)) || [], ...rankOpts.allowAi === false ? ["ai"] : []];
      const has = (s) => opts.pool.some((p) => mixSourceOfPool(p.source) === s);
      const available = ["own", "recycled"].filter(has);
      if (m.stock || has("unsplash")) available.push("unsplash");
      if ((_c = m.ai) == null ? void 0 : _c.call(m, slot.channel)) available.push("ai");
      const counts = channelImageSourceMix(posts, { channel: slot.channel, at: slot.scheduledAt, timeZone: opts.timeZone }).counts;
      const order = imageSourceOrder({ counts, available, rule: imageMixRuleFor(m.policy, slot.channel), forbidden });
      for (const s of order.order) {
        if (s === "ai") {
          source = "ai";
          break;
        }
        const [best] = rankImagePool(
          opts.pool.filter((p) => mixSourceOfPool(p.source) === s),
          __spreadProps(__spreadValues({}, rankOpts), { allowAi: forbidden.includes("ai") ? false : rankOpts.allowAi })
        );
        if (best) {
          image = best;
          source = s;
          break;
        }
        if (s === "unsplash" && m.stock) {
          source = "unsplash";
          break;
        }
      }
    } else {
      image = rankImagePool(opts.pool, rankOpts)[0] || null;
    }
    if (!image && !source) shortfall += 1;
    else
      planned.push({
        id: `image-plan-${n}`,
        channel: slot.channel,
        status: "draft",
        scheduledAt: slot.scheduledAt,
        imageUrls: image ? [image.url] : [`plan:${n}`],
        aiMeta: __spreadValues(__spreadValues({}, image ? { imageSourceUrl: image.url } : {}), source ? { imageMixSource: source } : image ? { imageMixSource: mixSourceOfPool(image.source) } : {})
      });
    picks.push(__spreadValues({ slot, image }, source ? { source } : {}));
  });
  return { picks, shortfall };
}
function monthOfSlot(at, tz) {
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit" }).format(new Date(t)).slice(0, 7);
}
function imagePoolCapacity(opts) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const own = opts.pool.filter((p) => p.source !== "unsplash");
  const groups = /* @__PURE__ */ new Map();
  for (const s of opts.slots) {
    const month = monthOfSlot(s.scheduledAt, tz);
    const k = `${s.channel}|${month}`;
    const g = groups.get(k) || { channel: String(s.channel), month, slots: [] };
    g.slots.push(s);
    groups.set(k, g);
  }
  const rows = [];
  for (const g of groups.values()) {
    const first = [...g.slots].sort((a, b) => Date.parse(String(a.scheduledAt instanceof Date ? a.scheduledAt.toISOString() : a.scheduledAt)) - Date.parse(String(b.scheduledAt instanceof Date ? b.scheduledAt.toISOString() : b.scheduledAt)))[0];
    const avail = rankImagePool(own, { channel: g.channel, at: first.scheduledAt, posts: opts.posts, timeZone: tz, minDays: opts.minDays, allowAi: (_a2 = opts.allowAi) == null ? void 0 : _a2.call(opts, g.channel), bannedSources: opts.bannedSources });
    const bySource = {};
    for (const a of avail) bySource[a.source] = (bySource[a.source] || 0) + 1;
    const plan = planImagesForSlots({ pool: own, posts: opts.posts, slots: g.slots, timeZone: tz, minDays: opts.minDays, allowAi: opts.allowAi, bannedSources: opts.bannedSources });
    const stock = Boolean(opts.stock);
    let mixRow = {};
    let mixShort = null;
    if (opts.mix) {
      const mixed = planImagesForSlots({ pool: opts.pool, posts: opts.posts, slots: g.slots, timeZone: tz, minDays: opts.minDays, allowAi: opts.allowAi, bannedSources: opts.bannedSources, mix: __spreadValues({ stock }, opts.mix) });
      const plannedMix = { own: 0, unsplash: 0, ai: 0, recycled: 0 };
      for (const p of mixed.picks) if (p.source) plannedMix[p.source] += 1;
      mixRow = { mix: channelImageSourceMix(opts.posts, { channel: g.channel, at: first.scheduledAt, timeZone: tz }).counts, plannedMix };
      mixShort = mixed.shortfall;
    }
    rows.push(__spreadValues({
      channel: g.channel,
      month: g.month,
      open: g.slots.length,
      available: avail.length,
      fresh: avail.filter((a) => a.rank.unused).length,
      bySource,
      ownShortfall: plan.shortfall,
      stock,
      shortfall: mixShort != null ? mixShort : stock ? 0 : plan.shortfall
    }, mixRow));
  }
  return rows.sort((a, b) => a.month.localeCompare(b.month) || a.channel.localeCompare(b.channel));
}
function imageCapacityLines(rows) {
  return rows.map((r) => {
    const by = Object.entries(r.bySource).map(([s, n]) => `${s} ${n}`).join(", ");
    const mix = r.mix && r.plannedMix ? `; source mix so far ${mixCountsLine(r.mix)}, planned ${mixCountsLine(r.plannedMix)}` : "";
    return `${r.channel} ${r.month}: ${r.open} open, ${r.available} stills (${r.fresh} never used there${by ? `; ${by}` : ""}), own short ${r.ownShortfall}, Unsplash ${r.stock ? "on" : "off"}, short ${r.shortfall}${mix}`;
  });
}
function imageCapacityPreflightEvent(input) {
  const short = input.rows.filter((r) => r.shortfall > 0);
  if (!short.length) return null;
  const month = short[0].month;
  const label = input.brandLabel || input.brand;
  return __spreadProps(__spreadValues({
    brand: input.brand
  }, input.brandLabel ? { brandLabel: input.brandLabel } : {}), {
    desk: "Social",
    itemId: `image-capacity:${month}`,
    itemTitle: `${label} image pool is short for ${month}`,
    itemUrl: input.itemUrl || "",
    checkIds: ["month.image-capacity"],
    body: [
      `Why it failed: the image pool cannot give every open image+text slot a still its channel has not had this month or in the last 90 days (month.repeat-asset holds).`,
      ...short.map((r) => `- ${r.channel} ${r.month}: ${r.open} open slot(s), ${r.available} free still(s), short ${r.shortfall}.`),
      `What it takes to pass: set UNSPLASH_ACCESS_KEY on the deploy that runs the fill, re-crawl the site photos, or add stills to the gallery. Then run the fill again.`
    ].join("\n"),
    event: "failed"
  });
}

// src/lane-reuse.ts
var LANE_REUSE_RULES = {
  facebook: { kinds: ["short"], mode: "video" },
  linkedin: { kinds: ["short"], mode: "video" },
  google_business: { kinds: ["short"], mode: "cover" },
  tiktok: { kinds: ["video"], mode: "video", long: true }
};
var DEAD4 = /* @__PURE__ */ new Set(["cancelled", "canceled", "deleted", "archived", "rejected"]);
var SHORT_HOMES = /* @__PURE__ */ new Set(["youtube", "tiktok", "instagram"]);
var DAY = 864e5;
function ms(v) {
  if (!v) return NaN;
  return v instanceof Date ? v.getTime() : Date.parse(String(v));
}
function laneDayKey(at, timeZone = "America/New_York") {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms(at)));
}
function laneWeekKey(at, timeZone = "America/New_York") {
  const d = new Date(ms(at));
  const ymd = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  const local = /* @__PURE__ */ new Date(`${ymd}T12:00:00Z`);
  const dow = (local.getUTCDay() + 6) % 7;
  local.setUTCDate(local.getUTCDate() - dow);
  return local.toISOString().slice(0, 10);
}
function groupOf(p) {
  const g = (p.aiMeta || {}).videoGroupId;
  if (typeof g === "string" && g.trim()) return g.trim();
  const k = p.videoUrl ? socialAssetKey(p) : "";
  return k ? `asset:${k}` : "";
}
function isShort(p) {
  return /^(short|reel)$/i.test(String(p.format || "")) || isVideoPost2(p) && !/^video$/i.test(String(p.format || ""));
}
function isLong(p) {
  return /^video$/i.test(String(p.format || ""));
}
function usedOn(posts, channel) {
  const out = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (p.channel !== channel || DEAD4.has(String(p.status || ""))) continue;
    const g = groupOf(p);
    if (g) out.add(g);
    if (p.videoUrl) out.add(`asset:${socialAssetKey(p)}`);
    const reuse = (p.aiMeta || {}).laneReuse;
    if (reuse == null ? void 0 : reuse.groupKey) out.add(reuse.groupKey);
  }
  return out;
}
function planShortLaneReuse(input) {
  const tz = input.timeZone || "America/New_York";
  const posts = input.posts.filter((p) => !DEAD4.has(String(p.status || "")));
  const picks = [];
  const leftover = [];
  const planned = /* @__PURE__ */ new Map();
  const taken = (channel) => {
    if (!planned.has(channel)) planned.set(channel, usedOn(posts, channel));
    return planned.get(channel);
  };
  const sorted = [...input.slots].sort((a, b) => ms(a.scheduledAt) - ms(b.scheduledAt));
  for (const slot of sorted) {
    for (const channel of slot.channels) {
      const rule = LANE_REUSE_RULES[channel];
      if (!rule || !rule.kinds.includes(slot.kind)) {
        leftover.push({ slot, channel, reason: `no reuse rule for ${channel} ${slot.kind === "video" ? "long video" : "short"}` });
        continue;
      }
      const week = laneWeekKey(slot.scheduledAt, tz);
      const at = ms(slot.scheduledAt);
      const used = taken(channel);
      const repeatsOnChannel = (p) => monthRepeatOnPlatform(__spreadProps(__spreadValues({}, p), { id: `lane:${p.id}`, channel, status: "draft", scheduledAt: slot.scheduledAt, format: laneFormat(channel, rule.mode) }), posts, { timeZone: tz }).repeat;
      const free = (p) => {
        const g = groupOf(p);
        return Boolean(g) && !used.has(g) && !(p.videoUrl && used.has(`asset:${socialAssetKey(p)}`)) && !repeatsOnChannel(p);
      };
      const sameWeek = (p) => laneWeekKey(p.scheduledAt || p.publishedAt || /* @__PURE__ */ new Date(0), tz) === week;
      const byNearest = (a, b) => Math.abs(ms(a.scheduledAt) - at) - Math.abs(ms(b.scheduledAt) - at) || ms(a.scheduledAt) - ms(b.scheduledAt);
      const shorts = posts.filter((p) => SHORT_HOMES.has(p.channel) && isShort(p) && groupOf(p));
      let master;
      let why = "";
      if (rule.long) {
        master = posts.filter((p) => isLong(p) && groupOf(p) && sameWeek(p) && free(p)).sort(byNearest)[0];
        why = "that week's long video";
        const month = new Date(at).toISOString().slice(0, 7);
        if (!master) {
          master = posts.filter((p) => isLong(p) && groupOf(p) && String(isoOf(p.scheduledAt) || "").slice(0, 7) === month && free(p)).sort(byNearest)[0];
          why = "a long video from this month that never ran on TikTok";
        }
        if (!master) {
          master = shorts.filter((p) => String(isoOf(p.scheduledAt) || "").slice(0, 7) === month && free(p)).sort(byNearest)[0];
          why = "a Short from this month that never ran on TikTok";
        }
      } else {
        const byWeek = input.match === "week";
        const day = laneDayKey(slot.scheduledAt, tz);
        const pool = shorts.filter((p) => (byWeek ? sameWeek(p) : laneDayKey(p.scheduledAt || p.publishedAt || /* @__PURE__ */ new Date(0), tz) === day) && free(p));
        master = pool.sort((a, b) => Number(b.channel === "youtube") - Number(a.channel === "youtube") || byNearest(a, b))[0];
        why = byWeek ? "that week's Short" : "that day's Short";
        if (!master && (input.spillDays || 0) > 0) {
          master = shorts.filter((p) => Math.abs(ms(p.scheduledAt) - at) <= (input.spillDays || 0) * DAY && free(p)).sort(byNearest)[0];
          why = `a Short within ${input.spillDays} days`;
        }
      }
      if (!master) {
        leftover.push({
          slot,
          channel,
          reason: rule.long ? `no long video that week and no Short this month that is new to ${channel}` : input.match === "week" ? `no Short that week that is new to ${channel} (a video never runs twice on one platform)` : `no Short that day that is new to ${channel} (one asset a day; a video never runs twice on one platform)`
        });
        continue;
      }
      const groupKey = groupOf(master);
      used.add(groupKey);
      picks.push({ slot, channel, mode: rule.mode, master, groupKey, why });
    }
  }
  return { picks, leftover };
}
function laneFormat(channel, mode) {
  if (channel === "tiktok") return "video";
  void mode;
  return "feed";
}
var COVER_DROP = /* @__PURE__ */ new Set(["videoForm", "beatSheet", "voiceId", "renderVersion", "renderHash"]);
function laneSlotsInWindow(slots, now, through) {
  const start = now.getTime();
  const end = Date.parse(`${through}T23:59:59-05:00`);
  return slots.filter((s) => {
    const t = ms(s.scheduledAt);
    return Number.isFinite(t) && t > start && t <= end;
  });
}
function isoOf(v) {
  if (!v) return null;
  return v instanceof Date ? v.toISOString() : String(v);
}
function laneReuseDraft(pick, opts = {}) {
  var _a2, _b;
  const m = pick.master;
  const mm = m.aiMeta || {};
  const cover = String(mm.coverUrl || mm.thumbnailUrl || mm.posterUrl || "");
  const scheduledAt = pick.slot.scheduledAt instanceof Date ? pick.slot.scheduledAt.toISOString() : String(pick.slot.scheduledAt);
  const carried = {};
  for (const k of ["topic", "source", "generation", "videoForm", "beatSheet", "voiceId", "renderVersion", "renderHash", "coverUrl", "thumbnailUrl"]) {
    if (pick.mode === "cover" && COVER_DROP.has(k)) continue;
    if (mm[k] !== void 0 && mm[k] !== null) carried[k] = mm[k];
  }
  const laneReuse = { masterId: m.id, masterChannel: m.channel, groupKey: pick.groupKey, mode: pick.mode, why: pick.why };
  if (pick.mode === "cover") {
    return {
      channel: pick.channel,
      format: "feed",
      caption: (_a2 = opts.caption) != null ? _a2 : String(m.caption || ""),
      title: String(m.title || ""),
      linkUrl: String(m.linkUrl || ""),
      imageUrls: cover ? [cover] : [],
      videoUrl: "",
      visibility: "public",
      scheduledAt,
      aiMeta: __spreadProps(__spreadValues({}, carried), {
        laneReuse: __spreadProps(__spreadValues({}, laneReuse), { awaitingCover: !cover }),
        imageSource: "video-cover",
        imageOriginalUrl: cover || void 0
      })
    };
  }
  const group = typeof mm.videoGroupId === "string" && mm.videoGroupId ? mm.videoGroupId : "";
  return {
    channel: pick.channel,
    format: laneFormat(pick.channel, pick.mode),
    caption: (_b = opts.caption) != null ? _b : String(m.caption || ""),
    title: String(m.title || ""),
    linkUrl: String(m.linkUrl || ""),
    imageUrls: [],
    videoUrl: String(m.videoUrl || ""),
    visibility: "public",
    scheduledAt,
    aiMeta: __spreadProps(__spreadValues(__spreadValues(__spreadValues({}, carried), group ? { videoGroupId: group } : {}), m.videoUrl ? {} : { needsVideo: true }), {
      laneReuse
    })
  };
}
function cadenceLaneMakerProblems(input) {
  const reusedKey = new Set((input.reused || []).map((r) => `${r.channel}|${ms(r.slot.scheduledAt)}`));
  const open = /* @__PURE__ */ new Map();
  for (const slot of input.slots) {
    for (const channel of slot.channels) {
      if (input.hasMaker(slot, channel)) continue;
      if (reusedKey.has(`${channel}|${ms(slot.scheduledAt)}`)) continue;
      const k = `${channel}|${slot.kind}`;
      open.set(k, (open.get(k) || 0) + 1);
    }
  }
  return [...open.entries()].map(([k, n]) => {
    const [channel, kind] = k.split("|");
    const lane = `${channel} ${kind === "video" ? "long video" : kind}`;
    return { channel, kind, open: n, message: `social.cadence-lane-has-maker: ${lane} has ${n} planned slot(s) and no maker on this brand (no video maker and no Short to reuse). Turn the lane off or add a maker.` };
  });
}
async function attachLaneReuseCovers(store, workspaceId, postIds, coverOf) {
  const out = [];
  if (!store.updateSocialPost) return out;
  for (const id of postIds) {
    const p = await store.getSocialPost(workspaceId, id);
    const lr = ((p == null ? void 0 : p.aiMeta) || {}).laneReuse;
    if (!p || !lr || lr.mode !== "cover" || (p.imageUrls || []).some((u) => String(u || "").trim())) continue;
    const master = lr.masterId ? await store.getSocialPost(workspaceId, lr.masterId) : null;
    if (!master) continue;
    const mm = master.aiMeta || {};
    const cover = (coverOf ? await coverOf(master).catch(() => null) : null) || String(mm.coverUrl || mm.thumbnailUrl || mm.posterUrl || "");
    if (!cover) continue;
    const ok = await store.updateSocialPost(workspaceId, id, __spreadProps(__spreadValues({}, p), { imageUrls: [cover], aiMeta: __spreadProps(__spreadValues({}, p.aiMeta || {}), { imageOriginalUrl: cover, imageSource: "video-cover", laneReuse: __spreadProps(__spreadValues({}, lr), { awaitingCover: false }) }) })).catch(() => false);
    if (ok) out.push(id);
  }
  return out;
}
var GBP_PROFILE_VIDEO_MAX_ATTEMPTS = 3;
function profileMeta(p) {
  const v = (p.aiMeta || {}).gbpProfileVideo;
  return v && typeof v === "object" ? v : null;
}
function gbpProfileVideosDue(input) {
  const now = (input.now || /* @__PURE__ */ new Date()).getTime();
  const done = /* @__PURE__ */ new Set();
  const tries = /* @__PURE__ */ new Map();
  for (const p of input.posts) {
    const m = profileMeta(p);
    const g = groupOf(p);
    if (!m || !g) continue;
    if (m.mediaName) done.add(g);
    tries.set(g, Math.max(tries.get(g) || 0, Number(m.attempts) || 0));
  }
  const live = (p) => {
    const st = String(p.status || "");
    if (st === "published") return true;
    return (st === "scheduled" || st === "publishing") && ms(p.scheduledAt) <= now;
  };
  const best = /* @__PURE__ */ new Map();
  for (const p of input.posts) {
    if (DEAD4.has(String(p.status || "")) || !SHORT_HOMES.has(p.channel) || !isShort(p) || !live(p)) continue;
    if (!/^https:\/\//i.test(String(p.videoUrl || ""))) continue;
    const g = groupOf(p);
    if (!g || done.has(g) || (tries.get(g) || 0) >= GBP_PROFILE_VIDEO_MAX_ATTEMPTS) continue;
    const cur = best.get(g);
    if (!cur || Number(p.channel === "youtube") > Number(cur.channel === "youtube") || cur.channel !== "youtube" && ms(p.scheduledAt) < ms(cur.scheduledAt)) best.set(g, p);
  }
  return [...best.entries()].map(([groupKey, master]) => ({ master, groupKey, videoUrl: String(master.videoUrl) })).sort((a, b) => ms(a.master.scheduledAt) - ms(b.master.scheduledAt));
}
async function runGbpProfileVideos(deps) {
  var _a2;
  const log = deps.log || (() => void 0);
  const due = gbpProfileVideosDue({ posts: deps.posts, now: deps.now }).slice(0, Math.max(0, (_a2 = deps.max) != null ? _a2 : 4));
  const uploaded = [];
  const failed = [];
  for (const d of due) {
    const prior = profileMeta(d.master);
    try {
      const media = await deps.upload(d.videoUrl);
      await deps.mark(d.master.id, { videoUrl: d.videoUrl, mediaName: media.name, uploadedAt: (deps.now || /* @__PURE__ */ new Date()).toISOString(), attempts: (Number(prior == null ? void 0 : prior.attempts) || 0) + 1 });
      uploaded.push(d.master.id);
      log(`gbp profile video ${d.master.id}: uploaded (${media.name})`);
    } catch (err) {
      const error = err instanceof Error ? err.message : String(err);
      await deps.mark(d.master.id, { videoUrl: d.videoUrl, error, attempts: (Number(prior == null ? void 0 : prior.attempts) || 0) + 1 }).catch(() => void 0);
      failed.push({ id: d.master.id, error });
      log(`gbp profile video ${d.master.id}: failed (${error})`);
    }
  }
  return { uploaded, failed };
}

// src/fill-month.ts
var LIVE = /* @__PURE__ */ new Set(["scheduled", "publishing", "published", "partial"]);
function keyOfUrl(url) {
  const u = String(url || "").trim();
  if (!u) return "";
  return u.split("?")[0].replace("/staff-video/unapproved/", "/staff-video/approved/").replace(/staff-video%2Funapproved%2F/i, "staff-video%2Fapproved%2F").toLowerCase();
}
function socialAssetKey(post) {
  var _a2;
  const meta = post.aiMeta || {};
  if (post.videoUrl) return `video:${keyOfUrl(post.videoUrl)}`;
  const group = typeof meta.videoGroupId === "string" ? meta.videoGroupId : "";
  if (group) return `pack:${group}`;
  const pack = meta.feedPack && typeof meta.feedPack === "object" ? meta.feedPack : null;
  const src = keyOfUrl(pack == null ? void 0 : pack.assetUrl) || keyOfUrl(meta.imageSourceUrl) || keyOfUrl(meta.imageOriginalUrl) || keyOfUrl((_a2 = post.imageUrls) == null ? void 0 : _a2[0]);
  return src ? `image:${src}` : "";
}
function imageSourceKey(url) {
  return keyOfUrl(url).replace(/^https?:\/\//, "").replace(/^www\./, "");
}
function imageSourceKeysOf(post) {
  var _a2;
  const meta = post.aiMeta || {};
  const pack = meta.feedPack && typeof meta.feedPack === "object" ? meta.feedPack : null;
  const keys = [pack == null ? void 0 : pack.assetUrl, meta.imageSourceUrl, meta.imageOriginalUrl, meta.galleryUrl, (_a2 = post.imageUrls) == null ? void 0 : _a2[0]].map(imageSourceKey).filter(Boolean);
  return [...new Set(keys)];
}
var IMAGE_TAKEN = /* @__PURE__ */ new Set(["draft", "approved", "scheduled", "publishing", "published", "partial"]);
function imageSourcesUsedOnChannel(posts, opts) {
  var _a2, _b, _c;
  const tz = opts.timeZone || "America/New_York";
  const minDays = (_a2 = opts.minDays) != null ? _a2 : RECYCLE_MIN_DAYS;
  const channel = String(opts.channel || "").toLowerCase();
  const atMs2 = opts.at ? opts.at instanceof Date ? opts.at.getTime() : Date.parse(String(opts.at)) : Date.now();
  const month = monthOf(Number.isFinite(atMs2) ? new Date(atMs2) : null, tz);
  const day = Number.isFinite(atMs2) ? new Date(atMs2).toISOString().slice(0, 10) : "";
  const skip5 = new Set(opts.excludeIds || []);
  const blocked = /* @__PURE__ */ new Set();
  const onChannel = /* @__PURE__ */ new Map();
  const monthAnyChannel = /* @__PURE__ */ new Map();
  for (const p of posts) {
    if (skip5.has(p.id) || isVideoPost2(p)) continue;
    const status = String(p.status || "draft");
    const keys = imageSourceKeysOf(p);
    if (!keys.length) continue;
    const ms2 = runAtMs(p);
    const sameChannel = String(p.channel || "").toLowerCase() === channel;
    if (IMAGE_TAKEN.has(status)) {
      const sameMonth = Boolean(month) && monthOf(Number.isFinite(ms2) ? new Date(ms2) : null, tz) === month;
      if (sameMonth) for (const k of keys) monthAnyChannel.set(k, (monthAnyChannel.get(k) || 0) + 1);
      if (!sameChannel) continue;
      for (const k of keys) {
        const cur = onChannel.get(k);
        const when = Number.isFinite(ms2) ? ms2 : 0;
        onChannel.set(k, { lastMs: Math.max((_b = cur == null ? void 0 : cur.lastMs) != null ? _b : 0, when), count: ((_c = cur == null ? void 0 : cur.count) != null ? _c : 0) + 1 });
      }
      const near = !Number.isFinite(ms2) || !Number.isFinite(atMs2) || Math.abs(atMs2 - ms2) < minDays * DAY_MS2;
      if (sameMonth || near) for (const k of keys) blocked.add(k);
      continue;
    }
    const cancel = (p.aiMeta || {}).monthFillCancel;
    if (sameChannel && status === "cancelled" && cancel && typeof cancel === "object" && day && Number.isFinite(ms2) && new Date(ms2).toISOString().slice(0, 10) === day) {
      for (const k of keys) blocked.add(k);
    }
  }
  return { blocked, onChannel, monthAnyChannel };
}
function rankStillsForChannel(items, opts) {
  const use = imageSourcesUsedOnChannel(opts.posts, opts);
  const exclude = new Set((opts.exclude || []).map(imageSourceKey).filter(Boolean));
  const seen = /* @__PURE__ */ new Set();
  const ranked = [];
  items.forEach((item, i) => {
    const key = imageSourceKey(item.url);
    if (!key || seen.has(key) || use.blocked.has(key) || exclude.has(key) || opts.banned && opts.banned(item)) return;
    seen.add(key);
    ranked.push({ item, i, key });
  });
  ranked.sort((a, b) => {
    const ua = use.onChannel.get(a.key);
    const ub = use.onChannel.get(b.key);
    if (!ua !== !ub) return ua ? 1 : -1;
    if (ua && ub && ua.lastMs !== ub.lastMs) return ua.lastMs - ub.lastMs;
    const ma = use.monthAnyChannel.get(a.key) || 0;
    const mb2 = use.monthAnyChannel.get(b.key) || 0;
    if (ma !== mb2) return ma - mb2;
    return a.i - b.i;
  });
  return ranked.map((r) => r.item);
}
function socialContentHash(text) {
  const norm = String(text || "").toLowerCase().replace(/https?:\/\/\S+/g, " ").replace(/[#＃][\p{L}\p{N}_]+/gu, " ").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 400);
  return norm ? preflightHash(norm) : "";
}
function socialIdeaKey(post) {
  const meta = post.aiMeta || {};
  const topic = typeof meta.topic === "string" ? meta.topic : "";
  const hook = String(post.caption || post.title || "").split("\n").find((l) => l.trim()) || "";
  const basis = topic || hook;
  return basis ? socialContentHash(basis) : "";
}
function socialIdeaText(post) {
  const meta = post.aiMeta || {};
  const topic = typeof meta.topic === "string" ? meta.topic.trim() : "";
  const hook = String(post.caption || post.title || "").split("\n").find((l) => l.trim()) || "";
  return (topic || hook.trim()).replace(/\s+/g, " ").slice(0, 160);
}
function monthIdeasToAvoid(candidate, existing, opts = {}) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const month = monthOf(candidate.scheduledAt, tz);
  const video = isVideoPost2(candidate);
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  const newestFirst = [...existing].sort((a, b) => (Number.isFinite(runAtMs(b)) ? runAtMs(b) : 0) - (Number.isFinite(runAtMs(a)) ? runAtMs(a) : 0));
  for (const p of newestFirst) {
    if (p.id === candidate.id || p.channel !== candidate.channel || !LIVE.has(String(p.status || ""))) continue;
    const at = runAtMs(p);
    const sameMonth = Boolean(month) && monthOf(Number.isFinite(at) ? new Date(at) : null, tz) === month;
    if (!sameMonth && !(video && isVideoPost2(p))) continue;
    const key = socialIdeaKey(p);
    const text = socialIdeaText(p);
    if (!key || !text || seen.has(key)) continue;
    seen.add(key);
    out.push({ text, at: Number.isFinite(at) ? at : 0 });
  }
  return out.sort((a, b) => b.at - a.at).slice(0, (_a2 = opts.limit) != null ? _a2 : 60).map((o) => o.text);
}
function pickTopicAvoiding(topics, avoid, taken = /* @__PURE__ */ new Set()) {
  const bad = new Set(avoid.map((a) => socialContentHash(a)).filter(Boolean));
  for (const t of topics) {
    const k = socialContentHash(t);
    if (!k || bad.has(k) || taken.has(k)) continue;
    taken.add(k);
    return t;
  }
  return "";
}
function freshIdeaPool(sources) {
  const out = [];
  const add = (t) => {
    const v = String(t || "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
    if (v.length >= 8 && v.length <= 160 && !out.some((o) => socialContentHash(o) === socialContentHash(v))) out.push(v);
  };
  for (const c of sources.capabilities || []) {
    add(c.problem);
    if (c.solution) add(`${c.title}: ${c.solution}`);
    if (c.surface) add(`${c.title} in ${c.surface}, step by step`);
  }
  for (const f of sources.features || []) add(`What ${f} changes for a busy week`);
  for (const f of sources.productFacts || []) add(f);
  for (const b of sources.blogTitles || []) add(b);
  for (const pk of sources.peaks || []) add(pk);
  return out;
}
function avoidIdeasDirection(avoidByChannel, opts = {}) {
  var _a2, _b;
  const maxChars = (_a2 = opts.maxChars) != null ? _a2 : 390;
  const lines = [];
  for (const [channel, ideas] of Object.entries(avoidByChannel).sort()) {
    const head = `Ideas already used on ${channel}, write about a different idea:`;
    let line = head;
    for (const idea of ideas) {
      const piece = ` ${idea.replace(/[;\n]+/g, ",").trim()} |`;
      if (line.length + piece.length > maxChars) {
        if (line !== head) lines.push(line.replace(/ \|$/, ""));
        line = head;
        if (line.length + piece.length > maxChars) continue;
      }
      line += piece;
    }
    if (line !== head) lines.push(line.replace(/ \|$/, ""));
  }
  return lines.slice(0, (_b = opts.maxLines) != null ? _b : 8);
}
function monthOf(at, timeZone) {
  if (!at) return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit" }).format(new Date(t)).slice(0, 7);
}
var RECYCLE_MIN_DAYS = 90;
var RECYCLE_MAX_SHARE = 0.25;
var DAY_MS2 = 24 * 3600 * 1e3;
function isVideoPost2(post) {
  const m = post.aiMeta || {};
  if (post.videoUrl) return true;
  if (typeof m.videoGroupId === "string" && m.videoGroupId) return true;
  if (m.needsVideo === true || m.videoPending === true) return true;
  return /^(short|reel|video)$/i.test(String(post.format || ""));
}
function runAtMs(p) {
  const at = String(p.status) === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt;
  if (!at) return NaN;
  return at instanceof Date ? at.getTime() : Date.parse(String(at));
}
function dayOf2(ms2) {
  return Number.isFinite(ms2) ? new Date(ms2).toISOString().slice(0, 10) : "unknown date";
}
function monthRepeatOnPlatform(candidate, existing, opts = {}) {
  var _a2;
  const tz = opts.timeZone || "America/New_York";
  const minDays = (_a2 = opts.minDays) != null ? _a2 : RECYCLE_MIN_DAYS;
  const month = monthOf(candidate.scheduledAt, tz);
  const asset = socialAssetKey(candidate);
  const content = socialContentHash(candidate.caption);
  const idea = socialIdeaKey(candidate);
  const video = isVideoPost2(candidate);
  const candMs = candidate.scheduledAt ? candidate.scheduledAt instanceof Date ? candidate.scheduledAt.getTime() : Date.parse(String(candidate.scheduledAt)) : NaN;
  for (const p of existing) {
    if (p.id === candidate.id || p.channel !== candidate.channel) continue;
    if (!LIVE.has(String(p.status || ""))) continue;
    const atMs2 = runAtMs(p);
    const sameMonth = Boolean(month) && monthOf(Number.isFinite(atMs2) ? new Date(atMs2) : null, tz) === month;
    const sameAsset = Boolean(asset) && socialAssetKey(p) === asset;
    const sameCopy = Boolean(content) && socialContentHash(p.caption) === content;
    const sameIdea = Boolean(idea) && socialIdeaKey(p) === idea;
    if (video && (isVideoPost2(p) || sameAsset)) {
      const when = `on ${dayOf2(atMs2)}`;
      if (sameAsset) return { repeat: true, kind: "asset", otherId: p.id, reason: `the same ${asset.split(":")[0]} already ran on ${p.channel} ${when} (${p.id}); a video never runs twice on one platform` };
      if (sameCopy) return { repeat: true, kind: "content", otherId: p.id, reason: `the same copy already ran on ${p.channel} ${when} (${p.id}); a video never runs twice on one platform` };
      if (sameIdea) return { repeat: true, kind: "idea", otherId: p.id, reason: `the same idea ${sameMonth ? "is already" : "already ran"} on ${p.channel} ${sameMonth ? "this month" : when} (${p.id}); a video never runs twice on one platform` };
      continue;
    }
    if (sameMonth) {
      if (sameAsset) return { repeat: true, kind: "asset", otherId: p.id, reason: `the same ${asset.split(":")[0]} is already on ${p.channel} this month (${p.id})` };
      if (sameCopy) return { repeat: true, kind: "content", otherId: p.id, reason: `the same copy is already on ${p.channel} this month (${p.id})` };
      if (sameIdea) return { repeat: true, kind: "idea", otherId: p.id, reason: `the same idea is already on ${p.channel} this month (${p.id})` };
      continue;
    }
    if (!video && (sameAsset || sameCopy) && Number.isFinite(atMs2) && Number.isFinite(candMs)) {
      const days = Math.abs(candMs - atMs2) / DAY_MS2;
      if (days < minDays) {
        const what = sameAsset ? `the same ${asset.split(":")[0]}` : "the same copy";
        return { repeat: true, kind: sameAsset ? "asset" : "content", otherId: p.id, reason: `${what} ran on ${p.channel} ${Math.floor(days)} days away (${dayOf2(atMs2)}, ${p.id}); image+text comes back on a platform only after ${minDays} days` };
      }
    }
  }
  return { repeat: false };
}
function dayIdeasOnOtherChannels(candidate, existing, opts = {}) {
  const tz = opts.timeZone || "America/New_York";
  const day = dayKeyOf(candidate.scheduledAt, tz);
  if (!day) return [];
  const out = /* @__PURE__ */ new Set();
  for (const p of existing) {
    if (p.id === candidate.id || p.channel === candidate.channel || !LIVE.has(String(p.status || ""))) continue;
    const at = runAtMs(p);
    if (dayKeyOf(Number.isFinite(at) ? at : null, tz) !== day) continue;
    const text = socialIdeaText(p);
    if (text) out.add(text);
  }
  return [...out];
}
var DAY_REPEAT_TOPIC_CHECK = "day.repeat-topic";
function sharedAssetKeys(p) {
  const m = p.aiMeta || {};
  const out = [p.id];
  if (typeof m.videoGroupId === "string" && m.videoGroupId.trim()) out.push(`group:${m.videoGroupId.trim()}`);
  const pack = m.feedPack && typeof m.feedPack === "object" ? m.feedPack : null;
  if (pack && typeof pack.id === "string" && pack.id) out.push(`pack:${pack.id}`);
  if (pack && typeof pack.masterId === "string" && pack.masterId) out.push(pack.masterId);
  const lane = m.laneReuse && typeof m.laneReuse === "object" ? m.laneReuse : null;
  if (lane && typeof lane.masterId === "string" && lane.masterId) out.push(lane.masterId);
  if (lane && typeof lane.groupKey === "string" && lane.groupKey) out.push(lane.groupKey.startsWith("asset:") ? lane.groupKey : `group:${lane.groupKey}`);
  const asset = socialAssetKey(p);
  if (asset) out.push(`asset:${asset}`);
  return out;
}
function dayKeyOf(at, timeZone) {
  if (at === null || at === void 0 || at === "") return "";
  const t = at instanceof Date ? at.getTime() : typeof at === "number" ? at : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
}
function dayTopicRepeatAcrossChannels(candidate, existing, opts = {}) {
  const tz = opts.timeZone || "America/New_York";
  const idea = socialIdeaKey(candidate);
  const day = dayKeyOf(candidate.scheduledAt, tz);
  if (!idea || !day) return { repeat: false };
  const mine = new Set(sharedAssetKeys(candidate));
  for (const p of existing) {
    if (p.id === candidate.id || p.channel === candidate.channel) continue;
    if (!LIVE.has(String(p.status || ""))) continue;
    const at = runAtMs(p);
    if (dayKeyOf(Number.isFinite(at) ? at : null, tz) !== day) continue;
    if (socialIdeaKey(p) !== idea) continue;
    if (sharedAssetKeys(p).some((k) => mine.has(k))) continue;
    return {
      repeat: true,
      otherId: p.id,
      otherChannel: p.channel,
      reason: `the same topic is already going out on ${p.channel} that day (${day}, ${p.id}) as a separate post; one topic goes out once a day, on the channels that share its asset`
    };
  }
  return { repeat: false };
}
function postEngagement(post) {
  const m = post.aiMeta || {};
  const num2 = (v) => typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() && Number.isFinite(Number(v)) ? Number(v) : null;
  const direct = num2(m.engagement);
  if (direct !== null) return direct;
  for (const key of ["engagement", "metrics", "insights"]) {
    const o = m[key];
    if (!o || typeof o !== "object") continue;
    const r = o;
    for (const k of ["score", "engagement", "total"]) if (num2(r[k]) !== null) return num2(r[k]);
    const parts = ["likes", "reactions", "comments", "shares", "saves", "clicks"].map((k) => num2(r[k])).filter((v) => v !== null);
    if (parts.length) return parts.reduce((a, b) => a + b, 0);
  }
  return null;
}
var RECYCLE_WINDOW_DAYS = 90;
function assetOriginOf(p) {
  const m = p.aiMeta || {};
  const from = typeof m.recycledFrom === "string" && m.recycledFrom ? m.recycledFrom : "";
  if (m.assetOrigin === "recycled" || from) return __spreadValues({ assetOrigin: "recycled" }, from ? { recycledFrom: from } : {});
  return { assetOrigin: "unique" };
}
function recycleEligibility(input) {
  var _a2;
  const days = (_a2 = input.days) != null ? _a2 : RECYCLE_WINDOW_DAYS;
  const at = input.at instanceof Date ? input.at.getTime() : Date.parse(String(input.at));
  const c = input.candidate;
  const live = input.posts.filter((p) => LIVE.has(String(p.status || "")));
  const oldest = Math.min(...live.map(runAtMs).filter(Number.isFinite));
  if (!Number.isFinite(oldest) || at - oldest < days * DAY_MS2) return { ok: false, reason: `before day ${days}: no collateral ${days} days old yet` };
  if (String(c.status || "") !== "published") return { ok: false, reason: "only published collateral is recycled" };
  const root = assetOriginOf(c).recycledFrom || c.id;
  const family = live.filter((p) => p.id === root || assetOriginOf(p).recycledFrom === root || p.id === c.id);
  const first = Math.min(...family.map(runAtMs).filter(Number.isFinite));
  if (!Number.isFinite(first) || at - first < days * DAY_MS2) return { ok: false, reason: `first ran less than ${days} days ago` };
  if (isVideoPost2(c)) {
    const key = socialAssetKey(c);
    const group = String((c.aiMeta || {}).videoGroupId || "");
    const ran = live.some((p) => p.channel === input.channel && (key && socialAssetKey(p) === key || group && String((p.aiMeta || {}).videoGroupId || "") === group));
    return ran ? { ok: false, reason: `video already ran on ${input.channel} (videos never repeat on one platform)` } : { ok: true };
  }
  const keys = [socialAssetKey(c), socialContentHash(c.caption)].filter(Boolean);
  const last = Math.max(
    -Infinity,
    ...live.filter((p) => p.channel === input.channel && [socialAssetKey(p), socialContentHash(p.caption)].some((k) => k && keys.includes(k))).map(runAtMs).filter(Number.isFinite)
  );
  if (at - last < days * DAY_MS2) return { ok: false, reason: `image+text ran on ${input.channel} ${Math.floor((at - last) / DAY_MS2)} days ago (needs ${days})` };
  return { ok: true };
}
function assetOriginCounts(posts, month, timeZone = "America/New_York") {
  const out = { short: { unique: 0, recycled: 0 }, image: { unique: 0, recycled: 0 }, long: { unique: 0, recycled: 0 } };
  const seen = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (["cancelled", "canceled", "deleted", "archived", "rejected"].includes(String(p.status || ""))) continue;
    const t = Date.parse(String(isoOf2(p.scheduledAt) || isoOf2(p.publishedAt) || ""));
    if (!Number.isFinite(t) || monthOf(new Date(t), timeZone) !== month) continue;
    const m = p.aiMeta || {};
    const lane = m.laneReuse;
    const pack = m.feedPack;
    const type = /^video$/i.test(String(p.format || "")) ? "long" : isVideoPost2(p) || lane ? "short" : "image";
    const key = typeof m.videoGroupId === "string" && m.videoGroupId ? `g:${m.videoGroupId}` : (lane == null ? void 0 : lane.masterId) ? `m:${lane.masterId}` : (pack == null ? void 0 : pack.id) ? `f:${pack.id}` : `p:${p.id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out[type][assetOriginOf(p).assetOrigin] += 1;
  }
  return out;
}
function planAssetOriginCounts(rows) {
  const out = { short: { unique: 0, recycled: 0 }, image: { unique: 0, recycled: 0 }, long: { unique: 0, recycled: 0 } };
  for (const r of rows) {
    if (!r.slot || !r.assetType) continue;
    if (r.recycled) out[r.assetType].recycled += 1;
    else if (r.newAsset) out[r.assetType].unique += 1;
  }
  return out;
}
function assetOriginLine(c) {
  const part = (k, label) => `${label} ${c[k].unique} unique / ${c[k].recycled} recycled`;
  return `assets: ${part("short", "Shorts")}; ${part("image", "image+text")}; ${part("long", "long videos")}`;
}
function planRecycle(slots, posts, opts = {}) {
  var _a2, _b, _c, _d, _e;
  const tz = opts.timeZone || "America/New_York";
  const minDays = (_a2 = opts.minDays) != null ? _a2 : RECYCLE_MIN_DAYS;
  const engagement = opts.engagement || postEngagement;
  const live = posts.filter((p) => LIVE.has(String(p.status || "")));
  const slotMs = (s) => s.scheduledAt instanceof Date ? s.scheduledAt.getTime() : Date.parse(String(s.scheduledAt));
  const groups = /* @__PURE__ */ new Map();
  for (const s of slots) {
    if ((s.kind || "feed") !== "feed" || s.channels.length !== 1 || !Number.isFinite(slotMs(s))) continue;
    const k = `${s.channels[0]}|${monthOf(new Date(slotMs(s)), tz)}`;
    const g = groups.get(k) || [];
    g.push(s);
    groups.set(k, g);
  }
  const picks = [];
  const lastRun = /* @__PURE__ */ new Map();
  const keysOf = (p) => [socialAssetKey(p), socialContentHash(p.caption)].filter(Boolean).map((k) => `${p.channel}|${k}`);
  for (const p of live) {
    const t = runAtMs(p);
    if (!Number.isFinite(t)) continue;
    for (const k of keysOf(p)) lastRun.set(k, Math.max((_b = lastRun.get(k)) != null ? _b : -Infinity, t));
  }
  const rootOf = (p) => {
    const r = (p.aiMeta || {}).recycledFrom;
    return typeof r === "string" && r ? r : p.id;
  };
  for (const [key, group] of [...groups.entries()].sort()) {
    const [channel, month] = key.split("|");
    const share = (_e = (_d = (_c = opts.maxShareByChannel) == null ? void 0 : _c[channel]) != null ? _d : opts.maxShare) != null ? _e : RECYCLE_MAX_SHARE;
    const feedLive = live.filter((p) => p.channel === channel && !isVideoPost2(p) && monthOf(Number.isFinite(runAtMs(p)) ? new Date(runAtMs(p)) : null, tz) === month);
    const already = feedLive.filter((p) => typeof (p.aiMeta || {}).recycledFrom === "string").length;
    let left = monthWordAllowance(feedLive.length + group.length, { maxShare: share }) - already;
    if (left <= 0) continue;
    const candidates = live.filter((p) => {
      var _a3;
      return p.channel === channel && String(p.status) === "published" && !isVideoPost2(p) && String(((_a3 = p.imageUrls) == null ? void 0 : _a3[0]) || "").trim();
    }).map((p) => ({ p, e: engagement(p), root: rootOf(p) })).sort((a, b) => {
      var _a3, _b2;
      return ((_a3 = b.e) != null ? _a3 : -Infinity) - ((_b2 = a.e) != null ? _b2 : -Infinity) || runAtMs(a.p) - runAtMs(b.p);
    });
    const usedRoots = /* @__PURE__ */ new Set();
    const sorted = [...group].sort((a, b) => slotMs(a) - slotMs(b));
    const step = Math.max(1, Math.floor(sorted.length / left));
    for (let i = 0; i < sorted.length && left > 0; i += step) {
      const slot = sorted[i];
      const at = slotMs(slot);
      const hit = candidates.find((c) => {
        if (usedRoots.has(c.root)) return false;
        const last2 = Math.max(...keysOf(c.p).map((k) => {
          var _a3;
          return (_a3 = lastRun.get(k)) != null ? _a3 : -Infinity;
        }));
        return at - last2 >= minDays * DAY_MS2;
      });
      if (!hit) continue;
      const last = Math.max(...keysOf(hit.p).map((k) => {
        var _a3;
        return (_a3 = lastRun.get(k)) != null ? _a3 : -Infinity;
      }));
      usedRoots.add(hit.root);
      for (const k of keysOf(hit.p)) lastRun.set(k, at);
      picks.push({ slot, slotKey: feedSlotKey(slot), channel, original: hit.p, originalId: hit.root, lastRunAt: new Date(last).toISOString(), daysSince: Math.floor((at - last) / DAY_MS2), engagement: hit.e });
      left -= 1;
    }
  }
  return picks;
}
function summarizeMonthFill(rows) {
  var _a2, _b;
  const out = {};
  for (const r of rows) {
    const b = out[_a2 = r.brand] || (out[_a2] = {});
    const c = b[_b = r.channel] || (b[_b] = { slots: 0, generated: 0, newAssets: 0, reused: 0, recycled: 0, passed: 0, held: 0, errors: 0, reasons: [], _r: {} });
    if (r.slot) c.slots += 1;
    if (r.generated) c.generated += 1;
    if (r.newAsset) c.newAssets += 1;
    if (r.reused) c.reused += 1;
    if (r.recycled) c.recycled += 1;
    if (r.outcome === "scheduled") c.passed += 1;
    if (r.outcome === "held") c.held += 1;
    if (r.outcome === "error") c.errors += 1;
    if (r.outcome === "queued") c.queued = (c.queued || 0) + 1;
    if (r.imageSource) (c.imageSources || (c.imageSources = {}))[r.imageSource] = ((c.imageSources || {})[r.imageSource] || 0) + 1;
    for (const id of r.failedChecks || []) c._r[id] = (c._r[id] || 0) + 1;
  }
  const clean = {};
  for (const [brand, chans] of Object.entries(out)) {
    clean[brand] = {};
    for (const [ch2, c] of Object.entries(chans)) {
      const _c = c, { _r } = _c, rest = __objRest(_c, ["_r"]);
      clean[brand][ch2] = __spreadProps(__spreadValues({}, rest), { reasons: Object.entries(_r).sort((a, b) => b[1] - a[1]).map(([checkId, n]) => ({ checkId, n })) });
    }
  }
  return clean;
}
function renderMonthFill(rows, opts) {
  const sum = summarizeMonthFill(rows);
  const lines = [opts.title || (opts.applied ? "Month fill (applied):" : "Month fill plan (dry run, nothing written):")];
  for (const [brand, chans] of Object.entries(sum)) {
    lines.push(`${brand}:`);
    const t = { slots: 0, newAssets: 0, reused: 0, recycled: 0, passed: 0, held: 0, errors: 0 };
    for (const [ch2, c] of Object.entries(chans).sort()) {
      const top = c.reasons.slice(0, 4).map((r) => `${r.checkId} x${r.n}`).join(", ");
      t.slots += c.slots;
      t.newAssets += c.newAssets;
      t.reused += c.reused;
      t.recycled += c.recycled;
      t.passed += c.passed;
      t.held += c.held;
      t.errors += c.errors;
      lines.push(
        opts.applied ? `  ${ch2.padEnd(16)} slots ${c.slots}  generated ${c.generated}  new assets ${c.newAssets}  reused ${c.reused}  passed ${c.passed}  held ${c.held}  errors ${c.errors}  recycled ${c.recycled}${c.queued ? `  render queued ${c.queued}` : ""}${c.imageSources ? `  images: ${mixCountsLine(c.imageSources)}` : ""}${top ? `  top: ${top}` : ""}` : `  ${ch2.padEnd(16)} open slots ${c.slots}  new assets ${c.newAssets}  reused placements ${c.reused}  recycled ${c.recycled}`
      );
    }
    lines.push(
      opts.applied ? `  ${"TOTAL".padEnd(16)} slots ${t.slots}  new assets ${t.newAssets}  reused ${t.reused}  passed ${t.passed}  held ${t.held}  errors ${t.errors}  recycled ${t.recycled}` : `  ${"TOTAL".padEnd(16)} open slots ${t.slots}  new assets ${t.newAssets}  reused placements ${t.reused}  recycled ${t.recycled}`
    );
  }
  if (rows.some((r) => r.assetType)) lines.push(`  ${assetOriginLine(planAssetOriginCounts(rows))}`);
  return lines.join("\n");
}
function monthPlanRows(brand, slots, opts = {}) {
  const rows = [];
  const feedRole = /* @__PURE__ */ new Map();
  const recycled = opts.recycledSlotKeys || /* @__PURE__ */ new Set();
  const isRecycled = (s) => recycled.size > 0 && (s.kind || "feed") === "feed" && Boolean(s.scheduledAt) && s.channels.length === 1 && recycled.has(feedSlotKey(s));
  if (opts.feedReuse) {
    const feed = slots.filter((s) => (s.kind || "feed") === "feed" && s.scheduledAt && s.channels.length === 1 && !isRecycled(s));
    for (const p of planFeedPacks(feed, { maxDaysApart: opts.maxDaysApart })) {
      feedRole.set(feedSlotKey(p.master), "master");
      for (const sib of p.siblings) feedRole.set(feedSlotKey(sib), "reuse");
    }
  }
  const shortDays = /* @__PURE__ */ new Set();
  for (const s of slots) {
    s.channels.forEach((channel, i) => {
      let reused = Boolean(s.pack) && i > 0;
      if (!s.pack && (s.kind === "short" || s.kind === "video") && s.dayKey) {
        const key = `${s.dayKey}|${s.kind}`;
        reused = shortDays.has(key);
        shortDays.add(key);
      }
      if (opts.feedReuse && (s.kind || "feed") === "feed" && s.scheduledAt && s.channels.length === 1) {
        reused = feedRole.get(feedSlotKey(s)) === "reuse";
      }
      const assetType = s.kind === "short" ? "short" : s.kind === "video" ? "long" : "image";
      if (isRecycled(s)) {
        rows.push({ brand, channel, slot: true, newAsset: false, reused: false, recycled: true, outcome: "planned", assetType });
        return;
      }
      rows.push({ brand, channel, slot: true, newAsset: !reused, reused, outcome: "planned", assetType });
    });
  }
  return rows;
}
function renderMonthFillPreflightPlan(rows, opts = {}) {
  const lines = ["  expected preflight (each placement is preflighted on its own at --apply):"];
  const by = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (!r.slot) continue;
    const c = by.get(r.channel) || { n: 0, reused: 0 };
    c.n += 1;
    if (r.reused) c.reused += 1;
    by.set(r.channel, c);
  }
  for (const [ch2, c] of [...by.entries()].sort()) {
    const exp = expectedFeedPreflight(ch2, opts);
    const pass5 = exp.filter((e) => e.expect === "pass" && e.checkId !== "month.repeat").map((e) => `${e.checkId} (${e.how})`);
    const later = exp.filter((e) => e.expect !== "pass").map((e) => e.checkId);
    const rule = feedReuseRule(ch2, opts);
    const feed = rule.channel !== "youtube" && rule.channel !== "tiktok";
    lines.push(
      feed ? `    ${ch2.padEnd(16)} ${c.n} placement(s), ${c.reused} reused: expected pass on ${pass5.join("; ")}; decided at --apply: ${later.join(", ") || "none"}` : `    ${ch2.padEnd(16)} ${c.n} placement(s), ${c.reused} reused: the Short pack's checks (video.render-version, video.shake, media.channel-aspect 9:16, text.*) run per placement at --apply`
    );
  }
  if (opts.waiting) {
    let passed = 0;
    let failed = 0;
    let none = 0;
    const reasons = {};
    for (const p of opts.waiting) {
      const rec = (p.aiMeta || {}).preflight;
      if (!rec || !rec.status) none += 1;
      else if (rec.status === "passed") passed += 1;
      else {
        failed += 1;
        for (const r of rec.review || []) if (r && r.checkId) reasons[r.checkId] = (reasons[r.checkId] || 0) + 1;
      }
    }
    const top = Object.entries(reasons).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, n]) => `${k} x${n}`).join(", ");
    lines.push(`    drafts already waiting: ${opts.waiting.length}; stored preflight: passed ${passed}, failed ${failed}${top ? ` (${top})` : ""}, not run yet ${none} (all are preflighted again at --apply)`);
  }
  return lines.join("\n");
}
function wordUsed(text, word) {
  const w = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}\\p{N}_])${w}($|[^\\p{L}\\p{N}_])`, "iu").test(String(text || ""));
}
function monthWordAllowance(total, rule) {
  return Math.max(0, Math.round(total * rule.maxShare));
}
function monthWordBudget(posts, planned, rule, opts = {}) {
  const tz = opts.timeZone || "America/New_York";
  const rows = /* @__PURE__ */ new Map();
  const row = (channel, month) => {
    const k = `${channel}|${month}`;
    let r = rows.get(k);
    if (!r) rows.set(k, r = { channel, month, live: 0, planned: 0, used: 0, allowed: 0, left: 0 });
    return r;
  };
  for (const p of posts) {
    if (!LIVE.has(String(p.status || ""))) continue;
    const month = monthOf(String(p.status) === "published" && p.publishedAt ? p.publishedAt : p.scheduledAt, tz);
    if (!month) continue;
    const r = row(p.channel, month);
    r.live += 1;
    if (wordUsed(`${p.caption || ""}
${p.title || ""}`, rule.word)) r.used += 1;
  }
  for (const s of planned) {
    const month = monthOf(s.scheduledAt, tz);
    if (month) row(s.channel, month).planned += 1;
  }
  for (const r of rows.values()) {
    r.allowed = monthWordAllowance(r.live + r.planned, rule);
    r.left = Math.max(0, r.allowed - r.used);
  }
  return [...rows.values()].sort((a, b) => a.month.localeCompare(b.month) || a.channel.localeCompare(b.channel));
}
function renderMonthWordBudget(rows, rule) {
  const lines = [`  "${rule.word}" per channel per month (at most about ${Math.round(1 / rule.maxShare)} posts in 1 use it; ${rule.prompt}):`];
  for (const r of rows) lines.push(`    ${r.month} ${r.channel.padEnd(16)} posts ${r.live + r.planned} (${r.live} live + ${r.planned} planned)  allowed ${r.allowed}  used ${r.used}  left ${r.left}`);
  return lines.join("\n");
}
function preflightHoldReason(record) {
  if (!record) return "Preflight did not run.";
  const items = (record.review || []).map((r) => {
    var _a2, _b;
    const title = String(r.title || r.checkId || "Check").trim();
    const why = String(r.whyFailed || "").trim();
    const how2 = String(((_a2 = r.whatItTakes) == null ? void 0 : _a2.criteria) || "").trim();
    const fix = String(((_b = r.whatItTakes) == null ? void 0 : _b.manualFix) || "").trim();
    return `Failed ${title} (${r.checkId})${why ? `: ${why.replace(/\.?$/, ".")}` : "."}${how2 ? ` To pass: ${how2.replace(/\.?$/, ".")}` : ""}${fix ? ` Fix: ${fix.replace(/\.?$/, ".")}` : ""}`;
  });
  if (items.length) return items.join(" ");
  const how = (record.howToPass || []).join(" ").trim();
  return how ? `Preflight failed. To pass: ${how}` : "Preflight failed.";
}
function feedPackOf(p) {
  const v = (p.aiMeta || {}).feedPack;
  return v && typeof v === "object" ? v : null;
}
var FEED_MASTER_META = ["topic", "source", "generation", ...IMAGE_PROVENANCE_META, "imageOverlay", "mediaUse", "proofAsset", "contract", "staffFormat", "post", "model", "creatorPeak"];
async function reuseFeedPacks(deps, packs, before, log) {
  var _a2;
  const fr = deps.feedReuse;
  const { store, workspaceId } = deps;
  const all = await store.listSocialPosts(workspaceId, 2e3);
  const live = all.filter((p) => LIVE.has(String(p.status || "")));
  const made = [];
  const leftover = [];
  const conformErrors = /* @__PURE__ */ new Map();
  const sized = /* @__PURE__ */ new Set();
  const slotOfPost = (p) => feedSlotKey({ channels: [p.channel], scheduledAt: isoOf2(p.scheduledAt) || "", kind: "feed" });
  for (const pack of packs) {
    if (!pack.siblings.length) continue;
    const masterKey = feedSlotKey(pack.master);
    const master = all.find((p) => !before.has(p.id) && String(p.status) === "draft" && !p.videoUrl && p.scheduledAt && slotOfPost(p) === masterKey);
    const masterImage = ((_a2 = master == null ? void 0 : master.imageUrls) == null ? void 0 : _a2[0]) || "";
    if (!master || !masterImage) {
      log(`feed pack ${pack.id}: no master image drafted, ${pack.siblings.length} slot(s) filled fresh`);
      leftover.push(...pack.siblings);
      continue;
    }
    const mm = master.aiMeta || {};
    const assetUrl = String(mm.imageOriginalUrl || mm.imageSourceUrl || masterImage);
    const topic = typeof mm.topic === "string" ? mm.topic : "";
    const placed = [];
    for (const slot of pack.siblings) {
      const channel = String(slot.channels[0]);
      const scheduledAt = slot.scheduledAt instanceof Date ? slot.scheduledAt.toISOString() : String(slot.scheduledAt);
      let copy = master.caption || "";
      if (fr.writeCopy) {
        const written = await fr.writeCopy({ channel, topic, master, slot }).catch((err) => {
          log(`feed pack ${pack.id}: ${channel} writer failed (${err instanceof Error ? err.message : "error"}), master copy adapted`);
          return null;
        });
        if (written && written.trim()) copy = written;
      }
      const adapted = adaptFeedCopy(copy, channel, { noEmojiChannels: fr.noEmojiChannels, linkUrl: master.linkUrl || null });
      const carried = {};
      for (const k of FEED_MASTER_META) if (mm[k] !== void 0 && mm[k] !== null) carried[k] = mm[k];
      if (!carried.imageOriginalUrl) carried.imageOriginalUrl = masterImage;
      const feedPack = { id: pack.id, role: "reuse", masterId: master.id, masterChannel: master.channel, assetUrl, copyChanges: adapted.changes, copyWriter: copy === master.caption ? "adapted" : "rewritten" };
      const aiMeta = __spreadProps(__spreadValues({}, carried), { week: slot.week || mm.week, staffFormat: "feed", feedPack });
      const candidate = { id: `pending:${channel}:${scheduledAt}`, channel, status: "draft", scheduledAt, caption: adapted.text, imageUrls: [masterImage], aiMeta };
      const repeat = monthRepeatOnPlatform(candidate, [...live, ...made], { timeZone: deps.timeZone });
      if (repeat.repeat) {
        log(`feed pack ${pack.id}: not reused on ${channel} (${repeat.reason}); slot filled fresh`);
        leftover.push(slot);
        continue;
      }
      const created = await fr.createDraft({ channel, format: "feed", caption: adapted.text, title: "", linkUrl: String(master.linkUrl || ""), imageUrls: [masterImage], videoUrl: "", visibility: "public", scheduledAt, aiMeta }).catch((err) => {
        log(`feed pack ${pack.id}: ${channel} draft failed (${err instanceof Error ? err.message : "error"})`);
        return null;
      });
      if (!created) {
        leftover.push(slot);
        continue;
      }
      made.push(__spreadProps(__spreadValues({}, candidate), { id: created.id, status: "scheduled" }));
      placed.push(channel);
      const fit = await fr.conformImage(created.id).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "sizing failed" }));
      if (!fit.ok) conformErrors.set(created.id, fit.error || "The image could not be sized for the channel.");
      else sized.add(created.id);
    }
    await store.setSocialPostAiMeta(workspaceId, master.id, __spreadProps(__spreadValues({}, mm), { feedPack: { id: pack.id, role: "master", assetUrl, channels: [master.channel, ...placed] } })).catch(() => void 0);
    log(`feed pack ${pack.id}: ${master.channel} image reused on ${placed.join(", ") || "no other channel"}`);
  }
  return { leftover, conformErrors, sized };
}
async function recycleFeedSlots(deps, slots, log) {
  var _a2, _b, _c;
  const rc = deps.recycle;
  const createDraft = rc.createDraft || ((_a2 = deps.feedReuse) == null ? void 0 : _a2.createDraft);
  const ids = /* @__PURE__ */ new Set();
  const slotKeys = [];
  if (!createDraft) {
    log("recycle: no createDraft wired, skipped");
    return { slotKeys, ids };
  }
  const all = await deps.store.listSocialPosts(deps.workspaceId, 2e3);
  const picks = planRecycle(slots, all, __spreadProps(__spreadValues({}, rc), { timeZone: rc.timeZone || deps.timeZone }));
  for (const pick of picks) {
    const o = pick.original;
    const scheduledAt = pick.slot.scheduledAt instanceof Date ? pick.slot.scheduledAt.toISOString() : String(pick.slot.scheduledAt);
    let copy = o.caption || "";
    let refreshed = false;
    if (rc.refreshCopy) {
      const out = await rc.refreshCopy({ channel: pick.channel, original: o, slot: pick.slot }).catch((err) => {
        log(`recycle ${o.id} on ${pick.channel}: copy refresh failed (${err instanceof Error ? err.message : "error"}), original copy kept`);
        return null;
      });
      if (out && out.trim()) {
        copy = out;
        refreshed = true;
      }
    }
    const adapted = adaptFeedCopy(copy, pick.channel, { noEmojiChannels: (_c = rc.noEmojiChannels) != null ? _c : (_b = deps.feedReuse) == null ? void 0 : _b.noEmojiChannels, linkUrl: o.linkUrl || null });
    const om = o.aiMeta || {};
    const carried = {};
    for (const k of FEED_MASTER_META) if (om[k] !== void 0 && om[k] !== null) carried[k] = om[k];
    const aiMeta = __spreadProps(__spreadValues({}, carried), {
      week: pick.slot.week || om.week,
      staffFormat: "feed",
      recycledFrom: pick.originalId,
      assetOrigin: "recycled",
      recycle: { sourceId: o.id, lastRunAt: pick.lastRunAt, daysSince: pick.daysSince, engagement: pick.engagement, copy: refreshed ? "refreshed" : "original", copyChanges: adapted.changes }
    });
    const created = await createDraft({ channel: pick.channel, format: "feed", caption: adapted.text, title: o.title || "", linkUrl: String(o.linkUrl || ""), imageUrls: [...o.imageUrls || []], videoUrl: "", visibility: "public", scheduledAt, aiMeta }).catch((err) => {
      log(`recycle ${o.id} on ${pick.channel}: draft failed (${err instanceof Error ? err.message : "error"})`);
      return null;
    });
    if (!created) continue;
    ids.add(created.id);
    slotKeys.push(pick.slotKey);
    log(`recycle: ${pick.channel} ${scheduledAt.slice(0, 10)} reuses ${pick.originalId} (last ran ${pick.lastRunAt.slice(0, 10)}, ${pick.daysSince} days)`);
  }
  return { slotKeys, ids };
}
function needsVideo(p) {
  const m = p.aiMeta || {};
  return !p.videoUrl && (m.needsVideo === true || m.videoPending === true);
}
function isoOf2(v) {
  if (!v) return null;
  return v instanceof Date ? v.toISOString() : String(v);
}
async function enforceWordRules(deps, p, all, fresh, scheduledNow, log) {
  const tz = deps.timeZone || "America/New_York";
  const month = monthOf(p.scheduledAt, tz);
  if (!month) return null;
  for (const rule of deps.wordRules || []) {
    const text = `${p.caption || ""}
${p.title || ""}`;
    if (!wordUsed(text, rule.word)) continue;
    const inMonth = (x) => x.channel === p.channel && monthOf(String(x.status) === "published" && x.publishedAt ? x.publishedAt : x.scheduledAt, tz) === month;
    const live = all.filter((x) => x.id !== p.id && LIVE.has(String(x.status || "")) && !scheduledNow.some((s) => s.id === x.id) && inMonth(x));
    const total = live.length + fresh.filter((x) => inMonth(x)).length;
    const used = [...live, ...scheduledNow.filter(inMonth)].filter((x) => wordUsed(`${x.caption || ""}
${x.title || ""}`, rule.word)).length;
    const allowed = monthWordAllowance(total, rule);
    if (used < allowed) continue;
    const has = (s) => wordUsed(s, rule.word);
    const caption = dropSentencesWith(p.caption || "", has);
    const title = p.title && has(p.title) ? "" : p.title || "";
    if (deps.store.updateSocialPost && caption.trim() && !has(caption)) {
      const full = await deps.store.getSocialPost(deps.workspaceId, p.id) || p;
      const ok = await deps.store.updateSocialPost(deps.workspaceId, p.id, __spreadProps(__spreadValues({}, full), { caption, title })).catch(() => false);
      if (ok) {
        p.caption = caption;
        p.title = title;
        log(`${p.id} ${p.channel}: "${rule.word}" dropped (${used} of ${allowed} allowed on ${p.channel} in ${month} already)`);
        continue;
      }
    }
    return { reason: `"${rule.word}" is already in ${used} of the ${total} ${p.channel} posts for ${month} (about ${allowed} allowed: ${rule.prompt}). Rewrite without it.` };
  }
  return null;
}
function isFeedImagePost(p) {
  var _a2;
  if (isVideoPost2(p)) return false;
  if (!String(((_a2 = p.imageUrls) == null ? void 0 : _a2[0]) || "").trim()) return false;
  const f = String(p.format || "feed").toLowerCase();
  return f === "" || f === "feed";
}
var REPEAT_CHECK = /^month\.repeat-/;
var HARD_REMAKE_GUARD = /Staff screens cannot be used|Only the Rob-HSKRG voice|Pre-render validation failed/i;
var REMAKE_FAIL_CHECKS = /* @__PURE__ */ new Set(["video.hard-guard", "video.render-version"]);
function missingRequiredImage(p, channels) {
  if (!channels.includes(String(p.channel || "").toLowerCase())) return false;
  if (String(p.videoUrl || "").trim() || isVideoPost2(p)) return false;
  const f = String(p.format || "feed").toLowerCase();
  if (f !== "" && f !== "feed" && f !== "carousel") return false;
  return !(p.imageUrls || []).some((u) => String(u || "").trim());
}
function channelLabel(channel) {
  const c = String(channel || "");
  return c === "linkedin" ? "LinkedIn" : c === "tiktok" ? "TikTok" : c === "youtube" ? "YouTube" : c.charAt(0).toUpperCase() + c.slice(1);
}
async function runMonthFill(deps) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const { store, workspaceId, brand } = deps;
  const log = deps.log || (() => void 0);
  const before = new Set((await store.listSocialPosts(workspaceId, 2e3)).map((p) => p.id));
  const finishing = deps.finishOnly ? new Set(deps.finishOnly) : null;
  let poolCache;
  const poolTexts = async () => {
    if (poolCache !== void 0) return poolCache;
    if (!deps.ideaPool) return poolCache = null;
    const raw = await deps.ideaPool().catch((err) => {
      log(`ideas: pool failed (${err instanceof Error ? err.message : "error"}); the desk's own topics are used`);
      return null;
    });
    return poolCache = raw ? raw.map((p) => typeof p === "string" ? p : p.text).filter(Boolean) : null;
  };
  const rules = deps.wordRules || [];
  const wordAvoid = [...new Set(rules.flatMap((r) => [...r.avoid || []]))];
  const guidance = rules.length ? { prompts: rules.map((r) => r.prompt), mustAvoid: wordAvoid } : void 0;
  const channelRulesFor = (posts, avoidIdeas, problems) => {
    if (!deps.spec) return void 0;
    const out = {};
    const channels = /* @__PURE__ */ new Set([...posts.map((p) => String(p.channel)), ...Object.keys(avoidIdeas || {}), "instagram", "facebook", "linkedin", "google_business", "youtube", "tiktok"]);
    const allowed = deps.spec.allowedChannels;
    for (const c of channels) {
      if (allowed && !allowed.includes(c)) continue;
      const spec = resolveChannelSpec(deps.spec, { channel: c, posts: posts.filter((p) => LIVE.has(String(p.status || ""))), at: `${deps.through.slice(0, 7)}-15T15:00:00Z` });
      const rules2 = channelSpecPrompt(spec);
      out[c] = { mustSay: rules2.mustSay, mustAvoid: [...rules2.mustAvoid, ...(problems == null ? void 0 : problems[c]) || []] };
    }
    return out;
  };
  const fillAll = async (mediaKind, skipSlotKeys, avoidIdeas, extra = {}) => {
    var _a3, _b2, _c2, _d2;
    const ideaPool = await poolTexts();
    let cursor;
    const total = { drafted: 0, skipped: 0 };
    const ideaLines = avoidIdeas ? avoidIdeasDirection(avoidIdeas, { maxLines: Math.max(1, 12 - wordAvoid.length) }) : [];
    const g = ideaLines.length ? { prompts: (guidance == null ? void 0 : guidance.prompts) || [], mustAvoid: [...wordAvoid, ...ideaLines] } : guidance;
    const channelRules = deps.spec ? channelRulesFor(await store.listSocialPosts(workspaceId, 2e3), avoidIdeas, extra.problems) : void 0;
    for (let i = 0; i < ((_a3 = deps.maxChunks) != null ? _a3 : 40); i++) {
      const out = await deps.fill(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
        mediaKind,
        sprint: true,
        through: deps.through,
        cursor
      }, skipSlotKeys && skipSlotKeys.length ? { skipSlotKeys } : {}), g ? { guidance: g } : {}), avoidIdeas ? { avoidIdeas } : {}), channelRules ? { channelRules } : {}), extra.freshIdeas ? { freshIdeas: true } : {}), ideaPool ? { ideaPool } : {}), extra.attempt && extra.attempt > 1 ? { attempt: extra.attempt } : {}));
      total.drafted += (_b2 = out.drafted) != null ? _b2 : 0;
      total.skipped += (_c2 = out.skipped) != null ? _c2 : 0;
      const tag = avoidIdeas ? " (re-draft)" : extra.attempt && extra.attempt > 1 ? ` (retry ${extra.attempt})` : "";
      log(`fill ${mediaKind}${tag} chunk ${i + 1}: ${(_d2 = out.drafted) != null ? _d2 : 0} drafted${out.note ? ` (${out.note})` : ""}`);
      if (out.done !== false || typeof out.cursor !== "number" || out.cursor === cursor) break;
      cursor = out.cursor;
    }
    return total;
  };
  if (deps.ideaPool && !finishing) {
    const pool = await poolTexts() || [];
    const slots = deps.ideaSlots ? await deps.ideaSlots() : deps.feedReuse ? (await deps.feedReuse.slots()).map((s) => ({ channels: s.channels, scheduledAt: s.scheduledAt })) : [];
    const rows = ideaPoolCapacity({ pool, posts: await store.listSocialPosts(workspaceId, 2e3), slots, timeZone: deps.timeZone });
    for (const line of ideaCapacityLines(rows)) log(`ideas: ${line}`);
    if (rows.some((r) => r.shortfall > 0)) {
      log(`ideas: pool short of the open slots (month.idea-capacity)`);
      await Promise.resolve((_a2 = deps.onIdeaShortfall) == null ? void 0 : _a2.call(deps, rows)).catch(() => void 0);
    }
  }
  if (deps.imageCapacity) {
    const rows = await deps.imageCapacity().catch((err) => {
      log(`images: capacity check failed (${err instanceof Error ? err.message : "error"})`);
      return [];
    });
    for (const line of imageCapacityLines(rows)) log(`images: ${line}`);
    if (rows.some((r) => r.shortfall > 0)) {
      log(`images: pool short of the open slots (month.image-capacity)`);
      await Promise.resolve((_b = deps.onImageShortfall) == null ? void 0 : _b.call(deps, rows)).catch(() => void 0);
    }
  }
  const coverWaits = /* @__PURE__ */ new Map();
  const placeLaneReuse = async () => {
    var _a3;
    const lr = deps.laneReuse;
    if (!lr) return;
    const planned = await lr.slots().catch((err) => {
      log(`lane reuse: slots failed (${err instanceof Error ? err.message : "error"})`);
      return [];
    });
    const slots = laneSlotsInWindow(planned, deps.now || /* @__PURE__ */ new Date(), deps.through);
    if (planned.length > slots.length) log(`lane reuse: ${planned.length - slots.length} lane slot(s) outside this run's window left for their own run`);
    if (!slots.length) return;
    const posts = await store.listSocialPosts(workspaceId, 2e3);
    const plan = planShortLaneReuse({ slots, posts, timeZone: deps.timeZone, spillDays: lr.spillDays, match: lr.match });
    for (const pick of plan.picks) {
      let copy = String(pick.master.caption || "");
      if (lr.writeCopy) {
        const written = await lr.writeCopy({ channel: pick.channel, master: pick.master }).catch(() => null);
        if (written && written.trim()) copy = written;
      }
      const adapted = adaptFeedCopy(copy, pick.channel, { noEmojiChannels: lr.noEmojiChannels, linkUrl: pick.master.linkUrl || null });
      const input = laneReuseDraft(pick, { caption: adapted.text });
      const made = await lr.createDraft(input).catch((err) => {
        log(`lane reuse ${pick.channel} ${String(input.scheduledAt).slice(0, 10)}: draft failed (${err instanceof Error ? err.message : "error"})`);
        return null;
      });
      if (!made) continue;
      if (pick.mode === "cover" && !input.imageUrls.length) coverWaits.set(pick.groupKey, [...coverWaits.get(pick.groupKey) || [], made.id]);
      log(`lane reuse ${pick.channel} ${String(input.scheduledAt).slice(0, 10)}: ${pick.why} from ${pick.master.id} (${pick.mode === "cover" ? "cover still" : "video"})`);
    }
    for (const l of plan.leftover) log(`lane reuse ${l.channel} ${(_a3 = isoOf2(l.slot.scheduledAt)) == null ? void 0 : _a3.slice(0, 10)}: open (${l.reason})`);
  };
  if (!finishing) {
    await fillAll("video");
    await placeLaneReuse();
  }
  let lastImage = { drafted: 0, skipped: 0 };
  let conformErrors = /* @__PURE__ */ new Map();
  let alreadySized = /* @__PURE__ */ new Set();
  let recycledKeys = [];
  const recycledIds = /* @__PURE__ */ new Set();
  const feedSlots = !finishing && (deps.recycle || deps.feedReuse) ? await (((_c = deps.recycle) == null ? void 0 : _c.slots) || ((_d = deps.feedReuse) == null ? void 0 : _d.slots) || (async () => []))() : [];
  if (deps.recycle && !finishing) {
    const out = await recycleFeedSlots(deps, feedSlots, log);
    recycledKeys = out.slotKeys;
    for (const id of out.ids) recycledIds.add(id);
    log(`recycle: ${recycledIds.size} old image+text post(s) mixed in`);
  }
  if (finishing) {
  } else if (deps.feedReuse) {
    const taken = new Set(recycledKeys);
    const open = deps.recycle && !deps.recycle.slots ? feedSlots : await deps.feedReuse.slots();
    const packs = planFeedPacks(open.filter((s) => !taken.has(feedSlotKey(s))), { maxDaysApart: deps.feedReuse.maxDaysApart });
    const skip5 = packs.flatMap((p) => p.siblings.map(feedSlotKey));
    log(`feed reuse: ${packs.length} pack(s), ${skip5.length} placement(s) reuse a master image`);
    lastImage = await fillAll("image", [...skip5, ...recycledKeys]);
    const out = await reuseFeedPacks(deps, packs, before, log);
    conformErrors = out.conformErrors;
    alreadySized = out.sized;
    if (out.leftover.length) lastImage = await fillAll("image", recycledKeys);
  } else lastImage = await fillAll("image", recycledKeys.length ? recycledKeys : void 0);
  const maxRetry = Math.max(0, Math.min(2, Math.floor((_e = deps.retryRefusedSlots) != null ? _e : 2)));
  for (let r = 0; r < maxRetry && lastImage.skipped > 0; r++) {
    const attempt = r + 2;
    log(`retry ${attempt}: ${lastImage.skipped} refused image slot(s) tried again with other stills`);
    lastImage = await fillAll("image", recycledKeys.length ? recycledKeys : void 0, void 0, { freshIdeas: true, attempt });
    if (!lastImage.drafted) break;
  }
  let all = await store.listSocialPosts(workspaceId, 2e3);
  if (!finishing) {
    const byId = new Map(all.map((p) => [p.id, p]));
    for (const p of all) {
      if (before.has(p.id) || String(p.status) !== "draft" || (p.aiMeta || {}).assetOrigin) continue;
      const m = p.aiMeta || {};
      const masterId = ((_f = m.laneReuse) == null ? void 0 : _f.masterId) || ((_g = m.feedPack) == null ? void 0 : _g.masterId);
      const master = masterId ? byId.get(masterId) : void 0;
      const origin = assetOriginOf(master || p);
      const meta = __spreadValues(__spreadProps(__spreadValues({}, m), { assetOrigin: origin.assetOrigin }), origin.recycledFrom ? { recycledFrom: origin.recycledFrom } : {});
      await store.setSocialPostAiMeta(workspaceId, p.id, meta).catch(() => void 0);
      p.aiMeta = meta;
    }
  }
  const nowMs = (deps.now || /* @__PURE__ */ new Date()).getTime();
  const endMs = Date.parse(`${deps.through}T23:59:59-05:00`);
  const inWindow = (p) => {
    const t = Date.parse(String(isoOf2(p.scheduledAt) || ""));
    return Number.isFinite(t) && t > nowMs && t <= endMs;
  };
  const waiting = new Set(
    deps.includeWaitingDrafts ? all.filter((p) => before.has(p.id) && String(p.status) === "draft" && inWindow(p)).map((p) => p.id) : []
  );
  const byTime = (a, b) => String(isoOf2(a.scheduledAt)).localeCompare(String(isoOf2(b.scheduledAt)));
  const fresh = (finishing ? all.filter((p) => String(p.status) === "draft" && finishing.has(p.id)) : all.filter((p) => String(p.status) === "draft" && (!before.has(p.id) || waiting.has(p.id)))).sort(byTime);
  const pending = new Set(fresh.map((p) => p.id));
  const rendered = /* @__PURE__ */ new Set();
  const reused = /* @__PURE__ */ new Set();
  const videoErrors = /* @__PURE__ */ new Map();
  const queuedIds = /* @__PURE__ */ new Map();
  const queuedGroups = /* @__PURE__ */ new Map();
  const laneOf = (p) => (p.aiMeta || {}).laneReuse ? 1 : 0;
  const renderFor = async (unordered) => {
    if (finishing) return;
    const list = [...unordered].sort((a, b) => laneOf(a) - laneOf(b));
    const priorLive = all.filter((x) => !pending.has(x.id));
    const groupErrors = /* @__PURE__ */ new Map();
    for (const p of list) {
      const outdated = waiting.has(p.id) && socialVideoRenderOutdated({ videoUrl: p.videoUrl, aiMeta: p.aiMeta });
      if (!needsVideo(p) && !outdated || !(deps.renderVideo || deps.enqueueRender)) continue;
      if (monthRepeatOnPlatform(p, priorLive, { timeZone: deps.timeZone }).repeat) continue;
      const group = String((p.aiMeta || {}).videoGroupId || "");
      if (group && rendered.has(group)) {
        reused.add(p.id);
        continue;
      }
      if (group && groupErrors.has(group)) {
        videoErrors.set(p.id, groupErrors.get(group));
        continue;
      }
      if (deps.enqueueRender) {
        const key = group || `post:${p.id}`;
        if (queuedGroups.has(key)) {
          queuedIds.set(p.id, queuedGroups.get(key));
          continue;
        }
        const covers = new Set(group ? coverWaits.get(group) || [] : []);
        const siblings = group ? all.filter((x) => x.id !== p.id && String(x.status) === "draft" && (String((x.aiMeta || {}).videoGroupId || "") === group && !x.videoUrl || covers.has(x.id))) : [];
        const q = await deps.enqueueRender(p, siblings).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "queue failed", jobId: void 0 }));
        if (!q.ok) {
          const error = `Render could not be queued: ${q.error || "queue failed"}`;
          videoErrors.set(p.id, error);
          if (group) groupErrors.set(group, error);
          continue;
        }
        const jobId = q.jobId || "queued";
        queuedGroups.set(key, jobId);
        queuedIds.set(p.id, jobId);
        for (const s of siblings) queuedIds.set(s.id, jobId);
        log(`${p.id} ${p.channel}: render queued (${jobId}${siblings.length ? `, ${siblings.length} sibling(s) take the file` : ""})`);
        continue;
      }
      if (!deps.renderVideo) continue;
      const made = await deps.renderVideo(p.id).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "render failed" }));
      if (!made.ok) {
        const error = made.error || "Make video failed.";
        videoErrors.set(p.id, error);
        if (group) groupErrors.set(group, error);
      } else if (group) rendered.add(group);
    }
  };
  await renderFor(fresh);
  for (const [groupKey, ids] of coverWaits) {
    const jobId = queuedGroups.get(groupKey);
    if (jobId) for (const id of ids) queuedIds.set(id, jobId);
  }
  all = await store.listSocialPosts(workspaceId, 2e3);
  const conform = deps.conformFeedImage || ((_h = deps.feedReuse) == null ? void 0 : _h.conformImage);
  const clampTries = (n) => Math.max(0, Math.min(3, Math.floor(n != null ? n : 0)));
  const maxRepeatRedraft = clampTries(deps.redraftRepeats);
  const maxRemakeRedraft = clampTries(deps.redraftFailedRemakes);
  const maxRedraft = finishing ? 0 : Math.max(maxRepeatRedraft, maxRemakeRedraft);
  const textOnly = new Set((((_i = deps.spec) == null ? void 0 : _i.textOnlyChannels) || []).map((c) => c.toLowerCase()));
  const imageRequired = ((_l = (_k = deps.imageRequiredChannels) != null ? _k : (_j = deps.spec) == null ? void 0 : _j.imageRequiredChannels) != null ? _l : FEED_IMAGE_REQUIRED_CHANNELS).map((c) => c.toLowerCase()).filter((c) => !textOnly.has(c));
  const scheduledNow = [];
  const handled = [...fresh];
  const specProblems = /* @__PURE__ */ new Map();
  const blockedSourcesFor = (p) => {
    const others = [...all.filter((x) => x.id !== p.id && !scheduledNow.some((s) => s.id === x.id)), ...scheduledNow];
    return [...imageSourcesUsedOnChannel(others, { channel: p.channel, at: isoOf2(p.scheduledAt), timeZone: deps.timeZone }).blocked];
  };
  const aiAllowedOn = (p) => deps.spec ? resolveChannelSpec(deps.spec, { channel: p.channel, format: String(p.format || ""), linkUrl: p.linkUrl || null }).media.allowedSources.includes("ai") : void 0;
  const giveRequiredImage = async (p) => {
    var _a3;
    const pack = feedPackOf(p);
    if ((pack == null ? void 0 : pack.id) && store.updateSocialPost) {
      const mate = all.find(
        (x) => {
          var _a4, _b2;
          return x.id !== p.id && ((_a4 = feedPackOf(x)) == null ? void 0 : _a4.id) === pack.id && !x.videoUrl && String(((_b2 = x.imageUrls) == null ? void 0 : _b2[0]) || "").trim() && ["draft", "scheduled"].includes(String(x.status));
        }
      );
      const url = String(((_a3 = mate == null ? void 0 : mate.imageUrls) == null ? void 0 : _a3[0]) || "");
      if (url) {
        const full = await store.getSocialPost(workspaceId, p.id) || p;
        const meta = __spreadProps(__spreadValues({}, withImageProvenance(full.aiMeta, mate.aiMeta, url)), { imageOriginalUrl: String((mate.aiMeta || {}).imageOriginalUrl || url), imageFromPackMaster: mate.id });
        const ok = await store.updateSocialPost(workspaceId, p.id, __spreadProps(__spreadValues({}, full), { imageUrls: [url], aiMeta: meta })).catch(() => false);
        if (ok) return { ok: true, how: `feed pack image from ${mate.id}` };
      }
    }
    if (!deps.ensureImage) return { ok: false, error: "no feed pack image and no image maker is wired." };
    const out = await deps.ensureImage(p, { excludeSources: blockedSourcesFor(p), allowAi: aiAllowedOn(p) }).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "image failed" }));
    return out.ok ? { ok: true, how: "image made for the post" } : { ok: false, error: out.error };
  };
  const processDraft = async (draft, extra = {}) => {
    const row = await processDraftInner(draft, extra);
    const after = await store.getSocialPost(workspaceId, draft.id).catch(() => null) || draft;
    const source = postImageMixSource(after);
    if (source) row.imageSource = source;
    return row;
  };
  const processDraftInner = async (draft, extra = {}) => {
    var _a3;
    let p = await store.getSocialPost(workspaceId, draft.id) || draft;
    const pack = feedPackOf(p);
    const feedReused = (pack == null ? void 0 : pack.role) === "reuse";
    const isReused = reused.has(p.id) || feedReused;
    const isRecycled = recycledIds.has(p.id);
    const row = __spreadValues(__spreadValues(__spreadValues({
      brand,
      channel: p.channel,
      id: p.id,
      scheduledAt: isoOf2(p.scheduledAt),
      slot: true,
      generated: !waiting.has(p.id) && !isRecycled,
      newAsset: !waiting.has(p.id) && !isReused && !isRecycled,
      reused: isReused
    }, isRecycled ? { recycled: true } : {}), (pack == null ? void 0 : pack.id) ? { feedPackId: pack.id } : {}), extra);
    const hold = async (reason, checks) => {
      row.outcome = "held";
      row.reason = `${reason}${row.redraftAttempt ? ` (re-draft ${row.redraftAttempt} of ${maxRedraft})` : ""}`.slice(0, 500);
      row.failedChecks = checks;
      await store.setSocialPostAiMeta(workspaceId, p.id, __spreadProps(__spreadValues({}, p.aiMeta || {}), { monthFillHold: { reason: row.reason, checks, at: (/* @__PURE__ */ new Date()).toISOString() } })).catch(() => void 0);
      return row;
    };
    try {
      if (queuedIds.has(p.id)) {
        const jobId = queuedIds.get(p.id);
        row.outcome = "queued";
        row.reason = `Video render queued (${jobId}); preflight runs when the render is done.`;
        await store.setSocialPostAiMeta(workspaceId, p.id, __spreadProps(__spreadValues({}, p.aiMeta || {}), { renderQueued: { jobId, at: (/* @__PURE__ */ new Date()).toISOString() } })).catch(() => void 0);
        return row;
      }
      if (conformErrors.has(p.id)) return await hold(`The reused image could not be sized for ${p.channel}: ${conformErrors.get(p.id)} Use Refit to platform canvas on the post.`, ["media.channel-aspect"]);
      if (videoErrors.has(p.id)) {
        const error = videoErrors.get(p.id) || "";
        return await hold(`Make video failed: ${error}`, HARD_REMAKE_GUARD.test(error) ? ["video.make", "video.hard-guard"] : ["video.make"]);
      }
      const overWord = rules.length ? await enforceWordRules(deps, p, all, handled, scheduledNow, log) : null;
      if (overWord) return await hold(overWord.reason, ["text.word-frequency"]);
      const swapImage = async (reason) => {
        if (!deps.ensureImage || !isFeedImagePost(p) || isRecycled || feedReused) return false;
        const exclude = [...blockedSourcesFor(p), ...imageSourceKeysOf(p)];
        const out = await deps.ensureImage(p, { excludeSources: exclude, replace: true, reason, allowAi: aiAllowedOn(p) }).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "image failed" }));
        if (!out.ok) {
          log(`${p.id} ${p.channel}: no other image could replace it (${reason}): ${out.error || "none"}`);
          return false;
        }
        const before2 = imageSourceKeysOf(p).join("|");
        all = await store.listSocialPosts(workspaceId, 2e3);
        p = await store.getSocialPost(workspaceId, p.id) || p;
        if (imageSourceKeysOf(p).join("|") === before2) return false;
        alreadySized.delete(p.id);
        log(`${p.id} ${p.channel}: image replaced (${reason})`);
        return true;
      };
      const repeatNow = () => monthRepeatOnPlatform(p, [...all.filter((x) => x.id !== p.id && !pending.has(x.id)), ...scheduledNow], { timeZone: deps.timeZone });
      let repeat = repeatNow();
      if (repeat.repeat && repeat.kind === "asset" && await swapImage("the image is already on this channel")) repeat = repeatNow();
      if (!repeat.repeat && aiAllowedOn(p) === false && String((p.aiMeta || {}).imageSource || "") === "ai" && String(((_a3 = p.imageUrls) == null ? void 0 : _a3[0]) || "").trim()) {
        await swapImage(`no AI images on ${p.channel}: a gallery still or a site screenshot`);
        repeat = repeatNow();
      }
      if (repeat.repeat) return await hold(`Not scheduled: ${repeat.reason}. Each asset and idea goes on a platform once a month.`, [`month.repeat-${repeat.kind}`]);
      const dayRepeat = dayTopicRepeatAcrossChannels(p, [...all.filter((x) => x.id !== p.id && !pending.has(x.id)), ...scheduledNow], { timeZone: deps.timeZone });
      if (dayRepeat.repeat) return await hold(`Not scheduled: ${dayRepeat.reason}. Pick another topic for this slot, or move it to another day.`, [DAY_REPEAT_TOPIC_CHECK]);
      if (missingRequiredImage(p, imageRequired)) {
        const got = await giveRequiredImage(p);
        p = await store.getSocialPost(workspaceId, p.id) || p;
        if (!got.ok || missingRequiredImage(p, imageRequired)) {
          return await hold(`${channelLabel(p.channel)} needs an image or a video, and none could be added: ${got.error || "no image was made."} Add an image (gallery or New image) on the post.`, ["media.required"]);
        }
        log(`${p.id} ${p.channel}: image added (${got.how})`);
      }
      const spec = deps.spec ? resolveChannelSpec(deps.spec, { channel: p.channel, format: String(p.format || ""), linkUrl: p.linkUrl || null }) : null;
      if ((spec == null ? void 0 : spec.media.thumbnailRequired) && String(p.videoUrl || "").trim() && !String((p.aiMeta || {}).thumbnailUrl || "").trim() && deps.makeThumbnail) {
        const th = await deps.makeThumbnail(p).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "thumbnail failed" }));
        p = await store.getSocialPost(workspaceId, p.id) || p;
        if (!th.ok) return await hold(`YouTube needs a thumbnail, and none could be made: ${th.error || "no frame."}`, ["media.thumbnail-required"]);
        log(`${p.id} ${p.channel}: thumbnail attached`);
      }
      if (conform && isFeedImagePost(p) && !alreadySized.has(p.id)) {
        const sized = await conform(p.id).catch((err) => ({ ok: false, error: err instanceof Error ? err.message : "sizing failed", action: void 0 }));
        if (!sized.ok) return await hold(`The image could not be sized for ${p.channel}: ${sized.error || "sizing failed."} Use Refit to platform canvas on the post.`, ["media.channel-aspect"]);
        if (sized.action && sized.action !== "keep") {
          log(`${p.id} ${p.channel}: image sized for the channel (${sized.action})`);
          p = await store.getSocialPost(workspaceId, p.id) || p;
        }
      }
      let selfCheck = null;
      if (spec && store.updateSocialPost) {
        const shaped = shapeCopyToSpec(spec, String(p.caption || ""), { linkUrl: p.linkUrl || null });
        if (shaped.changes.length && shaped.text.trim() && shaped.text !== p.caption) {
          const full = await store.getSocialPost(workspaceId, p.id) || p;
          if (await store.updateSocialPost(workspaceId, p.id, __spreadProps(__spreadValues({}, full), { caption: shaped.text })).catch(() => false)) {
            p = await store.getSocialPost(workspaceId, p.id) || __spreadProps(__spreadValues({}, p), { caption: shaped.text });
            log(`${p.id} ${p.channel}: copy shaped to the spec (${shaped.changes.join(", ")})`);
          }
        }
      }
      if (spec) {
        const others = all.filter((x) => x.id !== p.id && !pending.has(x.id) && LIVE.has(String(x.status || "")));
        selfCheck = await checkAgainstChannelSpec(spec, __spreadProps(__spreadValues({}, p), { caption: String(p.caption || ""), format: String(p.format || "feed"), imageUrls: [...p.imageUrls || []], videoUrl: p.videoUrl || "", linkUrl: p.linkUrl || "", title: p.title || "" }), { posts: [...others, ...scheduledNow] });
        if (!selfCheck.ok) {
          specProblems.set(p.id, specProblemsAsAvoid(selfCheck));
          return await hold(`Did not meet the ${p.channel} spec: ${selfCheck.problems.map((x) => x.message).join(" ")}`, ["spec.self-check", ...new Set(selfCheck.problems.map((x) => x.checkId))]);
        }
      }
      let pf = await store.runSocialPreflight(workspaceId, p.id, { stage: "approve", hooks: deps.hooks ? deps.hooks() : void 0 });
      let record = pf == null ? void 0 : pf.record;
      if (record && record.status !== "passed" && conform && isFeedImagePost(p) && (record.review || []).some((r) => r.checkId === "media.channel-aspect")) {
        const again = await conform(p.id).catch(() => ({ ok: false, action: void 0 }));
        if (again.ok && again.action && again.action !== "keep") {
          log(`${p.id} ${p.channel}: image sized again after a preflight retry (${again.action})`);
          pf = await store.runSocialPreflight(workspaceId, p.id, { stage: "approve", hooks: deps.hooks ? deps.hooks() : void 0 });
          record = pf == null ? void 0 : pf.record;
        }
      }
      if (!record || record.status !== "passed") {
        p = await store.getSocialPost(workspaceId, p.id) || p;
        const failed = record ? (record.review || []).map((r) => r.checkId) : ["preflight.missing"];
        const gaps = specGaps(failed, selfCheck);
        if (gaps.length) {
          row.specGaps = gaps;
          log(`spec gap ${p.id} ${p.channel}: preflight failed ${gaps.join(", ")} after the spec self-check passed`);
        }
        return await hold(preflightHoldReason(record), failed);
      }
      const current = await store.getSocialPost(workspaceId, p.id) || p;
      const extraProblem = deps.approveProblem ? deps.approveProblem(current) : "";
      if (extraProblem) return await hold(extraProblem, ["approve.guard"]);
      const ok = await store.approveSocialPost(workspaceId, p.id, deps.approver || "grok-bot");
      if (!ok) throw new Error("Approve did not change the post.");
      if (deps.handoff) {
        const after = await store.getSocialPost(workspaceId, p.id) || current;
        const sent = await deps.handoff(after);
        if (sent && sent.held) {
          row.outcome = "held";
          row.reason = sent.reason;
          row.failedChecks = ["send-gate"];
          return row;
        }
      }
      row.outcome = "scheduled";
      scheduledNow.push(__spreadProps(__spreadValues({}, current), { status: "scheduled" }));
    } catch (err) {
      row.outcome = "error";
      row.reason = err instanceof Error ? err.message.slice(0, 300) : "failed";
      row.failedChecks = /^Cannot approve/.test(row.reason) ? ["approve.refused"] : [];
    }
    return row;
  };
  const details = [];
  for (const draft of fresh) details.push(await processDraft(draft));
  const triedIdeas = /* @__PURE__ */ new Map();
  const isRepeatHold = (r) => (r.failedChecks || []).some((c) => REPEAT_CHECK.test(c) || c === DAY_REPEAT_TOPIC_CHECK);
  const isRemakeHold = (r) => (r.failedChecks || []).some((c) => REMAKE_FAIL_CHECKS.has(c));
  const isSpecHold = (r) => (r.failedChecks || []).includes("spec.self-check");
  for (let attempt = 1; attempt <= maxRedraft && store.cancelSocialPost; attempt++) {
    const held = details.filter(
      (r) => r.outcome === "held" && !r.recycled && !(r.failedChecks || []).includes("month.redraft-none") && (attempt <= maxRepeatRedraft && (isRepeatHold(r) || isSpecHold(r)) || attempt <= maxRemakeRedraft && isRemakeHold(r))
    );
    if (!held.length) break;
    all = await store.listSocialPosts(workspaceId, 2e3);
    const avoid = {};
    const problems = {};
    const freed = [];
    for (const r of held) {
      const p = all.find((x) => x.id === r.id);
      if (!p || String(p.status) !== "draft") continue;
      const at = isoOf2(p.scheduledAt) || "";
      const slotKey = `${p.channel}|${at}`;
      const tried = triedIdeas.get(slotKey) || [];
      const own = socialIdeaText(p);
      if (own && !tried.includes(own)) tried.push(own);
      triedIdeas.set(slotKey, tried);
      const used = monthIdeasToAvoid(p, [...all.filter((x) => x.id !== p.id && !pending.has(x.id)), ...scheduledNow], { timeZone: deps.timeZone });
      const heldIds = new Set(held.map((h) => h.id));
      const drafted = all.filter((x) => x.id !== p.id && pending.has(x.id) && !heldIds.has(x.id) && x.channel === p.channel && String(x.status) === "draft").map(socialIdeaText).filter(Boolean);
      const sameDay = dayIdeasOnOtherChannels(p, [...all.filter((x) => x.id !== p.id && !pending.has(x.id)), ...scheduledNow], { timeZone: deps.timeZone });
      avoid[p.channel] = [.../* @__PURE__ */ new Set([...avoid[p.channel] || [], ...tried, ...used, ...drafted, ...sameDay])];
      if (specProblems.has(p.id)) problems[p.channel] = [.../* @__PURE__ */ new Set([...problems[p.channel] || [], ...specProblems.get(p.id)])].slice(0, 6);
      await store.setSocialPostAiMeta(workspaceId, p.id, __spreadProps(__spreadValues({}, p.aiMeta || {}), {
        monthFillCancel: { reason: r.reason || "", checks: r.failedChecks || [], attempt, at: (/* @__PURE__ */ new Date()).toISOString(), by: "month-fill", redraft: true }
      })).catch(() => void 0);
      const cancelled = await store.cancelSocialPost(workspaceId, p.id).catch(() => false);
      if (!cancelled) continue;
      freed.push({ row: r, channel: p.channel, at, video: isVideoPost2(p) });
    }
    if (!freed.length) break;
    log(`re-draft ${attempt}: ${freed.length} held repeat(s) freed (${freed.map((f) => `${f.channel} ${f.at.slice(0, 10)}`).join(", ")})`);
    const known = new Set(all.map((p) => p.id));
    const extra = { problems, freshIdeas: true };
    if (freed.some((f) => f.video)) await fillAll("video", void 0, avoid, extra);
    if (freed.some((f) => !f.video)) await fillAll("image", void 0, avoid, extra);
    all = await store.listSocialPosts(workspaceId, 2e3);
    const redrafts = all.filter((p) => !known.has(p.id) && String(p.status) === "draft").sort(byTime);
    for (const p of redrafts) pending.add(p.id);
    handled.push(...redrafts);
    await renderFor(redrafts);
    all = await store.listSocialPosts(workspaceId, 2e3);
    const matched = /* @__PURE__ */ new Set();
    for (const d of redrafts) {
      const at = isoOf2(d.scheduledAt) || "";
      const f = freed.find((x) => !matched.has(x.row) && x.channel === d.channel && Date.parse(x.at) === Date.parse(at)) || freed.find((x) => !matched.has(x.row) && x.channel === d.channel && x.at.slice(0, 10) === at.slice(0, 10));
      const row = await processDraft(d, f ? { redraftOf: f.row.id, redraftAttempt: attempt } : { redraftAttempt: attempt });
      if (f) {
        matched.add(f.row);
        details[details.indexOf(f.row)] = row;
      } else details.push(row);
    }
    for (const f of freed) {
      if (matched.has(f.row)) continue;
      if (!(f.row.failedChecks || []).includes("month.redraft-none")) f.row.failedChecks = [...f.row.failedChecks || [], "month.redraft-none"];
      f.row.reason = `${f.row.reason || ""} Re-draft ${attempt}: no fresh idea was drafted for this slot, so the repeat is cancelled and the slot is open.`.trim().slice(0, 500);
    }
  }
  if (details.length) {
    const touched = details.filter((d) => d.scheduledAt);
    const months = [...new Set(touched.map((d) => new Intl.DateTimeFormat("en-CA", { timeZone: deps.timeZone || "America/New_York", year: "numeric", month: "2-digit" }).format(new Date(String(d.scheduledAt))).slice(0, 7)))];
    const channels = [...new Set(touched.map((d) => String(d.channel).toLowerCase()))];
    const latest = await store.listSocialPosts(workspaceId, 2e3).catch(() => []);
    for (const line of imageSourceMixLines(imageSourceMixRows(latest, { timeZone: deps.timeZone, channels, months }))) log(`image sources: ${line}`);
  }
  return details;
}
async function finishRenderedPosts(deps, postIds) {
  return runMonthFill(__spreadProps(__spreadValues({}, deps), { finishOnly: postIds, enqueueRender: void 0, renderVideo: void 0, laneReuse: void 0, recycle: void 0, feedReuse: void 0, ideaPool: void 0 }));
}

// src/channel-spec.ts
var CHANNEL_SPEC_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
var CHANNEL_SPEC_SHORT_PACE = {
  scriptWords: __spreadValues({}, SHORT_SCRIPT_WORDS),
  targetSeconds: __spreadValues({}, SHORT_TARGET_SECONDS),
  minSeconds: SHORT_MIN_SECONDS,
  maxWordsPerSecond: SHORT_MAX_WORDS_PER_SECOND,
  minSceneSeconds: SHORT_MIN_SCENE_SECONDS,
  speed: 1
};
var VIDEO_FORMATS2 = /* @__PURE__ */ new Set(["short", "reel", "video"]);
var YOUTUBE_THUMBNAIL_MAX_BYTES2 = 2 * 1024 * 1024;
var DEFAULT_NO_EMOJI = ["linkedin", "google_business", "facebook"];
function ch(c) {
  return String(c || "").trim().toLowerCase();
}
function aspectOf(size) {
  if (!size) return null;
  const g = (a, b) => b ? g(b, a % b) : a;
  const d = g(size.width, size.height);
  const w = size.width / d;
  const h = size.height / d;
  return w > 50 || h > 50 ? `${(size.width / size.height).toFixed(2)}:1` : `${w}:${h}`;
}
function resolveChannelSpec(brand, input) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
  const channel = ch(input.channel);
  const rule = SOCIAL_CHANNEL_RULES[channel];
  const format = ch(input.format || "") || (channel === "youtube" || channel === "tiktok" ? "short" : "feed");
  const video = VIDEO_FORMATS2.has(format) || channel === "tiktok" || channel === "youtube";
  const feed = feedReuseRule(channel, { noEmojiChannels: (_a2 = brand.noEmojiChannels) != null ? _a2 : DEFAULT_NO_EMOJI, linkUrl: (_b = input.linkUrl) != null ? _b : null, env: input.env });
  const target = conformTargetFor({ channel, format: video ? format : "feed", kind: video ? "video" : "image", linkUrl: (_c = input.linkUrl) != null ? _c : null, env: input.env });
  const t = target.ok && target.target ? target.target : null;
  const size = t ? { width: t.width, height: t.height, label: t.label } : null;
  const textOnly = (brand.textOnlyChannels || []).map(ch);
  const imageRequired = ((_d = brand.imageRequiredChannels) != null ? _d : FEED_IMAGE_REQUIRED_CHANNELS).map(ch).filter((c) => !textOnly.includes(c));
  const kind = video ? "video" : imageRequired.includes(channel) ? "image" : (rule == null ? void 0 : rule.media) === "video" ? "video" : "none";
  const at = input.at || (/* @__PURE__ */ new Date()).toISOString();
  const probe = { id: "spec:probe", channel, status: "draft", format, scheduledAt: at, caption: "", imageUrls: [], videoUrl: video ? "spec:probe" : "", aiMeta: video ? { needsVideo: true } : {} };
  const posts = input.posts || [];
  const avoidIdeas = posts.length ? monthIdeasToAvoid(probe, posts, { timeZone: brand.timeZone }) : [];
  const avoidAssets = posts.length ? assetsOnChannel(probe, posts, brand.timeZone) : [];
  const noEmoji = ((_e = brand.noEmojiChannels) != null ? _e : DEFAULT_NO_EMOJI).map(ch);
  const maxHashtags = (_g = (_f = brand.maxHashtags) == null ? void 0 : _f[channel]) != null ? _g : feed.maxHashtags;
  return {
    brand: brand.name,
    brandKey: (_h = brand.brandKey) != null ? _h : null,
    channel,
    format,
    media: {
      kind,
      size,
      aspect: aspectOf(size),
      maxWidth: channel === "instagram" && !video ? 1440 : null,
      thumbnailRequired: channel === "youtube" && format !== "short" && format !== "reel",
      thumbnailMaxBytes: channel === "youtube" ? YOUTUBE_THUMBNAIL_MAX_BYTES2 : null,
      // A brand that needs confirmed gallery picks can not use AI scenes (image.gallery-confirmed).
      // PLAT-836: a brand that counts recorded AI images as confirmed (confirmAiImages) keeps ai.
      allowedSources: (((_i = brand.imageSources) == null ? void 0 : _i.length) ? [...brand.imageSources] : ["gallery", "screenshots"]).filter((x) => !(brand.requireGalleryConfirmed && !brand.confirmAiImages && x === "ai")),
      bannedSources: brand.bannedSources || [],
      publicHttps: true,
      captionBand: Boolean(brand.requireImageCaption),
      framedStills: Boolean(brand.requireFramedStills) || channel === "instagram",
      galleryConfirmed: Boolean(brand.requireGalleryConfirmed),
      currentUiOnly: Boolean(brand.currentUi),
      matchCaption: true,
      ownVideoFile: true,
      maxShakePx: VIDEO_SHAKE_MAX_PX,
      afVideoStandard: true
    },
    text: {
      maxChars: channel === "youtube" ? (_j = rule == null ? void 0 : rule.captionMax) != null ? _j : 5e3 : feed.maxChars,
      titleMax: channel === "youtube" ? (_k = rule == null ? void 0 : rule.titleMax) != null ? _k : 70 : null,
      titleRequired: channel === "youtube",
      descriptionRequired: channel === "youtube",
      maxHashtags,
      hashtagsOnce: true,
      oneHashtagBlock: true,
      emoji: !noEmoji.includes(channel),
      link: feed.link,
      utmRequired: Boolean(brand.requireUtm),
      bannedWords: [...brand.bannedWords || []],
      brandWords: (brand.wordRules || []).map((r) => ({ word: r.word, maxPerPost: 1, maxShare: r.maxShare, prompt: r.prompt, avoid: [...r.avoid || []] })),
      marketingBan: (_l = brand.marketingBan) != null ? _l : null,
      brandKey: (_m = brand.brandKey) != null ? _m : null,
      otherBrands: brand.brandOtherBrands || [],
      productFacts: [...brand.productFacts || []],
      comingSoon: (brand.comingSoonClaims || []).map((c) => c.feature).filter(Boolean),
      notOffered: [...brand.notOffered || []],
      keepBodyOnFix: true
    },
    voice: { voiceIds: [CHANNEL_SPEC_VOICE_ID, ...(brand.voiceIds || []).filter((v) => v && v !== CHANNEL_SPEC_VOICE_ID)], renderVersion: SOCIAL_VIDEO_RENDER_VERSION, shortPace: CHANNEL_SPEC_SHORT_PACE },
    repetition: {
      avoidIdeas,
      avoidAssets,
      ideaWindow: "month",
      videoAllTime: true,
      recycleMinDays: RECYCLE_MIN_DAYS,
      onePerChannelPerDay: true,
      timeZone: brand.timeZone || "America/New_York"
    },
    publish: { allowed: !brand.allowedChannels || brand.allowedChannels.map(ch).includes(channel), proofRequired: true, noDuplicate: true },
    preflightBrand: brand
  };
}
function assetsOnChannel(probe, posts, timeZone) {
  var _a2;
  const out = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (ch(p.channel) !== probe.channel) continue;
    const url = String(p.videoUrl || ((_a2 = p.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
    if (!url) continue;
    const r = monthRepeatOnPlatform(__spreadProps(__spreadValues({}, probe), { imageUrls: p.imageUrls, videoUrl: p.videoUrl || probe.videoUrl, aiMeta: p.aiMeta }), [p], { timeZone });
    if (r.repeat && r.kind === "asset") out.add(String((p.aiMeta || {}).imageOriginalUrl || url));
  }
  return [...out];
}
function channelSpecPrompt(spec, opts = {}) {
  var _a2;
  const label = spec.channel === "linkedin" ? "LinkedIn" : spec.channel === "tiktok" ? "TikTok" : spec.channel === "youtube" ? "YouTube" : spec.channel === "google_business" ? "Google Business" : spec.channel.charAt(0).toUpperCase() + spec.channel.slice(1);
  const t = spec.text;
  const m = spec.media;
  const mustSay = [
    `${label} rules (hard requirements): at most ${t.maxChars} characters${t.titleMax ? `, a title of at most ${t.titleMax} characters` : ""}.`,
    t.maxHashtags ? `At most ${t.maxHashtags} hashtags, each once, in one block at the end.` : "No hashtags.",
    t.emoji ? "Emoji allowed, sparingly." : "No emoji.",
    t.link === "bio" ? 'Links do not click here: say "link in bio", no URL in the copy.' : t.link === "button" ? "The link goes on the button, not in the copy." : "One link, in the copy."
  ];
  if (m.kind === "image") mustSay.push(`${label} needs an image${m.size ? ` at exactly ${m.size.width}x${m.size.height}` : ""}: describe a picture that shows what the caption says.`);
  if (m.kind === "video") mustSay.push(`A ${m.size ? `${m.size.width}x${m.size.height} ` : ""}video, voiced by Rob-HSKRG only.`);
  if (m.kind === "video" && !(m.size && m.size.width > m.size.height)) {
    const p = spec.voice.shortPace;
    mustSay.push(`Shorts: a ${p.scriptWords.min} to ${p.scriptWords.max} word voiceover (${p.targetSeconds.min} to ${p.targetSeconds.max} s at natural voice speed, never sped up), scenes planned to fill the time, each on screen ${p.minSceneSeconds} s or more.`);
  }
  if (m.kind !== "video" && !m.allowedSources.includes("ai")) mustSay.push(`${label} images: ${imageSourceWords(m.allowedSources)} only, never an AI-made picture.`);
  if (m.thumbnailRequired) mustSay.push("A custom 16:9 thumbnail (1280x720, 2 MB or less) is attached.");
  if (t.productFacts.length) mustSay.push(`Only claim these product facts: ${t.productFacts.slice(0, 8).join("; ")}.`);
  for (const w of t.brandWords) mustSay.push(w.prompt);
  const mustAvoid = [
    ...t.bannedWords.map((w) => `"${w}"`),
    ...t.brandWords.flatMap((w) => w.avoid.map((a) => `"${a}"`)),
    ...t.comingSoon.map((c) => `Promoting "${c}" (not offered yet)`),
    ...t.notOffered.map((c) => `Claiming ${c} (not offered)`),
    ...m.bannedSources.map((b) => b.reason)
  ];
  const words2 = mustAvoid.length ? [`Never use or claim: ${mustAvoid.join(", ")}`] : [];
  const ideas = spec.repetition.avoidIdeas.slice(0, (_a2 = opts.maxIdeas) != null ? _a2 : 12);
  if (ideas.length) words2.push(`Ideas already used on ${label}, write about a different idea: ${ideas.join(" | ")}`);
  return { mustSay: compactDirectionLines(mustSay), mustAvoid: compactDirectionLines(words2) };
}
function imageSourceWords(sources) {
  const words2 = sources.filter((x) => x !== "ai").map((x) => x === "gallery" ? "a gallery still" : "a site screenshot");
  return words2.length ? words2.join(" or ") : "no image";
}
function specAllowsAiImages(spec) {
  return spec.media.allowedSources.includes("ai");
}
function compactDirectionLines(lines, maxChars = 390) {
  const out = [];
  for (const raw of lines) {
    const line = raw.trim().slice(0, maxChars);
    if (!line) continue;
    const last = out[out.length - 1];
    if (last && last.length + 1 + line.length <= maxChars) out[out.length - 1] = `${last} ${line}`;
    else out.push(line);
  }
  return out;
}
async function checkAgainstChannelSpec(spec, post, opts = {}) {
  var _a2, _b;
  const problems = [];
  const add = (checkId, message) => problems.push({ checkId, field: PREFLIGHT_SPEC_FIELDS[checkId] || MONTH_FILL_SPEC_FIELDS[checkId] || "spec", message });
  const meta = post.aiMeta || {};
  const image = String(((_a2 = post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
  const video = String(post.videoUrl || "").trim();
  const needsVideo2 = meta.needsVideo === true || meta.videoPending === true;
  if (spec.media.kind === "image" && !image && !video) add("media.required", `${spec.channel} needs an image or a video.`);
  if (spec.media.kind === "video" && !video && !needsVideo2) add("media.required", `${spec.channel} needs a video.`);
  if (spec.media.thumbnailRequired && video && !(typeof meta.thumbnailUrl === "string" && meta.thumbnailUrl.trim())) add("media.thumbnail-required", "YouTube needs a thumbnail.");
  for (const url of [image, video].filter(Boolean)) {
    if (!/^https:\/\//i.test(url) || /^https:\/\/(localhost|127\.|0\.0\.0\.0)/i.test(url)) add("media.public-path", `Media must be a public https URL: ${url.slice(0, 120)}.`);
  }
  if (image && opts.imageSize && spec.media.size) {
    const problem = strictSizeProblem(opts.imageSize, __spreadValues({}, spec.media.size));
    if (problem) add("media.channel-aspect", problem);
  }
  if (image && opts.imageSize && spec.media.maxWidth && opts.imageSize.width > spec.media.maxWidth) add("media.channel-aspect", `${spec.channel} image is ${opts.imageSize.width}px wide; the maximum is ${spec.media.maxWidth}px.`);
  const sourceText = [image, String(meta.imageSourceUrl || ""), String(meta.imageOriginalUrl || ""), String(meta.imageAlt || "")].join("\n");
  for (const b of spec.media.bannedSources) if (b.pattern.test(sourceText)) add("media.allowed-source", b.reason);
  if (image && meta.imageSource === "ai" && !spec.media.allowedSources.includes("ai")) add("media.allowed-source", `${spec.brand} posts do not use AI images on ${spec.channel}; use a gallery still or a site screenshot.`);
  const voice = String(meta.videoVoice || "").trim();
  if (video && voice && voice !== "platform:elevenlabs" && !spec.voice.voiceIds.includes(voice) && /^[A-Za-z0-9]{16,}$/.test(voice)) add("video.voice", "Only the Rob-HSKRG voice is allowed.");
  if ((video || needsVideo2) && spec.media.kind === "video" && socialPostIsShort(post)) {
    const script = voiceoverScriptOf(meta);
    const gate = script ? shortScriptGate(script) : null;
    if (gate && !gate.ok) add("video.min-duration", gate.problems.join(" "));
  }
  const text = `${post.caption || ""}
${post.title || ""}`;
  for (const w of spec.text.brandWords) {
    const hits = text.toLowerCase().split(w.word.toLowerCase()).length - 1;
    if (hits > 1 && wordUsed(text, w.word)) add("text.word-frequency", `"${w.word}" is used ${hits} times; at most once a post.`);
    for (const a of w.avoid) if (wordUsed(text, a)) add("text.word-frequency", `"${a}" is not allowed (${w.prompt}).`);
  }
  for (const n of spec.text.notOffered) if (n && text.toLowerCase().includes(n.toLowerCase())) add("claims.product-facts", `Claims "${n}", which is not offered.`);
  if ((_b = opts.posts) == null ? void 0 : _b.length) {
    const r = monthRepeatOnPlatform(__spreadProps(__spreadValues({}, post), { status: "draft" }), opts.posts.filter((p) => p.id !== post.id), { timeZone: spec.repetition.timeZone });
    if (r.repeat) add(`month.repeat-${r.kind}`, r.reason);
  }
  const kind = socialPreflightKind(post, "approve", spec.preflightBrand);
  const run = await runPreflight(socialPreflightRegistry(), { post, stage: "approve", brand: __spreadProps(__spreadValues({}, spec.preflightBrand), { requireImageVision: false }), siblings: opts.siblings, facts: opts.facts }, { kind, channel: spec.channel });
  for (const f of run.failures) if (!problems.some((p) => p.checkId === f.checkId)) add(f.checkId, f.reason);
  return { ok: problems.length === 0, problems };
}
function shapeCopyToSpec(spec, text, opts = {}) {
  var _a2;
  if (spec.media.kind === "video" || spec.channel === "youtube" || spec.channel === "tiktok") return { text, changes: [] };
  const noEmoji = spec.text.emoji ? [] : [spec.channel];
  const out = adaptFeedCopy(text, spec.channel, { noEmojiChannels: noEmoji, linkUrl: (_a2 = opts.linkUrl) != null ? _a2 : null });
  return { text: out.text, changes: out.changes };
}
function specProblemsAsAvoid(check) {
  return check.problems.map((p) => `Previous try failed ${p.checkId}: ${p.message}`.slice(0, 240));
}
var PREFLIGHT_SPEC_FIELDS = {
  "channel.allowed-for-brand": "publish.allowed",
  "post.channel-policy": "media.kind, media.thumbnailRequired, text.maxChars, text.titleRequired, text.descriptionRequired",
  "text.youtube-title-length": "text.titleMax",
  "link.valid-utm": "text.link, text.utmRequired",
  "text.marketing-ban": "text.marketingBan",
  "text.brand-fit": "text.brandKey, text.otherBrands",
  "schedule.one-per-channel-per-day": "repetition.onePerChannelPerDay",
  "media.public-path": "media.publicHttps",
  "media.public-fetch": "media.publicHttps",
  "image.required-for-feed": "media.kind",
  "preflight.target-matches-post": "media.kind",
  "video.not-shared-same-channel": "media.ownVideoFile",
  "video.render-version": "voice.renderVersion",
  "video.shake": "media.maxShakePx",
  "image.caption-required": "media.captionBand",
  "image.framed-still": "media.framedStills",
  "image.gallery-confirmed": "media.galleryConfirmed",
  "image.instagram-framing": "media.framedStills",
  "media.channel-aspect": "media.size, media.aspect, media.maxWidth",
  "media.youtube-thumbnail-size": "media.thumbnailMaxBytes",
  "publish.platform-id": "publish.proofRequired",
  "publish.no-duplicate": "publish.noDuplicate",
  "post.code-fix-keeps-body": "text.keepBodyOnFix",
  "text.hashtag-duplicates": "text.maxHashtags, text.hashtagsOnce, text.oneHashtagBlock",
  "text.banned-words": "text.bannedWords",
  "text.emoji-policy": "text.emoji",
  "claims.product-facts": "text.productFacts, text.comingSoon, text.notOffered",
  "image.current-ui": "media.currentUiOnly, media.allowedSources",
  "image.matches-caption": "media.matchCaption",
  "video.min-duration": "voice.shortPace.minSeconds, voice.shortPace.scriptWords",
  "video.voice-pace": "voice.shortPace.maxWordsPerSecond, voice.shortPace.speed",
  "video.scene-readable": "voice.shortPace.minSceneSeconds",
  "video.af-resolution": "media.size, media.afVideoStandard",
  "video.af-captions-safe": "media.afVideoStandard",
  "video.af-features": "media.afVideoStandard",
  "video.af-crop-upscale": "media.afVideoStandard",
  "video.af-av-sync": "media.afVideoStandard"
};
var MONTH_FILL_SPEC_FIELDS = {
  "month.repeat-idea": "repetition.avoidIdeas",
  "month.repeat-asset": "repetition.avoidAssets",
  "month.repeat-content": "repetition.avoidIdeas",
  "day.repeat-topic": "repetition.avoidIdeas",
  "text.word-frequency": "text.brandWords",
  "media.required": "media.kind",
  "media.thumbnail-required": "media.thumbnailRequired",
  "media.allowed-source": "media.allowedSources, media.bannedSources",
  "video.voice": "voice.voiceIds",
  "video.hard-guard": "media.bannedSources, voice.voiceIds"
};
function channelSpecHasField(spec, path) {
  return path.split(",").map((s) => s.trim()).filter(Boolean).every((p) => {
    let cur = spec;
    for (const k of p.split(".")) {
      if (!cur || typeof cur !== "object" || !(k in cur)) return false;
      cur = cur[k];
    }
    return true;
  });
}
function specGaps(failedChecks, selfCheck) {
  if (!selfCheck || !selfCheck.ok) return [];
  return failedChecks.filter((c) => c && c !== "preflight.missing");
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
async function preflightSocialPost(opts) {
  var _a2;
  const base = {
    post: opts.post,
    stage: opts.stage,
    brand: opts.brand,
    siblings: opts.siblings,
    facts: opts.facts,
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
      const facts = r.facts ? __spreadValues(__spreadValues({}, gathered || {}), r.facts) : gathered;
      return { input: __spreadProps(__spreadValues({}, ctx.input), { post: r.post, facts }), unsupported: unsupported.length ? unsupported : void 0 };
    }
  });
  const record = out.record;
  const changed = JSON.stringify(out.input.post) !== JSON.stringify(opts.post);
  if (record.status === "needs_review" && opts.notify) await announceNeedsReview(record, out.input.post, opts.notify);
  else if (record.status === "passed" && opts.notify) {
    const prev = readPreflightRecord((_a2 = opts.post.aiMeta) == null ? void 0 : _a2.preflight);
    if ((prev == null ? void 0 : prev.status) === "needs_review") await announce(opts.notify, out.input.post, { event: "passed", checkIds: prev.review.map((r) => r.checkId), body: "Preflight passed.", reason: "Passed preflight after a change." });
  }
  return { record, post: out.input.post, changed };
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
  var _a2;
  const registry2 = createPreflightRegistry([publishPlatformIdCheck]);
  const input = { post: opts.post, stage: "publish", facts: { publishProof: { ok: false, reason: opts.reason } } };
  const out = await runPreflightWithRetries({
    registry: registry2,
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
  const proof = ((_a2 = out.input.facts) == null ? void 0 : _a2.publishProof) || { ok: false, reason: opts.reason };
  if (out.record.status === "needs_review" && opts.notify) await announceNeedsReview(out.record, out.input.post, opts.notify);
  return { record: out.record, post: out.input.post, changed: JSON.stringify(out.input.post) !== JSON.stringify(opts.post), proof };
}

export {
  socialFixFieldFor,
  socialHoldReason,
  prePublishCheck,
  socialPrePublishHold,
  readSocialPrePublishHold,
  youtubeTitleCount,
  captionTitleLine,
  withCaptionTitleLine,
  YOUTUBE_PLATFORM_TITLE_MAX,
  youtubeCaptionTitleProblem,
  YOUTUBE_THUMBNAIL_MAX_BYTES,
  thumbnailContentType,
  fitYouTubeThumbnail,
  YOUTUBE_THUMBNAIL_MIN_WIDTH,
  remediateYouTubeThumbnail,
  youtubeThumbnailForUpload,
  FLEET_BRAND_FIT,
  fleetBrandKeyOf,
  findOffBrandTerms,
  dropOffBrandSentences,
  UNSPLASH_NOT_CONFIGURED,
  unsplashOrientation,
  unsplashImageSpec,
  unsplashUtm,
  unsplashSearchUrl,
  unsplashCropUrl,
  mapUnsplashResults,
  unsplashPhotoUrl,
  pickedUnsplashPhoto,
  unsplashErrorMessage,
  readImageCredit,
  withPhotoCredit,
  unsplashSearch,
  unsplashPick,
  DEFAULT_NO_EMOJI_CHANNELS,
  hashtagsIn,
  hashtagDuplicates,
  dedupeHashtags,
  hashtagDuplicatesCheck,
  findBannedWords,
  dropSentencesWith,
  bannedWordsCheck,
  findEmoji,
  stripEmoji,
  noEmojiChannelsOf,
  emojiPolicyCheck,
  findComingSoonClaims,
  productFactsCheck,
  retiredUiMatch,
  currentUiCheck,
  imageMatchesCaptionCheck,
  CONTENT_PREFLIGHT_CHECKS,
  truncateAtWord,
  youtubeTitleFromCaption,
  socialCodeFixBodyProblem,
  stripHashtags,
  dropBannedSentences,
  nextFreeDay,
  postScriptWords,
  revoiceRefusal,
  socialDirectiveSupport,
  formatMediaMisfit,
  applySocialDirectives,
  stampedVideoTiming,
  socialPostIsShort,
  REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND,
  minDurationCheck,
  voicePaceCheck,
  sceneReadableCheck,
  PACE_PREFLIGHT_CHECKS,
  afVideoStandardScope,
  afResolutionCheck,
  afCaptionsSafeCheck,
  afFeaturesCheck,
  afCropUpscaleCheck,
  afAvSyncCheck,
  AF_VIDEO_PREFLIGHT_CHECKS,
  FEED_IMAGE_REQUIRED_CHANNELS,
  socialDeclaredMediaKind,
  socialPreflightKind,
  channelPolicyCheck,
  youtubeTitleCheck,
  linkUtmCheck,
  marketingBanCheck,
  channelAllowedCheck,
  onePerDayCheck,
  isUnapprovedVideoUrl,
  publicPathCheck,
  isMediaContentType,
  publicFetchCheck,
  imageRequiredForFeedCheck,
  targetMatchesPostCheck,
  sharedVideoCheck,
  shakeCheck,
  renderVersionCheck,
  captionRequiredCheck,
  framedStillCheck,
  aiImageRecorded,
  galleryConfirmedCheck,
  channelAspectCheck,
  thumbnailSizeCheck,
  brandFitCheck,
  instagramFramingCheck,
  publishPlatformIdCheck,
  publishNoDuplicateCheck,
  republishNoDuplicateRefusal,
  codeFixKeepsBodyCheck,
  gbpHashtagReason,
  SOCIAL_PREFLIGHT_CHECKS,
  socialPreflightRegistry,
  IMAGE_PROVENANCE_META,
  imageProvenanceOf,
  withImageProvenance,
  FEED_REUSE_CHANNELS,
  feedReuseRule,
  adaptFeedCopy,
  feedSlotKey,
  planFeedPacks,
  expectedFeedPreflight,
  CHANNEL_SPEC_VOICE_ID,
  CHANNEL_SPEC_SHORT_PACE,
  resolveChannelSpec,
  channelSpecPrompt,
  specAllowsAiImages,
  compactDirectionLines,
  checkAgainstChannelSpec,
  shapeCopyToSpec,
  specProblemsAsAvoid,
  PREFLIGHT_SPEC_FIELDS,
  MONTH_FILL_SPEC_FIELDS,
  channelSpecHasField,
  specGaps,
  cleanIdeaText,
  ideaKey,
  buildIdeaPool,
  planIdeasForSlots,
  ideaPoolCapacity,
  ideaCapacityLines,
  ideaCapacityPreflightEvent,
  IMAGE_MIX_SOURCES,
  DEFAULT_IMAGE_MIX_MAX_SHARE,
  DEFAULT_IMAGE_MIX_WEIGHTS,
  imageMixRuleFor,
  mixSourceOfPool,
  imageMixSourceOf,
  postImageMixSource,
  emptyMixCounts,
  channelImageSourceMix,
  imageSourceOrder,
  forbiddenMixSourcesForSpec,
  imageMixCandidates,
  mixCountsLine,
  imageSourceMixRows,
  imageSourceMixLines,
  poolWords,
  GENERIC_POOL_WORDS,
  poolContentWords,
  poolImageFromGallery,
  poolImageFromSite,
  recycledPoolImages,
  unsplashQueryForPost,
  isGenericImageQuery,
  poolImagesFromUnsplash,
  unsplashPoolSearch,
  buildImagePool,
  channelCanvas,
  poolAspectFit,
  poolRelevance,
  poolStem,
  RELEVANCE_FLOOR_SOURCES,
  poolRelevanceProblem,
  rankImagePool,
  poolImageMeta,
  planImagesForSlots,
  imagePoolCapacity,
  imageCapacityLines,
  imageCapacityPreflightEvent,
  LANE_REUSE_RULES,
  laneDayKey,
  laneWeekKey,
  planShortLaneReuse,
  laneFormat,
  laneSlotsInWindow,
  laneReuseDraft,
  cadenceLaneMakerProblems,
  attachLaneReuseCovers,
  GBP_PROFILE_VIDEO_MAX_ATTEMPTS,
  gbpProfileVideosDue,
  runGbpProfileVideos,
  socialAssetKey,
  imageSourceKey,
  imageSourceKeysOf,
  imageSourcesUsedOnChannel,
  rankStillsForChannel,
  socialContentHash,
  socialIdeaKey,
  socialIdeaText,
  monthIdeasToAvoid,
  pickTopicAvoiding,
  freshIdeaPool,
  avoidIdeasDirection,
  RECYCLE_MIN_DAYS,
  RECYCLE_MAX_SHARE,
  isVideoPost2 as isVideoPost,
  monthRepeatOnPlatform,
  dayIdeasOnOtherChannels,
  DAY_REPEAT_TOPIC_CHECK,
  dayTopicRepeatAcrossChannels,
  postEngagement,
  RECYCLE_WINDOW_DAYS,
  assetOriginOf,
  recycleEligibility,
  assetOriginCounts,
  planAssetOriginCounts,
  assetOriginLine,
  planRecycle,
  summarizeMonthFill,
  renderMonthFill,
  monthPlanRows,
  renderMonthFillPreflightPlan,
  wordUsed,
  monthWordAllowance,
  monthWordBudget,
  renderMonthWordBudget,
  preflightHoldReason,
  HARD_REMAKE_GUARD,
  runMonthFill,
  finishRenderedPosts,
  socialPreflightCheckSet,
  socialPreflightFingerprint,
  setPreflightCardSink,
  preflightCardSink,
  preflightSocialPost,
  announceNeedsReview,
  announcePreflightOverride,
  socialPreflightRecordOf,
  socialPreflightGate,
  withPreflightRecord,
  flagUnverifiedPublish
};
