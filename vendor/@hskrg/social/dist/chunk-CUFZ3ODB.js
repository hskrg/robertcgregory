import {
  VIDEO_SHAKE_MAX_PX,
  videoShakeMessage
} from "./chunk-ZNYEEUKC.js";
import {
  CONTENT_PREFLIGHT_CHECKS,
  DEFAULT_NO_EMOJI_CHANNELS,
  FLEET_BRAND_FIT,
  IMAGE_OVERLAY_MESSAGE,
  PACE_PREFLIGHT_CHECKS,
  REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND,
  SEO_PREFLIGHT_CHECKS,
  SHORT_SCRIPT_WORDS,
  SOCIAL_HASHTAGS_MAX,
  addShortsTag,
  bulletsOnLines,
  capHashtags,
  chapterBlockFor,
  countScriptWords,
  dedupeHashtags,
  dedupeLinks,
  dropOffBrandSentences,
  dropSentencesWith,
  fillSlotKey,
  findBannedHashtags,
  findBannedPhrases,
  findBannedWords,
  findComingSoonClaims,
  findCompoundHashtags,
  findEmoji,
  findOffBrandTerms,
  gbpHashtagMessage,
  gbpSendText,
  hasChapterLines,
  hashtagRangeFor,
  hashtagsIn,
  isTextImagePost,
  kitViewerLinesOf,
  postBrandCapabilities,
  primaryKeywordsIn,
  removeHashtags,
  rewriteCatalogCopy,
  socialChannelDayClash,
  socialChannelDaysTaken,
  socialPostIsShort,
  socialPostPaceBand,
  socialPostScriptWordTarget,
  socialSlotDayKey,
  stampedVideoTiming,
  storedContentType,
  storedPostKeywords,
  stripEmoji,
  stripGbpHashtags,
  videoSecondsOf,
  voicePaceVerdict,
  voiceoverScriptOf,
  withStoredPostKeywords,
  withWriterHook
} from "./chunk-H4H2ET7G.js";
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
  appendPreflightCauseAttempts,
  checkAvSync,
  checkCaptionsSafeZone,
  checkCropUpscale,
  checkFeaturesDelivered,
  checkOutputResolution,
  conformTargetFor,
  createPreflightRegistry,
  creativePresetFor,
  galleryPickConfirmed,
  gbp4x3Enabled,
  imageCaptionCheck,
  imageFramedStillCheck,
  imageGalleryConfirmedCheck,
  imageSizeFromBytes,
  preflightGate,
  preflightHash,
  readPreflightRecord,
  renderPreflightMarkdown,
  runPreflightWithRetries,
  socialChannelOf,
  validateSocialPost,
  withSocialUtm,
  youtubeTitleBlocked
} from "./chunk-VWYTJOEE.js";
import {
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
  const ch = channelKey(channel);
  const noEmoji = ((_a2 = opts.noEmojiChannels) != null ? _a2 : DEFAULT_NO_EMOJI_CHANNELS).map(channelKey);
  const known = SOCIAL_CHANNEL_RULES[ch];
  const target = known ? conformTargetFor({ channel: ch, format: "feed", kind: "image", linkUrl: (_b = opts.linkUrl) != null ? _b : null, env: opts.env }) : null;
  const size = target && target.ok && target.target ? { width: target.target.width, height: target.target.height, label: target.target.label } : null;
  return {
    channel: ch,
    label: (known == null ? void 0 : known.label) || (ch === "x" || ch === "twitter" ? "X" : ch),
    emoji: !noEmoji.includes(ch),
    maxHashtags: (_c = MAX_TAGS[ch]) != null ? _c : SOCIAL_HASHTAGS_MAX,
    maxChars: ch === "x" || ch === "twitter" ? X_MAX_CHARS : (_d = known == null ? void 0 : known.captionMax) != null ? _d : 2200,
    link: LINK_MODE[ch] || "inline",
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
    const ch = channelKey(s.channels[0]);
    const day = dayNumber(dayOf(s));
    const shareable = allowed.has(ch);
    let best = null;
    let bestGap = Infinity;
    if (shareable) {
      for (const g of groups) {
        if (!g.shareable || g.channels.has(ch)) continue;
        if (s.week && g.week && s.week !== g.week) continue;
        const gap = Math.abs(day - g.day);
        if (!(gap <= maxDays) || gap >= bestGap) continue;
        best = g;
        bestGap = gap;
      }
    }
    if (best) {
      best.members.push(s);
      best.channels.add(ch);
    } else groups.push({ day, week: s.week, members: [s], channels: /* @__PURE__ */ new Set([ch]), shareable });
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

// src/preflight/apply.ts
async function withResearchedContentType(post, research) {
  const stored = storedPostKeywords(post.aiMeta);
  if (!stored || storedContentType(post.aiMeta) || !research) return null;
  const kw = await research(post).catch(() => null);
  if (!(kw == null ? void 0 : kw.contentType)) return null;
  return __spreadProps(__spreadValues({}, post), { aiMeta: withStoredPostKeywords(post.aiMeta, __spreadProps(__spreadValues({}, stored), { contentType: kw.contentType })) });
}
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
  const ch = socialChannelOf(channel) || channel;
  const rule = SOCIAL_CHANNEL_RULES[ch];
  const label = (rule == null ? void 0 : rule.label) || channel;
  const b = String(before || "");
  const a = String(after || "");
  const tags = (t) => new Set((stripHashtagsOff(t).match(/[#＃][\p{L}\p{N}_]+/gu) || []).map((x) => x.slice(1).toLowerCase()));
  const overMax = Boolean((rule == null ? void 0 : rule.captionMax) && b.length > rule.captionMax);
  if (ch !== "google_business" && !opts.allowSentenceDrops && !overMax) {
    const kept = tags(a);
    const dropped = [...tags(b)].filter((t) => !kept.has(t));
    if (dropped.length) return `The code fix dropped hashtags ${dropped.map((t) => `#${t}`).join(" ")}, and ${label} allows hashtags.`;
  }
  if (a.length >= b.length || opts.allowSentenceDrops) return null;
  const base = ch === "google_business" ? stripHashtags(b) : b;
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
  const ch = socialChannelOf(post.channel) || post.channel;
  const rows = siblings.map((s) => __spreadProps(__spreadValues({}, s), { channel: socialChannelOf(s.channel) || s.channel }));
  const taken = socialChannelDaysTaken(rows, { id: post.id, channel: ch }, { timeZone });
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
function revoiceWordBand(d, post, brand) {
  if (d.set.wordBand !== "pace") return { min: SHORT_SCRIPT_WORDS.min, max: SHORT_SCRIPT_WORDS.max };
  const t = socialPostScriptWordTarget(post, brand);
  return { min: t.min, max: t.max, targetWps: t.targetWps, source: t.band.source };
}
function postPaceVerdict(input) {
  var _a2, _b, _c;
  const t = (_b = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming) != null ? _b : stampedVideoTiming(input.post);
  if (!t) return null;
  return voicePaceVerdict({ words: t.words, spokenSec: (_c = t.voiceoverSec) != null ? _c : t.durationSec, hookWords: t.hookWords, hookSec: t.hookSec, bodyWords: t.bodyWords, bodySec: t.bodySec, spoken: t.spoken }, socialPostPaceBand(input.post, input.brand));
}
function revoiceRefusal(d, post, brand, facts) {
  if (d.kind !== "video" || d.set.revoice !== "script-out-of-band") return null;
  if (d.set.wordBand === "pace") {
    const v = postPaceVerdict({ post, brand, facts });
    if (v && v.miss === "slow" && !v.unmeasured) return null;
  }
  const words2 = postScriptWords(post);
  const band = revoiceWordBand(d, post, brand);
  if (!words2 || words2 < band.min || words2 > band.max) return null;
  return {
    directive: d,
    reason: `The script is ${words2} words, inside ${band.min} to ${band.max}${band.source ? ` (the ${band.source} word target)` : ""}, so the words are not the problem: no rewrite and no new voice call.`,
    blocker: "source-material"
  };
}
function paceRetimeRefusal(d, input) {
  if (d.kind !== "video" || d.set.paceMiss !== "fast") return null;
  const v = postPaceVerdict(input);
  if (!v || v.miss !== "slow") return null;
  return {
    directive: d,
    reason: `The voice is too slow (${v.measured} words a second, under ${v.band.min}); re-timing with wider pauses would slow it more. The rewrite step writes the script to the band instead.`,
    blocker: "source-material"
  };
}
function socialDirectiveSupport(d, hooks = {}, post, input) {
  var _a2;
  const s = d.set;
  if (post) {
    const refused = revoiceRefusal(d, post, input == null ? void 0 : input.brand, input == null ? void 0 : input.facts) || paceRetimeRefusal(d, { post, brand: input == null ? void 0 : input.brand, facts: input == null ? void 0 : input.facts });
    if (refused) return refused;
  }
  if (d.kind === "video" && (s.retime === "pauses" || s.retime === "slower") && s.regenerate !== "script" && hooks.renderVideo && ((_a2 = hooks.renderCapabilities) == null ? void 0 : _a2.retime) === false) {
    return nohook(d, "voice re-time (this render cannot re-time a recorded voice)");
  }
  const need = (has, what) => has ? null : nohook(d, what);
  if (d.kind === "text" && (s.restoreWriterHook || s.viewerCopy)) return null;
  switch (d.kind) {
    case "text":
      if (s.titleTruncate === "word" || s.stripHashtags || s.trimToChannelMax || s.dropOffBrandSentences || s.dropBannedSentences || s.restoreBody) return null;
      if (s.dedupeHashtags || s.stripEmoji || s.dropBannedWordSentences || s.dropComingSoonSentences) return null;
      if (s.linkInBio) return null;
      if (s.capHashtags || s.dropBannedHashtags || s.dropCompoundHashtags || s.addShortsTag || s.dropBannedPhraseSentences || s.dedupeLinks || s.bulletsOnLines || s.addChapters) return null;
      if (typeof s.rewrite === "string" && s.rewrite.startsWith("keyword-research") && hooks.researchKeyword) return null;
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
  const ch = socialChannelOf(post.channel) || post.channel;
  const label = ((_a2 = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _a2.label) || String(post.channel);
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
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B;
  let post = __spreadProps(__spreadValues({}, input.post), { imageUrls: [...input.post.imageUrls || []] });
  const unsupported = [];
  const applied = [];
  const facts = {};
  const merge = (p) => {
    if (p) post = __spreadProps(__spreadValues(__spreadValues({}, post), p), { imageUrls: p.imageUrls ? [...p.imageUrls] : post.imageUrls });
  };
  const ch = socialChannelOf(post.channel) || post.channel;
  const videoSet = {};
  const videoDirs = [];
  for (const d of directives) {
    const s = d.set;
    if (d.kind === "text") {
      if (s.restoreWriterHook) {
        const next = withWriterHook(post);
        if (next === null) {
          unsupported.push({ directive: d, reason: "No usable writer hook is stored (ai_meta.post.hook is empty or a known filler line), or the caption already opens with it.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        applied.push("opening replaced with the writer's stored hook");
      } else if (s.viewerCopy) {
        const r = rewriteCatalogCopy(post.caption, postBrandCapabilities({ brand: input.brand, post }), kitViewerLinesOf(input));
        if (!r.replaced) {
          unsupported.push({ directive: d, reason: r.missing.length ? `No viewer copy to use: ${r.missing.join("; ")}.` : "No copied catalog sentence in the caption to replace.", blocker: "source-material" });
          continue;
        }
        post.caption = r.text;
        applied.push(`${r.replaced} catalog sentence${r.replaced === 1 ? "" : "s"} replaced with viewer copy`);
      } else if (s.titleTruncate === "word") {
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
      } else if (s.linkInBio) {
        const adapted = adaptFeedCopy(post.caption, "instagram", { linkUrl: post.linkUrl || null, env: input.env });
        if (adapted.text === post.caption || !adapted.changes.some((c) => /link/i.test(c))) {
          unsupported.push({ directive: d, reason: "No link in the caption to move to the bio.", blocker: "source-material" });
          continue;
        }
        post.caption = adapted.text;
        applied.push('link moved to the bio ("Link in bio.")');
      } else if (s.stripHashtags || s.trimToChannelMax) {
        let next = post.caption;
        if (s.stripHashtags && ch === "google_business") next = stripHashtags(next);
        const max = (_b = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _b.captionMax;
        if (s.trimToChannelMax && max && next.length > max) next = truncateAtWord(next, max);
        if (next === post.caption) {
          unsupported.push({
            directive: d,
            reason: `Nothing to strip or trim: ${((_c = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _c.label) || ch} allows hashtags and the caption is within its limit.`,
            blocker: "channel-or-brand-rule"
          });
          continue;
        }
        const problem = socialCodeFixBodyProblem(ch, post.caption, next);
        if (problem) {
          unsupported.push({ directive: d, reason: problem, blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = next;
        applied.push(ch === "google_business" && s.stripHashtags ? "hashtags stripped (Google Business)" : `caption trimmed to the ${max}-character limit`);
      } else if (s.dropOffBrandSentences) {
        const rules = { brandKey: (_d = input.brand) == null ? void 0 : _d.brandKey, ownTerms: (_e = input.brand) == null ? void 0 : _e.brandOwnTerms, otherBrands: (_f = input.brand) == null ? void 0 : _f.brandOtherBrands };
        post.caption = dropOffBrandSentences(post.caption, rules);
        facts.sentenceDropApplied = true;
        if (post.title && findOffBrandTerms(post.title, rules).length) post.title = "";
        applied.push("sentences with another brand's terms dropped");
      } else if (s.capHashtags || s.dropBannedHashtags || s.dropCompoundHashtags || s.addShortsTag || s.dedupeLinks || s.bulletsOnLines || s.dropBannedPhraseSentences || s.addChapters) {
        const range = hashtagRangeFor(__spreadProps(__spreadValues({}, input), { post })) || { min: 0, max: 5 };
        let next = post.caption;
        let what = "";
        if (s.capHashtags) {
          next = capHashtags(next, range.max, ["#Shorts"]);
          what = `hashtags deduped and capped at ${range.max}`;
        } else if (s.dropBannedHashtags) {
          const bad = new Set(findBannedHashtags(next).map((t) => t.toLowerCase()));
          next = removeHashtags(next, (t) => bad.has(t.toLowerCase()));
          what = "banned hashtags dropped";
        } else if (s.dropCompoundHashtags) {
          const bad = new Set(findCompoundHashtags(next, (_g = input.brand) == null ? void 0 : _g.brandNames).map((t) => t.toLowerCase()));
          next = removeHashtags(next, (t) => bad.has(t.toLowerCase()));
          what = "compound hashtags dropped";
        } else if (s.addShortsTag) {
          next = addShortsTag(next, range.max || 5);
          what = "#Shorts added";
        } else if (s.dedupeLinks) {
          next = dedupeLinks(next);
          what = "repeated link removed";
        } else if (s.bulletsOnLines) {
          next = bulletsOnLines(next);
          what = "bullets put on their own lines";
        } else if (s.dropBannedPhraseSentences) {
          const phrases = ((_h = input.brand) == null ? void 0 : _h.bannedPhrases) || [];
          const has = (t) => findBannedPhrases(t, phrases).length > 0;
          next = dropSentencesWith(next, has);
          if (post.title && has(post.title)) post.title = "";
          what = "sentences with internal phrases dropped";
        } else if (s.addChapters) {
          const seconds = videoSecondsOf(__spreadProps(__spreadValues({}, input), { post }));
          const block = seconds && !hasChapterLines(next) ? chapterBlockFor(post, seconds) : "";
          if (block) next = `${next.trim()}

${block}`;
          what = "chapter lines added from the script";
        }
        if (next === post.caption) {
          unsupported.push({ directive: d, reason: s.addChapters ? "No chapter lines could be made from the video script (no script, or the video is under 60 s)." : "Nothing to change in code for this rule.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        const lost = hashtagsIn(post.caption).some((t) => !hashtagsIn(next).some((n) => n.toLowerCase() === t.toLowerCase()));
        if (s.dropBannedPhraseSentences || lost) facts.sentenceDropApplied = true;
        applied.push(what);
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
        const words2 = ((_i = input.brand) == null ? void 0 : _i.bannedWords) || [];
        const has = (t) => findBannedWords(t, words2).length > 0;
        post.caption = dropSentencesWith(post.caption, has);
        if (post.title && has(post.title)) post.title = "";
        facts.sentenceDropApplied = true;
        applied.push("sentences and hashtags with banned words dropped");
      } else if (s.dropComingSoonSentences) {
        const claims = ((_j = input.brand) == null ? void 0 : _j.comingSoonClaims) || [];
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
      } else if (typeof s.rewrite === "string" && s.rewrite.startsWith("keyword-research") && hooks.researchKeyword) {
        const fresh = s.rewrite === "keyword-research-fresh";
        let kw = fresh ? null : storedPostKeywords(post.aiMeta);
        if (!kw) {
          kw = await hooks.researchKeyword(post, { fresh });
          if (!kw) {
            unsupported.push({ directive: d, reason: "Keyword research did not return a keyword (no writer key, or the model gave none).", blocker: "missing-generator-option" });
            continue;
          }
          post = __spreadProps(__spreadValues({}, post), { aiMeta: withStoredPostKeywords(post.aiMeta, kw) });
          applied.push(`primary keyword researched ("${kw.primaryKeyword}")`);
        }
        if (!primaryKeywordsIn(post.caption, [kw.primaryKeyword]).length) {
          let next = hooks.rewriteOpening ? await hooks.rewriteOpening(post, kw.primaryKeyword) : null;
          if (!next && hooks.rewriteText) {
            const r = await hooks.rewriteText(post, { rewrite: s.rewrite, keywords: [kw.primaryKeyword], researchKeyword: false });
            next = r && !("unsupported" in r) && typeof r.caption === "string" && primaryKeywordsIn(r.caption, [kw.primaryKeyword]).length ? r.caption : null;
          }
          if (!next) {
            unsupported.push({ directive: d, reason: `The opening could not be rewritten to carry the keyword ("${kw.primaryKeyword}").`, blocker: "source-material" });
            continue;
          }
          post = __spreadProps(__spreadValues({}, post), { caption: next });
          applied.push("opening rewritten with the primary keyword");
        }
      } else if (hooks.rewriteText) {
        const text = `${post.caption}
${post.title || ""}`;
        const avoidTerms = s.rewrite === "avoid-banned-terms" ? findBannedPavilionMarketingTerms(text).map((h) => h.term) : s.rewrite === "avoid-banned-words" ? findBannedWords(text, (_k = input.brand) == null ? void 0 : _k.bannedWords).map((h) => h.term) : s.rewrite === "avoid-banned-phrases" ? findBannedPhrases(text, (_l = input.brand) == null ? void 0 : _l.bannedPhrases) : s.rewrite === "live-features-only" ? findComingSoonClaims(text, (_m = input.brand) == null ? void 0 : _m.comingSoonClaims).map((h) => h.feature) : s.rewrite === "brand-fit" || s.rewrite === "brand-fresh" ? findOffBrandTerms(text, { brandKey: (_n = input.brand) == null ? void 0 : _n.brandKey, ownTerms: (_o = input.brand) == null ? void 0 : _o.brandOwnTerms, otherBrands: (_p = input.brand) == null ? void 0 : _p.brandOtherBrands }).map((h) => h.term) : void 0;
        const rewritten = await hooks.rewriteText(post, __spreadValues({
          field: s.field === "title" ? "title" : s.field === "caption" ? "caption" : void 0,
          titleMax: typeof s.titleMax === "number" ? s.titleMax : void 0,
          titleTemplate: typeof s.titleTemplate === "string" ? s.titleTemplate : void 0,
          rewrite: typeof s.rewrite === "string" ? s.rewrite : void 0,
          avoidTerms
        }, typeof s.rewrite === "string" && s.rewrite.startsWith("keyword-research") ? { keywords: storedPostKeywords(post.aiMeta) ? [storedPostKeywords(post.aiMeta).primaryKeyword] : [], researchKeyword: true } : {}));
        if (rewritten && "unsupported" in rewritten && typeof rewritten.unsupported === "string") {
          unsupported.push({ directive: d, reason: rewritten.unsupported, blocker: (_q = rewritten.blocker) != null ? _q : "missing-generator-option" });
          continue;
        }
        merge(rewritten);
        applied.push("copy regenerated");
      } else unsupported.push(nohook(d, "copy rewrite (Write with limits)"));
    } else if (d.kind === "link") {
      const link = String(post.linkUrl || "").trim();
      if (s.fromCaption) {
        const found = String(post.caption || "").match(/https?:\/\/[^\s<>"']+/g) || [];
        const https = found.find((u) => /^https:\/\//i.test(u));
        if (!found.length || !https && !/^https:\/\//i.test(link)) {
          unsupported.push({ directive: d, reason: found.length ? "The caption link is not https, so it cannot be the button link." : "No link in the caption to move to the button.", blocker: "source-material" });
          continue;
        }
        const clean = post.caption.replace(/https?:\/\/[^\s<>"']+/g, "").replace(/[ \t]+\n/g, "\n").replace(/[ \t]{2,}/g, " ").replace(/\n{3,}/g, "\n\n").trim();
        post.caption = clean;
        if (https && !/^https:\/\//i.test(link)) post.linkUrl = https;
        applied.push("link moved to the post button");
        continue;
      }
      if (s.drop) {
        post.linkUrl = "";
        applied.push("link dropped");
        continue;
      }
      let target = link;
      if (s.replace === "brand-home") {
        if (!((_r = input.brand) == null ? void 0 : _r.homeUrl)) {
          unsupported.push({ directive: d, reason: "No brand home page is set for this desk.", blocker: "missing-asset" });
          continue;
        }
        target = input.brand.homeUrl;
      }
      if (s.addUtm && target) {
        target = withSocialUtm(target, { channel: ch, campaign: ((_s = input.brand) == null ? void 0 : _s.utmCampaign) || "staff", content: post.id });
      }
      post.linkUrl = target;
      applied.push("link tagged");
    } else if (d.kind === "schedule") {
      const tz = ((_t = input.brand) == null ? void 0 : _t.timeZone) || "America/New_York";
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
            unsupported.push({ directive: d, reason: r.unsupported, blocker: (_u = r.blocker) != null ? _u : "missing-asset" });
            continue;
          }
          merge(r);
          applied.push("format converted");
        } else {
          const fmt = (_w = (_v = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _v.formats) == null ? void 0 : _w[0];
          if ((_y = (_x = SOCIAL_CHANNEL_RULES[ch]) == null ? void 0 : _x.formats) == null ? void 0 : _y.includes(post.format)) {
            unsupported.push({ directive: d, reason: `The post is already in a format ${SOCIAL_CHANNEL_RULES[ch].label} takes, so a format change cannot fix it.`, blocker: "channel-or-brand-rule" });
            continue;
          }
          const misfit = fmt && fmt !== post.format ? formatMediaMisfit(post, fmt) : "";
          if (misfit) unsupported.push({ directive: d, reason: misfit, blocker: "missing-asset" });
          else if (fmt && fmt !== post.format) {
            post.format = fmt;
            applied.push(`format converted to ${fmt}`);
          } else unsupported.push({ directive: d, reason: "The post is already in the channel default format.", blocker: "channel-or-brand-rule" });
        }
      } else if (s.systemFix) {
        unsupported.push({ directive: d, reason: "All automatic fixes are used: a system-fix card is filed for this check (the fix goes into the generator or the check) and the post reruns through the pipeline after it ships. Nothing is held for a person.", blocker: "source-material" });
      } else if (hooks.retarget) merge(await hooks.retarget(post, String(s.retarget || s.hold || "")));
      else unsupported.push({ directive: d, reason: "This desk has no retarget hook to move the post to another channel (a channel or brand rule).", blocker: "channel-or-brand-rule" });
    } else if (d.kind === "video") {
      if (s.promote || s.reupload) {
        if (hooks.promoteMedia) merge(await hooks.promoteMedia(post, s.reupload ? "reupload" : "approved"));
        else unsupported.push(nohook(d, s.reupload ? "media re-upload" : "move-to-approved-path"));
      } else if (s.uniqueFile) {
        if (hooks.copyVideo) merge(await hooks.copyVideo(post));
        else unsupported.push(nohook(d, "copy-video-to-its-own-file"));
      } else {
        const refused = revoiceRefusal(d, post, input.brand, input.facts) || paceRetimeRefusal(d, { post, brand: input.brand, facts: input.facts });
        if (refused) {
          unsupported.push(refused);
          continue;
        }
        if ((s.retime === "pauses" || s.retime === "slower") && s.regenerate !== "script" && hooks.renderVideo && ((_z = hooks.renderCapabilities) == null ? void 0 : _z.retime) === false) {
          unsupported.push(nohook(d, "voice re-time (this render cannot re-time a recorded voice)"));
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
        unsupported.push({ directive: d, reason: "Held as Not verified (sending again could post twice); a system-fix card is filed for the read-back and the post reruns after the fix ships.", blocker: "account-or-connection" });
      } else if (hooks.readBackPublish) {
        const patch = await hooks.readBackPublish(post, s.readBack === "channel-search" ? "channel-search" : "platform");
        merge(patch);
        const proof = (_A = patch == null ? void 0 : patch.aiMeta) == null ? void 0 : _A.publishProof;
        if (proof) facts.publishProof = proof;
        applied.push(s.readBack === "channel-search" ? "searched the channel for the post" : "read the post back from the platform");
      } else unsupported.push(nohook(d, s.readBack === "channel-search" ? "channel search" : "publish read-back"));
    } else if (d.kind === "thumbnail") {
      const step = [1, 2, 3].includes(Number(s.step)) ? Number(s.step) : null;
      const thumbUrl = typeof ((_B = post.aiMeta) == null ? void 0 : _B.thumbnailUrl) === "string" ? String(post.aiMeta.thumbnailUrl) : "";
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
      const paceDir = videoDirs.find((d) => d.set.wordBand === "pace" && d.set.regenerate === "script");
      const paceBand = paceDir ? revoiceWordBand(paceDir, post, input.brand) : null;
      const script = mode ? paceBand ? { mode, minWords: paceBand.min, maxWords: paceBand.max } : { mode, minWords: Number(videoSet.minWords) || 70, maxWords: Number(videoSet.maxWords) || 110 } : void 0;
      merge(
        await hooks.renderVideo(post, __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({
          motion: Object.keys(motion).length ? motion : void 0,
          seed: videoSet.seed ? `${post.id}:${Date.now()}` : void 0,
          freshScript: videoSet.regenerate === "script"
        }, script ? { script } : {}), videoSet.voiceSpeed === "natural" ? { voiceSpeed: "natural" } : {}), videoSet.scenes === "fewer" || videoSet.scenes === "more" ? { scenes: videoSet.scenes } : {}), (videoSet.retime === "pauses" || videoSet.retime === "slower") && videoSet.regenerate !== "script" ? { retime: videoSet.retime } : {}), videoSet.reuseVoice === "recorded" && videoSet.regenerate !== "script" ? { reuseVoice: "recorded" } : {}), (paceBand == null ? void 0 : paceBand.targetWps) ? { paceTarget: { targetWps: paceBand.targetWps, band: paceBand.source || "" } } : {}))
      );
      applied.push("video made again");
    }
  }
  return { post, unsupported, applied, facts: Object.keys(facts).length ? facts : void 0 };
}

// src/final-qa-version.ts
var FINAL_QA_MODEL = "gemini-2.5-flash";
var FINAL_QA_PROMPT_VERSION = "final-qa/v2";

// src/render-version.ts
var SOCIAL_VIDEO_RENDER_VERSION = 3;
var SOCIAL_PACKAGE_VERSION = "1.5.121";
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
  var _a2, _b;
  const p = input.post;
  const m = obj(p.aiMeta);
  const caption = String(p.caption || "");
  const part = socialCausePart(checkId);
  const out = { format: str(p.format, 20) || null };
  if (part === "video") {
    const durationMs = num(m.videoDurationMs);
    const vo = num(m.voiceoverSeconds);
    const w = (_a2 = num(m.voiceoverWords)) != null ? _a2 : typeof m.voiceoverScript === "string" ? words(m.voiceoverScript) : null;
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

// src/preflight/visual-checks.ts
var PALETTE_MAX_DELTA_E = 25;
var PALETTE_MIN_SHARE = 0.12;
var PALETTE_MAX_OFF_SHARE = 0.5;
var FEED_DISPLAY_WIDTH_PX = 375;
var SCREENSHOT_MIN_FEED_TEXT_PX = 9;
function hex2(n) {
  return Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
}
function rgbToHex(r, g, b) {
  return `#${hex2(r)}${hex2(g)}${hex2(b)}`;
}
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function toLab(r, g, b) {
  const lin = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const R = lin(r);
  const G = lin(g);
  const B = lin(b);
  const x = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t) => t > 8856e-6 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}
function deltaE(a, b) {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  if (!x || !y) return Infinity;
  const p = toLab(...x);
  const q = toLab(...y);
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}
function isChromatic(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max < 40) return false;
  const sat = max === 0 ? 0 : (max - min) / max;
  return sat > 0.25 && max - min > 30;
}
function imageColorStats(px, top = 8) {
  const buckets = /* @__PURE__ */ new Map();
  const step = Math.max(1, Math.floor(px.width * px.height / 4e4));
  let total = 0;
  for (let i = 0; i < px.width * px.height; i += step) {
    const o = i * 4;
    if (px.data[o + 3] !== void 0 && px.data[o + 3] < 128) continue;
    const r = px.data[o];
    const g = px.data[o + 1];
    const b = px.data[o + 2];
    const key = r >> 4 << 8 | g >> 4 << 4 | b >> 4;
    const e = buckets.get(key) || { n: 0, r: 0, g: 0, b: 0 };
    e.n++;
    e.r += r;
    e.g += g;
    e.b += b;
    buckets.set(key, e);
    total++;
  }
  const all = [...buckets.values()].map((e) => ({ hex: rgbToHex(e.r / e.n, e.g / e.n, e.b / e.n), n: e.n, chroma: isChromatic(e.r / e.n, e.g / e.n, e.b / e.n) }));
  const chromN = all.filter((c) => c.chroma).reduce((s, c) => s + c.n, 0);
  all.sort((a, b) => b.n - a.n);
  return { colors: all.slice(0, top).map((c) => ({ hex: c.hex, share: total ? c.n / total : 0, chroma: c.chroma })), chromaticShare: total ? chromN / total : 0 };
}
function paletteProblem(stats, palette) {
  const pal = palette.filter((h) => hexToRgb(h));
  if (!pal.length) return "";
  const chrom = stats.colors.filter((c) => c.chroma);
  const chromTotal = chrom.reduce((s, c) => s + c.share, 0);
  if (!chromTotal) return "";
  let off = 0;
  const offColors = [];
  for (const c of chrom) {
    const share = c.share / chromTotal;
    if (share < PALETTE_MIN_SHARE) continue;
    const best = Math.min(...pal.map((p) => deltaE(c.hex, p)));
    if (best > PALETTE_MAX_DELTA_E) {
      off += share;
      offColors.push(`${c.hex} (${Math.round(share * 100)}%, \u0394E ${Math.round(best)})`);
    }
  }
  if (off <= PALETTE_MAX_OFF_SHARE) return "";
  return `The main colors are not the brand palette (${pal.join(", ")}): ${offColors.join(", ")} make up ${Math.round(off * 100)}% of the colored area.`;
}
function estimateTextLineHeightPx(px) {
  const { width: w, height: h, data } = px;
  if (w < 50 || h < 20) return null;
  const lum = (x, y) => {
    const o = (y * w + x) * 4;
    return 0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2];
  };
  const rowText = [];
  for (let y = 0; y < h; y++) {
    let edges = 0;
    for (let x = 1; x < w; x++) if (Math.abs(lum(x, y) - lum(x - 1, y)) > 60) edges++;
    rowText.push(edges / w > 0.02);
  }
  const bands = [];
  let run = 0;
  for (let y = 0; y <= h; y++) {
    if (y < h && rowText[y]) run++;
    else {
      if (run >= 3 && run <= h / 4) bands.push(run);
      run = 0;
    }
  }
  if (!bands.length) return null;
  bands.sort((a, b) => a - b);
  return bands[Math.floor(bands.length / 2)];
}
function feedTextHeightPx(lineHeightSourcePx, imageWidthPx) {
  return imageWidthPx > 0 ? lineHeightSourcePx * FEED_DISPLAY_WIDTH_PX / imageWidthPx : 0;
}
var pass = (reason = "Passed.") => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
var brandPaletteCheck = {
  id: "image.brand-palette",
  // v2 (PLAT-927 D1, Rob 12/5): no palette configured is not measured (fails at approve / publish).
  version: 2,
  title: "Image colors are the brand's palette",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    const palette = ((_a2 = input.brand) == null ? void 0 : _a2.palette) || [];
    if (!palette.length && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No brand palette configured yet (checked at Approve)." };
    if (!palette.length) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: the brand kit has no palette configured." };
    const stats = (_b = input.facts) == null ? void 0 : _b.imageColors;
    if (!stats) return skip("Colors not measured.");
    const problem = paletteProblem(stats, palette);
    if (!problem) return pass();
    return { pass: false, measured: stats.colors.filter((c) => c.chroma).slice(0, 3).map((c) => c.hex).join(", "), limit: palette.join(", "), reason: problem, blocker: "source-material" };
  },
  howToPass: "The image's main colored areas are the brand kit's colors (within \u0394E 25); neutrals do not count.",
  manualFix: "Pick a gallery image in the brand's colors, or make a new image from the brand kit.",
  ladder: [
    { label: "Pick a gallery image in the brand's colors", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "off-palette" } }], blocker: "missing-asset" },
    { label: "Make a new image from the brand kit", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" },
    { label: "Make a new image again from the brand kit", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var screenshotReadableCheck = {
  id: "image.screenshot-readable",
  version: 1,
  title: "App screenshot readable at feed size",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2;
    const t = (_a2 = input.facts) == null ? void 0 : _a2.screenshotText;
    if (t === void 0) return { pass: true, notApplicable: true, reason: "Not an app screenshot." };
    if (t === null) return skip("No text found to measure.");
    const feed = feedTextHeightPx(t.lineHeightPx, t.imageWidth);
    if (feed >= SCREENSHOT_MIN_FEED_TEXT_PX) return pass();
    return {
      pass: false,
      measured: `${feed.toFixed(1)} px`,
      limit: `${SCREENSHOT_MIN_FEED_TEXT_PX} px at ${FEED_DISPLAY_WIDTH_PX} px wide`,
      reason: `The screenshot's text is about ${feed.toFixed(1)} px tall in the feed (${t.lineHeightPx} px lines on a ${t.imageWidth} px wide image); it needs ${SCREENSHOT_MIN_FEED_TEXT_PX} px to read on a phone.`,
      blocker: "source-material"
    };
  },
  howToPass: `Screenshot text shows at least ${SCREENSHOT_MIN_FEED_TEXT_PX} px tall when the image is ${FEED_DISPLAY_WIDTH_PX} px wide: crop to the part that matters, or capture at phone width.`,
  manualFix: "Capture the screen at a phone or narrow width, or crop to one card or button, then refit it to the channel canvas.",
  ladder: [
    { label: "Refit the screenshot onto the canvas (fills more of the frame)", directives: [{ kind: "image", set: { refit: "canvas" } }], blocker: "source-material" },
    { label: "Pick another gallery image (a closer capture)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "small-text" } }], blocker: "missing-asset" },
    { label: "Make a new image with large text", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var VISUAL_PREFLIGHT_CHECKS = [brandPaletteCheck, screenshotReadableCheck];
function isScreenshotImage(meta) {
  const m = meta || {};
  const src = String(m.imageSource || m.source || "").toLowerCase();
  return m.screenshot === true || /screen|capture/.test(src);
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

// src/preflight/source-types.ts
var SOCIAL_SOURCE_TYPES = ["render", "platform-render", "owner-upload"];
var RENDER_SOURCES = ["render", "platform-render"];
var AF_RENDER_SOURCES = ["render", "platform-render"];
var SOCIAL_SOURCE_EVENT = "source_type";
var LABEL = {
  render: "brand render",
  "platform-render": "platform render (the shared renderer; its render stamps are checked like a brand render, size and A/V sync are measured on the file)",
  "owner-upload": "owner upload (a finished video the owner uploaded; nothing was rendered, so there is no render mark to read)"
};
function socialPostSource(post) {
  const m = post.aiMeta || {};
  if (!String(post.videoUrl || "").trim()) return "render";
  if (m.sourceType === "owner-upload" || String(m.videoOrigin || "") === "upload") return "owner-upload";
  if (m.sourceType === "platform-render" && sourceStampBoundTo(m.sourceTypeVideoUrl, post.videoUrl)) return "platform-render";
  return "render";
}
var sameMedia = (u) => String(u || "").trim().replace("/staff-video/unapproved/", "/staff-video/approved/").replace(/([/=])staff-video%2Funapproved%2F/i, "$1staff-video%2Fapproved%2F");
function sourceStampBoundTo(stampedUrl, videoUrl) {
  const a = sameMedia(stampedUrl);
  return Boolean(a) && a === sameMedia(videoUrl);
}
var socialPreflightSource = (input) => socialPostSource(input.post);
function socialSourceLabel(source) {
  return LABEL[source] || String(source || "unknown source").replace(/-/g, " ");
}
function ownerUploadSourceStamp(input) {
  return __spreadProps(__spreadValues(__spreadValues({
    sourceType: "owner-upload",
    videoUrl: String(input.videoUrl || "")
  }, input.videoSha256 ? { videoSha256: input.videoSha256 } : {}), input.measured ? { measured: input.measured } : {}), {
    at: (input.at || /* @__PURE__ */ new Date()).toISOString()
  });
}
function parseSocialSourceStamp(meta) {
  let m = meta;
  if (typeof m === "string") {
    try {
      m = JSON.parse(m);
    } catch (e) {
      return null;
    }
  }
  const r = m && typeof m === "object" ? m : {};
  if (!SOCIAL_SOURCE_TYPES.includes(String(r.sourceType))) return null;
  return __spreadProps(__spreadValues(__spreadValues({
    sourceType: r.sourceType,
    videoUrl: String(r.videoUrl || "")
  }, typeof r.videoSha256 === "string" && r.videoSha256 ? { videoSha256: r.videoSha256 } : {}), r.measured && typeof r.measured === "object" ? { measured: r.measured } : {}), {
    at: String(r.at || "")
  });
}
function withSocialSourceStamp(aiMeta, videoUrl, stamp) {
  const base = __spreadValues({}, aiMeta || {});
  if (!stamp || !videoUrl || stamp.videoUrl !== videoUrl) return base;
  return stamp.sourceType === "owner-upload" ? __spreadProps(__spreadValues({}, base), { sourceType: "owner-upload", videoOrigin: "upload", sourceTypeVideoUrl: stamp.videoUrl }) : __spreadProps(__spreadValues({}, base), { sourceType: stamp.sourceType, sourceTypeVideoUrl: stamp.videoUrl });
}
function platformRenderSourceMeta(videoUrl) {
  return { sourceType: "platform-render", sourceTypeVideoUrl: String(videoUrl || "").trim() };
}

// src/preflight/af-video-checks.ts
var pass2 = (reason = "OK") => ({ pass: true, reason });
var skip2 = (reason) => ({ pass: true, skipped: true, reason });
var na = (reason) => ({ pass: true, notApplicable: true, reason });
var ALREADY_SCHEDULED = ["scheduled", "queued", "published"];
function afVideoStandardScope(input) {
  if (input.stage !== "approve") return "Checked at Approve only; publish checks the official hard caps.";
  if (!String(input.post.videoUrl || "").trim()) return "No video.";
  if (ALREADY_SCHEDULED.includes(String(input.post.status || "").toLowerCase())) return "Already scheduled; the AF video standard applies to new drafts.";
  if (!socialPostIsShort(input.post)) return "Not a Short.";
  return null;
}
var metaOf = (input) => input.post.aiMeta || {};
var num2 = (v) => typeof v === "number" && Number.isFinite(v) ? v : null;
function verdict(r, measured, limit) {
  if (r.ok) return pass2(r.message);
  return { pass: false, measured, limit, reason: r.message, blocker: "source-material" };
}
function scoped(input, run) {
  const out = afVideoStandardScope(input);
  if (out) return na(out);
  return run(metaOf(input));
}
var afResolutionCheck = {
  id: "video.af-resolution",
  // v2 (PLAT-927 QA): falls back to the measured file when the render stamp is missing.
  version: 2,
  title: `Short is ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height} (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    var _a2, _b, _c, _d;
    const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
    const w = (_b = num2(meta.videoWidth)) != null ? _b : num2(file == null ? void 0 : file.width);
    const h = (_c = num2(meta.videoHeight)) != null ? _c : num2(file == null ? void 0 : file.height);
    if (w == null || h == null) return skip2("Rendered size not stamped and the file could not be measured.");
    const r = checkOutputResolution({ width: w, height: h }, { vertical: true });
    if (!r.ok && ((_d = input.env) == null ? void 0 : _d.SOCIAL_AF_RESOLUTION_GATE) !== "hold") return na(`${r.message} (waived: SOCIAL_AF_RESOLUTION_GATE is not "hold").`);
    return verdict(r, `${w}x${h}`, `${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}`);
  }),
  howToPass: `The Short is rendered at exactly ${AF_EXPECTED_VERTICAL.width}x${AF_EXPECTED_VERTICAL.height}, the same as this brand's customer videos.`,
  manualFix: "No manual step (Rob 12/7): the video is made again at 1080x1920, then the file is conformed; after that a system-fix card is filed for the render and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again at 1080x1920", directives: [{ kind: "video", set: { rerender: "current", width: 1080, height: 1920 } }], blocker: "missing-generator-option" },
    { label: "Conform the rendered file to 1080x1920", directives: [{ kind: "video", set: { conform: "1080x1920" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var afCaptionsSafeCheck = {
  id: "video.af-captions-safe",
  version: 1,
  title: "Burned captions clear the platform UI and name bar (AF standard)",
  appliesTo: { kinds: ["video"], sources: AF_RENDER_SOURCES },
  run: (input) => scoped(input, (meta) => {
    if (typeof meta.videoCaptionsBurned !== "boolean") return skip2("Burned captions not stamped.");
    const p = meta.videoCaptionPlacement;
    const placement = p && typeof p.bottomShare === "number" ? { vertical: p.vertical !== false, bottomShare: p.bottomShare } : null;
    const bar = num2(meta.videoNameBarShare);
    const r = checkCaptionsSafeZone(__spreadValues({
      captionsOrdered: meta.videoCaptionsBurned,
      captionsApplied: meta.videoCaptionsBurned,
      placement
    }, bar != null ? { nameBarShare: bar } : {}));
    return verdict(r, placement ? placement.bottomShare : "not recorded", AF_PLATFORM_UI_BOTTOM_SHARE);
  }),
  howToPass: `Burned-in captions have their bottom edge at least ${AF_PLATFORM_UI_BOTTOM_SHARE * 100}% up the frame, above the brand name bar, and their placement is recorded by the render.`,
  manualFix: "No manual step (Rob 12/7): the video is made again without burned-in captions, then with captions in the safe zone; after that a system-fix card is filed for the render captions and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again without burned-in captions", directives: [{ kind: "video", set: { rerender: "current", burnedCaptions: false } }], blocker: "source-material" },
    { label: "Make the video again with captions in the safe zone", directives: [{ kind: "video", set: { rerender: "current", captionPlacement: "safe-zone" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var afFeaturesCheck = {
  id: "video.af-features",
  version: 1,
  title: "Every ordered video feature was applied (AF standard)",
  appliesTo: { kinds: ["video"], sources: AF_RENDER_SOURCES },
  run: (input) => scoped(input, (meta) => {
    const s = meta.videoFeatureSummary;
    if (!s || typeof s !== "object") return skip2("Feature summary not stamped.");
    const r = checkFeaturesDelivered(s);
    return verdict(r, (s.featuresNotApplied || []).length, 0);
  }),
  howToPass: "Every feature asked for on the video (captions, grade, loudness, ducking) is recorded as applied by the render.",
  manualFix: "No manual step (Rob 12/7): the video is made again with the missing features, then from scratch with the same request; after that a system-fix card is filed for the feature that keeps failing and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again with the missing features", directives: [{ kind: "video", set: { rerender: "current", features: "missing" } }], blocker: "source-material" },
    { label: "Make the video again from scratch with the same request", directives: [{ kind: "video", set: { rerender: "fresh" } }], blocker: "source-material" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var afCropUpscaleCheck = {
  id: "video.af-crop-upscale",
  version: 1,
  title: `No crop scaled past ${AF_MAX_UPSCALE_RATIO}x (AF standard)`,
  appliesTo: { kinds: ["video"], sources: AF_RENDER_SOURCES },
  run: (input) => scoped(input, (meta) => {
    if (!Array.isArray(meta.videoCrops)) return skip2("Crops not stamped.");
    const r = checkCropUpscale(meta.videoCrops);
    const worst = r.details.over.reduce((m, o) => Math.max(m, o.fill), 0);
    return verdict(r, worst, AF_MAX_UPSCALE_RATIO);
  }),
  howToPass: `Every cropped part of the frame is scaled ${AF_MAX_UPSCALE_RATIO}x or less to fill its slot, so nothing looks blurry.`,
  manualFix: "No manual step (Rob 12/7): the video is made again with a wider crop, then with padded panels instead of stretching; after that a system-fix card is filed for the source pick or the crop and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again with a wider crop", directives: [{ kind: "video", set: { rerender: "current", crop: "wider" } }], blocker: "source-material" },
    { label: "Make the video again with padded panels instead of stretching", directives: [{ kind: "video", set: { rerender: "current", crop: "pad" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var afAvSyncCheck = {
  id: "video.af-av-sync",
  // v2 (PLAT-927 QA): falls back to the measured file when the render stamp is missing.
  version: 2,
  title: `Audio and video end within ${AF_AV_SYNC_TOLERANCE_SEC} s (AF standard)`,
  appliesTo: { kinds: ["video"] },
  run: (input) => scoped(input, (meta) => {
    var _a2, _b;
    const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
    if (!meta.videoStreamDurations && file && !file.hasAudio) return na("The file has no audio stream (nothing to sync).");
    const d = (_b = meta.videoStreamDurations) != null ? _b : file && file.videoStreamSec != null && file.audioStreamSec != null ? { v: file.videoStreamSec, a: file.audioStreamSec } : void 0;
    if (!d || typeof d !== "object") return skip2("Stream durations not stamped and not measurable from the file.");
    const r = checkAvSync({ v: num2(d.v), a: num2(d.a) });
    return verdict(r, typeof r.details.gap === "number" ? Math.round(r.details.gap * 100) / 100 : 0, AF_AV_SYNC_TOLERANCE_SEC);
  }),
  howToPass: `The audio and video streams of the Short are the same length, within ${AF_AV_SYNC_TOLERANCE_SEC} seconds.`,
  manualFix: "No manual step (Rob 12/7): the video is made again on the same voice, then with the audio trimmed to the video length; after that a system-fix card is filed for the render sync or the script length and the post reruns once the fix ships.",
  ladder: [
    { label: "Make the video again on the same voice", directives: [{ kind: "video", set: { rerender: "current" } }], blocker: "source-material" },
    { label: "Make the video again and trim audio to the video length", directives: [{ kind: "video", set: { rerender: "current", audio: "trim-to-video" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var AF_VIDEO_PREFLIGHT_CHECKS = [afResolutionCheck, afCaptionsSafeCheck, afFeaturesCheck, afCropUpscaleCheck, afAvSyncCheck];

// src/preflight/spec-scope.ts
var SOCIAL_SPEC_CUTOFF = "2026-12-07T01:00:00.000Z";
var SOCIAL_SPEC_CUTOFF_LABEL = "Dec 6, 2026 8:00 PM ET";
var PAST_APPROVE = ["scheduled", "queued", "publishing", "published"];
var SOCIAL_SPEC_CHECK_IDS = [
  "text.linkedin-length",
  "media.linkedin-size",
  "text.instagram-link-in-bio",
  "media.instagram-feed-width",
  "media.gbp-aspect-4x3",
  "link.gbp-button",
  "youtube.thumbnail-required"
];
function createdBeforeSpecCutoff(createdAt) {
  const t = Date.parse(String(createdAt || ""));
  return Number.isFinite(t) && t < Date.parse(SOCIAL_SPEC_CUTOFF);
}
function isUploadedVideo(post) {
  var _a2;
  return Boolean(String(post.videoUrl || "").trim()) && String(((_a2 = post.aiMeta) == null ? void 0 : _a2.videoOrigin) || "") === "upload";
}
function newPostRuleScope(post) {
  if (PAST_APPROVE.includes(String(post.status || "").toLowerCase())) return "Not applicable: already scheduled or published (this rule applies to new posts only).";
  if (createdBeforeSpecCutoff(post.createdAt)) return `Not applicable: legacy post (created before ${SOCIAL_SPEC_CUTOFF_LABEL}); this rule applies to posts created from then on.`;
  return null;
}
function legacyUploadScope(post) {
  if (isUploadedVideo(post) && createdBeforeSpecCutoff(post.createdAt)) {
    return `Not applicable: legacy upload (uploaded before ${SOCIAL_SPEC_CUTOFF_LABEL}); the AF render-stamp standard applies to uploads from then on.`;
  }
  return null;
}
function recordPredatesSpecCutoff(recordAt) {
  return createdBeforeSpecCutoff(recordAt);
}

// src/preflight/spec-checks.ts
var ALL = ["post-text", "image", "video"];
var pass3 = (reason = "OK") => ({ pass: true, reason });
var na2 = (reason) => ({ pass: true, notApplicable: true, reason });
var notMeasured = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
var URL_RE2 = /https?:\/\/[^\s<>"']+/g;
var LINKEDIN_MAX = SOCIAL_CHANNEL_RULES.linkedin.captionMax;
function firstImageSize(input) {
  var _a2, _b, _c;
  const url = String(((_a2 = input.post.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
  const s = url ? (_c = (_b = input.facts) == null ? void 0 : _b.imageSizes) == null ? void 0 : _c[url] : null;
  return s && s.width > 0 && s.height > 0 ? s : null;
}
var MISSING_SIZE = "Not measured: the image size could not be read.";
var linkedinLengthCheck = {
  id: "text.linkedin-length",
  version: 1,
  title: `LinkedIn caption within ${LINKEDIN_MAX} characters`,
  group: "Channel rules",
  appliesTo: { kinds: ALL, channels: ["linkedin"] },
  run(input) {
    const scope = newPostRuleScope(input.post);
    if (scope) return na2(scope);
    const n = String(input.post.caption || "").length;
    if (n <= LINKEDIN_MAX) return pass3(`${n} characters; the limit is ${LINKEDIN_MAX}.`);
    return { pass: false, measured: n, limit: LINKEDIN_MAX, reason: `The LinkedIn caption is ${n} characters; the limit is ${LINKEDIN_MAX}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: `The LinkedIn caption is ${LINKEDIN_MAX} characters or fewer, hashtags included.`,
  manualFix: "Cut the caption to the limit, ending on a full sentence and keeping the hashtag block.",
  ladder: [
    { label: "Trim the caption to the LinkedIn maximum on a word boundary in code", directives: [{ kind: "text", set: { trimToChannelMax: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy shorter with the channel limit in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief at LinkedIn length", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var linkedinSizeCheck = {
  id: "media.linkedin-size",
  version: 1,
  title: "LinkedIn image is 1080x1080 (1200x627 with a link)",
  group: "Channel rules",
  appliesTo: { kinds: ["image"], channels: ["linkedin"] },
  run(input) {
    var _a2;
    const scope = newPostRuleScope(input.post);
    if (scope) return na2(scope);
    if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na2("No image on this post.");
    const preset = creativePresetFor({ channel: "linkedin", format: input.post.format || "feed", kind: "image", linkUrl: input.post.linkUrl || null, env: input.env });
    if (!preset) return na2("No LinkedIn image preset for this format.");
    const size = firstImageSize(input);
    if (!size) return notMeasured(MISSING_SIZE);
    const ok = [{ width: preset.width, height: preset.height }, ...preset.accept || []].some((s) => s.width === size.width && s.height === size.height);
    if (ok) return pass3(`${size.width}x${size.height}.`);
    return {
      pass: false,
      measured: `${size.width}x${size.height}`,
      limit: `${preset.width}x${preset.height}`,
      reason: `The LinkedIn image is ${size.width}x${size.height}; ${preset.label} is ${preset.width}x${preset.height}.`,
      blocker: "source-material"
    };
  },
  howToPass: "The LinkedIn image is exactly 1080x1080, or 1200x627 when the post carries a link (the link preview size).",
  manualFix: "Use Refit to platform canvas, or pick a gallery image already at the LinkedIn size.",
  ladder: IMAGE_SIZE_LADDER
};
var instagramLinkInBioCheck = {
  id: "text.instagram-link-in-bio",
  version: 1,
  title: "Instagram caption has no link (Link in bio)",
  group: "Channel rules",
  appliesTo: { kinds: ALL, channels: ["instagram"] },
  run(input) {
    const scope = newPostRuleScope(input.post);
    if (scope) return na2(scope);
    const urls = String(input.post.caption || "").match(URL_RE2) || [];
    if (!urls.length) return pass3("No link in the caption.");
    return {
      pass: false,
      measured: urls.length,
      limit: 0,
      reason: `The Instagram caption has ${urls.length === 1 ? "a link" : `${urls.length} links`} (${String(urls[0]).slice(0, 60)}); Instagram captions do not click, so the link goes in the bio.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: 'The Instagram caption carries no URL; where a link matters it says "Link in bio."',
  manualFix: 'Delete the URL from the caption and add "Link in bio." before the hashtags.',
  ladder: [
    { label: 'Remove the URL and add "Link in bio." in code', directives: [{ kind: "text", set: { linkInBio: true } }], blocker: "channel-or-brand-rule" },
    { label: 'Rewrite the copy with "Link in bio" instead of a URL', directives: [{ kind: "text", set: { rewrite: "link-in-bio" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief with no link", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var instagramFeedWidthCheck = {
  id: "media.instagram-feed-width",
  version: 1,
  title: "Instagram feed image 1440 px wide or less",
  group: "Channel rules",
  appliesTo: { kinds: ["image"], channels: ["instagram"] },
  run(input) {
    var _a2, _b;
    const scope = newPostRuleScope(input.post);
    if (scope) return na2(scope);
    if (String(input.post.format || "feed") === "story") return na2("A story, not a feed image.");
    if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na2("No image on this post.");
    const preset = creativePresetFor({ channel: "instagram", format: input.post.format || "feed", kind: "image", env: input.env });
    const max = (_b = preset == null ? void 0 : preset.caps.maxWidth) != null ? _b : 1440;
    const size = firstImageSize(input);
    if (!size) return notMeasured(MISSING_SIZE);
    if (size.width <= max) return pass3(`${size.width} px wide; the limit is ${max}.`);
    return { pass: false, measured: size.width, limit: max, reason: `The Instagram image is ${size.width} px wide; Instagram feed images take ${max} px at most.`, blocker: "source-material" };
  },
  howToPass: "The Instagram feed image is 1440 px wide or less (the house size is 1080x1350).",
  manualFix: "Use Refit to platform canvas (1080x1350), or pick a gallery image already at that size.",
  ladder: IMAGE_SIZE_LADDER
};
var gbpAspectCheck = {
  id: "media.gbp-aspect-4x3",
  version: 1,
  title: "Google Business photo is 4:3 (1200x900)",
  group: "Channel rules",
  appliesTo: { kinds: ["image"], channels: ["google_business"] },
  run(input) {
    var _a2;
    const scope = newPostRuleScope(input.post);
    if (scope) return na2(scope);
    if (!gbp4x3Enabled(input.env)) return na2("4:3 is off for this deploy (SOCIAL_GBP_4X3=0); the 1:1 photo rule applies.");
    if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na2("No image on this post.");
    const size = firstImageSize(input);
    if (!size) return notMeasured(MISSING_SIZE);
    const ratio = size.width / size.height;
    if (Math.abs(ratio - 4 / 3) <= 0.01) return pass3(`${size.width}x${size.height} (4:3).`);
    return { pass: false, measured: `${size.width}x${size.height}`, limit: "4:3 (1200x900)", reason: `The Google Business photo is ${size.width}x${size.height} (${ratio.toFixed(2)}:1); the post canvas is 4:3, 1200x900.`, blocker: "source-material" };
  },
  howToPass: "The Google Business photo is 4:3, 1200x900, so it is not letterboxed on the profile.",
  manualFix: "Use Refit to platform canvas (1200x900), or pick a gallery image already at 4:3.",
  ladder: IMAGE_SIZE_LADDER
};
var gbpButtonLinkCheck = {
  id: "link.gbp-button",
  version: 1,
  title: "Google Business link is on the button, not in the caption",
  group: "Channel rules",
  appliesTo: { kinds: ALL, channels: ["google_business"] },
  run(input) {
    const scope = newPostRuleScope(input.post);
    if (scope) return na2(scope);
    if (input.stage === "draft") return na2("Checked at Approve (the button link is set with the post).");
    const inline = String(input.post.caption || "").match(URL_RE2) || [];
    const button = String(input.post.linkUrl || "").trim();
    if (inline.length) {
      return { pass: false, measured: inline.length, limit: 0, reason: `The Google Business caption has a link (${String(inline[0]).slice(0, 60)}); the link goes on the post's Learn more button.`, blocker: "channel-or-brand-rule" };
    }
    if (!/^https:\/\//i.test(button)) {
      return { pass: false, measured: button ? "not https" : "none", limit: "https button link", reason: "The Google Business post has no https link for its Learn more button.", blocker: "missing-asset" };
    }
    return pass3("The link is on the Learn more button.");
  },
  howToPass: "The post's link (https) is set, so Google shows it as a Learn more button, and the caption itself has no URL.",
  manualFix: "Move the URL out of the caption into the post link field (https).",
  ladder: [
    { label: "Move the caption URL to the post link (the button) in code", directives: [{ kind: "link", set: { fromCaption: true } }], blocker: "channel-or-brand-rule" },
    { label: "Use the brand's home page as the button link", directives: [{ kind: "link", set: { replace: "brand-home" } }], blocker: "missing-asset" },
    { label: "Rewrite the copy with no URL in it", directives: [{ kind: "text", set: { rewrite: "link-in-button" } }], blocker: "missing-generator-option" }
  ]
};
var youtubeThumbnailRequiredCheck = {
  id: "youtube.thumbnail-required",
  version: 1,
  title: "YouTube long-form has a custom thumbnail",
  group: "Channel rules",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    var _a2;
    const scope = newPostRuleScope(input.post);
    if (scope) return na2(scope);
    const format = String(input.post.format || "");
    if (format === "short" || format === "reel") return na2("A Short takes no custom thumbnail.");
    const thumb = typeof ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.thumbnailUrl) === "string" ? String(input.post.aiMeta.thumbnailUrl).trim() : "";
    if (/^https:\/\//i.test(thumb)) return pass3("A thumbnail is attached.");
    return { pass: false, measured: thumb ? "not https" : "none", limit: "1 thumbnail (https)", reason: "This YouTube video has no custom thumbnail (long-form needs one, 16:9, 2 MB or less).", blocker: "missing-asset" };
  },
  howToPass: "A long-form YouTube video carries a custom thumbnail: 16:9, ideally 1280x720, JPEG or PNG, 2 MB or less, on a public https URL.",
  manualFix: "Upload a 1280x720 cover as the thumbnail, or pick a frame from the video.",
  ladder: [
    { label: "Cut a cover frame from the video as the thumbnail", directives: [{ kind: "thumbnail", set: { source: "video-frame", resize: "1280x720" } }], blocker: "missing-asset" },
    { label: "Pick a gallery image at 16:9 as the thumbnail", directives: [{ kind: "thumbnail", set: { source: "gallery", resize: "1280x720" } }], blocker: "missing-asset" },
    { label: "Make a new cover from the brand kit at 1280x720", directives: [{ kind: "thumbnail", set: { source: "generate", resize: "1280x720" } }], blocker: "missing-generator-option" }
  ]
};
var SPEC_PREFLIGHT_CHECKS = [
  linkedinLengthCheck,
  linkedinSizeCheck,
  instagramLinkInBioCheck,
  instagramFeedWidthCheck,
  gbpAspectCheck,
  gbpButtonLinkCheck,
  youtubeThumbnailRequiredCheck
];

// src/preflight/voice-present.ts
var pass4 = (reason = "OK") => ({ pass: true, reason });
var na3 = (reason) => ({ pass: true, notApplicable: true, reason });
var missing = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
var pos = (v) => typeof v === "number" && Number.isFinite(v) && v > 0;
function socialVoicePresence(input) {
  var _a2, _b, _c;
  const meta = input.post.aiMeta || {};
  const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
  if (file && file.hasAudio === false) return { present: false, reason: `The video file has no audio stream (measured with ${file.tool}): there is no voiceover.` };
  const streams = meta.videoStreamDurations;
  if (streams && typeof streams === "object" && "a" in streams && !pos(streams.a)) return { present: false, reason: "The render stamp records no audio stream on the video: there is no voiceover." };
  const heard = (_b = input.facts) == null ? void 0 : _b.voicePace;
  if (heard && pos(heard.words)) return { present: true, by: `transcription heard ${heard.words} words` };
  const t = (_c = input.facts) == null ? void 0 : _c.videoTiming;
  if (t && pos(t.voiceoverSec)) return { present: true, by: `voiceover measured at ${Number(t.voiceoverSec).toFixed(1)}s` };
  if (file == null ? void 0 : file.hasAudio) return { present: null, reason: "The file has an audio stream, but no voice was measured on it (no render voice stamp and no transcription): it may be music only." };
  return { present: null, reason: "No voiceover measured: no render voice stamp, no transcription and no audio stream read from the file." };
}
var voicePresentCheck = {
  id: "video.voice-present",
  version: 1,
  requireFacts: true,
  title: "Video has a voiceover",
  appliesTo: { kinds: ["video"] },
  run(input) {
    if (!String(input.post.videoUrl || "").trim()) return na3("No video.");
    const v = socialVoicePresence(input);
    if (v.present === true) return pass4(`Voiceover present (${v.by}).`);
    if (v.present === null) return missing(v.reason);
    return { pass: false, measured: "no voice", limit: "a voiceover", reason: v.reason, blocker: "source-material" };
  },
  howToPass: "The video carries its voiceover, measured on the file or stamped by the render that made it (a voiceover length, or words heard by the transcription). A silent or music-only video never goes out.",
  manualFix: "Make video again: the recorded voice for this script is reused (no new voice call). Rewrite the script only when it is outside the word band.",
  ladder: [
    {
      label: "Make the video again with the recorded voice for this script (the existing audio is reused, no new voice call)",
      directives: [{ kind: "video", set: { rerender: "current", reuseVoice: "recorded", voiceSpeed: "natural" } }],
      blocker: "source-material"
    },
    {
      label: "Re-time the recorded voice to the cut (wider pauses, no new voice call)",
      directives: [{ kind: "video", set: { rerender: "current", reuseVoice: "recorded", retime: "pauses", voiceSpeed: "natural" } }],
      blocker: "source-material"
    },
    {
      label: `Only when the script is outside ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} words: rewrite it and voice it once`,
      directives: [{ kind: "video", set: { regenerate: "script", script: "fresh-angle", minWords: 80, maxWords: 100, voiceSpeed: "natural", revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND } }],
      blocker: "source-material"
    }
  ]
};

// src/preflight/duplicate-caption.ts
var DUPLICATE_CAPTION_STATUSES = ["approved", "scheduled", "queued", "publishing"];
function normalizeQueuedCaption(caption) {
  return String(caption || "").toLowerCase().replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
}
var chan = (c) => socialChannelOf(String(c || "")) || String(c || "").toLowerCase();
function duplicateCaptionIds(post, queued) {
  const mine = normalizeQueuedCaption(post.caption);
  if (!mine) return [];
  const ch = chan(post.channel);
  return queued.filter((q) => q.id !== post.id && chan(q.channel) === ch && DUPLICATE_CAPTION_STATUSES.includes(String(q.status || "scheduled").toLowerCase()) && normalizeQueuedCaption(q.caption) === mine).map((q) => q.id);
}
var duplicateCaptionCheck = {
  id: "text.duplicate-caption",
  version: 1,
  requireFacts: true,
  title: "Caption not already queued on this channel",
  appliesTo: { kinds: ["post-text", "image", "video"] },
  run(input) {
    var _a2;
    const queued = (_a2 = input.facts) == null ? void 0 : _a2.queuedCaptions;
    if (input.stage === "draft") return { pass: true, notApplicable: true, reason: "Checked at Approve and Publish, when the post joins the queue." };
    if (!normalizeQueuedCaption(input.post.caption)) return { pass: true, notApplicable: true, reason: "No caption." };
    if (!queued) return { pass: true, skipped: true, missingFact: true, reason: "The brand's queued captions were not loaded." };
    const dupes = duplicateCaptionIds(input.post, queued);
    if (!dupes.length) return { pass: true, reason: "No other queued post on this channel has this caption." };
    return {
      pass: false,
      measured: dupes.length,
      limit: 0,
      reason: `The same caption is already queued on ${chan(input.post.channel)} for this brand (${dupes.length} post${dupes.length === 1 ? "" : "s"}: ${dupes.slice(0, 5).join(", ")}).`,
      blocker: "source-material"
    };
  },
  howToPass: "The caption differs from every other post this brand has approved or scheduled on the same channel (case, links and spacing ignored).",
  manualFix: "No manual step (Rob 12/7): the writer rewrites the caption from a fresh angle, then again with the brand rules; after that a system-fix card is filed for the writer (repeat angles) and the post reruns once the fix ships.",
  ladder: [
    { label: "Rewrite the caption from a fresh angle (it repeats a queued post)", directives: [{ kind: "text", set: { rewrite: "duplicate-caption" } }], blocker: "source-material" },
    { label: "Rewrite the caption again with the brand rules and a different opening", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};

// src/preflight/checks.ts
var ALL2 = ["post-text", "image", "video"];
var MEDIA = ["image", "video"];
var pass5 = (reason = "OK") => ({ pass: true, reason });
var skip3 = (reason) => ({ pass: true, skipped: true, reason });
var na4 = (reason) => ({ pass: true, notApplicable: true, reason });
function channelOf(post) {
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
  const ch = channelOf(post);
  const textOk = (brand.textOnlyChannels || []).map((c) => c.toLowerCase()).includes(ch);
  if (textOk) return "post-text";
  if (((_a2 = post.aiMeta) == null ? void 0 : _a2.needsImage) === true) return "image";
  const required = (brand.imageRequiredChannels || FEED_IMAGE_REQUIRED_CHANNELS).map((c) => c.toLowerCase());
  if (isFeedFormat(post.format) && required.includes(ch)) return "image";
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
    channel: channelOf(post),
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
    if (!flags.length) return pass5();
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
    if (title.length <= YOUTUBE_TITLE_MAX) return pass5();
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
    if (!link) return pass5("No link.");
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
    return pass5();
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
  title: "Banned names (brand marketing ban)",
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    if (((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) !== "pavilion") return pass5("No ban list for this brand.");
    const p = input.post;
    const meta = p.aiMeta || {};
    const hay = [p.caption, p.title, p.linkUrl, ...p.imageUrls || [], p.videoUrl, meta.imageSourceUrl, meta.overlayText].filter(Boolean).join("\n");
    const hits = findBannedPavilionMarketingTerms(String(hay));
    if (!hits.length) return pass5();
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
    if (!(allowed == null ? void 0 : allowed.length)) return pass5("Every channel allowed.");
    const ch = channelOf(input.post);
    const ok = allowed.some((a) => (socialChannelOf(a) || a.toLowerCase()) === ch);
    if (ok) return pass5();
    return { pass: false, measured: ch, limit: allowed.join(", "), reason: `This brand does not post to ${ch}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The post goes to a channel this brand posts to.",
  manualFix: "No manual step (Rob 12/7): the post moves to an allowed channel, then to the brand's primary channel; after that a system-fix card is filed for the fill or cadence that put it on this channel, and the post reruns once the fix ships.",
  ladder: [
    { label: "Move the post to an allowed channel with the same format", directives: [{ kind: "post", set: { retarget: "same-format" } }], blocker: "channel-or-brand-rule" },
    { label: "Move the post to the brand's primary channel", directives: [{ kind: "post", set: { retarget: "brand-primary" } }], blocker: "channel-or-brand-rule" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "channel-or-brand-rule" }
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
    if (!at) return pass5("Not scheduled yet.");
    const tz = ((_a2 = input.brand) == null ? void 0 : _a2.timeZone) || "America/New_York";
    const day = dayIn(at, tz);
    const ch = channelOf(input.post);
    const fmt = String(input.post.format || "");
    const clash = (input.siblings || []).filter(
      (s) => Boolean(socialChannelDayClash([s], { id: input.post.id, channel: ch, scheduledAt: at }, { timeZone: tz }))
    );
    if (!clash.length) return pass5();
    return { pass: false, measured: clash.length + 1, limit: 1, reason: `${clash.length + 1} ${ch}${fmt ? ` ${fmt}` : ""} posts on ${day}, limit 1 per channel per day.`, blocker: "channel-or-brand-rule" };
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
    if (!urls.length) return pass5("No media.");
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
    return pass5();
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
  // v2 (PLAT-932): requireFacts; an unreachable URL fails "not measured" at approve and publish.
  version: 2,
  requireFacts: true,
  title: "Media fetchable anonymously",
  appliesTo: { kinds: MEDIA },
  run(input) {
    var _a2, _b;
    const video = String(input.post.videoUrl || "").trim();
    const urls = [video, ...input.post.imageUrls || []].map((u) => String(u || "").trim()).filter(Boolean);
    if (!urls.length) return pass5("No media.");
    const status = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus;
    if (!status) return skip3("Media not fetched.");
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
    return measured ? pass5() : __spreadProps(__spreadValues({}, skip3("Media could not be reached (network); re-checked before send.")), { missingFact: true });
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
  // Rob 12/6 (core + per-type): an image / text post's check; a video post carries its video.
  appliesTo: { kinds: ["post-text", "image"] },
  run(input) {
    var _a2;
    if (input.stage === "draft") return na4("Media is added after the draft.");
    if (hasMedia(input.post)) return pass5();
    if (socialDeclaredMediaKind(input.post, input.brand) !== "image") return pass5("Text-only is allowed here.");
    const ch = channelOf(input.post);
    const flagged = ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.needsImage) === true;
    return {
      pass: false,
      measured: "no image or video",
      limit: "one image or video",
      reason: `${ch} feed post has no image or video${flagged ? " (ai_meta.needsImage is set: the image step failed)" : ""}; it would publish text-only.`,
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
    if (input.stage === "draft") return na4("Media is added after the draft.");
    const declared = socialDeclaredMediaKind(input.post, input.brand);
    const carried = String(input.post.videoUrl || "").trim() ? "video" : (input.post.imageUrls || []).some((u) => String(u || "").trim()) ? "image" : "post-text";
    if (declared === "post-text" || declared === carried) return pass5();
    if (declared === "image" && carried === "video") return pass5();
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
    if (!url) return pass5("No video.");
    const ch = channelOf(input.post);
    const twins = (input.siblings || []).filter(
      (s) => s.id !== input.post.id && s.status !== "cancelled" && (socialChannelOf(s.channel) || s.channel) === ch && String(s.videoUrl || "").trim() === url
    );
    if (!twins.length) return pass5();
    return { pass: false, measured: twins.length + 1, limit: 1, reason: `${twins.length + 1} ${ch} posts use the same video file (${twins.map((t) => t.id).join(", ")} and this one).`, blocker: "source-material" };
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
    if (!input.post.videoUrl) return pass5("No video.");
    const s = (_a2 = input.facts) == null ? void 0 : _a2.videoShake;
    if (!s || !Number.isFinite(s.score)) return skip3("Shake not measured (no ffmpeg or the file could not be read).");
    if (s.score <= VIDEO_SHAKE_MAX_PX) return pass5();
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
  // PLAT-946: a render mark. An owner upload was never rendered: "Not applicable: owner upload".
  appliesTo: { kinds: ["video"], sources: RENDER_SOURCES },
  run(input) {
    if (!socialVideoRenderOutdated({ videoUrl: input.post.videoUrl, aiMeta: input.post.aiMeta }, input.env)) return pass5();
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
    if (!errs) return skip3("Media size not measured.");
    if (!errs.length) return pass5();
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
    var _a2, _b;
    const bytes = (_a2 = input.facts) == null ? void 0 : _a2.thumbnailBytes;
    if ((bytes === null || bytes === void 0) && !String(((_b = input.post.aiMeta) == null ? void 0 : _b.thumbnailUrl) || "").trim()) return na4("No custom thumbnail on this post.");
    if (bytes === null || bytes === void 0) return skip3("The thumbnail size could not be read.");
    if (bytes <= YOUTUBE_THUMBNAIL_MAX_BYTES) return pass5();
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
function readerText(post) {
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
    if (!key || !FLEET_BRAND_FIT[key]) return pass5("No brand-fit rules for this desk.");
    const hits = findOffBrandTerms(readerText(input.post), { brandKey: key, ownTerms: b == null ? void 0 : b.brandOwnTerms, otherBrands: b == null ? void 0 : b.brandOtherBrands });
    if (!hits.length) return pass5();
    const label = FLEET_BRAND_FIT[key].label;
    return {
      pass: false,
      measured: hits.map((h) => `${h.term} (${h.brand})`).join(", "),
      limit: `${label} terms only`,
      reason: `This is a ${label} post, but it uses ${hits.map((h) => `${h.brand}'s "${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The caption, title and on-image text speak to this brand's own audience and never name or target another fleet brand, or use another brand's audience terms.",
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
    if (!isTextImagePost(input.post)) return pass5("Not an image post.");
    const p = (_a2 = input.facts) == null ? void 0 : _a2.instagramFraming;
    if (p === null || p === void 0) return skip3("Framing not measured.");
    if (!p) return pass5();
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
    if (!proof) return na4("Not published yet.");
    if (proof.ok) return pass5();
    return { pass: false, measured: "no post id or link", limit: "platform post id or live URL", reason: proof.reason || "The platform returned no post id.", blocker: "account-or-connection" };
  },
  howToPass: "The publish response (direct, or Buffer's sent post) carries the platform's own post id or a live link, and Staff stores it on the post.",
  manualFix: "No manual step (Rob 12/7): the post is read back from the platform, then the channel is searched; after that it is never sent again, a system-fix card is filed for the read-back, and the post reruns once the fix ships.",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Automatic fixes used: keep it from a second send (Not verified), file a system-fix card for the read-back; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "publish", set: { hold: "unverified" } }, { kind: "post", set: { systemFix: true } }], blocker: "account-or-connection" }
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
    if (!guard) return na4("Not a republish.");
    if (guard.ok) return pass5();
    return {
      pass: false,
      measured: "live copy or upload in doubt",
      limit: "no platform id, live link or unsaved upload on the networks to send",
      reason: guard.reason || "This post already has a live copy on the platform.",
      blocker: "account-or-connection"
    };
  },
  howToPass: "Republish only a network with no platform post id, no live link and no upload in doubt. When the post is already live, record its link on the post (Mark posted, or the repair script) instead of sending it again.",
  manualFix: "No manual step (Rob 12/7): the post is read back from the platform, then the channel is searched; after that it is never sent again, a system-fix card is filed for the read-back, and the post reruns once the fix ships.",
  ladder: [
    { label: "Read the post back from the platform or Buffer to get its id and link", directives: [{ kind: "publish", set: { readBack: "platform" } }], blocker: "account-or-connection" },
    { label: "Search the channel's recent posts for this caption and time", directives: [{ kind: "publish", set: { readBack: "channel-search" } }], blocker: "account-or-connection" },
    { label: "Automatic fixes used: keep it from a second send (no live link yet), file a system-fix card for the read-back; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "publish", set: { hold: "live-copy" } }, { kind: "post", set: { systemFix: true } }], blocker: "account-or-connection" }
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
    if (typeof before !== "string") return na4("No stored body given (not a code fix).");
    const problem = socialCodeFixBodyProblem(String(input.post.channel || ""), before, String(input.post.caption || ""), {
      allowSentenceDrops: ((_b = input.facts) == null ? void 0 : _b.sentenceDropApplied) === true
    });
    if (!problem) return pass5();
    return { pass: false, measured: String(input.post.caption || "").length, limit: before.length, reason: problem, blocker: "channel-or-brand-rule" };
  },
  howToPass: "The body is as long as it was, or cut only to the channel's caption limit; hashtags stay on every channel except Google Business. A YouTube title fix changes only the title.",
  manualFix: "No manual step (Rob 12/7): the stored body is put back (the title fix kept), then the writer rewrites with the channel rules; after that a system-fix card is filed for the code fix that changed the body and the post reruns once the fix ships.",
  ladder: [
    { label: "Put the stored body back (keep the title fix)", directives: [{ kind: "text", set: { restoreBody: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy with the channel rules in the prompt", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "channel-or-brand-rule" }
  ]
};
function gbpHashtagReason(caption) {
  const r = gbpSendText(caption);
  return r.ok ? null : gbpHashtagMessage(r.tags);
}
var SOCIAL_PREFLIGHT_CHECKS_BASE = [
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
  // PLAT-932: SEO / GEO copy checks (hashtag count and bans, brand name, keyword, jargon, links, bullets, Shorts tags, YouTube description).
  ...SEO_PREFLIGHT_CHECKS,
  // PLAT-860: Shorts run 25 s or more with readable scenes; PLAT-876 S2: the voice inside its pace band.
  ...PACE_PREFLIGHT_CHECKS,
  // PLAT-876 S2: every video carries a voiceover (measured), and no caption repeats a queued post.
  voicePresentCheck,
  duplicateCaptionCheck,
  // PLAT-931 / PLAT-929: brand palette and screenshot readability on the rendered image.
  ...VISUAL_PREFLIGHT_CHECKS,
  // PLAT-866: the AuraFlux customer-production video standard, at Approve for new drafts.
  ...AF_VIDEO_PREFLIGHT_CHECKS,
  // Rob 12/6: per-platform spec values as checks (LinkedIn, Instagram, Google Business, YouTube). New posts only.
  ...SPEC_PREFLIGHT_CHECKS
];
var SOCIAL_PREFLIGHT_CHECKS = SOCIAL_PREFLIGHT_CHECKS_BASE.map((c) => c.required === void 0 ? __spreadProps(__spreadValues({}, c), { required: true }) : c);
var registry = null;
function socialPreflightRegistry() {
  if (!registry) registry = createPreflightRegistry(SOCIAL_PREFLIGHT_CHECKS, { sourceOf: socialPreflightSource, sourceLabel: socialSourceLabel });
  return registry;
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
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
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
      desk: (_c = (_a2 = opts.cause) == null ? void 0 : _a2.desk) != null ? _c : ((_b = opts.notify) == null ? void 0 : _b.desk) || "Social",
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
  return __spreadValues({ record, post: out.input.post, changed }, out.input.facts ? { facts: out.input.facts } : {});
}
async function socialPreflightResults(record, input, target) {
  var _a2;
  const failures = ((_a2 = record.attempts[record.attempts.length - 1]) == null ? void 0 : _a2.failures) || [];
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
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const registry2 = createPreflightRegistry([publishPlatformIdCheck]);
  const input = { post: opts.post, stage: "publish", facts: { publishProof: { ok: false, reason: opts.reason } } };
  const out = await runPreflightWithRetries({
    registry: registry2,
    input,
    target: { kind: socialPreflightKind(opts.post, "publish"), channel: String(opts.post.channel || "").toLowerCase() },
    now: opts.now,
    fingerprint: (i) => socialPreflightFingerprint(i.post, "publish"),
    // PLAT-876: the publish check's cause names the channel's publisher and is appended to the
    // post's earlier causes (this record replaces ai_meta.preflight, so without `previous` the
    // causes of every earlier run on the post were lost).
    cause: {
      desk: (_c = (_a2 = opts.cause) == null ? void 0 : _a2.desk) != null ? _c : ((_b = opts.notify) == null ? void 0 : _b.desk) || "Social",
      brand: (_f = (_d = opts.cause) == null ? void 0 : _d.brand) != null ? _f : ((_e = opts.notify) == null ? void 0 : _e.brand) || "",
      workspace: (_h = (_g = opts.cause) == null ? void 0 : _g.workspace) != null ? _h : String(opts.post.workspaceId || ""),
      itemId: String(opts.post.id || ""),
      generator: ((_i = opts.cause) == null ? void 0 : _i.generator) !== void 0 ? opts.cause.generator : __spreadValues({ fn: "publishSocialPost", pkg: "@hskrg/social" }, opts.post.channel ? { template: `channel:${String(opts.post.channel).toLowerCase().slice(0, 30)}` } : {}),
      inputs: (i) => {
        var _a3, _b2, _c2, _d2, _e2, _f2;
        return { channel: String(i.post.channel || "").toLowerCase().slice(0, 30) || null, hasExternalId: Boolean((_b2 = (_a3 = i.facts) == null ? void 0 : _a3.publishProof) == null ? void 0 : _b2.externalId), hasUrl: Boolean((_d2 = (_c2 = i.facts) == null ? void 0 : _c2.publishProof) == null ? void 0 : _d2.url), proofOk: ((_f2 = (_e2 = i.facts) == null ? void 0 : _e2.publishProof) == null ? void 0 : _f2.ok) === true };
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
  FEED_REUSE_CHANNELS,
  feedReuseRule,
  adaptFeedCopy,
  feedSlotKey,
  planFeedPacks,
  expectedFeedPreflight,
  YOUTUBE_THUMBNAIL_MAX_BYTES,
  thumbnailContentType,
  fitYouTubeThumbnail,
  YOUTUBE_THUMBNAIL_MIN_WIDTH,
  remediateYouTubeThumbnail,
  youtubeThumbnailForUpload,
  withResearchedContentType,
  truncateAtWord,
  youtubeTitleFromCaption,
  socialCodeFixBodyProblem,
  stripHashtags,
  dropBannedSentences,
  nextFreeDay,
  postScriptWords,
  revoiceWordBand,
  postPaceVerdict,
  revoiceRefusal,
  paceRetimeRefusal,
  socialDirectiveSupport,
  formatMediaMisfit,
  applySocialDirectives,
  FINAL_QA_MODEL,
  FINAL_QA_PROMPT_VERSION,
  SOCIAL_VIDEO_RENDER_VERSION,
  SOCIAL_PACKAGE_VERSION,
  SOCIAL_VIDEO_LEGACY_RENDER_CUTOFF,
  currentSocialRenderVersion,
  renderedByDesk,
  socialRenderVersionOf,
  socialVideoRenderOutdated,
  socialCausePart,
  socialCauseGenerator,
  socialCauseInputs,
  appendFixGapsCauses,
  PALETTE_MAX_DELTA_E,
  PALETTE_MIN_SHARE,
  PALETTE_MAX_OFF_SHARE,
  FEED_DISPLAY_WIDTH_PX,
  SCREENSHOT_MIN_FEED_TEXT_PX,
  rgbToHex,
  hexToRgb,
  deltaE,
  imageColorStats,
  paletteProblem,
  estimateTextLineHeightPx,
  feedTextHeightPx,
  brandPaletteCheck,
  screenshotReadableCheck,
  VISUAL_PREFLIGHT_CHECKS,
  isScreenshotImage,
  UNAPPROVED_VIDEO_PREFIX,
  APPROVED_VIDEO_PREFIX,
  UNAPPROVED_VIDEO_RETENTION_MS,
  videoObjectKey,
  approvedVideoKey,
  rewriteVideoUrl,
  unapprovedVideoKeysToDelete,
  moveVideoToApprovedPrefix,
  SOCIAL_SOURCE_TYPES,
  RENDER_SOURCES,
  AF_RENDER_SOURCES,
  SOCIAL_SOURCE_EVENT,
  socialPostSource,
  sourceStampBoundTo,
  socialPreflightSource,
  socialSourceLabel,
  ownerUploadSourceStamp,
  parseSocialSourceStamp,
  withSocialSourceStamp,
  platformRenderSourceMeta,
  afVideoStandardScope,
  afResolutionCheck,
  afCaptionsSafeCheck,
  afFeaturesCheck,
  afCropUpscaleCheck,
  afAvSyncCheck,
  AF_VIDEO_PREFLIGHT_CHECKS,
  SOCIAL_SPEC_CUTOFF,
  SOCIAL_SPEC_CUTOFF_LABEL,
  SOCIAL_SPEC_CHECK_IDS,
  createdBeforeSpecCutoff,
  isUploadedVideo,
  newPostRuleScope,
  legacyUploadScope,
  recordPredatesSpecCutoff,
  linkedinLengthCheck,
  linkedinSizeCheck,
  instagramLinkInBioCheck,
  instagramFeedWidthCheck,
  gbpAspectCheck,
  gbpButtonLinkCheck,
  youtubeThumbnailRequiredCheck,
  SPEC_PREFLIGHT_CHECKS,
  socialVoicePresence,
  voicePresentCheck,
  DUPLICATE_CAPTION_STATUSES,
  normalizeQueuedCaption,
  duplicateCaptionIds,
  duplicateCaptionCheck,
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
