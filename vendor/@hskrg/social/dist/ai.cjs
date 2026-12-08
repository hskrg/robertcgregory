"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/production-switch.ts
function processEnv() {
  try {
    return typeof process !== "undefined" && process && process.env ? process.env : void 0;
  } catch (e) {
    return void 0;
  }
}
function isSocialProductionEnabled(env) {
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SOCIAL_PRODUCTION_ENV]) === "true";
  } catch (e) {
    return false;
  }
}
function assertSocialProductionEnabled(where, env) {
  if (!isSocialProductionEnabled(env)) throw new SocialProductionPausedError(where);
}
var SOCIAL_PRODUCTION_ENV, SOCIAL_PAUSED_LOG, SOCIAL_PAUSED_CODE, SocialProductionPausedError;
var init_production_switch = __esm({
  "src/production-switch.ts"() {
    "use strict";
    SOCIAL_PRODUCTION_ENV = "SOCIAL_PRODUCTION_ENABLED";
    SOCIAL_PAUSED_LOG = "social paused: SOCIAL_PRODUCTION_ENABLED not true";
    SOCIAL_PAUSED_CODE = "social_paused";
    SocialProductionPausedError = class extends Error {
      constructor(where) {
        super(`${SOCIAL_PAUSED_LOG} (${where})`);
        this.code = SOCIAL_PAUSED_CODE;
        this.paused = true;
        this.name = "SocialProductionPausedError";
      }
    };
  }
});

// ../preflight/dist/index.js
function sha256Hex(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  const len = bytes.length;
  const padded = new Uint8Array(len + 9 + 63 >> 6 << 6);
  padded.set(bytes);
  padded[len] = 128;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor(len * 8 / 4294967296));
  view.setUint32(padded.length - 4, len * 8 >>> 0);
  const h2 = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
  const w = new Uint32Array(64);
  const rotr = (x, n) => x >>> n | x << 32 - n;
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
      w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
    }
    let [a, b, c, d2, e, f, g, hh] = h2;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = e & f ^ ~e & g;
      const t1 = hh + S1 + ch + K[i] + w[i] >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = a & b ^ a & c ^ b & c;
      const t2 = S0 + maj >>> 0;
      hh = g;
      g = f;
      f = e;
      e = d2 + t1 >>> 0;
      d2 = c;
      c = b;
      b = a;
      a = t1 + t2 >>> 0;
    }
    h2[0] = h2[0] + a >>> 0;
    h2[1] = h2[1] + b >>> 0;
    h2[2] = h2[2] + c >>> 0;
    h2[3] = h2[3] + d2 >>> 0;
    h2[4] = h2[4] + e >>> 0;
    h2[5] = h2[5] + f >>> 0;
    h2[6] = h2[6] + g >>> 0;
    h2[7] = h2[7] + hh >>> 0;
  }
  return Array.from(h2, (x) => x.toString(16).padStart(8, "0")).join("");
}
function preflightHash(text) {
  return sha256Hex(text);
}
function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c2 = n;
      for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
      crcTable[n] = c2 >>> 0;
    }
  }
  let c = 4294967295;
  for (const b of bytes) c = crcTable[(c ^ b) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
function isPng(buf) {
  return buf.length >= 8 && PNG_SIG.every((b, i) => buf[i] === b);
}
function latin1(text) {
  const safe = text.replace(/[^\x20-\x7e]/g, (ch) => `\\u${ch.charCodeAt(0).toString(16).padStart(4, "0")}`);
  return Uint8Array.from(safe, (ch) => ch.charCodeAt(0));
}
function withPngText(png, key, value) {
  if (!isPng(png)) return png;
  const ihdrLen = png[8] << 24 | png[9] << 16 | png[10] << 8 | png[11];
  const afterIhdr = 8 + 12 + ihdrLen;
  const data = new Uint8Array([...latin1(key), 0, ...latin1(value)]);
  const type = Uint8Array.from("tEXt", (c) => c.charCodeAt(0));
  const chunk = new Uint8Array(12 + data.length);
  const view = new DataView(chunk.buffer);
  view.setUint32(0, data.length);
  chunk.set(type, 4);
  chunk.set(data, 8);
  view.setUint32(8 + data.length, crc32(new Uint8Array([...type, ...data])));
  const out = new Uint8Array(png.length + chunk.length);
  out.set(png.subarray(0, afterIhdr), 0);
  out.set(chunk, afterIhdr);
  out.set(png.subarray(afterIhdr), afterIhdr + chunk.length);
  return out;
}
function readPngText(png, key) {
  if (!isPng(png)) return null;
  let at = 8;
  while (at + 8 <= png.length) {
    const len = (png[at] << 24 | png[at + 1] << 16 | png[at + 2] << 8 | png[at + 3]) >>> 0;
    const type = String.fromCharCode(png[at + 4], png[at + 5], png[at + 6], png[at + 7]);
    if (type === "IDAT" || type === "IEND") return null;
    if (type === "tEXt" && at + 8 + len <= png.length) {
      const body = png.subarray(at + 8, at + 8 + len);
      const zero = body.indexOf(0);
      if (zero > 0 && String.fromCharCode(...body.subarray(0, zero)) === key) {
        return String.fromCharCode(...body.subarray(zero + 1)).replace(/\\u([0-9a-f]{4})/g, (_, h2) => String.fromCharCode(parseInt(h2, 16)));
      }
    }
    at += 12 + len;
  }
  return null;
}
function imageSizeFromBytes(buf) {
  const u8 = buf;
  const be16 = (i) => u8[i] << 8 | u8[i + 1];
  const be32 = (i) => (u8[i] << 24 >>> 0) + (u8[i + 1] << 16 | u8[i + 2] << 8 | u8[i + 3]);
  const le16 = (i) => u8[i] | u8[i + 1] << 8;
  if (u8.length >= 24 && u8[0] === 137 && u8[1] === 80 && u8[2] === 78 && u8[3] === 71) {
    return { width: be32(16), height: be32(20), mime: "image/png" };
  }
  if (u8.length >= 10 && u8[0] === 71 && u8[1] === 73 && u8[2] === 70) {
    return { width: le16(6), height: le16(8), mime: "image/gif" };
  }
  if (u8.length >= 30 && u8[0] === 82 && u8[1] === 73 && u8[2] === 70 && u8[3] === 70 && u8[8] === 87 && u8[9] === 69) {
    const chunk = String.fromCharCode(u8[12], u8[13], u8[14], u8[15]);
    if (chunk === "VP8X") return { width: 1 + (u8[24] | u8[25] << 8 | u8[26] << 16), height: 1 + (u8[27] | u8[28] << 8 | u8[29] << 16), mime: "image/webp" };
    if (chunk === "VP8 ") return { width: le16(26) & 16383, height: le16(28) & 16383, mime: "image/webp" };
    if (chunk === "VP8L") {
      const b = (i) => u8[21 + i];
      return { width: 1 + ((b(1) & 63) << 8 | b(0)), height: 1 + ((b(3) & 15) << 10 | b(2) << 2 | (b(1) & 192) >> 6), mime: "image/webp" };
    }
    return null;
  }
  if (u8.length >= 4 && u8[0] === 255 && u8[1] === 216) {
    let i = 2;
    while (i + 9 < u8.length) {
      if (u8[i] !== 255) {
        i += 1;
        continue;
      }
      const marker = u8[i + 1];
      if (marker === 216 || marker === 1 || marker >= 208 && marker <= 215) {
        i += 2;
        continue;
      }
      const len = be16(i + 2);
      const sof = marker >= 192 && marker <= 207 && marker !== 196 && marker !== 200 && marker !== 204;
      if (sof) return { width: be16(i + 7), height: be16(i + 5), mime: "image/jpeg" };
      i += 2 + len;
    }
    return null;
  }
  return null;
}
function galleryPickConfirmed(meta) {
  const m = meta && typeof meta === "object" ? meta : {};
  if (m.galleryConfirmed === true) return true;
  const attached = typeof m.imageSourceUrl === "string" ? m.imageSourceUrl.trim() : "";
  return attached.startsWith("https://");
}
var K, OVERLAY_PNG_KEY, FIT_PNG_KEY, PNG_SIG, crcTable, imageDirective, IMAGE_DIRECTIVE, step, IMAGE_CAPTION_LADDER, IMAGE_FRAMED_LADDER, IMAGE_SIZE_LADDER, IMAGE_GALLERY_LADDER, d, WRITING_DIRECTIVE, AF_MAX_UPSCALE_RATIO, STOP;
var init_dist = __esm({
  "../preflight/dist/index.js"() {
    "use strict";
    K = new Uint32Array([
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ]);
    OVERLAY_PNG_KEY = "hskrg:overlay";
    FIT_PNG_KEY = "hskrg:fit";
    PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
    crcTable = null;
    imageDirective = (set) => ({ kind: "image", set });
    IMAGE_DIRECTIVE = {
      addCaption: imageDirective({ addCaption: true }),
      refitAddCaption: imageDirective({ refit: "canvas", addCaption: true }),
      generateAddCaption: imageDirective({ source: "generate", addCaption: true }),
      refitFramed: imageDirective({ refit: "framed" }),
      gallery: imageDirective({ source: "gallery" }),
      generateExact: imageDirective({ source: "generate", exactSize: true }),
      refitCanvas: imageDirective({ refit: "canvas" }),
      galleryExact: imageDirective({ source: "gallery", exactSize: true }),
      galleryReplace: imageDirective({ source: "gallery", replace: "unconfirmed" }),
      generateReplace: imageDirective({ source: "generate", exactSize: true, replace: "unconfirmed" }),
      dropUnconfirmed: imageDirective({ drop: "unconfirmed" })
    };
    step = (label2, directives, blocker) => ({ label: label2, directives, blocker });
    IMAGE_CAPTION_LADDER = [
      step("Add the caption band to the image (alt text from the nearest heading on a blog or newsletter picture)", [IMAGE_DIRECTIVE.addCaption], "missing-generator-option"),
      step("Refit the image to the canvas, then add the caption", [IMAGE_DIRECTIVE.refitAddCaption], "missing-generator-option"),
      step("Make a new image with the caption", [IMAGE_DIRECTIVE.generateAddCaption], "missing-generator-option")
    ];
    IMAGE_FRAMED_LADDER = [
      step("Refit to the platform canvas, framed", [IMAGE_DIRECTIVE.refitFramed], "source-material"),
      step("Pick another gallery image", [IMAGE_DIRECTIVE.gallery], "missing-asset"),
      step("Make a new image at the exact channel size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
    ];
    IMAGE_SIZE_LADDER = [
      step("Refit the media to the channel canvas", [IMAGE_DIRECTIVE.refitCanvas], "source-material"),
      step("Pick another gallery image at the channel size", [IMAGE_DIRECTIVE.galleryExact], "missing-asset"),
      step("Make a new image at the exact size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
    ];
    IMAGE_GALLERY_LADDER = [
      step("Swap the image for a confirmed pick from the brand gallery", [IMAGE_DIRECTIVE.galleryReplace], "missing-asset"),
      step("Make a new image at the exact size (Staff-made images are confirmed)", [IMAGE_DIRECTIVE.generateReplace], "missing-generator-option"),
      step("Drop the unconfirmed image so a person picks one", [IMAGE_DIRECTIVE.dropUnconfirmed], "missing-asset")
    ];
    d = (kind, set) => ({ kind, set });
    WRITING_DIRECTIVE = {
      footer: d("email", { repair: "footer" }),
      headers: d("email", { repair: "unsubscribe-headers" }),
      rebuild: d("email", { repair: "rebuild-footer" }),
      refreshSettings: d("email", { refresh: "settings" }),
      refreshSender: d("email", { refresh: "sender" }),
      senderCompany: d("email", { senderFallback: "company" }),
      refreshSuppression: d("publish", { refresh: "suppression" }),
      skipRecipient: d("publish", { skipRecipient: true }),
      stopRecipient: d("publish", { stopRecipient: true }),
      holdSettings: d("publish", { hold: "settings" }),
      unlink: d("link", { repair: "unlink-gone" }),
      rewrite: (target) => d("text", { repair: "rewrite", target }),
      regenerate: d("text", { repair: "regenerate", strict: true }),
      drop: (target) => d("text", { repair: "drop-sentences", target }),
      dashes: d("text", { repair: "dashes" }),
      firstPerson: d("text", { repair: "first-person-singular" }),
      mergeFallbacks: d("text", { repair: "merge-fallbacks" }),
      opener: d("text", { repair: "opener" }),
      placeholderValues: d("text", { repair: "placeholder-values" }),
      doubledWords: d("text", { repair: "doubled-words" }),
      signOff: d("text", { repair: "sign-off" }),
      subjectLength: d("text", { repair: "subject-length" })
    };
    AF_MAX_UPSCALE_RATIO = 1.75;
    STOP = new Set(
      "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
    );
  }
});

// src/creative-specs.ts
function gbp4x3Enabled(env = process.env) {
  return !/^(0|false|no|off)$/i.test(String(env.SOCIAL_GBP_4X3 || "").trim());
}
function creativePresetFor(input) {
  const byId = (id) => CREATIVE_PRESETS.find((p) => p.id === id) || null;
  const fmt = String(input.format || "feed");
  if (input.thumbnail) return input.channel === "youtube" ? byId("youtube-thumbnail") : null;
  if (input.channel === "linkedin" && input.kind === "image") {
    return input.linkUrl ? byId("linkedin-link") : byId("linkedin-image");
  }
  if (input.channel === "google_business") {
    if (input.kind !== "image") return null;
    return gbp4x3Enabled(input.env) ? byId("gbp-photo-4x3") : byId("gbp-photo");
  }
  if (input.channel === "youtube") {
    if (input.kind !== "video") return null;
    return fmt === "short" ? byId("youtube-short") : byId("youtube-long");
  }
  if (input.channel === "instagram") {
    if (fmt === "story") return input.kind === "video" ? byId("instagram-story-video") : byId("instagram-story-image");
    if (input.kind === "video") return byId("instagram-reel");
    return byId("instagram-feed");
  }
  if (input.channel === "tiktok") return input.kind === "video" ? byId("tiktok-video") : null;
  if (input.channel === "facebook") return input.kind === "image" ? byId("facebook-feed") : null;
  return null;
}
function safeBox(preset, width, height) {
  const z = preset.safeZone;
  const x = Math.round(width * z.left);
  const y = Math.round(height * z.top);
  return { x, y, w: Math.round(width * (1 - z.left - z.right)), h: Math.round(height * (1 - z.top - z.bottom)) };
}
function logoBox(preset, width, height, markAspect = 1) {
  const box = safeBox(preset, width, height);
  const w = Math.round(width * 0.1);
  const h2 = Math.round(w / Math.max(0.2, markAspect));
  const clear = Math.round(h2 * 0.5);
  return { x: box.x + clear, y: box.y + box.h - h2 - clear, w, h: h2 };
}
var MB, GB, SHORT_FORM_SAFE_ZONE, FEED_SAFE_ZONE, GBP_SQUARE_SAFE_ZONE, HOUSE_SHORT, HOUSE_LONG, VERTICAL_720_FALLBACK, CREATIVE_PRESETS;
var init_creative_specs = __esm({
  "src/creative-specs.ts"() {
    "use strict";
    init_dist();
    MB = 1024 * 1024;
    GB = 1024 * MB;
    SHORT_FORM_SAFE_ZONE = {
      top: 0.125,
      bottom: 0.34,
      left: 0.11,
      right: 0.28,
      note: "Ads-template figures (TikTok In-Feed, Meta Reels). Organic help publishes no pixels."
    };
    FEED_SAFE_ZONE = { top: 0.04, bottom: 0.04, left: 0.04, right: 0.04, note: "HOUSE edge inset." };
    GBP_SQUARE_SAFE_ZONE = {
      top: 0.125,
      bottom: 0.125,
      left: 0.04,
      right: 0.04,
      note: "HOUSE centered 4:3 box (a 1:1 to 4:3 center crop removes 12.5% top and bottom). Live crop unconfirmed."
    };
    HOUSE_SHORT = { minDurationSec: 25, maxDurationSec: 62 };
    HOUSE_LONG = { minDurationSec: 55, maxDurationSec: 95 };
    VERTICAL_720_FALLBACK = { width: 720, height: 1280, note: "720x1280 OOM fallback (video/layout.ts)" };
    CREATIVE_PRESETS = [
      {
        id: "tiktok-video",
        label: "TikTok video",
        channel: "tiktok",
        formats: ["short", "reel"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        accept: [VERTICAL_720_FALLBACK],
        // https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide
        mimes: ["video/mp4", "video/quicktime", "video/webm"],
        caps: { maxBytes: 4 * GB, minWidth: 360, minHeight: 360, maxSide: 4096, minFps: 23, maxFps: 60, maxDurationSec: 600 },
        house: HOUSE_SHORT,
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "TikTok Content Posting API media guide. 1080x1920 is the usual full-screen target, not a cited organic rule."
      },
      {
        id: "instagram-reel",
        label: "Instagram Reel",
        channel: "instagram",
        formats: ["reel", "short"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        accept: [VERTICAL_720_FALLBACK],
        // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
        // https://help.instagram.com/1038071743007909 (min 30 fps, min 720 px)
        mimes: ["video/mp4", "video/quicktime"],
        caps: { maxBytes: 300 * MB, minWidth: 720, maxWidth: 1920, minFps: 23, maxFps: 60, minDurationSec: 3, maxDurationSec: 900 },
        house: HOUSE_SHORT,
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "Instagram Graph API Reels: MP4/MOV, 3s to 15 min, 300 MB, max width 1920."
      },
      {
        id: "instagram-story-video",
        label: "Instagram Story video",
        channel: "instagram",
        formats: ["story"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        accept: [VERTICAL_720_FALLBACK],
        // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
        mimes: ["video/mp4", "video/quicktime"],
        caps: { maxBytes: 100 * MB, maxWidth: 1920, minDurationSec: 3, maxDurationSec: 60 },
        house: HOUSE_SHORT,
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "Instagram Graph API Stories video: 3 to 60s, 100 MB, max width 1920."
      },
      {
        id: "instagram-story-image",
        label: "Instagram Story image",
        channel: "instagram",
        formats: ["story"],
        kind: "image",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
        mimes: ["image/jpeg"],
        caps: { maxBytes: 8 * MB },
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "Instagram Graph API Stories image: JPEG, 8 MB, 9:16 recommended."
      },
      {
        id: "instagram-feed",
        label: "Instagram feed image",
        channel: "instagram",
        formats: ["feed", "carousel"],
        kind: "image",
        width: 1080,
        height: 1350,
        aspect: "4:5",
        // https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
        // JPEG, 8 MB, aspect 4:5 to 1.91:1, width 320 to 1440. PNG is accepted at publish (platform
        // transcodes) but the API documents JPEG, so approve asks for JPEG on new renders.
        mimes: ["image/jpeg", "image/png"],
        caps: { maxBytes: 8 * MB, minWidth: 320, maxWidth: 1440 },
        safeZone: FEED_SAFE_ZONE,
        source: "Instagram Graph API image: JPEG, 8 MB, 4:5 to 1.91:1, width 320 to 1440."
      },
      {
        id: "youtube-short",
        label: "YouTube Short",
        channel: "youtube",
        formats: ["short"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        accept: [VERTICAL_720_FALLBACK],
        // https://support.google.com/youtube/answer/15424877 (up to 3 min), /10059070 (1080p app cap)
        mimes: ["video/mp4", "video/quicktime", "video/webm"],
        caps: { maxDurationSec: 180 },
        house: HOUSE_SHORT,
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "YouTube Shorts: square or vertical, up to 3 min. Shorts player safe pixels are unknown."
      },
      {
        id: "youtube-long",
        label: "YouTube video",
        channel: "youtube",
        formats: ["video", "feed"],
        kind: "video",
        width: 1920,
        height: 1080,
        aspect: "16:9",
        accept: [{ width: 1280, height: 720, note: "1280x720 RAM fallback (official 720p size)" }],
        // https://support.google.com/youtube/answer/6375112 (16:9, 1920x1080 and 1280x720 listed)
        mimes: ["video/mp4", "video/quicktime", "video/webm"],
        caps: {},
        house: HOUSE_LONG,
        safeZone: FEED_SAFE_ZONE,
        source: "YouTube upload: 16:9, 1920x1080 recommended, 1280x720 listed. Max duration not limiting here."
      },
      {
        id: "youtube-thumbnail",
        label: "YouTube thumbnail",
        channel: "youtube",
        // Selected with `thumbnail: true`, not by format.
        formats: ["video"],
        kind: "image",
        width: 1920,
        height: 1080,
        aspect: "16:9",
        accept: [
          { width: 1280, height: 720, note: "official minimum 1280x720 for the Staff check" },
          { width: 1600, height: 900, note: "current 16:9 canvas" }
        ],
        // https://support.google.com/youtube/answer/72431 (JPG/PNG, 50 MB desktop, min width 640)
        // HOUSE: Staff keeps a 2 MB cap (youtube-staff.ts) until storage allows more.
        mimes: ["image/jpeg", "image/png"],
        // Official minimum width 640. The 1280x720 floor is the existing HOUSE Staff check (youtube-staff.ts).
        caps: { maxBytes: 2 * MB, minWidth: 640 },
        safeZone: FEED_SAFE_ZONE,
        source: "YouTube thumbnail: JPG/PNG, 50 MB official, 2 MB HOUSE Staff cap, min width 640 (HOUSE 1280x720)."
      },
      {
        id: "facebook-feed",
        label: "Facebook feed image",
        channel: "facebook",
        formats: ["feed", "carousel"],
        kind: "image",
        width: 1080,
        height: 1080,
        aspect: "1:1",
        accept: [
          { width: 1080, height: 1350, note: "4:5 option (Meta Feed ads recommend 4:5)" },
          { width: 1440, height: 1800, note: "4:5 option at the ads-guide size" }
        ],
        // https://developers.facebook.com/docs/graph-api/reference/page/photos/ (10 MB; PNG under 1 MB recommended)
        mimes: ["image/jpeg", "image/png", "image/gif", "image/bmp", "image/tiff"],
        caps: { maxBytes: 10 * MB },
        safeZone: FEED_SAFE_ZONE,
        source: "Facebook Page photos: JPEG/PNG/GIF/BMP/TIFF, 10 MB. No organic aspect rule; 1:1 and 4:5 both valid."
      },
      {
        id: "linkedin-image",
        label: "LinkedIn image",
        channel: "linkedin",
        formats: ["feed"],
        kind: "image",
        width: 1080,
        height: 1080,
        aspect: "1:1",
        accept: [{ width: 1080, height: 1350, note: "4:5 option" }],
        // https://www.linkedin.com/help/linkedin/answer/a527229 (5 MB, min 552x276, aspect 3:1 to 4:5)
        mimes: ["image/jpeg", "image/png", "image/gif"],
        caps: { maxBytes: 5 * MB, minWidth: 552, minHeight: 276 },
        safeZone: FEED_SAFE_ZONE,
        source: "LinkedIn photo post: 5 MB, min 552x276, aspect 3:1 to 4:5."
      },
      {
        id: "linkedin-link",
        label: "LinkedIn link preview",
        channel: "linkedin",
        formats: ["feed"],
        kind: "image",
        width: 1200,
        height: 627,
        aspect: "1.91:1",
        // https://www.linkedin.com/help/linkedin/answer/a563309 and /a521928 (1.91:1, 1200x627, 5 MB)
        mimes: ["image/jpeg", "image/png"],
        caps: { maxBytes: 5 * MB, minWidth: 200 },
        safeZone: FEED_SAFE_ZONE,
        source: "LinkedIn link preview: 1.91:1 at 1200x627, 5 MB. Used when the post has a linkUrl."
      },
      {
        id: "gbp-photo",
        label: "Google Business photo",
        channel: "google_business",
        formats: ["feed"],
        kind: "image",
        width: 1080,
        height: 1080,
        aspect: "1:1",
        // https://support.google.com/business/answer/6103862 (JPG/PNG, 10 KB to 5 MB, rec 720x720, min 250x250)
        // The posts API publishes no post aspect. A 4:3 crop is observed by third parties, not official.
        mimes: ["image/jpeg", "image/png"],
        // Official hard minimum is 250x250; 720x720 is Google's recommendation (the preset target covers it).
        caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
        safeZone: GBP_SQUARE_SAFE_ZONE,
        source: "Google Business photos: JPG/PNG, 10 KB to 5 MB, min 250x250, 720x720 recommended."
      },
      {
        id: "gbp-photo-4x3",
        label: "Google Business photo (4:3)",
        channel: "google_business",
        formats: ["feed"],
        kind: "image",
        width: 1200,
        height: 900,
        aspect: "4:3",
        // Same official file rules as gbp-photo. 4:3 is the default (SOCIAL_GBP_4X3=0 falls back to 1:1); a 1:1 post letterboxed live.
        mimes: ["image/jpeg", "image/png"],
        caps: { maxBytes: 5 * MB, minBytes: 10 * 1024, minWidth: 250, minHeight: 250 },
        safeZone: FEED_SAFE_ZONE,
        source: "Google Business photos file rules; 4:3 canvas is the default."
      },
      // PLAT-476: listed so Staff can name these types. No official numbers were cited yet, so caps are
      // empty and verified is false. Fill them in only from the platform's own page.
      {
        id: "linkedin-video",
        label: "LinkedIn video (unverified)",
        channel: "linkedin",
        formats: ["video"],
        kind: "video",
        width: 1080,
        height: 1080,
        aspect: "1:1",
        mimes: ["video/mp4"],
        caps: {},
        safeZone: FEED_SAFE_ZONE,
        source: "UNVERIFIED: no LinkedIn page cited yet. 1080x1080 is the HOUSE render target.",
        rendererWired: false,
        verified: false
      },
      {
        id: "facebook-reel",
        label: "Facebook Reel (unverified)",
        channel: "facebook",
        formats: ["reel", "short"],
        kind: "video",
        width: 1080,
        height: 1920,
        aspect: "9:16",
        mimes: ["video/mp4"],
        caps: {},
        safeZone: SHORT_FORM_SAFE_ZONE,
        source: "UNVERIFIED: no Facebook Reels publishing page cited yet. 1080x1920 is the HOUSE 9:16 target.",
        rendererWired: false,
        verified: false
      },
      {
        id: "gbp-video",
        label: "Google Business video (unverified)",
        channel: "google_business",
        formats: ["video"],
        kind: "video",
        width: 1920,
        height: 1080,
        aspect: "16:9",
        mimes: ["video/mp4"],
        caps: {},
        safeZone: FEED_SAFE_ZONE,
        source: "UNVERIFIED: no Google Business video page cited yet. 16:9 1920x1080 is the HOUSE target.",
        rendererWired: false,
        verified: false
      }
    ];
  }
});

// ../brand-kit/src/known.ts
function cloneIntake(known) {
  return __spreadProps(__spreadValues({}, known), { competitors: known.competitors.map((c) => __spreadValues({}, c)) });
}
function companyBrandIntake(product) {
  return cloneIntake(COMPANY_BRAND_INTAKES[product]);
}
var HOUSE_TONE, COMPANY_BRAND_INTAKES, LEGACY_CUSTOMER_INTAKES;
var init_known = __esm({
  "../brand-kit/src/known.ts"() {
    "use strict";
    HOUSE_TONE = "Plain words. No em or en dashes. Answer first. No invented stats or offers.";
    COMPANY_BRAND_INTAKES = {
      pavilion: {
        brandName: "Pavilion",
        websiteUrl: "https://onpavilion.com",
        pitch: [
          "Operating system for PTOs, Booster Clubs, and School Organizations.",
          "One build gives a school group its public site, a family login for parents, and Staff for volunteers.",
          "$2,000 to build. $75/mo care."
        ].join("\n"),
        competitors: [
          { name: "MemberHub", url: "https://www.memberhub.com" },
          { name: "Membership Toolkit", url: "https://www.membershiptoolkit.com" },
          { name: "Givebacks", url: "https://www.givebacks.com" }
        ],
        vibePreset: "Warm & Community-led",
        vibeNotes: HOUSE_TONE
      },
      businessrocket: {
        brandName: "Business Rocket",
        websiteUrl: "https://businessrocket.ai",
        pitch: [
          "Custom 3-surface web systems: public site, client portal, and staff dispatch, built for Northern Virginia trade contractors.",
          "Serving Loudoun, Fairfax, and Prince William.",
          "We win on one product with website, member portal, and staff portal, not on price."
        ].join("\n"),
        competitors: [{ name: "Bytes WebWorks" }, { name: "Worthey Websites" }, { name: "Occoquan Digital" }],
        vibePreset: "Professional & Trustworthy",
        vibeNotes: HOUSE_TONE
      },
      auraflux: {
        brandName: "AuraFlux",
        websiteUrl: "https://auraflux.co",
        pitch: [
          "We record your live viewers while you stream and turn the peaks into Shorts.",
          "For streamers on YouTube, Twitch, and Kick, and the agencies that run their channels.",
          "Clips publish to YouTube Shorts, TikTok, and Reels."
        ].join("\n"),
        competitors: [
          { name: "Opus Clip", url: "https://www.opus.pro" },
          { name: "Klap", url: "https://klap.app" },
          { name: "Vidyo.ai", url: "https://vidyo.ai" }
        ],
        vibePreset: "Bold & Disruptive",
        vibeNotes: HOUSE_TONE
      },
      // PLAT-871: Rob Gregory's personal brand. Only what robertcgregory.com states about him.
      rcg: {
        brandName: "Rob Gregory",
        websiteUrl: "https://robertcgregory.com",
        pitch: [
          "I am Rob Gregory, founder of HSKRG and Business Rocket.",
          "On robertcgregory.com I document AI data-training and creator platforms, how their screening works, and which projects are open.",
          "I am an independent referral partner for some of those platforms and say so wherever I link to one."
        ].join("\n"),
        competitors: [],
        vibePreset: "Professional & Trustworthy",
        vibeNotes: `${HOUSE_TONE} First person singular: I, my, me. Never we, our or us.`
      }
    };
    LEGACY_CUSTOMER_INTAKES = {
      flooringclearancewarehouse: {
        brandName: "Flooring Clearance Warehouse",
        websiteUrl: "https://flooringclearancewarehouse.com",
        pitch: [
          "Calgary flooring showroom for laminate, hardwood, LVP, and clearance stock.",
          "Shop samples under real light, then buy what is on the rack.",
          "Showroom: #106, 1135-64th Ave SE. Call (403) 724-2516."
        ].join("\n"),
        competitors: [
          { name: "Flooring Superstores" },
          { name: "The Home Depot (flooring)" },
          { name: "Carpet One Floor & Home" }
        ],
        vibePreset: "Warm & Community-led",
        vibeNotes: HOUSE_TONE
      },
      cashforjunkcarscalgary: {
        brandName: "Cash for Junk Cars Calgary",
        websiteUrl: "https://cashforjunkcarscalgary.ca",
        pitch: [
          "Cash for junk and scrap cars in Calgary with free tow.",
          "High-intent local lead gen: call or form for a quote, then we pick up.",
          "Same-day removal when the car is ready."
        ].join("\n"),
        competitors: [
          { name: "CashForCars" },
          { name: "Pick-n-Pull" },
          { name: "Local scrap and tow cash buyers" }
        ],
        vibePreset: "Professional & Trustworthy",
        vibeNotes: HOUSE_TONE
      }
    };
  }
});

// ../brand-kit/src/types.ts
var BRAND_PRODUCTS;
var init_types = __esm({
  "../brand-kit/src/types.ts"() {
    "use strict";
    BRAND_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
  }
});

// src/brand-identity.ts
function brandDisplayName(product) {
  const key = String(product || "").trim().toLowerCase();
  return BRAND_PRODUCTS.includes(key) ? companyBrandIntake(key).brandName : "";
}
function brandHost(product) {
  try {
    return new URL(companyBrandIntake(product).websiteUrl || "").hostname.replace(/^www\./, "").toLowerCase();
  } catch (e) {
    return "";
  }
}
function brandProductOf(text) {
  const raw = String(text || "").toLowerCase();
  const flat = norm2(raw);
  if (!flat) return null;
  for (const p of BRAND_PRODUCTS) {
    const label2 = brandHost(p).split(".")[0] || "";
    const names = [p, norm2(companyBrandIntake(p).brandName), norm2(label2)].filter((n) => n.length >= 3);
    if (names.some((n) => flat.includes(n))) return p;
  }
  return null;
}
var norm2;
var init_brand_identity = __esm({
  "src/brand-identity.ts"() {
    "use strict";
    init_known();
    init_types();
    norm2 = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  }
});

// src/policy.ts
var SOCIAL_CHANNEL_RULES, TAG_STOP, KNOWN_FILLER_HOOKS;
var init_policy = __esm({
  "src/policy.ts"() {
    "use strict";
    init_brand_identity();
    SOCIAL_CHANNEL_RULES = {
      facebook: {
        label: "Facebook",
        provider: "meta",
        formats: ["feed", "carousel"],
        captionMax: 63206,
        maxImages: 10,
        media: "none",
        supportsPrivate: true,
        canDelete: true,
        available: true
      },
      instagram: {
        label: "Instagram",
        provider: "meta",
        formats: ["feed", "carousel", "story", "reel"],
        captionMax: 2200,
        maxImages: 10,
        media: "image_or_video",
        supportsPrivate: false,
        canDelete: false,
        available: true
      },
      youtube: {
        label: "YouTube",
        provider: "youtube",
        formats: ["video", "short"],
        captionMax: 5e3,
        titleMax: 100,
        maxImages: 0,
        media: "video",
        supportsPrivate: true,
        canDelete: true,
        available: true
      },
      tiktok: {
        label: "TikTok",
        provider: "tiktok",
        formats: ["video"],
        captionMax: 2200,
        maxImages: 0,
        media: "video",
        supportsPrivate: true,
        canDelete: false,
        available: true
      },
      google_business: {
        label: "Google Business Profile",
        provider: "google_business",
        formats: ["feed"],
        captionMax: 1500,
        maxImages: 1,
        media: "none",
        supportsPrivate: false,
        canDelete: true,
        available: true
      },
      linkedin: {
        label: "LinkedIn",
        provider: "linkedin",
        formats: ["feed"],
        captionMax: 3e3,
        maxImages: 1,
        media: "none",
        supportsPrivate: false,
        canDelete: true,
        available: true
      }
    };
    TAG_STOP = new Set(
      "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had dont don\u2019t it\u2019s that\u2019s youre you\u2019re lets let\u2019s".split(" ")
    );
    KNOWN_FILLER_HOOKS = [
      "Rosters and payments stay together for the PTO.",
      "The board can see who joined and who paid.",
      "Account, children, calendar, shop, and surveys stay together.",
      "Parents stop opening a different app for each one.",
      "School activities, the calendar, and the shop stay in one parent place.",
      "One account covers what the school needs next.",
      "School calendars and payments stay in one parent place.",
      "Families see what is due without a second login.",
      "Unsure which Staff tool to open first?",
      `${brandDisplayName("pavilion")} puts the school day in one clear place.`,
      "Dispatch updates land while the crew is still on the job.",
      "The office and the field see the same status.",
      "Customers get a portal they will actually use.",
      "Job updates and requests stay in one place.",
      "The website does the daily work, not just the brochure.",
      "Leads get a next step instead of a dead page.",
      "A working site answers leads while the team is on a job.",
      "Customers and the office share one live conversation.",
      "Customers see job status as it changes.",
      "They open one portal instead of calling the office.",
      "Quotes, scheduling, and the customer portal share one system.",
      "A static page cannot do that work.",
      "Client messages and job status live in one place.",
      "Nothing sits in a second inbox the crew never sees.",
      "Customers see job status and can send a service request.",
      "A missed call does not have to become a lost lead.",
      "The site is built to bring in the next client.",
      "It does more than sit there looking finished.",
      "Customers open the job and see where it stands.",
      "They are not left waiting for a callback.",
      "Leads, jobs, and follow-up stay in one connected system.",
      "Work does not fall between separate tools.",
      "Jobs and the customers you serve stay in one desk.",
      "The office sees the same work the field sees.",
      "The site and the jobs run in one system.",
      "Leads do not die on a page that cannot reply.",
      "The next Short starts from a brief, not a blank page.",
      "The plan and the job stay on one path.",
      "Peaks, jobs, and channels stay in one creator hub.",
      "You stop keeping a tab open for each step.",
      "See what viewers are watching while you are still live.",
      "Post that moment instead of guessing later.",
      "See which live moments people watch again.",
      "Those are the clips worth posting.",
      "Catch the peak moment while the stream is still live.",
      "Turn that moment into something people can share.",
      "Live engagement becomes a Short people can share.",
      "You do not wait until the stream is over to start.",
      "Share the peak before a long edit gets in the way.",
      "The moment is still the moment people came for.",
      "The best minutes of a live stream become a Short you can post.",
      "You are not hunting through the whole recording.",
      "Here is the walkthrough.",
      "The work is on one page.",
      "Quotes, jobs, and follow-up stay in one system.",
      "The crew and the office see the same work.",
      "Quotes, jobs, and follow-up share one desk.",
      "Nothing waits in a tool the crew does not open.",
      "The best minute of a live stream is ready to post.",
      "You do not scrub the whole recording to find it.",
      "A shorter cut of the live stream is ready to share.",
      "The moment people stayed for is the moment you post.",
      "The school week stays in one place for parents.",
      "Dates, payments, and updates are on the same page.",
      "School news and payments stay together.",
      "Parents see what is next without another login.",
      "See the site, the portal, and the staff desk.",
      "The walkthrough covers the marketing site, the customer portal, and the staff desk."
    ];
  }
});

// src/media-conform.ts
var media_conform_exports = {};
__export(media_conform_exports, {
  CONFORM_PRESET_IDS: () => CONFORM_PRESET_IDS,
  conformImageBytes: () => conformImageBytes,
  conformImageForChannel: () => conformImageForChannel,
  conformPlan: () => conformPlan,
  conformTargetFor: () => conformTargetFor,
  describeMeasured: () => describeMeasured,
  ffmpegConformArgs: () => ffmpegConformArgs,
  ffmpegConformFilter: () => ffmpegConformFilter,
  socialChannelOf: () => socialChannelOf,
  staffMediaSpecs: () => staffMediaSpecs,
  staffNetworks: () => staffNetworks,
  strictSizeProblem: () => strictSizeProblem
});
function describeMeasured(m) {
  const sar = m.sar && Math.abs(m.sar - 1) > 1e-6 ? m.sar : 1;
  const coded = m.codedWidth && m.codedHeight ? `${m.codedWidth}x${m.codedHeight}` : `${m.width}x${m.height}`;
  if (m.kind === "image") return `${m.width}x${m.height}`;
  return sar === 1 ? `${coded} (SAR 1:1)` : `coded ${coded}, SAR ${sar.toFixed(4)}, display ${m.width}x${m.height}`;
}
function aspectLabel(w, h2) {
  const g = (a, b) => b ? g(b, a % b) : a;
  const d2 = g(w, h2);
  return `${w / d2}:${h2 / d2}`;
}
function exactSizes(t) {
  return [{ width: t.width, height: t.height }, ...t.accept || []];
}
function conformPlan(m, t, mode = "auto") {
  if (m.kind !== t.kind) {
    return { action: "reject", reason: `${t.label} needs ${t.kind === "video" ? "a video" : "an image"}.`, canCropOrPad: false };
  }
  const squarePixels = m.kind === "image" || !m.sar || Math.abs(m.sar - 1) < 1e-6;
  const codedW = m.codedWidth || m.width;
  const codedH = m.codedHeight || m.height;
  const exact = exactSizes(t).some((s) => s.width === codedW && s.height === codedH);
  if (exact && squarePixels) return { action: "keep" };
  const ratio = m.width / m.height;
  const want = t.width / t.height;
  const off = Math.abs(ratio - want) / want;
  if (off <= NEAR) {
    return { action: "scale", note: `Scaled ${describeMeasured(m)} to ${t.width}x${t.height}${squarePixels ? "" : ", SAR 1:1"}.` };
  }
  if (mode === "crop") return { action: "crop", note: `Cropped ${describeMeasured(m)} to fill ${t.width}x${t.height}.` };
  if (mode === "pad") return { action: "pad", note: `Padded ${describeMeasured(m)} to fit ${t.width}x${t.height}.` };
  return {
    action: "reject",
    reason: `${t.label} must be exactly ${t.width}x${t.height} (${aspectLabel(t.width, t.height)}, square pixels). This file is ${describeMeasured(m)}. Choose Crop to fill or Pad to fit, or upload a file at that size.`,
    canCropOrPad: true
  };
}
function ffmpegConformFilter(action, t) {
  const { width: w, height: h2 } = t;
  if (action === "pad") {
    return `scale=${w}:${h2}:force_original_aspect_ratio=decrease,pad=${w}:${h2}:(ow-iw)/2:(oh-ih)/2:color=black,setsar=1`;
  }
  if (action === "crop") return `scale=${w}:${h2}:force_original_aspect_ratio=increase,crop=${w}:${h2},setsar=1`;
  return `scale=${w}:${h2},setsar=1`;
}
function ffmpegConformArgs(input, output, action, t) {
  return [
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    "-i",
    input,
    "-vf",
    ffmpegConformFilter(action, t),
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "20",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-movflags",
    "+faststart",
    output
  ];
}
function socialChannelOf(network) {
  const n = String(network || "").trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  if (n === "instagram" || n === "linkedin" || n === "youtube" || n === "tiktok") return n;
  return null;
}
function staffNetworks(channelId) {
  return String(channelId || "").split("+").map((s) => s.trim()).filter(Boolean);
}
function presetsFor(input) {
  const out = [];
  for (const network of staffNetworks(input.channel)) {
    const channel = socialChannelOf(network);
    if (!channel) continue;
    const preset = creativePresetFor({ channel, format: input.format, kind: input.kind, linkUrl: input.linkUrl, env: input.env });
    if (preset && preset.verified !== false && !out.includes(preset)) out.push(preset);
  }
  return out;
}
function conformTargetFor(input) {
  const presets = presetsFor(input);
  if (!presets.length) return { ok: true, target: null, presets };
  const sizes = (p) => exactSizes(p);
  const key = (s) => `${s.width}x${s.height}`;
  let shared = sizes(presets[0]);
  for (const p of presets.slice(1)) {
    const keys = new Set(sizes(p).map(key));
    shared = shared.filter((s) => keys.has(key(s)));
  }
  if (!shared.length) {
    const each = presets.map((p) => `${p.label} ${p.width}x${p.height}`).join(", ");
    return {
      ok: false,
      presets,
      error: `These channels need different exact sizes (${each}). Split the post into one per channel so each file can match.`
    };
  }
  const preferred = presets.map((p) => ({ width: p.width, height: p.height })).find((s) => shared.some((x) => key(x) === key(s))) || shared[0];
  const label2 = presets.length === 1 ? presets[0].label : presets.map((p) => p.label).join(" + ");
  return {
    ok: true,
    presets,
    target: {
      kind: input.kind,
      width: preferred.width,
      height: preferred.height,
      label: label2,
      accept: shared.filter((s) => key(s) !== key(preferred))
    }
  };
}
function strictSizeProblem(measured, target) {
  if (!target) return null;
  if (exactSizes(target).some((s) => s.width === measured.width && s.height === measured.height)) return null;
  return `${target.label} must be exactly ${target.width}x${target.height}. The attached file is ${measured.width}x${measured.height}. Use Conform in Write or upload it again so Staff conforms it.`;
}
async function conformImageBytes(sharp, bytes, action, t, png = false, padColor) {
  const hex = /^#[0-9a-f]{6}$/i.test(padColor || "") ? padColor : "#000000";
  const background = { r: parseInt(hex.slice(1, 3), 16), g: parseInt(hex.slice(3, 5), 16), b: parseInt(hex.slice(5, 7), 16), alpha: 1 };
  const img2 = sharp(bytes, { failOn: "error" }).rotate().resize({
    width: t.width,
    height: t.height,
    // A near miss crops at most 2% rather than stretching.
    fit: action === "pad" ? "contain" : "cover",
    position: "attention",
    background
  });
  return png ? img2.png().toBuffer() : img2.jpeg({ quality: 90, mozjpeg: true }).toBuffer();
}
async function conformImageForChannel(input) {
  const size = imageSizeFromBytes(input.bytes);
  if (!size) return { ok: false, error: "That file is not a PNG, JPEG, WebP or GIF image.", canCropOrPad: false };
  const resolved = conformTargetFor({ channel: input.channel, format: input.format, kind: "image", linkUrl: input.linkUrl, env: input.env });
  if (!resolved.ok) return { ok: false, error: resolved.error, canCropOrPad: false };
  const target = resolved.target;
  if (!target) return { ok: true, bytes: input.bytes, mime: size.mime, width: size.width, height: size.height, note: "", target: null };
  const plan = conformPlan({ kind: "image", width: size.width, height: size.height }, target, input.mode || "auto");
  if (plan.action === "reject") return { ok: false, error: plan.reason, canCropOrPad: plan.canCropOrPad };
  if (plan.action === "keep" && (size.mime === "image/png" || size.mime === "image/jpeg")) {
    return { ok: true, bytes: input.bytes, mime: size.mime, width: size.width, height: size.height, note: "", target };
  }
  const action = plan.action === "keep" ? "scale" : plan.action;
  const png = size.mime === "image/png";
  const bytes = await conformImageBytes(input.sharp, input.bytes, action, target, png, input.padColor);
  const note = plan.action === "keep" ? `Re-encoded ${size.mime.replace("image/", "").toUpperCase()} as JPEG.` : plan.note;
  return { ok: true, bytes, mime: png ? "image/png" : "image/jpeg", width: target.width, height: target.height, note, target };
}
function captionMaxFor(channel) {
  const limits = staffNetworks(channel).map((n) => socialChannelOf(n)).filter((c) => Boolean(c)).map((c) => SOCIAL_CHANNEL_RULES[c].captionMax);
  return limits.length ? Math.min(...limits) : 0;
}
function mergedSafeZone(presets) {
  if (presets.length === 1) return presets[0].safeZone;
  const z = presets.map((p) => p.safeZone);
  return {
    top: Math.max(...z.map((s) => s.top)),
    bottom: Math.max(...z.map((s) => s.bottom)),
    left: Math.max(...z.map((s) => s.left)),
    right: Math.max(...z.map((s) => s.right)),
    note: [...new Set(z.map((s) => s.note))].join(" ")
  };
}
function staffMediaSpecs(channels, opts = {}) {
  const out = [];
  for (const c of channels) {
    for (const format of c.formats) {
      for (const kind of ["image", "video"]) {
        const resolved = conformTargetFor({ channel: c.id, format, kind, env: opts.env });
        if (!resolved.presets.length) continue;
        const base = {
          channel: c.id,
          format,
          kind,
          safeZone: mergedSafeZone(resolved.presets),
          source: [...new Set(resolved.presets.map((p) => p.source))].join(" "),
          captionMax: captionMaxFor(c.id)
        };
        if (!resolved.ok) {
          const p = resolved.presets[0];
          out.push(__spreadProps(__spreadValues({}, base), { label: resolved.presets.map((x) => x.label).join(" + "), width: p.width, height: p.height, accept: [], error: resolved.error }));
        } else if (resolved.target) {
          const t = resolved.target;
          out.push(__spreadProps(__spreadValues({}, base), { label: t.label, width: t.width, height: t.height, accept: [...t.accept || []] }));
        }
      }
    }
  }
  return out;
}
var NEAR, CONFORM_PRESET_IDS;
var init_media_conform = __esm({
  "src/media-conform.ts"() {
    "use strict";
    init_creative_specs();
    init_policy();
    NEAR = 0.02;
    CONFORM_PRESET_IDS = CREATIVE_PRESETS.filter((p) => p.verified !== false).map((p) => p.id);
  }
});

// src/ai/spend-cap.ts
var spend_cap_exports = {};
__export(spend_cap_exports, {
  ELEVENLABS_USD_PER_CHAR: () => ELEVENLABS_USD_PER_CHAR,
  assertProviderSpend: () => assertProviderSpend,
  elevenLabsEstimateUsd: () => elevenLabsEstimateUsd,
  openAiImageEstimateUsd: () => openAiImageEstimateUsd,
  openAiTextEstimateUsd: () => openAiTextEstimateUsd
});
function capFor(provider) {
  const env = provider === "elevenlabs" ? process.env.SOCIAL_ELEVENLABS_MONTHLY_USD_CAP : process.env.SOCIAL_OPENAI_MONTHLY_USD_CAP;
  const raw = Number(env);
  if (!Number.isFinite(raw) || raw < 0) return DEFAULT_USD;
  return raw;
}
function monthKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
}
function withDatabase() {
  if (process.env.SOCIAL_SPEND_LEDGER === "memory") return false;
  return process.env.NODE_ENV === "production";
}
async function databasePool() {
  var _a;
  if (!((_a = process.env.DATABASE_URL) == null ? void 0 : _a.trim())) return null;
  if (!poolPromise) {
    poolPromise = Promise.resolve().then(() => {
      var _a2;
      const req = (0, import_node_module.createRequire)(import_node_path.default.join(process.cwd(), "package.json"));
      const mod = req("pg");
      return new mod.Pool({
        connectionString: process.env.DATABASE_URL,
        max: 2,
        ssl: ((_a2 = process.env.DATABASE_URL) == null ? void 0 : _a2.includes("localhost")) ? void 0 : { rejectUnauthorized: false }
      });
    }).catch(() => null);
  }
  return poolPromise;
}
async function ensureTable(pool) {
  if (!tableReady) {
    tableReady = pool.query(
      `create table if not exists hskrg_provider_spend (
           month text not null,
           provider text not null,
           usd double precision not null default 0,
           primary key (month, provider)
         )`
    ).then(() => void 0);
  }
  await tableReady;
}
async function reserveDatabase(provider, usd, cap) {
  const pool = await databasePool();
  if (!pool) throw new Error("Monthly spend tracking is not configured.");
  await ensureTable(pool);
  await pool.query(
    `insert into hskrg_provider_spend (month, provider, usd) values ($1, $2, 0)
     on conflict (month, provider) do nothing`,
    [monthKey(), provider]
  );
  const updated = await pool.query(
    `update hskrg_provider_spend
        set usd = usd + $3
      where month = $1 and provider = $2 and usd + $3 <= $4`,
    [monthKey(), provider, usd, cap]
  );
  return (updated.rowCount || 0) > 0;
}
function reserveMemory(provider, usd, cap) {
  const key = `${monthKey()}:${provider}`;
  const used = memory.get(key) || 0;
  if (used + usd > cap) return false;
  memory.set(key, used + usd);
  return true;
}
async function assertProviderSpend(provider, usd) {
  const amount = Number.isFinite(usd) && usd > 0 ? usd : 0;
  if (amount <= 0) return;
  const cap = capFor(provider);
  const allowed = withDatabase() ? await reserveDatabase(provider, amount, cap) : reserveMemory(provider, amount, cap);
  if (!allowed) throw new Error("This workspace is over its monthly generation cap.");
}
function openAiImageEstimateUsd() {
  return IMAGE_USD;
}
function openAiTextEstimateUsd() {
  return TEXT_USD;
}
function elevenLabsEstimateUsd(chars) {
  const n = Number.isFinite(chars) && chars > 0 ? chars : 0;
  return Math.max(0.01, Math.round(n * ELEVENLABS_USD_PER_CHAR * 1e4) / 1e4);
}
var import_node_module, import_node_path, DEFAULT_USD, IMAGE_USD, TEXT_USD, ELEVENLABS_USD_PER_CHAR, memory, poolPromise, tableReady;
var init_spend_cap = __esm({
  "src/ai/spend-cap.ts"() {
    "use strict";
    import_node_module = require("module");
    import_node_path = __toESM(require("path"), 1);
    DEFAULT_USD = 50;
    IMAGE_USD = 0.04;
    TEXT_USD = 0.01;
    ELEVENLABS_USD_PER_CHAR = 3e-4;
    memory = /* @__PURE__ */ new Map();
    poolPromise = null;
    tableReady = null;
  }
});

// src/ai/openai.ts
var openai_exports = {};
__export(openai_exports, {
  AI_IMAGE_TIMEOUT_MS: () => AI_IMAGE_TIMEOUT_MS,
  AI_TIMEOUT_MS: () => AI_TIMEOUT_MS,
  OPENAI: () => OPENAI,
  aiFetch: () => aiFetch,
  chatJson: () => chatJson,
  visionModel: () => visionModel
});
function aiFetch(cfg) {
  if (cfg.fetch) return cfg.fetch;
  return (input, init) => {
    var _a;
    return fetch(input, __spreadProps(__spreadValues({}, init), { signal: (_a = init == null ? void 0 : init.signal) != null ? _a : AbortSignal.timeout(AI_TIMEOUT_MS) }));
  };
}
function visionModel(cfg) {
  var _a;
  return ((_a = cfg.visionModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini";
}
async function chatJson(cfg, body) {
  var _a, _b, _c;
  assertSocialProductionEnabled("chatJson");
  await assertProviderSpend("openai-text", openAiTextEstimateUsd());
  const res = await aiFetch(cfg)(`${OPENAI}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.openaiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(__spreadProps(__spreadValues({}, body), { response_format: { type: "json_object" } }))
  }).catch(() => null);
  if (!(res == null ? void 0 : res.ok)) return null;
  const json = await res.json().catch(() => ({}));
  try {
    return JSON.parse(((_c = (_b = (_a = json.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || "{}");
  } catch (e) {
    return null;
  }
}
var OPENAI, AI_TIMEOUT_MS, AI_IMAGE_TIMEOUT_MS;
var init_openai = __esm({
  "src/ai/openai.ts"() {
    "use strict";
    init_production_switch();
    init_spend_cap();
    OPENAI = "https://api.openai.com/v1";
    AI_TIMEOUT_MS = 45e3;
    AI_IMAGE_TIMEOUT_MS = 9e4;
  }
});

// src/ai/client-site-proof.ts
function shot(origin, file, alt, pagePath, keywords, workspaceIds) {
  return {
    url: `${origin}/gallery/clients/cfjc/${file}`,
    alt,
    page: `${origin}${pagePath}`,
    keywords,
    workspaceIds
  };
}
function isClientSiteAssetUrl(url) {
  const clean2 = String(url || "").split("?")[0].toLowerCase();
  return /\/gallery\/clients\//.test(clean2);
}
function bareHost(host) {
  return host.replace(/^www\./i, "").toLowerCase();
}
function workspaceKey(id) {
  return id.trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
}
function clientSiteProofForDomain(domain) {
  const host = bareHost(domain);
  return CLIENT_SITE_PROOF_IMAGES.filter((img2) => {
    try {
      return bareHost(new URL(img2.url).hostname) === host;
    } catch (e) {
      return false;
    }
  });
}
function clientSiteProofForWorkspace(workspaceId) {
  const key = workspaceKey(workspaceId);
  if (!key) return [];
  return CLIENT_SITE_PROOF_IMAGES.filter(
    (img2) => img2.workspaceIds.some((w) => {
      const wk = workspaceKey(w);
      return key === wk || key.includes(wk) || wk.includes(key);
    })
  );
}
function clientSiteProofPreferUrls(domainOrWorkspace, topic) {
  const byDomain = clientSiteProofForDomain(domainOrWorkspace);
  const list = byDomain.length ? byDomain : clientSiteProofForWorkspace(domainOrWorkspace);
  const t = topic.toLowerCase();
  const scored = list.map((img2, index) => {
    const hay = `${img2.alt} ${img2.keywords.join(" ")} ${img2.url} ${img2.page}`.toLowerCase();
    const hits = img2.keywords.filter((k) => t.includes(k.toLowerCase()) || hay.includes(k.toLowerCase())).length;
    const extra = t.split(/[^a-z0-9]+/).filter((w) => w.length > 3 && hay.includes(w)).length;
    return { url: img2.url, score: hits * 10 + extra, index };
  });
  return scored.sort((a, b) => b.score - a.score || a.index - b.index).map((s) => s.url);
}
function nextClientSiteProofImage(domainOrWorkspace, excludeUrls = [], keyOf) {
  const byDomain = clientSiteProofForDomain(domainOrWorkspace);
  const list = byDomain.length ? byDomain : clientSiteProofForWorkspace(domainOrWorkspace);
  if (!list.length) return null;
  const latest = excludeUrls.map((u) => u.trim()).filter(Boolean).at(-1);
  const latestKey = latest ? keyOf(latest) : "";
  const idx = latestKey ? list.findIndex((img2) => keyOf(img2.url) === latestKey) : -1;
  if (idx < 0) return list[0] || null;
  return list[(idx + 1) % list.length] || null;
}
var CFJC_LIVE, BR2, CFJC_IDS, CFJC_LIVE_SHOTS, CFJC_BR_PORTFOLIO, CLIENT_PORTFOLIO_MIRROR_URLS, CLIENT_SITE_PROOF_IMAGES, CLIENT_SITE_PROOF_PATH;
var init_client_site_proof = __esm({
  "src/ai/client-site-proof.ts"() {
    "use strict";
    CFJC_LIVE = "https://cashforjunkcarscalgary.ca";
    BR2 = "https://businessrocket.ai";
    CFJC_IDS = ["cashforjunkcarscalgary", "cfjc", "cash-for-junk-cars-calgary", "cashforjunkcars"];
    CFJC_LIVE_SHOTS = [
      shot(CFJC_LIVE, "cfjc-home.png", "Cash for Junk Cars Calgary homepage hero", "/", ["home", "quote", "cash", "junk car", "calgary"], CFJC_IDS),
      shot(
        CFJC_LIVE,
        "cfjc-cash-for-cars.png",
        "Cash for Cars service page",
        "/cash-for-cars",
        ["cash for cars", "sell", "tow"],
        CFJC_IDS
      ),
      shot(
        CFJC_LIVE,
        "cfjc-junk-car-removal.png",
        "Junk car removal service page",
        "/junk-car-removal",
        ["junk car removal", "pickup", "driveway"],
        CFJC_IDS
      ),
      shot(
        CFJC_LIVE,
        "cfjc-how-it-works.png",
        "How junk car removal works",
        "/how-it-works",
        ["how it works", "process", "steps"],
        CFJC_IDS
      ),
      shot(CFJC_LIVE, "cfjc-contact.png", "Contact and quote page", "/contact", ["contact", "quote", "call"], CFJC_IDS),
      shot(CFJC_LIVE, "cfjc-areas.png", "Calgary pickup areas", "/areas", ["areas", "zones", "calgary"], CFJC_IDS)
    ];
    CFJC_BR_PORTFOLIO = CFJC_LIVE_SHOTS.map((s) => __spreadProps(__spreadValues({}, s), {
      url: s.url.replace(CFJC_LIVE, BR2),
      page: `${BR2}/work`,
      workspaceIds: []
    }));
    CLIENT_PORTFOLIO_MIRROR_URLS = CFJC_BR_PORTFOLIO.map((s) => s.url);
    CLIENT_SITE_PROOF_IMAGES = [...CFJC_LIVE_SHOTS];
    CLIENT_SITE_PROOF_PATH = /\/gallery\/clients\/[a-z0-9._/-]+\.(jpe?g|png)$/i;
  }
});

// src/pavilion-marketing-ban.ts
function termPattern(term) {
  return term.replace(ESCAPE, "\\$&").replace(/\s+/g, "\\s+");
}
function findBannedPavilionMarketingTerms(text) {
  const raw = String(text || "").replace(PAVILION_APPROVED_SHMS_CAPTURE_RE, " ");
  if (!raw.trim()) return [];
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  const demo = PAVILION_DEMO_CAPTURE_RE.exec(raw);
  if (demo) {
    seen.add("riverside");
    hits.push({ term: "Riverside", excerpt: demo[0] });
  }
  const internal = PAVILION_INTERNAL_CAPTURE_RE.exec(raw);
  if (internal) {
    seen.add("shms");
    hits.push({ term: "SHMS", excerpt: internal[0] });
  }
  for (const term of PAVILION_MARKETING_BANNED_TERMS) {
    const re = new RegExp(termPattern(term), "ig");
    const match = re.exec(raw);
    if (!match) continue;
    const key = term.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const start = Math.max(0, match.index - 24);
    const excerpt = raw.slice(start, match.index + match[0].length + 24).replace(/\s+/g, " ").trim();
    hits.push({ term, excerpt });
  }
  return hits;
}
function isBannedPavilionMarketingSource(text) {
  return findBannedPavilionMarketingTerms(text).length > 0;
}
var PAVILION_MARKETING_BANNED_TERMS, ESCAPE, PAVILION_MARKETING_BANNED_RE, PAVILION_DEMO_CAPTURE_RE, PAVILION_INTERNAL_CAPTURE_RE, PAVILION_APPROVED_SHMS_CAPTURE_RE;
var init_pavilion_marketing_ban = __esm({
  "src/pavilion-marketing-ban.ts"() {
    "use strict";
    PAVILION_MARKETING_BANNED_TERMS = [
      "Stone Hill",
      "SHMS",
      "shmspto.org",
      "shmspto",
      "Spring Hill",
      "Panthers",
      "The Cove",
      "Bank of America",
      "Riverside",
      "The Perch",
      "Fairhaven",
      "Cove Digital Card"
    ];
    ESCAPE = /[.*+?^${}()|[\]\\]/g;
    PAVILION_MARKETING_BANNED_RE = new RegExp(
      PAVILION_MARKETING_BANNED_TERMS.map(termPattern).join("|"),
      "i"
    );
    PAVILION_DEMO_CAPTURE_RE = /\/gallery\/features\/(?:client-staff-[a-z-]+|member-hub)\.png/i;
    PAVILION_INTERNAL_CAPTURE_RE = /\/gallery\/features\/staff-pavilion-(?:home|social|customers|seo)\.png/i;
    PAVILION_APPROVED_SHMS_CAPTURE_RE = /\/gallery\/features\/shms-staff-(?:events|faq|fundraising)\.png/gi;
  }
});

// src/ai/feature-proof.ts
function img(brand, origin, path2, alt, keywords, page = `${origin}/`) {
  return { brand, url: `${origin}${path2}`, alt, page, keywords };
}
function tagged(group, image) {
  return __spreadProps(__spreadValues({}, image), { group });
}
function fieldlaneVariant(url, ratio) {
  return url.replace(/-(16x9|1x1|4x5|og)\.webp$/, `-${ratio}.webp`);
}
function isMarketingSafePavilionProof(img2) {
  return !isBannedPavilionMarketingSource(`${img2.url} ${img2.alt} ${img2.keywords.join(" ")}`);
}
function featureProofBrandForDomain(domain) {
  const host = domain.replace(/^www\./i, "").toLowerCase();
  if (host === "onpavilion.com" || host === "pavilion" || host.endsWith(".onpavilion.com")) return "pavilion";
  if (host === "businessrocket.ai" || host === "businessrocket" || host.endsWith(".businessrocket.ai")) {
    return "businessrocket";
  }
  if (host === "auraflux.co" || host === "auraflux" || host.endsWith(".auraflux.co")) return "auraflux";
  return null;
}
function featureProofForBrand(brand) {
  return FEATURE_PROOF_IMAGES.filter((i) => i.brand === brand).filter((i) => {
    if (brand !== "pavilion") return true;
    return isMarketingSafePavilionProof(i);
  });
}
function featureProofByGroup(brand, group) {
  return featureProofForBrand(brand).filter((i) => i.group === group);
}
function featureProofPreferUrls(brand, topic) {
  const t = topic.toLowerCase();
  const list = featureProofForBrand(brand);
  const scored = list.map((img2, index) => {
    const hay = `${img2.alt} ${img2.keywords.join(" ")} ${img2.url}`.toLowerCase();
    const hits = img2.keywords.filter((k) => t.includes(k.toLowerCase()) || hay.includes(k.toLowerCase())).length;
    const extra = t.split(/[^a-z0-9]+/).filter((w) => w.length > 3 && hay.includes(w)).length;
    return { url: img2.url, score: hits * 10 + extra, index };
  });
  return scored.sort((a, b) => b.score - a.score || a.index - b.index).map((s) => s.url);
}
function nextFeatureProofImage(brand, topic, excludeUrls = [], keyOf, blockedKeys = []) {
  const blocked = new Set(blockedKeys);
  const list = featureProofForBrand(brand).filter((i) => !blocked.has(keyOf(i.url)));
  if (!list.length) return null;
  const lastUsed = /* @__PURE__ */ new Map();
  excludeUrls.map((u) => u.trim()).filter(Boolean).forEach((u, n) => lastUsed.set(keyOf(u), n));
  const rank = new Map(featureProofPreferUrls(brand, topic).map((u, n) => [keyOf(u), n]));
  return [...list].sort((a, b) => {
    var _a, _b, _c, _d;
    const ua = (_a = lastUsed.get(keyOf(a.url))) != null ? _a : -1;
    const ub = (_b = lastUsed.get(keyOf(b.url))) != null ? _b : -1;
    return ua - ub || ((_c = rank.get(keyOf(a.url))) != null ? _c : 0) - ((_d = rank.get(keyOf(b.url))) != null ? _d : 0);
  })[0] || null;
}
var FEATURE_PROOF_GROUPS, PV, AF2, CEDAR_GROVE_ASSETS, PAVILION_FEATURES, FL, FIELDLANE_ASSETS, FIELDLANE_SITE_ASSETS, FIELDLANE_RATIOS, BUSINESSROCKET_FEATURES, AURAFLUX_FEATURES, FEATURE_PROOF_IMAGES, FEATURE_PROOF_PATH;
var init_feature_proof = __esm({
  "src/ai/feature-proof.ts"() {
    "use strict";
    init_pavilion_marketing_ban();
    FEATURE_PROOF_GROUPS = ["marketing_site", "member_portal", "client_staff"];
    PV = "https://www.onpavilion.com";
    AF2 = "https://auraflux.co";
    CEDAR_GROVE_ASSETS = [
      { group: "marketing_site", slug: "home", alt: "Cedar Grove PTO demo site homepage with Join the PTO and the Member Portal button", keywords: ["marketing", "homepage", "visitor", "website"] },
      { group: "marketing_site", slug: "about", alt: "Cedar Grove PTO demo site About page", keywords: ["marketing", "about", "website"] },
      { group: "marketing_site", slug: "blog", alt: "Cedar Grove PTO demo site blog with recent posts", keywords: ["marketing", "blog", "news", "website"] },
      { group: "marketing_site", slug: "contact", alt: "Cedar Grove PTO demo site Contact page", keywords: ["marketing", "contact", "website"] },
      { group: "marketing_site", slug: "meetings", alt: "Cedar Grove PTO demo site meetings page", keywords: ["marketing", "meetings", "agenda", "website"] },
      { group: "marketing_site", slug: "minutes", alt: "Cedar Grove PTO demo site meeting minutes page", keywords: ["marketing", "minutes", "meetings", "website"] },
      { group: "marketing_site", slug: "volunteer", alt: "Cedar Grove PTO demo site volunteer sign up page", keywords: ["marketing", "volunteer", "sign up", "website"] },
      { group: "member_portal", slug: "portal-hub", alt: "Cedar Grove PTO member portal hub for families", keywords: ["member", "portal", "hub", "family"] },
      { group: "member_portal", slug: "portal-calendar", alt: "Cedar Grove PTO member portal calendar", keywords: ["member", "portal", "calendar", "events"] },
      { group: "member_portal", slug: "portal-help", alt: "Cedar Grove PTO member portal help", keywords: ["member", "portal", "help"] },
      { group: "client_staff", slug: "staff-home", alt: "Cedar Grove PTO Client Staff home with business name, tagline and brand colors", keywords: ["client staff", "staff home", "brand settings"] },
      { group: "client_staff", slug: "staff-programs", alt: "Cedar Grove PTO Client Staff programs", keywords: ["client staff", "programs", "enrichment"] },
      { group: "client_staff", slug: "staff-signups", alt: "Cedar Grove PTO Client Staff sign ups", keywords: ["client staff", "signups", "sign up", "volunteer"] },
      { group: "client_staff", slug: "staff-membership", alt: "Cedar Grove PTO Client Staff membership settings", keywords: ["client staff", "membership", "roster"] },
      { group: "client_staff", slug: "staff-pages", alt: "Cedar Grove PTO Client Staff website pages editor", keywords: ["client staff", "pages", "site", "website editor"] },
      { group: "client_staff", slug: "staff-messages", alt: "Cedar Grove PTO Client Staff messages inbox", keywords: ["client staff", "messages", "inbox", "parent"] },
      { group: "client_staff", slug: "staff-newsletter", alt: "Cedar Grove PTO Client Staff newsletter composer", keywords: ["client staff", "newsletter", "email"] },
      { group: "client_staff", slug: "staff-events", alt: "Cedar Grove PTO Client Staff events", keywords: ["client staff", "events", "calendar"] },
      { group: "client_staff", slug: "staff-members", alt: "Cedar Grove PTO Client Staff members list (names blurred)", keywords: ["client staff", "members", "families", "roster"] },
      { group: "client_staff", slug: "staff-volunteers", alt: "Cedar Grove PTO Client Staff volunteers", keywords: ["client staff", "volunteers", "volunteer"] },
      { group: "client_staff", slug: "staff-surveys", alt: "Cedar Grove PTO Client Staff surveys", keywords: ["client staff", "surveys", "feedback"] },
      { group: "client_staff", slug: "staff-content", alt: "Cedar Grove PTO Client Staff content desk", keywords: ["client staff", "content", "posts"] },
      { group: "client_staff", slug: "staff-brand", alt: "Cedar Grove PTO Client Staff brand settings", keywords: ["client staff", "brand", "logo", "colors"] },
      { group: "client_staff", slug: "staff-site", alt: "Cedar Grove PTO Client Staff site settings", keywords: ["client staff", "site", "settings"] },
      { group: "client_staff", slug: "staff-help", alt: "Cedar Grove PTO Client Staff help", keywords: ["client staff", "help"] }
    ];
    PAVILION_FEATURES = [
      img("pavilion", PV, "/gallery/features/staff-pavilion-home.png", "Pavilion Brand Staff home", [
        "brand staff",
        "staff home",
        "needs you"
      ]),
      img("pavilion", PV, "/gallery/features/staff-pavilion-social.png", "Pavilion Brand Staff Social queue", [
        "social",
        "queue",
        "fill",
        "approve"
      ]),
      img("pavilion", PV, "/gallery/features/staff-pavilion-customers.png", "Pavilion Brand Staff Customers", [
        "customers",
        "fleet",
        "org"
      ]),
      img("pavilion", PV, "/gallery/features/staff-pavilion-seo.png", "Pavilion Brand Staff SEO desk", [
        "seo",
        "search",
        "rankings"
      ]),
      // These six were captured in the Riverside demo workspace: every frame shows the
      // "Demo: Riverside Elementary PTO" banner. The alt says so, which keeps them out of
      // Pavilion marketing renders (isBannedPavilionMarketingSource) until they are recaptured.
      img("pavilion", PV, "/gallery/features/client-staff-home.png", "Client Staff home (Riverside demo capture)", [
        "client staff",
        "staff home",
        "day to day"
      ]),
      img("pavilion", PV, "/gallery/features/client-staff-messages.png", "Client Staff messages (Riverside demo capture)", [
        "messages",
        "inbox",
        "parent"
      ]),
      img("pavilion", PV, "/gallery/features/client-staff-memberships.png", "Client Staff memberships (Riverside demo capture)", [
        "membership",
        "roster"
      ]),
      img("pavilion", PV, "/gallery/features/client-staff-pages.png", "Client Staff pages (Riverside demo capture)", [
        "pages",
        "visitor",
        "site"
      ]),
      img("pavilion", PV, "/gallery/features/client-staff-programs.png", "Client Staff programs (Riverside demo capture)", [
        "programs",
        "enrichment"
      ]),
      img("pavilion", PV, "/gallery/features/member-hub.png", "Member portal hub (Riverside demo capture)", [
        "member",
        "portal",
        "hub",
        "family"
      ]),
      img("pavilion", PV, "/gallery/features/shms-staff-home.png", "SHMS Client Staff home", [
        "client staff",
        "school",
        "shms"
      ]),
      img("pavilion", PV, "/gallery/features/shms-staff-site.png", "SHMS Client Staff site settings", [
        "site",
        "settings",
        "pages"
      ]),
      // Reviewed 2026-11-25 (Rob allowed SHMS PTO footage with no student names or financial data):
      // events, faq and fundraising pass. The other shms-* captures show Cove card balances, prices,
      // students, Bank of America or Cove names and stay banned.
      img("pavilion", PV, "/gallery/features/shms-staff-events.png", "School PTO staff events", ["events", "calendar"]),
      img("pavilion", PV, "/gallery/features/shms-staff-faq.png", "School PTO staff FAQ", ["faq", "help", "membership"]),
      img("pavilion", PV, "/gallery/features/shms-staff-fundraising.png", "School PTO staff fundraising", [
        "fundraising",
        "volunteer"
      ]),
      img("pavilion", PV, "/gallery/features/shms-staff-help.png", "SHMS Client Staff help", ["help"]),
      img("pavilion", PV, "/gallery/features/shms-member-hub.png", "SHMS member portal hub", [
        "member",
        "portal",
        "hub"
      ]),
      img("pavilion", PV, "/gallery/features/shms-member-calendar.png", "SHMS member calendar", [
        "calendar",
        "member"
      ]),
      img("pavilion", PV, "/gallery/features/shms-member-store.png", "SHMS member store", ["store", "member"]),
      img("pavilion", PV, "/gallery/features/shms-member-help.png", "SHMS member help", ["help", "member"]),
      img("pavilion", PV, "/gallery/features/shms-member-surveys.png", "SHMS member surveys", [
        "surveys",
        "member"
      ]),
      ...CEDAR_GROVE_ASSETS.map(
        (a) => tagged(a.group, img("pavilion", PV, `/gallery/features/cedar-grove-${a.slug}-16x9.webp`, a.alt, a.keywords, "https://communityboardhq.com"))
      )
    ];
    FL = "https://businessrocket.ai";
    FIELDLANE_ASSETS = [
      { base: "public-home", alt: "Fieldlane Home Services homepage hero on homeservicesportal.com, with Book a visit and See services", keywords: ["marketing", "homepage", "visitor"], page: "https://homeservicesportal.com/" },
      { base: "public-services", alt: "Fieldlane services page showing HVAC, Plumbing, and Roofing on homeservicesportal.com", keywords: ["marketing", "services", "website"], page: "https://homeservicesportal.com/services" },
      { base: "public-book", alt: "Fieldlane Book a visit request form on homeservicesportal.com", keywords: ["book", "request", "website"], page: "https://homeservicesportal.com/contact/book" },
      { base: "client-portal", alt: "Fieldlane client member portal with jobs, estimates, and invoices", keywords: ["member", "portal", "jobs", "estimates", "invoices"], page: "https://homeservicesportal.com/" },
      { base: "staff-home", alt: "Fieldlane staff desk Home view for renaming the business and brand settings", keywords: ["client staff", "staff home", "brand settings"], page: "https://homeservicesportal.com/" },
      { base: "staff-jobs", alt: "Fieldlane staff desk Jobs view with the new-job form and scheduled work orders", keywords: ["client staff", "jobs", "work orders"], page: "https://homeservicesportal.com/" },
      { base: "staff-dispatch", alt: "Fieldlane staff desk Dispatch board with visit windows and technician assignment", keywords: ["client staff", "dispatch", "scheduling"], page: "https://homeservicesportal.com/" },
      { base: "integrations", alt: "Fieldlane staff Integrations page, cropped from the top, showing search settings plus Facebook and Instagram connections", keywords: ["client staff", "integrations", "facebook", "instagram"], page: "https://homeservicesportal.com/" },
      { base: "home-hero", alt: "Live Fieldlane homepage hero on homeservicesportal.com, with the headline and booking buttons", keywords: ["marketing", "homepage", "hero"], page: "https://homeservicesportal.com/" },
      { base: "home-trades-section", alt: "Fieldlane homepage local-crew section with the work van, company-stack pitch, and trades we handle", keywords: ["marketing", "homepage", "trades"], page: "https://homeservicesportal.com/" },
      { base: "services-page", alt: "Live Fieldlane services page on homeservicesportal.com with HVAC, Plumbing, and Roofing cards", keywords: ["marketing", "services", "website"], page: "https://homeservicesportal.com/services" },
      { base: "booking-form", alt: "Live Fieldlane Book a visit form on homeservicesportal.com", keywords: ["book", "request", "website"], page: "https://homeservicesportal.com/contact/book" }
    ];
    FIELDLANE_SITE_ASSETS = [
      { group: "marketing_site", base: "site-home", alt: "Fieldlane Home Services homepage with Book a visit and See services", keywords: ["marketing", "homepage", "visitor", "website"], page: "https://homeservicesportal.com/" },
      { group: "marketing_site", base: "site-how-it-works", alt: "Fieldlane How a visit works page: booking, visit, estimate and invoice steps", keywords: ["marketing", "how it works", "booking", "website"], page: "https://homeservicesportal.com/how-it-works" },
      { group: "member_portal", base: "site-portal-hub", alt: "Fieldlane client portal hub with visits, estimates, invoices, account and messages", keywords: ["member", "portal", "hub", "estimates", "invoices"], page: "https://homeservicesportal.com/" },
      { group: "member_portal", base: "site-portal-help", alt: "Fieldlane client portal Help with guides and support", keywords: ["member", "portal", "help"], page: "https://homeservicesportal.com/" },
      { group: "member_portal", base: "site-portal-section-jobs", alt: "Fieldlane client portal scrolled to scheduled jobs and estimates to approve", keywords: ["member", "portal", "jobs", "estimates"], page: "https://homeservicesportal.com/" },
      { group: "member_portal", base: "site-portal-section-invoices", alt: "Fieldlane client portal invoices with online payments note, My Account and Messages", keywords: ["member", "portal", "invoices", "payments"], page: "https://homeservicesportal.com/" },
      { group: "member_portal", base: "site-portal-section-messages", alt: "Fieldlane client portal My Account and Messages thread list", keywords: ["member", "portal", "messages", "account"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-dispatch", alt: "Fieldlane Staff dispatch board with crew, job cards and unscheduled jobs", keywords: ["client staff", "dispatch", "scheduling", "crew"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-estimates", alt: "Fieldlane Staff estimates desk with open estimates and Create invoice", keywords: ["client staff", "estimates", "quotes"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-invoices", alt: "Fieldlane Staff invoices desk with open job invoices", keywords: ["client staff", "invoices", "billing"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-jobs", alt: "Fieldlane Staff jobs list with status, schedule and tech assignment", keywords: ["client staff", "jobs", "work orders"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-members", alt: "Fieldlane Staff members list with client accounts", keywords: ["client staff", "members", "clients"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-messages", alt: "Fieldlane Staff messages inbox with chat threads and website form requests", keywords: ["client staff", "messages", "inbox"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-pipeline", alt: "Fieldlane Staff pipeline board with Lead, Quoted and Won columns", keywords: ["client staff", "pipeline", "leads", "sales"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-social", alt: "Fieldlane Staff social queue with fill open slots, scheduled posts and connected accounts", keywords: ["client staff", "social", "queue", "posts"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-integrations", alt: "Fieldlane Staff integrations page for connecting accounts", keywords: ["client staff", "integrations", "accounts"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-newsletter", alt: "Fieldlane Staff newsletter composer and send history", keywords: ["client staff", "newsletter", "email"], page: "https://homeservicesportal.com/" },
      { group: "client_staff", base: "site-staff-pages", alt: "Fieldlane Staff website pages editor", keywords: ["client staff", "pages", "website editor"], page: "https://homeservicesportal.com/" }
    ];
    FIELDLANE_RATIOS = ["16x9", "1x1", "4x5", "og"];
    BUSINESSROCKET_FEATURES = [
      ...FIELDLANE_ASSETS.map(
        (a) => img("businessrocket", FL, `/gallery/fieldlane/${a.base}-16x9.webp`, a.alt, [...a.keywords], a.page)
      ),
      ...FIELDLANE_SITE_ASSETS.map(
        (a) => tagged(a.group, img("businessrocket", FL, `/gallery/fieldlane/${a.base}-16x9.webp`, a.alt, a.keywords, a.page))
      )
    ];
    AURAFLUX_FEATURES = [
      img("auraflux", AF2, "/gallery/features/portal-01-home.png", "AuraFlux customer portal home with Peaks, Library, Analytics, Jobs, Review Queue and Channels cards", ["home", "hub", "portal", "dashboard", "af-home"]),
      img("auraflux", AF2, "/gallery/features/portal-02-peaks.png", "AuraFlux Peaks source picker: YouTube, Twitch or Kick VODs with date, duration and sort filters", ["peaks", "vod", "highlights", "discovery", "twitch", "kick", "youtube", "af-peaks"]),
      img("auraflux", AF2, "/gallery/features/portal-03-library-mine.png", "AuraFlux Library, Mine tab, before the first published Short", ["library", "shorts", "empty state", "af-library"]),
      img("auraflux", AF2, "/gallery/features/portal-05-jobs-hub.png", "AuraFlux Jobs hub with in progress, needs attention, ready to review and completed counts plus API access", ["jobs", "production", "api", "status", "af-jobs"]),
      img("auraflux", AF2, "/gallery/features/portal-06-wizard-templates.png", "AuraFlux Create a video wizard with templates such as TikTok Clutch, YouTube Deep Dive and Quick Guide", ["new job", "wizard", "templates", "spec", "af-jobs"]),
      img("auraflux", AF2, "/gallery/features/portal-07-wizard-source.png", "AuraFlux job wizard from scratch: what are you making, source video picker and 9:16 output preview", ["new job", "wizard", "source video", "vod", "af-jobs"]),
      img("auraflux", AF2, "/gallery/features/portal-08-wizard-format.png", "AuraFlux job wizard format, duration and where to publish: 9:16, 1:1 and 16:9 for Shorts, TikTok and Reels", ["format", "vertical", "9:16", "duration", "publish targets", "af-format"]),
      img("auraflux", AF2, "/gallery/features/portal-09-wizard-tools.png", "AuraFlux job wizard production tools: captions, color grade, audio cleanup, effects and branded intro", ["edit", "captions", "effects", "audio", "branding", "af-edit"]),
      img("auraflux", AF2, "/gallery/features/portal-10-wizard-publish.png", "AuraFlux job wizard publish settings with Review before publishing and optional title, description and tags", ["publish", "review gate", "metadata", "af-review"]),
      img("auraflux", AF2, "/gallery/features/portal-11-jobs-active.png", "AuraFlux In Progress jobs list, empty state with Create a job", ["jobs", "in progress", "empty state", "af-jobs"]),
      img("auraflux", AF2, "/gallery/features/portal-12-jobs-history.png", "AuraFlux job History, empty state before the first published job", ["jobs", "history", "empty state", "af-jobs"]),
      img("auraflux", AF2, "/gallery/features/portal-13-review-queue.png", "AuraFlux Review Queue with a Short awaiting Approve and Schedule for YouTube and TikTok", ["review", "approve", "publish queue", "clip approval", "af-review"]),
      img("auraflux", AF2, "/gallery/features/portal-14-review-item.png", "AuraFlux review detail with a quality score and per network publish copy for YouTube and TikTok (preview blurred)", ["review", "captions", "publish copy", "hashtags", "af-review"]),
      img("auraflux", AF2, "/gallery/features/portal-15-schedule-month.png", "AuraFlux Schedule month view with the recommended Shorts to long form mix and a daily cadence plan", ["schedule", "calendar", "cadence", "creator calendar", "af-schedule"]),
      img("auraflux", AF2, "/gallery/features/portal-16-schedule-upcoming.png", "AuraFlux Schedule, Upcoming tab, empty state", ["schedule", "upcoming", "publish queue", "af-schedule"]),
      img("auraflux", AF2, "/gallery/features/portal-17-schedule-recurring.png", "AuraFlux Schedule assistant that drafts a 30 day publishing plan from templates and goals", ["schedule", "recurring", "assistant", "af-schedule"]),
      img("auraflux", AF2, "/gallery/features/portal-18-schedule-history.png", "AuraFlux Schedule, History tab, empty state", ["schedule", "history", "af-schedule"]),
      img("auraflux", AF2, "/gallery/features/portal-19-schedule-mine.png", "AuraFlux My Schedule with preferred publish slots for YouTube, TikTok and Instagram", ["schedule", "publish times", "youtube", "tiktok", "instagram", "af-schedule"]),
      img("auraflux", AF2, "/gallery/features/portal-20-templates.png", "AuraFlux My Templates, empty state for reusable job configurations", ["templates", "recurring", "empty state", "af-templates"]),
      img("auraflux", AF2, "/gallery/features/portal-21-analytics.png", "AuraFlux Analytics across YouTube, TikTok and Instagram with lifetime channel totals (values blurred)", ["analytics", "views", "engagement", "af-analytics"]),
      img("auraflux", AF2, "/gallery/features/portal-23-billing.png", "AuraFlux Billing and Brands with VOD hours used, brand list and plan upgrade (prices blurred)", ["billing", "plan", "vod hours", "brands", "af-billing"]),
      img("auraflux", AF2, "/gallery/features/portal-24-settings.png", "AuraFlux Settings hub with account, brand, source channels, social accounts, team and API health", ["settings", "integrations", "team", "api health", "af-settings"]),
      img("auraflux", AF2, "/gallery/features/portal-25-settings-brand.png", "AuraFlux Brand settings for brand name, logo and intro and outro cards", ["brand", "logo", "intro", "outro", "af-brand"]),
      img("auraflux", AF2, "/gallery/features/portal-26-settings-channels.png", "AuraFlux My Channels for Twitch, Kick and YouTube source channels", ["channels", "twitch", "kick", "youtube", "sources", "af-channels"]),
      img("auraflux", AF2, "/gallery/features/portal-27-settings-social.png", "AuraFlux My Social Accounts to publish to YouTube, TikTok and Instagram with first party OAuth", ["social", "publish", "oauth", "youtube", "tiktok", "instagram", "af-social-accounts"]),
      img("auraflux", AF2, "/gallery/features/portal-28-support.png", "AuraFlux Support with the Assist chat and documentation guides", ["support", "assist", "help", "docs", "af-support"])
    ];
    FEATURE_PROOF_IMAGES = [
      ...PAVILION_FEATURES.filter(isMarketingSafePavilionProof),
      ...BUSINESSROCKET_FEATURES,
      ...AURAFLUX_FEATURES
    ];
    FEATURE_PROOF_PATH = /\/gallery\/(features\/[a-z0-9._-]+\.(jpe?g|png|webp)|clients\/[a-z0-9._/-]+\.(jpe?g|png)|demo\/br\/[a-z0-9._-]+\.(jpe?g|png)|fieldlane\/[a-z0-9._-]+\.webp)$/i;
  }
});

// src/ai/gallery-catalog.ts
var gallery_catalog_exports = {};
__export(gallery_catalog_exports, {
  galleryCatalogFor: () => galleryCatalogFor,
  galleryCatalogSize: () => galleryCatalogSize,
  galleryGroupLabel: () => galleryGroupLabel,
  galleryGroups: () => galleryGroups,
  galleryItemByUrl: () => galleryItemByUrl,
  isGalleryUrlAllowed: () => isGalleryUrlAllowed
});
function sourceForGroup(group) {
  if (group === "brand_staff" || group === "client_staff" || group === "member") return "site_ui";
  if (group === "client_site" || group === "marketing_site") return "site_ui";
  if (group === "demo") return "ai_gallery";
  return "site_ui";
}
function enrichGalleryItem(base) {
  return __spreadProps(__spreadValues({}, base), {
    source: sourceForGroup(base.group),
    aspectRatio: "16:9",
    visualDescription: base.alt.slice(0, 160) || `${base.group} product screenshot`,
    tags: base.keywords.slice()
  });
}
function groupForFeature(img2) {
  if (img2.group === "member_portal") return "member";
  if (img2.group === "client_staff" || img2.group === "marketing_site") return img2.group;
  const hay = `${img2.alt} ${img2.keywords.join(" ")} ${img2.url}`.toLowerCase();
  if (/client staff|staff-(home|jobs|dispatch|estimates|invoices|pipeline|messages|members|access|board|brand|pages|content|site|nav|faq|membership|tiers|help|newsletter|social|payments)|shms-staff|membership|programs|pages|messages|events/.test(hay)) {
    return "client_staff";
  }
  if (/\b(member|portal|hub|family)\b/.test(hay) && !/staff/.test(hay)) return "member";
  if (/marketing|homepage|visitor|website|site page|public-(home|services|book)|home-(hero|trades)|services-page|booking-form/.test(hay)) {
    return "marketing_site";
  }
  if (/\/gallery\/demo\//.test(img2.url) || /demo\.businessrocket/.test(img2.page)) return "demo";
  if (/brand staff|staff-pavilion|staff-af|social queue|seo|outbound|blog|ads|scorecard/.test(hay)) {
    return "brand_staff";
  }
  return "marketing_site";
}
function idFromUrl(url) {
  try {
    const u = new URL(url);
    return u.pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "__") || "item";
  } catch (e) {
    return url.replace(/[^a-z0-9]+/gi, "_").slice(0, 80);
  }
}
function fromFeature(img2) {
  const group = groupForFeature(img2);
  return enrichGalleryItem({
    id: idFromUrl(img2.url),
    url: img2.url,
    alt: img2.alt,
    page: img2.page,
    group,
    keywords: img2.keywords.slice()
  });
}
function fromClient(img2) {
  return enrichGalleryItem({
    id: idFromUrl(img2.url),
    url: img2.url,
    alt: img2.alt,
    page: img2.page,
    group: "client_site",
    keywords: img2.keywords.slice()
  });
}
function galleryCatalogFor(input) {
  var _a, _b;
  const domain = (input.domain || "").replace(/^www\./i, "").toLowerCase();
  const workspaceId = (input.workspaceId || "").trim().toLowerCase();
  const brand = (_b = (_a = input.brand) != null ? _a : domain ? featureProofBrandForDomain(domain) : null) != null ? _b : workspaceId === "br" || workspaceId === "businessrocket" ? "businessrocket" : workspaceId === "pavilion" || workspaceId === "onpavilion" ? "pavilion" : workspaceId === "auraflux" || workspaceId === "af" ? "auraflux" : null;
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const push = (item) => {
    const key = item.url.split("?")[0].toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(item);
  };
  if (brand) {
    for (const img2 of featureProofForBrand(brand)) push(fromFeature(img2));
  }
  if (!brand) {
    if (domain) {
      for (const img2 of clientSiteProofForDomain(domain)) push(fromClient(img2));
    }
    if (workspaceId) {
      for (const img2 of clientSiteProofForWorkspace(workspaceId)) push(fromClient(img2));
    }
  }
  return brand ? out.filter((item) => item.group !== "client_site" && !isClientSiteAssetUrl(item.url)) : out;
}
function galleryItemByUrl(url, input) {
  const key = url.split("?")[0].toLowerCase();
  return galleryCatalogFor(input).find((i) => i.url.split("?")[0].toLowerCase() === key) || null;
}
function isGalleryUrlAllowed(url, input) {
  return Boolean(galleryItemByUrl(url, input));
}
function galleryGroups() {
  return ["brand_staff", "client_staff", "member", "marketing_site", "client_site", "demo"];
}
function galleryGroupLabel(group) {
  switch (group) {
    case "brand_staff":
      return "Brand Staff";
    case "client_staff":
      return "Client Staff";
    case "member":
      return "Member portal";
    case "marketing_site":
      return "Marketing site";
    case "client_site":
      return "Client site";
    case "demo":
      return "Demo";
    default:
      return group;
  }
}
function galleryCatalogSize() {
  return FEATURE_PROOF_IMAGES.length + CLIENT_SITE_PROOF_IMAGES.length;
}
var init_gallery_catalog = __esm({
  "src/ai/gallery-catalog.ts"() {
    "use strict";
    init_client_site_proof();
    init_feature_proof();
  }
});

// src/ai/index.ts
var ai_exports = {};
__export(ai_exports, {
  AI_META_MAX: () => AI_META_MAX,
  AI_SUBJECT_WINDOW_DAYS: () => AI_SUBJECT_WINDOW_DAYS,
  BLOG_INLINE_PICTURE_TARGET: () => BLOG_INLINE_PICTURE_TARGET,
  BROLL_TOPICS: () => BROLL_TOPICS,
  CALENDAR_DRAFT_SOURCE: () => CALENDAR_DRAFT_SOURCE,
  CALENDAR_LONG_FORM_HOUR: () => CALENDAR_LONG_FORM_HOUR,
  CALENDAR_LONG_FORM_MINUTE: () => CALENDAR_LONG_FORM_MINUTE,
  CALENDAR_SLOT_HOUR: () => CALENDAR_SLOT_HOUR,
  CALENDAR_SLOT_MINUTE: () => CALENDAR_SLOT_MINUTE,
  CAPTION_DEFAULT_STYLE: () => CAPTION_DEFAULT_STYLE,
  CLIENT_PORTFOLIO_MIRROR_URLS: () => CLIENT_PORTFOLIO_MIRROR_URLS,
  CLIENT_SITE_PROOF_IMAGES: () => CLIENT_SITE_PROOF_IMAGES,
  CLIENT_SITE_PROOF_PATH: () => CLIENT_SITE_PROOF_PATH,
  DEFAULT_CADENCE_WINDOW_WEEKS: () => DEFAULT_CADENCE_WINDOW_WEEKS,
  DEFAULT_CALENDAR_POSTS_PER_WEEK: () => DEFAULT_CALENDAR_POSTS_PER_WEEK,
  DEFAULT_CALENDAR_WEEKDAYS: () => DEFAULT_CALENDAR_WEEKDAYS,
  DEFAULT_CALENDAR_WEEKS: () => DEFAULT_CALENDAR_WEEKS,
  DEFAULT_IMAGE_MODELS: () => DEFAULT_IMAGE_MODELS,
  DEFAULT_VIDEO_LONG_FORM_PER_WEEK: () => DEFAULT_VIDEO_LONG_FORM_PER_WEEK,
  DEFAULT_VIDEO_LONG_WEEKDAY: () => DEFAULT_VIDEO_LONG_WEEKDAY,
  DEFAULT_VIDEO_SHORTS_PER_WEEK: () => DEFAULT_VIDEO_SHORTS_PER_WEEK,
  DEFAULT_VIDEO_SHORT_WEEKDAYS: () => DEFAULT_VIDEO_SHORT_WEEKDAYS,
  DRAFT_RESLOT_MAX_WEEKS: () => DRAFT_RESLOT_MAX_WEEKS,
  EXCLUSIVE_ACCOUNT_SOURCES: () => EXCLUSIVE_ACCOUNT_SOURCES,
  FEATURE_PROOF_GROUPS: () => FEATURE_PROOF_GROUPS,
  FEATURE_PROOF_IMAGES: () => FEATURE_PROOF_IMAGES,
  FEATURE_PROOF_PATH: () => FEATURE_PROOF_PATH,
  FEED_WEIGHTS: () => FEED_WEIGHTS,
  FIELDLANE_RATIOS: () => FIELDLANE_RATIOS,
  FILL_SKIP_BACKOFF_MS: () => FILL_SKIP_BACKOFF_MS,
  FILL_SKIP_CODES: () => FILL_SKIP_CODES,
  FILL_SKIP_LEDGER_MAX: () => FILL_SKIP_LEDGER_MAX,
  IMAGE_WINDOW_DAYS: () => IMAGE_WINDOW_DAYS,
  KEYWORD_RESEARCH_SYSTEM: () => KEYWORD_RESEARCH_SYSTEM,
  LINKEDIN_WEIGHTS: () => LINKEDIN_WEIGHTS,
  LONG_VOICE_CHARS: () => LONG_VOICE_CHARS,
  MAX_CALENDAR_POSTS: () => MAX_CALENDAR_POSTS,
  MAX_WAITING_AI_DRAFTS: () => MAX_WAITING_AI_DRAFTS,
  MONTHLY_SPRINT_BRANDS: () => MONTHLY_SPRINT_BRANDS,
  MONTHLY_SPRINT_BRAND_STAGGER_MS: () => MONTHLY_SPRINT_BRAND_STAGGER_MS,
  MONTHLY_SPRINT_CHUNK_BUDGET_MS: () => MONTHLY_SPRINT_CHUNK_BUDGET_MS,
  MONTHLY_SPRINT_CHUNK_SLOTS: () => MONTHLY_SPRINT_CHUNK_SLOTS,
  MONTHLY_SPRINT_SOURCE: () => MONTHLY_SPRINT_SOURCE,
  MONTHLY_SPRINT_WAITING_DRAFT_LIMIT: () => MONTHLY_SPRINT_WAITING_DRAFT_LIMIT,
  MONTH_FILL_SLOT_CEILING: () => MONTH_FILL_SLOT_CEILING,
  PAVILION_PRODUCT_GALLERY: () => PAVILION_PRODUCT_GALLERY,
  POST_CANVAS: () => POST_CANVAS,
  SAFE_ENVIRONMENT_SCENE: () => SAFE_ENVIRONMENT_SCENE,
  SCENE_VARIETY_HINT: () => SCENE_VARIETY_HINT,
  SHORTS_PER_MONTH: () => SHORTS_PER_MONTH,
  SHORT_VIDEO_REPURPOSE_NETWORKS: () => SHORT_VIDEO_REPURPOSE_NETWORKS,
  SHORT_VOICE_CHARS: () => SHORT_VOICE_CHARS,
  SOCIAL_ASPECT_RATIOS: () => SOCIAL_ASPECT_RATIOS,
  SOCIAL_CADENCE_TIME_ZONE: () => SOCIAL_CADENCE_TIME_ZONE,
  SOCIAL_POST_CONTRACT_VERSION: () => SOCIAL_POST_CONTRACT_VERSION,
  SOCIAL_VISUAL_TYPES: () => SOCIAL_VISUAL_TYPES,
  VIDEO_WINDOW_DAYS: () => VIDEO_WINDOW_DAYS,
  WEAK_CTA_PATTERNS: () => WEAK_CTA_PATTERNS,
  addCaptionToImageUrl: () => addCaptionToImageUrl,
  addCaptionToSocialPost: () => addCaptionToSocialPost,
  aiSubjectAllowed: () => aiSubjectAllowed,
  applyChunkToProgress: () => applyChunkToProgress,
  applyClusterLinks: () => applyClusterLinks,
  applyGeoHashtagPolicy: () => applyGeoHashtagPolicy,
  applyGeoHashtagsToCaption: () => applyGeoHashtagsToCaption,
  applyResearchedHashtags: () => applyResearchedHashtags,
  assembleBlogCluster: () => assembleBlogCluster,
  assetAllowed: () => assetAllowed,
  bandTextColor: () => bandTextColor,
  bestViewerLine: () => bestViewerLine,
  blockedKeysForBrand: () => blockedKeysForBrand,
  blogFaqJsonLd: () => blogFaqJsonLd,
  blogImageExcludeKey: () => blogImageExcludeKey,
  brandCadencePlan: () => brandCadencePlan,
  brandNameForGeoPolicy: () => brandNameForGeoPolicy,
  buildAiScenePrompt: () => buildAiScenePrompt,
  buildDefaultBeatSheet: () => buildDefaultBeatSheet,
  buildMonthlySprintScorecard: () => buildMonthlySprintScorecard,
  buildSocialWriterSystemPrompt: () => buildSocialWriterSystemPrompt,
  burnCaptionOnImage: () => burnCaptionOnImage,
  cadenceChannelsEquivalent: () => cadenceChannelsEquivalent,
  cadenceChannelsWithHealthyAccounts: () => cadenceChannelsWithHealthyAccounts,
  cadenceDayPlan: () => cadenceDayPlan,
  cadenceKindForFormat: () => cadenceKindForFormat,
  cadenceSnapshotForBrand: () => cadenceSnapshotForBrand,
  cadenceWindowEnd: () => cadenceWindowEnd,
  capabilitiesForBrand: () => capabilitiesForBrand,
  capabilitiesForBrandKey: () => capabilitiesForBrandKey,
  capabilityBrandForWorkspace: () => capabilityBrandForWorkspace,
  capabilityTopic: () => capabilityTopic,
  captionAllowsStaffDeskPortal: () => captionAllowsStaffDeskPortal,
  captionHeadline: () => captionHeadline,
  captionRatioFor: () => captionRatioFor,
  captionedAiMeta: () => captionedAiMeta,
  channelCadencePlan: () => channelCadencePlan,
  channelCadenceSnapshot: () => channelCadenceSnapshot,
  channelCadenceTable: () => channelCadenceTable,
  clientSiteProofForDomain: () => clientSiteProofForDomain,
  clientSiteProofForWorkspace: () => clientSiteProofForWorkspace,
  clientSiteProofPreferUrls: () => clientSiteProofPreferUrls,
  clusterBrief: () => clusterBrief,
  clusterSiblingLinks: () => clusterSiblingLinks,
  collectSiteImages: () => collectSiteImages,
  collectUsedBlogImageUrls: () => collectUsedBlogImageUrls,
  composeBlogHtml: () => composeBlogHtml,
  composePostImage: () => composePostImage,
  composeSocialPostText: () => composeSocialPostText,
  conformReusedFeedImage: () => conformReusedFeedImage,
  contrastRatio: () => contrastRatio,
  countBlogInlineImages: () => countBlogInlineImages,
  countWaitingDrafts: () => countWaitingDrafts,
  detectHashtagPlatform: () => detectHashtagPlatform,
  draftAiPost: () => draftAiPost,
  drawPoolImage: () => drawPoolImage,
  dropBlockedHashtags: () => dropBlockedHashtags,
  emptyMonthlySprintProgress: () => emptyMonthlySprintProgress,
  ensureBlogBodyPictures: () => ensureBlogBodyPictures,
  ensureBlogInternalLinks: () => ensureBlogInternalLinks,
  ensurePhraseInFirstSentence: () => ensurePhraseInFirstSentence,
  ensurePhrasePlacement: () => ensurePhrasePlacement,
  ensureStoryboardBeats: () => ensureStoryboardBeats,
  expandLongFormVoiceover: () => expandLongFormVoiceover,
  fallbackStoryboardVisuals: () => fallbackStoryboardVisuals,
  featureHintsFromDraft: () => featureHintsFromDraft,
  featureProofBrandForDomain: () => featureProofBrandForDomain,
  featureProofByGroup: () => featureProofByGroup,
  featureProofForBrand: () => featureProofForBrand,
  featureProofPreferUrls: () => featureProofPreferUrls,
  feedChannelsForBrand: () => feedChannelsForBrand,
  fieldlaneVariant: () => fieldlaneVariant,
  fillDraftSource: () => fillDraftSource,
  fillRunShouldLog: () => fillRunShouldLog,
  fillSkipActive: () => fillSkipActive,
  fillSkipLedgerChanged: () => fillSkipLedgerChanged,
  fillSkipLedgerRetried: () => fillSkipLedgerRetried,
  fillSkipReason: () => fillSkipReason,
  fillSkipState: () => fillSkipState,
  fillSkipSummary: () => fillSkipSummary,
  fillSlotKey: () => fillSlotKey,
  findCapabilityByTopic: () => findCapabilityByTopic,
  fitHeadlineBand: () => fitHeadlineBand,
  freshBlogTopics: () => freshBlogTopics,
  galleryCatalogFor: () => galleryCatalogFor,
  galleryCatalogSize: () => galleryCatalogSize,
  galleryGroupLabel: () => galleryGroupLabel,
  galleryGroups: () => galleryGroups,
  galleryItemByUrl: () => galleryItemByUrl,
  gbpChannelsForBrand: () => gbpChannelsForBrand,
  generateBlogScene: () => generateBlogScene,
  generatePostImage: () => generatePostImage,
  generationPromptSuffix: () => generationPromptSuffix,
  geoHashtagPolicyForBrand: () => geoHashtagPolicyForBrand,
  groupBlogThemes: () => groupBlogThemes,
  hasAiPost: () => hasAiPost,
  hashAssetKey: () => hashAssetKey,
  hashtagPolicyForPlatform: () => hashtagPolicyForPlatform,
  imagesInHtml: () => imagesInHtml,
  injectExactPhrase: () => injectExactPhrase,
  isCalendarOrSprintSource: () => isCalendarOrSprintSource,
  isClientSiteAssetUrl: () => isClientSiteAssetUrl,
  isGalleryUrlAllowed: () => isGalleryUrlAllowed,
  isLinkedInNarrativeNetwork: () => isLinkedInNarrativeNetwork,
  isLocationHashtag: () => isLocationHashtag,
  isMonthlySprintSource: () => isMonthlySprintSource,
  isNoVideoClientWorkspace: () => isNoVideoClientWorkspace,
  isPageOrRouteLabel: () => isPageOrRouteLabel,
  isoWeekKey: () => isoWeekKey,
  keywordGapFillHooks: () => keywordGapFillHooks,
  keywordResearchUserMessage: () => keywordResearchUserMessage,
  ledgerEntriesFromUse: () => ledgerEntriesFromUse,
  lengthenShortVoiceover: () => lengthenShortVoiceover,
  limitDraftLinks: () => limitDraftLinks,
  limitExactPhrase: () => limitExactPhrase,
  listRequiredSlots: () => listRequiredSlots,
  loadOfferUrls: () => loadOfferUrls,
  lockedHashtagsForBrand: () => lockedHashtagsForBrand,
  longFormWordTarget: () => longFormWordTarget,
  matchOfferUrl: () => matchOfferUrl,
  monthlyCadenceGrid: () => monthlyCadenceGrid,
  needsGalleryConfirm: () => needsGalleryConfirm,
  networkDisplayName: () => networkDisplayName,
  nextClientSiteProofImage: () => nextClientSiteProofImage,
  nextClusterPost: () => nextClusterPost,
  nextDistinctSource: () => nextDistinctSource,
  nextFeatureProofImage: () => nextFeatureProofImage,
  nextFillSkipLedger: () => nextFillSkipLedger,
  nextMonthlySprintChunk: () => nextMonthlySprintChunk,
  nextPavilionGalleryImage: () => nextPavilionGalleryImage,
  normalizeHashtag: () => normalizeHashtag2,
  normalizeWrittenBlog: () => normalizeWrittenBlog,
  normalizeWrittenPost: () => normalizeWrittenPost,
  offerUrlKey: () => offerUrlKey,
  outlineBlogCluster: () => outlineBlogCluster,
  pageRouteCapabilityTitles: () => pageRouteCapabilityTitles,
  parseAiMeta: () => parseAiMeta,
  parseFillSkipLedger: () => parseFillSkipLedger,
  parseFillSlotKey: () => parseFillSlotKey,
  parseKeywordResearch: () => parseKeywordResearch,
  partitionFillSlots: () => partitionFillSlots,
  pavilionGalleryPreferUrls: () => pavilionGalleryPreferUrls,
  pickAssetsForTopics: () => pickAssetsForTopics,
  pickBlogPictures: () => pickBlogPictures,
  pickBlogTopic: () => pickBlogTopic,
  pickMedia: () => pickMedia,
  pickSiteImage: () => pickSiteImage,
  pickSocialTopics: () => pickSocialTopics,
  pickSource: () => pickSource,
  pillarForDraft: () => pillarForDraft,
  planChannelForNetwork: () => planChannelForNetwork,
  planDraftReslots: () => planDraftReslots,
  planFillFromOpenSlots: () => planFillFromOpenSlots,
  planMonthlySprintChunks: () => planMonthlySprintChunks,
  planSocialCalendar: () => planSocialCalendar,
  planSocialVideoCalendar: () => planSocialVideoCalendar,
  plannedClusterQueries: () => plannedClusterQueries,
  polishShortVideoStoryboard: () => polishShortVideoStoryboard,
  portalRoutesForCaption: () => portalRoutesForCaption,
  preferCapabilityOfferUrls: () => preferCapabilityOfferUrls,
  preferredAspectForNetwork: () => preferredAspectForNetwork,
  primaryShortVideoNetwork: () => primaryShortVideoNetwork,
  r2CopyObject: () => r2CopyObject,
  r2DeleteObject: () => r2DeleteObject,
  r2GetObject: () => r2GetObject,
  r2ImageStore: () => r2ImageStore,
  r2KeyUnder: () => r2KeyUnder,
  r2PresignedGetUrl: () => r2PresignedGetUrl,
  r2PutObject: () => r2PutObject,
  redrawPostImage: () => redrawPostImage,
  refitAiMeta: () => refitAiMeta,
  refitSocialPostImage: () => refitSocialPostImage,
  repairBlogPost: () => repairBlogPost,
  replaceSocialPostImage: () => replaceSocialPostImage,
  researchPostKeywords: () => researchPostKeywords,
  researchSocialHashtags: () => researchSocialHashtags,
  resolveBrandStyle: () => resolveBrandStyle,
  resolveLaneChannels: () => resolveLaneChannels,
  resolveSecondaryKeywords: () => resolveSecondaryKeywords,
  rewriteOpeningWithKeyword: () => rewriteOpeningWithKeyword,
  runMonthlySocialSprintPlan: () => runMonthlySocialSprintPlan,
  sceneForCompose: () => sceneForCompose,
  sceneHasBlankFacingScreen: () => sceneHasBlankFacingScreen,
  sceneHasText: () => sceneHasText,
  sceneImageFormat: () => sceneImageFormat,
  scenePrompt: () => scenePrompt,
  sceneShape: () => sceneShape,
  scoreAssetForTopics: () => scoreAssetForTopics,
  scrubFacingBlankScreens: () => scrubFacingBlankScreens,
  selectBrollTopics: () => selectBrollTopics,
  seoKeywordLines: () => seoKeywordLines,
  shortPackChannelsForBrand: () => shortPackChannelsForBrand,
  shortVideoGroupId: () => shortVideoGroupId,
  shortVideoSeenKey: () => shortVideoSeenKey,
  shortsLanePlan: () => shortsLanePlan,
  shouldPauseForWaitingDrafts: () => shouldPauseForWaitingDrafts,
  signV4: () => signV4,
  siteImageKey: () => siteImageKey,
  sliceOpenSlotsForChunk: () => sliceOpenSlotsForChunk,
  slotAccountHealthy: () => slotAccountHealthy,
  slotOccupancy: () => slotOccupancy,
  sprintSlotKey: () => sprintSlotKey,
  staleDraftReason: () => staleDraftReason,
  stockVideoStills: () => stockVideoStills,
  storeNetworkForPlanChannel: () => storeNetworkForPlanChannel,
  synthesizeBeatSheetForLegacyStoryboard: () => synthesizeBeatSheetForLegacyStoryboard,
  titleWithPhraseAndBenefit: () => titleWithPhraseAndBenefit,
  toAiStaffDraft: () => toAiStaffDraft,
  topicsForSocialCalendar: () => topicsForSocialCalendar,
  unavailableKeys: () => unavailableKeys,
  unsplashPoolPicks: () => unsplashPoolPicks,
  validateSocialPostDraft: () => validateSocialPostDraft,
  videoCalendarSeenKey: () => videoCalendarSeenKey,
  videoFormForCadenceKind: () => videoFormForCadenceKind,
  voiceoverWordTargetLine: () => voiceoverWordTargetLine,
  waitingDraftLimitForSource: () => waitingDraftLimitForSource,
  weightsForShare: () => weightsForShare,
  withBlogImages: () => withBlogImages,
  withFillSkipRows: () => withFillSkipRows,
  withGalleryConfirmed: () => withGalleryConfirmed,
  withImageFailure: () => withImageFailure,
  withPostKeywords: () => withPostKeywords,
  withRedrawnImage: () => withRedrawnImage,
  writeBlogPost: () => writeBlogPost,
  writeSocialPost: () => writeSocialPost
});
module.exports = __toCommonJS(ai_exports);

// ../contracts/dist/chunk-ORMEWXMH.js
var __defProp2 = Object.defineProperty;
var __defProps2 = Object.defineProperties;
var __getOwnPropDescs2 = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp2(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues2 = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp2.call(b, prop))
      __defNormalProp2(a, prop, b[prop]);
  if (__getOwnPropSymbols2)
    for (var prop of __getOwnPropSymbols2(b)) {
      if (__propIsEnum2.call(b, prop))
        __defNormalProp2(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps2 = (a, b) => __defProps2(a, __getOwnPropDescs2(b));

// ../contracts/dist/index.js
var PROGRAM_MODULE_CONTRACT_VERSION = "programs.v1";
var PROGRAM_MODULE_CAPABILITY = {
  catalog: "programs.catalog",
  rollingEnrollment: "programs.rolling_enrollment",
  expressCheckout: "programs.express_checkout",
  roster: "programs.roster"
};
var PROGRAM_MODULE_CONTRACTS = {
  "site.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [
      PROGRAM_MODULE_CAPABILITY.catalog,
      PROGRAM_MODULE_CAPABILITY.rollingEnrollment
    ]
  },
  "portal.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.expressCheckout]
  },
  "staff.programs": {
    version: PROGRAM_MODULE_CONTRACT_VERSION,
    capabilities: [PROGRAM_MODULE_CAPABILITY.roster]
  }
};
var MODULE_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MODULE_GROUPS = [
  "website",
  "portal",
  "staff",
  "commerce",
  "comms",
  "finance",
  "connect",
  "platform"
];
var PRODUCT_MODULE_IDS = [
  "site.home",
  "site.marketing_pages",
  "site.programs",
  "site.events",
  "site.fundraising",
  "site.retail",
  "site.membership_public",
  "site.signups",
  "site.surveys",
  "site.donate",
  "site.p2p",
  "site.custom_pages",
  "site.blog",
  "portal.family",
  "portal.membership",
  "portal.messages",
  "portal.community",
  "portal.raise",
  "portal.store_card",
  "portal.programs",
  "staff.membership",
  "staff.members",
  "staff.messages",
  "staff.community",
  "staff.events",
  "staff.signups",
  "staff.programs",
  "staff.cms",
  "staff.pages",
  "staff.brand",
  "staff.blog",
  "staff.comms",
  "staff.newsletter",
  "staff.retail",
  "staff.discounts",
  "staff.pos",
  "staff.finance",
  "staff.budget",
  "staff.expenses",
  "staff.timesheets",
  "staff.tax",
  "staff.check_in",
  "staff.directory_print",
  "staff.sms",
  "staff.help",
  "connect.legacyCms",
  "connect.square",
  "connect.square_ach",
  "connect.plaid",
  "connect.gmail",
  "connect.twilio",
  "platform.trial",
  "platform.fleet",
  "rcg.pool",
  "rcg.email_outbound",
  "rcg.roles",
  "rcg.community",
  "rcg.social_extras",
  "br.scheduling",
  "br.invoices",
  "br.crm_pipeline",
  "br.client_portal",
  "af.overview",
  "af.customers",
  "af.users",
  "af.support",
  "af.sms",
  "af.phone",
  "af.chat",
  "af.crm",
  "af.permissions",
  "af.site",
  "af.content",
  "af.jobs",
  "af.review",
  "af.generate",
  "af.canva"
];
var ALL = ["pavilion", "businessrocket", "auraflux"];
var PAVILION = ["pavilion"];
var PAVILION_BR = ["pavilion", "businessrocket"];
var BR = ["businessrocket"];
var AF = ["auraflux"];
var RCG = ["rcg"];
var MODULE_DEFINITIONS = [
  ["site.home", "Public home", "website", PAVILION_BR, "Visitor home and primary landing"],
  ["site.marketing_pages", "Marketing pages", "website", PAVILION_BR, "About, team, contact, legal"],
  ["site.programs", "Programs catalog", "website", PAVILION, "Enrichment and class catalog", ["website", "staff"], void 0, PROGRAM_MODULE_CONTRACTS["site.programs"]],
  ["site.events", "Events", "website", PAVILION_BR, "Public events and staff Events", ["website", "staff"]],
  ["site.fundraising", "Fundraising page", "website", PAVILION, "Public fundraising goals and sponsorships", ["website", "staff"]],
  ["site.retail", "Online store", "commerce", PAVILION, "Catalog, cart, and checkout", ["website", "staff"], ["connect.square"]],
  ["site.membership_public", "Public plans / join", "website", PAVILION_BR, "Public plans and add-ons checkout entry"],
  ["site.signups", "Public sign-up sheets", "website", PAVILION_BR, "Participant sign-up pages", ["website"], ["staff.signups"]],
  ["site.surveys", "Public surveys", "website", PAVILION_BR, "Survey forms and results", ["website", "staff"]],
  ["site.donate", "Donate", "commerce", PAVILION, "Flexible donation checkout", ["website", "portal"], ["connect.square"]],
  ["site.p2p", "Peer-to-peer fundraising", "commerce", PAVILION, "Campaign and personal share pages", ["website", "portal", "staff"], ["site.donate"]],
  ["site.custom_pages", "Custom pages builder", "website", PAVILION_BR, "Section canvas custom pages", ["website", "staff"], ["staff.pages"]],
  ["site.blog", "Public blog", "website", PAVILION_BR, "Public blog index and posts", ["website", "staff"]],
  ["portal.family", "Member portal hub", "portal", PAVILION_BR, "Signed-in home for members"],
  ["portal.membership", "Portal plans & add-ons", "portal", PAVILION_BR, "Plans, add-ons, tiers, and renewals", ["portal", "staff"], ["portal.family"]],
  ["portal.messages", "Portal inbox", "portal", PAVILION_BR, "Member inbox messages", ["portal", "staff"], ["portal.family"]],
  ["portal.community", "Community feed", "portal", PAVILION_BR, "Group activity feed", ["portal", "staff"], ["portal.family"]],
  ["portal.raise", "Portal raise / share links", "portal", PAVILION, "Family peer-to-peer share links", ["portal"], ["site.p2p", "portal.family"]],
  ["portal.store_card", "Store card / prepaid", "portal", PAVILION, "Digital store card load and spend", ["portal"], ["connect.square", "portal.family"]],
  ["portal.programs", "Portal program enroll", "portal", PAVILION, "Enroll and schedule from family login", ["portal"], ["site.programs", "portal.family"], PROGRAM_MODULE_CONTRACTS["portal.programs"]],
  ["staff.membership", "Staff plans & add-ons", "staff", PAVILION_BR, "Manage plans, add-ons, and invites"],
  ["staff.members", "Staff members lookup", "staff", PAVILION_BR, "Account search and act-as"],
  ["staff.messages", "Staff messages", "staff", PAVILION_BR, "Send portal inbox notes"],
  ["staff.community", "Staff community moderate", "staff", PAVILION_BR, "Pin and hide community posts", ["staff"], ["portal.community"]],
  ["staff.events", "Staff events", "staff", PAVILION_BR, "Create and manage events"],
  ["staff.signups", "Staff sign-up sheets", "staff", PAVILION_BR, "Shift and slot sheets"],
  ["staff.programs", "Staff programs", "staff", PAVILION, "Class roster, attendance, and curriculum", ["staff"], void 0, PROGRAM_MODULE_CONTRACTS["staff.programs"]],
  ["staff.cms", "Staff CMS / site settings", "staff", PAVILION_BR, "Page copy, navigation, and site settings", ["staff", "website"]],
  ["staff.pages", "Staff page sections", "staff", PAVILION_BR, "Live section canvas and page list"],
  ["staff.brand", "Staff brand", "staff", ALL, "Logo, colors, and fonts"],
  ["staff.blog", "Staff blog editor", "staff", PAVILION_BR, "Create and publish public posts", ["staff", "website"], ["site.blog"]],
  ["staff.comms", "Staff comms calendar", "comms", PAVILION_BR, "Communications calendar and campaigns"],
  ["staff.newsletter", "Nurture sequences", "comms", PAVILION_BR, "Opt-in welcome and follow-up emails", ["staff"], ["connect.gmail"]],
  ["staff.retail", "Staff retail", "commerce", PAVILION, "Stock, pickups, and retail operations", ["staff"], ["site.retail"]],
  ["staff.discounts", "Discount codes", "commerce", PAVILION_BR, "Named percentage discount codes"],
  ["staff.pos", "In-person POS", "commerce", PAVILION_BR, "Terminal and in-person sales", ["staff"], ["connect.square"]],
  ["staff.finance", "Staff payments", "finance", PAVILION_BR, "Payment list and refunds"],
  ["staff.budget", "Budget", "finance", PAVILION_BR, "Budget lines and bank sync", ["staff"], ["connect.plaid"]],
  ["staff.expenses", "Expenses", "finance", PAVILION_BR, "Reimbursements and expense queue"],
  ["staff.timesheets", "Timesheets", "staff", PAVILION_BR, "Contractor and team hours"],
  ["staff.tax", "Tax form helpers", "finance", PAVILION_BR, "Contractor W-9 and filing worksheets"],
  ["staff.check_in", "Tablet check-in", "staff", PAVILION_BR, "Door or appointment check-in kiosk"],
  ["staff.directory_print", "Printable directory", "staff", PAVILION_BR, "Printable contact directory"],
  ["staff.sms", "Mass SMS", "comms", PAVILION_BR, "Mass text messaging", ["staff"], ["connect.twilio"]],
  ["staff.help", "Staff help", "staff", ALL, "In-app help and knowledge base"],
  ["connect.legacyCms", "legacy CMS connector", "connect", PAVILION, "legacy CMS and members connector"],
  ["connect.square", "Square payments", "connect", PAVILION_BR, "Card checkout and point of sale"],
  ["connect.square_ach", "Square ACH", "connect", PAVILION_BR, "Bank account payment option", ["connect"], ["connect.square"]],
  ["connect.plaid", "Plaid bank sync", "connect", PAVILION_BR, "Bank feed for books"],
  ["connect.gmail", "Gmail send", "connect", ALL, "Workspace Gmail outreach"],
  ["connect.twilio", "Twilio SMS", "connect", PAVILION_BR, "SMS carrier"],
  ["platform.trial", "Shared-stack trial tenancy", "platform", PAVILION, "Host-to-organization trial tenancy"],
  ["platform.fleet", "Platform fleet console", "platform", PAVILION, "Owner console for tenants and health"],
  ["br.scheduling", "Scheduling", "staff", BR, "Appointments and availability", ["website", "portal", "staff"]],
  ["br.invoices", "Invoices", "finance", BR, "Client invoices and pay links", ["portal", "staff"], ["connect.square"]],
  ["br.crm_pipeline", "CRM pipeline", "staff", BR, "Leads and deal stages"],
  ["br.client_portal", "Client portal (legacy light)", "portal", BR, "Legacy light portal for older clients"],
  ["af.overview", "Overview", "staff", AF, "Superadmin overview on app.auraflux.co"],
  ["af.customers", "Customers", "staff", AF, "Accounts in the superadmin. Not a paying-customer list"],
  ["af.users", "All users", "staff", AF, "Users in the superadmin. None are paying customers yet"],
  ["af.support", "Support inbox", "staff", AF, "Superadmin support inbox"],
  ["af.sms", "SMS inbox", "comms", AF, "Superadmin SMS inbox"],
  ["af.phone", "Phone", "comms", AF, "Superadmin phone"],
  ["af.chat", "Chat inbox", "comms", AF, "Superadmin chat inbox"],
  ["af.crm", "CRM", "staff", AF, "Superadmin CRM"],
  ["af.permissions", "Permissions", "staff", AF, "Superadmin permissions"],
  ["af.site", "Site editor", "staff", AF, "Company site editor. Not a customer website builder"],
  ["af.content", "App content", "staff", AF, "App content in the superadmin"],
  ["af.jobs", "All jobs", "staff", AF, "Operator job list"],
  ["af.review", "Review queue", "staff", AF, "Review queue"],
  ["af.generate", "Generate video", "staff", AF, "Video generation"],
  ["af.canva", "Canva images", "staff", AF, "Canva image generation"],
  // PLAT-577: RCG brand Staff desks (owners only). Modules live in @hskrg/rcg.
  ["rcg.pool", "Expert pool", "staff", RCG, "Referral expert pool, imports and verification", ["staff"]],
  ["rcg.email_outbound", "Referral email outbound", "comms", RCG, "Referral email drafts, warmup cap and sends", ["staff"], ["rcg.pool"]],
  ["rcg.roles", "Roles", "staff", RCG, "Open roles and who to refer for them", ["staff"]],
  ["rcg.community", "Community queue", "comms", RCG, "By-hand community posting queue (forums, groups)", ["staff"]],
  ["rcg.social_extras", "Social caps and kits", "staff", RCG, "Referral social caps and Fill kits", ["staff"]]
];
function defaultSurfaces(group) {
  if (group === "website") return ["website"];
  if (group === "portal") return ["portal"];
  if (group === "connect") return ["connect"];
  if (group === "platform") return ["platform"];
  return ["staff"];
}
var MODULE_CATALOG = MODULE_DEFINITIONS.map(
  ([id, label2, group, products, summary, surfaces, requires, contract]) => __spreadValues2(__spreadValues2({
    id,
    label: label2,
    group,
    products: [...products],
    summary,
    surfaces: surfaces ? [...surfaces] : defaultSurfaces(group)
  }, requires ? { requires: [...requires] } : {}), contract ? { contract } : {})
);
var MODULE_PRESET_PAVILION_DEMO = {
  id: "pavilion-demo",
  label: "Pavilion demo",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "The Pavilion demo. Not a trial, and not a separate customer set."
};
var CUSTOMER_EXCLUDED_MODULES = ["connect.legacyCms", "platform.fleet"];
var MODULE_PRESET_PAVILION_CUSTOMER = {
  id: "pavilion-customer",
  label: "Pavilion customer",
  product: "pavilion",
  modules: MODULE_PRESET_PAVILION_DEMO.modules.filter(
    (id) => !CUSTOMER_EXCLUDED_MODULES.includes(id)
  ),
  notes: "New Pavilion customer. Everything in the demo except legacy CMS and the owner fleet console."
};
var MODULE_PRESET_DEDICATED_SCHOOL = {
  id: "dedicated-school",
  label: "Dedicated school",
  product: "pavilion",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("pavilion") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Dedicated hosting for one school customer."
};
var MODULE_PRESET_BR_STARTER = {
  id: "br-starter",
  label: "Business Rocket starter",
  product: "businessrocket",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("businessrocket") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Starter features for a Business Rocket client. Not a trial."
};
var MODULE_PRESET_AF_STARTER = {
  id: "af-starter",
  label: "AuraFlux portal",
  product: "auraflux",
  modules: MODULE_CATALOG.filter(
    (module2) => module2.products.includes("auraflux") && module2.id !== "platform.trial"
  ).map(({ id }) => id),
  notes: "Video production in the member portal. Not a website builder. Not a trial."
};
var MODULE_PRESET_FLIPPA_LEAD_SITE = {
  id: "flippa-lead-site",
  label: "Flippa: Local Lead Site",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.blog",
    "site.surveys",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.blog",
    "staff.help",
    "staff.members",
    "connect.gmail"
  ],
  notes: "App A1. Visitor site only. No member portal, trades, or school modules. Live deploy on a fresh domain."
};
var MODULE_PRESET_FLIPPA_TRADES_OS = {
  id: "flippa-trades-os",
  label: "Flippa: Field Service OS",
  product: "businessrocket",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.custom_pages",
    "site.surveys",
    "br.client_portal",
    "br.scheduling",
    "br.invoices",
    "br.crm_pipeline",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.members",
    "staff.finance",
    "staff.sms",
    "staff.check_in",
    "staff.help",
    "connect.square",
    "connect.gmail",
    "connect.twilio"
  ],
  notes: "App A2 (first Flippa listing). Site + client portal + Staff trades. No school family portal, programs, or P2P."
};
var MODULE_PRESET_FLIPPA_MEMBERSHIP = {
  id: "flippa-membership",
  label: "Flippa: Membership Portal",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.membership_public",
    "site.custom_pages",
    "portal.family",
    "portal.membership",
    "portal.messages",
    "staff.membership",
    "staff.members",
    "staff.messages",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A3. Membership site + family portal + Staff members. Club / association OS."
};
var MODULE_PRESET_FLIPPA_PROGRAMS = {
  id: "flippa-programs",
  label: "Flippa: Programs & Enrichment",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.programs",
    "site.custom_pages",
    "portal.family",
    "portal.programs",
    "staff.programs",
    "staff.timesheets",
    "staff.members",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A4. Programs catalog + portal enroll + Staff programs / timesheets."
};
var MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER = {
  id: "flippa-events-volunteer",
  label: "Flippa: Events & Volunteer",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.events",
    "site.signups",
    "site.custom_pages",
    "staff.events",
    "staff.signups",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.gmail"
  ],
  notes: "App A5. Events, public sign-up sheets, and Staff ops. Booster / nonprofit event desk."
};
var MODULE_PRESET_FLIPPA_RETAIL = {
  id: "flippa-retail",
  label: "Marketplace: Retail / Store",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.retail",
    "site.custom_pages",
    "portal.family",
    "portal.store_card",
    "staff.retail",
    "staff.pos",
    "staff.discounts",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A6. Online store, POS, discounts, and portal store card."
};
var MODULE_PRESET_FLIPPA_FUNDRAISING = {
  id: "flippa-fundraising",
  label: "Flippa: Fundraising",
  product: "pavilion",
  modules: [
    "site.home",
    "site.marketing_pages",
    "site.fundraising",
    "site.donate",
    "site.p2p",
    "site.custom_pages",
    "portal.family",
    "portal.raise",
    "staff.cms",
    "staff.pages",
    "staff.brand",
    "staff.finance",
    "staff.help",
    "connect.square",
    "connect.gmail"
  ],
  notes: "App A7. Fundraising page, donate, P2P, and portal raise links."
};
var MODULE_PRESET_FLIPPA_SCHOOL_FULL = {
  id: "flippa-school-full",
  label: "Flippa: School / PTO Full Stack",
  product: "pavilion",
  modules: [...MODULE_PRESET_PAVILION_CUSTOMER.modules],
  notes: "App A8. Full pavilion-customer three surfaces (no legacy CMS, no fleet). Highest Flippa ask."
};
var MODULE_PRESET_CEDAR_GROVE = {
  id: "cedar-grove",
  label: "Cedar Grove (community portal)",
  product: "pavilion",
  modules: [...MODULE_PRESET_FLIPPA_SCHOOL_FULL.modules],
  brandPackSlug: "cedar-grove",
  notes: "Clones the Cedar Grove baseline: pages, copy, role cards, and modules. Your organization name replaces Cedar Grove."
};
var MODULE_PRESET_FIELDLANE = {
  id: "fieldlane",
  label: "Fieldlane (field service)",
  product: "businessrocket",
  modules: [...MODULE_PRESET_FLIPPA_TRADES_OS.modules],
  brandPackSlug: "fieldlane",
  notes: "Clones the Fieldlane baseline: pages, copy, role cards, and modules. Your business name replaces Fieldlane."
};
var LISTING_BASELINE_PRESETS = [
  MODULE_PRESET_CEDAR_GROVE,
  MODULE_PRESET_FIELDLANE
];
var FLIPPA_MARKETPLACE_PRESETS = [
  MODULE_PRESET_FLIPPA_LEAD_SITE,
  MODULE_PRESET_FLIPPA_TRADES_OS,
  MODULE_PRESET_FLIPPA_MEMBERSHIP,
  MODULE_PRESET_FLIPPA_PROGRAMS,
  MODULE_PRESET_FLIPPA_EVENTS_VOLUNTEER,
  MODULE_PRESET_FLIPPA_RETAIL,
  MODULE_PRESET_FLIPPA_FUNDRAISING,
  MODULE_PRESET_FLIPPA_SCHOOL_FULL
];
var MODULE_PRESETS = [
  MODULE_PRESET_PAVILION_DEMO,
  MODULE_PRESET_PAVILION_CUSTOMER,
  MODULE_PRESET_DEDICATED_SCHOOL,
  MODULE_PRESET_BR_STARTER,
  MODULE_PRESET_AF_STARTER,
  ...FLIPPA_MARKETPLACE_PRESETS,
  ...LISTING_BASELINE_PRESETS
];
var CUSTOMER_MARKETING_ENTITLEMENTS = {
  pavilion: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  businessrocket: {
    deliveryModel: "website-suite",
    brandLite: "included",
    fullMarketing: "paid-add-on"
  },
  auraflux: {
    deliveryModel: "video-workspace",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  },
  // PLAT-577: RCG is a brand with its own Staff and no customer builds.
  rcg: {
    deliveryModel: "none",
    brandLite: "none",
    fullMarketing: "paid-add-on"
  }
};
function customerBrandLiteIncluded(product, _fullMarketingAddOn) {
  return CUSTOMER_MARKETING_ENTITLEMENTS[product].brandLite === "included";
}
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
var BLOG_CLUSTER_MIN_POSTS = 4;
var BLOG_CLUSTER_MAX_POSTS = 6;
function blogClusterLinkPlan(total) {
  const links = [];
  for (let position = 2; position <= total; position++) {
    links.push({ from: position, to: 1, kind: "up" });
    if (position < total) links.push({ from: position, to: position + 1, kind: "across" });
    links.push({ from: 1, to: position, kind: "down" });
  }
  return links;
}
function blogPostClusterRef(cluster, position) {
  const post = cluster.posts.find((p) => p.position === position);
  return post ? { clusterId: cluster.id, theme: cluster.theme, role: post.role, position, total: cluster.posts.length } : void 0;
}
var SOCIAL_POST_CONTRACT_VERSION = "social-post.v1";
var SOCIAL_VISUAL_TYPES = ["image", "carousel", "infographic", "video", "gif"];
var SOCIAL_ASPECT_RATIOS = ["1:1", "4:5", "9:16", "16:9", "1.91:1", "4:3"];
var SOCIAL_VIDEO_SCENE_SOURCES = [
  "canva_asset",
  "portal_clip",
  "ai_gallery",
  "site_ui"
];
var SOCIAL_VIDEO_CAMERA_MOTIONS = ["zoom-in", "pan-left", "static-ui"];
var SOCIAL_VIDEO_TRANSITIONS = [
  "smoothleft",
  "wiperight",
  "slideup",
  "fade",
  "concat"
];
var SOCIAL_VIDEO_SHORTS_SCENE_MIN = 8;
var SOCIAL_VIDEO_SHORTS_SCENE_MAX = 12;
var SOCIAL_VIDEO_SHORTS_DURATION_MIN = 2.5;
var SOCIAL_VIDEO_SHORTS_DURATION_MAX = 4.2;
var SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS = 12;
var SOCIAL_HOOK_MAX = 120;
var SOCIAL_HASHTAGS_MIN = 3;
var SOCIAL_HASHTAGS_MAX = 5;
var SOCIAL_HASHTAG_LIMITS = {
  instagram: { min: 3, max: 5 },
  facebook: { min: 1, max: 3 },
  linkedin: { min: 3, max: 5 },
  tiktok: { min: 3, max: 5 },
  youtube: { min: 3, max: 5 },
  google_business: { min: 0, max: 0 }
};
function socialHashtagLimits(channel2) {
  const n = String(channel2 || "").trim().toLowerCase();
  if (SOCIAL_HASHTAG_LIMITS[n]) return SOCIAL_HASHTAG_LIMITS[n];
  if (n.includes("google")) return SOCIAL_HASHTAG_LIMITS.google_business;
  for (const key of ["instagram", "facebook", "linkedin", "tiktok", "youtube"]) if (n.includes(key)) return SOCIAL_HASHTAG_LIMITS[key];
  return { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX };
}
var WEAK_CTA_PATTERNS = [
  /what do you think/i,
  /hope this helps/i,
  /let us know in the comments/i,
  /\bto learn more\b/i,
  /^\s*learn more\.?\s*$/i,
  /\bvisit (our|the) (site|website)\b/i,
  /\bcheck (us|it) out\b/i,
  /\b(discover|explore)\b/i,
  /\bfind out more\b/i
];
var DASH = /[\u2013\u2014]/;
function validateSocialPostDraft(draft, opts = {}) {
  const problems = [];
  const need = (field, value) => {
    if (typeof value !== "string" || !value.trim()) problems.push({ field, message: "required" });
  };
  need("hook", draft.hook);
  need("body", draft.body);
  need("cta", draft.cta);
  if (draft.hook && draft.hook.trim().length > SOCIAL_HOOK_MAX) {
    problems.push({ field: "hook", message: `over ${SOCIAL_HOOK_MAX} characters` });
  }
  if (draft.cta && WEAK_CTA_PATTERNS.some((p) => p.test(draft.cta))) {
    problems.push({ field: "cta", message: "weak call to action; ask for one specific action" });
  }
  const v = draft.visual;
  if (!v) {
    problems.push({ field: "visual", message: "required" });
  } else {
    if (!SOCIAL_VISUAL_TYPES.includes(v.type)) problems.push({ field: "visual.type", message: "unknown type" });
    if (!SOCIAL_ASPECT_RATIOS.includes(v.aspectRatio)) {
      problems.push({ field: "visual.aspectRatio", message: "unknown aspect ratio" });
    }
    need("visual.concept", v.concept);
    need("visual.overlayText", v.overlayText);
    need("visual.imagePrompt", v.imagePrompt);
    if (v.type === "video") {
      need("visual.videoPrompt", v.videoPrompt);
      if (!v.storyboard) problems.push({ field: "visual.storyboard", message: "required for video" });
      else if (v.storyboard.beats) {
        problems.push(
          ...validateSocialVideoBeatSheet(v.storyboard.beats, v.aspectRatio).map((p) => ({
            field: `visual.storyboard.beats.${p.field}`,
            message: p.message
          }))
        );
      }
    }
  }
  const tags = Array.isArray(draft.hashtags) ? draft.hashtags : [];
  const range = opts.channel ? socialHashtagLimits(opts.channel) : { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX };
  if (tags.length < range.min || tags.length > range.max) {
    problems.push({ field: "hashtags", message: `need ${range.min} to ${range.max}` });
  }
  if (tags.some((t) => !/^#[\p{L}\p{N}_]+$/u.test(t))) {
    problems.push({ field: "hashtags", message: "each must be # plus letters or numbers, no spaces" });
  }
  const text3 = [draft.hook, draft.body, draft.cta, v == null ? void 0 : v.overlayText].filter(Boolean).join("\n");
  if (DASH.test(text3)) problems.push({ field: "copy", message: "no em or en dashes" });
  return problems;
}
function validateSocialVideoBeatSheet(beats, aspectRatio = "9:16") {
  var _a, _b, _c, _d;
  const problems = [];
  const scenes = Array.isArray(beats == null ? void 0 : beats.scenes) ? beats.scenes : [];
  if (!scenes.length) {
    problems.push({ field: "scenes", message: "required" });
    return problems;
  }
  const isShorts = aspectRatio === "9:16";
  if (isShorts) {
    if (scenes.length < SOCIAL_VIDEO_SHORTS_SCENE_MIN || scenes.length > SOCIAL_VIDEO_SHORTS_SCENE_MAX) {
      problems.push({
        field: "scenes",
        message: `need ${SOCIAL_VIDEO_SHORTS_SCENE_MIN} to ${SOCIAL_VIDEO_SHORTS_SCENE_MAX} scenes for Shorts`
      });
    }
  }
  let portalRun = 0;
  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];
    const prefix = `scenes[${i}]`;
    if (!SOCIAL_VIDEO_SCENE_SOURCES.includes(scene.source)) {
      problems.push({ field: `${prefix}.source`, message: "unknown source" });
    }
    if (!SOCIAL_VIDEO_CAMERA_MOTIONS.includes(scene.cameraMotion)) {
      problems.push({ field: `${prefix}.cameraMotion`, message: "unknown camera motion" });
    }
    if (!SOCIAL_VIDEO_TRANSITIONS.includes(scene.transitionIn)) {
      problems.push({ field: `${prefix}.transitionIn`, message: "unknown transition" });
    }
    if (!Number.isFinite(scene.duration) || scene.duration <= 0) {
      problems.push({ field: `${prefix}.duration`, message: "must be a positive number" });
    } else if (isShorts) {
      if (scene.duration < SOCIAL_VIDEO_SHORTS_DURATION_MIN || scene.duration > SOCIAL_VIDEO_SHORTS_DURATION_MAX) {
        problems.push({
          field: `${prefix}.duration`,
          message: `Shorts scenes must be ${SOCIAL_VIDEO_SHORTS_DURATION_MIN} to ${SOCIAL_VIDEO_SHORTS_DURATION_MAX}s`
        });
      }
    }
    if (scene.source === "portal_clip" && !((_a = scene.portalRoute) == null ? void 0 : _a.trim()) && !((_b = scene.assetId) == null ? void 0 : _b.trim())) {
      problems.push({ field: `${prefix}`, message: "portal_clip needs portalRoute or assetId" });
    }
    if (scene.source !== "portal_clip" && !((_c = scene.assetId) == null ? void 0 : _c.trim()) && !((_d = scene.portalRoute) == null ? void 0 : _d.trim())) {
    }
    if (i > 0 && scenes[i - 1].source === scene.source) {
      problems.push({
        field: `${prefix}.source`,
        message: "never place two assets of the same source back-to-back"
      });
    }
    if (scene.source === "portal_clip") {
      portalRun += scene.duration;
      if (portalRun > SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS + 1e-6) {
        problems.push({
          field: `${prefix}.duration`,
          message: `portal_clip run exceeds ${SOCIAL_VIDEO_PORTAL_CLIP_MAX_SECONDS}s without B-roll`
        });
      }
    } else {
      portalRun = 0;
    }
  }
  return problems;
}
function composeSocialPostText(draft) {
  return [draft.hook, draft.body, draft.cta, draft.hashtags.join(" ")].map((part) => part.trim()).filter(Boolean).join("\n\n");
}
var BLOG_PILLARS = [
  {
    id: "strategic-leadership",
    name: "Strategic Leadership & Stack Audits",
    audience: "Board chairs, treasurers, tool consolidation",
    focus: "Tech audits, financial continuity, Square merchant setups, eliminating tool sprawl.",
    keywords: ["PTO tech stack audit", "booster club treasurer handoff", "school non-profit merchant setup"]
  },
  {
    id: "parent-experience",
    name: "Parent Experience & Conversion",
    audience: "Enrolled families, volunteer chairs",
    focus: "Reducing app fatigue, mobile checkout optimization, family portals, shift signup conversion.",
    keywords: ["school parent app fatigue", "PTO mobile volunteer signup", "family portal user experience"]
  },
  {
    id: "regional-authority",
    name: "Regional & District Authority",
    audience: "Hyper-local PTOs and regional groups",
    focus: "District-specific compliance, regional community standards, localized multi-school coordination.",
    keywords: ["Fairfax County PTO technology guidelines", "regional booster club management"]
  },
  {
    id: "tactical-how-to",
    name: "Tactical How-To & Action Checklists",
    audience: "Incoming committee chairs",
    focus: "Step-by-step administrative guides, June officer handoff workflows, roster migration.",
    keywords: ["fall PTO dues checklist", "June PTO officer handoff guide", "migrating spreadsheets to portal"]
  }
];
function isBlogPillarId(value) {
  return typeof value === "string" && BLOG_PILLARS.some((pillar) => pillar.id === value);
}
function productRequiresBlogPillar(product) {
  return product === "pavilion";
}
function blogPillarsForProduct(product) {
  return productRequiresBlogPillar(product) ? BLOG_PILLARS : [];
}
var BLOG_TITLE_MAX = 60;
var BLOG_TITLE_BENEFIT_PATTERN = /\b(how|guide to|checklist|playbook|step by step|turn|turns|turning|simplify|simplifies|simplifying|streamline|streamlines|build|builds|building|grow|grows|growing|boost|boosts|fix|fixes|fixing|run|runs|running|manage|manages|managing|migrat\w+|move|moves|moving|switch|switches|get|gets|getting|start|starts|starting|stop|stops|cut|cuts|fill|fills|filling|win|wins|save|saves|saving|plan|plans|planning|launch|set up|setup|organize|organizes|recruit|recruits|keep|keeps|keeping|make|makes|making|create|creates|ditch|replace|replaces|bring|brings|sell|sells|book|books|booking|raise|raises|collect|collects|track|tracks|end|ends|eliminate|eliminates|eliminating|reduce|reduces|reducing|avoid|avoids|avoiding|without)\b/i;
function blogTitlePromisesBenefit(title) {
  return BLOG_TITLE_BENEFIT_PATTERN.test(title.trim());
}
var BLOG_TITLE_BENEFIT_VERBS = ["Simplify", "Build", "Streamline", "Migrate"];
var BRIEF_IMPERATIVES = [
  "show",
  "demo",
  "demonstrate",
  "showcase",
  "teach",
  "highlight",
  "explain",
  "illustrate",
  "emphasize",
  "emphasise",
  "discuss",
  "describe",
  "educate"
];
var BRIEF_PAIN_LEADS = ["worrying", "struggling", "dealing", "inconvenient"];
var BRIEF_LEAD_RE = new RegExp(`^(?:${[...BRIEF_IMPERATIVES, ...BRIEF_PAIN_LEADS].join("|")})\\b`, "i");
var BENEFIT_VERB_RE = new RegExp(`^(?:${BLOG_TITLE_BENEFIT_VERBS.join("|")})\\b`);
var SENTENCE_BREAK_RE = /[.!?]\s+\S/;
var ABBREVIATION_RE = /\b(?:vs|etc|inc|ltd|co|no|st|mr|mrs|dr|e\.g|i\.e)\.(?=\s)/gi;
var TITLE_MINOR_WORDS = /* @__PURE__ */ new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "but",
  "nor",
  "for",
  "of",
  "in",
  "on",
  "at",
  "to",
  "by",
  "with",
  "from",
  "as",
  "vs",
  "via",
  "per",
  "is",
  "are",
  "your",
  "you",
  "my",
  "our",
  "it",
  "its"
]);
var BLOG_TARGET_QUERY_MAX_WORDS = 12;
function withoutAbbreviations(text3) {
  return text3.replace(ABBREVIATION_RE, (m) => m.replace(".", ""));
}
function blogTargetPhraseBriefProblem(phrase) {
  const text3 = phrase.replace(/\s+/g, " ").trim();
  if (!text3) return null;
  if (/[.]$/.test(text3)) return "the phrase ends with a period, so it is a sentence from a brief, not a search query";
  if (SENTENCE_BREAK_RE.test(withoutAbbreviations(text3))) return "the phrase has a sentence break, so it is a brief, not a search query";
  if (BRIEF_LEAD_RE.test(text3)) {
    return `the phrase starts with "${text3.split(" ")[0]}", a content idea or pain point from a brief, not a search query`;
  }
  if (text3.split(" ").length > BLOG_TARGET_QUERY_MAX_WORDS) {
    return `the phrase is over ${BLOG_TARGET_QUERY_MAX_WORDS} words, so it is a sentence, not a search query`;
  }
  return null;
}
function tidyBlogTitle(title) {
  return title.replace(/\s+/g, " ").trim().replace(/[.\s]+$/g, "");
}
function wordsOf(title) {
  return title.split(/\s+/).filter(Boolean);
}
function inconsistentTitleCase(title) {
  const words2 = wordsOf(title).slice(1);
  const kind = (raw) => {
    const w = raw.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
    if (w.length < 2 || TITLE_MINOR_WORDS.has(w.toLowerCase())) return "skip";
    if (w === w.toUpperCase()) return "skip";
    if (/^[A-Z]/.test(w)) return "cap";
    return /^[a-z]/.test(w) ? "low" : "skip";
  };
  const kinds = words2.map(kind).filter((k) => k !== "skip");
  const firstCap = kinds.indexOf("cap");
  const lastCap = kinds.lastIndexOf("cap");
  if (firstCap === -1 || kinds.filter((k) => k === "cap").length < 3) return false;
  return kinds.slice(firstCap, lastCap + 1).includes("low");
}
function blogTitleReadsProblems(title) {
  const text3 = title.replace(/\s+/g, " ").trim();
  if (!text3) return [];
  const problems = [];
  const first = wordsOf(text3);
  if (BENEFIT_VERB_RE.test(text3) && first.length > 1) {
    const next = first[1].replace(/^[^A-Za-z]+/, "");
    if (/^[a-z]/.test(next) || BRIEF_LEAD_RE.test(next)) {
      problems.push(`"${first[0]} ${first[1]}" glues a verb onto a fragment (${/^[a-z]/.test(next) ? "a lowercase phrase" : "an imperative or pain point from a brief"})`);
    }
  }
  if (/\.$/.test(text3)) problems.push("the title ends with a period");
  if (SENTENCE_BREAK_RE.test(withoutAbbreviations(text3))) problems.push("the title has a sentence break in the middle");
  if (inconsistentTitleCase(text3)) problems.push("the title mixes Title Case and lowercase words");
  return problems;
}
var BLOG_TARGET_QUERY_MAX = BLOG_TITLE_MAX;
function fitBlogTargetQuery(phrase, maxLen = BLOG_TARGET_QUERY_MAX) {
  const clean2 = phrase.replace(/\s+/g, " ").trim();
  if (clean2.length <= maxLen) return clean2;
  const clipped = clean2.slice(0, maxLen + 1);
  const at = clipped.lastIndexOf(" ");
  const shortened = (at > 12 ? clipped.slice(0, at) : clean2.slice(0, maxLen)).trim();
  return shortened.replace(/[,:;.-]+$/g, "").trim() || clean2.slice(0, maxLen).trim();
}
var BLOG_SEO_DESCRIPTION_MIN = 120;
var BLOG_SEO_DESCRIPTION_MAX = 155;
var BLOG_ANSWER_MAX_WORDS = 150;
var BLOG_SECTIONS_MIN = 5;
var BLOG_SECTIONS_MAX = 8;
var BLOG_CONCLUSION_HEADING = "Conclusion and next steps";
var BLOG_FAQ_MIN = 4;
var BLOG_FAQ_MAX = 5;
var BLOG_WORDS_MIN = 1200;
var BLOG_WORDS_MAX = 2500;
var BLOG_INTERNAL_LINKS_MIN = 3;
var BLOG_INTERNAL_LINKS_SHORT_MAX = 5;
var BLOG_INTERNAL_LINKS_LONG_MAX = 8;
var BLOG_INTERNAL_LINKS_MAX = 10;
var BLOG_INTERNAL_LINKS_LONG_WORDS = 1e3;
var BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS = 2e3;
function blogInternalLinksMax(wordCount) {
  if (wordCount > BLOG_INTERNAL_LINKS_EXTRA_LONG_WORDS) return BLOG_INTERNAL_LINKS_MAX;
  if (wordCount > BLOG_INTERNAL_LINKS_LONG_WORDS) return BLOG_INTERNAL_LINKS_LONG_MAX;
  return BLOG_INTERNAL_LINKS_SHORT_MAX;
}
var BLOG_EXTERNAL_LINKS_MIN = 2;
var BLOG_EXTERNAL_LINKS_MAX = 3;
var DASH2 = /[\u2013\u2014]/;
function countWords(text3) {
  return text3.trim() ? text3.trim().split(/\s+/).length : 0;
}
function blogLinkHosts(ctx) {
  const hosts = /* @__PURE__ */ new Set();
  for (const host of (ctx == null ? void 0 : ctx.siteHosts) || []) hosts.add(host.replace(/^www\./, "").toLowerCase());
  for (const url of (ctx == null ? void 0 : ctx.offerUrls) || []) {
    try {
      hosts.add(new URL(url).hostname.replace(/^www\./, "").toLowerCase());
    } catch (e) {
    }
  }
  return hosts;
}
function blogLinkPath(href, hosts) {
  if (href.startsWith("/")) return href.split(/[?#]/)[0];
  try {
    const url = new URL(href);
    if (!hosts.has(url.hostname.replace(/^www\./, "").toLowerCase())) return null;
    return url.pathname;
  } catch (e) {
    return null;
  }
}
function normalizeBlogPath(path2) {
  if (!path2) return path2;
  const trimmed = path2.split(/[?#]/)[0];
  if (trimmed.length > 1 && /\/+$/.test(trimmed)) return trimmed.replace(/\/+$/, "") || "/";
  return trimmed;
}
function blogOfferPaths(ctx) {
  const paths = [];
  for (const url of (ctx == null ? void 0 : ctx.offerUrls) || []) {
    if (url.startsWith("/")) paths.push(normalizeBlogPath(url));
    else {
      try {
        paths.push(normalizeBlogPath(new URL(url).pathname));
      } catch (e) {
      }
    }
  }
  return paths.filter(Boolean);
}
function pathMatchesOffer(path2, offer) {
  const p = normalizeBlogPath(path2);
  const o = normalizeBlogPath(offer);
  if (o === "/") return p === "/";
  return p === o || p.startsWith(`${o}/`);
}
function isBlogInternalTarget(href, ctx) {
  const path2 = blogLinkPath(href, blogLinkHosts(ctx));
  if (!path2) return false;
  const normalized = normalizeBlogPath(path2);
  if (normalized === "/blog" || normalized.startsWith("/blog/")) return true;
  const offers = blogOfferPaths(ctx);
  if (offers.length) return offers.some((offer) => pathMatchesOffer(normalized, offer));
  return pathMatchesOffer(normalized, "/pricing") || pathMatchesOffer(normalized, "/product") || pathMatchesOffer(normalized, "/solutions/pto-pta");
}
function validateBlogPostDraft(draft, ctx) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const problems = [];
  const need = (field, value) => {
    if (typeof value !== "string" || !value.trim()) problems.push({ field, message: "required" });
  };
  need("title", draft.title);
  need("seoDescription", draft.seoDescription);
  need("excerpt", draft.excerpt);
  need("category", draft.category);
  need("targetQuery", draft.targetQuery);
  need("answer", draft.answer);
  need("cta.text", (_a = draft.cta) == null ? void 0 : _a.text);
  need("cta.url", (_b = draft.cta) == null ? void 0 : _b.url);
  if (draft.title && draft.title.trim().length > BLOG_TITLE_MAX) {
    problems.push({ field: "title", message: `over ${BLOG_TITLE_MAX} characters` });
  }
  if (draft.title && /^(why choose|best |top \d+|is )\b/i.test(draft.title.trim())) {
    problems.push({ field: "title", message: "do not start with Why choose, Best, Top, or Is" });
  }
  if (draft.title && /\balternative\b/i.test(draft.title)) {
    problems.push({ field: "title", message: "state the benefit; do not use a formulaic Alternative title" });
  }
  if (draft.title && ((_c = draft.targetQuery) == null ? void 0 : _c.trim()) && !draft.title.toLowerCase().includes(draft.targetQuery.trim().toLowerCase())) {
    problems.push({ field: "title", message: "title must contain the primary search phrase" });
  }
  if (draft.title && !blogTitlePromisesBenefit(draft.title)) {
    problems.push({
      field: "title",
      message: "title must promise a clear, action-oriented benefit (lead with the outcome or a verb like Simplify, Build, or Migrate)"
    });
  }
  for (const why of blogTitleReadsProblems(draft.title || "")) {
    problems.push({ field: "title", message: `title must read as natural English: ${why}` });
  }
  if (draft.pillar !== void 0 && !isBlogPillarId(draft.pillar)) {
    problems.push({ field: "pillar", message: "assign exactly one content pillar" });
  }
  const desc = ((_d = draft.seoDescription) == null ? void 0 : _d.trim()) || "";
  if (desc && (desc.length < BLOG_SEO_DESCRIPTION_MIN || desc.length > BLOG_SEO_DESCRIPTION_MAX)) {
    problems.push({
      field: "seoDescription",
      message: `${BLOG_SEO_DESCRIPTION_MIN} to ${BLOG_SEO_DESCRIPTION_MAX} characters`
    });
  }
  if (draft.answer && countWords(draft.answer) > BLOG_ANSWER_MAX_WORDS) {
    problems.push({ field: "answer", message: `answer the query in ${BLOG_ANSWER_MAX_WORDS} words or fewer` });
  }
  if (draft.answer && /^#(?!#)[ \t]+\S/.test(draft.answer.trimStart())) {
    problems.push({ field: "body", message: "body must not start with an H1 heading; the title is the H1" });
  }
  const sections = Array.isArray(draft.sections) ? draft.sections : [];
  if (sections.length < BLOG_SECTIONS_MIN || sections.length > BLOG_SECTIONS_MAX) {
    problems.push({ field: "sections", message: `need ${BLOG_SECTIONS_MIN} to ${BLOG_SECTIONS_MAX}` });
  }
  sections.forEach((s, i) => {
    need(`sections[${i}].heading`, s == null ? void 0 : s.heading);
    need(`sections[${i}].body`, s == null ? void 0 : s.body);
  });
  if (sections.some((s) => {
    var _a2;
    return (_a2 = s == null ? void 0 : s.heading) == null ? void 0 : _a2.trim().endsWith("?");
  })) {
    problems.push({ field: "sections", message: "headings state the solution; do not phrase them as questions" });
  }
  const bodies = sections.map((s) => (s == null ? void 0 : s.body) || "").join("\n");
  const conclusion = ((_f = (_e = sections[sections.length - 1]) == null ? void 0 : _e.heading) == null ? void 0 : _f.trim()) || "";
  if (sections.length >= BLOG_SECTIONS_MIN && !/^\s*>\s+\S/m.test(bodies)) {
    problems.push({ field: "sections", message: "one section needs a blockquote" });
  }
  if (sections.length >= BLOG_SECTIONS_MIN && conclusion.toLowerCase() !== BLOG_CONCLUSION_HEADING.toLowerCase()) {
    problems.push({ field: "sections", message: `last heading is ${BLOG_CONCLUSION_HEADING}` });
  }
  const faq = Array.isArray(draft.faq) ? draft.faq : [];
  if (faq.length < BLOG_FAQ_MIN || faq.length > BLOG_FAQ_MAX) {
    problems.push({ field: "faq", message: `need ${BLOG_FAQ_MIN} to ${BLOG_FAQ_MAX}` });
  }
  faq.forEach((f, i) => {
    need(`faq[${i}].question`, f == null ? void 0 : f.question);
    need(`faq[${i}].answer`, f == null ? void 0 : f.answer);
  });
  if (((_g = draft.cta) == null ? void 0 : _g.text) && WEAK_CTA_PATTERNS.some((p) => p.test(draft.cta.text))) {
    problems.push({ field: "cta.text", message: "weak call to action; ask for one specific action" });
  }
  if (((_h = draft.cta) == null ? void 0 : _h.url) && !/^https:\/\//.test(draft.cta.url.trim())) {
    problems.push({ field: "cta.url", message: "must be an https URL" });
  }
  const body = blogBodyText(draft);
  const words2 = countWords(body);
  if (words2 < BLOG_WORDS_MIN || words2 > BLOG_WORDS_MAX) {
    problems.push({ field: "body", message: `${BLOG_WORDS_MIN} to ${BLOG_WORDS_MAX} words (has ${words2})` });
  }
  if ((_i = draft.targetQuery) == null ? void 0 : _i.trim()) {
    const phrase = draft.targetQuery.trim().toLowerCase();
    if (!draft.answer.toLowerCase().includes(phrase)) {
      problems.push({ field: "answer", message: "use the primary search phrase in the introduction" });
    }
    if (!(draft.seoDescription || "").toLowerCase().includes(phrase)) {
      problems.push({ field: "seoDescription", message: "use the primary search phrase in the search snippet" });
    }
  }
  const all = [draft.title, draft.seoDescription, draft.excerpt, body, (_j = draft.cta) == null ? void 0 : _j.text].filter(Boolean).join("\n");
  if (DASH2.test(all)) problems.push({ field: "copy", message: "no em or en dashes" });
  const linked = [...sections, ...faq].map((part) => ("body" in part ? part.body : part.answer) || "").join("\n");
  const hrefs = [...linked.replace(/!\[[^\]]*\]\([^)\s]+\)/g, "").matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1]);
  const ctaUrl = ((_l = (_k = draft.cta) == null ? void 0 : _k.url) == null ? void 0 : _l.trim()) || "";
  const ownHosts = blogLinkHosts(ctx);
  const ctaPath = ctaUrl ? normalizeBlogPath(blogLinkPath(ctaUrl, ownHosts) || "") : null;
  const internal = hrefs.filter((href) => {
    if (href === ctaUrl) return false;
    const path2 = blogLinkPath(href, ownHosts);
    if (ctaPath && path2 && normalizeBlogPath(path2) === ctaPath) return false;
    return isBlogInternalTarget(href, ctx);
  });
  const external = hrefs.filter((href) => {
    if (!href.startsWith("https://") || href === ctaUrl) return false;
    try {
      return !ownHosts.has(new URL(href).hostname.replace(/^www\./, "").toLowerCase());
    } catch (e) {
      return false;
    }
  });
  const internalMax = blogInternalLinksMax(words2);
  if (internal.length < BLOG_INTERNAL_LINKS_MIN || internal.length > internalMax) {
    problems.push({
      field: "links",
      message: `link ${BLOG_INTERNAL_LINKS_MIN} to ${internalMax} pages on this site (offer pages or other posts) for a ${words2}-word post (has ${internal.length})`
    });
  }
  if (external.length < BLOG_EXTERNAL_LINKS_MIN || external.length > BLOG_EXTERNAL_LINKS_MAX) {
    problems.push({
      field: "links",
      message: `cite ${BLOG_EXTERNAL_LINKS_MIN} to ${BLOG_EXTERNAL_LINKS_MAX} outside sources (has ${external.length})`
    });
  }
  return problems;
}
function blogBodyText(draft) {
  return [
    draft.answer,
    ...(draft.sections || []).flatMap((s) => [s == null ? void 0 : s.heading, s == null ? void 0 : s.body]),
    ...(draft.faq || []).flatMap((f) => [f == null ? void 0 : f.question, f == null ? void 0 : f.answer])
  ].filter((part) => typeof part === "string" && Boolean(part.trim())).join("\n");
}
function stripLeadingBlogH1(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const first = lines.findIndex((line) => line.trim());
  if (first === -1 || !/^#(?!#)[ \t]+\S/.test(lines[first].trim())) return markdown;
  lines.splice(first, 1);
  return lines.join("\n").replace(/^\n+/, "");
}
function composeBlogMarkdown(draft) {
  const parts = [stripLeadingBlogH1(draft.answer.trim())];
  for (const s of draft.sections) parts.push(`## ${s.heading.trim()}`, s.body.trim());
  if (draft.faq.length) {
    parts.push("## Frequently asked questions");
    for (const f of draft.faq) parts.push(`### ${f.question.trim()}`, f.answer.trim());
  }
  parts.push(`**[${draft.cta.text.trim()}](${draft.cta.url.trim()})**`);
  return parts.join("\n\n");
}
var escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
var inlineHtml = (s) => escapeHtml(s.trim()).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
function blockHtml(body) {
  const out = [];
  for (const chunk of body.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    let para = [];
    let items = [];
    const flush = () => {
      if (para.length) out.push(`<p>${para.map(inlineHtml).join(" ")}</p>`);
      if (items.length) out.push(`<ul>${items.map((i) => `<li>${inlineHtml(i)}</li>`).join("")}</ul>`);
      para = [];
      items = [];
    };
    for (const line of lines) {
      const bullet = /^[-*]\s+(.*)$/.exec(line);
      if (bullet) {
        if (para.length) flush();
        items.push(bullet[1]);
      } else {
        if (items.length) flush();
        para.push(line);
      }
    }
    flush();
  }
  return out.join("\n");
}
function composeBlogHtml(draft) {
  const parts = [`<p>${inlineHtml(stripLeadingBlogH1(draft.answer))}</p>`];
  for (const s of draft.sections) parts.push(`<h2>${inlineHtml(s.heading)}</h2>`, blockHtml(s.body));
  if (draft.faq.length) {
    parts.push("<h2>Frequently asked questions</h2>");
    for (const f of draft.faq) parts.push(`<h3>${inlineHtml(f.question)}</h3>`, blockHtml(f.answer));
  }
  parts.push(`<p><strong><a href="${escapeHtml(draft.cta.url.trim())}">${inlineHtml(draft.cta.text)}</a></strong></p>`);
  return parts.join("\n");
}
function blogReadingMinutes(draft) {
  return Math.max(2, Math.round(countWords(blogBodyText(draft)) / 220));
}
function blogFaqJsonLd(faq) {
  const items = faq.filter((f) => {
    var _a, _b;
    return ((_a = f.question) == null ? void 0 : _a.trim()) && ((_b = f.answer) == null ? void 0 : _b.trim());
  });
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() }
    }))
  };
}
var STORE_KEY = /* @__PURE__ */ Symbol.for("@hskrg/contracts/client-orgs");
function store() {
  const g = globalThis;
  let s = g[STORE_KEY];
  if (!s) {
    s = { config: { orgs: [], reservedDomainRoots: [] }, listeners: /* @__PURE__ */ new Set() };
    g[STORE_KEY] = s;
  }
  return s;
}
function cleanId(value) {
  return String(value || "").replace(/^www\./i, "").trim().toLowerCase();
}
function cleanProfile(p) {
  return __spreadProps2(__spreadValues2({}, p), {
    id: cleanId(p.id),
    aliases: (p.aliases || []).map(cleanId).filter(Boolean),
    aliasFragments: (p.aliasFragments || []).map(cleanId).filter(Boolean),
    bufferWorkspaces: (p.bufferWorkspaces || []).map(cleanId).filter(Boolean)
  });
}
function configuredClientOrgs() {
  return store().config.orgs;
}
function onClientOrgsChange(listener) {
  store().listeners.add(listener);
}
function resolveClientOrgs(clients) {
  return clients ? clients.map(cleanProfile) : configuredClientOrgs();
}
var GSC_STALE_DAYS = 4;
var GA4_STALE_DAYS = 2;
var ADS_STALE_DAYS = 2;
function def(label2, unit, direction, desk, source, staleDays, window) {
  return { label: label2, unit, direction, desk, source, staleDays, window };
}
var KPI_METRICS = {
  "seo.health_open": def("Open SEO health issues", "count", "down", "seo", "internal", null, "snapshot"),
  "seo.money_urls_indexed_pct": def("Money URLs indexed", "pct", "up", "seo", "gsc", GSC_STALE_DAYS, "snapshot"),
  "seo.organic_clicks": def("Organic clicks", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_impressions": def("Organic impressions", "count", "up", "seo", "gsc", GSC_STALE_DAYS, "week7"),
  "seo.organic_sessions": def("Organic sessions", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.posts_published": def("Blog posts published", "count", "up", "seo", "internal", null, "day"),
  "seo.referring_domains": def("Referring domains", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.top10_keywords": def("Top 10 keywords", "count", "up", "seo", "internal", null, "snapshot"),
  "seo.keyword_briefs": def("Keyword briefs", "count", "up", "seo", "internal", null, "day"),
  "seo.fixes_applied": def("SEO fixes applied", "count", "up", "seo", "internal", null, "day"),
  "seo.backlink_wins": def("Backlink wins", "count", "up", "seo", "internal", null, "day"),
  "social.posts_published": def("Social posts published", "count", "up", "social", "internal", null, "day"),
  "ads.leads": def("Ads leads", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "outbound.replies": def("Outbound replies", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.emails_sent": def("Outbound emails sent", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.calls_made": def("Outbound calls made", "count", "up", "outbound", "outbound", null, "day")
};
var EXTRA_METRICS = {
  "funnel.opt_ins": def("Opt-ins", "count", "up", "funnel", "crm", null, "day"),
  "funnel.opt_ins_week7": def("Opt-ins (7d)", "count", "up", "funnel", "crm", null, "week7"),
  // PLAT-823: the 7-day totals brands used to send in the day fields of the same names.
  "seo.posts_published_week7": def("Blog posts published (7d)", "count", "up", "seo", "internal", null, "week7"),
  "social.posts_published_week7": def("Social posts published (7d)", "count", "up", "social", "internal", null, "week7"),
  "seo.keyword_briefs_week7": def("Keyword briefs (7d)", "count", "up", "seo", "internal", null, "week7"),
  "seo.fixes_applied_week7": def("SEO fixes applied (7d)", "count", "up", "seo", "internal", null, "week7"),
  "ads.leads_week7": def("Ads leads (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "sales.orders": def("Paid orders", "count", "up", "sales", "crm", null, "day"),
  // PLAT-624: GA4 sessions by channel (AI assistants is its own channel) and AI assistant referrals.
  "seo.sessions": def("Site sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.key_events": def("Key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_sessions": def("AI assistant sessions (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "seo.ai_key_events": def("AI assistant key events (7d)", "count", "up", "seo", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.pageviews_day": def("Blog pageviews", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.pageviews_week7": def("Blog pageviews (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.users_day": def("Blog users", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.users_week7": def("Blog users (7d)", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "week7"),
  "blog.avg_engagement_sec": def("Blog avg engagement", "seconds", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.engagement_rate": def("Blog engagement rate", "ratio", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.scroll90_pct": def("Blog 90% scroll", "pct", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.cta_clicks": def("Blog CTA clicks", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.conversions": def("Blog conversions", "count", "up", "blog", "ga4", GA4_STALE_DAYS, "day"),
  "blog.gsc_clicks": def("Blog search clicks", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_impressions": def("Blog search impressions", "count", "up", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.gsc_avg_position": def("Blog avg search position", "position", "down", "blog", "gsc", GSC_STALE_DAYS, "week7"),
  "blog.posts_published_day": def("Blog posts published (day)", "count", "up", "blog", "internal", null, "day"),
  "outbound.target_per_weekday": def("Outbound weekday target", "count", "neutral", "outbound", "outbound", null, "day"),
  "outbound.sent_day": def("Outbound sequence sends", "count", "up", "outbound", "outbound", null, "day"),
  "outbound.sent_week7": def("Outbound sequence sends (7d)", "count", "up", "outbound", "outbound", null, "week7"),
  "ads.spend": def("Ads spend", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.clicks": def("Ads clicks", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversions": def("Ads conversions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.impressions": def("Ads impressions", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.daily_budget": def("Ads daily budget", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.pacing_pct": def("Ads budget pacing", "pct", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.ctr": def("Ads CTR", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpc": def("Ads CPC", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpm": def("Ads CPM", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_rate": def("Ads conversion rate", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.cpa": def("Ads CPA", "usd", "down", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.conversion_value": def("Ads conversion value", "usd", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.roas": def("Ads ROAS", "ratio", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.frequency": def("Ads frequency", "ratio", "neutral", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.reach": def("Ads reach", "count", "up", "ads", "ads", ADS_STALE_DAYS, "day"),
  "ads.spend_week7": def("Ads spend (7d)", "usd", "neutral", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.clicks_week7": def("Ads clicks (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.conversions_week7": def("Ads conversions (7d)", "count", "up", "ads", "ads", ADS_STALE_DAYS, "week7"),
  "ads.meta_spend_week7": def("Meta Ads spend (7d)", "usd", "neutral", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_clicks_week7": def("Meta Ads clicks (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "ads.meta_leads_week7": def("Meta Ads leads (7d)", "count", "up", "ads", "meta", ADS_STALE_DAYS, "week7"),
  "nurture.sends_day": def("Nurture sends", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.delivery_rate": def("Nurture delivery rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.hard_bounces": def("Nurture hard bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.soft_bounces": def("Nurture soft bounces", "count", "down", "nurture", "nurture", null, "day"),
  "nurture.unique_opens": def("Nurture unique opens", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.open_rate": def("Nurture open rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.unique_clicks": def("Nurture unique clicks", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.ctr": def("Nurture CTR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.ctor": def("Nurture CTOR", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.conversions": def("Nurture conversions", "count", "up", "nurture", "nurture", null, "day"),
  "nurture.conversion_rate": def("Nurture conversion rate", "ratio", "up", "nurture", "nurture", null, "day"),
  "nurture.attributed_revenue": def("Nurture attributed revenue", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.revenue_per_recipient": def("Nurture revenue per recipient", "usd", "up", "nurture", "nurture", null, "day"),
  "nurture.median_optin_to_conversion_hours": def("Median opt-in to conversion", "hours", "down", "nurture", "nurture", null, "day"),
  "nurture.unsubscribe_rate": def("Nurture unsubscribe rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.spam_complaint_rate": def("Nurture spam complaint rate", "ratio", "down", "nurture", "nurture", null, "day"),
  "nurture.sends_week7": def("Nurture sends (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.opens_week7": def("Nurture opens (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "nurture.clicks_week7": def("Nurture clicks (7d)", "count", "up", "nurture", "nurture", null, "week7"),
  "meta.page_views_week7": def("Facebook page views (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_unique_week7": def("Facebook unique viewers (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_engagements_week7": def("Facebook engagements (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.page_views_prior": def("Facebook page views (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_unique_prior": def("Facebook unique viewers (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.page_engagements_prior": def("Facebook engagements (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_reach_week7": def("Instagram reach (7d)", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_reach_prior": def("Instagram reach (prior 7d)", "count", "neutral", "social", "meta", ADS_STALE_DAYS, "prior7"),
  "meta.ig_media": def("Instagram media posted", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "meta.ig_engagement": def("Instagram engagement", "count", "up", "social", "meta", ADS_STALE_DAYS, "week7"),
  "social_desk.scheduled": def("Social scheduled", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.drafts": def("Social drafts", "count", "neutral", "social", "internal", null, "snapshot"),
  "social_desk.published_day": def("Social published (day)", "count", "up", "social", "internal", null, "day"),
  "social_desk.next7": def("Social queued next 7d", "count", "up", "social", "internal", null, "snapshot"),
  "social_desk.open_slots": def("Social open slots", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.awaiting_ok": def("Social awaiting approval", "count", "down", "social", "internal", null, "snapshot"),
  "social_desk.failed": def("Social failed posts", "count", "down", "social", "internal", null, "snapshot"),
  // PLAT-570 (PLAT-468 S13): YouTube and CRM leads, brand-level first.
  // Views and watch time are what the brand's slice already reads for its YouTube row (the digest's
  // social block); subscribers is the channel's lifetime count (YouTube Data API channels.list,
  // youtube.readonly) when a slice reports it. Watch time is not in the Data API: it is reported
  // only where the brand's existing YouTube pull already has it.
  "youtube.views_day": def("YouTube views", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_day": def("YouTube watch minutes", "count", "up", "social", "youtube", null, "day"),
  "youtube.views_week7": def("YouTube views (7d)", "count", "up", "social", "youtube", null, "week7"),
  "youtube.subscribers": def("YouTube subscribers", "count", "up", "social", "youtube", null, "snapshot"),
  // PLAT-570 (S13 part 2): the rest of the same YouTube row (BR's existing YouTube Analytics pull
  // already reads likes, comments and shares for the day and the 7 days). No new API call.
  "youtube.likes_day": def("YouTube likes", "count", "up", "social", "youtube", null, "day"),
  "youtube.comments_day": def("YouTube comments", "count", "up", "social", "youtube", null, "day"),
  "youtube.shares_day": def("YouTube shares", "count", "up", "social", "youtube", null, "day"),
  "youtube.watch_minutes_week7": def("YouTube watch minutes (7d)", "count", "up", "social", "youtube", null, "week7"),
  // New lead records in the brand's own CRM store that day (not opt-ins, not ad leads).
  "crm.leads_day": def("CRM leads", "count", "up", "funnel", "crm", null, "day")
};
var METRICS = __spreadValues2(__spreadValues2({}, KPI_METRICS), EXTRA_METRICS);
var METRIC_IDS = Object.keys(METRICS);
var BANNED_MARKETING_PHRASES = [
  "Delve",
  "Game-changer",
  "Unleash",
  "In today's fast-paced world",
  "Unlock your potential"
];
var HOUSE_STYLE_SYSTEM_LINES = [
  "Write like a sharp founder emailing a peer. Direct, conversational, specific. Not a corporate marketing department.",
  "Never use em dashes or en dashes.",
  "Never invent statistics, prices, case studies, awards, client names, guarantees, dates, quotes, or offers that are not in the brand facts or kit you were given.",
  `Banned words and phrases: ${BANNED_MARKETING_PHRASES.join(", ")}, and passive academic filler.`,
  "No keyword stuffing. Prefer semantic variety after the required search-phrase placements (when a search phrase applies)."
];
var BANNED_RE = new RegExp(
  `\\b(${BANNED_MARKETING_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
  "gi"
);
var BR_DEMO_URL = "https://homeservicesportal.com";
var PAV_DEMO_URL = "https://communityboardhq.com";
var BR_DEMO_LINE = `Here's an example of what your new website could look like: ${BR_DEMO_URL}`;
var PAV_DEMO_LINE = `Here's an example of what your new website could look like: ${PAV_DEMO_URL}`;
var BR_COLD_BODY = `Hi {{first_name|there}},

I noticed {{company|your shop}} has been growing. Congrats.

Scaling this fast usually means the team is stuck in group texts, repetitive ops, or manual follow-up.

Business Rocket gives NoVA trade shops Public, Client, and Staff surfaces so dispatch and customer updates stop living in messy threads. Your crew stays on high-value jobs instead of chasing texts.

${BR_DEMO_LINE}

Are dispatch and customer updates still living in group texts?

Best,
{{sender_name|Rob}}`;
var AF_COLD_BODY = `Hi {{first_name|there}},

AuraFlux Peaks turns viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}.

You can try it free for 7 days. No card. If it does not save your team time that week, you walk away.

Reply yes to this email and I will send you the sign-up. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

AuraFlux Peaks handles the clip and publish path. Try it on {{company|your channel}} free for 7 days. No card, no charge.

Reply yes if you want in. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY = `Hi {{first_name|there}},

We are opening a small set of free 7-day AuraFlux Peaks trials while we finish production testing. No card. No charge for those 7 days.

You get Peaks: turn viewer moments into publish-ready clips and multi-platform posts for {{company|your channel}}. If it clearly saves your team time that week, you keep going. If not, you walk away.

Reply yes to this email and I will send you the sign-up this week. No links to click.

Peace,
{{sender_name|Rob}}`;
var AF_DP_COLD_BODY_B = `Hi {{first_name|there}},

Clipping VODs and posting across platforms still eats the week for most operators I talk with.

We are not selling hard yet. We want a few real channels on AuraFlux Peaks free for 7 days so we can finish testing with live workflows. No card, no charge.

Reply yes if you want a free 7-day trial for {{company|your channel}}. No checkout link in this note.

Peace,
{{sender_name|Rob}}`;
var OP_COLD_BODY = `Hi {{first_name|there}},

When a PTO or PTA board turns over, files, forms, and parent pages often scatter across personal drives and last year's tools.

Pavilion gives {{company|your school community}} a white-labeled site, member portal, and Staff workspace that stay with the school brand. History and sign-ups survive the June transition.

Whether you are launching a new board year or replacing a patchwork of tools, we keep parents and officers on one surface.

${PAV_DEMO_LINE}

Mind if I send a short PDF on how boards keep continuity without looking like an outside vendor?

Best,
{{sender_name|Rob}}`;
var BR_BACKLINK_BODY = `Hi {{first_name|there}},

I am with Business Rocket, helping {{client_brand|our brand}} with a small editorial exchange. {{company|Your site}} covers NoVA home services and local ops in a way that fits.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our local trade ops page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|NoVA trade ops case study}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var OP_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} reaches parents and school communities that care about board continuity and fundraiser ops.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Officer Continuity Playbook page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Officer Continuity Playbook}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_BACKLINK_BODY = `Hi {{first_name|there}},

{{company|Your site}} covers clipping, streaming growth, or creator ops. That is a fit for a small editorial exchange around Peaks.

What we are hoping for:
- A cite or link from {{link_from_url|your relevant page}}
- Pointing to {{link_to_url|our Peaks resource page}}

What we can offer:
- We will cite or link your work from {{offer_url|our reciprocal page}}
  ({{offer_title|Peaks vs timeline editors}})

If that swap is useful, reply yes and I will send the exact anchor and URL pair.

Best,
{{sender_name|Rob}}`;
var AF_DESIGN_PARTNER_STARTER_ID = "af-peaks-trial";
var OUTBOUND_COLD_STARTERS = {
  businessrocket: [
    {
      id: "br-ops-pdf",
      label: "Ops question (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Ideas for {{company|your shop}}'s operations",
          body: BR_COLD_BODY
        },
        {
          subject: "Quick ops question for {{first_name|you}}",
          body: BR_COLD_BODY
        }
      ]
    },
    {
      id: "br-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: BR_BACKLINK_BODY
        },
        {
          subject: "Link swap idea for {{company|your page}}",
          body: BR_BACKLINK_BODY
        }
      ]
    }
  ],
  auraflux: [
    {
      id: "af-creator-trial",
      label: "Free 7-day Peaks trial (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7 days on {{company|your}} Peaks workflow",
          body: AF_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial for {{company|your channel}}",
          body: AF_COLD_BODY_B
        }
      ]
    },
    {
      // PLAT-714: campaign "Creators Peaks free trial Nov 2026" (cmp_j3MSKA2GKO0n). Id kept so that
      // campaign keeps working; same 7-day, free, no-card offer as af-creator-trial.
      id: AF_DESIGN_PARTNER_STARTER_ID,
      label: "Free 7-day Peaks trial, testing pitch (no card)",
      intent: "customer",
      variants: [
        {
          subject: "Free 7-day Peaks trial for {{company|your}} workflow",
          body: AF_DP_COLD_BODY
        },
        {
          subject: "Invite: free 7-day Peaks trial, no card, for {{company|your channel}}",
          body: AF_DP_COLD_BODY_B
        }
      ]
    },
    {
      id: "af-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: AF_BACKLINK_BODY
        },
        {
          subject: "Peaks resource cite for {{company|your page}}",
          body: AF_BACKLINK_BODY
        }
      ]
    }
  ],
  pavilion: [
    {
      id: "op-board-pdf",
      label: "Board continuity PDF ask (customer)",
      intent: "customer",
      variants: [
        {
          subject: "Continuity for {{company|your school}}'s board year",
          body: OP_COLD_BODY
        },
        {
          subject: "Keeping {{company|your school}}'s parent site with the board",
          body: OP_COLD_BODY
        }
      ]
    },
    {
      id: "op-backlink-exchange",
      label: "Backlink exchange (want / offer)",
      intent: "backlink",
      variants: [
        {
          subject: "Editorial exchange for {{company|your site}}",
          body: OP_BACKLINK_BODY
        },
        {
          subject: "Continuity resource cite for {{company|your page}}",
          body: OP_BACKLINK_BODY
        }
      ]
    }
  ]
};
var PAV_FU_DEFAULT = `Hi {{first_name|there}},

I know running the parent board keeps you buried, so I will keep this brief.

Did you get a chance to look over the continuity note for {{company|your school}}? It covers how files, forms, and the parent site stay with the board when officers change.

If you have 60 seconds, is that something your board would want this term? A simple yes or no is fine.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_FU_ENGAGED = `Hi {{first_name|there}},

I will keep this even shorter.

Is board continuity still on the list for {{company|your school}} this year? I can send the short playbook if that would help the officers.

A one-word reply works.

${PAV_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var PAV_BYE = `Hi {{first_name|there}},

I have not heard back, so I am assuming your calendar is packed or the timing is not right for {{company|your school}} right now.

I am closing this thread so I do not clutter your inbox.

If things open up later and you want to revisit how we help parent groups keep board continuity, you can reach me here.

Thanks for everything you do for the local school community.

Best,
{{sender_name|Rob}}`;
var BR_FU_DEFAULT = `Hi {{first_name|there}},

Following up on my last note. I know you're likely on a job site right now.

Business Rocket keeps dispatch, job updates and customer messages in one place, so your crew isn't chasing group texts and customers get updates without having to call.

Worth a quick look? Reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_FU_ENGAGED = `Hi {{first_name|there}},

Circling back once on dispatch at {{company|your shop}}.

When job updates and customer messages live in one place, the office stops relaying texts and customers stop calling to ask where the crew is.

If that would help, reply "yes" and I'll send a short walkthrough.

${BR_DEMO_LINE}

Best,
{{sender_name|Rob}}`;
var BR_BYE = `Hi {{first_name|there}},

I'll stop checking in for now. It sounds like the timing isn't right.

If dispatch and customer updates start piling up in group texts again, reply here and I'll send a quick walkthrough of Business Rocket.

Take care out there,
{{sender_name|Rob}}`;
var AF_FU_DEFAULT = `Hey {{first_name|there}},

Quick bump. The free 7-day Peaks trial is still open for {{company|your channel}} this week.

No card up front. You try the clip and publish path. Keep going only if it earns its keep.

Reply yes and I will send it over. No site link in this note.

Peace,
{{sender_name|Rob}}`;
var AF_FU_ENGAGED = `Hey {{first_name|there}},

Saw my last note may have landed mid-edit week.

Still happy to set {{company|your channel}} up with a free 7-day AuraFlux Peaks trial. No card. Reply yes and I set you up. No checkout or pricing page in this thread.

Peace,
{{sender_name|Rob}}`;
var AF_BYE = `Hey {{first_name|there}},

I am closing the free 7-day Peaks invite for {{company|your channel}} so I do not jam your notifications.

If timing opens up later and you want to try AuraFlux free for 7 days with no card, reply here and I will send it over.

Keep crushing the edits.

Best,
{{sender_name|Rob}}`;
var OUTBOUND_BRAND_SEQUENCES = {
  pavilion: {
    brand: "pavilion",
    label: "PTO board cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 8, endHour: 21, days: [1, 2, 3, 4, 5] },
    followUpDelayDays: 3,
    goodbyeDelayDays: 8,
    steps: [
      {
        id: "pav-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.pavilion[0].variants
      },
      {
        id: "pav-fu",
        delayDays: 3,
        variants: [
          { subject: "Quick question on continuity for {{company|your school}}", body: PAV_FU_DEFAULT },
          { subject: "One question on the continuity playbook", body: PAV_FU_ENGAGED }
        ]
      },
      {
        id: "pav-bye",
        delayDays: 8,
        variants: [{ subject: "Closing this loop on {{company|your school}}", body: PAV_BYE }]
      }
    ]
  },
  businessrocket: {
    brand: "businessrocket",
    label: "Trade shop cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 6, endHour: 18, days: [1, 2, 3, 4, 5, 6] },
    followUpDelayDays: 4,
    goodbyeDelayDays: 7,
    steps: [
      {
        id: "br-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.businessrocket[0].variants
      },
      {
        id: "br-fu",
        delayDays: 4,
        variants: [
          { subject: "Following up: dispatch at {{company|your shop}}", body: BR_FU_DEFAULT },
          { subject: "One place for dispatch and customer updates", body: BR_FU_ENGAGED }
        ]
      },
      {
        id: "br-bye",
        delayDays: 7,
        variants: [{ subject: "Closing the loop", body: BR_BYE }]
      }
    ]
  },
  auraflux: {
    brand: "auraflux",
    label: "Creator free-trial cadence (cold + FU + goodbye)",
    window: { timezone: "America/New_York", startHour: 13, endHour: 16, days: [1, 2, 3, 4] },
    followUpDelayDays: 2,
    goodbyeDelayDays: 5,
    steps: [
      {
        id: "af-cold",
        delayDays: 0,
        variants: OUTBOUND_COLD_STARTERS.auraflux[0].variants
      },
      {
        id: "af-fu",
        delayDays: 2,
        variants: [
          { subject: "Free 7-day trial still open for {{company|your channel}}", body: AF_FU_DEFAULT },
          { subject: "Your free Peaks trial is still open", body: AF_FU_ENGAGED }
        ]
      },
      {
        id: "af-bye",
        delayDays: 5,
        variants: [{ subject: "Closing the free trial invite for {{company|your channel}}", body: AF_BYE }]
      }
    ]
  }
};
var MARKETING_BRAND_ORG_IDS = ["pavilion", "businessrocket", "auraflux", "rcg"];
var MARKETING_BRAND_LABELS = {
  pavilion: "Pavilion",
  businessrocket: "Business Rocket",
  auraflux: "AuraFlux",
  rcg: "RCG"
};
function scorecardClients(clients) {
  return resolveClientOrgs(clients).filter((p) => p.scorecard !== false);
}
function marketingOrgIds(clients) {
  const ids = [...MARKETING_BRAND_ORG_IDS];
  for (const p of scorecardClients(clients)) if (!ids.includes(p.id)) ids.push(p.id);
  return ids;
}
function marketingOrgLabel(orgId, clients) {
  var _a;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a.label) || orgId;
}
var MARKETING_ORG_IDS = marketingOrgIds();
var MARKETING_ORG_LABELS = __spreadValues2({}, MARKETING_BRAND_LABELS);
function syncMarketingOrgs() {
  const ids = MARKETING_ORG_IDS;
  ids.splice(0, ids.length, ...marketingOrgIds());
  for (const key of Object.keys(MARKETING_ORG_LABELS)) delete MARKETING_ORG_LABELS[key];
  for (const id of ids) MARKETING_ORG_LABELS[id] = marketingOrgLabel(id);
}
syncMarketingOrgs();
onClientOrgsChange(syncMarketingOrgs);
var FULL_MARKETING_SURFACES = /* @__PURE__ */ new Set([
  "social",
  "outbound",
  "ads",
  "seo-blog"
]);
function assertMarketingWriteAllowed(input) {
  if (!input.isCustomerOrg) return { ok: true };
  const product = input.product;
  const entitlement = CUSTOMER_MARKETING_ENTITLEMENTS[product];
  if (entitlement.brandLite === "none") {
    return {
      ok: false,
      error: "AuraFlux customers do not get Brand Lite or site marketing writers. Use the video product modules only."
    };
  }
  if (!customerBrandLiteIncluded(product, Boolean(input.fullMarketingAddOn))) {
    return { ok: false, error: "Brand Lite is not entitled for this customer." };
  }
  if (input.surface === "brand-kit" || input.surface === "blog" || input.surface === "drip") {
    if (input.brandLiteApprovedKit === false) {
      return {
        ok: false,
        error: "Approve a Brand Lite kit for this customer before generating marketing copy."
      };
    }
    return { ok: true };
  }
  if (FULL_MARKETING_SURFACES.has(input.surface) && !input.fullMarketingAddOn) {
    return {
      ok: false,
      error: "Full marketing add-on is required for this customer desk."
    };
  }
  if (input.brandLiteApprovedKit === false) {
    return {
      ok: false,
      error: "Approve a Brand Lite kit for this customer before generating marketing copy."
    };
  }
  return { ok: true };
}
var ORDER_PRODUCTS = ["pavilion", "businessrocket"];
var labelPattern = new RegExp("^(?!-)[a-z0-9-]{1,63}(?<!-)$");
var ORDER_BILLING_EVENTS = [
  "payment_failed",
  "payment_recovered",
  "cancelled",
  "reactivated"
];
var productSet2 = new Set(ORDER_PRODUCTS);
var eventSet = new Set(ORDER_BILLING_EVENTS);
var AF_LONG_FORM_MIN_SECONDS = 20 * 60;
var AF_TWITCH_AVG_STREAM_MIN_SECONDS = 60 * 60;
var NOVA_PROSPECT_COUNTIES = ["Loudoun", "Fairfax", "Prince William"];
var MIDATLANTIC_PROSPECT_COUNTIES = [
  ...NOVA_PROSPECT_COUNTIES,
  "Arlington",
  "Alexandria",
  "Fauquier",
  "Stafford",
  "Spotsylvania",
  "Fredericksburg",
  "Hanover",
  "Henrico",
  "Chesterfield",
  "Richmond",
  "James City",
  "York",
  "Hampton",
  "Newport News",
  "Norfolk",
  "Virginia Beach",
  "Chesapeake",
  "Portsmouth",
  "Suffolk",
  "Montgomery",
  "Prince George",
  "Prince George's",
  "Howard",
  "Anne Arundel",
  "Baltimore",
  "Frederick",
  "Carroll",
  "Harford",
  "Charles",
  "Calvert",
  "St. Mary",
  "St. Mary's"
];
var SITE_BUILDER_LABEL = String.fromCharCode(119, 105, 120);
var PAVILION_JUNK_EMAIL = new RegExp(
  `@(mystore\\.com|example\\.(com|org)|email\\.com|sentry\\.io|${SITE_BUILDER_LABEL}press\\.com|godaddysites\\.com|squareup\\.com|parentsquare\\.com|google\\.com|googlemail\\.com|gstatic\\.com|${SITE_BUILDER_LABEL}\\.com|squarespace\\.com|canonical\\.com|wordpress\\.com)$`,
  "i"
);
var NOISE_DOMAINS = [
  "example.com",
  "example.org",
  "domain.com",
  "email.com",
  "yourdomain.com",
  "sentry.io",
  `sentry-next.${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}press.com`,
  `${SITE_BUILDER_LABEL}.com`,
  "squarespace.com",
  "godaddy.com",
  "schoolmessenger.com",
  "finalsite.com",
  "edlio.com",
  "blackboard.com"
];
var SEO_FIX_CODE_CHANGE_ISSUE_IDS = [
  "css_broken",
  "js_broken",
  "page_has_broken_resource",
  "image_broken",
  "slow_page",
  "page_5xx",
  "crawl_blocked"
];
var CODE_CHANGE_SET = new Set(SEO_FIX_CODE_CHANGE_ISSUE_IDS);
var SOCIAL_CADENCE_CONTRACT_VERSION = "social-cadence.v1";
var SOCIAL_CADENCE_SHORT_PACK = "pack:shorts";
function isShortPackRef(channels) {
  return channels === SOCIAL_CADENCE_SHORT_PACK;
}
var VIDEO_ONLY_CHANNELS = ["youtube", "tiktok"];
function imagePostAllowedOnChannel(channel2) {
  return !VIDEO_ONLY_CHANNELS.includes(String(channel2).trim().toLowerCase());
}
var DEFAULT_SHORT_PACK_WEEKDAYS = [1, 3, 5];
var DEFAULT_SHORT_PACKS_PER_WEEK = 3;
var DEFAULT_FEED_WEEKDAYS = [1, 3, 5];
var DEFAULT_FEED_PER_WEEK = 3;
var DEFAULT_GBP_WEEKDAYS = [2, 4];
var DEFAULT_GBP_PER_WEEK = 2;
var DEFAULT_LONG_FORM_WEEKDAYS = [5];
var DEFAULT_LONG_FORM_PER_WEEK = 1;
var DEFAULT_CADENCE_SLOT_HOUR = 9;
var DEFAULT_CADENCE_SLOT_MINUTE = 30;
var DEFAULT_LONG_FORM_HOUR = 11;
var DEFAULT_LONG_FORM_MINUTE = 0;
var DEFAULT_CADENCE_WINDOW_WEEKS = 4;
var LONG_VIDEOS_PER_MONTH = 3;
var SHORTS_PER_MONTH = 12;
var SHORT_DAYS = [1, 3, 5];
var IMAGE_DAYS = [2, 4, 6];
var LONG_VIDEO_DAYS = [4];
var GBP_SHORT_DAYS = [1];
var GBP_IMAGE_DAYS = [4];
var CHANNEL_CADENCE_V2 = {
  youtube: [
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS },
    { kind: "video", perWeek: 1, weekdays: LONG_VIDEO_DAYS, perMonth: LONG_VIDEOS_PER_MONTH }
  ],
  tiktok: [{ kind: "short", perWeek: 3, weekdays: SHORT_DAYS }],
  facebook: [
    { kind: "feed", perWeek: 3, weekdays: IMAGE_DAYS },
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS }
  ],
  instagram: [
    { kind: "feed", perWeek: 3, weekdays: IMAGE_DAYS },
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS }
  ],
  linkedin: [
    { kind: "feed", perWeek: 3, weekdays: IMAGE_DAYS },
    { kind: "short", perWeek: 3, weekdays: SHORT_DAYS }
  ],
  google_business: [
    { kind: "short", perWeek: 1, weekdays: GBP_SHORT_DAYS },
    { kind: "feed", perWeek: 1, weekdays: GBP_IMAGE_DAYS }
  ]
};
var CLIENT_IMAGE_DAYS = [2, 4, 6];
var CLIENT_GBP_DAYS = [2, 4];
var CHANNEL_CADENCE_CLIENT = {
  facebook: [{ kind: "feed", perWeek: 3, weekdays: CLIENT_IMAGE_DAYS }],
  instagram: [{ kind: "feed", perWeek: 3, weekdays: CLIENT_IMAGE_DAYS }],
  linkedin: [{ kind: "feed", perWeek: 3, weekdays: CLIENT_IMAGE_DAYS }],
  google_business: [{ kind: "feed", perWeek: 2, weekdays: CLIENT_GBP_DAYS }]
};
var SHORT_CARRIAGE = {
  youtube: "home",
  tiktok: "home",
  instagram: "home",
  facebook: "video",
  linkedin: "video",
  google_business: "cover"
};
var CADENCE_MONTH_WEEKS = 4;
function monthlyLaneTarget(lane) {
  var _a;
  if (lane.perMonth) return lane.perMonth;
  return Math.round(lane.perWeek * CADENCE_MONTH_WEEKS / Math.max(1, (_a = lane.everyWeeks) != null ? _a : 1));
}
var SOCIAL_DAY_SLOT_TIME_ZONE = "America/New_York";
var SOCIAL_DAY_SLOT_STATUSES = ["scheduled", "publishing", "published"];
function socialSlotDayKey(at, timeZone = SOCIAL_DAY_SLOT_TIME_ZONE) {
  if (at === null || at === void 0 || at === "") return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  } catch (e) {
    return new Date(t).toISOString().slice(0, 10);
  }
}
function networkOf(value) {
  const n = value.trim().toLowerCase();
  if (n === "meta" || n === "facebook") return "facebook";
  if (n === "gbp" || n === "google_business" || n === "google-business") return "google_business";
  return n;
}
function socialSlotNetworks(channel2) {
  return String(channel2 || "").split("+").map(networkOf).filter(Boolean);
}
function socialSlotChannelsOverlap(a, b) {
  const left = socialSlotNetworks(a);
  if (!left.length) return false;
  const right = new Set(socialSlotNetworks(b));
  return left.some((n) => right.has(n));
}
function socialChannelDaysTaken(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  const out = /* @__PURE__ */ new Set();
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    const day = socialSlotDayKey(row.scheduledAt, tz);
    if (day) out.add(day);
  }
  return out;
}
var ENTERPRISE_ROLES = Object.freeze({
  CUSTOMER: "customer",
  STAFF: "staff",
  SUPERADMIN: "superadmin"
});
var ENTERPRISE_ROLE_LEVEL = Object.freeze({
  customer: 1,
  staff: 2,
  superadmin: 3
});
var BRAND_STAFF_ALLOWLIST_SOURCE = Object.freeze({
  pavilion: {
    summary: "Better Auth Staff session + StaffRoles / platform_owners; company domain @onpavilion.com (and holdco @hskrg.com for break-glass).",
    domains: ["onpavilion.com", "hskrg.com"],
    envHints: [],
    stores: ["staff_roles / StaffRoles", "platform_owners"]
  },
  businessrocket: {
    summary: "Portal Staff session + isStaffEmail: STAFF_EMAIL_DOMAINS (default businessrocket.ai) or @hskrg.com, then staff_roles.active (missing row still allowed for domain match).",
    domains: ["businessrocket.ai", "hskrg.com"],
    envHints: ["STAFF_EMAIL_DOMAINS"],
    stores: ["staff_roles"]
  },
  auraflux: {
    summary: "user_profiles.role staff|superadmin, or @auraflux.co / @hskrg.com, or AURAFLUX_STAFF_EMAILS; Superadmin emails forced to superadmin only.",
    domains: ["auraflux.co", "hskrg.com"],
    envHints: ["AURAFLUX_STAFF_EMAILS", "AURAFLUX_SUPERADMIN_EMAILS (overrides Superadmin list only)"],
    stores: ["user_profiles.role"]
  },
  rcg: {
    summary: "Owners only (PLAT-577): RCG_STAFF_OWNERS in robertcgregory lib/staff/rcg-brand.ts, Google sign-in; holdco operators land only when listed there.",
    domains: ["robertcgregory.com", "hskrg.com"],
    envHints: [],
    stores: ["RCG_STAFF_OWNERS (code list)"]
  }
});

// src/ai/capabilities.ts
var norm = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
var SCREEN_WORDS = /* @__PURE__ */ new Set([
  "home",
  "page",
  "pages",
  "route",
  "routes",
  "staff",
  "inbox",
  "desk",
  "dashboard",
  "settings"
]);
var SCREEN_FILLER = /* @__PURE__ */ new Set([
  "a",
  "the",
  "client",
  "school",
  "customer",
  "parent",
  "portal",
  "video",
  "site",
  "app",
  "member",
  "messages",
  "message",
  "managed",
  "social",
  "seo",
  "events",
  "event"
]);
function isPageOrRouteLabel(title, surface) {
  const raw = title.replace(/\s+/g, " ").trim();
  const t = norm(raw);
  if (!t || raw.length > 60) return false;
  const words2 = t.split(" ").filter(Boolean);
  if (words2.length > 6) return false;
  const s = norm(surface || "");
  if (s && (t === s || s.endsWith(` ${t}`) || s.startsWith(`${t} `))) return true;
  const screen = words2.filter((w) => SCREEN_WORDS.has(w));
  const content = words2.filter((w) => !SCREEN_WORDS.has(w) && !SCREEN_FILLER.has(w));
  return screen.length > 0 && content.length === 0;
}
function benefitFromProblem(problem) {
  return problem.replace(/\s+/g, " ").trim().replace(/[.]+$/, "");
}
function capabilityTopic(cap) {
  const title = cap.title.trim();
  if (!isPageOrRouteLabel(title, cap.surface)) return title;
  const benefit = benefitFromProblem(cap.problem);
  return benefit || title;
}
var BUSINESSROCKET = [
  {
    id: "br-marketing-site",
    brand: "businessrocket",
    title: "Customer marketing website",
    problem: "Trade businesses lose leads on a static brochure site that cannot take jobs or show live status.",
    solution: "We build a branded marketing site on their domain with clear offers and conversion paths.",
    offerPath: "/contact",
    visualHint: "Trade contractor at a desk with paper plans and a closed laptop, hard hat and coffee nearby, no screen facing the camera, natural office light",
    surface: "Marketing site"
    // PLAT-631 item 5: no proof image here. The old one was a Cash for Junk Cars (client) screenshot.
  },
  {
    id: "br-client-portal",
    brand: "businessrocket",
    title: "Client member portal",
    problem: "Customers chase job updates by phone and email because they have no place to see status and billing.",
    solution: "A client portal on their host for plans, billing, reports, and support in one login.",
    offerPath: "/contact",
    visualHint: "Over-the-shoulder of a contractor at a desk, monitor angled away so only the dark bezel edge shows, paperwork in focus, natural office light",
    surface: "Member / client portal"
  }
];
var PAVILION2 = [
  {
    id: "pv-member-hub",
    brand: "pavilion",
    title: "Family member hub",
    problem: "Parents bounce between calendar apps, payment links, and Facebook for school life.",
    solution: "One member hub for account, students, calendar, store, surveys, and help.",
    offerPath: "/contact",
    visualHint: "Parent at a kitchen table reviewing school papers, tablet face-down beside a coffee mug, warm home light",
    surface: "Member portal",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/member-hub.png"
  },
  {
    id: "pv-client-staff",
    brand: "pavilion",
    title: "School Client Staff",
    problem: "Board volunteers do not know which Staff workspace to open first.",
    solution: "One Staff desk for inbox, membership, programs, payments, the website, and help docs.",
    offerPath: "/contact",
    visualHint: "School office desk with folders and a closed laptop, monitor angled away from the camera, soft daylight",
    surface: "Client Staff",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-home.png"
  },
  {
    id: "pv-memberships",
    brand: "pavilion",
    title: "PTO membership roster",
    problem: "PTO boards chase rosters across spreadsheets and lose who paid or joined.",
    solution: "Membership roster with email and WhatsApp groups inside Client Staff.",
    offerPath: "/contact",
    visualHint: "Volunteer sorting membership cards and a printed list on a desk, laptop closed, no screen facing the camera",
    surface: "Client Staff Memberships",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-memberships.png"
  },
  {
    id: "pv-programs",
    brand: "pavilion",
    title: "Enrichment programs",
    problem: "Enrichment rosters and attendance live in separate spreadsheets.",
    solution: "Programs workspace for roster, attendance, and class nights in Staff.",
    offerPath: "/contact",
    visualHint: "After-school table with craft supplies and a closed laptop, printed schedule nearby, no screen facing the camera",
    surface: "Client Staff Programs",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-programs.png"
  },
  {
    id: "pv-pages",
    brand: "pavilion",
    title: "School site pages",
    problem: "Volunteer boards cannot update visitor pages without a developer.",
    solution: "Compose visitor pages in Staff with modules gated per org.",
    offerPath: "/contact",
    visualHint: "Hands writing on a notepad at a school office desk, closed laptop beside them, no screen facing the camera",
    surface: "Client Staff Pages",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-pages.png"
  },
  {
    id: "pv-messages",
    brand: "pavilion",
    title: "Parent portal inbox",
    problem: "Parent questions sit in personal inboxes the board never sees.",
    solution: "Portal inbox so staff reply from the school Staff surface.",
    offerPath: "/contact",
    visualHint: "Staff desk with an open notebook and closed laptop, headset nearby, monitor facing away from the camera",
    surface: "Client Staff Messages",
    proofImageUrl: "https://www.onpavilion.com/gallery/features/client-staff-messages.png"
  }
];
var AURAFLUX = [
  {
    id: "af-home",
    brand: "auraflux",
    title: "Customer video home",
    problem: "Video operators open five tabs to see what to produce next.",
    solution: "Hub for Peaks, Library, Jobs, Review, Channels, Billing, and Settings.",
    offerPath: "/pricing",
    visualHint: "Dark creative desk with headphones and a closed laptop, soft practical light, no screen facing the camera",
    surface: "app.auraflux.co home",
    proofImageUrl: "https://auraflux.co/gallery/features/portal-01-home.png"
  },
  {
    id: "af-peaks",
    brand: "auraflux",
    title: "Peaks discovery",
    problem: "Teams guess what clips to cut without a trend or VOD discovery layer.",
    solution: "Peaks discovery so jobs start from what audiences are already watching.",
    offerPath: "/pricing",
    visualHint: "Creator desk with dual monitors angled away so screens are not visible, headphones and notebook in focus",
    surface: "Peaks",
    proofImageUrl: "https://auraflux.co/gallery/features/portal-02-peaks.png"
  },
  {
    id: "af-jobs",
    brand: "auraflux",
    title: "Create video job",
    problem: "Video briefs are Slack threads with no spec, so portals run the wrong steps.",
    solution: "New job wizard that bakes plan tier and declared portals into the job spec.",
    offerPath: "/pricing",
    visualHint: "Over-the-shoulder of an operator at a desk, laptop lid partially closed so the screen is hidden, notes beside the keyboard",
    surface: "My Jobs"
  },
  {
    id: "af-review",
    brand: "auraflux",
    title: "Review queue",
    problem: "Finished renders publish without a human gate on brand quality.",
    solution: "Review queue to approve staging outputs before publish.",
    offerPath: "/pricing",
    visualHint: "Review desk with headphones and a large display angled away from the camera, soft practical light",
    surface: "Review"
  },
  {
    id: "af-channels",
    brand: "auraflux",
    title: "Source channels",
    problem: "Clip sourcing has no connected Twitch, Kick, or YouTube source.",
    solution: "Connect source channels so Peaks and jobs pull from the right streams.",
    offerPath: "/pricing",
    visualHint: "Settings desk with sticky notes and a closed laptop, cables neatly coiled, no screen facing the camera",
    surface: "Settings Channels"
  }
];
var BY_BRAND = {
  businessrocket: BUSINESSROCKET,
  pavilion: PAVILION2,
  auraflux: AURAFLUX
};
function capabilitiesForBrand(brand) {
  return BY_BRAND[brand].slice();
}
function pageRouteCapabilityTitles() {
  const titles = [];
  for (const caps of Object.values(BY_BRAND)) {
    for (const cap of caps) {
      if (isPageOrRouteLabel(cap.title, cap.surface)) titles.push(cap.title.trim());
    }
  }
  return titles;
}
function capabilitiesForBrandKey(brandKey) {
  const brand = capabilityBrandForWorkspace(String(brandKey || ""));
  return brand ? capabilitiesForBrand(brand) : [];
}
function bestViewerLine(lines, ref) {
  const words2 = (t) => new Set((t.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || []).map((w) => w.replace(/s$/, "")));
  const want = words2(ref);
  let best = "";
  let score = -1;
  for (const raw of lines || []) {
    const line = String(raw || "").trim();
    if (!line) continue;
    const n = [...words2(line)].filter((w) => want.has(w)).length;
    if (n > score) {
      best = line;
      score = n;
    }
  }
  return best;
}
function capabilityBrandForWorkspace(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "br" || id === "businessrocket") return "businessrocket";
  if (id === "pavilion" || id === "onpavilion" || id === "pavilion-brand") return "pavilion";
  if (id === "auraflux" || id === "af" || id === "auraflux-brand") return "auraflux";
  return null;
}
function findCapabilityByTopic(capabilities, topic) {
  if (!(capabilities == null ? void 0 : capabilities.length)) return null;
  const n = norm(topic);
  if (!n) return null;
  return capabilities.find(
    (c) => norm(capabilityTopic(c)) === n || norm(c.title) === n || norm(c.id) === n
  ) || null;
}
function preferCapabilityOfferUrls(offerUrls, domain, capability) {
  if (!(capability == null ? void 0 : capability.offerPath)) return offerUrls;
  const path2 = capability.offerPath.startsWith("/") ? capability.offerPath : `/${capability.offerPath}`;
  const preferred = `https://${domain.replace(/^www\./i, "")}${path2}`;
  const match = (u) => {
    try {
      return new URL(u).pathname.replace(/\/$/, "") === path2.replace(/\/$/, "");
    } catch (e) {
      return false;
    }
  };
  const hits = offerUrls.filter(match);
  const rest = offerUrls.filter((u) => !match(u));
  const head = hits.length ? hits : [preferred];
  return [.../* @__PURE__ */ new Set([...head, ...rest])];
}

// src/ai/writer.ts
init_production_switch();

// src/video/shorts-pace.ts
var SHORT_SCRIPT_WORDS = { min: 70, max: 110 };
var SHORT_TARGET_SECONDS = { min: 30, max: 45 };
var SHORT_MIN_SECONDS = 25;
var PACE_FORMAT_BANDS = {
  /** Shorts, Reels, TikTok. */
  short: { min: 2.5, max: 3 },
  /** YouTube long-form, podcast. */
  long: { min: 2.2, max: 2.6 }
};
var PACE_CONTENT_BANDS = {
  /** Entertainment, story, fast hooks. */
  fast: { min: 2.8, max: 3.2 },
  /** Tutorial, how-to, product review, UGC demo. */
  instructional: { min: 2.4, max: 2.7 },
  /** Deep dive, education, finance / health, personal advice. */
  considered: { min: 2, max: 2.4 }
};
var SOCIAL_CONTENT_TYPES = {
  entertainment: "fast",
  story: "fast",
  "fast-hook": "fast",
  tutorial: "instructional",
  "how-to": "instructional",
  "product-review": "instructional",
  "ugc-demo": "instructional",
  "deep-dive": "considered",
  education: "considered",
  "finance-health": "considered",
  "personal-advice": "considered"
};
var PACE_HOOK_MAX_WPS = 3;
var PACE_HOOK_SECONDS = 5;
function socialContentTypeOf(v) {
  var _a;
  const k = String(v != null ? v : "").trim().toLowerCase().replace(/[\s_/]+/g, "-");
  if (!k) return null;
  if (Object.prototype.hasOwnProperty.call(SOCIAL_CONTENT_TYPES, k)) return k;
  const alias = { howto: "how-to", ugc: "ugc-demo", deepdive: "deep-dive", finance: "finance-health", health: "finance-health", "finance-and-health": "finance-health", advice: "personal-advice", "fast-hooks": "fast-hook", review: "product-review" };
  return (_a = alias[k]) != null ? _a : null;
}
function voicePaceBand(input) {
  const type = socialContentTypeOf(input.contentType);
  if (type) {
    const group = SOCIAL_CONTENT_TYPES[type];
    return __spreadProps(__spreadValues({}, PACE_CONTENT_BANDS[group]), { source: `${type} content band` });
  }
  return __spreadProps(__spreadValues({}, PACE_FORMAT_BANDS[input.form]), { source: input.form === "short" ? "short-form band (no content type stored on the post)" : "long-form band (no content type stored on the post)" });
}
function contentTypeOfMeta(meta) {
  var _a;
  const m = meta || {};
  const post = m.post && typeof m.post === "object" ? m.post : {};
  return (_a = socialContentTypeOf(post.contentType)) != null ? _a : socialContentTypeOf(m.contentType);
}
function postPaceBand(input) {
  var _a;
  return voicePaceBand({ form: input.form, contentType: (_a = socialContentTypeOf(input.contentType)) != null ? _a : contentTypeOfMeta(input.meta) });
}
function voicePaceHookMax(band) {
  return Math.max(PACE_HOOK_MAX_WPS, band.max);
}
var LONG_SCRIPT_WORDS = { min: 140, max: 220 };
var LONG_TARGET_SECONDS = { min: 60, max: 90 };
function scriptWordTarget(input) {
  const band = voicePaceBand(input);
  const targetWps = Math.round((band.min + band.max) / 2 * 100) / 100;
  const secs = input.form === "short" ? SHORT_TARGET_SECONDS : LONG_TARGET_SECONDS;
  const hard = input.form === "short" ? SHORT_SCRIPT_WORDS : LONG_SCRIPT_WORDS;
  const clamp = (n) => Math.max(hard.min, Math.min(hard.max, n));
  const min = clamp(Math.round(secs.min * targetWps));
  const max = Math.max(min, clamp(Math.round(secs.max * targetWps)));
  return { min, max, aim: Math.round((min + max) / 2), targetWps, band };
}
var SHORT_MIN_SCENE_SECONDS = 1.5;
var SHORT_SCRIPT_HOW_TO_PASS = `A Short's voiceover is ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} spoken words (about ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} seconds at the voice's natural speed), with scenes planned to fill that time. Rewrite or lengthen the script, then make the video again.`;
function isShortVideo(input) {
  if (input.aspectRatio === "9:16") return true;
  if (input.aspectRatio === "16:9") return false;
  if (input.videoForm === "short") return true;
  if (input.videoForm === "long") return false;
  const f = String(input.format || "").toLowerCase();
  if (f === "short" || f === "reel" || f === "story") return true;
  if (f === "long") return false;
  if (f === "video") return String(input.channel || "").toLowerCase() !== "youtube";
  return false;
}
var round = (n, d2 = 2) => Math.round(n * 10 ** d2) / 10 ** d2;
function paceOverLimitText(wps, limit = PACE_FORMAT_BANDS.short.max) {
  for (let d2 = 2; d2 <= 4; d2++) {
    const text = wps.toFixed(d2);
    if (Number(text) > limit) return { text, value: Number(text) };
  }
  return { text: `just over ${limit}`, value: Math.ceil(wps * 1e4) / 1e4 };
}
function shortPaceVerdict(input, band = PACE_FORMAT_BANDS.short) {
  const dur = typeof input.durationSec === "number" && Number.isFinite(input.durationSec) && input.durationSec > 0 ? input.durationSec : null;
  const vo = typeof input.voiceoverSec === "number" && Number.isFinite(input.voiceoverSec) && input.voiceoverSec > 0 ? input.voiceoverSec : null;
  const words2 = typeof input.words === "number" && Number.isFinite(input.words) && input.words > 0 ? input.words : null;
  const scene = typeof input.minSceneSec === "number" && Number.isFinite(input.minSceneSec) && input.minSceneSec > 0 ? input.minSceneSec : null;
  const out = { duration: null, pace: null, scene: null };
  if (dur != null) {
    const ok = dur >= SHORT_MIN_SECONDS;
    out.duration = { ok, measured: round(dur, 1), limit: SHORT_MIN_SECONDS, reason: ok ? "OK" : `The Short is ${dur.toFixed(1)}s; a Short runs ${SHORT_MIN_SECONDS}s or more (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s).` };
  }
  const spoken = vo != null ? vo : dur;
  if (words2 != null && spoken != null) {
    const wps = words2 / spoken;
    const max = band.max;
    const ok = wps <= max;
    const over = ok ? null : paceOverLimitText(wps, max);
    out.pace = {
      ok,
      measured: over ? over.value : Math.min(round(wps), max),
      limit: max,
      reason: over ? `The voice speaks ${words2} words in ${spoken.toFixed(2)}s (${over.text} words a second); the limit is ${max}.` : "OK"
    };
  }
  if (scene != null) {
    const ok = scene >= SHORT_MIN_SCENE_SECONDS;
    out.scene = { ok, measured: round(scene), limit: SHORT_MIN_SCENE_SECONDS, reason: ok ? "OK" : `A scene lasts only ${scene.toFixed(2)}s; every scene stays on screen ${SHORT_MIN_SCENE_SECONDS}s or more.` };
  }
  return out;
}
var pos = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
function voicePaceVerdict(input, band) {
  const limit = `${band.min} to ${band.max} words a second (${band.source})`;
  const hookW = pos(input.hookWords);
  const hookS = pos(input.hookSec);
  const bodyW = pos(input.bodyWords);
  const bodyS = pos(input.bodySec);
  const split = Boolean(hookW && hookS && bodyW && bodyS);
  const words2 = split ? bodyW : pos(input.words);
  const secs = split ? bodyS : pos(input.spokenSec);
  if (!words2 || !secs) return null;
  const raw = words2 / secs;
  const wps = round(raw, 3);
  const base = { measured: wps, limit, band, split };
  if (split) {
    const hookRaw = hookW / hookS;
    const hookWps = round(hookRaw, 3);
    const hookMax = voicePaceHookMax(band);
    if (hookRaw > hookMax) {
      return __spreadProps(__spreadValues({}, base), { ok: false, miss: "fast", part: "hook", reason: `The hook speaks ${hookW} words in ${hookS.toFixed(2)}s (${hookWps} words a second); a hook may run up to ${hookMax}.` });
    }
  }
  const what = split ? "The body" : "The voice";
  if (raw > band.max) return __spreadProps(__spreadValues({}, base), { ok: false, miss: "fast", part: "body", reason: `${what} speaks ${words2} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too fast.` });
  if (raw < band.min && !input.spoken && !split) {
    return __spreadProps(__spreadValues({}, base), { ok: false, miss: "slow", part: "body", unmeasured: true, reason: `The voiceover runs ${words2} words in ${secs.toFixed(2)}s of audio (${wps} words a second, pauses included), under the ${band.min} floor; the spoken rate (pauses over 0.6 s excluded) was not measured, so too slow cannot be told from long pauses.` });
  }
  if (raw < band.min) return __spreadProps(__spreadValues({}, base), { ok: false, miss: "slow", part: "body", reason: `${what} speaks ${words2} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too slow.` });
  return __spreadProps(__spreadValues({}, base), { ok: true, miss: null, part: null, reason: "OK" });
}
function voiceoverScriptOf(aiMeta) {
  var _a, _b;
  const m = aiMeta || {};
  const obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : void 0;
  const post = obj(m.post);
  const candidates = [obj(m.storyboard), obj(post == null ? void 0 : post.storyboard), obj((_a = obj(post == null ? void 0 : post.visual)) == null ? void 0 : _a.storyboard), obj((_b = obj(m.visual)) == null ? void 0 : _b.storyboard)];
  for (const sb of candidates) {
    const vo = typeof (sb == null ? void 0 : sb.voiceover) === "string" ? sb.voiceover.trim() : "";
    if (vo) return vo;
  }
  return typeof m.voiceover === "string" ? m.voiceover.trim() : "";
}
var SHORT_SCRIPT_RETRY_STEPS = [
  { step: 1, label: "Lengthen the script to 85 to 100 words (same idea, more detail and a fuller example)", mode: "lengthen", minWords: 85, maxWords: 100 },
  { step: 2, label: "Plan more scenes and write 90 to 110 words to fill them, natural voice speed", mode: "more-scenes", minWords: 90, maxWords: 110 },
  { step: 3, label: "Rewrite the script from a fresh angle at 80 to 100 words", mode: "fresh-angle", minWords: 80, maxWords: 100 }
];

// src/video/layout.ts
var SOCIAL_VIDEO_LAYOUTS = {
  "9:16": {
    id: "9:16",
    // 720p vertical composing keeps FFmpeg + caption stills under Render starter/standard RAM.
    width: 720,
    height: 1280,
    // PLAT-933: delivered at 1080x1920 (AF standard) by one final single-thread scale pass.
    outputWidth: 1080,
    outputHeight: 1920,
    // PLAT-860: Shorts run 30 to 45 s at a natural pace (70 to 110 words). Preflight fails a
    // Short under 25 s (video.min-duration); the floor here only pads the CTA hold.
    defaultSeconds: 35,
    minSeconds: 12,
    // Hard Shorts/Reels/TikTok cap.
    maxSeconds: 60,
    hookShare: 0.2,
    targetSeconds: { min: 30, max: 45 }
  },
  "16:9": {
    id: "16:9",
    // 720p keeps long-form FFmpeg + caption PNGs under Vercel function RAM.
    width: 1280,
    height: 720,
    outputWidth: 1280,
    outputHeight: 720,
    defaultSeconds: 60,
    minSeconds: 60,
    maxSeconds: 90,
    hookShare: 0.15,
    targetSeconds: { min: 60, max: 90 }
  }
};
var SOCIAL_VIDEO_WIDTH = SOCIAL_VIDEO_LAYOUTS["9:16"].width;
var SOCIAL_VIDEO_HEIGHT = SOCIAL_VIDEO_LAYOUTS["9:16"].height;

// src/video/render-facts.ts
init_dist();
var AF_PANEL_MAX_UPSCALE = AF_MAX_UPSCALE_RATIO - 0.01;
function panelFitWidth(cropW, frameW, outScale = 1) {
  const out = outScale > 0 ? outScale : 1;
  const cap = Math.floor(AF_PANEL_MAX_UPSCALE * Math.max(2, cropW) / out / 2) * 2;
  return Math.max(2, Math.min(frameW, cap));
}
var SHORT_MIN_CONTENT_SHARE = 0.5;
function shortLegibilityProblem(f, minTextPx) {
  if (f.scenes > 0 && f.contentSeconds <= 0) return `every content scene (${f.scenes}) was dropped as unreadable in 9:16; only the title card would be left`;
  if (f.scenes > 0 && f.contentShare < SHORT_MIN_CONTENT_SHARE) return `only ${f.contentSeconds} s (${Math.round(f.contentShare * 100)}%) of the Short is its own content after ${f.dropped} unreadable scene(s) were dropped; at least ${Math.round(SHORT_MIN_CONTENT_SHARE * 100)}% is needed`;
  if (f.endCardDrawn === false) return "the end card's CTA text was not drawn (its font could not be loaded), so the Short ends on a card with no call to action";
  if (f.minTextPx != null && f.minTextPx < minTextPx) return `a kept scene draws its text at ${f.minTextPx}px on the 1080x1920 frame (needs ${minTextPx}px)`;
  return null;
}

// src/video/legibility.ts
var MIN_TEXT_PX_AT_1080 = 24;
var SHORT_LAYOUT = SOCIAL_VIDEO_LAYOUTS["9:16"];
var SHORT_OUT_SCALE = SHORT_LAYOUT.outputWidth / SHORT_LAYOUT.width;
var PANEL_FULL_WIDTH_MIN_CROP = (() => {
  let w = Math.ceil(SHORT_LAYOUT.outputWidth / AF_PANEL_MAX_UPSCALE / 2) * 2;
  while (panelFitWidth(w, SHORT_LAYOUT.width, SHORT_OUT_SCALE) < SHORT_LAYOUT.width) w += 2;
  return w;
})();

// src/preflight/pace-checks.ts
var pass = (reason = "OK") => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
var na = (reason) => ({ pass: true, notApplicable: true, reason });
var missing = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
function socialPostIsShort(post) {
  const m = post.aiMeta || {};
  const w = Number(m.videoWidth);
  const h2 = Number(m.videoHeight);
  if (w > 0 && h2 > 0) return h2 > w;
  const aspect = typeof m.aspectRatio === "string" ? m.aspectRatio : void 0;
  const form = typeof m.videoForm === "string" ? m.videoForm : void 0;
  return isShortVideo({ aspectRatio: aspect, videoForm: form, format: post.format, channel: post.channel });
}
function socialPostPaceBand(post, _brand) {
  return postPaceBand({ form: socialPostIsShort(post) ? "short" : "long", meta: post.aiMeta });
}
function verdictFor(input) {
  var _a;
  if (!String(input.post.videoUrl || "").trim()) return { skip: "No video." };
  if (!socialPostIsShort(input.post)) return { skip: "Not a Short (long-form keeps its own 60 to 90 s rule)." };
  const t = (_a = input.facts) == null ? void 0 : _a.videoTiming;
  if (!t) return { skip: "Video timing not measured (no render stamp and ffmpeg could not read the file).", missing: true };
  return { verdict: shortPaceVerdict({ words: t.words, durationSec: t.durationSec, voiceoverSec: t.voiceoverSec, minSceneSec: t.minSceneSec }, postPaceBand({ form: "short", meta: input.post.aiMeta })) };
}
var [LENGTHEN, MORE_SCENES, FRESH] = SHORT_SCRIPT_RETRY_STEPS;
var REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND = "script-out-of-band";
var scriptSet = (s) => ({ regenerate: "script", script: s.mode, minWords: s.minWords, maxWords: s.maxWords, voiceSpeed: "natural" });
var minDurationCheck = {
  id: "video.min-duration",
  // v2 (PLAT-932): requireFacts; missing video timing fails "not measured" at approve and publish.
  version: 2,
  requireFacts: true,
  title: `Short runs ${SHORT_MIN_SECONDS} s or more`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na(v.skip) : v.missing ? missing(v.skip) : skip(v.skip);
    const d2 = v.verdict.duration;
    if (!d2) return missing("Video length not measured.");
    if (d2.ok) return pass();
    return { pass: false, measured: (_a = d2.measured) != null ? _a : 0, limit: d2.limit, reason: d2.reason, blocker: "source-material" };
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
  // v3 (PLAT-876 S2): pace bands (format, narrowed by the kit's content type), hook allowance, a floor; long-form checked too.
  version: 3,
  requireFacts: true,
  title: "Voice pace inside its band (the post's content type, else its format)",
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a, _b;
    if (!String(input.post.videoUrl || "").trim()) return na("No video.");
    const t = (_a = input.facts) == null ? void 0 : _a.videoTiming;
    if (!t) return missing("Video timing not measured (no render stamp and ffmpeg could not read the file).");
    const band = socialPostPaceBand(input.post, input.brand);
    const v = voicePaceVerdict({ words: t.words, spokenSec: (_b = t.voiceoverSec) != null ? _b : t.durationSec, hookWords: t.hookWords, hookSec: t.hookSec, bodyWords: t.bodyWords, bodySec: t.bodySec, spoken: t.spoken }, band);
    if (!v) return missing("Voiceover words or length not measured.");
    if (v.unmeasured) return missing(v.reason);
    if (v.ok) return pass(`${v.measured} words a second, inside ${v.limit}.`);
    return { pass: false, measured: v.measured, limit: v.limit, reason: v.reason, blocker: "source-material" };
  },
  howToPass: `The voice speaks inside its band, measured on the spoken voiceover (pauses over 0.6 s excluded): short-form 2.5 to 3.0 words a second, long-form 2.2 to 2.6, or the band of the content type the writer classified and stored on the post (entertainment / story / fast hooks 2.8 to 3.2, tutorial / how-to / product review / UGC demo 2.4 to 2.7, deep dive / education / finance-health / personal advice 2.0 to 2.4). The hook (first ${PACE_HOOK_SECONDS} s) may run up to ${PACE_HOOK_MAX_WPS}. Too slow fails as well as too fast. Natural voice speed (1.0, never sped up).`,
  manualFix: `Too fast: make video again and the same voice is re-timed with wider pauses (no new voice call). Too slow, or still too fast: the writer rewrites the script to the band's word count (duration x target words a second) and it is voiced once.`,
  // PLAT-876 S3: the re-time steps run only for a too-FAST voice (paceMiss 'fast': a too-slow voice
  // is refused there and goes to the rewrite). The rewrite is written to the pace band's word target
  // (wordBand 'pace': scriptWordTarget) and is the ladder's last step, one voice call.
  ladder: [
    { label: "Too fast: re-time the same voice with wider pauses (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "pauses", voiceSpeed: "natural", paceMiss: "fast" } }], blocker: "source-material" },
    { label: "Too fast: re-time the same voice, wider pauses and playback up to 3% slower (no new voice call)", directives: [{ kind: "video", set: { rerender: "current", retime: "slower", voiceSpeed: "natural", paceMiss: "fast" } }], blocker: "source-material" },
    {
      label: "Only when the script is outside its pace word band: the writer rewrites it to the band (duration x target words a second) and it is voiced once",
      directives: [{ kind: "video", set: { regenerate: "script", script: "pauses", minWords: 75, maxWords: 90, wordBand: "pace", voiceSpeed: "natural", revoice: REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND } }],
      blocker: "source-material"
    }
  ]
};
function legibilityResult(input) {
  const meta = input.post.aiMeta || {};
  const f = meta.videoLegibility;
  if (!f || typeof f !== "object") {
    return meta.videoRenderPkg ? missing("Scene legibility not measured (the render stamped no videoLegibility facts).") : null;
  }
  const problem = shortLegibilityProblem(f, MIN_TEXT_PX_AT_1080);
  if (!problem) return null;
  return { pass: false, measured: f.minTextPx != null && f.minTextPx < MIN_TEXT_PX_AT_1080 ? f.minTextPx : f.contentShare, limit: f.minTextPx != null && f.minTextPx < MIN_TEXT_PX_AT_1080 ? MIN_TEXT_PX_AT_1080 : SHORT_MIN_CONTENT_SHARE, reason: `Scene legibility: ${problem}.`, blocker: "source-material" };
}
var sceneReadableCheck = {
  id: "video.scene-readable",
  // v2 (PLAT-932): requireFacts; missing video timing fails "not measured" at approve and publish.
  // v3 (PLAT-876 PR-B QA r4): also fails closed on the render's legibility facts (videoLegibility).
  version: 3,
  requireFacts: true,
  title: `Every scene ${SHORT_MIN_SCENE_SECONDS} s or longer`,
  appliesTo: { kinds: ["video"] },
  run(input) {
    var _a;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na(v.skip) : v.missing ? missing(v.skip) : skip(v.skip);
    const legible = legibilityResult(input);
    if (legible) return legible;
    const s = v.verdict.scene;
    if (!s) return missing("Scene lengths not measured.");
    if (s.ok) return pass();
    return { pass: false, measured: (_a = s.measured) != null ? _a : 0, limit: s.limit, reason: s.reason, blocker: "source-material" };
  },
  howToPass: `No scene of the Short is on screen for less than ${SHORT_MIN_SCENE_SECONDS} seconds, so each one can be read. Every kept scene draws its text at ${MIN_TEXT_PX_AT_1080}px or more on the 1080x1920 frame, and at least ${Math.round(SHORT_MIN_CONTENT_SHARE * 100)}% of the Short is its own content scenes (the renderer records what its legibility guard dropped).`,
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

// src/preflight/seo-checks.ts
var ALL2 = ["post-text", "image", "video"];
var pass2 = (reason = "OK") => ({ pass: true, reason });
function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var URL_RE = /https?:\/\/[^\s<>"']+/g;
var TAG_TOKEN_RE = /(^|[^\p{L}\p{N}_&])([#＃][\p{L}\p{N}_]+)/gu;
function proseOf(text) {
  return String(text || "").replace(URL_RE, " ").replace(TAG_TOKEN_RE, "$1 ");
}
function phraseRegex(phrase, flags = "giu") {
  return new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe(String(phrase).trim()).replace(/\s+/g, "\\s+")}(?![\\p{L}\\p{N}_])`, flags);
}
function countPhrase(text, phrase) {
  if (!String(phrase || "").trim()) return 0;
  return (text.match(phraseRegex(phrase)) || []).length;
}
var BRAND_NAMED_MIN = 1;
var BRAND_NAMED_MAX = 2;
function brandNameCount(post, names) {
  const text = proseOf([post.caption, post.title].filter(Boolean).join("\n"));
  const list = [...new Set(names.map((n) => String(n || "").trim()).filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!list.length) return 0;
  const re = new RegExp(list.map((n) => phraseRegex(n, "giu").source).join("|"), "giu");
  return (text.match(re) || []).length;
}
var PRIMARY_KEYWORD_CHANNELS = ["youtube", "tiktok", "instagram", "facebook"];
var PRIMARY_KEYWORD_WINDOW = 100;
function primaryKeywordsIn(caption, keywords) {
  const head = String(caption || "").trim().slice(0, PRIMARY_KEYWORD_WINDOW);
  return keywords.filter((k) => countPhrase(head, k) > 0);
}
function withStoredPostKeywords(aiMeta, kw) {
  const m = __spreadValues({}, aiMeta || {});
  const post = __spreadValues({}, m.post && typeof m.post === "object" ? m.post : {});
  Object.assign(post, { primaryKeyword: kw.primaryKeyword, secondaryKeywords: kw.secondaryKeywords, keywordSource: kw.keywordSource || "writer", keywordRationale: kw.keywordRationale || "" });
  if (kw.contentType) Object.assign(post, { contentType: kw.contentType, contentTypeSource: "writer" });
  m.post = post;
  return m;
}
function storedPostKeywords(aiMeta) {
  const m = aiMeta || {};
  const post = m.post && typeof m.post === "object" ? m.post : {};
  const src = typeof post.primaryKeyword === "string" && post.primaryKeyword.trim() ? post : m;
  const primary = typeof src.primaryKeyword === "string" ? src.primaryKeyword.trim() : "";
  if (!primary) return null;
  const secondary = Array.isArray(src.secondaryKeywords) ? src.secondaryKeywords.map((k) => String(k || "").trim()).filter(Boolean).slice(0, 3) : [];
  return __spreadValues(__spreadValues(__spreadValues({
    primaryKeyword: primary,
    secondaryKeywords: secondary
  }, typeof src.keywordSource === "string" ? { keywordSource: src.keywordSource } : {}), typeof src.keywordRationale === "string" ? { keywordRationale: src.keywordRationale } : {}), storedContentType(aiMeta) ? { contentType: storedContentType(aiMeta) } : {});
}
function storedContentType(aiMeta) {
  return contentTypeOfMeta(aiMeta);
}
var primaryKeywordCheck = {
  id: "text.primary-keyword",
  // v3 (Rob 12/5 9:48 PM): checks THIS post's researched primaryKeyword (writer), never a brand list.
  // No stored keyword = not measured = fail at approve / publish; the ladder asks the writer to research one.
  version: 3,
  title: "Primary keyword in the first 100 characters",
  appliesTo: { kinds: ALL2, channels: PRIMARY_KEYWORD_CHANNELS },
  run(input) {
    const kw = storedPostKeywords(input.post.aiMeta);
    if (!kw && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No researched keyword yet (checked at Approve)." };
    if (!kw) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: this post has no researched primary keyword (the writer researches one)." };
    if (primaryKeywordsIn(input.post.caption, [kw.primaryKeyword]).length) return pass2();
    return {
      pass: false,
      measured: String(input.post.caption || "").trim().slice(0, PRIMARY_KEYWORD_WINDOW),
      limit: kw.primaryKeyword,
      reason: `The first ${PRIMARY_KEYWORD_WINDOW} characters of the caption do not carry this post's primary keyword ("${kw.primaryKeyword}").`,
      blocker: "source-material"
    };
  },
  howToPass: `The first ${PRIMARY_KEYWORD_WINDOW} characters of the caption or description (not the title) contain this post's primary keyword (researched by the writer from the topic, media, transcript and the brand's niche), word for word, in plain words.`,
  manualFix: "No manual step (Rob 12/7): the writer researches the keyword and rewrites the opening with it, then writes fresh copy around a fresh keyword; after that a system-fix card is filed for the keyword research or the writer and the post reruns once the fix ships.",
  ladder: [
    { label: "Writer researches a primary keyword and rewrites the opening with it", directives: [{ kind: "text", set: { rewrite: "keyword-research" } }], blocker: "missing-generator-option" },
    { label: "Writer researches a fresh keyword and writes fresh copy opening with it", directives: [{ kind: "text", set: { rewrite: "keyword-research-fresh" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var YOUTUBE_DESCRIPTION_MIN_WORDS = 200;
var YOUTUBE_LONG_MIN_TAGS = 10;
var YOUTUBE_LONG_MIN_SECONDS = 60;
var CHAPTER_LINE = /^\s*(\d{1,2}:)?\d{1,2}:\d{2}\s+\S/;
function descriptionWords(text) {
  const prose = String(text || "").split("\n").filter((l) => !CHAPTER_LINE.test(l)).join("\n");
  return proseOf(prose).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}
function hasChapterLines(text) {
  const lines = String(text || "").split("\n").filter((l) => CHAPTER_LINE.test(l));
  return lines.length >= 3 && /^\s*(0:)?0?0:00\s/.test(lines[0]);
}
function videoSecondsOf(input) {
  var _a, _b;
  const t = (_b = (_a = input.facts) == null ? void 0 : _a.videoTiming) == null ? void 0 : _b.durationSec;
  if (typeof t === "number" && Number.isFinite(t) && t > 0) return t;
  const ms = Number((input.post.aiMeta || {}).videoDurationMs);
  return Number.isFinite(ms) && ms > 0 ? ms / 1e3 : null;
}
function storedTags(post) {
  var _a;
  const meta = post.aiMeta || {};
  const raw = (_a = post.tags) != null ? _a : Array.isArray(meta.youtubeTags) ? meta.youtubeTags : Array.isArray(meta.tags) ? meta.tags : null;
  if (!raw || !raw.length) return null;
  return raw.map((t) => String(t || "").trim()).filter(Boolean);
}
var youtubeDescriptionCheck = {
  id: "youtube.description-length",
  // v2 (PLAT-927 D1): unknown length is not measured (fails); the 10-tag minimum fails with no tags stored.
  version: 2,
  title: "Long-form YouTube description, chapters and tags",
  group: "Channel rules",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    if (!String(input.post.videoUrl || "").trim()) return pass2("No video.");
    if (socialPostIsShort(input.post)) return pass2("A Short (exempt).");
    const seconds = videoSecondsOf(input);
    if (seconds === null && input.stage === "draft") return { pass: true, notApplicable: true, reason: "Video length not known yet (checked at Approve)." };
    if (seconds === null) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: the video length is unknown." };
    if (seconds < YOUTUBE_LONG_MIN_SECONDS) return pass2(`Under ${YOUTUBE_LONG_MIN_SECONDS} s.`);
    const words2 = descriptionWords(input.post.caption);
    const problems = [];
    if (words2 < YOUTUBE_DESCRIPTION_MIN_WORDS) problems.push(`the description is ${words2} words, minimum ${YOUTUBE_DESCRIPTION_MIN_WORDS}`);
    if (!hasChapterLines(input.post.caption)) problems.push("the description has no chapter lines (3 or more timestamps from 0:00)");
    const tags = storedTags(input.post);
    if (tags && tags.length < YOUTUBE_LONG_MIN_TAGS || !tags && input.stage !== "draft") problems.push(`${tags ? tags.length : "no"} tags stored, minimum ${YOUTUBE_LONG_MIN_TAGS}`);
    if (!problems.length) return pass2();
    return {
      pass: false,
      measured: `${words2} words${hasChapterLines(input.post.caption) ? ", chapters" : ", no chapters"}${tags ? `, ${tags.length} tags` : ""}`,
      limit: `${YOUTUBE_DESCRIPTION_MIN_WORDS} words, chapters, ${YOUTUBE_LONG_MIN_TAGS} tags`,
      reason: `Long-form YouTube video: ${problems.join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: `A long-form YouTube video (not a Short, ${YOUTUBE_LONG_MIN_SECONDS} s or more) has a description of ${YOUTUBE_DESCRIPTION_MIN_WORDS} words or more with chapter lines (timestamps from 0:00), and ${YOUTUBE_LONG_MIN_TAGS} or more stored tags (none stored fails). Shorts are exempt.`,
  manualFix: "No manual step (Rob 12/7): chapter lines are added in code and the writer expands the description from the script; after that a system-fix card is filed for the description writer and the post reruns once the fix ships.",
  ladder: [
    { label: "Add chapter lines from the video script in code", directives: [{ kind: "text", set: { addChapters: true } }], blocker: "source-material" },
    { label: "Rewrite the description to 200+ words from the script", directives: [{ kind: "text", set: { rewrite: "youtube-description" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};

// src/ai/keywords.ts
init_openai();
var KEYWORD_RESEARCH_SYSTEM = 'You research the search keyword for ONE social post and classify what kind of content it is. Return only JSON {"primaryKeyword":"","secondaryKeywords":[],"rationale":"","contentType":""}. contentType: exactly one of entertainment, story, fast-hook (fun, story or punchy hook content), tutorial, how-to, product-review, ugc-demo (shows how to do or use something), deep-dive, education, finance-health, personal-advice (explains, teaches or advises on a considered topic); judge it from the post and the brand series / topic lines. primaryKeyword: the phrase real people type into YouTube, Google, TikTok or Instagram search to find exactly what THIS post shows; plain words, 2 to 5 words, no brand name, no hashtags, no internal product terms. secondaryKeywords: 0 to 3 related searches. rationale: one sentence, who searches it and why it fits. Use only the brand context and the post. No statistics, no em dashes.';
function keywordResearchUserMessage(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const k = input.kit || {};
  return [
    `BRAND: ${input.brandName}`,
    `POSITIONING: ${((_a = k.positioning) == null ? void 0 : _a.statement) || ""} ${((_b = k.positioning) == null ? void 0 : _b.uvp) || ""}`.trim(),
    `AUDIENCE: ${((_c = k.icp) == null ? void 0 : _c.summary) || ""}`,
    ((_e = (_d = k.icp) == null ? void 0 : _d.pains) == null ? void 0 : _e.length) ? `AUDIENCE PAINS: ${k.icp.pains.slice(0, 5).join("; ")}` : "",
    ((_h = (_g = (_f = k.growth) == null ? void 0 : _f.smm) == null ? void 0 : _g.angles) == null ? void 0 : _h.length) ? `ANGLES: ${k.growth.smm.angles.slice(0, 5).join("; ")}` : "",
    // PLAT-876 S2: the brand's series / topic lines, so the content type is judged in its context.
    ((_k = (_j = (_i = k.growth) == null ? void 0 : _i.seo) == null ? void 0 : _j.pillars) == null ? void 0 : _k.length) ? `SERIES / TOPICS: ${k.growth.seo.pillars.map((p) => String((p == null ? void 0 : p.name) || "").trim()).filter(Boolean).slice(0, 8).join("; ")}` : "",
    input.network ? `CHANNEL: ${input.network}` : "",
    input.topic ? `POST TOPIC: ${input.topic}` : "",
    input.title ? `TITLE: ${input.title}` : "",
    input.caption ? `CAPTION: ${input.caption.slice(0, 2e3)}` : "",
    input.transcript ? `TRANSCRIPT: ${input.transcript.slice(0, 3e3)}` : "",
    input.mediaDescription ? `MEDIA SHOWS: ${input.mediaDescription.slice(0, 500)}` : ""
  ].filter((l) => l && !/:\s*$/.test(l)).join("\n");
}
function parseKeywordResearch(raw) {
  if (!raw) return null;
  const primary = typeof raw.primaryKeyword === "string" ? raw.primaryKeyword.replace(/^#/, "").trim() : "";
  if (!primary || primary.length > 80) return null;
  const secondary = Array.isArray(raw.secondaryKeywords) ? raw.secondaryKeywords.map((k) => String(k || "").replace(/^#/, "").trim()).filter(Boolean).slice(0, 3) : [];
  const contentType = socialContentTypeOf(raw.contentType);
  return __spreadValues({ primaryKeyword: primary, secondaryKeywords: secondary, keywordSource: "writer", keywordRationale: String(raw.rationale || "").slice(0, 300) }, contentType ? { contentType } : {});
}
async function researchPostKeywords(cfg, input) {
  var _a;
  if (!cfg.openaiKey) return null;
  const raw = await chatJson(cfg, {
    model: ((_a = cfg.textModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini",
    temperature: 0.2,
    messages: [
      { role: "system", content: KEYWORD_RESEARCH_SYSTEM },
      { role: "user", content: keywordResearchUserMessage(input) }
    ]
  }).catch(() => null);
  return parseKeywordResearch(raw);
}
async function rewriteOpeningWithKeyword(cfg, input) {
  var _a;
  if (!cfg.openaiKey) return null;
  const voice = (input.voice || []).map((v) => String(v || "").trim()).filter(Boolean);
  const raw = await chatJson(cfg, {
    model: ((_a = cfg.textModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini",
    temperature: 0.3,
    messages: [
      { role: "system", content: `Rewrite ONLY the first sentence of a ${input.brandName} caption so its first 100 characters contain the keyword word for word, in plain words, and the caption names ${input.brandName} once or twice (not in a hashtag). Keep the rest exactly as it is. No new facts, no em dashes.${voice.length ? ` Voice: ${voice.join(" ")}` : ""} Return only JSON {"caption":""}.` },
      { role: "user", content: `KEYWORD: ${input.keyword}
CAPTION: ${input.caption.slice(0, 2200)}` }
    ]
  }).catch(() => null);
  const caption = typeof (raw == null ? void 0 : raw.caption) === "string" ? raw.caption.trim() : "";
  return caption && caption.slice(0, 100).toLowerCase().includes(input.keyword.toLowerCase()) ? caption : null;
}
function withPostKeywords(aiMeta, kw) {
  return withStoredPostKeywords(aiMeta, kw);
}
function keywordGapFillHooks(cfg, brand) {
  return {
    researchKeyword: (post) => {
      var _a;
      return researchPostKeywords(cfg, {
        brandName: brand.brandName,
        kit: brand.kit,
        network: String(post.channel || ""),
        title: String(post.title || ""),
        caption: String(post.caption || ""),
        topic: typeof ((_a = post.aiMeta) == null ? void 0 : _a.topic) === "string" ? post.aiMeta.topic : void 0,
        transcript: voiceoverScriptOf(post.aiMeta) || void 0
      });
    },
    rewriteOpening: (post, keyword) => rewriteOpeningWithKeyword(cfg, { caption: String(post.caption || ""), keyword, brandName: brand.brandName })
  };
}

// src/geo-hashtags.ts
init_brand_identity();
var TAG_RE = /^#[\p{L}\p{N}_]+$/u;
function normalizeHashtag(raw) {
  const cleaned = String(raw || "").trim().replace(/^#+/, "").replace(/[\s-]+/g, "").replace(/[^\p{L}\p{N}_]/gu, "");
  if (!cleaned) return null;
  const tag = `#${cleaned}`;
  return TAG_RE.test(tag) ? tag : null;
}
var LOCATION_STEMS = [
  "calgary",
  "ashburn",
  "virginia",
  "northernvirginia",
  "nova",
  "alberta",
  "toronto",
  "ottawa",
  "vancouver",
  "montreal",
  "edmonton",
  "texas",
  "florida",
  "california",
  "newyork",
  "nyc",
  "maryland",
  "washington",
  "district"
];
function geoHashtagPolicyForBrand(brandName) {
  const brand = brandName.toLowerCase();
  if (brand.includes("junk") || brand.includes("cfjc") || brand.includes("cash for") || brand.includes("flooring") || brand.includes("fcw")) {
    return { mode: "calgary", allowedStems: ["calgary"] };
  }
  if (brand.includes("pavilion") || brand.includes("business rocket") || brand.includes("businessrocket") || brand.includes("auraflux") || brand === "br" || brand.includes("aura flux")) {
    return { mode: "none", allowedStems: [] };
  }
  return { mode: "open", allowedStems: [] };
}
function isLocationHashtag(tag) {
  const original = String(tag || "").replace(/^#/, "");
  const raw = original.toLowerCase();
  if (!raw) return false;
  if (LOCATION_STEMS.some((stem) => raw.includes(stem))) return true;
  if (original.length >= 5 && /[A-Za-z]{3,}(VA|AB|ON|BC|TX|FL|CA|NY|MD|DC|NC|SC|GA|IL|OH|PA|NJ|WA|OR|AZ|CO|NV)$/.test(original)) {
    return true;
  }
  return false;
}
function serviceAreaStems(serviceArea) {
  const words2 = String(serviceArea || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 3);
  const joined = words2.join("");
  return [...words2, ...joined ? [joined] : []];
}
function applyGeoHashtagPolicy(tags, opts) {
  const net = (opts.network || "").toLowerCase();
  if (net.includes("google")) return [];
  const policy = geoHashtagPolicyForBrand(opts.brandName);
  const localOk = Boolean(opts.local) && Boolean(String(opts.serviceArea || "").trim());
  const localStems = localOk ? serviceAreaStems(opts.serviceArea) : [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of tags) {
    const tag = normalizeHashtag(raw);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    if (isLocationHashtag(tag)) {
      if (policy.mode === "open") {
      } else if (policy.mode === "calgary") {
        const body = tag.replace(/^#/, "").toLowerCase();
        if (!policy.allowedStems.some((stem) => body.includes(stem))) continue;
      } else if (policy.mode === "none") {
        if (!localOk) continue;
        const body = tag.replace(/^#/, "").toLowerCase();
        if (!localStems.some((stem) => body.includes(stem))) continue;
      }
    }
    seen.add(key);
    out.push(tag);
  }
  return out;
}
function applyGeoHashtagsToCaption(text, opts) {
  if (isGbpChannel(opts.network)) return { text: stripGbpHashtags(String(text || ""), "google_business"), hashtags: [] };
  const sourceTags = opts.hashtags && opts.hashtags.length ? opts.hashtags : Array.from(String(text || "").match(/#[\p{L}\p{N}_]+/gu) || []);
  const hashtags = applyGeoHashtagPolicy(sourceTags, opts);
  const keep = new Set(hashtags.map((t) => t.toLowerCase()));
  let next = String(text || "").replace(/#[\p{L}\p{N}_]+/gu, (tag) => keep.has(tag.toLowerCase()) ? tag : "");
  next = next.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
  if (hashtags.length && !/#[\p{L}\p{N}_]/u.test(next)) {
    next = `${next}

${hashtags.join(" ")}`.trim();
  }
  return { text: next, hashtags };
}
function isGbpChannel(channel) {
  return String(channel || "").toLowerCase().includes("google");
}
var URL_TOKEN = /\bhttps?:\/\/[^\s<>"]+|\bwww\.[^\s<>"]+/giu;
function outsideUrls(text, fn) {
  var _a;
  let out = "";
  let at = 0;
  for (const m of text.matchAll(URL_TOKEN)) {
    out += fn(text.slice(at, m.index)) + m[0];
    at = ((_a = m.index) != null ? _a : 0) + m[0].length;
  }
  return out + fn(text.slice(at));
}
var GBP_HASHTAG = new RegExp("(?<![\\p{L}\\p{N}_&])[#\uFF03](?=[\\p{L}\\p{N}_]*\\p{L})[\\p{L}\\p{N}_]+", "gu");
function stripGbpHashtags(text, channel) {
  const src = String(text != null ? text : "");
  if (!isGbpChannel(channel)) return src;
  return outsideUrls(src, (part) => part.replace(GBP_HASHTAG, "")).replace(/\(\s*\)/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
}
function brandNameForGeoPolicy(workspaceOrBrand) {
  const id = workspaceOrBrand.toLowerCase();
  if (id === "br") return brandDisplayName("businessrocket");
  const product = brandProductOf(id);
  if (product && product !== "rcg") return brandDisplayName(product);
  if (id.includes("flooring") || id === "fcw") return "Flooring Clearance Warehouse";
  if (id.includes("junk") || id === "cfjc" || id.includes("cashforjunk") || id.includes("cash for")) {
    return "Cash for Junk Cars Calgary";
  }
  return workspaceOrBrand;
}

// src/ai/hashtags.ts
init_openai();
var TAG_RE2 = /^#[\p{L}\p{N}_]+$/u;
function normalizeHashtag2(raw) {
  const cleaned = String(raw || "").trim().replace(/^#+/, "").replace(/[\s-]+/g, "").replace(/[^\p{L}\p{N}_]/gu, "");
  if (!cleaned) return null;
  const tag = `#${cleaned}`;
  return TAG_RE2.test(tag) ? tag : null;
}
function detectHashtagPlatform(network) {
  const n = String(network || "").trim().toLowerCase();
  if (n.includes("instagram")) return "instagram";
  if (n.includes("tiktok")) return "tiktok";
  if (n.includes("linkedin")) return "linkedin";
  if (n.includes("youtube")) return "youtube";
  if (n.includes("google")) return "google_business";
  if (n.includes("facebook") || n === "meta") return "facebook";
  return "other";
}
function hashtagPolicyForPlatform(platform) {
  switch (platform) {
    case "instagram":
      return {
        platform,
        count: { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX },
        brief: "Instagram: prefer searchable niche community tags this audience follows, plus at most one broader discovery tag. Avoid banned or spammy stacks. No emoji tags."
      };
    case "tiktok":
      return {
        platform,
        count: { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX },
        brief: "TikTok: short discovery tags people actually search, mix 1 to 2 niche trade tags with 1 to 2 broader watch-intent tags. Prefer tags that fit the spoken hook, not random viral junk."
      };
    case "linkedin":
      return {
        platform,
        count: { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX },
        brief: "LinkedIn: professional industry and role tags only. Prefer B2B / trade / ops terms this ICP follows. No slang spam, no irrelevant lifestyle tags."
      };
    case "facebook":
      return {
        platform,
        // PLAT-932: Facebook takes 1 to 3 (SOCIAL_HASHTAG_LIMITS), never an Instagram-size stack.
        count: __spreadValues({}, socialHashtagLimits("facebook")),
        brief: "Facebook / Meta Page: light use. Prefer service niche tags tied to the offer. Skip long Instagram-style stacks. Do not invent city, state, or region location tags unless the brand policy allows them."
      };
    case "youtube":
      return {
        platform,
        count: { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX },
        brief: "YouTube: searchable topic tags that match the video title intent (what a viewer would type). Prefer specific over vague (#SmallBusiness alone is weak)."
      };
    case "google_business":
      return {
        platform,
        count: { min: 0, max: 0 },
        brief: "Google Business Profile: captions carry no hashtags. Return an empty hashtag list. No TikTok-style discovery spam."
      };
    default:
      return {
        platform,
        count: { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX },
        brief: "Mix niche tags for this audience with at most one broad tag. Relative to the topic only."
      };
  }
}
function kitSeeds(kit, topic, brandName) {
  var _a, _b, _c, _d, _e, _f;
  const bits = [
    topic,
    brandName,
    ((_a = kit.icp) == null ? void 0 : _a.summary) || "",
    ...(((_b = kit.icp) == null ? void 0 : _b.pains) || []).slice(0, 4),
    ...(((_d = (_c = kit.growth) == null ? void 0 : _c.smm) == null ? void 0 : _d.angles) || []).slice(0, 4),
    ...(((_e = kit.tokens) == null ? void 0 : _e.toneKeywords) || []).slice(0, 4),
    ((_f = kit.positioning) == null ? void 0 : _f.uvp) || ""
  ];
  return bits.map((b) => String(b || "").trim()).filter(Boolean);
}
function fallbackCandidates(seeds, platform) {
  if (platform === "google_business") return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const push = (raw) => {
    const tag = normalizeHashtag2(raw);
    if (!tag) return;
    const key = tag.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(tag);
  };
  for (const seed of seeds) {
    const words2 = seed.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 4 && w.length <= 24);
    for (const w of words2.slice(0, 3)) push(w);
    if (words2.length >= 2) push(words2.slice(0, 2).join(""));
  }
  if (platform === "linkedin") {
    push("B2B");
    push("Operations");
  }
  if (platform === "tiktok" || platform === "instagram") {
    push("SmallBusiness");
    push("Trades");
  }
  return out.slice(0, 12);
}
async function researchSocialHashtags(cfg, input) {
  var _a, _b, _c, _d, _e, _f;
  const platform = detectHashtagPlatform(input.network);
  const policy = hashtagPolicyForPlatform(platform);
  const geo = geoHashtagPolicyForBrand(input.brandName);
  const seeds = kitSeeds(input.kit, input.topic, input.brandName);
  const model = ((_a = cfg.textModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini";
  const fallback = applyGeoHashtagPolicy(fallbackCandidates(seeds, platform), {
    brandName: input.brandName,
    network: input.network
  });
  if (!cfg.openaiKey) {
    const selected2 = fallback.slice(0, policy.count.max);
    while (selected2.length < policy.count.min && fallback[selected2.length]) {
      selected2.push(fallback[selected2.length]);
    }
    return { platform, candidates: fallback, selected: selected2.slice(0, policy.count.max), model: "fallback" };
  }
  const raw = await chatJson(cfg, {
    model,
    temperature: 0.3,
    messages: [
      {
        role: "system",
        content: [
          "You research hashtags for one social post on one platform.",
          'Return only JSON: {"hashtags":["#TagOne","#TagTwo",...],"notes":"one sentence why these fit"}.',
          `Return 8 to 12 ranked candidates. Best first. Final posts will use ${policy.count.min} to ${policy.count.max}.`,
          policy.brief,
          geo.mode === "none" ? "Never generate city, state, region, or metro location hashtags (no #NorthernVirginia, #TradeContractorsVA, #Calgary, #NoVA, or similar). National brand: niche and topic tags only." : geo.mode === "calgary" ? "Location tags may use Calgary only (e.g. #Calgary, #CalgaryHomes). Do not invent other cities or states." : "Prefer niche tags; only add a location tag when the offer is clearly local.",
          "Ground every tag in the brand audience, pains, social angles, and THIS topic. No invented brand claims.",
          "Each tag: # then letters/numbers/underscore only. No spaces. No URLs. No emojis.",
          "Do not invent trending challenges that are unrelated to the topic."
        ].join("\n")
      },
      {
        role: "user",
        content: [
          `PLATFORM: ${platform}`,
          `NETWORK LABEL: ${input.network || platform}`,
          `BRAND: ${input.brandName}`,
          `TOPIC: ${input.topic}`,
          `AUDIENCE: ${((_b = input.kit.icp) == null ? void 0 : _b.summary) || ""}`,
          `PAINS: ${(((_c = input.kit.icp) == null ? void 0 : _c.pains) || []).slice(0, 5).join("; ")}`,
          `SOCIAL ANGLES: ${(((_e = (_d = input.kit.growth) == null ? void 0 : _d.smm) == null ? void 0 : _e.angles) || []).slice(0, 5).join("; ")}`,
          `TONE KEYWORDS: ${(((_f = input.kit.tokens) == null ? void 0 : _f.toneKeywords) || []).slice(0, 6).join(", ")}`,
          `SEED PHRASES:
${seeds.slice(0, 12).join("\n")}`
        ].join("\n")
      }
    ]
  });
  const fromModel = Array.isArray(raw == null ? void 0 : raw.hashtags) ? raw.hashtags.map((t) => normalizeHashtag2(String(t))).filter((t) => Boolean(t)) : [];
  const candidates = [];
  const seen = /* @__PURE__ */ new Set();
  for (const tag of applyGeoHashtagPolicy([...fromModel, ...fallback], {
    brandName: input.brandName,
    network: input.network
  })) {
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    candidates.push(tag);
    if (candidates.length >= 12) break;
  }
  const selected = candidates.slice(0, policy.count.max);
  while (selected.length < policy.count.min) {
    const next = fallback.find((t) => !selected.some((s) => s.toLowerCase() === t.toLowerCase()));
    if (!next) break;
    selected.push(next);
  }
  return {
    platform,
    candidates,
    selected: applyGeoHashtagPolicy(
      selected.slice(0, Math.max(policy.count.min, Math.min(policy.count.max, selected.length))),
      { brandName: input.brandName, network: input.network }
    ),
    model: fromModel.length ? model : "fallback"
  };
}
function lockedHashtagsForBrand(_brandName, network) {
  if ((network || "").toLowerCase().includes("google")) return [];
  return null;
}
function dropBlockedHashtags(tags, brandName, network) {
  const brand = brandName.toLowerCase();
  const flooring = brand.includes("flooring") || brand.includes("fcw");
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const tag of tags) {
    if (flooring && tag.toLowerCase() === "#interiordesign") continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(tag);
  }
  return applyGeoHashtagPolicy(out, { brandName, network });
}
function ensurePhraseInFirstSentence(text, phrases, fallback, max) {
  const raw = text.trim();
  if (!raw) return max ? fallback.slice(0, max) : fallback;
  const end = raw.search(/[.!?]/);
  const first = (end === -1 ? raw : raw.slice(0, end)).toLowerCase();
  if (phrases.some((phrase) => first.includes(phrase.toLowerCase()))) return max ? raw.slice(0, max) : raw;
  const insert = `, ${fallback}`;
  const tail = end === -1 ? "." : raw.slice(end);
  const head = (end === -1 ? raw : raw.slice(0, end)).trim();
  let out = `${head}${insert}${tail}`;
  if (max && out.length > max) {
    const keep = Math.max(0, max - insert.length - tail.length);
    out = `${head.slice(0, keep).trim()}${insert}${tail}`;
  }
  return out;
}
function applyResearchedHashtags(written, researched) {
  const allowed = new Set(researched.candidates.map((t) => t.toLowerCase()));
  const fromWriter = (written || []).map((t) => normalizeHashtag2(t)).filter((t) => t != null && allowed.has(t.toLowerCase()));
  const dedup = [];
  const seen = /* @__PURE__ */ new Set();
  for (const tag of [...fromWriter, ...researched.selected]) {
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    dedup.push(tag);
  }
  const range = researched.platform === "other" ? { min: SOCIAL_HASHTAGS_MIN, max: SOCIAL_HASHTAGS_MAX } : socialHashtagLimits(researched.platform);
  const max = range.max;
  const min = range.min;
  const out = dedup.slice(0, max);
  if (out.length >= min) return out;
  for (const tag of researched.candidates) {
    if (out.length >= min) break;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(tag);
  }
  return out.slice(0, max);
}

// src/ai/writer.ts
init_openai();
init_dist();

// src/video/cta.ts
function ensureVoiceoverEndsWithCta(voiceover, ctaOverlay) {
  const vo = (voiceover || "").replace(/\s+/g, " ").trim();
  const cta = (ctaOverlay || "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
  if (!cta) return vo;
  if (!vo) return `${cta}!`;
  const ctaNorm = cta.toLowerCase();
  const tail = vo.slice(-Math.max(cta.length + 24, 72)).toLowerCase();
  if (tail.includes(ctaNorm) || /\bbook (your |a )?(free )?demo\b/i.test(vo.slice(-80))) {
    return /[.!?]$/.test(vo) ? vo : `${vo}!`;
  }
  const base = /[.!?]$/.test(vo) ? vo.replace(/[.!]+$/, "") : vo;
  return `${base}. ${cta}!`;
}

// src/ai/broll-topics.ts
var BROLL_TOPICS = [
  {
    id: "field_jobs",
    portalRoute: "/jobs",
    keywords: /field\s*jobs?|\bjobs?\b|jobsite|job\s*wizard|dispatch|work\s*order|crew/i,
    assetHints: ["jobs", "dispatch", "job wizard", "visits", "field"]
  },
  {
    id: "quotes",
    portalRoute: "/staff?view=estimates",
    keywords: /\bquotes?\b|estimates?|\bbids?\b|proposal/i,
    assetHints: ["estimates", "quotes", "invoices", "pipeline"]
  },
  {
    id: "follow_up",
    portalRoute: "/staff?view=messages",
    keywords: /follow[-\s]?up|follow\s+up|inbox|messages?|reminders?/i,
    assetHints: ["messages", "inbox", "follow"]
  },
  {
    id: "static_site",
    portalRoute: "/",
    keywords: /static\s*site|marketing\s*site|homepage|web\s*site|\bwebsite\b|site\s*page|public\s+site/i,
    assetHints: ["marketing", "homepage", "website", "site page", "services", "contact"]
  },
  {
    id: "workspaces",
    portalRoute: "/staff",
    keywords: /workspaces?|staff\s*home|client\s*staff|dashboard/i,
    assetHints: ["staff home", "client staff", "workspace", "brand staff"]
  },
  {
    id: "social_queue",
    portalRoute: "/staff/social/queue",
    keywords: /social\s*queue|fill\s*open\s*slots|\bqueue\b/i,
    assetHints: ["social", "queue", "approve"]
  },
  {
    id: "calendar",
    portalRoute: "/staff/social/calendar",
    keywords: /\bcalendar\b|\bschedule\b/i,
    assetHints: ["calendar", "schedule"]
  },
  {
    id: "analytics",
    portalRoute: "/staff/social/analytics",
    keywords: /\banalytics\b|scorecard|\bmetrics\b/i,
    assetHints: ["analytics", "metrics"]
  },
  {
    id: "outbound",
    portalRoute: "/staff/outbound",
    keywords: /\boutbound\b|\bprospect/i,
    assetHints: ["outbound", "prospect"]
  },
  {
    id: "seo",
    portalRoute: "/staff/seo",
    keywords: /\bseo\b|site\s*audit/i,
    assetHints: ["seo", "search", "rankings"]
  }
];
var STAFF_DESK_IDS = ["social_queue", "calendar", "analytics", "outbound", "seo"];
function selectBrollTopics(text) {
  const hay = String(text || "");
  return BROLL_TOPICS.filter((topic) => topic.keywords.test(hay));
}
function portalRoutesForCaption(text) {
  return selectBrollTopics(text).map((topic) => topic.portalRoute).filter((route) => Boolean(route));
}
function captionAllowsStaffDeskPortal(text) {
  return selectBrollTopics(text).some((topic) => STAFF_DESK_IDS.includes(topic.id) || topic.id === "workspaces");
}
function scoreAssetForTopics(asset, topics) {
  if (!topics.length) return 0;
  const hay = `${asset.alt || ""} ${(asset.keywords || []).join(" ")} ${asset.url || ""} ${asset.portalRoute || ""} ${asset.filePath || ""}`.toLowerCase();
  let score = 0;
  for (const topic of topics) {
    for (const hint of topic.assetHints) {
      if (hay.includes(hint.toLowerCase())) score += 10;
    }
    if (topic.portalRoute && (asset.portalRoute === topic.portalRoute || hay.includes(topic.portalRoute.toLowerCase()))) {
      score += 20;
    }
  }
  return score;
}
function pickAssetsForTopics(assets, text) {
  const topics = selectBrollTopics(text);
  if (!topics.length || !assets.length) return [];
  return assets.map((asset, index) => ({ asset, index, score: scoreAssetForTopics(asset, topics) })).filter((row) => row.score > 0).sort((a, b) => b.score - a.score || a.index - b.index).map((row) => row.asset);
}
function featureHintsFromDraft(input) {
  return [
    input.hook,
    input.body,
    input.caption,
    input.title,
    input.voiceover,
    input.hookVisual,
    input.bodyVisual,
    input.overlayText
  ].map((value) => String(value || "").trim()).filter(Boolean);
}

// src/ai/beat-sheet.ts
var SHORTS_ROTATION = [
  "canva_asset",
  "portal_clip",
  "ai_gallery",
  "site_ui",
  "portal_clip",
  "canva_asset",
  "ai_gallery",
  "portal_clip",
  "site_ui",
  "canva_asset"
];
var PORTAL_ROUTES = [
  "/staff/social/queue",
  "/staff/social/calendar",
  "/staff/social/analytics",
  "/staff/outbound",
  "/staff/seo"
];
var TRANSITIONS = ["fade", "smoothleft", "wiperight", "slideup", "fade"];
function motionFor(source, index) {
  if (source === "portal_clip") return "static-ui";
  if (index % 3 === 0) return "zoom-in";
  if (index % 3 === 1) return "pan-left";
  return "zoom-in";
}
var FEATURE_PORTAL_HINTS = [
  // Pavilion / BR Staff + AuraFlux app surfaces (portalRoutes override when branded).
  { re: /job\s*wizard|new\s*job|create\s*job|\bjobs\b/i, route: "/jobs" },
  { re: /social\s*queue|fill\s*open\s*slots|queue/i, route: "/staff/social/queue" },
  { re: /calendar|schedule/i, route: "/staff/social/calendar" },
  { re: /analytics|scorecard|metrics/i, route: "/staff/social/analytics" },
  { re: /outbound|prospect/i, route: "/staff/outbound" },
  { re: /\bseo\b|site\s*audit/i, route: "/staff/seo" },
  { re: /peaks|channels|publish|member\s*portal|\bhome\b/i, route: "/home" }
];
var ALL_SOURCES = [
  "canva_asset",
  "portal_clip",
  "ai_gallery",
  "site_ui"
];
function nextDistinctSource(avoid, opts) {
  var _a;
  const allowPortal = (opts == null ? void 0 : opts.allowPortalClips) !== false;
  const base = ((_a = opts == null ? void 0 : opts.prefer) == null ? void 0 : _a.length) ? opts.prefer : ALL_SOURCES;
  const pool = base.filter((s) => {
    if (s === avoid) return false;
    if (!allowPortal && s === "portal_clip") return false;
    return true;
  });
  return pool[0] || (avoid === "canva_asset" ? "ai_gallery" : "canva_asset");
}
function buildDefaultBeatSheet(input = {}) {
  var _a, _b, _c;
  const aspect = input.aspectRatio || "9:16";
  const isShorts = aspect !== "16:9";
  const allowPortal = input.allowPortalClips !== false;
  let count = (_a = input.sceneCount) != null ? _a : 10;
  if (isShorts) {
    count = Math.min(
      SOCIAL_VIDEO_SHORTS_SCENE_MAX,
      Math.max(SOCIAL_VIDEO_SHORTS_SCENE_MIN, count)
    );
  } else {
    count = Math.min(12, Math.max(6, count));
  }
  const duration = isShorts ? 3.2 : 6;
  const hintTextEarly = (input.featureHints || []).join(" ");
  const topicRoutes = portalRoutesForCaption(hintTextEarly);
  const useStaffDeskPortal = allowPortal && captionAllowsStaffDeskPortal(hintTextEarly);
  const routes = ((_b = input.portalRoutes) == null ? void 0 : _b.length) ? input.portalRoutes : useStaffDeskPortal ? [...PORTAL_ROUTES] : topicRoutes;
  const assets = input.assetIds || [];
  let assetCursor = 0;
  let portalCursor = 0;
  const hookWords = (input.hookOverlay || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean).slice(0, 6);
  const ctaWords = (input.offerCta || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean).slice(0, 8);
  const hintText = (input.featureHints || []).join(" ");
  const featureRoutes = FEATURE_PORTAL_HINTS.filter((h2) => h2.re.test(hintText)).map((h2) => h2.route);
  const preferPortalProof = useStaffDeskPortal && featureRoutes.length > 0;
  const scenes = [];
  for (let i = 0; i < count; i++) {
    let source = SHORTS_ROTATION[i % SHORTS_ROTATION.length];
    if (preferPortalProof && i >= 1 && i <= 3) {
      source = "portal_clip";
    }
    if ((!allowPortal || !useStaffDeskPortal) && source === "portal_clip") {
      source = nextDistinctSource((_c = scenes[i - 1]) == null ? void 0 : _c.source, {
        allowPortalClips: false,
        prefer: ["site_ui", "canva_asset", "ai_gallery"]
      });
    }
    if (i === count - 1) {
      source = "canva_asset";
      if (i > 0 && scenes[i - 1].source === "canva_asset") {
        source = "site_ui";
      }
    } else if (i > 0 && scenes[i - 1].source === source) {
      source = nextDistinctSource(scenes[i - 1].source, { allowPortalClips: useStaffDeskPortal });
    }
    const scene = {
      duration,
      source,
      cameraMotion: motionFor(source, i),
      transitionIn: i === 0 ? "fade" : TRANSITIONS[i % TRANSITIONS.length]
    };
    if (i === 0 && hookWords.length) scene.captionHighlightWords = hookWords;
    if (i === count - 1 && ctaWords.length) scene.captionHighlightWords = ctaWords;
    if (source === "portal_clip") {
      const featureRoute = featureRoutes[portalCursor % Math.max(1, featureRoutes.length)];
      scene.portalRoute = featureRoutes.length > 0 ? featureRoute : routes.length ? routes[portalCursor % routes.length] : void 0;
      portalCursor += 1;
    } else if (assets.length) {
      scene.assetId = assets[assetCursor % assets.length];
      assetCursor += 1;
    } else {
      scene.assetId = `pending-${source}-${i}`;
    }
    scenes.push(scene);
  }
  return { scenes };
}
function ensureStoryboardBeats(storyboard, aspectRatio, opts) {
  var _a, _b, _c, _d;
  const existing = (_c = (_b = (_a = storyboard.beats) == null ? void 0 : _a.scenes) == null ? void 0 : _b.length) != null ? _c : 0;
  if (existing >= SOCIAL_VIDEO_SHORTS_SCENE_MIN) return storyboard;
  const hints = ((_d = opts == null ? void 0 : opts.featureHints) == null ? void 0 : _d.length) ? opts.featureHints : [storyboard.voiceover || "", storyboard.bodyVisual || "", storyboard.hookVisual || ""].filter(
    Boolean
  );
  return __spreadProps(__spreadValues({}, storyboard), {
    beats: buildDefaultBeatSheet({
      aspectRatio,
      allowPortalClips: opts == null ? void 0 : opts.allowPortalClips,
      offerCta: opts == null ? void 0 : opts.offerCta,
      hookOverlay: opts == null ? void 0 : opts.hookOverlay,
      assetIds: opts == null ? void 0 : opts.assetIds,
      portalRoutes: opts == null ? void 0 : opts.portalRoutes,
      featureHints: hints
    })
  });
}
function synthesizeBeatSheetForLegacyStoryboard(storyboard, opts) {
  var _a, _b;
  if (!(opts == null ? void 0 : opts.force) && ((_a = storyboard.beats) == null ? void 0 : _a.scenes) && storyboard.beats.scenes.length >= 8) {
    return storyboard.beats;
  }
  return buildDefaultBeatSheet({
    aspectRatio: (opts == null ? void 0 : opts.aspectRatio) || "9:16",
    sceneCount: (_b = opts == null ? void 0 : opts.sceneCount) != null ? _b : 10,
    allowPortalClips: opts == null ? void 0 : opts.allowPortalClips,
    offerCta: opts == null ? void 0 : opts.offerCta,
    hookOverlay: opts == null ? void 0 : opts.hookOverlay,
    assetIds: opts == null ? void 0 : opts.assetIds,
    portalRoutes: opts == null ? void 0 : opts.portalRoutes,
    featureHints: (opts == null ? void 0 : opts.featureHints) || [storyboard.voiceover || "", storyboard.bodyVisual || "", storyboard.hookVisual || ""].filter(
      Boolean
    )
  });
}

// src/ai/writer.ts
var SHAPE_BASE = `{"hook":"","body":"","cta":"","link":"","visual":{"type":"image","aspectRatio":"1:1","concept":"","overlayText":"","imagePrompt":"","videoPrompt":"","storyboard":{"hookVisual":"","bodyVisual":"","captions":"","voiceover":"","beats":{"scenes":[{"duration":3.2,"source":"canva_asset","assetId":"","cameraMotion":"zoom-in","transitionIn":"fade"}]}}},"hashtags":["#a","#b","#c"]}`;
var SHAPE_NO_TAGS = SHAPE_BASE.replace('["#a","#b","#c"]', "[]");
function isLinkedInNarrativeNetwork(network) {
  return (network || "").toLowerCase().includes("linkedin");
}
function buildSocialWriterSystemPrompt(network, mediaKind, videoForm, researched, brandName, promptBlock, contentType) {
  return systemPrompt(network, mediaKind, videoForm, researched, brandName, contentType) + generationPromptSuffix(promptBlock ? { promptBlock } : void 0);
}
function voiceoverWordTargetLine(form, contentType) {
  const t = scriptWordTarget({ form, contentType });
  const secs = form === "short" ? SHORT_TARGET_SECONDS : LONG_TARGET_SECONDS;
  return `storyboard.voiceover: ${t.min} to ${t.max} words (count them; aim ~${t.aim}): ${secs.min} to ${secs.max} seconds of speech x ${t.targetWps} words a second, the middle of the ${t.band.min} to ${t.band.max} pace band (${t.band.source}).`;
}
function generationPromptSuffix(generation) {
  var _a;
  const block = (_a = generation == null ? void 0 : generation.promptBlock) == null ? void 0 : _a.trim();
  return block ? `

Brand kit and direction for this post (follow it within the rules above):
${block.slice(0, 4e3)}` : "";
}
function linkedInNarrativeCopyLines() {
  return [
    "You are a senior B2B LinkedIn ghostwriter. Write a deep narrative post, not a short promo blurb.",
    'hook: under 120 characters. High contrast, counter-intuitive, or provocative first line that forces See more. Never "Excited to share", "Thrilled to announce", or a generic greeting.',
    [
      "body: 350 to 500 words (aim ~400). Stay under 2400 characters so hook + cta + hashtags fit LinkedIn's 3000 character caption.",
      "Structure the body as a narrative arc with short paragraphs (1 to 3 sentences) and generous line breaks for mobile:",
      "1) Human story and agitation: a specific person or team facing an acute problem today. Exact friction, emotion, wasted hours, or lost revenue. About 70% of the body stays on pain before the product.",
      "2) Tipping point: challenge conventional wisdom or a common industry bad habit. State the insight that reframes the problem.",
      "3) Solution and proof: how BRAND helps, with tangible before vs after relief. Say the brand name once. Use only facts from the brand context. No invented stats, prices, results, or guarantees.",
      "4) Closing lesson: one broader industry or mindset takeaway, then one open-ended question that invites comments (debate welcome). The question belongs in the body, not in cta.",
      "At most one subtle \u2022 list of 2 to 4 takeaways. No bullet dumps. 0 to 2 emojis total. No corporate jargon (synergy, leverage, game-changer, seamless solutions, empower)."
    ].join(" "),
    'cta: one direct command with a strong verb (Book, Get, Claim, Start, Save, Comment) naming what they get on the linked page. Never put the engagement question in cta. Never "learn more", "discover", "explore", or "visit our site". Do not put the URL in the cta.'
  ];
}
function hashtagRange(researched) {
  if (!researched || researched.platform === "other") return "3 to 5";
  const r = socialHashtagLimits(researched.platform);
  return `${r.min} to ${r.max}`;
}
function hashtagInstruction(researched) {
  var _a;
  if ((researched == null ? void 0 : researched.model) === "locked" && researched.selected.length === 0) {
    return "hashtags: return an empty array. Do not put a # tag in the hook, body, or cta.";
  }
  if ((researched == null ? void 0 : researched.model) === "locked" && researched.candidates.length) {
    return `hashtags: use exactly these tags, in this order, and no others: ${researched.candidates.join(" ")}.`;
  }
  if ((_a = researched == null ? void 0 : researched.candidates) == null ? void 0 : _a.length) {
    return [
      `hashtags: pick ${hashtagRange(researched)} tags ONLY from RESEARCHED HASHTAGS below, best first, no spaces.`,
      "Do not invent new hashtags. Do not copy tags that are not on that list."
    ].join(" ");
  }
  return `hashtags: ${hashtagRange(researched)}, mix niche and broad, no spaces. Prefer tags researched for this platform and topic.`;
}
function leadPhraseLine(network, brandName) {
  const n = network.toLowerCase();
  const brand = (brandName || "").toLowerCase();
  if (!n.includes("google")) return "";
  if (brand.includes("pavilion")) {
    return 'The first sentence must include the exact words "PTO software" or "PTA membership".';
  }
  if (brand.includes("junk") || brand.includes("cfjc") || brand.includes("cash for")) {
    return 'The first sentence must include the exact words "cash for junk cars" or "scrap car removal".';
  }
  return "";
}
function systemPrompt(network, mediaKind, videoForm, researched, brandName, contentType) {
  const n = network.toLowerCase();
  const wantVideo = mediaKind === "video" || n.includes("youtube") || n.includes("tiktok");
  const longForm = wantVideo && videoForm === "long";
  const linkedInNarrative = isLinkedInNarrativeNetwork(network) && !wantVideo;
  const gbp = n.includes("google");
  const shape = gbp ? SHAPE_NO_TAGS : SHAPE_BASE;
  const tagsLine = gbp ? "hashtags: return an empty array. Google Business Profile posts never use hashtags. Do not put a # tag in the hook, body, or cta." : hashtagInstruction(researched);
  const leadLine = leadPhraseLine(network, brandName);
  const flooringLine = (brandName || "").toLowerCase().includes("flooring") ? "Never use the hashtag #InteriorDesign. Do not repeat a hashtag." : "";
  const aspectHint = wantVideo ? longForm ? "aspectRatio must be 16:9 for YouTube long-form." : "aspectRatio must be 9:16 (cover frame for short video)." : n.includes("instagram") ? "aspectRatio must be 4:5 for Instagram feed." : n.includes("linkedin") ? "aspectRatio must be 1:1 for LinkedIn feed." : "aspectRatio must be 1:1 for this feed.";
  const lengthHint = n.includes("instagram") ? "body: 40 to 70 words, Instagram-native, under 2200 characters total with hashtags." : linkedInNarrative ? "" : n.includes("google") ? "body: 30 to 60 words, plain local-business tone, under 1500 characters." : 'body: 40 to 90 words in short paragraphs or 2 to 4 bullets starting with "\u2022 ".';
  const visualTypeHint = wantVideo ? `visual.type must be video. ${aspectHint}` : `visual.type: image or carousel for feed posts. ${aspectHint}`;
  const videoStoryboard = longForm ? [
    "Fill videoPrompt plus storyboard for a 16:9 YouTube long-form cut (~60 to 90 seconds of speech).",
    `${voiceoverWordTargetLine("long", contentType)} Spoken aloud. Structure: Hook \u2192 Problem \u2192 How the BRAND helps (say BRAND once) \u2192 concrete proof or walkthrough beats \u2192 spoken CTA as the final sentence with a strong verb. Use contractions and plain talk. No invented stats. Never stop under 140 words.`,
    "storyboard.captions: 10 to 20 words for on-screen lower third. Punchy, not the full voiceover.",
    "storyboard.hookVisual: photoreal prompt for the opening. Single scene only, no split collage. Prefer no devices, or closed lids / screens turned away from the camera. Never a blank glowing monitor face-on. --ar 16:9",
    "storyboard.bodyVisual: photoreal prompt for the middle. Win or product beat. Single scene, no floating UI. --ar 16:9",
    "storyboard.beats: optional multi-scene beat sheet. Prefer omitting beats so Staff Generate video fills an alternating canva_asset \u2192 portal_clip \u2192 ai_gallery \u2192 site_ui sheet. Never invent paid B-roll APIs.",
    "Staff Generate video builds the mp4 locally (edge-tts + FFmpeg compositor), saves it to Library, then Approve. Never ask Staff to paste an outside video URL."
  ].join(" ") : [
    "Fill videoPrompt plus storyboard for a 9:16 Shorts/Reels cut (30 to 45 seconds of speech at a natural, unhurried pace; never a rushed 12 to 15 second cut).",
    `${voiceoverWordTargetLine("short", contentType)} Spoken aloud at natural speed. Never under ${SHORT_SCRIPT_WORDS.min} words and never over ${SHORT_SCRIPT_WORDS.max}: the voice is never sped up to fit. Structure: Hook = one short STATEMENT of what the viewer gets (never a question; PLAT-923a) \u2192 Problem and its consequence (1 or 2 sentences; a pain question is fine here) \u2192 Solution that says the BRAND name once (copy BRAND exactly) \u2192 one concrete example or how it works (2 or 3 sentences) \u2192 spoken CTA as the final sentence with a strong verb, for example "Tap the link to book your free demo today." Never end on a rhetorical question with no ask. Use contractions and plain talk. No corporate filler like "hinder your operations", "leverage", "empower", or "seamless solutions". No invented stats.`,
    "storyboard.captions: 8 to 16 words for on-screen lower third. Punchy, not the full voiceover.",
    "storyboard.hookVisual: photoreal prompt for 0 to 3s. Pain or frustration beat. Prefer no devices. If a laptop appears: lid closed or screen turned away from the camera (never a blank glowing face-on monitor, never readable UI). --ar 9:16",
    "storyboard.bodyVisual: photoreal prompt for the rest. Win or product beat. If a tablet or phone appears: face-down on the desk or angled so the screen is not visible to the camera. No floating chrome. --ar 9:16",
    "Plan scenes to fill the time: about one scene every 3 to 4 seconds (8 to 12 scenes for 30 to 45 seconds), each on screen long enough to read. No cramming.",
    "storyboard.beats: optional. Prefer omitting so Generate video builds 8 to 12 alternating scenes (canva_asset \u2192 portal_clip \u2192 ai_gallery \u2192 site_ui). Never place two of the same source back-to-back.",
    "When the voiceover names a product surface (Job Wizard, Social Queue, Calendar, Peaks, Channels), proof beats must use portal_clip or site_ui, never an AI closed-laptop still.",
    "Staff Generate video builds the mp4 locally (edge-tts + FFmpeg compositor), saves it to Library, then Approve. Never ask Staff to paste an outside video URL."
  ].join(" ");
  if (linkedInNarrative) {
    return [
      `You write one ${network} post. Every post is multi-modal: copy, a strong call to action, and a visual. Return only JSON shaped like ${shape}.`,
      "One idea per post: the hook, body, call to action, image, and link must all be about the topic and the linked page.",
      ...linkedInNarrativeCopyLines(),
      'When FEATURE / NEED / SOLUTION are present: the narrative must center that concrete Staff, portal, or site function. Do not invent other products or vague "integrated solution" fluff. Prefer the FEATURE offer page from OFFER PAGES. visual.imagePrompt follows VISUAL HINT.',
      "Never use a page name, route, staff screen, or app surface as the hook, title, or overlay text. Name the reader problem and the benefit.",
      "link: copy the single most specific matching URL from OFFER PAGES. Never invent a URL.",
      visualTypeHint,
      "visual.overlayText: 2 to 6 word headline. It is set in a solid brand-color band above the image, never on the image.",
      "visual.concept: one or two sentences on the scene under the headline band.",
      'visual.imagePrompt: a detailed image-model prompt for the scene only: subject, composition, style, lighting, using only the BRAND COLORS given. Name a specific unique subject and setting for THIS topic (vary gender, age, ethnicity, wardrobe; do not reuse a stock young woman streamer or gamer). Prefer over-the-shoulder, hands-at-work, or environment-led shots. Prefer no computers or phones in frame. If a device must appear, the lid is closed or the screen is turned away from the camera (never a blank white or blue glowing monitor face-on). The scene has no text, letters, numbers, logos, signs, or readable UI. End with the aspect ratio like "--ar 1:1". When VISUAL HINT is present, base the scene on that hint.',
      "Leave videoPrompt and storyboard empty.",
      tagsLine,
      leadLine,
      flooringLine,
      ...HOUSE_STYLE_SYSTEM_LINES
    ].join("\n");
  }
  const featureLines = [
    `When FEATURE / NEED / SOLUTION are present: the hook names the NEED; the body explains the SOLUTION in the reader's words (what they get, never internal names like job spec, plan tier, portal steps or Staff screens); do not invent other products or vague "integrated solution" fluff; the link must be the FEATURE offer page from OFFER PAGES; visual.imagePrompt must follow VISUAL HINT (product surface), never a generic workshop-plus-tablet stock scene unless the feature is literally field ops.`,
    "Never use a page name, route, staff screen, or app surface as the hook, title, or overlay text. Name the reader problem and the benefit."
  ];
  return [
    `You write one ${network} post. Every post is multi-modal: copy, a strong call to action, and a visual. Return only JSON shaped like ${shape}.`,
    "One idea per post: the hook, body, call to action, image, and link must all be about the topic and the linked page.",
    // PLAT-923a: a question opening fails text.opening-question and the Gemini offerClear rubric.
    "hook: under 120 characters. A plain STATEMENT of what the reader gets (the offer or the outcome), never a question. A pain question may follow as the first line of the body, never as the hook.",
    // PLAT-969 #5: text.brand-named needs the brand once or twice in the caption (hook or body).
    "Name BRAND (copy it exactly) once in the hook or body, and no more than twice in the whole post.",
    lengthHint + " 1 to 3 relevant emojis. Use only facts from the brand context. No invented stats, prices, results, or guarantees.",
    'cta: one direct command that starts with a strong verb (Book, Get, Claim, Start, Save, Comment) and names what the reader gets on the linked page. For Book a Demo pages use "Book a demo" language. For pricing / trial pages use "Start" or "Start your trial" language. Only promise what the linked page offers. Never "What do you think?", "Hope this helps", "Let us know in the comments", "learn more", "find out more", "discover", "explore", or "visit our site". Do not put the URL in the cta.',
    "link: prefer the Book a Demo (/contact) or trial/Start (/pricing) URL from OFFER PAGES when present. Otherwise the most specific matching URL. Never invent a URL.",
    ...featureLines,
    visualTypeHint,
    "When LOCKED VISUAL is present: the creative is already chosen. Hook, body, CTA, and overlayText must describe and sell what that visual shows. Set visual.concept and visual.imagePrompt to that locked scene (do not invent a different subject). If the locked visual is a site screenshot, say what the page shows and do not claim a stock photo scene.",
    "visual.overlayText: 2 to 6 word headline. It is set in a solid brand-color band above the image, never on the image. Skip inventing overlay text that fights a site screenshot that already has its own headline.",
    "visual.concept: one or two sentences on the scene under the headline band (or the locked site frame).",
    'visual.imagePrompt: a detailed image-model prompt for the scene only: subject, composition, style, lighting, using only the BRAND COLORS given. Name a specific unique subject and setting for THIS topic (vary gender, age, ethnicity, wardrobe; do not reuse a stock young woman streamer or gamer). Prefer over-the-shoulder, hands-at-work, or environment-led shots. Prefer no computers or phones in frame. If a device must appear, the lid is closed or the screen is turned away from the camera (never a blank white or blue glowing monitor face-on). The scene has no text, letters, numbers, logos, signs, or readable UI. End with the aspect ratio like "--ar 1:1". For video it is the cover frame. When VISUAL HINT or LOCKED VISUAL is present, base the scene on that, not a new invented scene.',
    wantVideo ? videoStoryboard : "Leave videoPrompt and storyboard empty.",
    tagsLine,
    leadLine,
    flooringLine,
    ...HOUSE_STYLE_SYSTEM_LINES
  ].join("\n");
}
function brandContext(input, researched, keywords) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t;
  const k = input.kit;
  const cap = input.capability;
  return [
    `BRAND: ${input.brandName}`,
    `POSITIONING: ${((_a = k.positioning) == null ? void 0 : _a.statement) || ""} ${((_b = k.positioning) == null ? void 0 : _b.uvp) || ""}`.trim(),
    `AUDIENCE: ${((_c = k.icp) == null ? void 0 : _c.summary) || ""} Pains: ${(((_d = k.icp) == null ? void 0 : _d.pains) || []).slice(0, 4).join("; ")}`,
    `VOICE DO: ${(((_e = k.voice) == null ? void 0 : _e.dos) || []).slice(0, 4).join("; ")}`,
    `VOICE DON'T: ${(((_f = k.voice) == null ? void 0 : _f.donts) || []).slice(0, 4).join("; ")}`,
    ((_h = (_g = k.tokens) == null ? void 0 : _g.toneKeywords) == null ? void 0 : _h.length) ? `TONE: ${k.tokens.toneKeywords.join(", ")}` : "",
    input.style ? `BRAND COLORS (use only these plus neutrals): primary ${input.style.primary}, secondary ${input.style.secondary}, accent ${input.style.accent}` : "",
    ((_i = k.archetype) == null ? void 0 : _i.visual) ? `VISUAL STYLE: ${k.archetype.visual}` : "",
    ((_l = (_k = (_j = k.growth) == null ? void 0 : _j.smm) == null ? void 0 : _k.angles) == null ? void 0 : _l.length) ? `SOCIAL ANGLES: ${k.growth.smm.angles.slice(0, 3).join("; ")}` : "",
    ((_o = (_n = (_m = k.growth) == null ? void 0 : _m.ads) == null ? void 0 : _n.hooks) == null ? void 0 : _o.length) ? `PROVEN HOOKS: ${k.growth.ads.hooks.slice(0, 3).join("; ")}` : "",
    `TOPIC: ${input.topic}`,
    cap ? [
      `FEATURE: ${capabilityTopic(cap)}`,
      // PLAT-934: reader-facing lines from THIS brand's kit (icp.pains / icp.desires) only, never the
      // internal catalog problem/solution and never hard-coded copy.
      ...((need, benefit) => [need ? `NEED: ${need}` : "", benefit ? `SOLUTION: ${benefit}` : ""])(
        bestViewerLine((_p = k.icp) == null ? void 0 : _p.pains, cap.problem),
        bestViewerLine(((_r = (_q = k.icp) == null ? void 0 : _q.desires) == null ? void 0 : _r.length) ? k.icp.desires : (_s = k.icp) == null ? void 0 : _s.jobs, cap.solution)
      ),
      `SURFACE: ${cap.surface}`,
      `VISUAL HINT: ${cap.visualHint}`
    ].filter(Boolean).join("\n") : "",
    input.lockedVisual ? [
      "LOCKED VISUAL (already chosen; write copy to match this exact creative):",
      `SOURCE: ${input.lockedVisual.source}`,
      input.lockedVisual.url ? `URL: ${input.lockedVisual.url}` : "",
      `DESCRIPTION: ${input.lockedVisual.description}`,
      input.lockedVisual.hasOwnText ? "HAS_OWN_TEXT: true (site frame already has a headline; do not invent a conflicting scene)" : ""
    ].filter(Boolean).join("\n") : "",
    `OFFER PAGES:
${input.offerUrls.join("\n")}`,
    ((_t = researched == null ? void 0 : researched.candidates) == null ? void 0 : _t.length) ? `RESEARCHED HASHTAGS (${researched.platform}; pick ${hashtagRange(researched)} only from this list):
${researched.candidates.join(" ")}` : "",
    seoKeywordLines({ bannedPhrases: input.bannedPhrases, primaryKeyword: keywords == null ? void 0 : keywords.primaryKeyword })
  ].filter(Boolean).join("\n");
}
function seoKeywordLines(input) {
  const keyword = String(input.primaryKeyword || "").trim();
  const phrases = (input.bannedPhrases || []).map((k) => String(k || "").trim()).filter(Boolean);
  return [
    keyword ? `PRIMARY KEYWORD (researched for this post): ${keyword}
Open the hook with it, word for word, in plain words, within the first 100 characters.` : "",
    phrases.length ? `INTERNAL PHRASES (never write these; say what the reader gets instead): ${phrases.join("; ")}` : ""
  ].filter(Boolean).join("\n");
}
var dashless = (s) => typeof s === "string" ? s.replace(/\s*[\u2013\u2014]\s*/g, ", ").trim() : "";
function offerUrlKey(url) {
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^www\./i, "").toLowerCase();
    let path2 = u.pathname || "/";
    if (path2.length > 1) path2 = path2.replace(/\/+$/, "");
    return `${host}${path2}`;
  } catch (e) {
    return null;
  }
}
function matchOfferUrl(link, offerUrls) {
  const raw = String(link || "").trim();
  if (!raw) return null;
  if (offerUrls.includes(raw)) return raw;
  const key = offerUrlKey(raw);
  if (!key) return null;
  for (const offer of offerUrls) {
    if (offerUrlKey(offer) === key) return offer;
  }
  return null;
}
function normalizeWrittenPost(raw) {
  const v = raw.visual || {};
  const sb = v.storyboard;
  const visual = {
    type: String(v.type || ""),
    aspectRatio: String(v.aspectRatio || ""),
    concept: dashless(v.concept),
    overlayText: dashless(v.overlayText),
    imagePrompt: dashless(v.imagePrompt)
  };
  if (visual.type === "video") {
    visual.videoPrompt = dashless(v.videoPrompt);
    if (sb) {
      const beatsRaw = sb.beats;
      const beats = beatsRaw && typeof beatsRaw === "object" && Array.isArray(beatsRaw.scenes) ? beatsRaw : void 0;
      visual.storyboard = ensureStoryboardBeats(
        {
          hookVisual: dashless(sb.hookVisual),
          bodyVisual: dashless(sb.bodyVisual),
          captions: dashless(sb.captions),
          voiceover: dashless(sb.voiceover),
          beats
        },
        visual.aspectRatio,
        {
          hookOverlay: dashless(v.overlayText) || dashless(raw.hook),
          offerCta: dashless(raw.cta),
          featureHints: [
            dashless(sb.voiceover),
            dashless(sb.bodyVisual),
            dashless(sb.hookVisual),
            dashless(raw.body)
          ].filter(Boolean),
          allowPortalClips: true
        }
      );
    }
  }
  return {
    draft: {
      hook: dashless(raw.hook),
      body: dashless(raw.body),
      cta: dashless(raw.cta),
      visual,
      hashtags: Array.isArray(raw.hashtags) ? raw.hashtags.map((t) => String(t).trim()).filter(Boolean) : []
    },
    link: typeof raw.link === "string" ? raw.link.trim() : ""
  };
}
async function writeSocialPost(cfg, input) {
  var _a, _b, _c, _d, _e;
  assertSocialProductionEnabled("writeSocialPost");
  if (input.marketingGate) {
    const gate = assertMarketingWriteAllowed(input.marketingGate);
    if (!gate.ok) return { ok: false, error: gate.error };
  }
  if (!cfg.openaiKey) return { ok: false, error: "Post writing is not set up (OPENAI_API_KEY)." };
  if (!input.offerUrls.length) return { ok: false, error: "No offer pages to link to." };
  const locked = lockedHashtagsForBrand(input.brandName, input.network);
  const researched = locked ? {
    platform: detectHashtagPlatform(input.network),
    candidates: locked,
    selected: locked,
    model: "locked"
  } : await researchSocialHashtags(cfg, {
    network: input.network,
    topic: input.topic,
    brandName: input.brandName,
    kit: input.kit
  });
  const keywordInput = {
    brandName: input.brandName,
    kit: input.kit,
    network: input.network,
    topic: input.topic,
    mediaDescription: (_a = input.lockedVisual) == null ? void 0 : _a.description
  };
  const keywords = await researchPostKeywords(cfg, keywordInput) || await researchPostKeywords(cfg, keywordInput);
  if (!keywords) return { ok: false, error: "Keyword research gave no primary keyword (asked twice; the model timed out, could not be reached, or gave none). Nothing was written; try again." };
  const model = ((_b = cfg.textModel) == null ? void 0 : _b.trim()) || "gpt-4o-mini";
  const messages = [
    {
      role: "system",
      content: systemPrompt(
        input.network || "Facebook and Instagram",
        input.mediaKind,
        input.videoForm,
        researched,
        input.brandName,
        // PLAT-876 S2: the content type the keyword research just classified sets the script length.
        keywords == null ? void 0 : keywords.contentType
      ) + generationPromptSuffix(input.generation)
    },
    { role: "user", content: brandContext(input, researched, keywords) }
  ];
  const promptHash = preflightHash(messages[0].content).slice(0, 16);
  let lastProblems = "";
  const maxAttempts = input.mediaKind === "video" && input.videoForm === "long" ? 3 : 2;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    let res;
    try {
      const { assertProviderSpend: assertProviderSpend2, openAiTextEstimateUsd: openAiTextEstimateUsd2 } = await Promise.resolve().then(() => (init_spend_cap(), spend_cap_exports));
      await assertProviderSpend2("openai-text", openAiTextEstimateUsd2());
      res = await aiFetch(cfg)(`${OPENAI}/chat/completions`, {
        method: "POST",
        headers: { Authorization: `Bearer ${cfg.openaiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model, temperature: 0.7, response_format: { type: "json_object" }, messages })
      });
    } catch (err) {
      const timedOut = err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");
      return {
        ok: false,
        error: timedOut ? "Writing timed out waiting for the model. Nothing was saved. Try again." : "Writing could not reach the model. Nothing was saved. Try again."
      };
    }
    if (!res.ok) {
      return { ok: false, error: `OpenAI error ${res.status}: ${(await res.text().catch(() => "")).slice(0, 160)}` };
    }
    const json = await res.json();
    const content = ((_e = (_d = (_c = json.choices) == null ? void 0 : _c[0]) == null ? void 0 : _d.message) == null ? void 0 : _e.content) || "{}";
    let raw;
    try {
      raw = JSON.parse(content);
    } catch (e) {
      raw = {};
    }
    const { draft, link: rawLink } = normalizeWrittenPost(raw);
    draft.hashtags = locked ? locked : dropBlockedHashtags(applyResearchedHashtags(draft.hashtags, researched), input.brandName, input.network);
    if (!locked) {
      draft.hashtags = applyGeoHashtagPolicy(draft.hashtags, {
        brandName: input.brandName,
        network: input.network,
        local: input.local,
        serviceArea: input.serviceArea
      });
    }
    const brand = input.brandName.toLowerCase();
    const net = (input.network || "").toLowerCase();
    if (net.includes("google")) {
      draft.hashtags = [];
      draft.hook = stripGbpHashtags(draft.hook, net);
      draft.body = stripGbpHashtags(draft.body, net);
      draft.cta = stripGbpHashtags(draft.cta, net);
    }
    if (brand.includes("pavilion") && net.includes("google")) {
      draft.hook = ensurePhraseInFirstSentence(draft.hook, ["pto software", "pta membership"], "PTO software", 120);
    }
    if ((brand.includes("junk") || brand.includes("cfjc") || brand.includes("cash for")) && net.includes("google")) {
      draft.hook = ensurePhraseInFirstSentence(
        draft.hook,
        ["cash for junk cars", "scrap car removal"],
        "cash for junk cars",
        120
      );
    }
    let link = matchOfferUrl(rawLink, input.offerUrls) || rawLink;
    const problems = validateSocialPostDraft(draft, { channel: detectHashtagPlatform(input.network) }).filter((p) => !(locked && locked.length === 0 && p.field === "hashtags")).map((p) => `${p.field}: ${p.message}`);
    if (!input.offerUrls.includes(link)) {
      const preferred = input.offerUrls[0];
      if (preferred && problems.length === 0) {
        link = preferred;
      } else {
        problems.push("link: must be copied exactly from OFFER PAGES");
      }
    }
    if (input.mediaKind === "video") {
      const sb = draft.visual.storyboard;
      let vo = (sb == null ? void 0 : sb.voiceover) || "";
      let words2 = vo.trim().split(/\s+/).filter(Boolean).length;
      const longRange = longFormWordTarget({ contentType: keywords == null ? void 0 : keywords.contentType });
      if (input.videoForm === "long" && words2 > 0 && (words2 < longRange.min || words2 > longRange.max) && sb) {
        const expanded = await expandLongFormVoiceover(cfg, {
          target: longRange,
          voiceover: vo,
          captions: sb.captions,
          brandName: input.brandName,
          topic: input.topic,
          offerHint: link || input.offerUrls[0],
          ctaOverlay: draft.cta
        });
        if (expanded.ok) {
          draft.visual.storyboard = __spreadProps(__spreadValues({}, sb), {
            voiceover: expanded.voiceover,
            captions: expanded.captions || sb.captions
          });
          vo = expanded.voiceover;
          words2 = vo.split(/\s+/).filter(Boolean).length;
        }
      }
      if (input.videoForm === "long" && (words2 < longRange.min || words2 > longRange.max)) {
        problems.push(
          `storyboard.voiceover: long-form needs ${longRange.min} to ${longRange.max} words for this post's content type (has ${words2})`
        );
      }
      if (input.videoForm === "short" && (words2 < SHORT_SCRIPT_WORDS.min || words2 > SHORT_SCRIPT_WORDS.max)) {
        problems.push(
          `storyboard.voiceover: Shorts need ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} spoken words for a 30 to 45s cut at a natural pace (has ${words2})`
        );
      }
    }
    {
      const text = composeSocialPostText(draft);
      const named = brandNameCount({ channel: input.network || "", caption: [draft.hook, draft.body].join("\n"), title: "" }, [input.brandName]);
      if (named < BRAND_NAMED_MIN || named > BRAND_NAMED_MAX) problems.push(`hook/body: name ${input.brandName} ${BRAND_NAMED_MIN} or ${BRAND_NAMED_MAX} times (has ${named})`);
      if (!primaryKeywordsIn(text, [keywords.primaryKeyword]).length) problems.push(`hook: the first 100 characters must carry the primary keyword "${keywords.primaryKeyword}" word for word`);
      if (/\?["'”’)]*$/.test(String(draft.hook || "").trim())) problems.push("hook: a statement of what the reader gets, not a question");
    }
    if (!problems.length) {
      if (keywords) Object.assign(draft, __spreadValues({ primaryKeyword: keywords.primaryKeyword, secondaryKeywords: keywords.secondaryKeywords, keywordSource: "writer", keywordRationale: keywords.keywordRationale || "" }, keywords.contentType ? { contentType: keywords.contentType, contentTypeSource: "writer" } : {}));
      return { ok: true, draft, text: composeSocialPostText(draft), link, model, keywords, promptHash };
    }
    lastProblems = problems.join("; ");
    messages.push(
      { role: "assistant", content },
      {
        role: "user",
        content: `Fix these problems and return the full JSON again: ${lastProblems}. Hashtags must stay inside RESEARCHED HASHTAGS. For long-form video, storyboard.voiceover must be in the long-form word range given in the rules; for a Short, 70 to 110. link must be copied exactly from OFFER PAGES.`
      }
    );
  }
  return { ok: false, error: `The post did not meet the rules (${lastProblems.slice(0, 200)}).` };
}
function longFormWordTarget(input) {
  if (input.target && input.target.min > 0 && input.target.max >= input.target.min) return { min: input.target.min, max: input.target.max };
  const t = scriptWordTarget({ form: "long", contentType: input.contentType });
  return { min: t.min, max: t.max };
}
async function expandLongFormVoiceover(cfg, input) {
  var _a, _b, _c, _d, _e, _f, _g;
  if (!cfg.openaiKey) return { ok: false, error: "Post writing is not set up (OPENAI_API_KEY)." };
  const voiceover = (input.voiceover || "").trim();
  if (!voiceover) return { ok: false, error: "voiceover is required" };
  const model = ((_a = cfg.textModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini";
  const ctaOverlay = (input.ctaOverlay || "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
  const spokenCta = ctaOverlay || "Start your trial today";
  const range = longFormWordTarget(input);
  const currentWords = voiceover.split(/\s+/).filter(Boolean).length;
  const shorten = currentWords > range.max;
  const system = [
    shorten ? "You rewrite a YouTube long-form brand video voiceover shorter, to a full 60 to 90 second spoken script, keeping its facts." : "You expand a YouTube long-form brand video voiceover to a full 60 to 90 second spoken script.",
    'Return only JSON: {"voiceover":"","captions":""}.',
    `voiceover: ${range.min} to ${range.max} words (count them), spoken aloud. Structure: Hook \u2192 Problem \u2192 How the BRAND helps (say BRAND once) \u2192 concrete proof or walkthrough beats \u2192 spoken CTA as the final sentence.`,
    `The FINAL sentence must be exactly this spoken CTA: "${spokenCta}!" Do not paraphrase it.`,
    "Use contractions and plain talk. No corporate filler. No invented stats, prices, or guarantees.",
    "Keep every real fact from CURRENT VOICEOVER. Add only natural elaboration, not new claims.",
    "captions: 10 to 20 words for on-screen lower third, punchy, not the full voiceover.",
    ...HOUSE_STYLE_SYSTEM_LINES
  ].join(" ");
  const user = [
    `BRAND: ${input.brandName}`,
    input.topic ? `TOPIC: ${input.topic}` : "",
    input.offerHint ? `OFFER: ${input.offerHint}` : "",
    `ON_SCREEN_CTA: ${spokenCta}`,
    ((_b = input.voiceDos) == null ? void 0 : _b.length) ? `VOICE DO: ${input.voiceDos.slice(0, 4).join("; ")}` : "",
    `CURRENT VOICEOVER (${currentWords} words; ${shorten ? "rewrite shorter" : "expand"} to ${range.min} to ${range.max}):
${voiceover}`,
    ((_c = input.captions) == null ? void 0 : _c.trim()) ? `CURRENT CAPTIONS:
${input.captions.trim()}` : ""
  ].filter(Boolean).join("\n");
  let res;
  try {
    const { assertProviderSpend: assertProviderSpend2, openAiTextEstimateUsd: openAiTextEstimateUsd2 } = await Promise.resolve().then(() => (init_spend_cap(), spend_cap_exports));
    await assertProviderSpend2("openai-text", openAiTextEstimateUsd2());
    res = await aiFetch(cfg)(`${OPENAI}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.openaiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0.55,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ]
      })
    });
  } catch (e) {
    return { ok: false, error: "Could not reach the model to expand the voiceover." };
  }
  if (!res.ok) {
    return { ok: false, error: `OpenAI error ${res.status}: ${(await res.text().catch(() => "")).slice(0, 160)}` };
  }
  const json = await res.json();
  let raw = {};
  try {
    raw = JSON.parse(((_f = (_e = (_d = json.choices) == null ? void 0 : _d[0]) == null ? void 0 : _e.message) == null ? void 0 : _f.content) || "{}");
  } catch (e) {
    raw = {};
  }
  const nextVo = dashless(raw.voiceover);
  const nextCap = dashless(raw.captions);
  const syncedVo = nextVo ? ensureVoiceoverEndsWithCta(nextVo, spokenCta) : "";
  const voWords = syncedVo ? syncedVo.split(/\s+/).filter(Boolean).length : 0;
  if (!syncedVo || voWords < range.min || voWords > range.max) {
    return {
      ok: false,
      error: `${shorten ? "Rewritten" : "Expanded"} voiceover was ${voWords} words; this post needs ${range.min} to ${range.max}.`
    };
  }
  return {
    ok: true,
    voiceover: syncedVo,
    captions: nextCap || ((_g = syncedVo.split(/[.!?]/)[0]) == null ? void 0 : _g.trim().slice(0, 96)) || syncedVo.slice(0, 96),
    model
  };
}
async function polishShortVideoStoryboard(cfg, input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  if (!cfg.openaiKey) return { ok: false, error: "Post writing is not set up (OPENAI_API_KEY)." };
  const voiceover = (input.voiceover || "").trim();
  if (!voiceover) return { ok: false, error: "voiceover is required" };
  const model = ((_a = cfg.textModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini";
  const ctaOverlay = (input.ctaOverlay || "").replace(/\s+/g, " ").trim().replace(/[.!]+$/, "");
  const spokenCta = ctaOverlay || "Book your demo today";
  const minWords = Math.max(SHORT_SCRIPT_WORDS.min, Math.min(SHORT_SCRIPT_WORDS.max, Math.floor((_b = input.minWords) != null ? _b : SHORT_SCRIPT_WORDS.min)));
  const maxWords = Math.max(minWords, Math.min(SHORT_SCRIPT_WORDS.max, Math.floor((_c = input.maxWords) != null ? _c : SHORT_SCRIPT_WORDS.max)));
  const modeLine = input.mode === "lengthen" ? "The current script is too short. Keep its idea and facts and lengthen it: add a concrete example, a how-it-works step, or the result for the customer. Do not pad with filler." : input.mode === "more-scenes" ? "Plan 10 to 12 scenes of about 3 to 4 seconds each and write one or two spoken sentences for each so the voiceover fills them at a natural pace." : input.mode === "fresh-angle" ? "Write the script again from a fresh angle on the same topic (a customer story, a common mistake, or a quick how-to), keeping every fact true." : input.mode === "pauses" ? "The voice ran too fast. Rewrite in short sentences, one idea each, so the voice pauses naturally between them. Keep every fact true." : "";
  const system = [
    `You rewrite short-form ad voiceover for a 9:16 social video (${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max} seconds spoken at a natural, unhurried pace).`,
    'Return only JSON: {"voiceover":"","captions":""}.',
    `voiceover: ${minWords} to ${maxWords} words (count them). It is read at natural speed (1.0), never sped up, so never write fewer than ${minWords} words. Structure: Hook \u2192 Problem \u2192 Solution \u2192 a concrete example \u2192 spoken CTA.`,
    modeLine,
    "Say the BRAND name exactly once in the solution sentence.",
    `The FINAL sentence must be exactly this spoken CTA (same words as the on-screen banner): "${spokenCta}!" Do not paraphrase it. Never end on a rhetorical question with no ask.`,
    "Use contractions and plain talk. No corporate filler (hinder, leverage, empower, seamless).",
    "No invented stats, prices, or guarantees. Stay faithful to the brand and draft facts.",
    "captions: 8 to 16 words for on-screen text, punchy, not the full voiceover.",
    ...HOUSE_STYLE_SYSTEM_LINES
  ].join(" ");
  const user = [
    `BRAND: ${input.brandName}`,
    input.topic ? `TOPIC: ${input.topic}` : "",
    input.offerHint ? `OFFER: ${input.offerHint}` : "",
    `ON_SCREEN_CTA: ${spokenCta}`,
    ((_d = input.voiceDos) == null ? void 0 : _d.length) ? `VOICE DO: ${input.voiceDos.slice(0, 4).join("; ")}` : "",
    `CURRENT VOICEOVER (${voiceover.split(/\s+/).filter(Boolean).length} words; write ${minWords} to ${maxWords}):
${voiceover}`,
    ((_e = input.captions) == null ? void 0 : _e.trim()) ? `CURRENT CAPTIONS:
${input.captions.trim()}` : ""
  ].filter(Boolean).join("\n");
  let res;
  try {
    const { assertProviderSpend: assertProviderSpend2, openAiTextEstimateUsd: openAiTextEstimateUsd2 } = await Promise.resolve().then(() => (init_spend_cap(), spend_cap_exports));
    await assertProviderSpend2("openai-text", openAiTextEstimateUsd2());
    res = await aiFetch(cfg)(`${OPENAI}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.openaiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0.6,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ]
      })
    });
  } catch (e) {
    return { ok: false, error: "Could not reach the model to polish the voiceover." };
  }
  if (!res.ok) {
    return { ok: false, error: `OpenAI error ${res.status}: ${(await res.text().catch(() => "")).slice(0, 160)}` };
  }
  const json = await res.json();
  let raw = {};
  try {
    raw = JSON.parse(((_h = (_g = (_f = json.choices) == null ? void 0 : _f[0]) == null ? void 0 : _g.message) == null ? void 0 : _h.content) || "{}");
  } catch (e) {
    raw = {};
  }
  const nextVo = dashless(raw.voiceover);
  const nextCap = dashless(raw.captions);
  const voWords = nextVo ? nextVo.split(/\s+/).filter(Boolean).length : 0;
  if (!nextVo || voWords < SHORT_SCRIPT_WORDS.min) {
    return { ok: false, error: `Rewritten voiceover was too short (${voWords} words; a Short needs ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max}).` };
  }
  const syncedVo = ensureVoiceoverEndsWithCta(nextVo, spokenCta);
  const syncedWords = syncedVo.split(/\s+/).filter(Boolean).length;
  if (syncedWords > SHORT_SCRIPT_WORDS.max) {
    return { ok: false, error: `Rewritten voiceover was too long (${syncedWords} words; a Short carries at most ${SHORT_SCRIPT_WORDS.max}).` };
  }
  return {
    ok: true,
    voiceover: syncedVo,
    captions: nextCap || ((_i = syncedVo.split(/[.!?]/)[0]) == null ? void 0 : _i.trim().slice(0, 80)) || syncedVo.slice(0, 80),
    model
  };
}
var SKIP_PATH = /^\/(privacy|terms|legal|staff|login|sign-in|account|blog\/?$)/i;
var OFFER_PATH = /^\/(solutions|services|pricing|start|contact|book|brand-strategy|resources|programs|features|shop|store|deals|products?|collections?)/i;
var NON_PAGE_FILE = /\.(xml|pdf|jpe?g|png|gif|webp|svg|ico|css|js|txt|zip)$/i;
var PAGE_SITEMAP = /(page|product|solution|service|landing)/i;
var CHILD_SITEMAP_LIMIT = 4;
function sitemapLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
}
async function loadOfferUrls(domain, opts = {}) {
  var _a;
  const home = `https://${domain}/`;
  const get = (_a = opts.fetch) != null ? _a : ((input, init) => fetch(input, init));
  const host = domain.replace(/^www\./, "");
  const sameHost = (u) => {
    try {
      return new URL(u).hostname.replace(/^www\./, "") === host;
    } catch (e) {
      return false;
    }
  };
  const isPage = (u) => {
    try {
      const url = new URL(u);
      return sameHost(u) && !SKIP_PATH.test(url.pathname) && !NON_PAGE_FILE.test(url.pathname);
    } catch (e) {
      return false;
    }
  };
  const fetchXml = async (url) => {
    try {
      const res = await get(url, { signal: AbortSignal.timeout(5e3) });
      return res.ok ? await res.text() : null;
    } catch (e) {
      return null;
    }
  };
  const rank = (u) => OFFER_PATH.test(new URL(u).pathname) ? 0 : 1;
  const finish = (found) => {
    var _a2;
    const ordered = [...new Set(found.filter(isPage))].sort((a, b) => rank(a) - rank(b)).slice(0, (_a2 = opts.limit) != null ? _a2 : 40);
    return ordered.length ? ordered : [home];
  };
  const xml = await fetchXml(`${home}sitemap.xml`);
  if (!xml) return [home];
  const locs = sitemapLocs(xml);
  const pages = locs.filter(isPage);
  if (pages.length) return finish(pages);
  const children = locs.filter((u) => sameHost(u) && /\.xml($|\?)/i.test(u)).sort((a, b) => (PAGE_SITEMAP.test(a) ? 0 : 1) - (PAGE_SITEMAP.test(b) ? 0 : 1)).slice(0, CHILD_SITEMAP_LIMIT);
  for (const child of children) {
    const childXml = await fetchXml(child);
    if (childXml) pages.push(...sitemapLocs(childXml));
  }
  return finish(pages);
}
async function lengthenShortVoiceover(cfg, input, step2) {
  return polishShortVideoStoryboard(cfg, __spreadProps(__spreadValues({}, input), { mode: step2.mode, minWords: step2.minWords, maxWords: step2.maxWords }));
}

// src/ai/blog.ts
var import_rules = require("@hskrg/blog-staff/rules");
init_openai();
var SHAPE = `{"title":"","seoDescription":"","excerpt":"","category":"","pillar":"","secondaryKeywords":"","answer":"","sections":[{"heading":"","body":""}],"faq":[{"question":"","answer":""}],"cta":{"text":"","url":""}}`;
function pillarLinesForProduct(product) {
  const pillars = blogPillarsForProduct(product || "");
  if (!pillars.length) {
    return "pillar: leave blank. This product does not use content pillars.";
  }
  const lines = pillars.map(
    (pillar) => `${pillar.id} = ${pillar.name}. Audience: ${pillar.audience}. Focus: ${pillar.focus} Example phrases: ${pillar.keywords.join("; ")}.`
  ).join("\n");
  return `pillar: when a PILLAR is given below, copy that id exactly and write only for that pillar. Never mix pillars. The pillars are:
${lines}`;
}
function buildBlogSystem(product) {
  return [
    `You write one blog post draft for a brand's own website. Return only JSON shaped like ${SHAPE}.`,
    "Work as an SEO specialist, not a copywriter filling space. Decide the search intent behind the target query (learn, compare, or buy) and satisfy that intent in the opening. Cover the entities, sub-questions, and objections a searcher with that intent actually has. Use semantic variety instead of repeating one phrase.",
    "Internal links build the cluster: link to the OFFER PAGES listed below when the reader is ready to act, and to RELATED BLOG POSTS listed below when a prior post deepens the answer. Use both kinds in the body when RELATED BLOG POSTS is not empty. Copy those URLs exactly. Anchor text describes the destination in varied, natural words. Never use the exact target query as anchor text twice.",
    "External citations earn trust: cite the primary sources a specialist in this field cites (the FACTS name suitable authorities when it has them) exactly where a claim needs backing. Never cite a competitor, a listicle, or an invented URL.",
    "Fill every field. A blank search phrase, snippet, excerpt, or secondary keyword list is a failed draft, not a detail to leave for a human.",
    "secondaryKeywords: 2 to 4 comma separated phrases (2 to 4 words each) that are natural variants of the target query. Each one must appear word for word in the section bodies you write. Never repeat the exact target query here.",
    "answer: the opening. It is every word before the first H2. Answer the TARGET QUERY directly in the first sentences, using the exact phrase once, then give the hook, the thesis, and the expert context a specialist would set up. Up to 150 words. No empty warm-up.",
    `sections: 6 or 7. Each heading is a direct solution, never a question and never ending in "?". Each body is 200 to 260 words, never fewer than 200. The whole post is ${BLOG_WORDS_MIN} to ${BLOG_WORDS_MAX} words and drafts that land under ${BLOG_WORDS_MIN} fail, so aim for 1400 to 1700 words (opening, 6 sections, and FAQ together). No images or HTML. Do not invent image URLs. After writing, the pipeline adds the pictures itself: brand gallery / portal screenshots and Canva brand shots first, then site photos, then Unsplash, then a generated scene, plus a header.`,
    "One section is the solution overview, in short paragraphs.",
    'One section is key features or steps. Include "- " bullets. Required: invent one real markdown comparison table (header row, separator row, 3 to 5 data rows) that helps the reader decide. Pick a useful angle for this query: options vs options, DIY vs done-for-you, before vs after, plan tiers, criteria checklist, or tool vs spreadsheet. Use concrete column labels from the brand context. Never skip the table, and never paste an empty or placeholder table.',
    'One section is advice. Include one callout line that starts with "> ".',
    'The last heading must be exactly "Conclusion and next steps".',
    "Across the section bodies, include at least 3 markdown links drawn from OFFER PAGES and RELATED BLOG POSTS (copy those URLs exactly). Prefer a mix: offer pages for the buy step, related posts for the cluster. Do not invent a /blog/ slug. The cap grows with length: 5 up to 1,000 words, 8 over 1,000 words, and 10 over 2,000 words. Also include 2 to 3 markdown links to real https sources, using the authorities named in the FACTS when it names them. Never invent a URL or a statistic.",
    "faq: 4 to 5 short questions a buyer asks, each answered in one to three sentences.",
    'cta: one direct command with a strong verb (Book, Get, Claim, Start, Save) that names what the reader gets on the linked page. Never "learn more", "find out more", "discover", "explore", or "visit our site". url: copy exactly one URL from OFFER PAGES.',
    'title: under 60 characters so search results do not cut it off. The title must contain the exact target query near the front and promise a clear, action-oriented benefit, leading with the outcome or a verb like Simplify, Build, or Migrate. The title must read as a natural English headline: a complete phrase, one capitalization style throughout, no period at the end and no sentence break inside, and never a verb stuck on the front of a fragment ("Simplify Show before and after images" fails). Write the headline around the target query yourself. A title that only names the topic fails. Do not start with "Why choose", "Best", "Top", or "Is". Never use a formulaic Alternative title. Do not end with a question mark. The target query itself must be 60 characters or fewer (about 3 to 6 words) so it can fit in the title. When the given TARGET QUERY is longer, shorten it to a buyer search phrase that fits, then use that shorter phrase everywhere. seoDescription: 120 to 155 characters, containing the exact target query, and do not start with Discover. excerpt: one or two sentences. category: one or two words.',
    pillarLinesForProduct(product),
    "Facts: use only the BRAND CONTEXT and FACTS. When a number would help and none is given, describe it without one.",
    "Use the exact target query in the title, the search snippet, and the opening. After that, write naturally with semantic variants and related concepts. There is no repetition count to hit, and keyword stuffing fails the draft.",
    "Write for a busy owner: plain words, short sentences.",
    ...HOUSE_STYLE_SYSTEM_LINES
  ].join("\n");
}
function context(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const k = input.kit;
  return [
    `BRAND: ${input.brandName}`,
    `POSITIONING: ${((_a = k.positioning) == null ? void 0 : _a.statement) || ""} ${((_b = k.positioning) == null ? void 0 : _b.uvp) || ""}`.trim(),
    `AUDIENCE: ${((_c = k.icp) == null ? void 0 : _c.summary) || ""} Pains: ${(((_d = k.icp) == null ? void 0 : _d.pains) || []).slice(0, 5).join("; ")}`,
    `VOICE DO: ${(((_e = k.voice) == null ? void 0 : _e.dos) || []).slice(0, 4).join("; ")}`,
    `VOICE DON'T: ${(((_f = k.voice) == null ? void 0 : _f.donts) || []).slice(0, 4).join("; ")}`,
    ((_h = (_g = k.tokens) == null ? void 0 : _g.toneKeywords) == null ? void 0 : _h.length) ? `TONE: ${k.tokens.toneKeywords.join(", ")}` : "",
    ((_i = input.facts) == null ? void 0 : _i.trim()) ? `FACTS:
${input.facts.trim().slice(0, 4e3)}` : "",
    ((_j = input.existingTitles) == null ? void 0 : _j.length) ? `ALREADY PUBLISHED (do not repeat these angles):
${input.existingTitles.slice(0, 20).join("\n")}` : "",
    `TARGET QUERY: ${input.targetQuery}`,
    input.clusterBrief || "",
    ((_k = input.siblingLinks) == null ? void 0 : _k.length) ? `SAME THEME POSTS (link every one of these in the body; copy URLs exactly):
${input.siblingLinks.map((l) => `${l.url} (${l.anchor})`).join("\n")}` : "",
    input.pillar ? `PILLAR: ${input.pillar}` : "",
    `OFFER PAGES:
${input.offerUrls.join("\n")}`,
    ((_l = input.relatedBlogUrls) == null ? void 0 : _l.length) ? `RELATED BLOG POSTS (cross-link when relevant; copy URLs exactly):
${input.relatedBlogUrls.slice(0, 12).join("\n")}` : ""
  ].filter(Boolean).join("\n");
}
function allInternalLinkUrls(input) {
  const siblings = (input.siblingLinks || []).map((l) => l.url);
  return [...new Set([...siblings, ...input.offerUrls || [], ...input.relatedBlogUrls || []].filter(Boolean))];
}
var dashless2 = (s) => typeof s === "string" ? s.replace(/\s*[\u2013\u2014]\s*/g, ", ").trim() : "";
function linkContext(offerUrls) {
  const siteHosts = [
    ...new Set(
      offerUrls.flatMap((url) => {
        try {
          return [new URL(url).hostname];
        } catch (e) {
          return [];
        }
      })
    )
  ];
  return { siteHosts, offerUrls };
}
function normalizeWrittenBlog(raw, targetQuery, pillar) {
  const list = (v) => Array.isArray(v) ? v : [];
  const cta = raw.cta || {};
  const rawPillar = typeof raw.pillar === "string" ? raw.pillar.trim() : "";
  const fromModel = typeof raw.targetQuery === "string" ? raw.targetQuery.trim() : "";
  const fittedInput = fitBlogTargetQuery(targetQuery.trim());
  const fittedModel = fromModel ? fitBlogTargetQuery(fromModel) : "";
  const phrase = fittedModel && fittedModel.length <= fittedInput.length ? fittedModel : fittedInput || fittedModel;
  return {
    title: dashless2(raw.title),
    seoDescription: dashless2(raw.seoDescription),
    excerpt: dashless2(raw.excerpt),
    category: dashless2(raw.category),
    pillar: pillar != null ? pillar : isBlogPillarId(rawPillar) ? rawPillar : void 0,
    targetQuery: phrase,
    answer: dashless2(raw.answer),
    sections: list(raw.sections).map((s) => ({ heading: dashless2(s == null ? void 0 : s.heading), body: dashless2(s == null ? void 0 : s.body) })),
    faq: list(raw.faq).map((f) => ({ question: dashless2(f == null ? void 0 : f.question), answer: dashless2(f == null ? void 0 : f.answer) })),
    cta: { text: dashless2(cta.text), url: typeof cta.url === "string" ? cta.url.trim() : "" }
  };
}
var PHRASE_SWAPS = {
  pto: "parent group",
  pta: "parent association",
  software: "tool",
  management: "operations",
  platform: "system",
  website: "site",
  school: "campus",
  membership: "dues",
  booster: "sports group"
};
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function injectExactPhrase(text, phrase) {
  const needle = phrase.trim();
  if (needle.length < 3) return text;
  if (text.toLowerCase().includes(needle.toLowerCase())) return text;
  const words2 = needle.split(/\s+/).filter(Boolean);
  if (words2.length < 2) {
    return `${needle.charAt(0).toUpperCase()}${needle.slice(1)}. ${text}`.trim();
  }
  const pattern = words2.map((word) => `\\b${escapeRegExp(word)}\\b`).join("(?:\\s+\\w+){0,2}?\\s+");
  const re = new RegExp(pattern, "i");
  if (re.test(text)) {
    return text.replace(re, (match) => {
      var _a;
      const lead2 = ((_a = match.match(/^[^A-Za-z0-9]*/)) == null ? void 0 : _a[0]) || "";
      const exact = /^[A-Z]/.test(match.trim()) ? `${needle.charAt(0).toUpperCase()}${needle.slice(1)}` : needle;
      return `${lead2}${exact}`;
    });
  }
  const lead = `${needle.charAt(0).toUpperCase()}${needle.slice(1)}`;
  return `${lead}. ${text}`.trim();
}
function titleWithPhraseAndBenefit(phrase, currentTitle = "") {
  const needle = fitBlogTargetQuery(phrase);
  let title = tidyBlogTitle(currentTitle);
  if (title.length > BLOG_TITLE_MAX) {
    const clipped = title.slice(0, BLOG_TITLE_MAX + 1);
    const at = clipped.lastIndexOf(" ");
    title = tidyBlogTitle(at > 12 ? clipped.slice(0, at) : title.slice(0, BLOG_TITLE_MAX));
  }
  const problems = [];
  if (!title) problems.push("title is required");
  else {
    if (needle.length >= 3 && !title.toLowerCase().includes(needle.toLowerCase())) {
      problems.push("title must contain the primary search phrase");
    }
    if (!blogTitlePromisesBenefit(title)) problems.push("title must promise a clear benefit");
    problems.push(...blogTitleReadsProblems(title));
  }
  return { title, phrase: needle, problems };
}
function ensurePhrasePlacement(draft) {
  const placed = titleWithPhraseAndBenefit(draft.targetQuery.trim(), draft.title);
  const phrase = placed.phrase;
  if (phrase.length < 3) return draft;
  const title = placed.title;
  let seoDescription = injectExactPhrase(draft.seoDescription, phrase);
  if (seoDescription.length > 155) seoDescription = seoDescription.slice(0, 155).replace(/\s+\S*$/, "").trim();
  if (!seoDescription.toLowerCase().includes(phrase.toLowerCase())) {
    seoDescription = injectExactPhrase(seoDescription, phrase).slice(0, 155);
  }
  return __spreadProps(__spreadValues({}, draft), {
    targetQuery: phrase,
    title,
    seoDescription,
    excerpt: draft.excerpt ? injectExactPhrase(draft.excerpt, phrase) : draft.excerpt,
    answer: injectExactPhrase(draft.answer, phrase)
  });
}
function limitExactPhrase(text, phrase, state) {
  const needle = phrase.trim();
  if (needle.length < 3) return text;
  const lowerNeedle = needle.toLowerCase();
  const lower2 = text.toLowerCase();
  let swapped = 0;
  let out = "";
  let index = 0;
  while (index < text.length) {
    const at = lower2.indexOf(lowerNeedle, index);
    if (at === -1) {
      out += text.slice(index);
      break;
    }
    const before = at === 0 ? "" : text[at - 1];
    const after = text[at + needle.length] || "";
    const bounded = !/[A-Za-z0-9]/.test(before) && !/[A-Za-z0-9]/.test(after);
    out += text.slice(index, at);
    if (!bounded) {
      out += text.slice(at, at + needle.length);
    } else if (state.left > 0) {
      state.left -= 1;
      out += text.slice(at, at + needle.length);
    } else {
      const words2 = needle.split(/\s+/);
      const slot = swapped % words2.length;
      swapped += 1;
      const varied = words2.map((word, wordIndex) => {
        if (wordIndex !== slot) return word;
        const key = word.toLowerCase().replace(/[^a-z0-9]/g, "");
        return PHRASE_SWAPS[key] || word;
      }).join(" ");
      out += varied.toLowerCase() === lowerNeedle ? words2.slice(1).join(" ") || "this work" : varied;
    }
    index = at + needle.length;
  }
  return out;
}
function limitDraftLinks(draft, ctx) {
  let internal = 0;
  let external = 0;
  const draftWords = countWords(
    [
      draft.answer,
      ...(draft.sections || []).flatMap((section) => [section == null ? void 0 : section.heading, section == null ? void 0 : section.body]),
      ...(draft.faq || []).flatMap((item) => [item == null ? void 0 : item.question, item == null ? void 0 : item.answer])
    ].filter((part) => typeof part === "string" && Boolean(part.trim())).join("\n")
  );
  const internalMax = blogInternalLinksMax(draftWords);
  const ctaUrl = draft.cta.url.trim();
  const ownHosts = new Set(((ctx == null ? void 0 : ctx.siteHosts) || []).map((host) => host.replace(/^www\./, "").toLowerCase()));
  const pathOf = (h2) => {
    if (h2.startsWith("/")) return normalizeBlogPath(h2);
    try {
      return normalizeBlogPath(new URL(h2).pathname);
    } catch (e) {
      return null;
    }
  };
  const ctaPath = ctaUrl ? pathOf(ctaUrl) : null;
  const trim = (text) => {
    const images = [];
    const withoutImages = text.replace(/!\[[^\]]*\]\([^)\s]+\)/g, (img2) => {
      images.push(img2);
      return `@@BLOGIMG${images.length - 1}@@`;
    });
    const trimmed = withoutImages.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, label2, href) => {
      if (href === ctaUrl || ctaPath && pathOf(href) === ctaPath) return whole;
      const isInternal = isBlogInternalTarget(href, ctx);
      let isExternal = false;
      if (/^https:\/\//.test(href)) {
        try {
          isExternal = !ownHosts.has(new URL(href).hostname.replace(/^www\./, "").toLowerCase());
        } catch (e) {
          isExternal = false;
        }
      }
      if (isInternal) internal += 1;
      if (isExternal) external += 1;
      if (isInternal && internal > internalMax) return label2;
      if (isExternal && external > BLOG_EXTERNAL_LINKS_MAX) return label2;
      return whole;
    });
    return trimmed.replace(/@@BLOGIMG(\d+)@@/g, (_, index) => images[Number(index)] || "");
  };
  return __spreadProps(__spreadValues({}, draft), {
    answer: trim(draft.answer),
    sections: draft.sections.map((section) => __spreadProps(__spreadValues({}, section), { body: trim(section.body) })),
    faq: draft.faq.map((item) => __spreadProps(__spreadValues({}, item), { answer: trim(item.answer) }))
  });
}
function offerLinkLabel(url) {
  try {
    const path2 = normalizeBlogPath(new URL(url).pathname);
    if (path2 === "/") return "our homepage";
    const slug = path2.split("/").filter(Boolean).pop() || "this page";
    return slug.replace(/-/g, " ");
  } catch (e) {
    return "this page";
  }
}
function pathOfHref(href) {
  if (href.startsWith("/")) return normalizeBlogPath(href);
  try {
    return normalizeBlogPath(new URL(href).pathname);
  } catch (e) {
    return null;
  }
}
function isBlogPostUrl(url) {
  const path2 = pathOfHref(url);
  return Boolean(path2 && (path2 === "/blog" || path2.startsWith("/blog/")));
}
function mergeInternalCandidates(offerUrls, relatedBlogUrls) {
  const offers = [...new Set(offerUrls.filter((url) => !isBlogPostUrl(url)))];
  const blogs = [...new Set(relatedBlogUrls.filter(isBlogPostUrl))];
  const out = [];
  while (offers.length || blogs.length) {
    if (offers.length) out.push(offers.shift());
    if (blogs.length) out.push(blogs.shift());
  }
  return out;
}
function linkedInternalPaths(bodyText, linkCtx, ctaUrl, ctaPath) {
  const paths = /* @__PURE__ */ new Set();
  for (const match of bodyText.replace(/!\[[^\]]*\]\([^)\s]+\)/g, "").matchAll(/\]\(([^)\s]+)\)/g)) {
    const href = match[1];
    if (href === ctaUrl) continue;
    if (!isBlogInternalTarget(href, linkCtx)) continue;
    const path2 = pathOfHref(href);
    if (!path2 || ctaPath && path2 === ctaPath) continue;
    paths.add(path2);
  }
  return paths;
}
function ensureBlogInternalLinks(draft, ctx) {
  const pool = allInternalLinkUrls(ctx);
  const linkCtx = linkContext(pool);
  const ctaUrl = draft.cta.url.trim();
  const ctaPath = pathOfHref(ctaUrl);
  const bodyText = composeBlogMarkdown(draft);
  const usedPaths = linkedInternalPaths(bodyText, linkCtx, ctaUrl, ctaPath);
  const siblings = (ctx.siblingLinks || []).map((l) => l.url);
  const unlinkedSiblings = siblings.filter((url) => {
    const path2 = pathOfHref(url);
    return Boolean(path2) && !usedPaths.has(path2);
  });
  const missing2 = Math.max(unlinkedSiblings.length, BLOG_INTERNAL_LINKS_MIN - usedPaths.size);
  if (missing2 <= 0) return draft;
  const pooled = mergeInternalCandidates(ctx.offerUrls, ctx.relatedBlogUrls || []).filter((url) => !siblings.includes(url));
  const candidates = [...unlinkedSiblings, ...pooled].filter((url) => {
    try {
      const path2 = pathOfHref(url);
      if (!path2 || path2 === "/") return false;
      if (ctaPath && path2 === ctaPath) return false;
      if (usedPaths.has(path2)) return false;
      return isBlogInternalTarget(url, linkCtx);
    } catch (e) {
      return false;
    }
  });
  if (!candidates.length) return draft;
  const toAdd = candidates.slice(0, missing2);
  let addIndex = 0;
  const sections = draft.sections.map((section) => {
    const url = toAdd[addIndex];
    if (!url) return section;
    const path2 = pathOfHref(url);
    if (path2 && section.body.includes(path2)) return section;
    addIndex += 1;
    const label2 = offerLinkLabel(url);
    const sentence = isBlogPostUrl(url) ? `Related reading: [${label2}](${url}).` : `See our [${label2}](${url}) for the next step on this site.`;
    return __spreadProps(__spreadValues({}, section), {
      body: `${section.body.trim()}

${sentence}`
    });
  });
  return limitDraftLinks(__spreadProps(__spreadValues({}, draft), { sections }), linkCtx);
}
var contentWords = (text) => new Set(text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3));
function pillarForDraft(draft) {
  const hay = contentWords(
    [draft.title, draft.targetQuery, draft.answer, ...draft.sections.map((s) => `${s.heading} ${s.body}`)].join(" ")
  );
  let best;
  for (const pillar of BLOG_PILLARS) {
    const score = pillar.keywords.reduce(
      (total, keyword) => total + [...contentWords(keyword)].filter((word) => hay.has(word)).length,
      0
    );
    if (score > 0 && (!best || score > best.score)) best = { id: pillar.id, score };
  }
  return best == null ? void 0 : best.id;
}
function limitDraftPhrase(draft) {
  return draft;
}
function contentProblemsForDraft(draft, markdown, secondaryKeywords, input) {
  const siteHosts = linkContext(input.offerUrls).siteHosts;
  return (0, import_rules.blogContentPublishProblems)({
    title: draft.title,
    excerpt: draft.excerpt,
    bodyMarkdown: markdown,
    seoDescription: draft.seoDescription,
    targetQuery: draft.targetQuery,
    secondaryKeywords,
    pillar: draft.pillar,
    requirePillar: Boolean(input.requirePillar || productRequiresBlogPillar(input.product || "")),
    offerUrls: input.offerUrls,
    siteHosts
  });
}
var REPAIR_SHAPE = `{"title":"","seoDescription":"","excerpt":"","category":"","pillar":"","targetQuery":"","secondaryKeywords":"","answer":"","sections":[{"heading":"","body":""}],"faq":[{"question":"","answer":""}],"cta":{"text":"","url":""}}`;
function buildRepairSystem(product) {
  const pillarRule = productRequiresBlogPillar(product || "") ? "Follow the pillars. When a PILLAR is given below, the repair stays inside it. When none is given, choose the single pillar that fits this post and return its id in pillar. One pillar per post, never a blend, never blank where pillars are in play." : "pillar: leave blank. This product does not use content pillars.";
  return [
    `You are an SEO specialist repairing one existing blog post draft so it passes the publish checklist. Return only JSON shaped like ${REPAIR_SHAPE}.`,
    "Fill in the blanks like a specialist doing the job end to end. When the search phrase, search snippet, excerpt, secondary keywords, category, or pillar is missing or failing, derive it from the post, the brand, and the search intent, and return it filled. Never hand a failing field back unchanged.",
    pillarRule,
    "Keep the current title unless it breaks a rule below. Keep every fact, name, number, and link in the CURRENT POST that is already right. Do not invent statistics, prices, results, awards, client names, guarantees, dates, quotes, or sources. You may drop a link only when the problems say there are too many.",
    "targetQuery: the primary search phrase, 3 to 6 words a buyer would type, never a full sentence or title. When TARGET QUERY below is blank, choose it from the current title and put that exact phrase in the title, the search snippet, and the opening.",
    "cta.url: copy exactly one URL from OFFER PAGES. The call to action does not count toward the internal links, so the sections still need at least 3 of their own, up to the length cap (5 up to 1,000 words, 8 over 1,000 words, 10 over 2,000 words).",
    ...buildBlogSystem(product).split("\n").slice(1),
    "secondaryKeywords: 2 to 4 comma separated phrases drawn from the post. Each one must appear word for word in the body you return."
  ].join("\n");
}
function countExactPhrase(text, phrase) {
  const needle = phrase.trim().toLowerCase();
  if (needle.length < 3) return 0;
  return text.toLowerCase().split(needle).length - 1;
}
function blogModel(cfg) {
  var _a;
  const requested = (_a = cfg.textModel) == null ? void 0 : _a.trim();
  return requested && !/mini|nano/i.test(requested) ? requested : "gpt-4o";
}
async function repairBlogPost(cfg, input) {
  if (input.marketingGate) {
    const gate = assertMarketingWriteAllowed(input.marketingGate);
    if (!gate.ok) return { ok: false, error: gate.error };
  }
  if (!cfg.openaiKey) return { ok: false, error: "Post writing is not set up (OPENAI_API_KEY)." };
  if (!input.targetQuery.trim() && !input.current.title.trim()) {
    return { ok: false, error: "No title or search phrase to repair toward." };
  }
  const repairBrief = input.targetQuery.trim() ? blogTargetPhraseBriefProblem(input.targetQuery) : null;
  if (repairBrief) return { ok: false, error: `The target phrase is a brief, not a search phrase: ${repairBrief}. Replace it with the words a buyer would search for.` };
  if (!input.offerUrls.length) return { ok: false, error: "No offer pages to link to." };
  const model = blogModel(cfg);
  const messages = [
    { role: "system", content: buildRepairSystem(input.product) },
    {
      role: "user",
      content: [
        context(input),
        `CURRENT TITLE: ${input.current.title}`,
        input.current.seoDescription ? `CURRENT SEARCH SNIPPET: ${input.current.seoDescription}` : "",
        input.current.secondaryKeywords ? `CURRENT SECONDARY KEYWORDS: ${input.current.secondaryKeywords}` : "",
        `PROBLEMS TO FIX:
${input.problems.map((problem) => `- ${problem}`).join("\n")}`,
        `CURRENT POST (Markdown):
${input.current.bodyMarkdown.slice(0, 14e3)}`
      ].filter(Boolean).join("\n")
    }
  ];
  const pool = allInternalLinkUrls(input);
  const scoreDraft = (draftIn, secondarySource) => {
    let draft = ensureBlogInternalLinks(ensurePhrasePlacement(draftIn), {
      offerUrls: input.offerUrls,
      relatedBlogUrls: input.relatedBlogUrls,
      siblingLinks: input.siblingLinks
    });
    if (!draft.pillar && input.requirePillar) {
      const picked = pillarForDraft(draft);
      if (picked) draft = __spreadProps(__spreadValues({}, draft), { pillar: picked });
    }
    const markdown = composeBlogMarkdown(draft);
    const secondaryKeywords = resolveSecondaryKeywords(secondarySource, markdown, draft.targetQuery);
    const problems = [
      ...validateBlogPostDraft(draft, linkContext(pool)).map((p) => `${p.field}: ${p.message}`),
      ...contentProblemsForDraft(draft, markdown, secondaryKeywords, {
        offerUrls: input.offerUrls,
        product: input.product,
        requirePillar: input.requirePillar
      })
    ];
    if (input.pillar && draft.pillar !== input.pillar) {
      problems.push("pillar: assign exactly one content pillar");
    }
    if (productRequiresBlogPillar(input.product || "") && !draft.pillar) {
      problems.push("pillar: assign exactly one content pillar");
    }
    if (!input.pillar && input.requirePillar && !draft.pillar) {
      problems.push("pillar: choose the single content pillar that fits this post and return its id");
    }
    if (draft.cta.url) {
      const matched = matchOfferUrl(draft.cta.url, input.offerUrls);
      if (matched) draft.cta.url = matched;
      else problems.push("cta.url: must be copied exactly from OFFER PAGES");
    }
    const secondaries = secondaryKeywords.split(/[,;\n]/).map((item) => item.trim()).filter(Boolean);
    const present = secondaries.filter((phrase) => countExactPhrase(markdown, phrase) > 0);
    if (present.length < 2) {
      problems.push("secondaryKeywords: return 2 to 4 secondary phrases that appear word for word in the body");
    }
    return {
      draft,
      markdown,
      secondaryKeywords: present.join(", "),
      problems: [...new Set(problems)],
      words: countWords(markdown)
    };
  };
  let best = null;
  for (let attempt = 0; attempt < 7; attempt++) {
    const raw = await chatJson(cfg, { model, temperature: 0.5, messages });
    if (!raw) {
      if (attempt >= 6) break;
      continue;
    }
    const chosen = dashless2(raw.targetQuery);
    const query = fitBlogTargetQuery(
      input.targetQuery.trim() || (chosen && chosen.split(/\s+/).length <= 8 ? chosen : input.current.title.trim().split(/\s+/).slice(0, 6).join(" "))
    );
    const entry = scoreDraft(
      limitDraftLinks(limitDraftPhrase(normalizeWrittenBlog(raw, query, input.pillar)), linkContext(pool)),
      [typeof raw.secondaryKeywords === "string" ? raw.secondaryKeywords : "", input.current.secondaryKeywords || ""].filter(Boolean).join(", ")
    );
    if (!entry.problems.length) {
      return {
        ok: true,
        draft: entry.draft,
        markdown: entry.markdown,
        minutes: blogReadingMinutes(entry.draft),
        model,
        secondaryKeywords: entry.secondaryKeywords
      };
    }
    if (!best || entry.problems.length < best.problems.length || entry.problems.length === best.problems.length && entry.words > best.words) {
      best = entry;
    }
    const onlyWordCount = entry.problems.length === 1 && /words \(has \d+\)/.test(entry.problems[0]);
    if (attempt >= 4 && !onlyWordCount) break;
    if (attempt >= 6) break;
    const sectionCounts = entry.draft.sections.map((section, index) => `section ${index + 1} "${section.heading}": ${countWords(section.body)} words`).join("; ");
    messages.push(
      { role: "assistant", content: JSON.stringify(raw) },
      {
        role: "user",
        content: [
          `Fix these problems and return the full JSON again: ${entry.problems.join("; ")}`,
          `Your section lengths now: ${sectionCounts}. Every section body must be 200 to 260 words, so the whole post lands between 1250 and 1450 words. Expand each short section with concrete steps, worked detail from the brand context, and the objections a reader raises. Do not pad, do not repeat yourself, and do not summarize the current post back shorter.`,
          entry.problems.some((p) => /^title:/.test(p)) ? "Rewrite the title yourself as a natural English headline that contains the exact target query and promises a benefit. Do not put a verb in front of a fragment, do not end it with a period, and use one capitalization style." : "",
          "Put the exact targetQuery in the title, the seoDescription, and the answer. In the section bodies, use natural variants and related concepts instead of repeating it.",
          "Include one real markdown comparison table (header, separator, 3 to 5 rows) that helps the reader decide.",
          "Count the links as you write: at least 3 markdown links to OFFER PAGES or other posts on this site, up to the length cap (5 up to 1,000 words, 8 over 1,000 words, 10 over 2,000 words), and 2 to 3 markdown links to real https sources. Every extra link is a failure."
        ].filter(Boolean).join("\n")
      }
    );
  }
  if (best) {
    const finalized = scoreDraft(
      best.draft,
      [best.secondaryKeywords, input.current.secondaryKeywords || ""].filter(Boolean).join(", ")
    );
    return __spreadValues({
      ok: true,
      draft: finalized.draft,
      markdown: finalized.markdown,
      minutes: blogReadingMinutes(finalized.draft),
      model,
      secondaryKeywords: finalized.secondaryKeywords
    }, finalized.problems.length ? { remaining: finalized.problems } : {});
  }
  return {
    ok: false,
    error: "The writer did not return a repaired draft. Try Fix the gaps again."
  };
}
function withBlogImages(markdown, pictures) {
  if (!pictures.length) return markdown;
  const imageBlock = (picture) => `![${picture.alt}](${picture.url})`;
  const blocks = markdown.split(/\n{2,}/);
  const out = [];
  const targets = /* @__PURE__ */ new Set([2, 4]);
  let section = 0;
  let awaitingParagraph = false;
  let used = 0;
  for (const block of blocks) {
    out.push(block);
    if (/^##(?!#)\s/.test(block)) {
      if (/^##\s+Frequently asked questions/i.test(block)) {
        awaitingParagraph = false;
      } else {
        section += 1;
        awaitingParagraph = targets.has(section);
      }
      continue;
    }
    if (awaitingParagraph && used < pictures.length && !block.startsWith("#") && !block.startsWith("![")) {
      out.push(imageBlock(pictures[used]));
      used += 1;
      awaitingParagraph = false;
    }
  }
  if (used < pictures.length) {
    const rest = pictures.slice(used).map(imageBlock);
    const faqIndex = out.findIndex((block) => /^##\s+Frequently asked questions/i.test(block));
    if (faqIndex >= 0) out.splice(faqIndex, 0, ...rest);
    else out.push(...rest);
  }
  return out.join("\n\n");
}
var SECONDARY_STOP = /* @__PURE__ */ new Set([
  "about",
  "after",
  "again",
  "also",
  "because",
  "before",
  "being",
  "both",
  "could",
  "does",
  "each",
  "even",
  "from",
  "have",
  "here",
  "into",
  "just",
  "like",
  "make",
  "many",
  "more",
  "most",
  "much",
  "must",
  "only",
  "other",
  "over",
  "same",
  "should",
  "some",
  "such",
  "than",
  "that",
  "their",
  "them",
  "then",
  "there",
  "these",
  "they",
  "this",
  "those",
  "through",
  "very",
  "want",
  "were",
  "what",
  "when",
  "where",
  "which",
  "while",
  "will",
  "with",
  "would",
  "your",
  "yours",
  "every",
  "need",
  "needs",
  "using",
  "used",
  "uses"
]);
function countLiteral(haystack, phrase) {
  const needle = phrase.trim().toLowerCase();
  if (needle.length < 3) return 0;
  return haystack.toLowerCase().split(needle).length - 1;
}
function resolveSecondaryKeywords(modelValue, markdown, targetQuery) {
  const query = targetQuery.trim().toLowerCase();
  const picked = [];
  const add = (phrase) => {
    const clean2 = phrase.replace(/\s+/g, " ").trim();
    const key = clean2.toLowerCase();
    if (clean2.length < 4 || key === query || picked.some((p) => p.toLowerCase() === key)) return;
    if (countLiteral(markdown, clean2) < 1) return;
    picked.push(clean2);
  };
  if (typeof modelValue === "string") {
    for (const part of dashless2(modelValue).split(/[,;\n]/)) add(part);
  }
  if (picked.length >= 2) return picked.slice(0, 4).join(", ");
  const text = markdown.replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").toLowerCase();
  const queryWords2 = new Set(query.match(/[a-z][a-z'-]+/g) || []);
  const counts = /* @__PURE__ */ new Map();
  for (const chunk of text.split(/[^a-z'\- ]+/)) {
    const words2 = chunk.split(" ").filter(Boolean);
    for (let i = 0; i + 1 < words2.length; i++) {
      const a = words2[i];
      const b = words2[i + 1];
      if (a.length < 4 || b.length < 4 || SECONDARY_STOP.has(a) || SECONDARY_STOP.has(b)) continue;
      if (queryWords2.has(a) && queryWords2.has(b)) continue;
      const phrase = `${a} ${b}`;
      counts.set(phrase, (counts.get(phrase) || 0) + 1);
    }
  }
  const ranked = [...counts.entries()].sort((x, y) => y[1] - x[1]).map(([phrase]) => phrase);
  for (const phrase of ranked) {
    if (picked.length >= 3) break;
    add(phrase);
  }
  return picked.slice(0, 4).join(", ");
}
async function writeBlogPost(cfg, input) {
  var _a;
  if (input.marketingGate) {
    const gate = assertMarketingWriteAllowed(input.marketingGate);
    if (!gate.ok) return { ok: false, error: gate.error };
  }
  if (!cfg.openaiKey) return { ok: false, error: "Post writing is not set up (OPENAI_API_KEY)." };
  if (!input.targetQuery.trim()) return { ok: false, error: "No topic to write about." };
  const brief = blogTargetPhraseBriefProblem(input.targetQuery);
  if (brief) return { ok: false, error: `The target phrase is a brief, not a search phrase: ${brief}. Replace it with the words a buyer would search for.` };
  if (!input.offerUrls.length) return { ok: false, error: "No offer pages to link to." };
  const fittedQuery = fitBlogTargetQuery(input.targetQuery.trim());
  const writeInput = fittedQuery === input.targetQuery.trim() ? input : __spreadProps(__spreadValues({}, input), { targetQuery: fittedQuery });
  const model = blogModel(cfg);
  const messages = [
    {
      role: "system",
      content: buildBlogSystem(writeInput.product) + (((_a = writeInput.directionBlock) == null ? void 0 : _a.trim()) ? `

Brand kit and direction for this post (follow it within the rules above):
${writeInput.directionBlock.trim().slice(0, 4e3)}` : "")
    },
    { role: "user", content: context(writeInput) }
  ];
  let lastProblems = "";
  let best = null;
  for (let attempt = 0; attempt < WRITE_MAX_ATTEMPTS; attempt++) {
    const raw = await chatJson(cfg, { model, temperature: 0.6, messages });
    if (!raw) {
      const error = "The writer did not answer. Try again later.";
      return best ? { ok: false, error, partial: stripWords(best) } : { ok: false, error };
    }
    const pool = allInternalLinkUrls(writeInput);
    const draft = ensureBlogInternalLinks(
      ensurePhrasePlacement(
        limitDraftLinks(
          limitDraftPhrase(normalizeWrittenBlog(raw, writeInput.targetQuery, writeInput.pillar)),
          linkContext(pool)
        )
      ),
      {
        offerUrls: writeInput.offerUrls,
        relatedBlogUrls: writeInput.relatedBlogUrls,
        siblingLinks: writeInput.siblingLinks
      }
    );
    if (draft.cta.url) {
      const matched = matchOfferUrl(draft.cta.url, writeInput.offerUrls);
      if (matched) draft.cta.url = matched;
    }
    const markdown = composeBlogMarkdown(draft);
    const secondaryKeywords = resolveSecondaryKeywords(raw.secondaryKeywords, markdown, writeInput.targetQuery);
    const problems = [
      ...validateBlogPostDraft(draft, linkContext(pool)).map((p) => `${p.field}: ${p.message}`),
      ...contentProblemsForDraft(draft, markdown, secondaryKeywords, {
        offerUrls: writeInput.offerUrls,
        product: writeInput.product
      })
    ];
    if (writeInput.pillar && draft.pillar !== writeInput.pillar) {
      problems.push("pillar: assign exactly one content pillar");
    }
    if (draft.cta.url && !matchOfferUrl(draft.cta.url, writeInput.offerUrls)) {
      problems.push("cta.url: must be copied exactly from OFFER PAGES");
    }
    const uniqueProblems = [...new Set(problems)];
    if (!uniqueProblems.length) {
      return { ok: true, draft, markdown, minutes: blogReadingMinutes(draft), model, secondaryKeywords };
    }
    lastProblems = uniqueProblems.join("; ");
    const words2 = countWords(markdown);
    if (!best || uniqueProblems.length < best.problems.length || uniqueProblems.length === best.problems.length && words2 > best.words) {
      best = {
        draft,
        markdown,
        minutes: blogReadingMinutes(draft),
        secondaryKeywords,
        problems: uniqueProblems,
        words: words2
      };
    }
    const onlyWordCount = uniqueProblems.length === 1 && /words \(has \d+\)/.test(uniqueProblems[0]);
    if (attempt >= 2 && !onlyWordCount) break;
    messages.push(
      { role: "assistant", content: JSON.stringify(raw) },
      {
        role: "user",
        content: [
          `Fix these problems and return the full JSON again: ${lastProblems}`,
          uniqueProblems.some((p) => /words \(has/.test(p) || /1200 to 2500/.test(p)) ? `Your section lengths now: ${sectionLengths(draft)}. Every section body must be 200 to 260 words so the post lands between 1300 and 1600 words. Expand each short section with concrete steps, worked detail from the brand context, and the objections a reader raises. Do not pad, do not repeat yourself, and do not shorten anything that already passes.` : "",
          uniqueProblems.some((p) => /^title:/.test(p)) ? "Rewrite the title yourself as a natural English headline that contains the exact target query and promises a benefit. Do not put a verb in front of a fragment, do not end it with a period, and use one capitalization style." : "",
          uniqueProblems.some((p) => /comparison table/i.test(p)) ? "Add one real markdown comparison table with a header row, a separator row, and 3 to 5 data rows that help the reader decide." : ""
        ].filter(Boolean).join("\n")
      }
    );
  }
  return __spreadValues({
    ok: false,
    error: `The draft did not meet the rules (${lastProblems.slice(0, 240)}).`
  }, best ? { partial: stripWords(best) } : {});
}
var WRITE_MAX_ATTEMPTS = 5;
function stripWords(best) {
  return {
    draft: best.draft,
    markdown: best.markdown,
    minutes: best.minutes,
    secondaryKeywords: best.secondaryKeywords,
    problems: best.problems
  };
}
function sectionLengths(draft) {
  return draft.sections.map((section, index) => `section ${index + 1} "${section.heading}": ${countWords(section.body)} words`).join("; ");
}

// src/ai/clusters.ts
init_openai();

// src/ai/topics.ts
var MAX_WAITING_AI_DRAFTS = 4;
function isoWeekKey(now = /* @__PURE__ */ new Date()) {
  const d2 = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const day = d2.getUTCDay() || 7;
  d2.setUTCDate(d2.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d2.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d2.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return `${d2.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
var norm3 = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
function freshBlogTopics(opts) {
  var _a, _b, _c;
  const used = new Set(opts.used.map(norm3));
  const brand = opts.brandTerms.map(norm3).filter(Boolean);
  const fresh = (q) => {
    const n = norm3(q);
    if (n.length < 8 || used.has(n) || brand.some((b) => n.includes(b))) return false;
    if (/^(i|we|yes|no|ok|okay|maybe|not sure)\b/.test(n)) return false;
    const words2 = n.match(/[a-z0-9']+/g) || [];
    return words2.length >= 3 && words2.some((word) => word.length >= 4);
  };
  const ideas = [...opts.ideas].filter((i) => i.status === "idea" && fresh(i.query)).sort((a, b) => b.impressions - a.impressions).map((i) => ({ query: i.query.trim(), source: "search-console" }));
  const fromKit = [...((_a = opts.kit.icp) == null ? void 0 : _a.pains) || [], ...((_c = (_b = opts.kit.growth) == null ? void 0 : _b.smm) == null ? void 0 : _c.angles) || []].map((s) => String(s || "").trim()).filter(fresh).map((query) => ({ query, source: "brand-kit" }));
  const seen = /* @__PURE__ */ new Set();
  return [...ideas, ...fromKit].filter((t) => !seen.has(norm3(t.query)) && Boolean(seen.add(norm3(t.query))));
}
function pickBlogTopic(opts) {
  const next = nextClusterPost(opts.clusters || [], opts.used);
  if (next) {
    return { query: next.post.query, from: "cluster", cluster: blogPostClusterRef(next.cluster, next.post.position) };
  }
  const reserved = (opts.clusters || []).flatMap((c) => c.posts.map((p) => p.query));
  const topic = freshBlogTopics(__spreadProps(__spreadValues({}, opts), { used: [...opts.used, ...reserved] }))[0];
  return topic ? { query: topic.query, from: topic.source } : null;
}
function pickSocialTopics(opts) {
  var _a, _b, _c, _d, _e;
  const lists = [(_b = (_a = opts.kit.growth) == null ? void 0 : _a.smm) == null ? void 0 : _b.angles, (_d = (_c = opts.kit.growth) == null ? void 0 : _c.ads) == null ? void 0 : _d.hooks, (_e = opts.kit.icp) == null ? void 0 : _e.pains].map(
    (l) => (l || []).map((s) => String(s || "").trim()).filter((s) => s.length >= 8)
  );
  const kitTopics = [];
  const seen = /* @__PURE__ */ new Set();
  for (let i = 0; lists.some((l) => i < l.length); i++) {
    for (const l of lists) {
      const t = l[i];
      if (t && !seen.has(norm3(t))) {
        seen.add(norm3(t));
        kitTopics.push(t);
      }
    }
  }
  const capabilityTopics = [];
  for (const cap of opts.capabilities || []) {
    const t = capabilityTopic(cap);
    if (t.length >= 8 && !seen.has(norm3(t))) {
      seen.add(norm3(t));
      capabilityTopics.push(t);
    }
  }
  const all = [...capabilityTopics, ...kitTopics];
  const used = new Set(opts.used.map(norm3));
  const fresh = all.filter((t) => !used.has(norm3(t)));
  const stale = all.filter((t) => used.has(norm3(t)));
  return [...fresh, ...stale].slice(0, Math.max(0, opts.count));
}

// src/ai/clusters.ts
var norm4 = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
var STOPWORDS = new Set(
  "a an and are as at be best by can do does for from get how i if in is it my of on or our the to vs we what when where which who why with you your without into about".split(
    " "
  )
);
function words(text) {
  return [
    ...new Set(
      (norm4(text).match(/[a-z0-9]+/g) || []).filter((w) => w.length > 2 && !STOPWORDS.has(w)).map((w) => w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w)
    )
  ];
}
function groupBlogThemes(opts) {
  const reserved = (opts.existing || []).flatMap((c) => c.posts.map((p) => p.query));
  let pool = freshBlogTopics(__spreadProps(__spreadValues({}, opts), { used: [...opts.used, ...reserved] })).map((t) => __spreadProps(__spreadValues({}, t), { words: words(t.query) }));
  const groups = [];
  const taken = new Set((opts.existing || []).map((c) => norm4(c.theme)));
  const realMax = BLOG_CLUSTER_MAX_POSTS - 1;
  const realMin = BLOG_CLUSTER_MIN_POSTS - 1;
  for (; ; ) {
    const scores = /* @__PURE__ */ new Map();
    pool.forEach((t, index) => {
      for (const w of t.words) {
        const s = scores.get(w);
        if (s) s.count++;
        else scores.set(w, { count: 1, first: index });
      }
    });
    const best = [...scores.entries()].filter(([w, s]) => s.count >= realMin && !taken.has(w)).sort((a, b) => a[1].first - b[1].first || b[1].count - a[1].count)[0];
    if (!best) return groups;
    const [theme] = best;
    const members = pool.filter((t) => t.words.includes(theme)).slice(0, realMax);
    groups.push({ theme, topics: members.map(({ query, source }) => ({ query, source })) });
    taken.add(theme);
    pool = pool.filter((t) => !members.includes(t));
  }
}
var CHECKLIST_RE = /\b(checklist|trial|demo|evaluat\w*|compar\w*)\b/i;
var clean = (v, max = 240) => (typeof v === "string" ? v.replace(/\s*[–—]\s*/g, ", ").replace(/\s+/g, " ").trim() : "").slice(0, max);
function assembleBlogCluster(opts) {
  var _a;
  const [hub, ...rest] = opts.group.topics;
  const checklist = rest.find((t) => CHECKLIST_RE.test(t.query));
  const spokes = [
    ...rest.filter((t) => t !== checklist),
    checklist || { query: `${opts.group.theme} evaluation checklist`, source: "checklist" }
  ];
  const rows = new Map((opts.rows || []).map((r) => [norm4(clean(r.query)), r]));
  const posts = [hub, ...spokes].map((topic, index) => {
    const row = rows.get(norm4(topic.query)) || {};
    const isHub = index === 0;
    const isLast = index === spokes.length;
    const modelWords = Array.isArray(row.keywords) ? row.keywords.map((k) => clean(k, 80)).filter(Boolean) : [];
    const keywords = [...new Set(modelWords.length >= 3 ? modelWords : [topic.query, ...modelWords])].slice(0, isHub ? 3 : 5);
    const angle = clean(row.angle) || (isHub ? `The complete guide to ${topic.query}` : isLast ? `A checklist for evaluating or trialing ${opts.brandName}` : `A practical answer to: ${topic.query}`);
    return __spreadValues({
      role: isHub ? "hub" : "spoke",
      position: index + 1,
      query: topic.query,
      source: topic.source,
      angle,
      keywords
    }, isHub ? { conversionRole: clean(row.conversionRole) || `Lead readers to evaluate ${opts.brandName} for ${opts.group.theme}.` } : {
      tip: clean(row.tip) || (isLast ? "Score each item during a trial before deciding." : "End with one step the reader can take today.")
    });
  });
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  return {
    id: `${opts.group.theme}-${now.getTime().toString(36)}`,
    theme: opts.group.theme,
    createdAt: now.toISOString(),
    posts,
    links: blogClusterLinkPlan(posts.length)
  };
}
async function outlineBlogCluster(cfg, opts) {
  var _a, _b, _c;
  const draft = assembleBlogCluster(opts);
  if (!cfg.openaiKey) return draft;
  const raw = await chatJson(cfg, {
    model: opts.model || "gpt-4o-mini",
    temperature: 0.4,
    messages: [
      {
        role: "system",
        content: 'You plan one blog topic cluster: a hub post and its supporting spoke posts. Return only JSON {"posts":[{"query":"","angle":"","keywords":[],"tip":"","conversionRole":""}]}. Copy each query exactly. Hub: a target angle, 3 core keywords, and conversionRole (how it leads readers to evaluate the offer). Each spoke: an angle, 3 to 5 long-tail keywords phrased as practical day-one questions, and tip (a quick win for the reader). The last spoke is an evaluation or trial checklist for this product. Use only the brand context. No income claims, no statistics, no em dashes.'
      },
      {
        role: "user",
        content: [
          `BRAND: ${opts.brandName}`,
          `POSITIONING: ${((_a = opts.kit.positioning) == null ? void 0 : _a.statement) || ""} ${((_b = opts.kit.positioning) == null ? void 0 : _b.uvp) || ""}`.trim(),
          `AUDIENCE: ${((_c = opts.kit.icp) == null ? void 0 : _c.summary) || ""}`,
          `THEME: ${opts.group.theme}`,
          ...draft.posts.map((p) => `${p.role.toUpperCase()}: ${p.query}`)
        ].join("\n")
      }
    ]
  }).catch(() => null);
  const rows = Array.isArray(raw == null ? void 0 : raw.posts) ? raw.posts : [];
  return __spreadProps(__spreadValues({}, assembleBlogCluster(__spreadProps(__spreadValues({}, opts), { rows }))), { id: draft.id, createdAt: draft.createdAt });
}
function plannedClusterQueries(cluster) {
  return cluster.posts.filter((p) => p.source === "search-console").map((p) => p.query);
}
function nextClusterPost(clusters, used) {
  const done = new Set(used.map(norm4));
  for (const cluster of [...clusters].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    const post = [...cluster.posts].sort((a, b) => a.position - b.position).find((p) => !p.slug && !done.has(norm4(p.query)));
    if (post) return { cluster, post };
  }
  return null;
}
function clusterBrief(cluster, post) {
  return [
    `THEME: ${cluster.theme}. This is ${post.role === "hub" ? "the hub (pillar) post" : `supporting post ${post.position - 1}`} of a ${cluster.posts.length} post set.`,
    `ANGLE: ${post.angle}`,
    `KEYWORDS TO COVER: ${post.keywords.join("; ")}`,
    post.tip ? `QUICK WIN TO INCLUDE: ${post.tip}` : "",
    post.conversionRole ? `CONVERSION ROLE: ${post.conversionRole}` : "",
    post.role === "hub" ? `Give each of these subtopics its own section: ${cluster.posts.filter((p) => p.role === "spoke").map((p) => p.query).join("; ")}` : ""
  ].filter(Boolean).join("\n");
}
function clusterSiblingLinks(cluster, position, liveUrls) {
  return cluster.links.filter((l) => l.from === position && liveUrls.has(l.to)).map((l) => {
    const target = cluster.posts.find((p) => p.position === l.to);
    return { url: liveUrls.get(l.to), anchor: target.query, about: `${target.query} ${target.angle}` };
  });
}
function linkPath(url) {
  try {
    return new URL(url, "https://x.invalid").pathname.replace(/\/$/, "");
  } catch (e) {
    return url;
  }
}
function applyClusterLinks(markdown, links) {
  const parts = markdown.split(/^(?=## )/m);
  const linked = new Set([...markdown.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => linkPath(m[1])));
  for (const link of links) {
    if (linked.has(linkPath(link.url))) continue;
    const wanted = words(link.about);
    let target = -1;
    let top = 0;
    parts.forEach((part, index) => {
      if (!part.startsWith("## ") || /^## (conclusion|frequently asked|faq)/i.test(part)) return;
      const heading = words(part.split("\n")[0]);
      const body = words(part);
      const score = wanted.reduce((n, w) => n + (heading.includes(w) ? 3 : body.includes(w) ? 1 : 0), 0);
      if (score > top || target < 0) {
        top = score;
        target = index;
      }
    });
    if (target < 0) target = 0;
    const trailing = parts[target].match(/\s*$/)[0];
    parts[target] = `${parts[target].trimEnd()}

Related reading: [${link.anchor}](${link.url}).${trailing || "\n"}`;
    linked.add(linkPath(link.url));
  }
  return parts.join("");
}

// src/ai/blog-pictures.ts
init_openai();

// src/ai/site-images.ts
init_client_site_proof();
init_feature_proof();
init_pavilion_marketing_ban();
init_openai();
var SKIP_IMG = /(logo|icon|favicon|avatar|sprite|opengraph-image|twitter-image|org_riverside|demo\.onpavilion)/i;
var RASTER = /\.(jpe?g|png)$/i;
var MAX_BYTES = 8 * 1024 * 1024;
var PAVILION_PRODUCT_GALLERY = featureProofForBrand("pavilion");
function shouldSkipSiteImage(url, alt) {
  const path2 = url.split("?")[0] || url;
  const hay = `${url} ${alt}`;
  if (isBannedPavilionMarketingSource(hay) || isBannedPavilionMarketingSource(path2)) return true;
  if (FEATURE_PROOF_PATH.test(path2) || CLIENT_SITE_PROOF_PATH.test(path2) || /\/gallery\/(features|clients)\//i.test(path2)) {
    return false;
  }
  if (SKIP_IMG.test(hay)) return true;
  return false;
}
function siteImageKey(url) {
  try {
    const u = new URL(url.trim());
    return `${bareHost2(u.hostname)}${u.pathname.replace(/\/+$/, "").toLowerCase()}`;
  } catch (e) {
    return url.trim().toLowerCase();
  }
}
function skipKeys(urls) {
  return new Set((urls || []).map(siteImageKey).filter(Boolean));
}
function pavilionGalleryPreferUrls(topic) {
  return featureProofPreferUrls("pavilion", topic);
}
function nextPavilionGalleryImage(topic, excludeUrls = []) {
  return nextFeatureProofImage("pavilion", topic, excludeUrls, siteImageKey);
}
function bareHost2(host) {
  return host.replace(/^www\./i, "").toLowerCase();
}
function resolveImage(raw, base) {
  try {
    const u = new URL(raw.replace(/&amp;/g, "&"), base);
    if (u.pathname === "/_next/image") {
      const inner = u.searchParams.get("url");
      return inner ? new URL(inner, base).toString() : null;
    }
    return u.toString();
  } catch (e) {
    return null;
  }
}
function attr(tag, name) {
  var _a;
  return ((_a = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))) == null ? void 0 : _a[1]) || "";
}
function imagesInHtml(html, page, domain) {
  var _a;
  const found = [];
  const ogAlt = ((_a = html.match(/<meta[^>]+property="og:image:alt"[^>]+content="([^"]*)"/i)) == null ? void 0 : _a[1]) || "";
  for (const m of html.matchAll(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/gi)) {
    const url = resolveImage(m[1], page);
    if (url) found.push({ url, alt: ogAlt, page });
  }
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const url = resolveImage(attr(m[0], "src"), page);
    if (url) found.push({ url, alt: attr(m[0], "alt"), page });
  }
  const host = bareHost2(domain);
  return found.filter((img2) => {
    const u = new URL(img2.url);
    return bareHost2(u.hostname) === host && RASTER.test(u.pathname) && !shouldSkipSiteImage(u.pathname, img2.alt);
  });
}
async function collectSiteImages(cfg, input) {
  var _a;
  const get = aiFetch({ openaiKey: "", fetch: cfg.fetch });
  const pages = [.../* @__PURE__ */ new Set([input.link, ...input.pages])].slice(0, 40);
  const lists = await Promise.all(
    pages.map(async (page) => {
      try {
        const res = await get(page, { signal: AbortSignal.timeout(4e3) });
        return res.ok ? imagesInHtml(await res.text(), page, input.domain) : [];
      } catch (e) {
        return [];
      }
    })
  );
  const byUrl = /* @__PURE__ */ new Map();
  for (const img2 of lists.flat()) if (!byUrl.has(img2.url)) byUrl.set(img2.url, img2);
  let linkPath2 = "";
  try {
    linkPath2 = new URL(input.link).pathname;
  } catch (e) {
  }
  const words2 = `${input.topic} ${linkPath2}`.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3);
  const score = (img2) => {
    const hay = `${img2.url} ${img2.alt} ${img2.page}`.toLowerCase();
    return (img2.page === input.link ? 10 : 0) + words2.filter((w) => hay.includes(w)).length;
  };
  return [...byUrl.values()].sort((a, b) => score(b) - score(a)).slice(0, (_a = input.limit) != null ? _a : 8);
}
async function pickSiteImage(cfg, input) {
  if (!cfg.openaiKey) return null;
  const skip2 = skipKeys(input.excludeUrls);
  const brand = featureProofBrandForDomain(input.domain);
  const proof = brand ? featureProofForBrand(brand) : [];
  const clientProof = clientSiteProofForDomain(input.domain);
  if (skip2.size > 0) {
    if (brand) {
      const next = nextFeatureProofImage(brand, input.topic, input.excludeUrls || [], siteImageKey, input.blockedKeys || []);
      if (next) {
        const scene = await fetchSiteScene(cfg, next.url, true);
        if (scene) return scene;
      }
    }
    if (clientProof.length) {
      const next = nextClientSiteProofImage(input.domain, input.excludeUrls || [], siteImageKey);
      if (next) {
        const scene = await fetchSiteScene(cfg, next.url, true);
        if (scene) return scene;
      }
    }
  }
  const preferOrder = [
    ...input.preferUrls || [],
    ...brand ? featureProofPreferUrls(brand, input.topic) : [],
    ...clientSiteProofPreferUrls(input.domain, input.topic)
  ].map((u) => u.trim()).filter(Boolean).filter((u) => !(brand && isClientSiteAssetUrl(u))).filter((u, i, arr) => arr.indexOf(u) === i);
  const prefer = new Set(preferOrder);
  const collected = (await collectSiteImages(cfg, input)).filter(
    (c) => !skip2.has(siteImageKey(c.url)) && !(brand && isClientSiteAssetUrl(c.url))
  );
  for (const g of [...proof, ...clientProof]) {
    if (skip2.has(siteImageKey(g.url)) || collected.some((c) => siteImageKey(c.url) === siteImageKey(g.url))) continue;
    collected.push({ url: g.url, alt: g.alt, page: g.page });
  }
  for (const url of preferOrder) {
    if (skip2.has(siteImageKey(url)) || collected.some((c) => siteImageKey(c.url) === siteImageKey(url))) continue;
    if (shouldSkipSiteImage(url, "product proof")) continue;
    const gallery = proof.find((g) => g.url === url) || clientProof.find((g) => g.url === url);
    collected.unshift(gallery || { url, alt: "Product proof", page: input.link });
  }
  const preferRank = (url) => {
    const i = preferOrder.indexOf(url);
    return i === -1 ? 999 : i;
  };
  const candidates = prefer.size ? [...collected].sort((a, b) => preferRank(a.url) - preferRank(b.url)) : collected;
  if (!candidates.length) {
    if (brand) {
      const next = nextFeatureProofImage(brand, input.topic, input.excludeUrls || [], siteImageKey, input.blockedKeys || []);
      if (next) return fetchSiteScene(cfg, next.url, true);
    }
    if (clientProof.length) {
      const next = nextClientSiteProofImage(input.domain, input.excludeUrls || [], siteImageKey);
      if (next) return fetchSiteScene(cfg, next.url, true);
    }
    return null;
  }
  const visionPool = candidates.slice(0, 8);
  const parsed = await chatJson(cfg, {
    model: visionModel(cfg),
    temperature: 0,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: [
              `Social post hook: ${input.draft.hook}`,
              `Post topic: ${input.topic}`,
              `Planned scene: ${input.draft.visual.concept}`,
              `Candidate images from the brand's own site, numbered 0 to ${visionPool.length - 1}:`,
              ...visionPool.map((c, i) => `${i}: ${c.alt || "(no alt text)"} (${c.url})`),
              "Pick the one image that clearly fits this post and looks good under a headline band.",
              "Product UI screenshots (member portal, Client Staff, Brand Staff, public site) are always acceptable.",
              "Do not reject product screenshots for having UI chrome or readable interface text.",
              "Match surface to topic when possible (Staff, member portal, SEO, Social, etc.).",
              "Reject logos and anything off topic. Prefer a product screenshot over rejecting all options.",
              'Return JSON {"index": number, "hasText": boolean, "reason": string}. Use index -1 only when every candidate is a logo.',
              "hasText: true when the chosen image already shows a headline or any large readable text."
            ].join("\n")
          },
          ...visionPool.map((c) => ({ type: "image_url", image_url: { url: c.url, detail: "low" } }))
        ]
      }
    ]
  });
  const index = parsed ? Number(parsed.index) : NaN;
  const chosen = Number.isInteger(index) ? visionPool[index] : void 0;
  if (chosen) {
    const scene = await fetchSiteScene(cfg, chosen.url, (parsed == null ? void 0 : parsed.hasText) !== false);
    if (scene) return scene;
  }
  if (brand) {
    const next = nextFeatureProofImage(brand, input.topic, input.excludeUrls || [], siteImageKey, input.blockedKeys || []);
    if (next) return fetchSiteScene(cfg, next.url, true);
  }
  return null;
}
async function fetchSiteScene(cfg, url, hasOwnText) {
  try {
    const img2 = await aiFetch(cfg)(url, { signal: AbortSignal.timeout(6e3) });
    const mime = (img2.headers.get("content-type") || "").split(";")[0].trim();
    if (!img2.ok || !/^image\/(jpeg|png)$/.test(mime)) return null;
    const bytes = Buffer.from(await img2.arrayBuffer());
    if (!bytes.length || bytes.length > MAX_BYTES) return null;
    return { bytes, mime, url, hasOwnText };
  } catch (e) {
    return null;
  }
}

// src/ai/image.ts
init_production_switch();
var import_resvg_js = require("@resvg/resvg-js");
var import_satori = __toESM(require("satori"), 1);
init_creative_specs();

// src/image-overlay.ts
init_dist();
var OVERLAY_TEXT_MAX = 48;
function postOverlayText(overlayText, fallback) {
  const pick = (raw) => {
    const text = String(raw || "").replace(/https?:\/\/\S+/g, "").replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").trim();
    if (!text) return "";
    const first = text.split(new RegExp("(?<=[.!?])\\s"))[0] || text;
    if (first.length <= OVERLAY_TEXT_MAX) return first.replace(/[.,;:]+$/, "");
    const words2 = first.split(" ");
    let out = "";
    for (const w of words2) {
      if ((out ? `${out} ${w}` : w).length > OVERLAY_TEXT_MAX) break;
      out = out ? `${out} ${w}` : w;
    }
    return (out || first.slice(0, OVERLAY_TEXT_MAX)).replace(/[.,;:!?-]+$/, "");
  };
  return pick(overlayText) || pick(fallback);
}

// src/ai/image.ts
init_openai();
function satori(...args) {
  const mod = import_satori.default;
  const fn = typeof mod === "function" ? mod : typeof (mod == null ? void 0 : mod.default) === "function" ? mod.default : null;
  if (!fn) throw new Error("satori module did not export a function");
  return fn(...args);
}
var HEX = /^#[0-9a-f]{6}$/i;
function readableOn(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6 ? "#111111" : "#ffffff";
}
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrastRatio(a, b) {
  if (!HEX.test(a) || !HEX.test(b)) return 1;
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
function bandTextColor(band, text) {
  if (contrastRatio(band, text) >= 4.5) return text;
  return contrastRatio(band, "#ffffff") >= contrastRatio(band, "#111111") ? "#ffffff" : "#111111";
}
function resolveBrandStyle(kit, fallback) {
  var _a, _b, _c, _d, _e, _f;
  const c = (_a = kit.tokens) == null ? void 0 : _a.colors;
  const visual = ((_b = kit.archetype) == null ? void 0 : _b.visual) || "";
  if ((c == null ? void 0 : c.primary) && HEX.test(c.primary)) {
    const secondary = c.secondary && HEX.test(c.secondary) ? c.secondary : c.primary;
    const accent = c.accent && HEX.test(c.accent) ? c.accent : secondary;
    return {
      primary: c.primary,
      secondary,
      accent,
      text: readableOn(c.primary),
      font: ((_d = (_c = kit.tokens) == null ? void 0 : _c.fonts) == null ? void 0 : _d.display) || ((_f = (_e = kit.tokens) == null ? void 0 : _e.fonts) == null ? void 0 : _f.body) || "Inter",
      visual,
      source: "kit"
    };
  }
  if (fallback) return __spreadProps(__spreadValues({}, fallback), { text: fallback.text || readableOn(fallback.primary), visual, source: "site" });
  return null;
}
async function loadGoogleFont(family, get) {
  var _a;
  try {
    const cssRes = await get(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, "+")}:wght@800`,
      { signal: AbortSignal.timeout(5e3) }
    );
    const css = cssRes.ok ? await cssRes.text() : "";
    const url = (_a = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:truetype|opentype)'\)/)) == null ? void 0 : _a[1];
    if (!url) return null;
    const res = await get(url, { signal: AbortSignal.timeout(5e3) });
    return res.ok ? await res.arrayBuffer() : null;
  } catch (e) {
    return null;
  }
}
var POST_CANVAS = {
  "1:1": { width: 1080, height: 1080, band: 0.3 },
  "4:5": { width: 1080, height: 1350, band: 0.28 },
  "9:16": { width: 1080, height: 1920, band: 0.24 },
  "16:9": { width: 1600, height: 900, band: 0.3 },
  // LinkedIn link preview (https://www.linkedin.com/help/linkedin/answer/a563309). Wide, so a thinner band.
  "1.91:1": { width: 1200, height: 627, band: 0.32 },
  // Google Business default 4:3 (1200x900); SOCIAL_GBP_4X3=0 falls back to 1:1.
  "4:3": { width: 1200, height: 900, band: 0.3 }
};
function sceneShape(ratio) {
  const c = POST_CANVAS[ratio] || POST_CANVAS["1:1"];
  const aspect = c.width / (c.height * (1 - c.band));
  return aspect > 1.2 ? "landscape" : aspect < 0.85 ? "portrait" : "square";
}
var h = (type, props, children) => ({
  type,
  props: children === void 0 ? props : __spreadProps(__spreadValues({}, props), { children })
});
function fitHeadlineBand(input) {
  const padX = Math.round(input.width * 0.045);
  const accentW = 16;
  const gap = 32;
  const textMaxWidth = Math.max(200, input.width - padX * 2 - accentW - gap);
  const minBand = Math.round(input.height * 0.22);
  const maxBand = Math.round(input.height * Math.max(input.bandShare, 0.42));
  const chars = input.headline.trim().length;
  let fontSize = Math.round(
    input.width * (chars <= 16 ? 0.085 : chars <= 28 ? 0.062 : chars <= 44 ? 0.048 : chars <= 58 ? 0.04 : 0.034)
  );
  const minFont = Math.max(40, Math.round(input.width * 0.04));
  const lineHeight = 1.12;
  const avgChar = 0.58;
  for (let i = 0; i < 16; i++) {
    const charsPerLine = Math.max(8, Math.floor(textMaxWidth / (fontSize * avgChar)));
    const lines = Math.max(1, Math.ceil(chars / charsPerLine));
    const textH = Math.ceil(lines * fontSize * lineHeight);
    const padY = Math.round(fontSize * 0.75);
    const needed = textH + padY;
    if (needed <= maxBand) {
      return {
        band: Math.max(minBand, Math.min(maxBand, needed)),
        fontSize,
        padX,
        textMaxWidth
      };
    }
    if (fontSize <= minFont) {
      return { band: maxBand, fontSize: minFont, padX, textMaxWidth };
    }
    fontSize = Math.max(minFont, fontSize - 3);
  }
  return { band: maxBand, fontSize: minFont, padX, textMaxWidth };
}
function sceneImageFormat(bytes, mime = "") {
  if (bytes.length >= 8 && bytes[0] === 137 && bytes.toString("ascii", 1, 4) === "PNG") return "png";
  if (bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "jpeg";
  if (bytes.length >= 6 && bytes.toString("ascii", 0, 3) === "GIF") return "gif";
  if (bytes.length >= 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (bytes.length >= 12 && bytes.toString("ascii", 4, 8) === "ftyp" && /avi[fs]/.test(bytes.toString("ascii", 8, 12))) return "avif";
  const m = mime.toLowerCase();
  return m.includes("webp") ? "webp" : m.includes("avif") ? "avif" : "other";
}
async function sceneForCompose(scene, sceneMime, deps = {}) {
  const format = sceneImageFormat(scene, sceneMime);
  if (format === "png") return { scene, sceneMime: "image/png" };
  if (format === "jpeg") return { scene, sceneMime: "image/jpeg" };
  const sharp = deps.sharp || (await import("sharp")).default;
  return { scene: await sharp(scene).png().toBuffer(), sceneMime: "image/png" };
}
async function composePostImage(input) {
  var _a;
  const { width, height, band: bandShare } = POST_CANVAS[input.ratio] || POST_CANVAS["1:1"];
  const get = aiFetch({ openaiKey: "", fetch: input.fetch });
  const font = await loadGoogleFont(input.style.font, get) || await loadGoogleFont("Inter", get);
  if (input.headline && !font) throw new Error("Could not load the brand font for the headline.");
  const layout = input.headline ? fitHeadlineBand({ width, height, bandShare, headline: input.headline }) : { band: 0, fontSize: 0, padX: 0, textMaxWidth: width };
  const band = layout.band;
  const fontSize = layout.fontSize;
  const ready = await sceneForCompose(input.scene, input.sceneMime);
  const src = `data:${ready.sceneMime};base64,${ready.scene.toString("base64")}`;
  const fit = input.fit || "cover";
  const objectPosition = input.objectPosition || (fit === "cover" ? "center top" : "center");
  const topInset = input.headline && input.ratio === "9:16" ? Math.round(height * SHORT_FORM_SAFE_ZONE.top) : 0;
  const mediaH = height - band - topInset;
  const headColor = bandTextColor(input.style.primary, input.style.text);
  const children = [];
  if (topInset) children.push(h("div", { style: { height: topInset, flexShrink: 0, display: "flex" } }));
  if (input.headline) {
    children.push(
      h(
        "div",
        {
          style: {
            height: band,
            display: "flex",
            alignItems: "center",
            padding: `0 ${layout.padX}px`,
            gap: 32,
            overflow: "hidden",
            flexShrink: 0
          }
        },
        [
          h("div", {
            style: {
              width: 16,
              height: Math.min(Math.round(band * 0.62), Math.round(fontSize * 2.4)),
              background: input.style.accent,
              borderRadius: 4,
              flexShrink: 0
            }
          }),
          h(
            "div",
            {
              style: {
                display: "flex",
                fontSize,
                fontWeight: 800,
                lineHeight: 1.12,
                color: headColor,
                fontFamily: "Brand",
                maxWidth: layout.textMaxWidth,
                textWrap: "balance"
              }
            },
            input.headline
          )
        ]
      )
    );
  }
  if (fit === "frame") {
    children.push(
      h(
        "div",
        {
          style: {
            width,
            height: mediaH,
            display: "flex",
            position: "relative",
            overflow: "hidden",
            flexShrink: 0,
            backgroundColor: input.style.primary,
            backgroundImage: `linear-gradient(180deg, ${input.style.primary}, ${input.style.secondary || input.style.primary})`
          }
        },
        [
          h("img", {
            src,
            width,
            height: mediaH,
            style: {
              position: "relative",
              width,
              height: mediaH,
              objectFit: "contain",
              objectPosition: "center"
            }
          })
        ]
      )
    );
  } else {
    children.push(
      h("img", {
        src,
        width,
        height: mediaH,
        style: { objectFit: fit, objectPosition, width, height: mediaH }
      })
    );
  }
  let logoRect;
  if ((_a = input.logo) == null ? void 0 : _a.bytes.length) {
    const zone = input.ratio === "9:16" ? SHORT_FORM_SAFE_ZONE : FEED_SAFE_ZONE;
    logoRect = logoBox({ safeZone: zone }, width, height, input.logo.aspect || 1);
    children.push(
      h("img", {
        src: `data:${input.logo.mime};base64,${input.logo.bytes.toString("base64")}`,
        width: logoRect.w,
        height: logoRect.h,
        style: {
          position: "absolute",
          left: logoRect.x,
          top: logoRect.y,
          width: logoRect.w,
          height: logoRect.h,
          objectFit: "contain"
        }
      })
    );
  }
  const root = h(
    "div",
    {
      style: {
        width,
        height,
        display: "flex",
        flexDirection: "column",
        background: input.style.primary,
        position: "relative"
      }
    },
    children
  );
  const svg = await satori(root, {
    width,
    height,
    fonts: font ? [{ name: "Brand", data: font, weight: 800, style: "normal" }] : []
  });
  const png = new import_resvg_js.Resvg(svg, { fitTo: { mode: "original" } }).render().asPng();
  let marked = input.headline ? withPngText(png, OVERLAY_PNG_KEY, JSON.stringify({ text: input.headline })) : png;
  marked = withPngText(marked, FIT_PNG_KEY, JSON.stringify({ fit, ratio: input.ratio, screenshot: Boolean(input.screenshot) }));
  return { bytes: Buffer.from(marked), width, height, logo: logoRect, overlayText: input.headline || null };
}
var TEXTY = /\b(text|overlay|headline|font|typography|caption|words?|letters?|reads|title|slogan|logo|tagline|label)\b/i;
var DEVICE_SURFACE = /\b(screen|screens|monitor|monitors|laptop|laptops|desktop|desktops|tablet|tablets|iphone|android|phone|phones|smartphone|smartphones|keyboard|keyboards|dashboard|dashboards|ui|interface|interfaces|display|displays|signage|poster|posters|billboard|billboards|whiteboard|whiteboards|chalkboard|chalkboards|neon)\b/i;
function scenePrompt(raw, opts) {
  const cleaned = raw.replace(/\s*--ar\s+\S+/gi, "").replace(/["\u201c\u201d][^"\u201c\u201d]{1,120}["\u201c\u201d]/g, "").replace(/(^|\s)['\u2018][^'\u2019]{1,120}['\u2019](?=[\s,.;]|$)/g, "$1").split(new RegExp("(?<=[,.;])\\s+")).filter((clause) => {
    if (TEXTY.test(clause) || /#[0-9a-f]{3,6}\b/i.test(clause)) return false;
    if ((opts == null ? void 0 : opts.stripDevices) && DEVICE_SURFACE.test(clause)) return false;
    return true;
  }).join(" ").replace(/[,;]\s*$/, "").trim();
  if (!(opts == null ? void 0 : opts.stripDevices)) return cleaned;
  if (cleaned.length >= 40) return cleaned;
  return "Photorealistic candid workplace or lifestyle scene with real people talking at a plain table or outdoors. Soft natural light. No computers, phones, tablets, monitors, keyboards, screens, posters, or signage.";
}
var SCENE_VARIETY_HINT = "Subject variety: do not default to the same young woman streamer or gamer look. Vary gender, age, ethnicity, wardrobe, and setting. Prefer over-the-shoulder, hands-at-work without facing screens, or environment-led shots when they fit the topic. Never a celebrity lookalike.";
var SAFE_ENVIRONMENT_SCENE = "Photorealistic candid workplace scene outdoors or at a plain wooden table. Two real people talking, natural gestures, soft daylight, shallow depth of field. Absolutely no computers, phones, tablets, monitors, keyboards, screens, posters, signs, labels, packaging, or printed apparel.";
function scrubFacingBlankScreens(raw) {
  const src = String(raw || "");
  const softGlow = /\b(soft[-\s]?glow|blank\s+screen|blank\s+portal|blank\s+monitor|blank\s+laptop|empty\s+screen|white\s+glow)\b/i.test(
    src
  );
  const faceOnDevice = /\b(looking at|staring at|facing|gazing at).{0,48}\b(monitor|screen|laptop|computer|imac|display|desktop)\b/i.test(
    src
  ) || /\b(monitor|screen|laptop|computer|imac|display).{0,40}\b(facing (the )?camera|face[-\s]?on|toward(s)? the (camera|lens)|glowing|lit up|bright white)\b/i.test(
    src
  );
  if (!softGlow && !faceOnDevice) return src;
  return [
    "Photorealistic workplace desk scene with a real person in trade or office attire.",
    "Laptop lid closed or monitor angled away so the screen is not visible to the camera.",
    "Focus on hands, paperwork, hard hat or tools, coffee mug, and natural office light.",
    "No blank glowing screens facing the camera. No readable text."
  ].join(" ");
}
function buildAiScenePrompt(visual, style, attempt = 0) {
  const stripDevices = attempt >= 1;
  const scrubbed = scrubFacingBlankScreens(visual.imagePrompt || "");
  const scene = attempt >= 2 ? SAFE_ENVIRONMENT_SCENE : scenePrompt(scrubbed, { stripDevices });
  const antiText = attempt <= 0 ? "Never face the camera with a blank white or blue glowing monitor. If a device appears, the screen is turned away, powered off, closed, or fully out of focus. No text of any kind." : attempt === 1 ? "CRITICAL RETRY: Prior render looked fake or had text. Zero letters, logos, or blank glowing screens facing the camera. Prefer no devices, or closed lids only. Soft bokeh backgrounds." : "CRITICAL RETRY: Pure photographic people and environment only. No devices at all.";
  const variety = attempt >= 1 ? "Subject variety: real people in a text-free environment. No devices in frame. Never a celebrity lookalike." : SCENE_VARIETY_HINT;
  return [
    "A text-free scene. Absolutely no text, letters, numbers, words, logos, signage, labels, or readable screen content anywhere.",
    scene,
    variety,
    style.visual ? `Visual style: ${style.visual}` : "",
    `Color palette: ${style.primary}, ${style.secondary}, ${style.accent}, plus neutrals. No other brand colors.`,
    antiText
  ].filter(Boolean).join("\n");
}
async function sceneHasText(cfg, bytes, mime, onError = false) {
  const parsed = await chatJson(cfg, {
    model: visionModel(cfg),
    temperature: 0,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: 'Does this photo contain clearly readable words, UI labels, captions, or marketing copy that a viewer could read? Answer true only for clear readable language. Answer false for blank or blurred screens, abstract shapes, clothing texture, jewelry, watermarks you cannot read, or tiny logos without readable letters. Return JSON {"hasText": true|false}.'
          },
          { type: "image_url", image_url: { url: `data:${mime};base64,${bytes.toString("base64")}`, detail: "low" } }
        ]
      }
    ]
  });
  return typeof (parsed == null ? void 0 : parsed.hasText) === "boolean" ? parsed.hasText : onError;
}
async function sceneHasBlankFacingScreen(cfg, bytes, mime, onError = false) {
  const parsed = await chatJson(cfg, {
    model: visionModel(cfg),
    temperature: 0,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: 'Does this photo show a computer, laptop, tablet, phone, or monitor screen facing the camera that is blank, empty, or only a soft white/pale-blue glow with no real UI, app, photo, or document visible? Answer true when a glowing blank screen is a clear focal point facing the camera (classic fake desk shot). Answer false only if every device screen is turned away, closed, powered off, heavily out of focus, showing real content, or absent. Return JSON {"blankFacingScreen": true|false}.'
          },
          { type: "image_url", image_url: { url: `data:${mime};base64,${bytes.toString("base64")}`, detail: "low" } }
        ]
      }
    ]
  });
  return typeof (parsed == null ? void 0 : parsed.blankFacingScreen) === "boolean" ? parsed.blankFacingScreen : onError;
}
var GPT_SIZES = { landscape: "1536x1024", square: "1024x1024", portrait: "1024x1536" };
var DEFAULT_IMAGE_MODELS = [
  "gpt-image-2.5-sunburst",
  "gpt-image-2.5-flare",
  "gpt-image-1.5"
];
var RETIRED_IMAGE_MODELS = /* @__PURE__ */ new Set(["gpt-image-1", "gpt-image-1-mini", "dall-e-2", "dall-e-3", "chatgpt-image-latest"]);
function imageModelChain(preferred) {
  const first = preferred == null ? void 0 : preferred.trim();
  if (!first || RETIRED_IMAGE_MODELS.has(first)) return [...DEFAULT_IMAGE_MODELS];
  return [first, ...DEFAULT_IMAGE_MODELS.filter((m) => m !== first)];
}
async function requestScene(cfg, model, prompt, shape) {
  var _a;
  assertSocialProductionEnabled("requestScene");
  const { assertProviderSpend: assertProviderSpend2, openAiImageEstimateUsd: openAiImageEstimateUsd2 } = await Promise.resolve().then(() => (init_spend_cap(), spend_cap_exports));
  await assertProviderSpend2("openai-image", openAiImageEstimateUsd2());
  const body = {
    model,
    prompt,
    n: 1,
    size: GPT_SIZES[shape],
    quality: "medium",
    output_format: "jpeg",
    output_compression: 85
  };
  let res;
  try {
    res = await aiFetch(cfg)(`${OPENAI}/images/generations`, {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.openaiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(AI_IMAGE_TIMEOUT_MS)
    });
  } catch (e) {
    return { error: `${model} timed out generating the image` };
  }
  if (!res.ok) return { error: `${model} ${res.status}: ${(await res.text().catch(() => "")).slice(0, 160)}` };
  const json = await res.json();
  const row = (_a = json.data) == null ? void 0 : _a[0];
  if (row == null ? void 0 : row.b64_json) {
    return { bytes: Buffer.from(row.b64_json, "base64"), mime: "image/jpeg" };
  }
  if (row == null ? void 0 : row.url) {
    try {
      const img2 = await aiFetch(cfg)(row.url, { signal: AbortSignal.timeout(15e3) });
      if (!img2.ok) return { error: `${model} image URL fetch failed (${img2.status})` };
      const mime = (img2.headers.get("content-type") || "image/png").split(";")[0].trim() || "image/png";
      return { bytes: Buffer.from(await img2.arrayBuffer()), mime };
    } catch (e) {
      return { error: `${model} image URL timed out` };
    }
  }
  return { error: `${model} returned no image` };
}
function stored(saved, what) {
  return saved.ok ? { ok: true, assetId: saved.id, url: saved.url } : { ok: false, error: `${what} ${saved.error}` };
}
async function generateBlogScene(cfg, input) {
  if (!cfg.openaiKey) return { ok: false, error: "OPENAI_API_KEY is not set." };
  const prompt = [
    "A realistic editorial photograph. Absolutely no text, letters, numbers, words, logos, signage, labels, or readable screen content anywhere.",
    input.prompt,
    "Natural light, candid real people, no staged stock-photo posing."
  ].join("\n");
  const models = imageModelChain(cfg.imageModel);
  const errors = [];
  for (const model of models) {
    const scene = await requestScene(cfg, model, prompt, "landscape");
    if (!scene.bytes || !scene.mime) {
      errors.push(scene.error || `${model} returned no image`);
      continue;
    }
    const saved = await input.store({
      filename: `blog-${Date.now()}.${scene.mime === "image/png" ? "png" : "jpg"}`,
      mimeType: scene.mime,
      bytes: scene.bytes
    });
    if (saved.ok) return { ok: true, url: saved.url };
    errors.push(saved.error);
  }
  return { ok: false, error: errors[0] || "Image generation failed." };
}
async function composeAndStore(cfg, store2, scene, sceneMime, visual, style, layout) {
  let post;
  try {
    post = await composePostImage({
      scene,
      sceneMime,
      headline: layout.headline,
      ratio: visual.aspectRatio,
      style,
      fit: layout.fit,
      objectPosition: layout.objectPosition,
      screenshot: layout.screenshot,
      logo: cfg.logo,
      fetch: cfg.fetch
    });
  } catch (err) {
    return { ok: false, error: `Image could not be rendered. ${err instanceof Error ? err.message : ""}`.trim() };
  }
  const saved = stored(
    await store2({
      filename: `post-${Date.now()}.png`,
      mimeType: "image/png",
      bytes: post.bytes,
      width: post.width,
      height: post.height
    }),
    "Image was made but could not be stored."
  );
  return saved.ok ? __spreadProps(__spreadValues({}, saved), { overlayText: post.overlayText }) : saved;
}
async function generatePostImage(cfg, input) {
  var _a, _b;
  const { visual, style, store: store2 } = input;
  const sources = ((_a = input.imageSources) == null ? void 0 : _a.length) ? new Set(input.imageSources) : null;
  const siteScene = input.siteScene && (!sources || sources.has("screenshots") || sources.has("gallery")) ? input.siteScene : null;
  const fit = input.fit || "cover";
  const purpose = input.purpose || "feed";
  const videoStill = purpose === "videoStill";
  if (siteScene) {
    const ownText = siteScene.hasOwnText || (cfg.openaiKey ? await sceneHasText(cfg, siteScene.bytes, siteScene.mime, true) : true);
    if (ownText) {
      const frameStyle = style || {
        primary: "#111111",
        secondary: "#222222",
        accent: "#ffffff",
        text: "#ffffff",
        font: "Inter",
        visual: "",
        source: "site"
      };
      const headline = videoStill ? null : postOverlayText(visual.overlayText, input.overlayFallback) || null;
      let saved2 = await composeAndStore(cfg, store2, siteScene.bytes, siteScene.mime, visual, frameStyle, {
        headline,
        fit: "frame",
        objectPosition: "center",
        screenshot: true
      });
      if (!saved2.ok && headline && /brand font/i.test(saved2.error)) {
        saved2 = await composeAndStore(cfg, store2, siteScene.bytes, siteScene.mime, visual, frameStyle, {
          headline: null,
          fit: "frame",
          objectPosition: "center",
          screenshot: true
        });
      }
      return saved2.ok ? __spreadProps(__spreadValues({}, saved2), { model: "site", source: "site", sourceUrl: siteScene.url }) : saved2;
    }
    if (!cfg.openaiKey) return { ok: false, error: "OPENAI_API_KEY is not set." };
    if (!style) {
      return { ok: false, error: "The brand kit has no colors. Add brand colors to the kit to render on-brand images." };
    }
    const saved = await composeAndStore(cfg, store2, siteScene.bytes, siteScene.mime, visual, style, {
      headline: postOverlayText(visual.overlayText, input.overlayFallback) || null,
      fit: "cover",
      objectPosition: "center"
    });
    return saved.ok ? __spreadProps(__spreadValues({}, saved), { model: "site", source: "site", sourceUrl: siteScene.url }) : saved;
  }
  if (sources && !sources.has("ai")) {
    return { ok: false, error: "AI images are off in this brand kit. Pick a gallery or site image." };
  }
  if (!cfg.openaiKey) return { ok: false, error: "OPENAI_API_KEY is not set." };
  if (!style) {
    return { ok: false, error: "The brand kit has no colors. Add brand colors to the kit to render on-brand images." };
  }
  const styleLine = (_b = input.visualStyle) == null ? void 0 : _b.trim().slice(0, 400);
  const models = videoStill ? imageModelChain(cfg.imageModel).slice(0, 1) : imageModelChain(cfg.imageModel);
  const maxAttempts = videoStill ? 2 : input.preferSafeScene ? 4 : 3;
  const startAttempt = videoStill || input.preferSafeScene ? 1 : 0;
  const errors = [];
  const shape = sceneShape(visual.aspectRatio);
  let lastScene = null;
  for (const model of models) {
    for (let i = 0; i < maxAttempts; i++) {
      const attempt = startAttempt + i;
      const prompt = styleLine ? `${buildAiScenePrompt(visual, style, attempt)} Visual style: ${styleLine}` : buildAiScenePrompt(visual, style, attempt);
      const scene = await requestScene(cfg, model, prompt, shape);
      if ("error" in scene) {
        errors.push(scene.error);
        break;
      }
      lastScene = { bytes: scene.bytes, mime: scene.mime, model };
      if (await sceneHasText(cfg, scene.bytes, scene.mime)) {
        errors.push(`${model} attempt ${attempt + 1}: scene had text`);
        continue;
      }
      if (!videoStill && await sceneHasBlankFacingScreen(cfg, scene.bytes, scene.mime, true)) {
        errors.push(`${model} attempt ${attempt + 1}: blank glowing screen facing camera`);
        continue;
      }
      const saved = await composeAndStore(cfg, store2, scene.bytes, scene.mime, visual, style, {
        headline: videoStill ? null : postOverlayText(visual.overlayText, input.overlayFallback) || null,
        fit,
        // Cover: prefer top so heads stay in frame. Contain: never crops.
        objectPosition: fit === "cover" ? "center top" : "center"
      });
      return saved.ok ? __spreadProps(__spreadValues({}, saved), { model, source: "ai", sourceUrl: null }) : saved;
    }
  }
  if (videoStill && lastScene) {
    const saved = await composeAndStore(cfg, store2, lastScene.bytes, lastScene.mime, visual, style, {
      headline: null,
      fit,
      objectPosition: fit === "cover" ? "center top" : "center"
    });
    return saved.ok ? __spreadProps(__spreadValues({}, saved), { model: lastScene.model, source: "ai", sourceUrl: null }) : saved;
  }
  const textStuck = errors.some((e) => /scene had text/i.test(e));
  const blankStuck = errors.some((e) => /blank glowing screen/i.test(e));
  return {
    ok: false,
    error: textStuck ? "The image model kept drawing text into the scene. Try New image again." : blankStuck ? "The image model kept drawing a blank glowing screen. Try New image again, or Site image." : errors.join(" | ").slice(0, 300)
  };
}

// src/ai/blog-pictures.ts
init_gallery_catalog();
init_feature_proof();
var BLOG_INLINE_PICTURE_TARGET = 2;
function countBlogInlineImages(markdown) {
  return (markdown.match(/!\[[^\]]*\]\((?:https?:\/\/|\/)[^)\s]+\)/g) || []).length;
}
function existingImageUrls(markdown) {
  const urls = [];
  const re = /!\[[^\]]*\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g;
  let match;
  while (match = re.exec(markdown)) urls.push(match[1]);
  return urls;
}
function blogImageExcludeKey(url) {
  const raw = url.trim();
  if (!raw) return "";
  try {
    const parsed = new URL(raw, "https://example.invalid");
    return `${parsed.hostname.replace(/^www\./i, "").toLowerCase()}${parsed.pathname}`.toLowerCase();
  } catch (e) {
    return raw.split("?")[0].toLowerCase();
  }
}
function collectUsedBlogImageUrls(posts) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  const push = (url) => {
    const value = url == null ? void 0 : url.trim();
    if (!value) return;
    const key = blogImageExcludeKey(value);
    if (!key || seen.has(key)) return;
    seen.add(key);
    out.push(value);
  };
  for (const post of posts) {
    push(post.featuredImage);
    for (const url of existingImageUrls(post.bodyMarkdown || "")) push(url);
  }
  return out;
}
async function ensureBlogBodyPictures(cfg, input) {
  var _a, _b;
  const target = (_a = input.count) != null ? _a : BLOG_INLINE_PICTURE_TARGET;
  const have = countBlogInlineImages(input.markdown);
  const need = Math.max(0, target - have);
  if (need <= 0) return { markdown: input.markdown, added: 0, pictures: [] };
  const pictures = await pickBlogPictures(cfg, __spreadProps(__spreadValues({}, input), {
    count: need,
    exclude: [...(_b = input.exclude) != null ? _b : [], ...existingImageUrls(input.markdown)]
  }));
  if (!pictures.length) return { markdown: input.markdown, added: 0, pictures: [] };
  return {
    markdown: withBlogImages(input.markdown, pictures),
    added: pictures.length,
    pictures
  };
}
var POOL = [
  { id: "photo-1521737604893-d14cc237f11d", alt: "A volunteer team stacking hands over a table", tags: "team volunteers together hands school community parents board", brand: "pavilion" },
  { id: "photo-1511632765486-a01980e01a18", alt: "Families and friends holding hands in a circle", tags: "community families support together circle parents families", brand: "pavilion" },
  { id: "photo-1543269865-cbf427effbad", alt: "Students laughing together over a laptop", tags: "students school laptop learning group registration", brand: "pavilion" },
  { id: "photo-1522202176988-66273c2fd55f", alt: "Two organizers working through plans on a laptop", tags: "planning laptop meeting organizers work team portal", brand: "pavilion" },
  { id: "photo-1509062522246-3755977927d7", alt: "A teacher helping students with tablets in class", tags: "classroom teacher students school tablets learning kids", brand: "pavilion" },
  { id: "photo-1577896851231-70ef18881754", alt: "Schoolchildren at their desks in a classroom", tags: "classroom school children students desks elementary", brand: "pavilion" },
  { id: "photo-1503676260728-1c00da094a0b", alt: "School supplies and books laid out for the year", tags: "school supplies books education planning desk year", brand: "pavilion" },
  { id: "photo-1580582932707-520aed937b7b", alt: "An empty classroom ready for students", tags: "classroom school desks empty room", brand: "pavilion" },
  { id: "photo-1552664730-d307ca884978", alt: "A board planning session with sticky notes", tags: "meeting planning board presentation team strategy officers", brand: "businessrocket" },
  { id: "photo-1600880292203-757bb62b4baf", alt: "Colleagues reviewing plans together at work", tags: "meeting colleagues planning professional team", brand: "auraflux" },
  { id: "photo-1559027615-cd4628902d4a", alt: "Volunteers packing donation boxes together", tags: "volunteers donations fundraiser helping community boxes drive", brand: "pavilion" },
  { id: "photo-1571260899304-425eee4c7efc", alt: "Graduates celebrating at a school ceremony", tags: "graduation school celebration students ceremony event", brand: "pavilion" },
  { id: "photo-1690473768476-44b5cebb7d80", alt: "Gloved hands holding a yellow level on a job site", tags: "contractor construction level tools jobsite crew measure", brand: "businessrocket" },
  { id: "photo-1595844730298-b960ff98fee0", alt: "A contractor wearing a leather tool belt on a job", tags: "contractor tool belt tools trades jobsite work", brand: "businessrocket" },
  { id: "photo-1488257907837-523fe2051fc3", alt: "A worker in a safety vest climbing scaffolding", tags: "scaffolding construction roofing exterior safety crew jobsite", brand: "businessrocket" },
  { id: "photo-1505798577917-a65157d3320a", alt: "A carpenter working at a miter saw in a workshop", tags: "carpenter saw woodworking remodel contractor shop tools", brand: "businessrocket" },
  { id: "photo-1679797870465-b4eda40ead96", alt: "A contractor drilling into a piece of wood", tags: "drilling carpentry contractor build repair tools install", brand: "businessrocket" },
  { id: "photo-1673870861507-d72aa6855d89", alt: "A technician holding a wrench in front of a wall of tools", tags: "wrench plumber plumbing tools repair technician service", brand: "businessrocket" },
  { id: "photo-1676210134188-4c05dd172f89", alt: "A plumber working on a pipe in a wall", tags: "plumbing pipe plumber repair service water leak", brand: "businessrocket" },
  { id: "photo-1676210134050-6f12c6898395", alt: "A plumber in red gloves fixing a fixture", tags: "plumbing fixture repair service plumber home water", brand: "businessrocket" },
  { id: "photo-1635335874521-7987db781153", alt: "Wires plugged into an electrical switch box", tags: "electrical wiring electrician switch panel service home", brand: "businessrocket" },
  { id: "photo-1544724569-5f546fd6f2b5", alt: "A switch box with circuit breakers and colorful wiring", tags: "electrical breakers circuit panel electrician service wiring", brand: "businessrocket" },
  { id: "photo-1790614108104-337c880ec536", alt: "A laptop and phone showing analytics dashboards on a desk", tags: "laptop analytics dashboard website leads reporting office phone", brand: "businessrocket" },
  { id: "photo-1594394489799-88bf340a182d", alt: "Hands typing on a laptop at a wooden table", tags: "laptop website office small business typing online booking desk", brand: "businessrocket" },
  { id: "photo-1658286833060-6f9edd6208fa", alt: "A desk with a computer, monitors and audio gear", tags: "desk setup computer monitors creator streaming studio workspace", brand: "auraflux" },
  { id: "photo-1644560289640-845e1137c779", alt: "A microphone on a desk next to a keyboard", tags: "microphone keyboard desk streaming podcast creator audio", brand: "auraflux" },
  { id: "photo-1776690329305-fb4141bd528a", alt: "A professional microphone in a recording studio", tags: "microphone recording studio audio podcast voice creator", brand: "auraflux" },
  { id: "photo-1615458318132-1f151a3d18f4", alt: "A black and silver audio mixer", tags: "audio mixer sound studio podcast stream production", brand: "auraflux" },
  { id: "photo-1619490287893-862fd1808407", alt: "A black and silver microphone against a brown wall", tags: "microphone studio audio podcast voiceover creator recording", brand: "auraflux" },
  { id: "photo-1528109966604-5a6a4a964e8d", alt: "A person editing on a MacBook Pro", tags: "editing laptop video editor creator timeline workflow clips", brand: "auraflux" },
  { id: "photo-1614963326505-843868e1d83a", alt: "A monitor showing video editing software with a timeline", tags: "video editing timeline software monitor clips shorts production", brand: "auraflux" },
  { id: "photo-1579109652910-99b9be06aaec", alt: "An iMac showing video editing software", tags: "editing video monitor desktop timeline clips shorts creator", brand: "auraflux" },
  { id: "photo-1609619385002-f40f1df9b7eb", alt: "A green and black audio mixer", tags: "audio mixer sound board studio production podcast stream", brand: "auraflux" },
  { id: "photo-1600861194942-f883de0dfe96", alt: "A person holding a black game controller", tags: "gaming controller gamer stream console play audience", brand: "auraflux" },
  { id: "photo-1779452525134-bb7c08326179", alt: "A desk setup with multiple screens and a custom PC", tags: "gaming desk setup screens computer streaming creator monitors", brand: "auraflux" },
  { id: "photo-1764664035133-0d2ca12016dd", alt: "A camera, monitor and microphone set up for recording", tags: "camera monitor microphone recording setup video creator studio", brand: "auraflux" }
];
var poolUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;
function queryWords(text) {
  return [...new Set(text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3))];
}
function unsplashPoolPicks(query, count, exclude = /* @__PURE__ */ new Set(), brand) {
  const words2 = queryWords(query);
  const excludeKeys = new Set([...exclude].map(blogImageExcludeKey));
  return POOL.filter((photo) => !brand || photo.brand === brand).map((photo, index) => ({
    photo,
    index,
    score: words2.filter((word) => photo.tags.includes(word)).length
  })).sort((a, b) => b.score - a.score || a.index - b.index).filter(({ photo }) => !excludeKeys.has(blogImageExcludeKey(poolUrl(photo.id)))).slice(0, count).map(({ photo }) => ({ url: poolUrl(photo.id), alt: photo.alt, source: "unsplash" }));
}
async function unsplashApiPicks(cfg, key, query, count, exclude) {
  var _a;
  const excludeKeys = new Set([...exclude].map(blogImageExcludeKey));
  try {
    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=15&orientation=landscape&content_filter=high`;
    const res = await aiFetch(cfg)(url, {
      headers: { Authorization: `Client-ID ${key}` },
      signal: AbortSignal.timeout(8e3)
    });
    if (!res.ok) return [];
    const json = await res.json();
    return ((_a = json.results) != null ? _a : []).map((item) => {
      var _a2;
      return {
        url: ((_a2 = item.urls) == null ? void 0 : _a2.regular) || "",
        alt: (item.alt_description || item.description || query).trim(),
        source: "unsplash"
      };
    }).filter((item) => item.url && !excludeKeys.has(blogImageExcludeKey(item.url))).slice(0, count);
  } catch (e) {
    return [];
  }
}
async function stockVideoStills(query, count, opts = {}) {
  var _a, _b, _c, _d, _e;
  const exclude = (_a = opts.exclude) != null ? _a : /* @__PURE__ */ new Set();
  const excludeKeys = new Set([...exclude].map(blogImageExcludeKey));
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const take = (p) => {
    const k = blogImageExcludeKey(p.url);
    if (!p.url || seen.has(k) || excludeKeys.has(k) || out.length >= count) return;
    seen.add(k);
    out.push(p);
  };
  const f = (_b = opts.fetchImpl) != null ? _b : fetch;
  if (opts.unsplashKey && query.trim()) {
    try {
      const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=20&orientation=portrait&content_filter=high`;
      const res = await f(url, {
        headers: { Authorization: `Client-ID ${opts.unsplashKey}` },
        signal: AbortSignal.timeout(8e3)
      });
      if (res.ok) {
        const json = await res.json();
        for (const item of (_c = json.results) != null ? _c : []) {
          const before = out.length;
          take({ url: ((_d = item.urls) == null ? void 0 : _d.regular) || "", alt: (item.alt_description || item.description || query).trim(), source: "unsplash" });
          const loc = (_e = item.links) == null ? void 0 : _e.download_location;
          if (out.length > before && loc) {
            void f(loc, { headers: { Authorization: `Client-ID ${opts.unsplashKey}` } }).catch(() => void 0);
          }
        }
      }
    } catch (e) {
    }
  }
  for (const p of unsplashPoolPicks(query, POOL.length, exclude, opts.brand)) take(p);
  return out;
}
function galleryPicks(input, want, exclude) {
  const brand = featureProofBrandForDomain(input.domain);
  const catalog = galleryCatalogFor({
    domain: input.domain,
    brand,
    workspaceId: input.workspaceId
  });
  const words2 = queryWords(input.query);
  const excludeKeys = new Set([...exclude].map(blogImageExcludeKey));
  return catalog.map((item, index) => {
    const hay = `${item.alt} ${item.keywords.join(" ")} ${item.group} ${item.url}`.toLowerCase();
    const score = words2.filter((word) => hay.includes(word)).length * 10 + (item.group === "member" || item.group === "client_staff" || item.group === "brand_staff" ? 3 : 0) + (item.group === "marketing_site" || item.group === "client_site" ? 2 : 0);
    return { item, index, score };
  }).sort((a, b) => b.score - a.score || a.index - b.index).filter(({ item }) => !excludeKeys.has(blogImageExcludeKey(item.url))).slice(0, want).map(({ item }) => ({ url: item.url, alt: item.alt, source: "gallery" }));
}
function canvaLibraryPicks(input, want, exclude) {
  const excludeKeys = new Set([...exclude].map(blogImageExcludeKey));
  const words2 = queryWords(input.query);
  return (input.canvaUrls || []).map((entry, index) => {
    var _a;
    const url = typeof entry === "string" ? entry : entry.url;
    const alt = typeof entry === "string" ? input.query : ((_a = entry.alt) == null ? void 0 : _a.trim()) || input.query;
    const hay = `${url} ${alt}`.toLowerCase();
    const score = words2.filter((word) => hay.includes(word)).length;
    return { url, alt, index, score };
  }).filter((item) => item.url && !excludeKeys.has(blogImageExcludeKey(item.url))).sort((a, b) => b.score - a.score || a.index - b.index).slice(0, want).map(({ url, alt }) => ({ url, alt, source: "canva" }));
}
async function pickBlogPictures(cfg, input) {
  var _a, _b, _c, _d;
  const want = (_a = input.count) != null ? _a : 2;
  if (want <= 0) return [];
  const exclude = new Set((_b = input.exclude) != null ? _b : []);
  const out = [];
  const take = (picture) => {
    const key = blogImageExcludeKey(picture.url);
    if (out.length < want && picture.url && key && !exclude.has(picture.url) && ![...exclude].some((url) => blogImageExcludeKey(url) === key) && !out.some((item) => blogImageExcludeKey(item.url) === key)) {
      out.push(picture);
      exclude.add(picture.url);
    }
  };
  for (const picture of galleryPicks(input, want, exclude)) take(picture);
  if (out.length < want) {
    for (const picture of canvaLibraryPicks(input, want - out.length, exclude)) take(picture);
  }
  if (out.length < want) {
    const site = await collectSiteImages(cfg, {
      domain: input.domain,
      link: input.pages[0] || `https://${input.domain}/`,
      pages: input.pages,
      topic: input.query,
      limit: 12
    }).catch(() => []);
    for (const image of site) {
      if (/hero/i.test(image.url)) continue;
      take({ url: image.url, alt: ((_c = image.alt) == null ? void 0 : _c.trim()) || input.query, source: "site" });
    }
  }
  if (out.length < want && input.unsplashKey) {
    for (const picture of await unsplashApiPicks(cfg, input.unsplashKey, input.query, want, exclude)) take(picture);
  }
  if (out.length < want) {
    for (const picture of unsplashPoolPicks(input.query, want, exclude, (_d = featureProofBrandForDomain(input.domain)) != null ? _d : void 0)) take(picture);
  }
  if (out.length < want && input.store) {
    while (out.length < want) {
      const made = await generateBlogScene(cfg, {
        prompt: `A realistic editorial photograph illustrating "${input.query}" for a school community blog. Parents, volunteers, and students in a bright school setting, candid and warm.`,
        store: input.store
      });
      if (!made.ok) break;
      take({ url: made.url, alt: input.query, source: "generated" });
    }
  }
  return out;
}

// src/ai/cadence-tz.ts
var SOCIAL_CADENCE_TIME_ZONE = "America/New_York";
var WEEKDAY_SUN0 = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6
};
function zonedParts(date, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  var _a;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const get = (type) => {
    var _a2, _b;
    return (_b = (_a2 = parts.find((p) => p.type === type)) == null ? void 0 : _a2.value) != null ? _b : "";
  };
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    hour: Number(get("hour")) % 24,
    minute: Number(get("minute")) % 60,
    weekdaySun0: (_a = WEEKDAY_SUN0[get("weekday")]) != null ? _a : 0
  };
}
function dayKeyInTimeZone(date, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  const p = zonedParts(date, timeZone);
  const pad = (n) => String(n).padStart(2, "0");
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}
function zonedWallTime(year, month, day, hour, minute, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  let utcMs = Date.UTC(year, month - 1, day, hour, minute, 0);
  for (let i = 0; i < 4; i++) {
    const got = zonedParts(new Date(utcMs), timeZone);
    const gotAsUtc = Date.UTC(got.year, got.month - 1, got.day, got.hour, got.minute, 0);
    const wantAsUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
    const delta = wantAsUtc - gotAsUtc;
    if (delta === 0) break;
    utcMs += delta;
  }
  return new Date(utcMs);
}
function addCalendarDays(year, month, day, deltaDays) {
  const utc = new Date(Date.UTC(year, month - 1, day + deltaDays));
  return { year: utc.getUTCFullYear(), month: utc.getUTCMonth() + 1, day: utc.getUTCDate() };
}
function startOfIsoWeekYmd(now, timeZone = SOCIAL_CADENCE_TIME_ZONE) {
  const p = zonedParts(now, timeZone);
  const iso = p.weekdaySun0 === 0 ? 7 : p.weekdaySun0;
  return addCalendarDays(p.year, p.month, p.day, -(iso - 1));
}
function cadenceChannelsEquivalent(a, b) {
  const left = String(a || "").trim().toLowerCase();
  const right = String(b || "").trim().toLowerCase();
  if (!left || !right) return false;
  if (left === right) return true;
  const facebookish = (x) => x === "facebook" || x === "meta";
  return facebookish(left) && facebookish(right);
}
function planChannelForNetwork(network) {
  const n = String(network || "").trim().toLowerCase();
  if (n === "meta") return "facebook";
  return n;
}
function storeNetworkForPlanChannel(planChannel, connected) {
  const plan = String(planChannel || "").trim().toLowerCase();
  if (plan === "facebook") {
    if (connected.includes("meta")) return "meta";
    if (connected.includes("facebook")) return "facebook";
  }
  if (connected.includes(plan)) return plan;
  return plan;
}

// src/ai/calendar.ts
var CALENDAR_DRAFT_SOURCE = "ai-calendar";
var DEFAULT_CALENDAR_WEEKS = 4;
var DEFAULT_CALENDAR_POSTS_PER_WEEK = 3;
var MAX_CALENDAR_POSTS = 24;
var CALENDAR_SLOT_HOUR = 9;
var CALENDAR_SLOT_MINUTE = 30;
var DEFAULT_CALENDAR_WEEKDAYS = [1, 3, 5];
var DEFAULT_VIDEO_SHORT_WEEKDAYS = [1, 3, 5];
var DEFAULT_VIDEO_SHORTS_PER_WEEK = 3;
var DEFAULT_VIDEO_LONG_WEEKDAY = 5;
var DEFAULT_VIDEO_LONG_FORM_PER_WEEK = 1;
var CALENDAR_LONG_FORM_HOUR = 11;
var CALENDAR_LONG_FORM_MINUTE = 0;
function slotAt(monday, weekday, hour, minute) {
  const ymd = addCalendarDays(monday.year, monday.month, monday.day, weekday - 1);
  return zonedWallTime(ymd.year, ymd.month, ymd.day, hour, minute);
}
function planSocialCalendar(opts) {
  var _a, _b, _c, _d, _e, _f;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(12, (_b = opts.weeks) != null ? _b : DEFAULT_CALENDAR_WEEKS));
  const postsPerWeek = Math.max(1, Math.min(7, (_c = opts.postsPerWeek) != null ? _c : DEFAULT_CALENDAR_POSTS_PER_WEEK));
  const weekdays = (((_d = opts.weekdays) == null ? void 0 : _d.length) ? opts.weekdays : [...DEFAULT_CALENDAR_WEEKDAYS]).map((d2) => Math.max(1, Math.min(7, Math.floor(d2)))).slice(0, postsPerWeek);
  while (weekdays.length < postsPerWeek) {
    const next = (weekdays[weekdays.length - 1] || 0) + 1;
    weekdays.push(next > 7 ? 1 : next);
  }
  const hour = (_e = opts.hour) != null ? _e : CALENDAR_SLOT_HOUR;
  const minute = (_f = opts.minute) != null ? _f : CALENDAR_SLOT_MINUTE;
  const target = Math.min(MAX_CALENDAR_POSTS, weeks * postsPerWeek);
  const monday0 = startOfIsoWeekYmd(now);
  const out = [];
  let slotIndex = 0;
  for (let w = 0; out.length < target && w < 52; w++) {
    const monday = addCalendarDays(monday0.year, monday0.month, monday0.day, w * 7);
    for (const weekday of weekdays) {
      if (out.length >= target) break;
      const when = slotAt(monday, weekday, hour, minute);
      if (when.getTime() <= now.getTime()) continue;
      out.push({
        week: isoWeekKey(when),
        scheduledAt: when,
        slotIndex: slotIndex++
      });
    }
  }
  return out;
}
function planSocialVideoCalendar(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const now = (_a = opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(12, (_b = opts.weeks) != null ? _b : DEFAULT_CALENDAR_WEEKS));
  const shortsPerWeek = Math.max(
    0,
    Math.min(7, (_c = opts.shortsPerWeek) != null ? _c : DEFAULT_VIDEO_SHORTS_PER_WEEK)
  );
  const longFormPerWeek = Math.max(
    0,
    Math.min(7, (_d = opts.longFormPerWeek) != null ? _d : DEFAULT_VIDEO_LONG_FORM_PER_WEEK)
  );
  const shortWeekdays = (((_e = opts.shortWeekdays) == null ? void 0 : _e.length) ? opts.shortWeekdays : [...DEFAULT_VIDEO_SHORT_WEEKDAYS]).map((d2) => Math.max(1, Math.min(7, Math.floor(d2)))).slice(0, Math.max(1, shortsPerWeek));
  while (shortWeekdays.length < shortsPerWeek) {
    const next = (shortWeekdays[shortWeekdays.length - 1] || 0) + 1;
    shortWeekdays.push(next > 7 ? 1 : next);
  }
  const longWeekday = Math.max(
    1,
    Math.min(7, Math.floor((_f = opts.longWeekday) != null ? _f : DEFAULT_VIDEO_LONG_WEEKDAY))
  );
  const shortHour = (_g = opts.shortHour) != null ? _g : CALENDAR_SLOT_HOUR;
  const shortMinute = (_h = opts.shortMinute) != null ? _h : CALENDAR_SLOT_MINUTE;
  const longHour = (_i = opts.longHour) != null ? _i : CALENDAR_LONG_FORM_HOUR;
  const longMinute = (_j = opts.longMinute) != null ? _j : CALENDAR_LONG_FORM_MINUTE;
  const targetShorts = Math.min(MAX_CALENDAR_POSTS, weeks * shortsPerWeek);
  const targetLong = Math.min(MAX_CALENDAR_POSTS, weeks * longFormPerWeek);
  const monday0 = startOfIsoWeekYmd(now);
  const out = [];
  let slotIndex = 0;
  let shortCount = 0;
  for (let w = 0; shortCount < targetShorts && w < 52; w++) {
    const monday = addCalendarDays(monday0.year, monday0.month, monday0.day, w * 7);
    for (const weekday of shortWeekdays) {
      if (shortCount >= targetShorts) break;
      const when = slotAt(monday, weekday, shortHour, shortMinute);
      if (when.getTime() <= now.getTime()) continue;
      out.push({
        week: isoWeekKey(when),
        scheduledAt: when,
        slotIndex: slotIndex++,
        kind: "short"
      });
      shortCount += 1;
    }
  }
  let longCount = 0;
  for (let w = 0; longCount < targetLong && w < 52; w++) {
    const monday = addCalendarDays(monday0.year, monday0.month, monday0.day, w * 7);
    const when = slotAt(monday, longWeekday, longHour, longMinute);
    if (when.getTime() <= now.getTime()) continue;
    out.push({
      week: isoWeekKey(when),
      scheduledAt: when,
      slotIndex: slotIndex++,
      kind: "long"
    });
    longCount += 1;
  }
  out.sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime());
  return out.map((s, i) => __spreadProps(__spreadValues({}, s), { slotIndex: i }));
}
var SHORT_VIDEO_REPURPOSE_NETWORKS = ["youtube", "tiktok", "instagram"];
function shortVideoSeenKey(week, topic) {
  return `${week}|${String(topic || "")}|shorts|short`;
}
function videoCalendarSeenKey(opts) {
  if (opts.form === "short") return shortVideoSeenKey(opts.week, opts.topic);
  return `${opts.week}|${String(opts.topic || "")}|${opts.network || "youtube"}|long`;
}
function shortVideoGroupId(week, topic) {
  return `short:${week}:${String(topic || "").trim().slice(0, 120)}`;
}
function primaryShortVideoNetwork(networks) {
  for (const n of SHORT_VIDEO_REPURPOSE_NETWORKS) {
    if (networks.includes(n)) return n;
  }
  return networks[0] || "youtube";
}
function topicsForSocialCalendar(opts) {
  return pickSocialTopics({
    kit: opts.kit,
    used: opts.used,
    count: opts.slots.length,
    capabilities: opts.capabilities
  });
}

// src/client-networks.ts
var CFJC_IDS2 = /* @__PURE__ */ new Set([
  "cashforjunkcarscalgary",
  "cash-for-junk-cars-calgary",
  "cfjc"
]);
var FCW_IDS = /* @__PURE__ */ new Set([
  "flooringclearancewarehouse",
  "flooring-clearance-warehouse",
  "fcw"
]);
function isCfjcWorkspace(workspaceId) {
  const key = workspaceId.replace(/^www\./i, "").toLowerCase();
  if (CFJC_IDS2.has(key)) return true;
  return key.includes("cashforjunk") || key.includes("cash-for-junk");
}
function isFcwWorkspace(workspaceId) {
  const key = workspaceId.replace(/^www\./i, "").toLowerCase();
  if (FCW_IDS.has(key)) return true;
  return key.includes("flooringclearance") || key.includes("flooring-clearance");
}

// src/ai/cadence-plan.ts
var OCCUPIES = /* @__PURE__ */ new Set(["draft", "scheduled", "publishing", "failed"]);
function normalizeFormat(format) {
  const f = (format || "feed").toLowerCase().trim();
  if (f === "short" || f === "reel") return f === "reel" ? "reel" : "short";
  if (f === "video") return "video";
  return "feed";
}
function kindMatchesPost(kind, format) {
  const f = normalizeFormat(format);
  if (kind === "short") return f === "short" || f === "reel";
  if (kind === "video") return f === "video";
  return f === "feed" || f === "carousel" || f === "story";
}
var planChannels = /* @__PURE__ */ new WeakMap();
function channelsOf(channels) {
  return [...channels];
}
function shortPackChannelsForBrand(channels) {
  return SHORT_VIDEO_REPURPOSE_NETWORKS.filter((c) => channels.includes(c));
}
function feedChannelsForBrand(channels) {
  return channels.filter((c) => c !== "youtube" && c !== "tiktok" && c !== "google_business");
}
function gbpChannelsForBrand(channels) {
  return channels.includes("google_business") ? ["google_business"] : [];
}
function brandCadencePlan(channels) {
  const list = channelsOf(channels);
  const shorts = shortPackChannelsForBrand(list);
  const feed = feedChannelsForBrand(list);
  const gbp = gbpChannelsForBrand(list);
  const lanes = [];
  if (shorts.length) {
    lanes.push({
      kind: "short",
      channels: SOCIAL_CADENCE_SHORT_PACK,
      weekdays: DEFAULT_SHORT_PACK_WEEKDAYS,
      hour: DEFAULT_CADENCE_SLOT_HOUR,
      minute: DEFAULT_CADENCE_SLOT_MINUTE,
      perWeek: DEFAULT_SHORT_PACKS_PER_WEEK
    });
  }
  if (list.includes("youtube")) {
    lanes.push({
      kind: "video",
      channels: ["youtube"],
      weekdays: DEFAULT_LONG_FORM_WEEKDAYS,
      hour: DEFAULT_LONG_FORM_HOUR,
      minute: DEFAULT_LONG_FORM_MINUTE,
      perWeek: DEFAULT_LONG_FORM_PER_WEEK
    });
  }
  if (feed.length) {
    lanes.push({
      kind: "feed",
      channels: feed,
      weekdays: DEFAULT_FEED_WEEKDAYS,
      hour: DEFAULT_CADENCE_SLOT_HOUR,
      minute: DEFAULT_CADENCE_SLOT_MINUTE,
      perWeek: DEFAULT_FEED_PER_WEEK
    });
  }
  if (gbp.length) {
    lanes.push({
      kind: "feed",
      channels: gbp,
      weekdays: DEFAULT_GBP_WEEKDAYS,
      hour: DEFAULT_CADENCE_SLOT_HOUR,
      minute: DEFAULT_CADENCE_SLOT_MINUTE,
      perWeek: DEFAULT_GBP_PER_WEEK
    });
  }
  const plan = {
    version: SOCIAL_CADENCE_CONTRACT_VERSION,
    product: "configured",
    lanes
  };
  planChannels.set(plan, list);
  return plan;
}
function isNoVideoClientWorkspace(workspaceId) {
  const ws = String(workspaceId || "").trim();
  return Boolean(ws) && (isFcwWorkspace(ws) || isCfjcWorkspace(ws));
}
function channelCadenceTable(opts) {
  if (opts == null ? void 0 : opts.table) return opts.table;
  return isNoVideoClientWorkspace(opts == null ? void 0 : opts.workspaceId) ? CHANNEL_CADENCE_CLIENT : CHANNEL_CADENCE_V2;
}
function channelCadencePlan(channels, opts) {
  const list = channelsOf(channels);
  const table = channelCadenceTable(opts);
  const lanes = [];
  for (const channel of list) {
    const rows = table[planChannelForNetwork(channel)] || [];
    for (const row of rows) {
      if (row.kind === "feed" && !imagePostAllowedOnChannel(channel)) continue;
      const long = row.kind === "video";
      lanes.push(__spreadValues(__spreadValues({
        kind: row.kind,
        channels: [channel],
        weekdays: row.weekdays,
        hour: long ? DEFAULT_LONG_FORM_HOUR : DEFAULT_CADENCE_SLOT_HOUR,
        minute: long ? DEFAULT_LONG_FORM_MINUTE : DEFAULT_CADENCE_SLOT_MINUTE,
        perWeek: row.perWeek
      }, row.everyWeeks && row.everyWeeks > 1 ? { everyWeeks: row.everyWeeks } : {}), row.perMonth ? { perMonth: row.perMonth } : {}));
    }
  }
  const plan = { version: SOCIAL_CADENCE_CONTRACT_VERSION, product: "configured", lanes };
  planChannels.set(plan, list);
  return plan;
}
var SHORT_VOICE_CHARS = 600;
var LONG_VOICE_CHARS = 4200;
function shortsLanePlan(channels, opts) {
  var _a, _b;
  const table = channelCadenceTable(opts);
  const list = [...new Set(channels.map((c) => planChannelForNetwork(c)))];
  const rows = [];
  let makes = false;
  for (const channel of list) {
    const row = (table[channel] || []).find((r) => r.kind === "short");
    const carriage = SHORT_CARRIAGE[channel];
    if (!row || !carriage) continue;
    if (carriage === "home") makes = true;
    rows.push({ channel, perMonth: monthlyLaneTarget(row), carriage, weekdays: row.weekdays });
  }
  const shortsPerMonth = makes ? Math.max(0, ...rows.filter((r) => r.carriage === "home").map((r) => r.perMonth)) : 0;
  const long = list.includes("youtube") ? (table.youtube || []).filter((r) => r.kind === "video").reduce((n, r) => n + monthlyLaneTarget(r), 0) : 0;
  const voiceChars = shortsPerMonth * ((_a = opts == null ? void 0 : opts.shortChars) != null ? _a : SHORT_VOICE_CHARS) + long * ((_b = opts == null ? void 0 : opts.longChars) != null ? _b : LONG_VOICE_CHARS);
  const gbpProfileVideosPerMonth = rows.some((r) => r.carriage === "cover") ? shortsPerMonth : 0;
  const per = rows.map((r) => `${r.channel} ${r.perMonth}${r.carriage === "cover" ? " (cover posts)" : r.carriage === "video" ? " (native video)" : ""}`).join(", ");
  const profile = gbpProfileVideosPerMonth ? ` All ${gbpProfileVideosPerMonth} go to the Google Business profile videos.` : "";
  const line = shortsPerMonth ? `${shortsPerMonth} Shorts a month, on: ${per}.${profile} ${long} long video(s). Voice about ${voiceChars.toLocaleString("en-US")} characters a month.` : "No Shorts made on this workspace (no YouTube, TikTok or Instagram lane).";
  return { shortsPerMonth, longPerMonth: long, rows, gbpProfileVideosPerMonth, voiceChars, line };
}
function cadenceDayPlan(channels, month, opts) {
  const m = /^(\d{4})-(\d{2})$/.exec(month);
  if (!m) return [];
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const start = zonedWallTime(y, mo, 1, 0, 0, SOCIAL_CADENCE_TIME_ZONE);
  const last = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const through = `${month}-${String(last).padStart(2, "0")}`;
  const slots = listRequiredSlots(channelCadencePlan(channels, opts), { weeks: 6, now: new Date(start.getTime() - 1), through });
  const kindOf = { short: "short", feed: "image", video: "long" };
  const days = /* @__PURE__ */ new Map();
  for (const s of slots) {
    if (s.dayKey.slice(0, 7) !== month) continue;
    const d2 = days.get(s.dayKey) || { kinds: /* @__PURE__ */ new Set(), channels: /* @__PURE__ */ new Set(), long: /* @__PURE__ */ new Set() };
    if (s.kind === "video") for (const c of s.channels) d2.long.add(c);
    else {
      d2.kinds.add(kindOf[s.kind]);
      for (const c of s.channels) d2.channels.add(c);
    }
    days.set(s.dayKey, d2);
  }
  return [...days.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([dayKey, d2]) => __spreadValues({
    dayKey,
    kind: d2.kinds.size === 0 ? "long" : d2.kinds.size === 1 ? [...d2.kinds][0] : "mixed",
    channels: d2.kinds.size ? [...d2.channels].sort() : [...d2.long].sort()
  }, d2.long.size && d2.kinds.size ? { long: [...d2.long].sort() } : {}));
}
var EVERY_N_EPOCH_MONDAY_UTC = Date.UTC(2025, 11, 29);
function weeksSinceEpoch(year, month, day) {
  return Math.round((Date.UTC(year, month - 1, day) - EVERY_N_EPOCH_MONDAY_UTC) / (7 * 864e5));
}
function cadenceWindowEnd(opts) {
  var _a, _b;
  const now = (_a = opts == null ? void 0 : opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(12, (_b = opts == null ? void 0 : opts.weeks) != null ? _b : DEFAULT_CADENCE_WINDOW_WEEKS));
  let end = now.getTime() + weeks * 7 * 864e5;
  const through = typeof (opts == null ? void 0 : opts.through) === "string" ? opts.through.trim() : "";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(through);
  if (m) {
    const next = addCalendarDays(Number(m[1]), Number(m[2]), Number(m[3]), 1);
    const lastMs = zonedWallTime(next.year, next.month, next.day, 0, 0, SOCIAL_CADENCE_TIME_ZONE).getTime() - 1;
    if (Number.isFinite(lastMs)) end = Math.min(end, lastMs);
  }
  return new Date(end);
}
function resolveLaneChannels(plan, lane) {
  if (isShortPackRef(lane.channels)) return shortPackChannelsForBrand(planChannels.get(plan) || []);
  return [...lane.channels];
}
function listRequiredSlots(plan, opts) {
  var _a, _b, _c;
  const now = (_a = opts == null ? void 0 : opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const weeks = Math.max(1, Math.min(12, (_b = opts == null ? void 0 : opts.weeks) != null ? _b : DEFAULT_CADENCE_WINDOW_WEEKS));
  const end = cadenceWindowEnd({ weeks, now, through: opts == null ? void 0 : opts.through }).getTime();
  const monday0 = startOfIsoWeekYmd(now, SOCIAL_CADENCE_TIME_ZONE);
  const allow = (opts == null ? void 0 : opts.channels) && opts.channels.length ? new Set(opts.channels.map((c) => planChannelForNetwork(c))) : null;
  const out = [];
  for (const lane of plan.lanes) {
    let channels = resolveLaneChannels(plan, lane);
    if (allow) {
      channels = channels.filter((c) => [...allow].some((a) => cadenceChannelsEquivalent(a, c)));
    }
    if (!channels.length) continue;
    const weekdays = lane.weekdays.map((d2) => Math.max(1, Math.min(7, Math.floor(d2)))).slice(0, lane.perWeek);
    const pack = isShortPackRef(lane.channels);
    const every = Math.max(1, Math.floor((_c = lane.everyWeeks) != null ? _c : 1));
    for (let w = 0; w <= weeks; w++) {
      const monday = addCalendarDays(monday0.year, monday0.month, monday0.day, w * 7);
      if (every > 1 && (weeksSinceEpoch(monday.year, monday.month, monday.day) % every + every) % every !== 0) continue;
      for (const weekday of weekdays) {
        const ymd = addCalendarDays(monday.year, monday.month, monday.day, weekday - 1);
        if (lane.perMonth && Math.ceil(ymd.day / 7) > lane.perMonth) continue;
        const when = zonedWallTime(
          ymd.year,
          ymd.month,
          ymd.day,
          lane.hour,
          lane.minute,
          SOCIAL_CADENCE_TIME_ZONE
        );
        if (when.getTime() <= now.getTime() || when.getTime() > end) continue;
        const dayKey = dayKeyInTimeZone(when, SOCIAL_CADENCE_TIME_ZONE);
        const week = isoWeekKey(when);
        if (pack) {
          out.push({
            kind: lane.kind,
            dayKey,
            week,
            scheduledAt: when,
            channels,
            pack: true
          });
        } else {
          for (const channel of channels) {
            out.push({
              kind: lane.kind,
              dayKey,
              week,
              scheduledAt: new Date(when.getTime()),
              channels: [channel],
              pack: false
            });
          }
        }
      }
    }
  }
  out.sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime());
  return out;
}
function postDayKey(p) {
  if (!p.scheduledAt) return null;
  const d2 = typeof p.scheduledAt === "string" ? new Date(p.scheduledAt) : p.scheduledAt;
  if (Number.isNaN(d2.getTime())) return null;
  return dayKeyInTimeZone(d2, SOCIAL_CADENCE_TIME_ZONE);
}
function postCoversChannel(p, channel) {
  if (cadenceChannelsEquivalent(p.channel, channel)) return true;
  if (Array.isArray(p.networks)) {
    return p.networks.some((n) => cadenceChannelsEquivalent(String(n), channel));
  }
  return false;
}
function slotIsFilled(slot, posts) {
  if (slot.pack) {
    const covering = posts.filter((p) => {
      if (!OCCUPIES.has(String(p.status || "draft"))) return false;
      if (!kindMatchesPost("short", p.format)) return false;
      const day = postDayKey(p);
      return day === slot.dayKey;
    });
    return slot.channels.every((ch2) => {
      if (ch2 === "instagram") {
        return posts.some((p) => {
          if (!OCCUPIES.has(String(p.status || "draft"))) return false;
          if (!postCoversChannel(p, "instagram")) return false;
          return postDayKey(p) === slot.dayKey;
        });
      }
      return covering.some((p) => postCoversChannel(p, ch2));
    });
  }
  const ch = slot.channels[0];
  if (!ch) return false;
  return posts.some((p) => {
    if (!OCCUPIES.has(String(p.status || "draft"))) return false;
    if (!kindMatchesPost(slot.kind, p.format)) return false;
    if (!postCoversChannel(p, ch)) return false;
    return postDayKey(p) === slot.dayKey;
  });
}
function weeklyTargetMet(required, posts) {
  var _a, _b;
  const need = /* @__PURE__ */ new Map();
  for (const s of required) {
    if (s.pack) continue;
    const key = `${s.channels[0]}|${s.kind}|${s.week}`;
    need.set(key, ((_a = need.get(key)) != null ? _a : 0) + 1);
  }
  const have = /* @__PURE__ */ new Map();
  for (const p of posts) {
    if (!OCCUPIES.has(String(p.status || "draft"))) continue;
    const day = postDayKey(p);
    if (!day) continue;
    const week = isoWeekKey(/* @__PURE__ */ new Date(`${day}T12:00:00Z`));
    for (const key of need.keys()) {
      const [channel, kind, w] = key.split("|");
      if (w !== week || !kindMatchesPost(kind, p.format) || !postCoversChannel(p, channel)) continue;
      have.set(key, ((_b = have.get(key)) != null ? _b : 0) + 1);
    }
  }
  return (slot) => {
    var _a2, _b2;
    if (slot.pack) return false;
    const key = `${slot.channels[0]}|${slot.kind}|${slot.week}`;
    return ((_a2 = have.get(key)) != null ? _a2 : 0) >= ((_b2 = need.get(key)) != null ? _b2 : Infinity);
  };
}
function channelDayTaken(posts) {
  const rows = posts.map((p, i) => {
    var _a;
    return {
      id: p.id || `#${i}`,
      channel: (Array.isArray(p.networks) && p.networks.length ? p.networks.map(String) : [p.channel]).join("+"),
      status: String(p.status || "draft"),
      scheduledAt: (_a = p.scheduledAt) != null ? _a : null
    };
  });
  const cache = /* @__PURE__ */ new Map();
  return (channel, dayKey) => {
    if (!channel) return false;
    let days = cache.get(channel);
    if (!days) {
      days = socialChannelDaysTaken(rows, { channel }, { alsoStatuses: SLOT_ALSO_HOLDS, timeZone: SOCIAL_CADENCE_TIME_ZONE });
      cache.set(channel, days);
    }
    return days.has(dayKey);
  };
}
var SLOT_ALSO_HOLDS = ["draft", "failed"];
function cadenceKindForFormat(format) {
  const f = normalizeFormat(format);
  if (f === "short" || f === "reel") return "short";
  if (f === "video") return "video";
  return "feed";
}
function slotOccupancy(posts, plan, opts) {
  var _a, _b, _c;
  const weeks = Math.max(1, Math.min(12, (_a = opts == null ? void 0 : opts.weeks) != null ? _a : DEFAULT_CADENCE_WINDOW_WEEKS));
  const required = listRequiredSlots(plan, { weeks, now: opts == null ? void 0 : opts.now, channels: opts == null ? void 0 : opts.channels, through: opts == null ? void 0 : opts.through });
  const weekFull = weeklyTargetMet(required, posts);
  const isFilled = (s) => slotIsFilled(s, posts) || weekFull(s);
  const dayTaken = channelDayTaken(posts);
  const blockedSlot = (s) => !s.pack && dayTaken(s.channels[0], s.dayKey);
  const open = required.filter((s) => !isFilled(s) && !blockedSlot(s));
  const rowMap = /* @__PURE__ */ new Map();
  const bump = (channel, kind, field) => {
    const key = `${channel}|${kind}`;
    let row = rowMap.get(key);
    if (!row) {
      row = { channel, kind, required: 0, filled: 0, open: 0 };
      rowMap.set(key, row);
    }
    row[field] += 1;
  };
  for (const slot of required) {
    const filled = isFilled(slot);
    const blocked = !filled && blockedSlot(slot);
    for (const ch of slot.channels) {
      bump(ch, slot.kind, "required");
      if (filled) bump(ch, slot.kind, "filled");
      if (blocked) {
        const row = rowMap.get(`${ch}|${slot.kind}`);
        row.blocked = ((_b = row.blocked) != null ? _b : 0) + 1;
      }
    }
  }
  for (const row of rowMap.values()) {
    row.open = Math.max(0, row.required - row.filled - ((_c = row.blocked) != null ? _c : 0));
  }
  return {
    windowWeeks: weeks,
    required,
    open,
    rows: [...rowMap.values()].sort(
      (a, b) => a.kind === b.kind ? a.channel.localeCompare(b.channel) : a.kind.localeCompare(b.kind)
    )
  };
}
var MONTH_FILL_SLOT_CEILING = 400;
function planFillFromOpenSlots(posts, plan, opts) {
  var _a;
  const occ = slotOccupancy(posts, plan, {
    weeks: opts == null ? void 0 : opts.weeks,
    now: opts == null ? void 0 : opts.now,
    channels: opts == null ? void 0 : opts.channels,
    through: opts == null ? void 0 : opts.through
  });
  const media = opts == null ? void 0 : opts.mediaKind;
  const channel = (_a = opts == null ? void 0 : opts.channel) == null ? void 0 : _a.trim();
  const max = Math.max(1, (opts == null ? void 0 : opts.max) != null ? Math.min(MONTH_FILL_SLOT_CEILING, opts.max) : MAX_CALENDAR_POSTS);
  const filtered = occ.open.filter((s) => {
    if (media === "image" && s.kind !== "feed") return false;
    if (media === "video" && s.kind === "feed") return false;
    if (!channel) return true;
    if (s.pack) return s.channels.some((c) => cadenceChannelsEquivalent(c, channel));
    return s.channels.some((c) => cadenceChannelsEquivalent(c, channel));
  });
  return filtered.slice(0, max);
}
function videoFormForCadenceKind(kind) {
  if (kind === "short") return "short";
  if (kind === "video") return "long";
  return null;
}
function cadenceSnapshotForBrand(channels, posts, opts) {
  const plan = brandCadencePlan(channels);
  const occ = slotOccupancy(posts, plan, opts);
  return { windowWeeks: occ.windowWeeks, rows: occ.rows };
}
function monthlyCadenceGrid(plan, posts, month) {
  var _a;
  const rows = /* @__PURE__ */ new Map();
  for (const lane of plan.lanes) {
    for (const channel of resolveLaneChannels(plan, lane)) {
      const key = `${channel}|${lane.kind}`;
      const row = (_a = rows.get(key)) != null ? _a : { channel, kind: lane.kind, target: 0, booked: 0, gap: 0, over: 0 };
      row.target += monthlyLaneTarget(lane);
      rows.set(key, row);
    }
  }
  for (const post of posts) {
    if (!OCCUPIES.has(String(post.status || "draft"))) continue;
    const day = postDayKey(post);
    if (!day || day.slice(0, 7) !== month) continue;
    for (const row of rows.values()) {
      if (kindMatchesPost(row.kind, post.format) && postCoversChannel(post, row.channel)) row.booked += 1;
    }
  }
  for (const row of rows.values()) {
    row.gap = Math.max(0, row.target - row.booked);
    row.over = Math.max(0, row.booked - row.target);
  }
  return [...rows.values()].sort((a, b) => a.channel.localeCompare(b.channel) || a.kind.localeCompare(b.kind));
}
function channelCadenceSnapshot(channels, posts, opts) {
  var _a, _b, _c, _d, _e, _f;
  const off = ((opts == null ? void 0 : opts.notConnected) || []).map((c) => planChannelForNetwork(c)).filter(Boolean);
  const isOff = (channel) => off.some((c) => cadenceChannelsEquivalent(c, channel));
  const configured = channelsOf(channels);
  const baseAllow = ((_a = opts == null ? void 0 : opts.channels) == null ? void 0 : _a.length) ? opts.channels : configured;
  const allowList = baseAllow.filter((c) => !isOff(planChannelForNetwork(c)));
  const plan = channelCadencePlan(configured, { workspaceId: opts == null ? void 0 : opts.workspaceId, table: opts == null ? void 0 : opts.table });
  const occ = allowList.length ? slotOccupancy(posts, plan, __spreadProps(__spreadValues({}, opts), { channels: allowList })) : { windowWeeks: Math.max(1, Math.min(12, (_b = opts == null ? void 0 : opts.weeks) != null ? _b : DEFAULT_CADENCE_WINDOW_WEEKS)), required: [], open: [], rows: [] };
  const month = (opts == null ? void 0 : opts.month) || dayKeyInTimeZone((_c = opts == null ? void 0 : opts.now) != null ? _c : /* @__PURE__ */ new Date(), SOCIAL_CADENCE_TIME_ZONE).slice(0, 7);
  const monthly = monthlyCadenceGrid(plan, posts, month).filter(
    (row) => allowList.some((c) => cadenceChannelsEquivalent(planChannelForNetwork(c), row.channel))
  );
  const rows = [...occ.rows];
  const notConnected = [];
  for (const channel of configured.map((c) => planChannelForNetwork(c))) {
    if (!isOff(channel) || notConnected.includes(channel)) continue;
    notConnected.push(channel);
    const kinds = new Set(plan.lanes.filter((l) => resolveLaneChannels(plan, l).some((c) => cadenceChannelsEquivalent(c, channel))).map((l) => l.kind));
    for (const kind of kinds) rows.push({ channel, kind, required: 0, filled: 0, open: 0, notConnected: true });
  }
  const now = (_d = opts == null ? void 0 : opts.now) != null ? _d : /* @__PURE__ */ new Date();
  const staleDrafts = { past: 0, undated: 0 };
  for (const post of posts) {
    const reason = staleDraftReason(post, now);
    if (!reason) continue;
    if (reason === "past") staleDrafts.past += 1;
    else staleDrafts.undated += 1;
    const kind = cadenceKindForFormat(post.format);
    for (const row of rows) {
      if (row.kind !== kind || !postCoversChannel(post, row.channel)) continue;
      if (reason === "past") row.pastDrafts = ((_e = row.pastDrafts) != null ? _e : 0) + 1;
      else row.undatedDrafts = ((_f = row.undatedDrafts) != null ? _f : 0) + 1;
    }
  }
  return { windowWeeks: occ.windowWeeks, rows, month, monthly, notConnected, staleDrafts };
}
function staleDraftReason(post, now = /* @__PURE__ */ new Date()) {
  if (String(post.status || "draft") !== "draft") return null;
  const at = post.scheduledAt;
  if (at === null || at === void 0 || at === "") return "undated";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "undated";
  return t < now.getTime() ? "past" : null;
}

// src/token-health.ts
var EXPIRING_MS = 24 * 60 * 60 * 1e3;
var NON_REFRESHABLE_EXPIRING_MS = 14 * 24 * 60 * 60 * 1e3;
function accountNeedsReconnect(health) {
  return health === "expired" || health === "revoked" || health === "error";
}

// src/social-connections.ts
var BUSINESS_ROCKET_FACEBOOK_PAGE_ID = "710540378819368";
var FCW_FACEBOOK_PAGE_ID = "111096942077668";
var PAVILION_FACEBOOK_PAGE_ID = "61595750031480";
var AURAFLUX_FACEBOOK_PAGE_ID = "61596156366076";
var ROB_REFERRALS_FACEBOOK_PAGE_ID = "61596463282936";
var AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID = "1458796920643434";
var PAVILION_FACEBOOK_CLASSIC_PAGE_ID = "1470708326116228";
var META_PAGE_ID_ALIASES = {
  [AURAFLUX_FACEBOOK_PAGE_ID]: [AURAFLUX_FACEBOOK_CLASSIC_PAGE_ID],
  [PAVILION_FACEBOOK_PAGE_ID]: [PAVILION_FACEBOOK_CLASSIC_PAGE_ID]
};
var ROB_REFERRALS_YOUTUBE_CHANNEL_ID = "UCDTFPlg5-_DneemxRCDuBmQ";
var PAVILION_LINKEDIN_ORG_URN = "urn:li:organization:146912470";
var AURAFLUX_LINKEDIN_ORG_URN = "urn:li:organization:146922266";
var BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT = "urn:li:organization:110676170";
var PERSONAL_LINKEDIN_WORKSPACES = /* @__PURE__ */ new Set(["rob-referrals"]);
function defaultSocialAllowlist(overrides = {}) {
  const ids = (...v) => v.map((x) => x.trim()).filter(Boolean);
  const base = {
    br: { facebook: ids(BUSINESS_ROCKET_FACEBOOK_PAGE_ID), linkedin: ids(BUSINESS_ROCKET_LINKEDIN_ORG_URN_DEFAULT) },
    flooringclearancewarehouse: { facebook: ids(FCW_FACEBOOK_PAGE_ID) },
    pavilion: { facebook: ids(PAVILION_FACEBOOK_PAGE_ID), linkedin: ids(PAVILION_LINKEDIN_ORG_URN) },
    auraflux: { facebook: ids(AURAFLUX_FACEBOOK_PAGE_ID), linkedin: ids(AURAFLUX_LINKEDIN_ORG_URN) },
    "rob-referrals": { facebook: ids(ROB_REFERRALS_FACEBOOK_PAGE_ID), youtube: ids(ROB_REFERRALS_YOUTUBE_CHANNEL_ID) }
  };
  for (const [ws, nets] of Object.entries(overrides)) {
    base[ws] = __spreadValues({}, base[ws] || {});
    for (const [net, list] of Object.entries(nets)) {
      const next = ids(...list || []);
      if (next.length) base[ws][net] = next;
    }
  }
  return base;
}
function normalizeRef(network, ref) {
  const v = String(ref || "").trim();
  if (network === "linkedin" && /^\d+$/.test(v)) return `urn:li:organization:${v}`;
  return v;
}
function checkSocialAllowlist(input) {
  var _a, _b, _c;
  const list = (_a = input.allowlist) != null ? _a : defaultSocialAllowlist();
  const net = input.network === "meta" ? "facebook" : input.network;
  const expected = (((_b = list[input.workspaceId]) == null ? void 0 : _b[net]) || []).map((x) => normalizeRef(net, x));
  const actual = normalizeRef(net, input.accountRef || "");
  if (net === "linkedin" && PERSONAL_LINKEDIN_WORKSPACES.has(input.workspaceId)) {
    return { state: "skipped", expected: [], actual };
  }
  if (!actual) return { state: "not_connected", expected, actual: "" };
  if (!expected.length) return { state: "not_set", expected, actual };
  if (expected.includes(actual)) return { state: "ok", expected, actual };
  if (net === "facebook") {
    const aliases = (_c = input.aliases) != null ? _c : META_PAGE_ID_ALIASES;
    const aliasOf = expected.find((id) => (aliases[id] || []).some((a) => String(a).trim() === actual));
    if (aliasOf) return { state: "ok", expected, actual, aliasOf };
  }
  return { state: "mismatch", expected, actual };
}

// src/account-usable.ts
function lower(v) {
  return String(v != null ? v : "").trim().toLowerCase();
}
function normalNetwork(n) {
  const v = lower(n);
  return v === "meta" ? "facebook" : v;
}
function socialAccountNetwork(row) {
  return normalNetwork(String(row.network || row.channel || row.platform || ""));
}
function socialAccountChannels(row) {
  var _a;
  const own = lower(row.platform || row.channel || row.network);
  if (!own) return [];
  if (own === "meta") {
    const ig = String((_a = (row.meta || {}).igUserId) != null ? _a : "").trim();
    return ig ? ["facebook", "instagram"] : ["facebook"];
  }
  return [normalNetwork(own)];
}
function socialAccountRef(row, network) {
  const net = normalNetwork(network || socialAccountNetwork(row));
  const meta = row.meta || {};
  const pick = (...v) => {
    var _a;
    return String((_a = v.find((x) => String(x != null ? x : "").trim() && !/^pending/i.test(String(x)))) != null ? _a : "").trim();
  };
  if (net === "facebook") return pick(meta.pageId, row.accountRef, row.externalAccountId, row.externalId);
  if (net === "instagram") return pick(meta.igUserId, row.accountRef);
  if (net === "linkedin") return pick(meta.organizationUrn, row.accountRef, row.externalAccountId, row.externalId);
  return pick(row.accountRef, row.externalAccountId, row.externalId);
}
var LABEL = {
  connected: "Connected",
  checking: "Check failed, retrying",
  needs_reconnect: "Needs reconnect",
  expired: "Expired",
  wrong_page: "Wrong Page",
  disconnected: "Not connected"
};
function result(state, reason = "") {
  return { usable: state === "connected" || state === "checking", state, label: LABEL[state], reason };
}
function socialAccountUsability(row, opts = {}) {
  var _a, _b, _c, _d, _e, _f;
  if (!row) return result("disconnected");
  if (row.connected === false) return result("disconnected");
  const status = lower((_a = row.status) != null ? _a : row.connected ? "connected" : "");
  const ext = String((_c = (_b = row.externalAccountId) != null ? _b : row.externalId) != null ? _c : "");
  if (/^pending/i.test(ext)) return result("disconnected", "Signed in; waiting for a Page pick.");
  const health = lower(row.health);
  if (status === "error") return result(health === "expired" ? "expired" : "needs_reconnect", "The last check failed. Reconnect.");
  if (status !== "connected") return result("disconnected");
  if (health === "expired") return result("expired", "The token expired. Reconnect.");
  if (accountNeedsReconnect(health)) return result("needs_reconnect", "The token no longer works. Reconnect.");
  const ws = String((_e = (_d = opts.workspaceId) != null ? _d : row.workspaceId) != null ? _e : "").trim();
  const network = normalNetwork(opts.network || socialAccountNetwork(row));
  if (ws && (network === "facebook" || network === "linkedin" || network === "youtube")) {
    const ref = socialAccountRef(row, network);
    if (ref) {
      const pin = checkSocialAllowlist({ workspaceId: ws, network, accountRef: ref, allowlist: opts.allowlist, aliases: (_f = opts.aliases) != null ? _f : META_PAGE_ID_ALIASES });
      if (pin.state === "mismatch") {
        return result("wrong_page", `Connected to ${ref}, not the pinned ${pin.expected.join(" or ")}. Reconnect and pick the right Page.`);
      }
    }
  }
  if (health === "degraded") return result("checking", "A check failed; it is retried on the next run.");
  return result("connected");
}
function socialAccountUsable(row, opts = {}) {
  return socialAccountUsability(row, opts).usable;
}

// src/ai/slot-hygiene.ts
function slotAccountHealthy(account, opts) {
  return socialAccountUsable(account, opts);
}
function cadenceChannelsWithHealthyAccounts(channels, accounts, opts) {
  const hand = ((opts == null ? void 0 : opts.byHand) || []).map((c) => planChannelForNetwork(c));
  const healthy = [];
  for (const a of accounts) {
    for (const network of socialAccountChannels(a)) {
      if (socialAccountUsable(a, { workspaceId: opts == null ? void 0 : opts.workspaceId, network })) healthy.push(planChannelForNetwork(network));
    }
  }
  const live = [];
  const notConnected = [];
  for (const raw of channels) {
    const channel = planChannelForNetwork(raw);
    if (!channel || live.includes(channel) || notConnected.includes(channel)) continue;
    const ok = hand.some((c) => cadenceChannelsEquivalent(c, channel)) || healthy.some((c) => cadenceChannelsEquivalent(c, channel));
    (ok ? live : notConnected).push(channel);
  }
  return { live, notConnected };
}
var LABEL2 = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  google_business: "Google Business",
  youtube: "YouTube",
  tiktok: "TikTok"
};
function label(channels) {
  return channels.map((c) => LABEL2[c] || c).join(" + ");
}
function kindLabel(kind) {
  return kind === "video" ? "long video" : kind;
}
function shortDay(dayKey) {
  const [y, m, d2] = dayKey.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" }).format(
    new Date(Date.UTC(y, m - 1, d2, 12))
  ).replace(",", "");
}
var DRAFT_RESLOT_MAX_WEEKS = 12;
function planDraftReslots(posts, plan, opts) {
  var _a, _b, _c, _d;
  const now = (_a = opts == null ? void 0 : opts.now) != null ? _a : /* @__PURE__ */ new Date();
  const stale = posts.map((post) => ({ post, reason: staleDraftReason(post, now) })).filter((x) => Boolean(x.reason) && (!(opts == null ? void 0 : opts.only) || opts.only(x.post))).sort((a, b) => {
    if (a.reason !== b.reason) return a.reason === "past" ? -1 : 1;
    const at = (p) => p.scheduledAt ? Date.parse(String(p.scheduledAt instanceof Date ? p.scheduledAt.toISOString() : p.scheduledAt)) : 0;
    return at(a.post) - at(b.post) || a.post.id.localeCompare(b.post.id);
  });
  if (!stale.length) return [];
  const staleIds = new Set(stale.map((x) => x.post.id));
  const working = posts.filter((p) => !staleIds.has(p.id)).map((p) => __spreadValues({}, p));
  const allow = ((_b = opts == null ? void 0 : opts.channels) == null ? void 0 : _b.length) ? opts.channels.map((c) => planChannelForNetwork(c)) : null;
  const planHas = (channel, kind) => plan.lanes.some((l) => l.kind === kind && resolveLaneChannels(plan, l).some((c) => cadenceChannelsEquivalent(c, channel)));
  const windows = [
    { weeks: opts == null ? void 0 : opts.weeks, through: (_c = opts == null ? void 0 : opts.through) != null ? _c : null },
    { weeks: DRAFT_RESLOT_MAX_WEEKS, through: null }
  ];
  const out = [];
  for (const { post, reason } of stale) {
    const kind = cadenceKindForFormat(post.format);
    const nets = (Array.isArray(post.networks) && post.networks.length ? post.networks.map(String) : [post.channel]).map((n) => planChannelForNetwork(n)).filter(Boolean);
    const channels = [...new Set(nets)];
    const from = post.scheduledAt ? post.scheduledAt instanceof Date ? post.scheduledAt.toISOString() : String(post.scheduledAt) : null;
    const was = reason === "undated" ? "no date" : from && Number.isFinite(Date.parse(from)) ? shortDay(dayKeyInTimeZone(new Date(from), SOCIAL_CADENCE_TIME_ZONE)) : "a past date";
    const base = { id: post.id, reason, from, kind, channels };
    const what = `${label(channels)} ${kindLabel(kind)} draft (${was})`;
    const off = allow ? channels.filter((c) => !allow.some((a) => cadenceChannelsEquivalent(a, c))) : [];
    if (!channels.length || off.length) {
      out.push(__spreadProps(__spreadValues({}, base), {
        to: null,
        dayKey: null,
        note: `${what}: not moved, ${off.length ? `${label(off)} is not connected` : "it has no channel"}. Connect it, or cancel the draft.`
      }));
      continue;
    }
    const lanes = channels.filter((c) => planHas(c, kind));
    if (!lanes.length) {
      out.push(__spreadProps(__spreadValues({}, base), { to: null, dayKey: null, note: `${what}: not moved, the cadence has no ${kindLabel(kind)} day for ${label(channels)}. Pick a day by hand, or cancel it.` }));
      continue;
    }
    let pick = null;
    for (const w of windows) {
      const openFor = (channel) => planFillFromOpenSlots(working, plan, __spreadProps(__spreadValues({
        weeks: w.weeks,
        through: w.through,
        now,
        mediaKind: kind === "feed" ? "image" : "video",
        channel
      }, allow ? { channels: allow } : {}), {
        max: 1e4
      })).filter((s) => !s.pack && s.kind === kind && cadenceChannelsEquivalent(s.channels[0], channel));
      const [first, ...rest] = lanes;
      const others = rest.map((c) => new Set(openFor(c).map((s) => s.dayKey)));
      pick = (_d = openFor(first).find((s) => others.every((days) => days.has(s.dayKey)))) != null ? _d : null;
      if (pick) break;
    }
    if (!pick) {
      out.push(__spreadProps(__spreadValues({}, base), {
        to: null,
        dayKey: null,
        note: `${what}: not moved, no open ${label(lanes)} ${kindLabel(kind)} day in the next ${DRAFT_RESLOT_MAX_WEEKS} weeks. Pick a day by hand, or cancel it.`
      }));
      continue;
    }
    working.push(__spreadProps(__spreadValues({}, post), { status: "draft", scheduledAt: pick.scheduledAt.toISOString() }));
    out.push(__spreadProps(__spreadValues({}, base), { to: pick.scheduledAt, dayKey: pick.dayKey, note: `${what} moved to ${shortDay(pick.dayKey)}.` }));
  }
  return out;
}

// src/ai/monthly-sprint.ts
var MONTHLY_SPRINT_SOURCE = "monthly-sprint";
var MONTHLY_SPRINT_CHUNK_SLOTS = 3;
var MONTHLY_SPRINT_WAITING_DRAFT_LIMIT = 48;
var MONTHLY_SPRINT_CHUNK_BUDGET_MS = 22e4;
var MONTHLY_SPRINT_BRAND_STAGGER_MS = 18e4;
var MONTHLY_SPRINT_BRANDS = ["pavilion", "businessrocket", "auraflux"];
function isMonthlySprintSource(source) {
  return String(source || "") === MONTHLY_SPRINT_SOURCE;
}
function waitingDraftLimitForSource(source) {
  if (isMonthlySprintSource(source)) return MONTHLY_SPRINT_WAITING_DRAFT_LIMIT;
  return MAX_WAITING_AI_DRAFTS;
}
function countWaitingDrafts(posts, opts) {
  const want = opts == null ? void 0 : opts.source;
  return posts.filter((p) => {
    if (String(p.status || "") !== "draft") return false;
    if (!want) return true;
    return String((p.aiMeta || {}).source || "") === want;
  }).length;
}
function shouldPauseForWaitingDrafts(posts, opts) {
  if (opts == null ? void 0 : opts.force) return { pause: false, waiting: 0, limit: MAX_WAITING_AI_DRAFTS, note: "" };
  const weeklyWaiting = posts.filter((p) => {
    if (String(p.status || "") !== "draft") return false;
    const src = String((p.aiMeta || {}).source || "");
    return src !== MONTHLY_SPRINT_SOURCE;
  }).length;
  const limit = MAX_WAITING_AI_DRAFTS;
  if (weeklyWaiting >= limit) {
    return {
      pause: true,
      waiting: weeklyWaiting,
      limit,
      note: `${weeklyWaiting} weekly drafts are waiting for approval. Approve or discard some to resume.`
    };
  }
  return { pause: false, waiting: weeklyWaiting, limit, note: "" };
}
function planMonthlySprintChunks(openSlots, opts) {
  var _a, _b, _c;
  const chunkSize = Math.max(1, Math.min(8, (_a = opts == null ? void 0 : opts.chunkSize) != null ? _a : MONTHLY_SPRINT_CHUNK_SLOTS));
  const max = Math.max(1, Math.min(MAX_CALENDAR_POSTS * 2, (_b = opts == null ? void 0 : opts.max) != null ? _b : MAX_CALENDAR_POSTS));
  const mediaKind = (_c = opts == null ? void 0 : opts.mediaKind) != null ? _c : "image";
  const total = Math.min(openSlots.length, max);
  const chunks = [];
  for (let cursor = 0; cursor < total; cursor += chunkSize) {
    const end = Math.min(total, cursor + chunkSize);
    chunks.push({
      chunkIndex: chunks.length,
      cursor,
      end,
      size: end - cursor,
      mediaKind
    });
  }
  return chunks;
}
function nextMonthlySprintChunk(openCount, cursor, opts) {
  var _a, _b;
  const chunkSize = Math.max(1, Math.min(8, (_a = opts == null ? void 0 : opts.chunkSize) != null ? _a : MONTHLY_SPRINT_CHUNK_SLOTS));
  const start = Math.max(0, Math.floor(cursor));
  if (start >= openCount) return null;
  const end = Math.min(openCount, start + chunkSize);
  return {
    chunkIndex: Math.floor(start / chunkSize),
    cursor: start,
    end,
    size: end - start,
    mediaKind: (_b = opts == null ? void 0 : opts.mediaKind) != null ? _b : "image"
  };
}
function sliceOpenSlotsForChunk(openSlots, opts) {
  var _a, _b;
  const planned = Math.min(
    openSlots.length,
    Math.max(1, (_a = opts == null ? void 0 : opts.max) != null ? _a : MAX_CALENDAR_POSTS)
  );
  const list = openSlots.slice(0, planned);
  if ((opts == null ? void 0 : opts.sprint) && list.length && list.every(isKeyedSlot)) {
    const out = sliceKeyedSlots(list, opts);
    return __spreadProps(__spreadValues({}, out), { slots: out.slots });
  }
  if (!(opts == null ? void 0 : opts.sprint)) {
    return {
      slots: [...list],
      cursor: 0,
      nextCursor: list.length,
      remaining: 0,
      done: true,
      planned: list.length
    };
  }
  const chunk = nextMonthlySprintChunk(list.length, (_b = opts.cursor) != null ? _b : 0, {
    chunkSize: opts.chunkSize
  });
  if (!chunk) {
    return {
      slots: [],
      cursor: list.length,
      nextCursor: list.length,
      remaining: 0,
      done: true,
      planned: list.length
    };
  }
  const slots = list.slice(chunk.cursor, chunk.end);
  const nextCursor = chunk.end;
  return {
    slots,
    cursor: chunk.cursor,
    nextCursor,
    remaining: Math.max(0, list.length - nextCursor),
    done: nextCursor >= list.length,
    planned: list.length
  };
}
function isKeyedSlot(slot) {
  const s = slot;
  return Boolean(s && s.scheduledAt instanceof Date && !Number.isNaN(s.scheduledAt.getTime()) && Array.isArray(s.channels));
}
var SLOT_KEY_CHANNELS = ["facebook", "meta", "instagram", "linkedin", "google_business", "youtube", "tiktok", "threads", "x"];
var SLOT_KEY_KINDS = ["feed", "short", "video"];
var SLOT_KEY_MIN = 1e12;
function sprintSlotKey(slot) {
  const channel = slot.channels.length > 1 ? 0 : SLOT_KEY_CHANNELS.indexOf(String(slot.channels[0] || "").toLowerCase());
  const kind = Math.max(0, SLOT_KEY_KINDS.indexOf(String(slot.kind || "feed")));
  const rank = (channel < 0 ? SLOT_KEY_CHANNELS.length : channel) * 3 + kind;
  return slot.scheduledAt.getTime() * 64 + Math.min(63, rank);
}
function sliceKeyedSlots(list, opts) {
  var _a, _b;
  const chunkSize = Math.max(1, Math.min(8, (_a = opts.chunkSize) != null ? _a : MONTHLY_SPRINT_CHUNK_SLOTS));
  const raw = Number((_b = opts.cursor) != null ? _b : 0);
  const after = Number.isFinite(raw) && raw >= SLOT_KEY_MIN ? raw : -Infinity;
  const keyed = list.map((slot) => ({ slot, key: sprintSlotKey(slot) })).sort((a, b) => a.key - b.key);
  const ahead = keyed.filter((k) => k.key > after);
  const take = ahead.slice(0, chunkSize);
  const cursor = after === -Infinity ? 0 : after;
  const nextCursor = take.length ? take[take.length - 1].key : cursor;
  const remaining = ahead.length - take.length;
  return {
    slots: take.map((k) => k.slot),
    cursor,
    nextCursor,
    remaining,
    done: remaining <= 0,
    planned: list.length
  };
}
function fillDraftSource(sprint) {
  return sprint ? MONTHLY_SPRINT_SOURCE : CALENDAR_DRAFT_SOURCE;
}
function isCalendarOrSprintSource(source) {
  const s = String(source || "");
  return s === CALENDAR_DRAFT_SOURCE || s === MONTHLY_SPRINT_SOURCE;
}
function emptyMonthlySprintProgress(brand, mediaKind) {
  return {
    brand,
    mediaKind,
    planned: 0,
    cursor: 0,
    drafted: 0,
    skipped: 0,
    done: true,
    note: ""
  };
}
function applyChunkToProgress(prev, chunk, planned) {
  return __spreadProps(__spreadValues({}, prev), {
    planned,
    cursor: chunk.cursor,
    drafted: prev.drafted + chunk.drafted,
    skipped: prev.skipped + chunk.skipped,
    done: chunk.done,
    note: chunk.note || prev.note
  });
}
function buildMonthlySprintScorecard(input) {
  return {
    brand: input.brand,
    image: input.image,
    video: input.video,
    imageReady: Math.max(0, input.imageReady),
    videoReady: Math.max(0, input.videoReady),
    blocked: Math.max(0, input.blocked)
  };
}
function runMonthlySocialSprintPlan(opts) {
  var _a;
  const planned = Math.max(0, opts.openSlotCount);
  const placeholders = Array.from({ length: planned }, () => ({}));
  const chunks = planMonthlySprintChunks(placeholders, {
    chunkSize: opts.chunkSize,
    mediaKind: opts.mediaKind,
    max: Math.max(planned, 1)
  }).filter((c) => c.size > 0 && c.cursor < planned);
  const next = nextMonthlySprintChunk(planned, (_a = opts.cursor) != null ? _a : 0, {
    chunkSize: opts.chunkSize,
    mediaKind: opts.mediaKind
  });
  return {
    brand: opts.brand,
    mediaKind: opts.mediaKind,
    planned,
    chunks,
    next
  };
}

// src/ai/fill-backoff.ts
var FILL_SKIP_BACKOFF_MS = 24 * 60 * 60 * 1e3;
var FILL_SKIP_LEDGER_MAX = 30;
var FILL_SKIP_CODES = [
  "no_video_maker",
  "no_account",
  "day_held",
  "no_topic",
  "duplicate",
  "draft_failed"
];
function fillSlotKey(slot) {
  let day = slot.dayKey || "";
  if (!day && slot.scheduledAt) {
    const d2 = slot.scheduledAt instanceof Date ? slot.scheduledAt : new Date(slot.scheduledAt);
    if (!Number.isNaN(d2.getTime())) day = dayKeyInTimeZone(d2, SOCIAL_CADENCE_TIME_ZONE);
  }
  return `${day}|${[...slot.channels].map(String).join("+")}|${slot.kind || "feed"}`;
}
function stableJson(value) {
  if (value === void 0) return "null";
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (value instanceof Date) return JSON.stringify(value.toISOString());
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  const obj = value;
  return `{${Object.keys(obj).sort().map((k) => `${JSON.stringify(k)}:${stableJson(obj[k])}`).join(",")}}`;
}
function fillSkipState(...parts) {
  const text = stableJson(parts);
  let h2 = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h2 ^= text.charCodeAt(i);
    h2 = Math.imul(h2, 16777619) >>> 0;
  }
  return h2.toString(36);
}
function parseFillSkipLedger(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const row of raw) {
    if (!row || typeof row !== "object") continue;
    const r = row;
    const k = typeof r.k === "string" ? r.k : "";
    const c = r.c;
    const s = typeof r.s === "string" ? r.s : "";
    const a = typeof r.a === "number" && Number.isFinite(r.a) ? r.a : NaN;
    if (!k || !FILL_SKIP_CODES.includes(c) || !Number.isFinite(a)) continue;
    out.push(__spreadValues({ k, c, s, a }, typeof r.d === "string" && r.d ? { d: r.d.slice(0, 80) } : {}));
  }
  return out;
}
function nowMs(now) {
  if (typeof now === "number") return now;
  return (now != null ? now : /* @__PURE__ */ new Date()).getTime();
}
function fillSkipActive(entry, opts) {
  const age = nowMs(opts.now) - entry.a;
  return entry.s === opts.state && age >= 0 && age < FILL_SKIP_BACKOFF_MS;
}
function partitionFillSlots(slots, ledger, opts) {
  const byKey = new Map(ledger.map((e) => [e.k, e]));
  const fresh = [];
  const waiting = [];
  for (const slot of slots) {
    const entry = byKey.get(opts.keyOf(slot));
    if (entry && fillSkipActive(entry, { now: opts.now, state: opts.stateOf(slot) })) waiting.push({ slot, entry });
    else fresh.push(slot);
  }
  return { fresh, waiting };
}
function nextFillSkipLedger(prev, opts) {
  const now = nowMs(opts.now);
  const today = dayKeyInTimeZone(new Date(now), SOCIAL_CADENCE_TIME_ZONE);
  const touched = /* @__PURE__ */ new Set([...opts.attempted, ...opts.skips.map((s) => s.k)]);
  const out = /* @__PURE__ */ new Map();
  for (const e of prev) {
    if (touched.has(e.k)) continue;
    if (now - e.a >= FILL_SKIP_BACKOFF_MS || now < e.a) continue;
    if (opts.openKeys && !opts.openKeys.has(e.k)) continue;
    out.set(e.k, e);
  }
  for (const s of opts.skips) out.set(s.k, s);
  return [...out.values()].filter((e) => (e.k.split("|")[0] || "") >= today).sort((a, b) => a.k.localeCompare(b.k)).slice(0, FILL_SKIP_LEDGER_MAX);
}
function fillSkipLedgerChanged(prev, next) {
  const sig = (list) => list.map((e) => `${e.k}#${e.c}#${e.s}`).sort().join(",");
  return sig(prev) !== sig(next);
}
function fillSkipLedgerRetried(prev, next) {
  const at = new Map(prev.map((e) => [e.k, e.a]));
  return next.some((e) => at.has(e.k) && Number(e.a) > Number(at.get(e.k)));
}
var CHANNEL_LABEL = {
  facebook: "Facebook",
  meta: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  google_business: "Google Business",
  youtube: "YouTube",
  tiktok: "TikTok"
};
function kindLabel2(kind) {
  return kind === "video" ? "long video" : kind === "short" ? "short" : "post";
}
function dayLabel(dayKey) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dayKey);
  if (!m) return dayKey || "no day";
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" }).format(new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12))).replace(",", "");
}
function parseFillSlotKey(key) {
  const [dayKey = "", channels = "", kind = "feed"] = key.split("|");
  return { dayKey, channels: channels.split("+").filter(Boolean), kind };
}
var REASON = {
  no_video_maker: (c, k) => `Fill has no ${kindLabel2(k)} maker for ${c}. Post it by hand, or turn this lane off.`,
  no_account: (c) => `${c} has no connected, healthy account. Connect it and Fill tries again.`,
  day_held: (c) => `another ${c} post holds the day. Move or remove it and Fill tries again.`,
  no_topic: () => "the brand kit gave no topic. Add audience pains, social angles or ad hooks.",
  duplicate: () => "the topic is already drafted that week.",
  draft_failed: () => "the writer refused the draft."
};
function fillSkipReason(entry) {
  const { dayKey, channels, kind } = parseFillSlotKey(entry.k);
  const channel = channels.map((c) => CHANNEL_LABEL[c] || c).join(" + ") || "This channel";
  const why = REASON[entry.c](channel, kind);
  const detail = entry.c === "draft_failed" && entry.d ? ` (${entry.d})` : "";
  return `${channel} ${kindLabel2(kind)} ${dayLabel(dayKey)}: ${why}${detail}`;
}
function fillSkipSummary(ledger, opts) {
  var _a, _b;
  const groups = /* @__PURE__ */ new Map();
  for (const e of ledger) {
    const { dayKey, channels, kind } = parseFillSlotKey(e.k);
    const channel = channels.map((c) => CHANNEL_LABEL[c] || c).join(" + ") || "This channel";
    const key = `${channel}|${kind}|${e.c}`;
    const g = (_a = groups.get(key)) != null ? _a : { channel, kind, code: e.c, days: [], detail: e.d };
    g.days.push(dayKey);
    groups.set(key, g);
  }
  const lines = [...groups.values()].map((g) => {
    const days = [...new Set(g.days)].sort().map(dayLabel);
    const shown = days.length > 3 ? `${days.slice(0, 3).join(", ")} +${days.length - 3}` : days.join(", ");
    const detail = g.code === "draft_failed" && g.detail ? ` (${g.detail})` : "";
    return `${g.channel} ${kindLabel2(g.kind)} (${shown}): ${REASON[g.code](g.channel, g.kind)}${detail}`;
  });
  const max = Math.max(1, (_b = opts == null ? void 0 : opts.max) != null ? _b : 6);
  return lines.length > max ? [...lines.slice(0, max), `${lines.length - max} more.`] : lines;
}
function entriesForRow(ledger, channel, kind) {
  return ledger.filter((e) => {
    const p = parseFillSlotKey(e.k);
    return p.kind === kind && p.channels.includes(channel);
  });
}
function withFillSkipRows(rows, ledger) {
  return rows.map((r) => {
    const hits = entriesForRow(ledger, r.channel, r.kind);
    if (!hits.length) return __spreadValues({}, r);
    const note = fillSkipSummary(hits, { max: 1 })[0] || "";
    return __spreadProps(__spreadValues({}, r), { fillSkipped: hits.length, fillSkipNote: note });
  });
}
function fillRunShouldLog(opts) {
  if (opts.drafted > 0) return true;
  if (opts.nextLedger) return fillSkipLedgerChanged(opts.prevLedger, opts.nextLedger) || fillSkipLedgerRetried(opts.prevLedger, opts.nextLedger);
  const prevAt = typeof opts.prevAt === "number" ? opts.prevAt : opts.prevAt ? Date.parse(opts.prevAt) : NaN;
  if (!Number.isFinite(prevAt)) return true;
  if (nowMs(opts.now) - prevAt >= FILL_SKIP_BACKOFF_MS) return true;
  return (opts.note || "") !== (opts.prevNote || "");
}

// src/ai/pool-image.ts
async function drawPoolImage(cfg, input) {
  var _a, _b;
  const img2 = input.image;
  if (img2.source === "unsplash" && ((_a = input.imageSources) == null ? void 0 : _a.length) && !input.imageSources.includes("unsplash") && !input.imageSources.includes("gallery")) {
    return { ok: false, error: "This brand kit does not allow stock photos." };
  }
  let bytes = input.bytes;
  let mime = input.mime || "image/jpeg";
  if (!bytes) {
    if (img2.source === "unsplash") return { ok: false, error: "An Unsplash photo is attached through unsplashPick (download tracking)." };
    try {
      const res = await (input.fetchImpl || fetch)(img2.url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; HSKRG-Social/1.0)" }, signal: AbortSignal.timeout(15e3) });
      const type = (res.headers.get("content-type") || "").split(";")[0].trim();
      if (!res.ok || !type.startsWith("image/")) return { ok: false, error: "Could not download the pool still." };
      mime = type;
      bytes = Buffer.from(await res.arrayBuffer());
    } catch (e) {
      return { ok: false, error: "Could not download the pool still." };
    }
  }
  if (!bytes.length) return { ok: false, error: "Could not download the pool still." };
  const sources = ((_b = input.imageSources) == null ? void 0 : _b.length) ? [.../* @__PURE__ */ new Set([...input.imageSources, "gallery"])] : void 0;
  const out = await generatePostImage(cfg, {
    visual: input.visual,
    style: input.style,
    store: input.store,
    siteScene: { bytes, mime, url: img2.url, hasOwnText: Boolean(img2.hasOwnText) },
    visualStyle: input.visualStyle,
    imageSources: sources,
    overlayFallback: input.overlayFallback
  });
  if (!out.ok) return out;
  return __spreadProps(__spreadValues({}, out), { source: "gallery", sourceUrl: img2.url });
}

// src/ai/draft.ts
init_pavilion_marketing_ban();
init_creative_specs();

// src/ai/media-pick.ts
var import_node_crypto = require("crypto");

// src/ai/media-ledger.ts
var EXCLUSIVE_ACCOUNT_SOURCES = ["creator_peaks"];
var DAY = 864e5;
var IMAGE_WINDOW_DAYS = 28;
var VIDEO_WINDOW_DAYS = 60;
var AI_SUBJECT_WINDOW_DAYS = 14;
function assetAllowed(ledger, q) {
  var _a;
  const now = (_a = q.now) != null ? _a : Date.now();
  const uses = ledger.filter((e) => e.assetKey === q.assetKey);
  const exclusive = Boolean(q.exclusiveAccount) || uses.some((e) => e.source && EXCLUSIVE_ACCOUNT_SOURCES.includes(e.source));
  const win = (exclusive || q.kind === "video" ? VIDEO_WINDOW_DAYS : IMAGE_WINDOW_DAYS) * DAY;
  return !uses.some(
    (e) => e.brand !== q.brand || exclusive && e.account !== q.account || e.account === q.account && now - e.usedAt < win
  );
}
function aiSubjectAllowed(ledger, subject, account, now = Date.now()) {
  return !ledger.some(
    (e) => e.aiSubject === subject && e.account === account && now - e.usedAt < AI_SUBJECT_WINDOW_DAYS * DAY
  );
}
function blockedKeysForBrand(ledger, brand) {
  return [...new Set(ledger.filter((e) => e.brand !== brand).map((e) => e.assetKey))];
}
function weightsForShare(weights, available, targetShare) {
  const avail = /* @__PURE__ */ new Set([...available, "ai"]);
  const targets = Object.entries(targetShare).filter(
    ([src, share]) => avail.has(src) && Number.isFinite(share) && share > 0
  );
  if (!targets.length) return __spreadValues({}, weights);
  const shareSum = Math.min(0.99, targets.reduce((t, [, n]) => t + n, 0));
  const scale = shareSum / targets.reduce((t, [, n]) => t + n, 0);
  const others = [...avail].filter((src) => !targets.some(([t]) => t === src));
  const otherTotal = others.reduce((t, src) => {
    var _a;
    return t + Math.max(0, (_a = weights[src]) != null ? _a : 0);
  }, 0);
  const out = __spreadValues({}, weights);
  for (const [src, share] of targets) {
    out[src] = otherTotal > 0 ? share * scale / (1 - shareSum) * otherTotal : share * scale;
  }
  return out;
}
var LINKEDIN_WEIGHTS = { gallery: 50, flippa: 20, video: 15, ai: 15 };
var FEED_WEIGHTS = { gallery: 45, flippa: 20, video: 15, ai: 20 };
function pickSource(network, available, rand = Math.random(), weights, targetShare) {
  const base = weights || (network.toLowerCase() === "linkedin" ? LINKEDIN_WEIGHTS : FEED_WEIGHTS);
  const avail = /* @__PURE__ */ new Set([...available, "ai"]);
  const w = targetShare ? weightsForShare(base, avail, targetShare) : base;
  const pool = [...avail].map((s) => {
    var _a;
    return [s, (_a = w[s]) != null ? _a : 0];
  }).filter(([, n]) => n > 0);
  if (!pool.length) return "ai";
  const total = pool.reduce((t, [, n]) => t + n, 0);
  let r = rand * total;
  for (const [s, n] of pool) {
    if ((r -= n) < 0) return s;
  }
  return pool[pool.length - 1][0];
}

// src/ai/media-pick.ts
function hashAssetKey(bytes) {
  return `sha256:${(0, import_node_crypto.createHash)("sha256").update(bytes).digest("hex")}`;
}
function ledgerEntriesFromUse(use, network, account, usedAt) {
  return use.assetKeys.filter(Boolean).map((assetKey) => __spreadValues(__spreadValues({
    assetKey,
    brand: use.brand,
    network,
    account,
    usedAt,
    kind: use.kind
  }, use.aiSubject ? { aiSubject: use.aiSubject } : {}), use.source ? { source: use.source } : {}));
}
function unavailableKeys(ledger, brand, account, now) {
  const keys = new Set(blockedKeysForBrand(ledger, brand));
  for (const e of ledger) {
    if (!assetAllowed(ledger, { assetKey: e.assetKey, brand, account, kind: e.kind, now })) keys.add(e.assetKey);
  }
  return [...keys];
}
async function pickMedia(input) {
  var _a, _b, _c;
  const rand = (_a = input.rand) != null ? _a : Math.random;
  const account = (_b = input.account) != null ? _b : input.network;
  const left = new Set(Object.keys(input.providers).filter((s) => s !== "ai"));
  const blocked = blockedKeysForBrand(input.ledger, input.brand);
  const exclusiveSources = (_c = input.exclusiveSources) != null ? _c : EXCLUSIVE_ACCOUNT_SOURCES;
  const ok = (a, source) => assetAllowed(input.ledger, {
    assetKey: a.key,
    brand: input.brand,
    account,
    kind: a.kind,
    now: input.now,
    exclusiveAccount: Boolean(source && exclusiveSources.includes(source))
  }) && (!a.aiSubject || aiSubjectAllowed(input.ledger, a.aiSubject, account, input.now));
  while (left.size) {
    const source = pickSource(input.network, left, rand(), input.weights, input.targetShare);
    if (source === "ai") break;
    const asset = await input.providers[source](blocked);
    if (asset && ok(asset, source)) return { source, asset };
    left.delete(source);
  }
  const ai = input.providers.ai ? await input.providers.ai(blocked) : null;
  return { source: "ai", asset: ai && ok(ai) ? ai : null };
}

// src/ai/draft.ts
function fallbackStoryboardVisuals(input) {
  const strip = (t) => t.replace(/\s*--ar\s+[\d:]+/gi, "").trim();
  const base = strip(String(input.hint || "").trim() || String(input.concept || "").trim());
  const scene = base || `Photoreal scene about ${input.topic.trim().slice(0, 120)}${input.kitVisual ? `, ${String(input.kitVisual).trim().slice(0, 160)}` : ""}, brand colors only, no text letters numbers logos or readable UI`;
  return {
    hookVisual: `${scene}, opening beat: the reader's problem --ar ${input.ar}`,
    bodyVisual: `${scene}, the win: what the reader gets --ar ${input.ar}`
  };
}
function networkDisplayName(network) {
  const n = network.trim().toLowerCase();
  if (n === "linkedin" || n.includes("linkedin")) return "LinkedIn";
  if (n === "instagram" || n.includes("instagram")) return "Instagram";
  if (n === "facebook" || n.includes("facebook") || n === "meta") return "Facebook";
  if (n === "youtube" || n.includes("youtube")) return "YouTube";
  if (n === "tiktok" || n.includes("tiktok")) return "TikTok";
  if (n === "google_business" || n.includes("google")) return "Google Business Profile";
  return network.trim() || "social";
}
function preferredAspectForNetwork(network, opts = {}) {
  const n = (network || "").toLowerCase();
  const fmt = (opts.format || "").toLowerCase();
  if (fmt === "story" || fmt === "reel" || fmt === "short" || n.includes("story")) return "9:16";
  if (n.includes("instagram")) return "4:5";
  if (n.includes("youtube") || n.includes("tiktok") || n.includes("reel") || n.includes("short")) return "9:16";
  if (n.includes("linkedin")) return opts.linkUrl ? "1.91:1" : "1:1";
  if (n.includes("google") && gbp4x3Enabled(opts.env)) return "4:3";
  if (n.includes("facebook") || n.includes("google") || n === "meta") return "1:1";
  return "1:1";
}
function applyAspect(draft, aspect) {
  const visual = __spreadProps(__spreadValues({}, draft.visual), { aspectRatio: aspect });
  const prompt = visual.imagePrompt || "";
  visual.imagePrompt = /--ar\s+[\d:]+/i.test(prompt) ? prompt.replace(/--ar\s+[\d:]+/gi, `--ar ${aspect}`) : `${prompt.trim()} --ar ${aspect}`.trim();
  return __spreadProps(__spreadValues({}, draft), { visual });
}
async function draftAiPost(cfg, input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const style = resolveBrandStyle(input.kit, input.styleFallback);
  const ownBrand = input.brand ? capabilityBrandForWorkspace(input.brand) : null;
  const inBrand = (c) => c && (!ownBrand || c.brand === ownBrand) ? c : null;
  const capability = (_b = inBrand(input.capability)) != null ? _b : inBrand(findCapabilityByTopic((_a = input.capabilities) == null ? void 0 : _a.filter((c) => inBrand(c)), input.topic));
  const topic = capability && isPageOrRouteLabel(input.topic, capability.surface) ? capabilityTopic(capability) : input.topic;
  const loadedOffers = await loadOfferUrls(input.domain, { fetch: cfg.fetch });
  const preferredOffers = ((_d = (_c = input.generation) == null ? void 0 : _c.offerUrls) != null ? _d : []).filter((u) => /^https?:\/\//i.test(u));
  const offerUrls = [
    .../* @__PURE__ */ new Set([...preferredOffers, ...preferCapabilityOfferUrls(loadedOffers, input.domain, capability)])
  ];
  const longForm = input.mediaKind === "video" && input.videoForm === "long";
  const aspect = input.aspectRatio || (input.mediaKind === "video" ? longForm ? "16:9" : "9:16" : preferredAspectForNetwork(input.network, { format: input.format, linkUrl: input.linkUrl }));
  const siteTopic = capability ? `${capabilityTopic(capability)} ${capability.offerPath} ${topic}` : topic;
  const sitePages = capability ? preferCapabilityOfferUrls(offerUrls, input.domain, capability) : offerUrls;
  const preferredLink = sitePages[0] || offerUrls[0] || `https://${input.domain.replace(/^www\./i, "")}/`;
  const plannedHint = ((_e = capability == null ? void 0 : capability.visualHint) == null ? void 0 : _e.trim()) || `Photoreal scene for ${topic}, brand colors only, no text letters numbers logos or readable UI`;
  const provisionalDraft = {
    hook: topic.slice(0, 120),
    body: topic,
    cta: "Book a demo today",
    visual: {
      type: input.mediaKind === "video" ? "video" : "image",
      aspectRatio: aspect,
      concept: plannedHint,
      overlayText: "",
      imagePrompt: `${plannedHint} --ar ${aspect}`
    },
    hashtags: []
  };
  const siteScene = input.siteImages === false || (((_f = input.imageSources) == null ? void 0 : _f.length) ? !input.imageSources.some((src) => src === "screenshots" || src === "gallery") : false) ? null : await pickSiteImage(cfg, {
    domain: input.domain,
    link: preferredLink,
    pages: sitePages,
    topic: siteTopic,
    draft: provisionalDraft,
    excludeUrls: input.excludeSiteUrls,
    blockedKeys: (_g = input.blockedSiteKeys) != null ? _g : input.brand && input.ledger ? unavailableKeys(input.ledger, input.brand, input.network || "") : void 0,
    // Never prefer a demo-workspace capture (Riverside banner) for a real brand post.
    preferUrls: (capability == null ? void 0 : capability.proofImageUrl) && !isBannedPavilionMarketingSource(capability.proofImageUrl) ? [capability.proofImageUrl] : void 0
  });
  const lockedVisual = siteScene ? {
    source: "site",
    url: siteScene.url,
    hasOwnText: siteScene.hasOwnText,
    description: `Real marketing-site screenshot at ${siteScene.url}. Write the hook, body, and CTA about what this page shows for ${topic}. Do not invent a different stock photo scene.`
  } : {
    source: "planned",
    description: plannedHint
  };
  const written = await writeSocialPost(cfg, {
    brandName: input.brandName,
    kit: input.kit,
    topic,
    offerUrls,
    style,
    network: input.network ? networkDisplayName(input.network) : input.network,
    mediaKind: input.mediaKind,
    videoForm: input.videoForm,
    capability,
    lockedVisual,
    generation: input.generation
  });
  if (!written.ok) return written;
  let draft = applyAspect(written.draft, aspect);
  if (!siteScene && (capability == null ? void 0 : capability.visualHint) && draft.visual.type !== "video") {
    const hint = capability.visualHint.trim();
    if (hint && !((_h = draft.visual.imagePrompt) == null ? void 0 : _h.includes(hint.slice(0, 40)))) {
      draft = __spreadProps(__spreadValues({}, draft), {
        visual: __spreadProps(__spreadValues({}, draft.visual), {
          concept: draft.visual.concept || hint,
          imagePrompt: `${hint} brand colors only, no text letters numbers logos or readable UI --ar ${aspect}`
        })
      });
    }
  }
  if (input.mediaKind === "video" && draft.visual.type !== "video") {
    const ar = longForm ? "16:9" : "9:16";
    const hint = (_i = capability == null ? void 0 : capability.visualHint) == null ? void 0 : _i.trim();
    draft = __spreadProps(__spreadValues({}, draft), {
      visual: __spreadProps(__spreadValues({}, draft.visual), {
        type: "video",
        aspectRatio: ar,
        videoPrompt: draft.visual.videoPrompt || draft.visual.imagePrompt,
        storyboard: draft.visual.storyboard || __spreadProps(__spreadValues({}, fallbackStoryboardVisuals({ hint, concept: draft.visual.concept || draft.visual.imagePrompt, kitVisual: (_k = (_j = input.kit) == null ? void 0 : _j.archetype) == null ? void 0 : _k.visual, topic, ar })), {
          captions: draft.hook.slice(0, 80),
          voiceover: [draft.hook, draft.cta].filter(Boolean).join(" ").slice(0, longForm ? 1200 : 400)
        })
      })
    });
  }
  const linkedin = (input.network || "").toLowerCase().includes("linkedin");
  let aiBytes = null;
  const store2 = async (file) => {
    if (!siteScene) aiBytes = file.bytes;
    return input.store(file);
  };
  const image = siteScene || input.aiImages === true || linkedin && input.aiImages !== false ? await generatePostImage(cfg, { visual: draft.visual, style, store: store2, siteScene, visualStyle: input.visualStyle, imageSources: input.imageSources, overlayFallback: draft.hook }) : {
    ok: false,
    error: "No real site screenshot fits this post. Pick a gallery image, or opt in to AI images."
  };
  const aiSubject = !siteScene && image.ok ? (draft.visual.concept || topic).trim().toLowerCase().slice(0, 120) : void 0;
  const assetKeys = !image.ok ? [] : siteScene ? [hashAssetKey(siteScene.bytes), siteImageKey(siteScene.url)] : aiBytes ? [hashAssetKey(aiBytes)] : [];
  const mediaUse = input.brand && image.ok ? __spreadValues({
    brand: input.brand,
    kind: "image",
    assetKeys,
    source: siteScene ? "gallery" : "ai"
  }, aiSubject ? { aiSubject } : {}) : void 0;
  return {
    ok: true,
    text: written.text,
    linkUrl: written.link,
    image: image.ok ? { assetId: image.assetId, url: image.url } : null,
    meta: __spreadValues(__spreadProps(__spreadValues(__spreadProps(__spreadValues({
      contract: SOCIAL_POST_CONTRACT_VERSION,
      model: written.model
    }, written.promptHash ? { promptHash: written.promptHash } : {}), {
      imageModel: image.ok ? image.model : null,
      imageSource: image.ok ? image.source : null,
      imageSourceUrl: image.ok ? image.sourceUrl : null,
      imageError: image.ok ? null : image.error,
      // PLAT-548: the on-screen caption burned into this image (Approve checks it).
      imageOverlay: image.ok && image.overlayText ? { text: image.overlayText, url: image.url } : null,
      needsImage: image.ok ? false : true,
      syntheticMedia: image.ok && image.source === "ai"
    }), mediaUse ? { mediaUse } : {}), {
      topic,
      post: draft,
      // Fill may suggest a site/AI image; Rob must confirm or pick in Queue before Approve.
      galleryConfirmed: false
    }), ((_l = input.generation) == null ? void 0 : _l.audit) ? { generation: input.generation.audit } : {})
  };
}
async function redrawPostImage(cfg, input) {
  var _a, _b;
  const style = resolveBrandStyle(input.kit, input.styleFallback);
  if ((_a = input.imageSources) == null ? void 0 : _a.length) {
    const allow = new Set(input.imageSources);
    const want = input.source === "ai" ? "ai" : input.source === "gallery" ? "gallery" : "screenshots";
    if (!allow.has(want)) return { ok: false, error: `This brand kit does not allow ${want === "screenshots" ? "site screenshots" : want === "ai" ? "AI images" : "gallery images"}.` };
  }
  let siteScene = null;
  if (input.source === "gallery") {
    const url = (input.galleryUrl || "").trim();
    if (!url) return { ok: false, error: "Pick an image from the gallery." };
    const { isGalleryUrlAllowed: isGalleryUrlAllowed2 } = await Promise.resolve().then(() => (init_gallery_catalog(), gallery_catalog_exports));
    if (!isGalleryUrlAllowed2(url, {
      domain: input.domain,
      workspaceId: input.workspaceId
    })) {
      return { ok: false, error: "That image is not in the safe public gallery for this workspace." };
    }
    const { aiFetch: aiFetch2 } = await Promise.resolve().then(() => (init_openai(), openai_exports));
    try {
      const img2 = await aiFetch2(cfg)(url, { signal: AbortSignal.timeout(12e3) });
      if (!img2.ok) return { ok: false, error: "Could not download the gallery image." };
      const mime = (img2.headers.get("content-type") || "").split(";")[0].trim() || "image/png";
      const bytes = Buffer.from(await img2.arrayBuffer());
      if (!bytes.length) return { ok: false, error: "Could not download the gallery image." };
      siteScene = {
        bytes,
        mime: mime.startsWith("image/") ? mime : "image/png",
        url,
        hasOwnText: true
      };
    } catch (e) {
      return { ok: false, error: "Could not download the gallery image." };
    }
    const out = await generatePostImage(cfg, { visual: input.meta.post.visual, style, store: input.store, siteScene, visualStyle: input.visualStyle, imageSources: input.imageSources, overlayFallback: input.meta.post.hook });
    if (!out.ok) return out;
    return __spreadProps(__spreadValues({}, out), { source: "gallery", sourceUrl: url });
  }
  if (input.source === "site") {
    const pages = await loadOfferUrls(input.domain, { fetch: cfg.fetch });
    const current = typeof input.meta.imageSourceUrl === "string" ? input.meta.imageSourceUrl.trim() : "";
    siteScene = await pickSiteImage(cfg, {
      domain: input.domain,
      link: input.linkUrl || pages[0],
      pages,
      topic: input.meta.topic || input.meta.post.hook,
      draft: input.meta.post,
      // Site image must rotate: never re-pick the same homepage shot on every click.
      excludeUrls: [...input.excludeUrls || [], ...current ? [current] : []],
      blockedKeys: (_b = input.blockedKeys) != null ? _b : input.brand && input.ledger ? unavailableKeys(input.ledger, input.brand, input.channel || "") : void 0
    });
    if (!siteScene) return { ok: false, error: "No image on the brand site fits this post. Try New image." };
  }
  return generatePostImage(cfg, {
    visual: input.meta.post.visual,
    style,
    store: input.store,
    siteScene,
    // Redraw after text-stuck Fill: escalate no-text / strip devices from attempt 1.
    preferSafeScene: input.source === "ai",
    visualStyle: input.visualStyle,
    imageSources: input.imageSources,
    overlayFallback: input.meta.post.hook
  });
}

// src/ai/add-caption.ts
var CAPTION_DEFAULT_STYLE = {
  primary: "#111111",
  secondary: "#222222",
  accent: "#ffffff",
  text: "#ffffff",
  font: "Inter",
  visual: "",
  source: "site"
};
function captionHeadline(raw) {
  return postOverlayText(String(raw || "").replace(/\s+/g, " ").trim());
}
function captionRatioFor(channel, format, linkUrl) {
  const ratio = preferredAspectForNetwork(channel, { format, linkUrl });
  return POST_CANVAS[ratio] ? ratio : "1:1";
}
async function burnCaptionOnImage(input) {
  const headline = captionHeadline(input.headline);
  if (!headline) return { ok: false, error: `Type a caption (up to ${OVERLAY_TEXT_MAX} characters).` };
  if (!input.image.length) return { ok: false, error: "The image is empty." };
  try {
    const out = await composePostImage({
      scene: input.image,
      sceneMime: input.mime,
      headline,
      ratio: input.ratio,
      style: input.style || CAPTION_DEFAULT_STYLE,
      fit: input.fit || "cover",
      objectPosition: "center",
      fetch: input.fetch
    });
    return { ok: true, bytes: out.bytes, width: out.width, height: out.height, overlayText: headline, ratio: input.ratio };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, error: /brand font/i.test(msg) ? "Could not load the brand font. Try Add caption again." : `Caption could not be drawn. ${msg}`.trim() };
  }
}
async function download(url, fetchImpl) {
  if (!/^https:\/\//i.test(url) && !url.startsWith("data:")) return { error: "The image must be a public https URL." };
  try {
    const res = await fetchImpl(url, { signal: AbortSignal.timeout(15e3) });
    if (!res.ok) return { error: "Could not download the image." };
    const mime = (res.headers.get("content-type") || "").split(";")[0].trim() || "image/png";
    const bytes = Buffer.from(await res.arrayBuffer());
    if (!bytes.length) return { error: "Could not download the image." };
    if (!mime.startsWith("image/")) return { error: "That link is not an image." };
    return { bytes, mime };
  } catch (e) {
    return { error: "Could not download the image." };
  }
}
async function addCaptionToImageUrl(cfg, input) {
  var _a;
  const fetchImpl = cfg.fetch || fetch;
  const got = await download(input.imageUrl.trim(), fetchImpl);
  if ("error" in got) return { ok: false, error: got.error };
  const style = (_a = input.style) != null ? _a : input.kit ? resolveBrandStyle(input.kit, input.styleFallback) : null;
  const burned = await burnCaptionOnImage({
    image: got.bytes,
    mime: got.mime,
    headline: input.headline,
    ratio: captionRatioFor(input.channel, input.format, input.linkUrl),
    style,
    fit: input.fit,
    fetch: cfg.fetch
  });
  if (!burned.ok) return burned;
  if (input.preview) {
    return {
      ok: true,
      overlayText: burned.overlayText,
      width: burned.width,
      height: burned.height,
      previewDataUrl: `data:image/png;base64,${burned.bytes.toString("base64")}`
    };
  }
  if (!input.store) return { ok: false, error: "This workspace has no image storage for captions." };
  const saved = await input.store({
    filename: `caption-${Date.now()}.png`,
    mimeType: "image/png",
    bytes: burned.bytes,
    width: burned.width,
    height: burned.height
  });
  if (!saved.ok) return { ok: false, error: saved.error || "The captioned image could not be stored." };
  return { ok: true, overlayText: burned.overlayText, url: saved.url, assetId: saved.id, width: burned.width, height: burned.height };
}
function captionedAiMeta(aiMeta, input) {
  const meta = __spreadValues({}, aiMeta || {});
  const firstOriginal = typeof meta.imageOriginalUrl === "string" && meta.imageOriginalUrl ? meta.imageOriginalUrl : input.originalUrl;
  meta.imageOverlay = { text: input.text, url: input.url };
  meta.imageOriginalUrl = firstOriginal;
  meta.imageCaptionedAt = (/* @__PURE__ */ new Date()).toISOString();
  return meta;
}
async function addCaptionToSocialPost(cfg, input) {
  const post = await input.desk.getSocialPost(input.workspaceId, input.postId);
  if (!post) return { ok: false, error: "Post not found." };
  if (!["draft", "failed"].includes(post.status)) return { ok: false, error: "Only a draft or failed post can get a caption. Edit an approved post back to draft first." };
  const from = (input.imageUrl || post.imageUrls[0] || "").trim();
  if (!from || !post.imageUrls.includes(from)) return { ok: false, error: "That image is not on this post." };
  const out = await addCaptionToImageUrl(cfg, {
    imageUrl: from,
    headline: input.headline,
    channel: post.channel,
    format: post.format,
    linkUrl: post.linkUrl,
    kit: input.kit,
    styleFallback: input.styleFallback,
    style: input.style,
    fit: input.fit,
    store: input.store,
    preview: input.preview
  });
  if (!out.ok || input.preview || !out.url) return out;
  const meta = captionedAiMeta(post.aiMeta, { text: out.overlayText, url: out.url, originalUrl: from });
  if (!await input.desk.captionSocialPostImage(input.workspaceId, input.postId, from, out.url, meta)) {
    return { ok: false, error: "That post changed while the caption was added. Reload and try again." };
  }
  return out;
}

// src/ai/refit.ts
init_creative_specs();
init_media_conform();
var REFIT_STATUSES = ["draft", "failed", "scheduled"];
async function download2(url, fetchImpl, readImage) {
  var _a;
  if (readImage && url && !url.startsWith("data:")) {
    const own = await readImage(url).catch(() => null);
    if (own && ((_a = own.bytes) == null ? void 0 : _a.length)) {
      const size = imageSizeFromBytes(own.bytes);
      if (!size) return { error: "That file is not a PNG, JPEG, WebP or GIF image." };
      return { bytes: own.bytes, mime: size.mime };
    }
  }
  if (!/^https:\/\//i.test(url) && !url.startsWith("data:")) return { error: "The image must be a public https URL." };
  try {
    const res = await fetchImpl(url, { signal: AbortSignal.timeout(15e3) });
    if (!res.ok) return { error: `Could not download the image (${res.status}).` };
    const bytes = Buffer.from(await res.arrayBuffer());
    if (!bytes.length) return { error: "The image is empty." };
    const size = imageSizeFromBytes(bytes);
    if (!size) return { error: "That file is not a PNG, JPEG, WebP or GIF image." };
    return { bytes, mime: size.mime };
  } catch (e) {
    return { error: "Could not download the image." };
  }
}
function checkPost(post, imageUrl) {
  if (!post) return { error: "Post not found." };
  if (!REFIT_STATUSES.includes(post.status)) return { error: "Only a draft, scheduled or failed post can be refit. Published posts stay as they are." };
  if (post.videoUrl) return { error: "This post is a video. Refit is for stills." };
  const meta = post.aiMeta || {};
  if (typeof meta.bufferPostId === "string" && meta.bufferPostId) {
    return { error: "Buffer already holds this post, so its image cannot be swapped here. Change it in Buffer." };
  }
  const from = (imageUrl || post.imageUrls[0] || "").trim();
  if (!from || !post.imageUrls.includes(from)) return { error: "That image is not on this post." };
  return { from };
}
function targetFor(post) {
  const t = conformTargetFor({ channel: post.channel, format: post.format === "carousel" ? "feed" : post.format, kind: "image", linkUrl: post.linkUrl || null });
  return t.ok ? t.target : null;
}
function refitAiMeta(aiMeta, input) {
  const meta = __spreadValues({}, aiMeta || {});
  if (!(typeof meta.imageOriginalUrl === "string" && meta.imageOriginalUrl)) meta.imageOriginalUrl = input.originalUrl;
  meta.imageFit = { url: input.url, fit: input.fit, at: (/* @__PURE__ */ new Date()).toISOString() };
  if (input.overlayText) meta.imageOverlay = { text: input.overlayText, url: input.url };
  else delete meta.imageOverlay;
  return meta;
}
async function refitSocialPostImage(cfg, input) {
  var _a, _b;
  const post = await input.desk.getSocialPost(input.workspaceId, input.postId);
  const checked = checkPost(post, input.imageUrl);
  if ("error" in checked) return { ok: false, error: checked.error };
  const p = post;
  const meta = p.aiMeta || {};
  const source = typeof meta.imageOriginalUrl === "string" && meta.imageOriginalUrl || typeof meta.imageSourceUrl === "string" && /^https:\/\//i.test(meta.imageSourceUrl) && meta.imageSourceUrl || checked.from;
  const fetchImpl = cfg.fetch || fetch;
  let got = await download2(source, fetchImpl, cfg.readImage);
  if ("error" in got && source !== checked.from) got = await download2(checked.from, fetchImpl, cfg.readImage);
  if ("error" in got) return { ok: false, error: got.error };
  const stamp = meta.imageOverlay;
  const draft = meta.post;
  const headline = (stamp == null ? void 0 : stamp.url) === checked.from && stamp.text || postOverlayText((_a = draft == null ? void 0 : draft.visual) == null ? void 0 : _a.overlayText, (draft == null ? void 0 : draft.hook) || p.caption.split("\n").find((l) => l.trim()) || "") || null;
  const style = (_b = input.style) != null ? _b : input.kit ? resolveBrandStyle(input.kit, input.styleFallback) : null;
  const ratio = captionRatioFor(p.channel, p.format, p.linkUrl);
  let composed;
  try {
    composed = await composePostImage({
      scene: got.bytes,
      sceneMime: got.mime,
      headline,
      ratio,
      style: style || CAPTION_DEFAULT_STYLE,
      fit: "frame",
      objectPosition: "center",
      screenshot: true,
      fetch: cfg.fetch
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, error: /brand font/i.test(msg) ? "Could not load the brand font. Try Refit again." : `Refit could not draw the image. ${msg}`.trim() };
  }
  const sizeProblem = strictSizeProblem({ width: composed.width, height: composed.height }, targetFor(p));
  if (sizeProblem) return { ok: false, error: `Refit made ${composed.width}x${composed.height}, which this channel does not take. ${sizeProblem}` };
  const saved = await input.store({ filename: `refit-${Date.now()}.png`, mimeType: "image/png", bytes: composed.bytes, width: composed.width, height: composed.height });
  if (!saved.ok) return { ok: false, error: saved.error || "The refit image could not be stored." };
  const nextMeta = refitAiMeta(meta, { url: saved.url, originalUrl: checked.from, fit: "frame", overlayText: composed.overlayText });
  if (!await input.desk.refitSocialPostImage(input.workspaceId, input.postId, checked.from, saved.url, nextMeta)) {
    return { ok: false, error: "That post changed while it was refit (published, publishing, or handed to Buffer). Reload and check it." };
  }
  return { ok: true, url: saved.url, width: composed.width, height: composed.height, note: `Refit to ${composed.width}x${composed.height}, framed (nothing cropped). Time, copy and status unchanged.` };
}
async function replaceSocialPostImage(cfg, input) {
  const post = await input.desk.getSocialPost(input.workspaceId, input.postId);
  const checked = checkPost(post, input.imageUrl);
  if ("error" in checked) return { ok: false, error: checked.error };
  const p = post;
  const newUrl = input.newUrl.trim();
  if (!/^https:\/\//i.test(newUrl)) return { ok: false, error: "Upload the new image first; it needs a public https URL." };
  const got = await download2(newUrl, cfg.fetch || fetch, cfg.readImage);
  if ("error" in got) return { ok: false, error: got.error };
  const size = imageSizeFromBytes(got.bytes);
  const sizeProblem = strictSizeProblem(size, targetFor(p));
  if (sizeProblem) return { ok: false, error: sizeProblem.replace(/ Use Conform.*$/, " Make the file at that size, or use Refit to platform canvas.") };
  const overlay = readPngText(got.bytes, OVERLAY_PNG_KEY);
  const fitMark = readPngText(got.bytes, FIT_PNG_KEY);
  const overlayText = overlay ? String(JSON.parse(overlay).text || "") || null : null;
  const fit = fitMark && JSON.parse(fitMark).fit === "cover" ? "cover" : "operator";
  if (fit === "cover") return { ok: false, error: "That file is a cover-cropped screenshot. Use Refit to platform canvas instead." };
  const nextMeta = refitAiMeta(p.aiMeta, { url: newUrl, originalUrl: checked.from, fit: "operator", overlayText });
  if (!await input.desk.refitSocialPostImage(input.workspaceId, input.postId, checked.from, newUrl, nextMeta)) {
    return { ok: false, error: "That post changed while the image was replaced. Reload and check it." };
  }
  return { ok: true, url: newUrl, width: size.width, height: size.height, note: `Replaced with ${size.width}x${size.height} as is. Time, copy and status unchanged.` };
}
async function conformReusedFeedImage(cfg, input) {
  var _a;
  const post = await input.desk.getSocialPost(input.workspaceId, input.postId);
  const checked = checkPost(post);
  if ("error" in checked) return { ok: false, error: checked.error };
  const p = post;
  const target = targetFor(p);
  const fetchImpl = cfg.fetch || fetch;
  const got = await download2(checked.from, fetchImpl, cfg.readImage);
  if ("error" in got) return { ok: false, error: got.error };
  const size = imageSizeFromBytes(got.bytes);
  if (!target || !strictSizeProblem(size, target)) {
    return { ok: true, action: "keep", url: checked.from, width: size.width, height: size.height, note: `Kept the master image (${size.width}x${size.height}).` };
  }
  const meta = p.aiMeta || {};
  const still = typeof meta.imageSourceUrl === "string" && /^https:\/\//i.test(meta.imageSourceUrl);
  if (still) {
    const out = await refitSocialPostImage(cfg, { desk: input.desk, workspaceId: input.workspaceId, postId: input.postId, store: input.store, kit: input.kit, styleFallback: input.styleFallback, style: input.style });
    return out.ok ? __spreadProps(__spreadValues({}, out), { action: "refit" }) : out;
  }
  const style = (_a = input.style) != null ? _a : input.kit ? resolveBrandStyle(input.kit, input.styleFallback) : null;
  const padColor = input.padColor || (style == null ? void 0 : style.primary) || null;
  const { conformImageBytes: conformImageBytes2 } = await Promise.resolve().then(() => (init_media_conform(), media_conform_exports));
  let bytes;
  try {
    bytes = await conformImageBytes2(input.sharp, got.bytes, "pad", target, got.mime === "image/png", padColor);
  } catch (err) {
    return { ok: false, error: `Could not pad the image to ${target.width}x${target.height}. ${err instanceof Error ? err.message : ""}`.trim() };
  }
  const png = got.mime === "image/png";
  const saved = await input.store({ filename: `reuse-${Date.now()}.${png ? "png" : "jpg"}`, mimeType: png ? "image/png" : "image/jpeg", bytes, width: target.width, height: target.height });
  if (!saved.ok) return { ok: false, error: saved.error || "The padded image could not be stored." };
  const stamp = meta.imageOverlay;
  const nextMeta = __spreadProps(__spreadValues({}, meta), { imageFit: { url: saved.url, fit: "frame", at: (/* @__PURE__ */ new Date()).toISOString() } });
  if (!(typeof meta.imageOriginalUrl === "string" && meta.imageOriginalUrl)) nextMeta.imageOriginalUrl = checked.from;
  if (stamp && stamp.text) nextMeta.imageOverlay = { text: stamp.text, url: saved.url };
  if (!await input.desk.refitSocialPostImage(input.workspaceId, input.postId, checked.from, saved.url, nextMeta)) {
    return { ok: false, error: "That post changed while its image was sized. Reload and check it." };
  }
  return { ok: true, action: "pad", url: saved.url, width: target.width, height: target.height, note: `Padded the master ${size.width}x${size.height} to ${target.width}x${target.height}.` };
}

// src/ai/index.ts
init_feature_proof();
init_client_site_proof();
init_gallery_catalog();

// src/ai/r2.ts
var import_node_crypto2 = require("crypto");
var EMPTY_SHA256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
function sha256Hex2(data) {
  return (0, import_node_crypto2.createHash)("sha256").update(data).digest("hex");
}
function hmac(key, data) {
  return (0, import_node_crypto2.createHmac)("sha256", key).update(data).digest();
}
function amzDate(now) {
  return now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
function signV4(input) {
  const url = new URL(input.url);
  const stamp = amzDate(input.now);
  const day = stamp.slice(0, 8);
  const headers = __spreadProps(__spreadValues({}, Object.fromEntries(Object.entries(input.headers).map(([k, v]) => [k.toLowerCase(), v.trim()]))), {
    host: url.host,
    "x-amz-date": stamp,
    "x-amz-content-sha256": input.payloadHash
  });
  const names = Object.keys(headers).sort();
  const signedHeaders = names.join(";");
  const query = [...url.searchParams.entries()].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
  const canonical = [
    input.method,
    url.pathname,
    query,
    names.map((n) => `${n}:${headers[n]}
`).join(""),
    signedHeaders,
    input.payloadHash
  ].join("\n");
  const scope = `${day}/${input.region}/${input.service}/aws4_request`;
  const toSign = ["AWS4-HMAC-SHA256", stamp, scope, sha256Hex2(canonical)].join("\n");
  const kDate = hmac(`AWS4${input.secretAccessKey}`, day);
  const kSigning = hmac(hmac(hmac(kDate, input.region), input.service), "aws4_request");
  const signature = (0, import_node_crypto2.createHmac)("sha256", kSigning).update(toSign).digest("hex");
  const _a = headers, { host: _host } = _a, rest = __objRest(_a, ["host"]);
  return __spreadProps(__spreadValues({}, rest), {
    authorization: `AWS4-HMAC-SHA256 Credential=${input.accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`
  });
}
function objectUrl(cfg, key) {
  const base = (cfg.endpoint || `https://${cfg.accountId}.r2.cloudflarestorage.com`).replace(/\/$/, "");
  const path2 = [cfg.bucket, ...key.split("/")].map(encodeURIComponent).join("/");
  return `${base}/${path2}`;
}
async function r2Request(cfg, method, key, body, headers = {}) {
  var _a, _b, _c;
  const url = objectUrl(cfg, key);
  const signed = signV4({
    method,
    url,
    headers,
    payloadHash: body ? sha256Hex2(body) : EMPTY_SHA256,
    accessKeyId: cfg.accessKeyId,
    secretAccessKey: cfg.secretAccessKey,
    region: "auto",
    service: "s3",
    now: (_b = (_a = cfg.now) == null ? void 0 : _a.call(cfg)) != null ? _b : /* @__PURE__ */ new Date()
  });
  return ((_c = cfg.fetch) != null ? _c : fetch)(url, { method, headers: signed, body: body ? new Uint8Array(body) : void 0 });
}
async function r2PutObject(cfg, key, bytes, contentType, cacheControl = "public, max-age=31536000, immutable") {
  const res = await r2Request(cfg, "PUT", key, bytes, { "content-type": contentType, "cache-control": cacheControl });
  if (!res.ok) throw new Error(`R2 upload failed (${res.status}): ${(await res.text()).slice(0, 200)}`);
}
async function r2CopyObject(cfg, fromKey, toKey) {
  const source = [cfg.bucket, ...fromKey.split("/")].map(encodeURIComponent).join("/");
  const res = await r2Request(cfg, "PUT", toKey, void 0, { "x-amz-copy-source": `/${source}` });
  if (!res.ok) throw new Error(`R2 copy failed (${res.status}): ${(await res.text()).slice(0, 200)}`);
}
async function r2DeleteObject(cfg, key) {
  const res = await r2Request(cfg, "DELETE", key);
  if (res.status === 404) return;
  if (!res.ok && res.status !== 204) {
    throw new Error(`R2 delete failed (${res.status}): ${(await res.text()).slice(0, 200)}`);
  }
}
async function r2GetObject(cfg, key) {
  const res = await r2Request(cfg, "GET", key);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`R2 read failed (${res.status})`);
  return {
    bytes: Buffer.from(await res.arrayBuffer()),
    contentType: res.headers.get("content-type") || "application/octet-stream"
  };
}
function r2PresignedGetUrl(cfg, key, expiresInSeconds = 3600) {
  var _a, _b;
  const now = (_b = (_a = cfg.now) == null ? void 0 : _a.call(cfg)) != null ? _b : /* @__PURE__ */ new Date();
  const stamp = amzDate(now);
  const day = stamp.slice(0, 8);
  const base = (cfg.endpoint || `https://${cfg.accountId}.r2.cloudflarestorage.com`).replace(/\/$/, "");
  const path2 = [cfg.bucket, ...key.split("/")].map(encodeURIComponent).join("/");
  const host = new URL(base).host;
  const credential = `${cfg.accessKeyId}/${day}/auto/s3/aws4_request`;
  const expires = Math.max(60, Math.min(expiresInSeconds, 7 * 24 * 3600));
  const params = new URLSearchParams({
    "X-Amz-Algorithm": "AWS4-HMAC-SHA256",
    "X-Amz-Credential": credential,
    "X-Amz-Date": stamp,
    "X-Amz-Expires": String(expires),
    "X-Amz-SignedHeaders": "host"
  });
  const canonicalQuery = [...params.entries()].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
  const canonical = ["GET", `/${path2}`, canonicalQuery, `host:${host}
`, "host", "UNSIGNED-PAYLOAD"].join("\n");
  const scope = `${day}/auto/s3/aws4_request`;
  const toSign = ["AWS4-HMAC-SHA256", stamp, scope, sha256Hex2(canonical)].join("\n");
  const kDate = hmac(`AWS4${cfg.secretAccessKey}`, day);
  const kSigning = hmac(hmac(hmac(kDate, "auto"), "s3"), "aws4_request");
  const signature = (0, import_node_crypto2.createHmac)("sha256", kSigning).update(toSign).digest("hex");
  return `${base}/${path2}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}
function r2KeyUnder(prefix, raw) {
  const key = String(raw != null ? raw : "").replace(/^\/+/, "");
  if (!key.startsWith(prefix) || key.includes("..")) return null;
  return /^[a-zA-Z0-9._/-]+$/.test(key) ? key : null;
}
var EXT = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "video/mp4": "mp4",
  "video/webm": "webm"
};
function r2ImageStore(cfg) {
  return async (file) => {
    var _a, _b;
    try {
      const ext = EXT[file.mimeType] || "bin";
      const base = file.filename.replace(/\.[a-z0-9]+$/i, "").replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 40) || "image";
      const stable = String(file.key || "").replace(/^\/+/, "").replace(/[^a-zA-Z0-9._/-]/g, "");
      const key = stable ? `${(_a = cfg.prefix) != null ? _a : ""}${stable}` : `${(_b = cfg.prefix) != null ? _b : ""}${base}-${(0, import_node_crypto2.randomUUID)().slice(0, 8)}.${ext}`;
      await r2PutObject(cfg, key, file.bytes, file.mimeType);
      return { ok: true, id: key, url: cfg.publicUrl(key) };
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : String(e) };
    }
  };
}

// src/ai/staff.ts
init_dist();
var AI_META_MAX = 4e4;
function parseAiMeta(v) {
  if (v === void 0) return void 0;
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  return JSON.stringify(v).length <= AI_META_MAX ? v : null;
}
function hasAiPost(meta) {
  const post = meta && typeof meta === "object" ? meta.post : null;
  return Boolean(post && typeof post === "object" && !Array.isArray(post));
}
function toAiStaffDraft(out) {
  if (!out.ok) return out;
  return {
    ok: true,
    caption: out.text,
    linkUrl: out.linkUrl,
    imageUrls: out.image ? [out.image.url] : [],
    mediaAssetIds: out.image ? [out.image.assetId] : [],
    ai: out.meta,
    warning: out.meta.imageError ? `Post written. The image failed: ${out.meta.imageError}` : void 0
  };
}
function withRedrawnImage(meta, image) {
  return __spreadProps(__spreadValues({}, meta), {
    imageModel: image.model,
    imageSource: image.source,
    imageSourceUrl: image.sourceUrl,
    imageError: null,
    needsImage: false
  });
}
function withImageFailure(meta, error) {
  return __spreadProps(__spreadValues({}, meta), { imageError: error.slice(0, 500), needsImage: true });
}
function withGalleryConfirmed(meta, image) {
  if (image) {
    return __spreadProps(__spreadValues({}, meta), {
      imageModel: image.model,
      imageSource: image.source === "gallery" ? "gallery" : image.source,
      imageSourceUrl: image.sourceUrl,
      imageError: null,
      needsImage: false,
      galleryConfirmed: true
    });
  }
  return __spreadProps(__spreadValues({}, meta), { galleryConfirmed: true });
}
function needsGalleryConfirm(meta, opts) {
  if (opts == null ? void 0 : opts.isVideo) return false;
  if (!hasAiPost(meta)) return false;
  return !galleryPickConfirmed(meta);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AI_META_MAX,
  AI_SUBJECT_WINDOW_DAYS,
  BLOG_INLINE_PICTURE_TARGET,
  BROLL_TOPICS,
  CALENDAR_DRAFT_SOURCE,
  CALENDAR_LONG_FORM_HOUR,
  CALENDAR_LONG_FORM_MINUTE,
  CALENDAR_SLOT_HOUR,
  CALENDAR_SLOT_MINUTE,
  CAPTION_DEFAULT_STYLE,
  CLIENT_PORTFOLIO_MIRROR_URLS,
  CLIENT_SITE_PROOF_IMAGES,
  CLIENT_SITE_PROOF_PATH,
  DEFAULT_CADENCE_WINDOW_WEEKS,
  DEFAULT_CALENDAR_POSTS_PER_WEEK,
  DEFAULT_CALENDAR_WEEKDAYS,
  DEFAULT_CALENDAR_WEEKS,
  DEFAULT_IMAGE_MODELS,
  DEFAULT_VIDEO_LONG_FORM_PER_WEEK,
  DEFAULT_VIDEO_LONG_WEEKDAY,
  DEFAULT_VIDEO_SHORTS_PER_WEEK,
  DEFAULT_VIDEO_SHORT_WEEKDAYS,
  DRAFT_RESLOT_MAX_WEEKS,
  EXCLUSIVE_ACCOUNT_SOURCES,
  FEATURE_PROOF_GROUPS,
  FEATURE_PROOF_IMAGES,
  FEATURE_PROOF_PATH,
  FEED_WEIGHTS,
  FIELDLANE_RATIOS,
  FILL_SKIP_BACKOFF_MS,
  FILL_SKIP_CODES,
  FILL_SKIP_LEDGER_MAX,
  IMAGE_WINDOW_DAYS,
  KEYWORD_RESEARCH_SYSTEM,
  LINKEDIN_WEIGHTS,
  LONG_VOICE_CHARS,
  MAX_CALENDAR_POSTS,
  MAX_WAITING_AI_DRAFTS,
  MONTHLY_SPRINT_BRANDS,
  MONTHLY_SPRINT_BRAND_STAGGER_MS,
  MONTHLY_SPRINT_CHUNK_BUDGET_MS,
  MONTHLY_SPRINT_CHUNK_SLOTS,
  MONTHLY_SPRINT_SOURCE,
  MONTHLY_SPRINT_WAITING_DRAFT_LIMIT,
  MONTH_FILL_SLOT_CEILING,
  PAVILION_PRODUCT_GALLERY,
  POST_CANVAS,
  SAFE_ENVIRONMENT_SCENE,
  SCENE_VARIETY_HINT,
  SHORTS_PER_MONTH,
  SHORT_VIDEO_REPURPOSE_NETWORKS,
  SHORT_VOICE_CHARS,
  SOCIAL_ASPECT_RATIOS,
  SOCIAL_CADENCE_TIME_ZONE,
  SOCIAL_POST_CONTRACT_VERSION,
  SOCIAL_VISUAL_TYPES,
  VIDEO_WINDOW_DAYS,
  WEAK_CTA_PATTERNS,
  addCaptionToImageUrl,
  addCaptionToSocialPost,
  aiSubjectAllowed,
  applyChunkToProgress,
  applyClusterLinks,
  applyGeoHashtagPolicy,
  applyGeoHashtagsToCaption,
  applyResearchedHashtags,
  assembleBlogCluster,
  assetAllowed,
  bandTextColor,
  bestViewerLine,
  blockedKeysForBrand,
  blogFaqJsonLd,
  blogImageExcludeKey,
  brandCadencePlan,
  brandNameForGeoPolicy,
  buildAiScenePrompt,
  buildDefaultBeatSheet,
  buildMonthlySprintScorecard,
  buildSocialWriterSystemPrompt,
  burnCaptionOnImage,
  cadenceChannelsEquivalent,
  cadenceChannelsWithHealthyAccounts,
  cadenceDayPlan,
  cadenceKindForFormat,
  cadenceSnapshotForBrand,
  cadenceWindowEnd,
  capabilitiesForBrand,
  capabilitiesForBrandKey,
  capabilityBrandForWorkspace,
  capabilityTopic,
  captionAllowsStaffDeskPortal,
  captionHeadline,
  captionRatioFor,
  captionedAiMeta,
  channelCadencePlan,
  channelCadenceSnapshot,
  channelCadenceTable,
  clientSiteProofForDomain,
  clientSiteProofForWorkspace,
  clientSiteProofPreferUrls,
  clusterBrief,
  clusterSiblingLinks,
  collectSiteImages,
  collectUsedBlogImageUrls,
  composeBlogHtml,
  composePostImage,
  composeSocialPostText,
  conformReusedFeedImage,
  contrastRatio,
  countBlogInlineImages,
  countWaitingDrafts,
  detectHashtagPlatform,
  draftAiPost,
  drawPoolImage,
  dropBlockedHashtags,
  emptyMonthlySprintProgress,
  ensureBlogBodyPictures,
  ensureBlogInternalLinks,
  ensurePhraseInFirstSentence,
  ensurePhrasePlacement,
  ensureStoryboardBeats,
  expandLongFormVoiceover,
  fallbackStoryboardVisuals,
  featureHintsFromDraft,
  featureProofBrandForDomain,
  featureProofByGroup,
  featureProofForBrand,
  featureProofPreferUrls,
  feedChannelsForBrand,
  fieldlaneVariant,
  fillDraftSource,
  fillRunShouldLog,
  fillSkipActive,
  fillSkipLedgerChanged,
  fillSkipLedgerRetried,
  fillSkipReason,
  fillSkipState,
  fillSkipSummary,
  fillSlotKey,
  findCapabilityByTopic,
  fitHeadlineBand,
  freshBlogTopics,
  galleryCatalogFor,
  galleryCatalogSize,
  galleryGroupLabel,
  galleryGroups,
  galleryItemByUrl,
  gbpChannelsForBrand,
  generateBlogScene,
  generatePostImage,
  generationPromptSuffix,
  geoHashtagPolicyForBrand,
  groupBlogThemes,
  hasAiPost,
  hashAssetKey,
  hashtagPolicyForPlatform,
  imagesInHtml,
  injectExactPhrase,
  isCalendarOrSprintSource,
  isClientSiteAssetUrl,
  isGalleryUrlAllowed,
  isLinkedInNarrativeNetwork,
  isLocationHashtag,
  isMonthlySprintSource,
  isNoVideoClientWorkspace,
  isPageOrRouteLabel,
  isoWeekKey,
  keywordGapFillHooks,
  keywordResearchUserMessage,
  ledgerEntriesFromUse,
  lengthenShortVoiceover,
  limitDraftLinks,
  limitExactPhrase,
  listRequiredSlots,
  loadOfferUrls,
  lockedHashtagsForBrand,
  longFormWordTarget,
  matchOfferUrl,
  monthlyCadenceGrid,
  needsGalleryConfirm,
  networkDisplayName,
  nextClientSiteProofImage,
  nextClusterPost,
  nextDistinctSource,
  nextFeatureProofImage,
  nextFillSkipLedger,
  nextMonthlySprintChunk,
  nextPavilionGalleryImage,
  normalizeHashtag,
  normalizeWrittenBlog,
  normalizeWrittenPost,
  offerUrlKey,
  outlineBlogCluster,
  pageRouteCapabilityTitles,
  parseAiMeta,
  parseFillSkipLedger,
  parseFillSlotKey,
  parseKeywordResearch,
  partitionFillSlots,
  pavilionGalleryPreferUrls,
  pickAssetsForTopics,
  pickBlogPictures,
  pickBlogTopic,
  pickMedia,
  pickSiteImage,
  pickSocialTopics,
  pickSource,
  pillarForDraft,
  planChannelForNetwork,
  planDraftReslots,
  planFillFromOpenSlots,
  planMonthlySprintChunks,
  planSocialCalendar,
  planSocialVideoCalendar,
  plannedClusterQueries,
  polishShortVideoStoryboard,
  portalRoutesForCaption,
  preferCapabilityOfferUrls,
  preferredAspectForNetwork,
  primaryShortVideoNetwork,
  r2CopyObject,
  r2DeleteObject,
  r2GetObject,
  r2ImageStore,
  r2KeyUnder,
  r2PresignedGetUrl,
  r2PutObject,
  redrawPostImage,
  refitAiMeta,
  refitSocialPostImage,
  repairBlogPost,
  replaceSocialPostImage,
  researchPostKeywords,
  researchSocialHashtags,
  resolveBrandStyle,
  resolveLaneChannels,
  resolveSecondaryKeywords,
  rewriteOpeningWithKeyword,
  runMonthlySocialSprintPlan,
  sceneForCompose,
  sceneHasBlankFacingScreen,
  sceneHasText,
  sceneImageFormat,
  scenePrompt,
  sceneShape,
  scoreAssetForTopics,
  scrubFacingBlankScreens,
  selectBrollTopics,
  seoKeywordLines,
  shortPackChannelsForBrand,
  shortVideoGroupId,
  shortVideoSeenKey,
  shortsLanePlan,
  shouldPauseForWaitingDrafts,
  signV4,
  siteImageKey,
  sliceOpenSlotsForChunk,
  slotAccountHealthy,
  slotOccupancy,
  sprintSlotKey,
  staleDraftReason,
  stockVideoStills,
  storeNetworkForPlanChannel,
  synthesizeBeatSheetForLegacyStoryboard,
  titleWithPhraseAndBenefit,
  toAiStaffDraft,
  topicsForSocialCalendar,
  unavailableKeys,
  unsplashPoolPicks,
  validateSocialPostDraft,
  videoCalendarSeenKey,
  videoFormForCadenceKind,
  voiceoverWordTargetLine,
  waitingDraftLimitForSource,
  weightsForShare,
  withBlogImages,
  withFillSkipRows,
  withGalleryConfirmed,
  withImageFailure,
  withPostKeywords,
  withRedrawnImage,
  writeBlogPost,
  writeSocialPost
});
