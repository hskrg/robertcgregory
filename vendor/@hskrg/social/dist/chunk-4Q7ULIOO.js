import {
  fillSlotKey
} from "./chunk-TVO64ONP.js";
import {
  FEED_IMAGE_REQUIRED_CHANNELS,
  SCREENSHOT_MIN_FEED_TEXT_PX,
  socialPreflightKind,
  socialPreflightRegistry
} from "./chunk-7EASVVGR.js";
import {
  SOCIAL_VIDEO_RENDER_VERSION,
  socialVideoRenderOutdated
} from "./chunk-X3AH7HJ6.js";
import {
  VIDEO_SHAKE_MAX_PX
} from "./chunk-4YJTYG4G.js";
import {
  BANNED_HASHTAGS,
  DEFAULT_NO_EMOJI_CHANNELS,
  PRIMARY_KEYWORD_CHANNELS,
  SHORT_MAX_WORDS_PER_SECOND,
  SHORT_MIN_SCENE_SECONDS,
  SHORT_MIN_SECONDS,
  SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS,
  SOCIAL_HASHTAGS_MAX,
  SOCIAL_HASHTAG_LIMITS,
  YOUTUBE_DESCRIPTION_MIN_WORDS,
  YOUTUBE_LONG_MIN_TAGS,
  dedupeHashtags,
  dropSentencesWith,
  findEmoji,
  hashtagsIn,
  shortScriptGate,
  socialPostIsShort,
  stripEmoji,
  stripGbpHashtags,
  voiceoverScriptOf
} from "./chunk-OHIRWCWI.js";
import {
  SOCIAL_CHANNEL_RULES,
  conformTargetFor,
  preflightHash,
  runPreflight,
  socialChannelOf,
  strictSizeProblem
} from "./chunk-BGXPXL3N.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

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
  var _a;
  const rows = (_a = json == null ? void 0 : json.results) != null ? _a : [];
  return rows.filter((r) => {
    var _a2, _b;
    return r.id && ((_a2 = r.urls) == null ? void 0 : _a2.raw) && ((_b = r.links) == null ? void 0 : _b.download_location);
  }).map((r) => {
    var _a2, _b, _c, _d, _e, _f;
    return {
      id: String(r.id),
      thumb: ((_a2 = r.urls) == null ? void 0 : _a2.small) || ((_b = r.urls) == null ? void 0 : _b.thumb) || "",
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
  var _a, _b;
  const r = json;
  const [result] = mapUnsplashResults({ results: r ? [r] : [] }, utmSource);
  if (!result || !((_a = r == null ? void 0 : r.urls) == null ? void 0 : _a.raw) || !((_b = r.links) == null ? void 0 : _b.download_location)) return null;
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
  var _a;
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
    (_a = input.onTracked) == null ? void 0 : _a.call(input, { photoId: photo.result.id, ok: trackedOk });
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
  var _a, _b, _c, _d;
  const ch2 = channelKey(channel);
  const noEmoji = ((_a = opts.noEmojiChannels) != null ? _a : DEFAULT_NO_EMOJI_CHANNELS).map(channelKey);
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
  var _a, _b;
  const maxDays = Math.max(0, (_a = opts.maxDaysApart) != null ? _a : 0);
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
  var _a, _b, _c, _d, _e;
  const groups = { kit: [], catalog: [], compare: [], seasonal: [], local: [], blog: [], capability: [], fact: [] };
  const kit = src.kit || {};
  const kitLists = [(_b = (_a = kit.growth) == null ? void 0 : _a.smm) == null ? void 0 : _b.angles, (_d = (_c = kit.growth) == null ? void 0 : _c.ads) == null ? void 0 : _d.hooks, (_e = kit.icp) == null ? void 0 : _e.pains].map((l) => (l || []).map(cleanIdeaText).filter(Boolean));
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
  var _a;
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
    if (Number.isFinite(t)) u.last.set(k, Math.max((_a = u.last.get(k)) != null ? _a : -Infinity, t));
    if (isVideoPost(p)) u.video.add(k);
  }
  return out;
}
function planIdeasForSlots(opts) {
  var _a;
  const tz = opts.timeZone || "America/New_York";
  const recentMs = ((_a = opts.recentDays) != null ? _a : 90) * DAY_MS;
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
      var _a2, _b;
      const u = uses.get(c);
      if ((_a2 = u == null ? void 0 : u.month.get(month)) == null ? void 0 : _a2.has(k)) return true;
      if (slot.video && (u == null ? void 0 : u.video.has(k))) return true;
      return Boolean((_b = planned.get(`${c}|${month}`)) == null ? void 0 : _b.has(k));
    });
    const lastUse = (k) => Math.max(-Infinity, ...channels.map((c) => {
      var _a2, _b;
      return (_b = (_a2 = uses.get(c)) == null ? void 0 : _a2.last.get(k)) != null ? _b : -Infinity;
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
  var _a;
  const tz = opts.timeZone || "America/New_York";
  const recentMs = ((_a = opts.recentDays) != null ? _a : 90) * DAY_MS;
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
  var _a, _b, _c;
  const base = policy || {};
  const ch2 = ((_a = base.channels) == null ? void 0 : _a[String(channel || "").toLowerCase()]) || {};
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
  if (isVideoPost(post)) return null;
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
  const skip = new Set(opts.excludeIds || []);
  const counts = emptyMixCounts();
  let unknown = 0;
  for (const p of posts) {
    if (skip.has(p.id) || String(p.channel || "").toLowerCase() !== channel || DEAD2.has(String(p.status || "").toLowerCase())) continue;
    if (!month || monthKey2(postTime(p), tz) !== month) continue;
    if (isVideoPost(p)) continue;
    const s = postImageMixSource(p);
    if (s) counts[s] += 1;
    else if ((p.imageUrls || []).some((u) => String(u || "").trim())) unknown += 1;
  }
  return { month, counts, total: IMAGE_MIX_SOURCES.reduce((n, s) => n + counts[s], 0), unknown };
}
function imageSourceOrder(input) {
  var _a;
  const rule = input.rule || {};
  const maxShare = clampShare((_a = rule.maxShare) != null ? _a : DEFAULT_IMAGE_MIX_MAX_SHARE);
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
  var _a, _b;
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
  const per = Math.max(1, (_a = opts.perSource) != null ? _a : 3);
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
        var _a2;
        offTopic.push(reason);
        (_a2 = opts.onRelevanceSkip) == null ? void 0 : _a2.call(opts, img, reason);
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
  var _a;
  const tz = opts.timeZone || "America/New_York";
  const maxShare = clampShare((_a = opts.maxShare) != null ? _a : DEFAULT_IMAGE_MIX_MAX_SHARE);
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
  var _a;
  try {
    const p = new URL(url).pathname;
    return poolWords(((_a = p.split("/").pop()) == null ? void 0 : _a.replace(/\.[a-z0-9]+$/i, "")) || "");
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
  var _a;
  const rows = posts.filter((p) => !isVideoPost(p) && !DEAD3.has(String(p.status || "").toLowerCase()) && String(p.status || "") !== "draft").map((p) => {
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
        imagePool: { source: "recycled", originalSource: (_a = prov.imageSource) != null ? _a : null }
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
  var _a, _b, _c;
  const raw = ((_a = json == null ? void 0 : json.results) != null ? _a : []).filter((r) => {
    var _a2, _b2;
    return r.id && ((_a2 = r.urls) == null ? void 0 : _a2.raw) && ((_b2 = r.links) == null ? void 0 : _b2.download_location);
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
  var _a;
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
  if ((_a = src.recycle) != null ? _a : src.kind === "client") for (const r of recycledPoolImages(src.posts || [])) push(r);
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
  var _a;
  const channel = String(opts.channel || "").toLowerCase();
  const use = imageSourcesUsedOnChannel(opts.posts, { channel, at: opts.at, timeZone: opts.timeZone, minDays: (_a = opts.minDays) != null ? _a : RECYCLE_MIN_DAYS, excludeIds: opts.excludeIds });
  const exclude = new Set((opts.exclude || []).map((u) => imageSourceKey(u) || String(u).toLowerCase()).filter(Boolean));
  const canvas = channelCanvas(channel);
  const banned = opts.bannedSources || [];
  const seen = /* @__PURE__ */ new Set();
  const ranked = [];
  pool.forEach((img, i) => {
    var _a2;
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
        (_a2 = opts.onRelevanceSkip) == null ? void 0 : _a2.call(opts, img, off);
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
    var _a, _b, _c;
    const posts = [...opts.posts, ...planned];
    const rankOpts = {
      channel: slot.channel,
      at: slot.scheduledAt,
      posts,
      topic: slot.topic,
      body: slot.body,
      timeZone: opts.timeZone,
      minDays: opts.minDays,
      allowAi: (_a = opts.allowAi) == null ? void 0 : _a.call(opts, slot.channel),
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
  var _a;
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
    const avail = rankImagePool(own, { channel: g.channel, at: first.scheduledAt, posts: opts.posts, timeZone: tz, minDays: opts.minDays, allowAi: (_a = opts.allowAi) == null ? void 0 : _a.call(opts, g.channel), bannedSources: opts.bannedSources });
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
  return /^(short|reel)$/i.test(String(p.format || "")) || isVideoPost(p) && !/^video$/i.test(String(p.format || ""));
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
  var _a, _b;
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
      caption: (_a = opts.caption) != null ? _a : String(m.caption || ""),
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
  var _a;
  const log = deps.log || (() => void 0);
  const due = gbpProfileVideosDue({ posts: deps.posts, now: deps.now }).slice(0, Math.max(0, (_a = deps.max) != null ? _a : 4));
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
  var _a;
  const meta = post.aiMeta || {};
  if (post.videoUrl) return `video:${keyOfUrl(post.videoUrl)}`;
  const group = typeof meta.videoGroupId === "string" ? meta.videoGroupId : "";
  if (group) return `pack:${group}`;
  const pack = meta.feedPack && typeof meta.feedPack === "object" ? meta.feedPack : null;
  const src = keyOfUrl(pack == null ? void 0 : pack.assetUrl) || keyOfUrl(meta.imageSourceUrl) || keyOfUrl(meta.imageOriginalUrl) || keyOfUrl((_a = post.imageUrls) == null ? void 0 : _a[0]);
  return src ? `image:${src}` : "";
}
function imageSourceKey(url) {
  return keyOfUrl(url).replace(/^https?:\/\//, "").replace(/^www\./, "");
}
function imageSourceKeysOf(post) {
  var _a;
  const meta = post.aiMeta || {};
  const pack = meta.feedPack && typeof meta.feedPack === "object" ? meta.feedPack : null;
  const keys = [pack == null ? void 0 : pack.assetUrl, meta.imageSourceUrl, meta.imageOriginalUrl, meta.galleryUrl, (_a = post.imageUrls) == null ? void 0 : _a[0]].map(imageSourceKey).filter(Boolean);
  return [...new Set(keys)];
}
var IMAGE_TAKEN = /* @__PURE__ */ new Set(["draft", "approved", "scheduled", "publishing", "published", "partial"]);
function imageSourcesUsedOnChannel(posts, opts) {
  var _a, _b, _c;
  const tz = opts.timeZone || "America/New_York";
  const minDays = (_a = opts.minDays) != null ? _a : RECYCLE_MIN_DAYS;
  const channel = String(opts.channel || "").toLowerCase();
  const atMs2 = opts.at ? opts.at instanceof Date ? opts.at.getTime() : Date.parse(String(opts.at)) : Date.now();
  const month = monthOf(Number.isFinite(atMs2) ? new Date(atMs2) : null, tz);
  const day = Number.isFinite(atMs2) ? new Date(atMs2).toISOString().slice(0, 10) : "";
  const skip = new Set(opts.excludeIds || []);
  const blocked = /* @__PURE__ */ new Set();
  const onChannel = /* @__PURE__ */ new Map();
  const monthAnyChannel = /* @__PURE__ */ new Map();
  for (const p of posts) {
    if (skip.has(p.id) || isVideoPost(p)) continue;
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
    const mb = use.monthAnyChannel.get(b.key) || 0;
    if (ma !== mb) return ma - mb;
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
  var _a;
  const tz = opts.timeZone || "America/New_York";
  const month = monthOf(candidate.scheduledAt, tz);
  const video = isVideoPost(candidate);
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  const newestFirst = [...existing].sort((a, b) => (Number.isFinite(runAtMs(b)) ? runAtMs(b) : 0) - (Number.isFinite(runAtMs(a)) ? runAtMs(a) : 0));
  for (const p of newestFirst) {
    if (p.id === candidate.id || p.channel !== candidate.channel || !LIVE.has(String(p.status || ""))) continue;
    const at = runAtMs(p);
    const sameMonth = Boolean(month) && monthOf(Number.isFinite(at) ? new Date(at) : null, tz) === month;
    if (!sameMonth && !(video && isVideoPost(p))) continue;
    const key = socialIdeaKey(p);
    const text = socialIdeaText(p);
    if (!key || !text || seen.has(key)) continue;
    seen.add(key);
    out.push({ text, at: Number.isFinite(at) ? at : 0 });
  }
  return out.sort((a, b) => b.at - a.at).slice(0, (_a = opts.limit) != null ? _a : 60).map((o) => o.text);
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
  var _a, _b;
  const maxChars = (_a = opts.maxChars) != null ? _a : 390;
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
function isVideoPost(post) {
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
  var _a;
  const tz = opts.timeZone || "America/New_York";
  const minDays = (_a = opts.minDays) != null ? _a : RECYCLE_MIN_DAYS;
  const month = monthOf(candidate.scheduledAt, tz);
  const asset = socialAssetKey(candidate);
  const content = socialContentHash(candidate.caption);
  const idea = socialIdeaKey(candidate);
  const video = isVideoPost(candidate);
  const candMs = candidate.scheduledAt ? candidate.scheduledAt instanceof Date ? candidate.scheduledAt.getTime() : Date.parse(String(candidate.scheduledAt)) : NaN;
  for (const p of existing) {
    if (p.id === candidate.id || p.channel !== candidate.channel) continue;
    if (!LIVE.has(String(p.status || ""))) continue;
    const atMs2 = runAtMs(p);
    const sameMonth = Boolean(month) && monthOf(Number.isFinite(atMs2) ? new Date(atMs2) : null, tz) === month;
    const sameAsset = Boolean(asset) && socialAssetKey(p) === asset;
    const sameCopy = Boolean(content) && socialContentHash(p.caption) === content;
    const sameIdea = Boolean(idea) && socialIdeaKey(p) === idea;
    if (video && (isVideoPost(p) || sameAsset)) {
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
  const num = (v) => typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() && Number.isFinite(Number(v)) ? Number(v) : null;
  const direct = num(m.engagement);
  if (direct !== null) return direct;
  for (const key of ["engagement", "metrics", "insights"]) {
    const o = m[key];
    if (!o || typeof o !== "object") continue;
    const r = o;
    for (const k of ["score", "engagement", "total"]) if (num(r[k]) !== null) return num(r[k]);
    const parts = ["likes", "reactions", "comments", "shares", "saves", "clicks"].map((k) => num(r[k])).filter((v) => v !== null);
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
  var _a;
  const days = (_a = input.days) != null ? _a : RECYCLE_WINDOW_DAYS;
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
  if (isVideoPost(c)) {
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
    const type = /^video$/i.test(String(p.format || "")) ? "long" : isVideoPost(p) || lane ? "short" : "image";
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
  var _a, _b, _c, _d, _e;
  const tz = opts.timeZone || "America/New_York";
  const minDays = (_a = opts.minDays) != null ? _a : RECYCLE_MIN_DAYS;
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
    const feedLive = live.filter((p) => p.channel === channel && !isVideoPost(p) && monthOf(Number.isFinite(runAtMs(p)) ? new Date(runAtMs(p)) : null, tz) === month);
    const already = feedLive.filter((p) => typeof (p.aiMeta || {}).recycledFrom === "string").length;
    let left = monthWordAllowance(feedLive.length + group.length, { maxShare: share }) - already;
    if (left <= 0) continue;
    const candidates = live.filter((p) => {
      var _a2;
      return p.channel === channel && String(p.status) === "published" && !isVideoPost(p) && String(((_a2 = p.imageUrls) == null ? void 0 : _a2[0]) || "").trim();
    }).map((p) => ({ p, e: engagement(p), root: rootOf(p) })).sort((a, b) => {
      var _a2, _b2;
      return ((_a2 = b.e) != null ? _a2 : -Infinity) - ((_b2 = a.e) != null ? _b2 : -Infinity) || runAtMs(a.p) - runAtMs(b.p);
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
          var _a2;
          return (_a2 = lastRun.get(k)) != null ? _a2 : -Infinity;
        }));
        return at - last2 >= minDays * DAY_MS2;
      });
      if (!hit) continue;
      const last = Math.max(...keysOf(hit.p).map((k) => {
        var _a2;
        return (_a2 = lastRun.get(k)) != null ? _a2 : -Infinity;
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
  var _a, _b;
  const out = {};
  for (const r of rows) {
    const b = out[_a = r.brand] || (out[_a] = {});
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
    const pass = exp.filter((e) => e.expect === "pass" && e.checkId !== "month.repeat").map((e) => `${e.checkId} (${e.how})`);
    const later = exp.filter((e) => e.expect !== "pass").map((e) => e.checkId);
    const rule = feedReuseRule(ch2, opts);
    const feed = rule.channel !== "youtube" && rule.channel !== "tiktok";
    lines.push(
      feed ? `    ${ch2.padEnd(16)} ${c.n} placement(s), ${c.reused} reused: expected pass on ${pass.join("; ")}; decided at --apply: ${later.join(", ") || "none"}` : `    ${ch2.padEnd(16)} ${c.n} placement(s), ${c.reused} reused: the Short pack's checks (video.render-version, video.shake, media.channel-aspect 9:16, text.*) run per placement at --apply`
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
    var _a, _b;
    const title = String(r.title || r.checkId || "Check").trim();
    const why = String(r.whyFailed || "").trim();
    const how2 = String(((_a = r.whatItTakes) == null ? void 0 : _a.criteria) || "").trim();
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
  var _a;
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
    const masterImage = ((_a = master == null ? void 0 : master.imageUrls) == null ? void 0 : _a[0]) || "";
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
  var _a, _b, _c;
  const rc = deps.recycle;
  const createDraft = rc.createDraft || ((_a = deps.feedReuse) == null ? void 0 : _a.createDraft);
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
  var _a;
  if (isVideoPost(p)) return false;
  if (!String(((_a = p.imageUrls) == null ? void 0 : _a[0]) || "").trim()) return false;
  const f = String(p.format || "feed").toLowerCase();
  return f === "" || f === "feed";
}
var REPEAT_CHECK = /^month\.repeat-/;
var HARD_REMAKE_GUARD = /Staff screens cannot be used|Only the Rob-HSKRG voice|Pre-render validation failed/i;
var REMAKE_FAIL_CHECKS = /* @__PURE__ */ new Set(["video.hard-guard", "video.render-version"]);
function missingRequiredImage(p, channels) {
  if (!channels.includes(String(p.channel || "").toLowerCase())) return false;
  if (String(p.videoUrl || "").trim() || isVideoPost(p)) return false;
  const f = String(p.format || "feed").toLowerCase();
  if (f !== "" && f !== "feed" && f !== "carousel") return false;
  return !(p.imageUrls || []).some((u) => String(u || "").trim());
}
function channelLabel(channel) {
  const c = String(channel || "");
  return c === "linkedin" ? "LinkedIn" : c === "tiktok" ? "TikTok" : c === "youtube" ? "YouTube" : c.charAt(0).toUpperCase() + c.slice(1);
}
async function runMonthFill(deps) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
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
    var _a2, _b2, _c2, _d2;
    const ideaPool = await poolTexts();
    let cursor;
    const total = { drafted: 0, skipped: 0 };
    const ideaLines = avoidIdeas ? avoidIdeasDirection(avoidIdeas, { maxLines: Math.max(1, 12 - wordAvoid.length) }) : [];
    const g = ideaLines.length ? { prompts: (guidance == null ? void 0 : guidance.prompts) || [], mustAvoid: [...wordAvoid, ...ideaLines] } : guidance;
    const channelRules = deps.spec ? channelRulesFor(await store.listSocialPosts(workspaceId, 2e3), avoidIdeas, extra.problems) : void 0;
    for (let i = 0; i < ((_a2 = deps.maxChunks) != null ? _a2 : 40); i++) {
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
      await Promise.resolve((_a = deps.onIdeaShortfall) == null ? void 0 : _a.call(deps, rows)).catch(() => void 0);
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
    var _a2;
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
    for (const l of plan.leftover) log(`lane reuse ${l.channel} ${(_a2 = isoOf2(l.slot.scheduledAt)) == null ? void 0 : _a2.slice(0, 10)}: open (${l.reason})`);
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
    const skip = packs.flatMap((p) => p.siblings.map(feedSlotKey));
    log(`feed reuse: ${packs.length} pack(s), ${skip.length} placement(s) reuse a master image`);
    lastImage = await fillAll("image", [...skip, ...recycledKeys]);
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
    var _a2;
    const pack = feedPackOf(p);
    if ((pack == null ? void 0 : pack.id) && store.updateSocialPost) {
      const mate = all.find(
        (x) => {
          var _a3, _b2;
          return x.id !== p.id && ((_a3 = feedPackOf(x)) == null ? void 0 : _a3.id) === pack.id && !x.videoUrl && String(((_b2 = x.imageUrls) == null ? void 0 : _b2[0]) || "").trim() && ["draft", "scheduled"].includes(String(x.status));
        }
      );
      const url = String(((_a2 = mate == null ? void 0 : mate.imageUrls) == null ? void 0 : _a2[0]) || "");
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
    var _a2;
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
      if (!repeat.repeat && aiAllowedOn(p) === false && String((p.aiMeta || {}).imageSource || "") === "ai" && String(((_a2 = p.imageUrls) == null ? void 0 : _a2[0]) || "").trim()) {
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
      freed.push({ row: r, channel: p.channel, at, video: isVideoPost(p) });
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
var VIDEO_FORMATS = /* @__PURE__ */ new Set(["short", "reel", "video"]);
var YOUTUBE_THUMBNAIL_MAX_BYTES = 2 * 1024 * 1024;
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
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
  const channel = ch(input.channel);
  const rule = SOCIAL_CHANNEL_RULES[channel];
  const format = ch(input.format || "") || (channel === "youtube" || channel === "tiktok" ? "short" : "feed");
  const video = VIDEO_FORMATS.has(format) || channel === "tiktok" || channel === "youtube";
  const feed = feedReuseRule(channel, { noEmojiChannels: (_a = brand.noEmojiChannels) != null ? _a : DEFAULT_NO_EMOJI, linkUrl: (_b = input.linkUrl) != null ? _b : null, env: input.env });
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
      thumbnailMaxBytes: channel === "youtube" ? YOUTUBE_THUMBNAIL_MAX_BYTES : null,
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
      brandPalette: [...brand.palette || []],
      screenshotMinFeedTextPx: SCREENSHOT_MIN_FEED_TEXT_PX,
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
      customerLanguage: { noCannedHook: true, openingSubstance: true, noCatalogCopy: true },
      brandWords: (brand.wordRules || []).map((r) => ({ word: r.word, maxPerPost: 1, maxShare: r.maxShare, prompt: r.prompt, avoid: [...r.avoid || []] })),
      marketingBan: (_l = brand.marketingBan) != null ? _l : null,
      brandKey: (_m = brand.brandKey) != null ? _m : null,
      otherBrands: brand.brandOtherBrands || [],
      productFacts: [...brand.productFacts || []],
      comingSoon: (brand.comingSoonClaims || []).map((c) => c.feature).filter(Boolean),
      notOffered: [...brand.notOffered || []],
      keepBodyOnFix: true,
      hashtagRange: SOCIAL_HASHTAG_LIMITS[channel] ? { min: Math.min(SOCIAL_HASHTAG_LIMITS[channel].min, Math.min(SOCIAL_HASHTAG_LIMITS[channel].max, maxHashtags)), max: Math.min(SOCIAL_HASHTAG_LIMITS[channel].max, maxHashtags) } : null,
      bannedHashtags: BANNED_HASHTAGS.map((t2) => `#${t2}`),
      noCompoundHashtags: true,
      shortsHashtag: channel === "youtube" && (format === "short" || format === "reel"),
      brandNames: [...brand.brandNames || []],
      primaryKeywordRequired: PRIMARY_KEYWORD_CHANNELS.includes(channel),
      bannedPhrases: [...brand.bannedPhrases || []],
      linksOnce: true,
      bulletsOnLines: true,
      youtubeDescription: channel === "youtube" ? { minWords: YOUTUBE_DESCRIPTION_MIN_WORDS, chapters: true, minTagsWhenStored: YOUTUBE_LONG_MIN_TAGS } : null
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
  var _a;
  const out = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (ch(p.channel) !== probe.channel) continue;
    const url = String(p.videoUrl || ((_a = p.imageUrls) == null ? void 0 : _a[0]) || "").trim();
    if (!url) continue;
    const r = monthRepeatOnPlatform(__spreadProps(__spreadValues({}, probe), { imageUrls: p.imageUrls, videoUrl: p.videoUrl || probe.videoUrl, aiMeta: p.aiMeta }), [p], { timeZone });
    if (r.repeat && r.kind === "asset") out.add(String((p.aiMeta || {}).imageOriginalUrl || url));
  }
  return [...out];
}
function channelSpecPrompt(spec, opts = {}) {
  var _a;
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
  if (t.primaryKeywordRequired) mustSay.push("Open with this post's researched primary keyword, word for word, within the first 100 characters.");
  if (t.brandNames.length) mustSay.push(`Name ${t.brandNames[0]} once or twice in the copy.`);
  if (t.shortsHashtag) mustSay.push("Include #Shorts in the hashtags.");
  for (const w of t.brandWords) mustSay.push(w.prompt);
  const mustAvoid = [
    ...t.bannedWords.map((w) => `"${w}"`),
    ...t.bannedPhrases.map((w) => `"${w}"`),
    ...t.brandWords.flatMap((w) => w.avoid.map((a) => `"${a}"`)),
    ...t.comingSoon.map((c) => `Promoting "${c}" (not offered yet)`),
    ...t.notOffered.map((c) => `Claiming ${c} (not offered)`),
    ...m.bannedSources.map((b) => b.reason)
  ];
  const words2 = mustAvoid.length ? [`Never use or claim: ${mustAvoid.join(", ")}`] : [];
  const ideas = spec.repetition.avoidIdeas.slice(0, (_a = opts.maxIdeas) != null ? _a : 12);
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
  var _a, _b;
  const problems = [];
  const add = (checkId, message) => problems.push({ checkId, field: PREFLIGHT_SPEC_FIELDS[checkId] || MONTH_FILL_SPEC_FIELDS[checkId] || "spec", message });
  const meta = post.aiMeta || {};
  const image = String(((_a = post.imageUrls) == null ? void 0 : _a[0]) || "").trim();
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
  for (const f of run.failures) if (f.measured !== "not measured" && !problems.some((p) => p.checkId === f.checkId)) add(f.checkId, f.reason);
  return { ok: problems.length === 0, problems };
}
function shapeCopyToSpec(spec, text, opts = {}) {
  var _a;
  if (spec.media.kind === "video" || spec.channel === "youtube" || spec.channel === "tiktok") return { text, changes: [] };
  const noEmoji = spec.text.emoji ? [] : [spec.channel];
  const out = adaptFeedCopy(text, spec.channel, { noEmojiChannels: noEmoji, linkUrl: (_a = opts.linkUrl) != null ? _a : null });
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
  "text.canned-hook": "text.customerLanguage",
  "text.opening-substance": "text.customerLanguage",
  "text.catalog-copy": "text.customerLanguage",
  "image.current-ui": "media.currentUiOnly, media.allowedSources",
  "image.matches-caption": "media.matchCaption",
  "text.hashtag-count": "text.hashtagRange, text.maxHashtags",
  "text.hashtag-banned": "text.bannedHashtags",
  "text.hashtag-compound": "text.noCompoundHashtags",
  "youtube.shorts-hashtags": "text.shortsHashtag",
  "text.brand-named": "text.brandNames",
  "text.primary-keyword": "text.primaryKeywordRequired",
  "text.internal-jargon": "text.bannedPhrases",
  "text.duplicate-link": "text.linksOnce",
  "text.bullets-on-lines": "text.bulletsOnLines",
  "youtube.description-length": "text.youtubeDescription",
  "video.min-duration": "voice.shortPace.minSeconds, voice.shortPace.scriptWords",
  "video.voice-pace": "voice.shortPace.maxWordsPerSecond, voice.shortPace.speed",
  "video.scene-readable": "voice.shortPace.minSceneSeconds",
  "image.brand-palette": "media.brandPalette",
  "image.screenshot-readable": "media.screenshotMinFeedTextPx",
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

export {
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
  isVideoPost,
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
  finishRenderedPosts
};
