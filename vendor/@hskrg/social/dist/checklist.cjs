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

// src/checklist.ts
var checklist_exports = {};
__export(checklist_exports, {
  LANE_REUSE_RULES: () => LANE_REUSE_RULES,
  SOCIAL_BRAND_RULE_CHECKS: () => SOCIAL_BRAND_RULE_CHECKS,
  SOCIAL_CADENCE_TIME_ZONE: () => SOCIAL_CADENCE_TIME_ZONE,
  assetOriginCounts: () => assetOriginCounts,
  cadenceDayPlan: () => cadenceDayPlan,
  channelCadencePlan: () => channelCadencePlan,
  channelSpecRequirements: () => channelSpecRequirements,
  dayKeyInTimeZone: () => dayKeyInTimeZone,
  monthPlanRows: () => monthPlanRows,
  planAssetOriginCounts: () => planAssetOriginCounts,
  planFillFromOpenSlots: () => planFillFromOpenSlots,
  resolveChannelSpec: () => resolveChannelSpec,
  socialAssetKey: () => socialAssetKey,
  socialAssetOrigin: () => socialAssetOrigin,
  socialChecksFor: () => socialChecksFor,
  socialFixGaps: () => socialFixGaps,
  socialPostChecklist: () => socialPostChecklist,
  socialPreflightCatalog: () => socialPreflightCatalog,
  socialWriteRequirements: () => socialWriteRequirements,
  summarizeMonthFill: () => summarizeMonthFill,
  withAbsoluteMedia: () => withAbsoluteMedia,
  zonedWallTime: () => zonedWallTime
});
module.exports = __toCommonJS(checklist_exports);

// ../brand-kit/src/known.ts
var HOUSE_TONE = "Plain words. No em or en dashes. Answer first. No invented stats or offers.";
var COMPANY_BRAND_INTAKES = {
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
var LEGACY_CUSTOMER_INTAKES = {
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
function cloneIntake(known) {
  return __spreadProps(__spreadValues({}, known), { competitors: known.competitors.map((c) => __spreadValues({}, c)) });
}
function companyBrandIntake(product) {
  return cloneIntake(COMPANY_BRAND_INTAKES[product]);
}

// ../brand-kit/src/types.ts
var BRAND_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];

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
function brandIdentityNames(product) {
  const host = brandHost(product);
  const label = host.split(".")[0] || "";
  return [...new Set([brandDisplayName(product), label, host].filter(Boolean))];
}

// ../preflight/dist/index.js
function directivesKey(directives) {
  const one = (d2) => `${d2.kind}{${Object.keys(d2.set).sort().map((k) => `${k}=${JSON.stringify(d2.set[k])}`).join(",")}}`;
  return [...new Set(directives.map(one))].sort().join(";");
}
function assertPreflightCheck(check) {
  var _a2, _b, _c, _d, _e;
  const where = `Preflight check ${(check == null ? void 0 : check.id) || "(no id)"}`;
  if (!check || typeof check.id !== "string" || !/^[a-z0-9][a-z0-9.-]*$/.test(check.id)) throw new Error(`${where}: id must be lowercase dotted words.`);
  if (!Number.isInteger(check.version) || check.version < 1) throw new Error(`${where}: version must be a positive integer.`);
  if (!((_a2 = check.title) == null ? void 0 : _a2.trim())) throw new Error(`${where}: needs a title.`);
  if (!((_b = check.howToPass) == null ? void 0 : _b.trim())) throw new Error(`${where}: needs a plain-language howToPass.`);
  if (!((_c = check.manualFix) == null ? void 0 : _c.trim())) throw new Error(`${where}: needs a suggested manualFix.`);
  if (!((_e = (_d = check.appliesTo) == null ? void 0 : _d.kinds) == null ? void 0 : _e.length)) throw new Error(`${where}: appliesTo.kinds is empty.`);
  if (typeof check.run !== "function") throw new Error(`${where}: run is not a function.`);
  if (!Array.isArray(check.ladder) || check.ladder.length !== 3) throw new Error(`${where}: the ladder needs exactly 3 steps.`);
  const keys = check.ladder.map((s, i) => {
    var _a3, _b2;
    if (!((_a3 = s.label) == null ? void 0 : _a3.trim())) throw new Error(`${where}: ladder step ${i + 1} needs a label.`);
    if (!((_b2 = s.directives) == null ? void 0 : _b2.length)) throw new Error(`${where}: ladder step ${i + 1} has no directives.`);
    return directivesKey(s.directives);
  });
  if (new Set(keys).size !== 3) throw new Error(`${where}: the 3 ladder steps must be different.`);
}
function preflightSourceApplies(check, source) {
  const list = check.appliesTo.sources;
  if (!(list == null ? void 0 : list.length)) return true;
  return Boolean(source) && list.includes(String(source));
}
function preflightSourceNotApplicableReason(source, label) {
  const words = label ? label(source) : String(source || "unknown source").replace(/-/g, " ");
  return `Not applicable: ${words}.`;
}
function createPreflightRegistry(checks = [], opts = {}) {
  const byId = /* @__PURE__ */ new Map();
  const scope = (check) => {
    var _a2;
    if (!((_a2 = check.appliesTo.sources) == null ? void 0 : _a2.length)) return check;
    if (!opts.sourceOf) throw new Error(`Preflight check ${check.id}: appliesTo.sources needs a registry with sourceOf.`);
    const sourceOf = opts.sourceOf;
    const run = check.run.bind(check);
    return __spreadProps(__spreadValues({}, check), {
      run: (input) => {
        const source = sourceOf(input);
        if (preflightSourceApplies(check, source)) return run(input);
        return { pass: true, notApplicable: true, reason: preflightSourceNotApplicableReason(source, opts.sourceLabel) };
      }
    });
  };
  const registry2 = {
    register(check) {
      assertPreflightCheck(check);
      if (check.appliesTo.sources && (!check.appliesTo.sources.length || check.appliesTo.sources.some((x) => !/^[a-z0-9][a-z0-9-]*$/.test(String(x))))) {
        throw new Error(`Preflight check ${check.id}: appliesTo.sources must be non-empty lowercase ids.`);
      }
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, scope(check));
      return registry2;
    },
    get: (id) => byId.get(id),
    all: () => [...byId.values()],
    forTarget(kind, channel) {
      const ch2 = String(channel || "").toLowerCase();
      return [...byId.values()].filter(
        (c) => {
          var _a2;
          return c.appliesTo.kinds.includes(kind) && (!((_a2 = c.appliesTo.channels) == null ? void 0 : _a2.length) || ch2 && c.appliesTo.channels.includes(ch2));
        }
      );
    }
  };
  for (const c of checks) registry2.register(c);
  return registry2;
}
function readPreflightCauses(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((c) => Boolean(c && typeof c === "object" && typeof c.checkId === "string" && Array.isArray(c.attempts)));
}
var K = new Uint32Array([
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
function sha256Hex(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  const len = bytes.length;
  const padded = new Uint8Array(len + 9 + 63 >> 6 << 6);
  padded.set(bytes);
  padded[len] = 128;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor(len * 8 / 4294967296));
  view.setUint32(padded.length - 4, len * 8 >>> 0);
  const h = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
  const w = new Uint32Array(64);
  const rotr = (x, n) => x >>> n | x << 32 - n;
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
      w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
    }
    let [a, b, c, d2, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch2 = e & f ^ ~e & g;
      const t1 = hh + S1 + ch2 + K[i] + w[i] >>> 0;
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
    h[0] = h[0] + a >>> 0;
    h[1] = h[1] + b >>> 0;
    h[2] = h[2] + c >>> 0;
    h[3] = h[3] + d2 >>> 0;
    h[4] = h[4] + e >>> 0;
    h[5] = h[5] + f >>> 0;
    h[6] = h[6] + g >>> 0;
    h[7] = h[7] + hh >>> 0;
  }
  return Array.from(h, (x) => x.toString(16).padStart(8, "0")).join("");
}
function preflightHash(text) {
  return sha256Hex(text);
}
function readPreflightRecord(raw) {
  if (!raw || typeof raw !== "object") return null;
  const r = raw;
  if (r.schema !== 1 || r.status !== "passed" && r.status !== "needs_review") return null;
  const arr = (v) => Array.isArray(v) ? v : [];
  const o = r.override && typeof r.override === "object" ? r.override : null;
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues({
    schema: 1,
    status: r.status,
    target: r.target && typeof r.target === "object" ? r.target : { kind: "post-text" },
    fingerprint: String(r.fingerprint || ""),
    checks: arr(r.checks).map(String),
    attempts: arr(r.attempts),
    review: arr(r.review),
    howToPass: arr(r.howToPass).map(String),
    at: String(r.at || "")
  }, Array.isArray(r.skipped) && r.skipped.length ? { skipped: r.skipped } : {}), Array.isArray(r.requiredPassed) ? { requiredPassed: r.requiredPassed.map(String) } : {}), Array.isArray(r.causes) && r.causes.length ? { causes: readPreflightCauses(r.causes) } : {}), o && typeof o.reason === "string" && typeof o.by === "string" ? { override: { by: o.by, at: String(o.at || ""), reason: o.reason, fingerprint: String(o.fingerprint || "") } } : {});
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
var pass = (reason) => ({ pass: true, reason });
var skip = (reason) => ({ pass: true, skipped: true, reason });
function fold(verdicts, none, unmeasured, fail) {
  if (!verdicts.length) return pass(none);
  const bad = verdicts.filter((v) => typeof v.problem === "string" && v.problem !== "");
  if (bad.length) return __spreadValues({ pass: false }, fail(bad));
  if (verdicts.every((v) => v.problem === null || v.problem === void 0)) return skip(unmeasured);
  return pass("Passed.");
}
var joinReasons = (bad) => bad.length === 1 ? String(bad[0].problem) : bad.map((b) => `${b.subject.label}: ${b.problem}`).join(" ");
var imageDirective = (set) => ({ kind: "image", set });
var IMAGE_DIRECTIVE = {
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
var step = (label, directives, blocker) => ({ label, directives, blocker });
var IMAGE_CAPTION_LADDER = [
  step("Add the caption band to the image (alt text from the nearest heading on a blog or newsletter picture)", [IMAGE_DIRECTIVE.addCaption], "missing-generator-option"),
  step("Refit the image to the canvas, then add the caption", [IMAGE_DIRECTIVE.refitAddCaption], "missing-generator-option"),
  step("Make a new image with the caption", [IMAGE_DIRECTIVE.generateAddCaption], "missing-generator-option")
];
var IMAGE_FRAMED_LADDER = [
  step("Refit to the platform canvas, framed", [IMAGE_DIRECTIVE.refitFramed], "source-material"),
  step("Pick another gallery image", [IMAGE_DIRECTIVE.gallery], "missing-asset"),
  step("Make a new image at the exact channel size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_SIZE_LADDER = [
  step("Refit the media to the channel canvas", [IMAGE_DIRECTIVE.refitCanvas], "source-material"),
  step("Pick another gallery image at the channel size", [IMAGE_DIRECTIVE.galleryExact], "missing-asset"),
  step("Make a new image at the exact size", [IMAGE_DIRECTIVE.generateExact], "missing-generator-option")
];
var IMAGE_GALLERY_LADDER = [
  step("Swap the image for a confirmed pick from the brand gallery", [IMAGE_DIRECTIVE.galleryReplace], "missing-asset"),
  step("Make a new image at the exact size (Staff-made images are confirmed)", [IMAGE_DIRECTIVE.generateReplace], "missing-generator-option"),
  step("Drop the unconfirmed image so a person picks one", [IMAGE_DIRECTIVE.dropUnconfirmed], "missing-asset")
];
var appliesTo = (o) => __spreadValues({ kinds: o.kinds }, o.channels ? { channels: o.channels } : {});
function imageCaptionCheck(o) {
  return {
    id: "image.caption-required",
    version: 1,
    title: "Caption on the image",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.caption === "overlay" || s.caption === "alt");
      if (!subjects.length) return pass("Not required here.");
      const verdicts = subjects.map((s) => {
        if (s.caption === "alt") return { subject: s, problem: String(s.alt || "").trim().length >= 3 ? "" : `The ${s.label} has no alt text (its caption for readers and search).` };
        if (s.overlay === null || s.overlay === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.overlay ? "" : `The ${s.label} has no on-screen caption.` };
      });
      return fold(verdicts, "Not required here.", "Could not read the image marker.", (bad) => ({
        measured: bad.length === 1 ? bad[0].subject.caption === "alt" ? "no alt text" : "no caption" : `${bad.length} images without a caption`,
        limit: bad.every((b) => b.subject.caption === "alt") ? "alt text" : "caption band",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image that needs a caption has one: the first image of a text+image social post carries our on-screen caption band, and every blog or newsletter picture has alt text of 3 or more characters.",
    manualFix: "Use Add caption on a social post (or pick a gallery image and add the caption to it); on a blog or newsletter picture, write its alt text.",
    ladder: IMAGE_CAPTION_LADDER
  };
}
function imageFramedStillCheck(o) {
  return {
    id: "image.framed-still",
    version: 1,
    title: "Screenshot stills framed, not cropped",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.framed);
      return fold(
        subjects.map((s) => ({ subject: s, problem: s.stillProblem })),
        "Not required here.",
        "Framing not measured.",
        (bad) => ({ measured: "cover-cropped", limit: "framed", reason: joinReasons(bad), blocker: "source-material" })
      );
    },
    howToPass: "A screenshot still is framed on the brand background with nothing cropped.",
    manualFix: "Use Refit to platform canvas (framed) or Replace image.",
    ladder: IMAGE_FRAMED_LADDER
  };
}
function imageGalleryConfirmedCheck(o) {
  return {
    id: "image.gallery-confirmed",
    version: 1,
    title: "Image confirmed from the gallery",
    appliesTo: appliesTo(o),
    run(input) {
      const subjects = (o.subjects(input) || []).filter((s) => s.gallery);
      const verdicts = subjects.map((s) => {
        if (s.confirmed === null || s.confirmed === void 0) return { subject: s, problem: null };
        return { subject: s, problem: s.confirmed ? "" : `The ${s.label} is not confirmed from the gallery${s.confirmProblem ? ` (${s.confirmProblem})` : ""}.` };
      });
      return fold(verdicts, "Not required here.", "Image source not known.", (bad) => ({
        measured: bad.length === 1 ? "unconfirmed" : `${bad.length} unconfirmed images`,
        limit: "gallery pick or confirmed source",
        reason: joinReasons(bad),
        blocker: "missing-asset"
      }));
    },
    howToPass: "Every image was picked from the brand gallery or its Fill suggestion was confirmed by a person, or it comes from a source the desk confirms (the brand's own storage or site, or its picture library), never a file hot-linked from another site.",
    manualFix: "Open the item and use Gallery (or Confirm on the suggested image); on a blog or newsletter, replace the picture with one from the gallery.",
    ladder: IMAGE_GALLERY_LADDER
  };
}
var d = (kind, set) => ({ kind, set });
var WRITING_DIRECTIVE = {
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
var PREFLIGHT_GROUPS = ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
var GROUP_BY_ID = {
  "text.banned-words": "Brand voice",
  "text.brand-fit": "Brand voice",
  "text.marketing-ban": "Brand voice",
  "text.emoji-policy": "Brand voice",
  "text.word-frequency": "Brand voice",
  "writing.banned-terms": "Brand voice",
  "writing.marketing-ban": "Brand voice",
  "writing.first-person-singular": "Brand voice",
  "writing.dashes": "Brand voice",
  "writing.suppression": "Compliance",
  "writing.unsubscribe": "Compliance",
  "writing.postal-address": "Compliance",
  "writing.sender-name": "Compliance",
  "link.valid-utm": "Channel rules",
  "post.code-fix-keeps-body": "Copy",
  "preflight.target-matches-post": "Media"
};
var GROUP_BY_PREFIX = [
  [/^(text|writing|copy|blog|email|newsletter|seo|page)\./, "Copy"],
  [/^(image|media|video|thumbnail|creative)\./, "Media"],
  [/^(channel|post|link|publish|format)\./, "Channel rules"],
  [/^(schedule|cadence|pacing|month)\./, "Schedule"],
  [/^(voice|brand|kit|tone)\./, "Brand voice"],
  [/^(claims|compliance|legal|consent|privacy)\./, "Compliance"]
];
function preflightGroupOf(check) {
  if (check.group && PREFLIGHT_GROUPS.includes(check.group)) return check.group;
  if (GROUP_BY_ID[check.id]) return GROUP_BY_ID[check.id];
  for (const [re, g] of GROUP_BY_PREFIX) if (re.test(check.id)) return g;
  return null;
}
function preflightCatalog(registry2) {
  const checks = Array.isArray(registry2) ? registry2 : registry2.all();
  return checks.map((c) => {
    var _a2, _b, _c;
    return __spreadProps(__spreadValues(__spreadValues({
      id: c.id,
      version: c.version,
      title: c.title,
      group: (_a2 = preflightGroupOf(c)) != null ? _a2 : "Channel rules",
      howToPass: c.howToPass,
      manualFix: c.manualFix,
      kinds: [...c.appliesTo.kinds]
    }, ((_b = c.appliesTo.channels) == null ? void 0 : _b.length) ? { channels: [...c.appliesTo.channels] } : {}), ((_c = c.appliesTo.sources) == null ? void 0 : _c.length) ? { sources: [...c.appliesTo.sources] } : {}), {
      ladder: c.ladder.map((s) => s.label)
    });
  });
}
function catalogEntryApplies(entry, kind, channel) {
  var _a2;
  const ch2 = String(channel || "").toLowerCase();
  return entry.kinds.includes(kind) && (!((_a2 = entry.channels) == null ? void 0 : _a2.length) || Boolean(ch2) && entry.channels.includes(ch2));
}
function lastFailures(record) {
  const last = record.attempts[record.attempts.length - 1];
  return new Map(((last == null ? void 0 : last.failures) || []).map((f) => [f.checkId, f]));
}
function ranIds(record) {
  return new Set(record.checks.map((c) => c.replace(/@\d+$/, "")));
}
function preflightRetryHistory(record, checkId) {
  if (!record) return [];
  const out = [];
  for (const a of record.attempts) {
    if (a.n < 1) continue;
    for (const s of a.steps.filter((x) => x.checkId === checkId)) {
      const still = a.failures.find((f) => f.checkId === checkId);
      out.push(__spreadValues({ n: a.n, changed: s.label, outcome: still ? "failed" : "fixed" }, still ? { reason: still.reason } : {}));
    }
  }
  for (const s of record.skipped || []) {
    if (s.checkId === checkId) out.push({ n: s.step, changed: s.label, outcome: "skipped", reason: s.reason });
  }
  return out.sort((a, b) => a.n - b.n);
}
function buildPreflightChecklist(input) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
  const record = input.record || null;
  const fresh = record && !input.recordStale ? record : null;
  const fails = record ? lastFailures(record) : /* @__PURE__ */ new Map();
  const ran = record ? ranIds(record) : /* @__PURE__ */ new Set();
  const rows = [];
  for (const e of input.catalog) {
    const applies = catalogEntryApplies(e, input.kind, input.channel);
    const base = {
      id: e.id,
      version: e.version,
      title: e.title,
      group: e.group,
      howToPass: e.howToPass,
      manualFix: e.manualFix,
      retries: preflightRetryHistory(record, e.id)
    };
    if (!applies) {
      if (input.includeNotApplicable) {
        rows.push(__spreadProps(__spreadValues({}, base), { state: "not_applicable", source: "none", measured: null, limit: null, reason: `Does not apply to this ${kindWords(input.kind)}${input.channel ? ` on ${input.channel}` : ""}.` }));
      }
      continue;
    }
    const f = fails.get(e.id);
    if (fresh && ran.has(e.id)) {
      rows.push(
        f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." })
      );
      continue;
    }
    const l = (_a2 = input.live) == null ? void 0 : _a2[e.id];
    if (l && !l.skipped) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: l.pass ? "pass" : "fail", source: "live", measured: (_b = l.measured) != null ? _b : null, limit: (_c = l.limit) != null ? _c : null, reason: l.reason || (l.pass ? "OK" : `${e.title} failed.`) }));
      continue;
    }
    if (record && !fresh && f) {
      rows.push(__spreadProps(__spreadValues({}, base), { state: "fail", source: "stale-record", measured: f.measured, limit: f.limit, reason: `Last preflight: ${f.reason} Run preflight again after your change.` }));
      continue;
    }
    rows.push(__spreadProps(__spreadValues({}, base), {
      state: "pending",
      source: "none",
      measured: (_d = l == null ? void 0 : l.measured) != null ? _d : null,
      limit: (_e = l == null ? void 0 : l.limit) != null ? _e : null,
      reason: (l == null ? void 0 : l.skipped) ? `Not measured yet: ${l.reason}` : "Not checked yet. Preflight runs it on save, Approve and Publish."
    }));
  }
  if (record && input.includeRecordOnly !== false) {
    const known = new Set(input.catalog.map((e) => e.id));
    for (const id of ran) {
      if (known.has(id)) continue;
      const f = fails.get(id);
      const review = record.review.find((r) => r.checkId === id);
      const version = Number((_f = record.checks.find((c) => c.replace(/@\d+$/, "") === id)) == null ? void 0 : _f.split("@")[1]) || 1;
      const title = (f == null ? void 0 : f.title) || (review == null ? void 0 : review.title) || id;
      const base = { id, version, title, group: (_g = preflightGroupOf({ id })) != null ? _g : "Brand voice", howToPass: (review == null ? void 0 : review.whatItTakes.criteria) || (f ? f.reason : "A brand rule; passed preflight."), manualFix: (review == null ? void 0 : review.whatItTakes.manualFix) || "", retries: preflightRetryHistory(record, id) };
      if (!fresh) rows.push(__spreadProps(__spreadValues({}, base), { state: f ? "fail" : "pending", source: f ? "stale-record" : "none", measured: (_h = f == null ? void 0 : f.measured) != null ? _h : null, limit: (_i = f == null ? void 0 : f.limit) != null ? _i : null, reason: f ? `Last preflight: ${f.reason} Run preflight again after your change.` : "Not checked yet. Preflight runs it on save, Approve and Publish." }));
      else rows.push(f ? __spreadProps(__spreadValues({}, base), { state: "fail", source: "record", measured: f.measured, limit: f.limit, reason: f.reason }) : __spreadProps(__spreadValues({}, base), { state: "pass", source: "record", measured: null, limit: null, reason: "Passed preflight." }));
    }
  }
  return rows;
}
function kindWords(kind) {
  return kind === "post-text" ? "text post" : kind === "brand-kit" ? "brand kit" : kind;
}
async function evaluatePreflightChecks(registry2, input, target) {
  const out = {};
  for (const c of registry2.forTarget(target.kind, target.channel)) {
    try {
      out[c.id] = await c.run(input);
    } catch (err) {
      out[c.id] = { pass: false, reason: `The check itself errored: ${String(err instanceof Error ? err.message : err).slice(0, 200)}`, blocker: "unknown" };
    }
  }
  return out;
}
var AF_EXPECTED_VERTICAL = { width: 1080, height: 1920 };
var AF_PLATFORM_UI_BOTTOM_SHARE = 0.25;
var AF_NAME_BAR_BOTTOM_SHARE = 0.05520833333333333;
var AF_NAME_BAR_MAX_SHARE = 0.07;
var AF_MAX_UPSCALE_RATIO = 1.75;
var AF_UPSCALE_SLACK = 1e-3;
var AF_AV_SYNC_TOLERANCE_SEC = 0.25;
var afResult = (id, ok, severity, message, details = {}) => ({
  id,
  ok,
  severity,
  message,
  details
});
function checkOutputResolution(size, { vertical } = {}) {
  const id = "af.output.resolution";
  if (!size || !(size.width > 0) || !(size.height > 0)) return afResult(id, false, "blocker", "Output size could not be read.");
  const isVertical = vertical != null ? !!vertical : size.height > size.width;
  if (!isVertical) return afResult(id, true, "blocker", `Landscape output ${size.width}x${size.height}.`, { size });
  const ok = size.width === AF_EXPECTED_VERTICAL.width && size.height === AF_EXPECTED_VERTICAL.height;
  return afResult(
    id,
    ok,
    "blocker",
    ok ? "Vertical output is 1080x1920." : `Vertical output is ${size.width}x${size.height}; it must be 1080x1920.`,
    { size, expected: AF_EXPECTED_VERTICAL }
  );
}
function checkFeaturesDelivered(summary) {
  const id = "af.output.features";
  const s = summary || {};
  const ordered = s.featuresOrdered || [];
  if (!ordered.length) return afResult(id, true, "blocker", "No add-on features ordered.");
  if (s.manifestPresent === false) return afResult(id, false, "blocker", "Features were ordered but assembly recorded nothing.", { ordered });
  const missing3 = s.featuresNotApplied || [];
  return afResult(
    id,
    missing3.length === 0,
    "blocker",
    missing3.length ? `Ordered but not applied: ${missing3.join(", ")}.` : `All ${ordered.length} ordered features applied.`,
    { ordered, applied: s.featuresApplied || [], missing: missing3 }
  );
}
function checkCaptionsSafeZone({ captionsOrdered, captionsApplied, placement, nameBarShare = AF_NAME_BAR_BOTTOM_SHARE } = {}) {
  const id = "af.output.captions_safe";
  if (!captionsOrdered) return afResult(id, true, "blocker", "Captions not ordered.");
  if (!captionsApplied) return afResult(id, false, "blocker", "Captions were ordered and are not burned in.");
  if (!placement) return afResult(id, false, "blocker", "Captions are burned in but their placement was not recorded.");
  if (!placement.vertical) return afResult(id, true, "blocker", "Landscape captions (no platform-UI zone).", { placement });
  const problems = [];
  if (placement.bottomShare < AF_PLATFORM_UI_BOTTOM_SHARE)
    problems.push(`caption bottom at ${(placement.bottomShare * 100).toFixed(0)}% is inside the bottom ${AF_PLATFORM_UI_BOTTOM_SHARE * 100}% platform-UI zone`);
  if (placement.bottomShare <= nameBarShare) problems.push("captions overlap the name bar");
  if (nameBarShare > AF_NAME_BAR_MAX_SHARE) problems.push(`name bar is ${(nameBarShare * 100).toFixed(1)}% of the frame (max ${AF_NAME_BAR_MAX_SHARE * 100}%)`);
  return afResult(id, problems.length === 0, "blocker", problems.length ? problems.join("; ") : "Captions sit in the safe zone above the name bar.", {
    placement,
    nameBarShare
  });
}
function checkCropUpscale(panels) {
  const id = "af.output.crop_upscale";
  const list = panels || [];
  if (!list.length) return afResult(id, true, "blocker", "No crop recorded.");
  const over = [];
  list.forEach((p, i) => {
    const sw = Math.max(2, Number(p.srcW) || 2);
    const sh = Math.max(2, Number(p.srcH) || 2);
    const fill = Math.max(p.slotW / sw, p.slotH / sh);
    if (fill > AF_MAX_UPSCALE_RATIO + AF_UPSCALE_SLACK) over.push({ label: p.label || `panel ${i + 1}`, fill: Math.round(fill * 100) / 100 });
  });
  return afResult(
    id,
    over.length === 0,
    "blocker",
    over.length ? `${over.map((o) => `${o.label} is scaled ${o.fill}x`).join("; ")}; the most a crop may be scaled is ${AF_MAX_UPSCALE_RATIO}x.` : `Every crop is scaled ${AF_MAX_UPSCALE_RATIO}x or less.`,
    { over, max: AF_MAX_UPSCALE_RATIO }
  );
}
function checkAvSync(d2, toleranceSec = AF_AV_SYNC_TOLERANCE_SEC) {
  const id = "af.output.av_sync";
  if (!d2 || d2.v == null || d2.a == null) return afResult(id, true, "blocker", "Stream durations not measured.");
  const gap = Math.abs(d2.v - d2.a);
  const ok = gap <= toleranceSec;
  return afResult(
    id,
    ok,
    "blocker",
    ok ? "Audio and video end together." : `Audio and video lengths differ by ${gap.toFixed(2)}s (max ${toleranceSec}s).`,
    { video: d2.v, audio: d2.a, gap, tolerance: toleranceSec }
  );
}
var OTHER_BRAND_RUN_MIN = 6;
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
function otherBrandStems(text) {
  return (String(text || "").toLowerCase().replace(/https?:\/\/\S+/g, " ").replace(/[’']s\b/g, "").match(/[\p{L}\p{N}]+/gu) || []).filter((w) => !STOP.has(w)).map((w) => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("es") && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  });
}
function otherBrandUnits(text) {
  return String(text || "").split("\n").flatMap((l) => l.split(new RegExp("(?<=[.!?\u2026])\\s+"))).map((x) => x.trim()).filter(Boolean);
}
function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function nameIn(text, name) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escape(name)}($|[^\\p{L}\\p{N}])`, "iu").test(text);
}
function contains(hay, needle) {
  if (!needle.length || needle.length > hay.length) return false;
  for (let i = 0; i + needle.length <= hay.length; i++) if (needle.every((w, j) => hay[i + j] === w)) return true;
  return false;
}
function longestRun(a, b) {
  let best = 0;
  const prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let diag = 0;
    for (let j = 1; j <= b.length; j++) {
      const up = prev[j];
      prev[j] = a[i - 1] === b[j - 1] ? diag + 1 : 0;
      if (prev[j] > best) best = prev[j];
      diag = up;
    }
  }
  return best;
}
function unitCarriesLine(unit, line) {
  const l = otherBrandStems(line);
  if (!l.length) return false;
  const u = otherBrandStems(unit);
  if (l.length === 1) return u.length === 1 && u[0] === l[0];
  if (l.length <= 4) return contains(u, l);
  return longestRun(u, l) >= Math.min(l.length, OTHER_BRAND_RUN_MIN);
}
function findOtherBrandLines(text, others, own = {}) {
  const units = (Array.isArray(text) ? text : [text]).flatMap((t) => otherBrandUnits(t));
  const ownNames = new Set((own.names || []).map((n) => String(n || "").trim().toLowerCase()).filter(Boolean));
  const ownLines = new Set((own.lines || []).map((l) => otherBrandStems(l).join(" ")).filter(Boolean));
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (h) => {
    const k = `${h.brand}|${h.kind}|${h.term.toLowerCase()}`;
    if (!seen.has(k)) seen.add(k), hits.push(h);
  };
  for (const o of others) {
    for (const raw of o.names) {
      const name = String(raw || "").trim();
      if (name.length < 3 || ownNames.has(name.toLowerCase())) continue;
      const unit = units.find((u) => nameIn(u, name));
      if (unit) add({ brand: o.brand, kind: "name", term: name, excerpt: unit.slice(0, 160) });
    }
    for (const raw of o.lines) {
      const line = String(raw || "").trim();
      const key = otherBrandStems(line).join(" ");
      if (!key || ownLines.has(key)) continue;
      const unit = units.find((u) => unitCarriesLine(u, line));
      if (unit) add({ brand: o.brand, kind: "line", term: line.slice(0, 160), excerpt: unit.slice(0, 160) });
    }
  }
  return hits;
}

// src/preflight/visual-checks.ts
var PALETTE_MAX_DELTA_E = 25;
var PALETTE_MIN_SHARE = 0.12;
var PALETTE_MAX_OFF_SHARE = 0.5;
var FEED_DISPLAY_WIDTH_PX = 375;
var SCREENSHOT_MIN_FEED_TEXT_PX = 9;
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
function feedTextHeightPx(lineHeightSourcePx, imageWidthPx) {
  return imageWidthPx > 0 ? lineHeightSourcePx * FEED_DISPLAY_WIDTH_PX / imageWidthPx : 0;
}
var pass2 = (reason = "Passed.") => ({ pass: true, reason });
var skip2 = (reason) => ({ pass: true, skipped: true, reason });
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
    if (!stats) return skip2("Colors not measured.");
    const problem = paletteProblem(stats, palette);
    if (!problem) return pass2();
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
    if (t === null) return skip2("No text found to measure.");
    const feed = feedTextHeightPx(t.lineHeightPx, t.imageWidth);
    if (feed >= SCREENSHOT_MIN_FEED_TEXT_PX) return pass2();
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

// src/creative-specs.ts
var MB = 1024 * 1024;
var GB = 1024 * MB;
var SHORT_FORM_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.34,
  left: 0.11,
  right: 0.28,
  note: "Ads-template figures (TikTok In-Feed, Meta Reels). Organic help publishes no pixels."
};
var FEED_SAFE_ZONE = { top: 0.04, bottom: 0.04, left: 0.04, right: 0.04, note: "HOUSE edge inset." };
var GBP_SQUARE_SAFE_ZONE = {
  top: 0.125,
  bottom: 0.125,
  left: 0.04,
  right: 0.04,
  note: "HOUSE centered 4:3 box (a 1:1 to 4:3 center crop removes 12.5% top and bottom). Live crop unconfirmed."
};
var HOUSE_SHORT = { minDurationSec: 25, maxDurationSec: 62 };
var HOUSE_LONG = { minDurationSec: 55, maxDurationSec: 95 };
var VERTICAL_720_FALLBACK = { width: 720, height: 1280, note: "720x1280 OOM fallback (video/layout.ts)" };
var CREATIVE_PRESETS = [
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

// src/policy.ts
var SOCIAL_CHANNEL_RULES = {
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
function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch (e) {
    return false;
  }
}
var YOUTUBE_TITLE_MAX = 70;
function youtubeTitle(post) {
  return (post.title || "").replace(/[<>]/g, "").trim().slice(0, SOCIAL_CHANNEL_RULES.youtube.titleMax);
}
var PAIN_TITLE = /^(stop|tired of|are you|discover|demonstrate|showcase|educate|transform|see how|show how|difficulty|lack of|struggling|fragmented)\b/i;
var YOUTUBE_INTERNAL_PAGE_NAMES = [
  "school client staff",
  "client staff home",
  "client staff",
  "family member hub",
  "member hub",
  "customer video home",
  "create video job",
  "peaks discovery",
  "staff workspace",
  "client member portal",
  "customer marketing website",
  "pto membership roster",
  // Staff home section labels (multi-word; safe for substring match)
  "day to day",
  "staff home",
  "programs & events",
  "comms & marketing",
  "the store"
];
var YOUTUBE_STAFF_NAV_SECTION_LABELS = [
  "day to day",
  "families",
  "programs",
  "programs & events",
  "money",
  "the store",
  "comms & marketing",
  "website",
  "site",
  "help",
  "staff home"
];
function findYoutubeInternalPageName(text) {
  const lower = String(text || "").toLowerCase();
  const direct = YOUTUBE_INTERNAL_PAGE_NAMES.find((name) => lower.includes(name));
  if (direct) return direct;
  const hits = [];
  for (const label of YOUTUBE_STAFF_NAV_SECTION_LABELS) {
    if (label.includes(" ")) {
      if (lower.includes(label)) hits.push(label);
    } else if (new RegExp(`\\b${label}\\b`, "i").test(text)) {
      hits.push(label);
    }
  }
  const unique = [...new Set(hits)];
  const multi = unique.filter((h) => h.includes(" "));
  const short = unique.filter((h) => !h.includes(" "));
  if (multi.length >= 1 && short.length >= 2) return unique.slice(0, 3).join(", ");
  if (short.length >= 4) return unique.slice(0, 3).join(", ");
  return null;
}
function normTitle(value) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}
function sameBrief(title, brief) {
  const a = normTitle(title).replace(/[.?!]+$/g, "");
  const b = normTitle(brief).replace(/[.?!]+$/g, "");
  if (!a || !b) return false;
  if (a === b) return true;
  return a.length >= 24 && (b.startsWith(a) || a.startsWith(b));
}
function youtubeTitleBlocked(title, context) {
  const text = title.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  if (!text) return null;
  if (text.length > YOUTUBE_TITLE_MAX) return "YouTube title is over 70 characters.";
  if (/[.?!]$/.test(text) || PAIN_TITLE.test(text)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.topic) && sameBrief(text, context.topic)) return "YouTube title repeats the topic brief.";
  if ((context == null ? void 0 : context.brief) && sameBrief(text, context.brief)) return "YouTube title repeats the topic brief.";
  if (findYoutubeInternalPageName(text)) {
    return "YouTube title uses an internal page name.";
  }
  const key = normTitle(text);
  if (((context == null ? void 0 : context.queuedTitles) || []).some((other) => normTitle(other) === key)) {
    return "YouTube title duplicates another queued video.";
  }
  return null;
}
function scriptSentences(text) {
  return text.replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").split(new RegExp("(?<=[.!?])\\s+")).map((s) => s.trim()).filter((s) => s.length > 0);
}
function stamp(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function chapterLabel(text) {
  const words = text.replace(/[<>]/g, "").split(/\s+/).filter(Boolean).slice(0, 8);
  return words.join(" ").replace(/[.!?]+$/, "").slice(0, 48).trim();
}
function youtubeChapterLines(script, durationSeconds) {
  if (!Number.isFinite(durationSeconds) || durationSeconds < 60) return null;
  const source = script.replace(/\s+/g, " ").trim();
  if (!source) return null;
  const sentences = scriptSentences(source);
  const units = sentences.length >= 3 ? sentences : chunkWords(source, 3);
  if (units.length < 3) return null;
  const weights = units.map((u) => u.split(/\s+/).filter(Boolean).length || 1);
  const total = weights.reduce((a, b) => a + b, 0);
  let t = 0;
  const raw = units.map((unit, i) => {
    const at = t;
    t += weights[i] / total * durationSeconds;
    return [at, chapterLabel(unit)];
  });
  const kept = [[0, raw[0][1]]];
  for (let i = 1; i < raw.length; i++) {
    const last = kept[kept.length - 1];
    if (raw[i][0] - last[0] >= 10) kept.push([raw[i][0], raw[i][1]]);
    else last[1] = chapterLabel(`${last[1]} ${raw[i][1]}`);
  }
  while (kept.length > 3 && durationSeconds - kept[kept.length - 1][0] < 10) {
    const dropped = kept.pop();
    if (dropped) kept[kept.length - 1][1] = chapterLabel(`${kept[kept.length - 1][1]} ${dropped[1]}`);
  }
  if (kept.length < 3) return null;
  if (durationSeconds - kept[kept.length - 1][0] < 10) return null;
  return kept.map(([at, label]) => `${stamp(at)} ${label}`);
}
function chunkWords(text, n) {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < n) return [];
  const size = Math.ceil(words.length / n);
  const out = [];
  for (let i = 0; i < n; i++) {
    const slice = words.slice(i * size, (i + 1) * size);
    if (slice.length) out.push(slice.join(" "));
  }
  return out;
}
var TAG_STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had dont don\u2019t it\u2019s that\u2019s youre you\u2019re lets let\u2019s".split(" ")
);
var KNOWN_FILLER_HOOKS = [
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
function normFiller(text) {
  return String(text || "").toLowerCase().replace(/[’']/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim();
}
function knownFillerHookIn(line) {
  const text = normFiller(line);
  if (!text) return "";
  for (const hook of KNOWN_FILLER_HOOKS) {
    const h = normFiller(hook);
    if (h && text.startsWith(h)) return hook;
  }
  return "";
}
function validateSocialPost(post) {
  var _a2, _b;
  const rule = SOCIAL_CHANNEL_RULES[post.channel];
  if (!rule) return [`Unknown channel ${String(post.channel)}.`];
  const problems = [];
  const images = (_a2 = post.imageUrls) != null ? _a2 : [];
  const video = ((_b = post.videoUrl) == null ? void 0 : _b.trim()) || "";
  if (!rule.available) problems.push(`${rule.label} publishing is not available yet.`);
  if (!rule.formats.includes(post.format)) {
    problems.push(`${rule.label} does not support ${post.format} posts. Use ${rule.formats.join(", ")}.`);
  }
  if (post.caption.length > rule.captionMax) {
    problems.push(`${rule.label} captions are limited to ${rule.captionMax} characters.`);
  }
  const coverBesideVideo = rule.media === "video" && Boolean(video);
  if (!coverBesideVideo && images.length > rule.maxImages) {
    problems.push(
      rule.maxImages === 0 ? `${rule.label} posts take a video, not images.` : `${rule.label} takes at most ${rule.maxImages} image${rule.maxImages === 1 ? "" : "s"}.`
    );
  }
  for (const url of [...images, ...video ? [video] : [], ...post.linkUrl ? [post.linkUrl] : []]) {
    if (!isHttpsUrl(url)) problems.push(`${url} is not a public https URL.`);
  }
  if (rule.media === "video" && !video) problems.push(`${rule.label} needs a video.`);
  if (rule.media === "image_or_video" && !video && images.length === 0) {
    problems.push(`${rule.label} needs an image or a video.`);
  }
  if (post.format === "carousel" && images.length < 2) problems.push("A carousel needs at least 2 images.");
  if (post.format === "reel" && !video) problems.push("A reel needs a video.");
  if (post.format === "story" && images.length + (video ? 1 : 0) !== 1) {
    problems.push("A story takes exactly one image or one video.");
  }
  if (post.channel === "instagram" && video && post.format !== "reel" && post.format !== "story") {
    problems.push("Instagram videos post as a reel or a story.");
  }
  if (post.channel === "youtube" && !youtubeTitle(post)) problems.push("YouTube needs a title.");
  if (post.channel === "youtube" && post.title) {
    const reason = youtubeTitleBlocked(post.title, {
      topic: post.topic,
      brief: post.brief,
      queuedTitles: post.queuedTitles
    });
    if (reason) problems.push(reason);
  }
  if (post.channel === "youtube" && !post.caption.trim()) problems.push("YouTube needs a description.");
  if (post.channel === "youtube" && post.format !== "short" && post.format !== "reel" && !post.thumbnailUrl) {
    problems.push("YouTube needs a thumbnail.");
  }
  if (post.channel === "youtube" && post.thumbnailUrl && !isHttpsUrl(post.thumbnailUrl)) {
    problems.push("YouTube thumbnail must be a public https URL.");
  }
  if (post.channel === "google_business" && !post.caption.trim()) {
    problems.push("Google Business Profile posts need text.");
  }
  if (post.channel === "facebook" && !post.caption.trim() && images.length === 0 && !post.linkUrl) {
    problems.push("Facebook posts need text, a link, or an image.");
  }
  if (post.channel === "linkedin" && !post.caption.trim()) problems.push("LinkedIn posts need text.");
  if (post.visibility === "private" && !rule.supportsPrivate) {
    problems.push(`${rule.label} has no private posts. Publish publicly and delete it afterwards.`);
  }
  return problems;
}
function withSocialUtm(url, opts) {
  let u;
  try {
    u = new URL(url);
  } catch (e) {
    return url;
  }
  u.searchParams.set("utm_source", opts.channel);
  u.searchParams.set("utm_medium", "social");
  u.searchParams.set("utm_campaign", opts.campaign);
  if (opts.content) u.searchParams.set("utm_content", opts.content);
  return u.toString();
}

// src/media-conform.ts
function exactSizes(t) {
  return [{ width: t.width, height: t.height }, ...t.accept || []];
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
  const label = presets.length === 1 ? presets[0].label : presets.map((p) => p.label).join(" + ");
  return {
    ok: true,
    presets,
    target: {
      kind: input.kind,
      width: preferred.width,
      height: preferred.height,
      label,
      accept: shared.filter((s) => key(s) !== key(preferred))
    }
  };
}
var CONFORM_PRESET_IDS = CREATIVE_PRESETS.filter((p) => p.verified !== false).map((p) => p.id);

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
  ([id, label, group, products, summary, surfaces, requires, contract]) => __spreadValues2(__spreadValues2({
    id,
    label,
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
var productSet = new Set(MODULE_PRODUCTS);
var moduleSet = new Set(PRODUCT_MODULE_IDS);
var groupSet = new Set(MODULE_GROUPS);
var SOCIAL_HASHTAGS_MAX = 5;
var SOCIAL_HASHTAG_LIMITS = {
  instagram: { min: 3, max: 5 },
  facebook: { min: 1, max: 3 },
  linkedin: { min: 3, max: 5 },
  tiktok: { min: 3, max: 5 },
  youtube: { min: 3, max: 5 },
  google_business: { min: 0, max: 0 }
};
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
function def(label, unit, direction, desk, source, staleDays, window) {
  return { label, unit, direction, desk, source, staleDays, window };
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
  var _a2;
  const brand = MARKETING_BRAND_LABELS[orgId];
  if (brand) return brand;
  return ((_a2 = resolveClientOrgs(clients).find((p) => p.id === orgId)) == null ? void 0 : _a2.label) || orgId;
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
var DEFAULT_CADENCE_SLOT_HOUR = 9;
var DEFAULT_CADENCE_SLOT_MINUTE = 30;
var DEFAULT_LONG_FORM_HOUR = 11;
var DEFAULT_LONG_FORM_MINUTE = 0;
var DEFAULT_CADENCE_WINDOW_WEEKS = 4;
var LONG_VIDEOS_PER_MONTH = 3;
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
function socialChannelDayClash(rows2, candidate, opts) {
  const tz = (opts == null ? void 0 : opts.timeZone) || SOCIAL_DAY_SLOT_TIME_ZONE;
  const day = socialSlotDayKey(candidate.scheduledAt, tz);
  if (!day) return null;
  const holds = /* @__PURE__ */ new Set([...SOCIAL_DAY_SLOT_STATUSES, ...(opts == null ? void 0 : opts.alsoStatuses) || []]);
  for (const row of rows2) {
    if (candidate.id && row.id === candidate.id) continue;
    if (!holds.has(String(row.status || ""))) continue;
    if (!socialSlotChannelsOverlap(row.channel, candidate.channel)) continue;
    if (socialSlotDayKey(row.scheduledAt, tz) === day) return row;
  }
  return null;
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
  var _a2;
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
    var _a3, _b;
    return (_b = (_a3 = parts.find((p) => p.type === type)) == null ? void 0 : _a3.value) != null ? _b : "";
  };
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    hour: Number(get("hour")) % 24,
    minute: Number(get("minute")) % 60,
    weekdaySun0: (_a2 = WEEKDAY_SUN0[get("weekday")]) != null ? _a2 : 0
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

// src/ai/fill-backoff.ts
var FILL_SKIP_BACKOFF_MS = 24 * 60 * 60 * 1e3;
function fillSlotKey(slot) {
  let day = slot.dayKey || "";
  if (!day && slot.scheduledAt) {
    const d2 = slot.scheduledAt instanceof Date ? slot.scheduledAt : new Date(slot.scheduledAt);
    if (!Number.isNaN(d2.getTime())) day = dayKeyInTimeZone(d2, SOCIAL_CADENCE_TIME_ZONE);
  }
  return `${day}|${[...slot.channels].map(String).join("+")}|${slot.kind || "feed"}`;
}

// src/geo-hashtags.ts
function isGbpChannel(channel) {
  return String(channel || "").toLowerCase().includes("google");
}
var URL_TOKEN = /\bhttps?:\/\/[^\s<>"]+|\bwww\.[^\s<>"]+/giu;
function outsideUrls(text, fn) {
  var _a2;
  let out = "";
  let at = 0;
  for (const m of text.matchAll(URL_TOKEN)) {
    out += fn(text.slice(at, m.index)) + m[0];
    at = ((_a2 = m.index) != null ? _a2 : 0) + m[0].length;
  }
  return out + fn(text.slice(at));
}
var GBP_HASHTAG = new RegExp("(?<![\\p{L}\\p{N}_&])[#\uFF03](?=[\\p{L}\\p{N}_]*\\p{L})[\\p{L}\\p{N}_]+", "gu");
function stripGbpHashtags(text, channel) {
  const src = String(text != null ? text : "");
  if (!isGbpChannel(channel)) return src;
  return outsideUrls(src, (part) => part.replace(GBP_HASHTAG, "")).replace(/\(\s*\)/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").replace(/[ \t]{2,}/g, " ").trim();
}
function gbpHashtagsLeft(text) {
  const found = [];
  outsideUrls(String(text != null ? text : ""), (part) => {
    for (const m of part.matchAll(new RegExp("[#\uFF03][\\p{L}\\p{N}_]*\\p{L}[\\p{L}\\p{N}_]*", "gu"))) found.push(m[0]);
    return part;
  });
  return found;
}
function gbpSendText(text) {
  const next = stripGbpHashtags(text, "google_business");
  const tags = gbpHashtagsLeft(next);
  return tags.length ? { ok: false, text: next, tags } : { ok: true, text: next };
}
function gbpHashtagMessage(tags) {
  return `Google Business Profile posts cannot carry hashtags. Remove ${tags.join(" ")} from the caption.`;
}

// src/brand-fit.ts
var FLEET_BRAND_FIT = {
  pavilion: {
    label: brandDisplayName("pavilion"),
    names: brandIdentityNames("pavilion"),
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
    label: brandDisplayName("businessrocket"),
    names: brandIdentityNames("businessrocket"),
    terms: ["trade contractor", "trade contractors", "home service contractors", "job tracking", "staff dispatch", "dispatch board", "service calls"]
  },
  auraflux: {
    label: brandDisplayName("auraflux"),
    names: brandIdentityNames("auraflux"),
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
function escape2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function termRe(term) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])(${escape2(term).replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}])`, "iu");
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

// src/ai/capabilities.ts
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
function capabilitiesForBrandKey(brandKey) {
  const brand = capabilityBrandForWorkspace(String(brandKey || ""));
  return brand ? capabilitiesForBrand(brand) : [];
}
function capabilityBrandForWorkspace(workspaceId) {
  const id = workspaceId.trim().toLowerCase();
  if (id === "br" || id === "businessrocket") return "businessrocket";
  if (id === "pavilion" || id === "onpavilion" || id === "pavilion-brand") return "pavilion";
  if (id === "auraflux" || id === "af" || id === "auraflux-brand") return "auraflux";
  return null;
}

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
  var _a2;
  const k = String(v != null ? v : "").trim().toLowerCase().replace(/[\s_/]+/g, "-");
  if (!k) return null;
  if (Object.prototype.hasOwnProperty.call(SOCIAL_CONTENT_TYPES, k)) return k;
  const alias = { howto: "how-to", ugc: "ugc-demo", deepdive: "deep-dive", finance: "finance-health", health: "finance-health", "finance-and-health": "finance-health", advice: "personal-advice", "fast-hooks": "fast-hook", review: "product-review" };
  return (_a2 = alias[k]) != null ? _a2 : null;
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
  var _a2;
  const m = meta || {};
  const post = m.post && typeof m.post === "object" ? m.post : {};
  return (_a2 = socialContentTypeOf(post.contentType)) != null ? _a2 : socialContentTypeOf(m.contentType);
}
function postPaceBand(input) {
  var _a2;
  return voicePaceBand({ form: input.form, contentType: (_a2 = socialContentTypeOf(input.contentType)) != null ? _a2 : contentTypeOfMeta(input.meta) });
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
function countScriptWords(text) {
  const t = String(text || "").trim();
  return t ? t.split(/\s+/).filter(Boolean).length : 0;
}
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
  const words = typeof input.words === "number" && Number.isFinite(input.words) && input.words > 0 ? input.words : null;
  const scene = typeof input.minSceneSec === "number" && Number.isFinite(input.minSceneSec) && input.minSceneSec > 0 ? input.minSceneSec : null;
  const out = { duration: null, pace: null, scene: null };
  if (dur != null) {
    const ok = dur >= SHORT_MIN_SECONDS;
    out.duration = { ok, measured: round(dur, 1), limit: SHORT_MIN_SECONDS, reason: ok ? "OK" : `The Short is ${dur.toFixed(1)}s; a Short runs ${SHORT_MIN_SECONDS}s or more (aim ${SHORT_TARGET_SECONDS.min} to ${SHORT_TARGET_SECONDS.max}s).` };
  }
  const spoken = vo != null ? vo : dur;
  if (words != null && spoken != null) {
    const wps = words / spoken;
    const max = band.max;
    const ok = wps <= max;
    const over = ok ? null : paceOverLimitText(wps, max);
    out.pace = {
      ok,
      measured: over ? over.value : Math.min(round(wps), max),
      limit: max,
      reason: over ? `The voice speaks ${words} words in ${spoken.toFixed(2)}s (${over.text} words a second); the limit is ${max}.` : "OK"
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
  const words = split ? bodyW : pos(input.words);
  const secs = split ? bodyS : pos(input.spokenSec);
  if (!words || !secs) return null;
  const raw = words / secs;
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
  if (raw > band.max) return __spreadProps(__spreadValues({}, base), { ok: false, miss: "fast", part: "body", reason: `${what} speaks ${words} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too fast.` });
  if (raw < band.min && !input.spoken && !split) {
    return __spreadProps(__spreadValues({}, base), { ok: false, miss: "slow", part: "body", unmeasured: true, reason: `The voiceover runs ${words} words in ${secs.toFixed(2)}s of audio (${wps} words a second, pauses included), under the ${band.min} floor; the spoken rate (pauses over 0.6 s excluded) was not measured, so too slow cannot be told from long pauses.` });
  }
  if (raw < band.min) return __spreadProps(__spreadValues({}, base), { ok: false, miss: "slow", part: "body", reason: `${what} speaks ${words} words in ${secs.toFixed(2)}s (${wps} words a second); the band is ${limit}: too slow.` });
  return __spreadProps(__spreadValues({}, base), { ok: true, miss: null, part: null, reason: "OK" });
}
function voiceoverScriptOf(aiMeta) {
  var _a2, _b;
  const m = aiMeta || {};
  const obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : void 0;
  const post = obj(m.post);
  const candidates = [obj(m.storyboard), obj(post == null ? void 0 : post.storyboard), obj((_a2 = obj(post == null ? void 0 : post.visual)) == null ? void 0 : _a2.storyboard), obj((_b = obj(m.visual)) == null ? void 0 : _b.storyboard)];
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

// src/preflight/content-checks.ts
var ALL2 = ["post-text", "image", "video"];
var pass3 = (reason = "OK") => ({ pass: true, reason });
var skip3 = (reason) => ({ pass: true, skipped: true, reason });
var na = (reason) => ({ pass: true, notApplicable: true, reason });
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
  appliesTo: { kinds: ALL2 },
  run(input) {
    const { repeated, blocks } = hashtagDuplicates(input.post.caption);
    if (!repeated.length && blocks <= 1) return pass3();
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
function findBannedWords(text, words) {
  const hay = stripUrls(text);
  const out = [];
  for (const w of words || []) {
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
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const words = (_a2 = input.brand) == null ? void 0 : _a2.bannedWords;
    if (!(words == null ? void 0 : words.length)) return pass3("No banned words for this brand.");
    const hits = findBannedWords(readerText(input.post), words);
    if (!hits.length) return pass3();
    return {
      pass: false,
      measured: hits.map((h) => h.term).join(", "),
      limit: "none",
      reason: `Banned word${hits.length > 1 ? "s" : ""} in the post: ${hits.map((h) => `"${h.term}" ("${h.excerpt}")`).join("; ")}.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "None of the brand's banned words (from its kit) appear in the caption, title, hashtags or on-image text.",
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
  appliesTo: { kinds: ALL2 },
  run(input) {
    const ch2 = channelOf(input.post);
    const banned = noEmojiChannelsOf(input).map((c) => socialChannelOf(c) || c.toLowerCase());
    if (!banned.includes(ch2)) return pass3(`Emoji are allowed on ${ch2}.`);
    const found = findEmoji(readerText(input.post));
    if (!found.length) return pass3();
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
  appliesTo: { kinds: ALL2 },
  run(input) {
    var _a2;
    const claims = (_a2 = input.brand) == null ? void 0 : _a2.comingSoonClaims;
    if (!(claims == null ? void 0 : claims.length)) return pass3("Nothing is coming soon for this brand.");
    const hits = findComingSoonClaims(readerText(input.post), claims);
    if (!hits.length) return pass3();
    return {
      pass: false,
      measured: hits.map((h) => h.feature).join(", "),
      limit: "only live features",
      reason: `The copy promotes ${hits.map((h) => `${h.feature} ("${h.excerpt}")`).join("; ")}, which the product facts list as coming soon.`,
      blocker: "channel-or-brand-rule"
    };
  },
  howToPass: "The copy only promises what the product does today. Features the product facts list as coming soon are not promoted.",
  manualFix: "Remove the sentence that promises the coming-soon feature, or name only the channels the product facts list as live.",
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
    if (!isImagePost(input.post)) return pass3("Not an image post.");
    const ui = (_a2 = input.brand) == null ? void 0 : _a2.currentUi;
    const retired = retiredUiMatch(input.post, ui);
    if (retired) return { pass: false, measured: "retired screen", limit: `current UI${(ui == null ? void 0 : ui.version) ? ` ${ui.version}` : ""}`, reason: `Outdated app screenshot: ${retired}.`, blocker: "missing-asset" };
    if (input.stage === "draft") return na("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if (((_b = input.brand) == null ? void 0 : _b.requireImageVision) && ui) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be checked against the current UI (the vision check did not run).", blocker: "unknown" };
      }
      return ui ? skip3("Image not checked against the UI.") : na("No current-UI facts for this brand.");
    }
    if (!v.outdatedUi) return pass3();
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
    if (!isImagePost(input.post)) return pass3("Not an image post.");
    if (input.stage === "draft") return na("Images are checked at Approve.");
    const v = visionFor(input);
    if (!v) {
      if ((_a2 = input.brand) == null ? void 0 : _a2.requireImageVision) {
        return { pass: false, measured: "not checked", limit: "vision check ran", reason: "The image could not be compared with the caption (the vision check did not run).", blocker: "unknown" };
      }
      return skip3("Image not compared with the caption.");
    }
    if (v.matchesCaption) return pass3();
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
function lookOrSkip(input, what) {
  if (!isImagePost(input.post)) return { r: pass3("Not an image post.") };
  if (input.stage === "draft") return { r: na("Images are checked at Approve.") };
  const v = visionFor(input);
  if (v) return { v };
  return { r: na(`No look at the image (${what}): image.matches-caption reports it and the Gemini final QA judges it.`) };
}
var screenshotInFrameCheck = {
  id: "image.screenshot-in-frame",
  version: 1,
  title: "Screenshots are readable and fully in frame",
  appliesTo: { kinds: ["image"] },
  run(input) {
    const look = lookOrSkip(input, "screenshot framing");
    if ("r" in look) return look.r;
    const v = look.v;
    if (v.screenshotReadable === void 0 && v.screenshotInFrame === void 0) return na("This look does not report screenshot framing; the Gemini final QA judges it.");
    const bad = [v.screenshotReadable === false ? "unreadable at feed size" : "", v.screenshotInFrame === false ? "cropped or cut off at the edge" : ""].filter(Boolean);
    if (!bad.length) return pass3();
    return { pass: false, measured: bad.join(", "), limit: "readable and fully in frame", reason: `The screenshot is ${bad.join(" and ")}.`, blocker: "source-material" };
  },
  howToPass: "A screenshot (of the app, or of the brand's own demo or example site) shows the whole page or card inside the frame, with text a phone reader can read.",
  manualFix: "Capture the demo site again at phone width (or crop to one whole card), refit it onto the channel canvas without cropping, then preflight again.",
  ladder: [
    { label: "Refit the screenshot onto the canvas (framed, not cropped)", directives: [{ kind: "image", set: { refit: "canvas" } }], blocker: "source-material" },
    { label: "Pick another gallery screenshot (a closer, whole capture)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "cover-cropped" } }], blocker: "missing-asset" },
    { label: "Make a new image with large text", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var imageNoBannedNamesCheck = {
  id: "image.no-banned-names",
  version: 1,
  title: "No banned names in the image",
  appliesTo: { kinds: ["image"] },
  run(input) {
    const look = lookOrSkip(input, "banned names");
    if ("r" in look) return look.r;
    const names = look.v.bannedNames;
    if (names === void 0) return na("This look does not report banned names; the Gemini final QA judges them (qa.no-wrong-branding).");
    if (!names.length) return pass3();
    return { pass: false, measured: names.join(", "), limit: "no banned names", reason: `The image shows ${names.join(", ")}, which must never appear on a post.`, blocker: "source-material" };
  },
  howToPass: "No banned name (other schools, customers, demo or bank names, other fleet brands) is visible anywhere in the image, including inside a demo-site screenshot.",
  manualFix: "Pick or capture an image that does not show the banned name (a different page of the demo site), then preflight again.",
  ladder: [
    { label: "Pick another gallery image (no banned names)", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "banned-captures" } }], blocker: "missing-asset" },
    { label: "Make a new image for the caption", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" },
    { label: "Make a new image again", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var imageNoPeopleCheck = {
  id: "image.no-people",
  version: 1,
  title: "No images of people",
  appliesTo: { kinds: ["image"] },
  run(input) {
    var _a2, _b;
    const look = lookOrSkip(input, "people");
    if ("r" in look) return look.r;
    if (look.v.showsPerson === void 0) return na("This look does not report people; the Gemini final QA judges it (qa.no-people).");
    if (!look.v.showsPerson) return pass3();
    return { pass: false, measured: "person visible", limit: "no people", reason: `The image shows a person${((_b = (_a2 = input.brand) == null ? void 0 : _a2.allowedPeople) == null ? void 0 : _b.length) ? ` other than ${input.brand.allowedPeople.join(", ")}` : ""}; posts never show images of people (stock and Unsplash included).`, blocker: "source-material" };
  },
  howToPass: "The image shows no person (no stock or Unsplash photo of people): use a screenshot of the product or its demo site, or a brand graphic.",
  manualFix: "Replace the image with a product or demo-site screenshot, or a brand graphic, then preflight again.",
  ladder: [
    { label: "Pick a gallery image with no people", directives: [{ kind: "image", set: { source: "gallery", exactSize: true, avoid: "people" } }], blocker: "missing-asset" },
    { label: "Make a new image with no people", directives: [{ kind: "image", set: { source: "generate", exactSize: true } }], blocker: "missing-generator-option" },
    { label: "Make a new image again (brand graphic)", directives: [{ kind: "image", set: { source: "generate", exactSize: true, addCaption: true } }], blocker: "missing-generator-option" }
  ]
};
var notApplicable = (reason) => ({ pass: true, notApplicable: true, reason });
function writerHookOf(post) {
  const meta = post.aiMeta || {};
  const p = meta.post && typeof meta.post === "object" ? meta.post : null;
  return typeof (p == null ? void 0 : p.hook) === "string" ? p.hook.replace(/\s+/g, " ").trim() : "";
}
function proseLines(text) {
  return String(text || "").split("\n").map((l) => l.trim()).filter((l) => l && !isHashtagLine(l) && !/^https?:\/\/\S+$/.test(l));
}
function copySentences(text) {
  return String(text || "").split("\n").flatMap((line) => line.split(/\s*[•·▪●]\s*/)).flatMap((part) => part.split(new RegExp("(?<=[.!?\u2026])\\s+"))).map((x) => x.trim()).filter((x) => x && !isHashtagLine(x) && !/^https?:\/\/\S+$/.test(x));
}
function captionOpeningLine(post) {
  return proseLines(post.caption)[0] || "";
}
function openingSentence(post) {
  return copySentences(captionOpeningLine(post))[0] || "";
}
var cannedHookCheck = {
  id: "text.canned-hook",
  version: 1,
  title: "No canned opening line",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const line = captionOpeningLine(input.post);
    if (!line) return notApplicable("No caption to check.");
    const hook = knownFillerHookIn(line);
    if (!hook) return pass3();
    return {
      pass: false,
      measured: line.slice(0, 120),
      limit: "an opening the writer wrote for this post",
      reason: `The caption opens with a canned line ("${hook}") instead of the writer's hook for this post.`,
      blocker: "source-material"
    };
  },
  howToPass: 'The first line of the caption (the YouTube description on YouTube) is the hook written for this post, not one of the known filler lines ("The next Short starts from a brief, not a blank page.", "Here is the walkthrough.").',
  manualFix: "No manual step (Rob 12/7): the writer's stored hook goes back in, then the writer writes a new hook in customer words; after that a system-fix card is filed for the writer and the post reruns once the fix ships.",
  ladder: [
    { label: "Put the writer's stored hook back as the opening", directives: [{ kind: "text", set: { restoreWriterHook: true } }], blocker: "source-material" },
    { label: "Ask the writer for a new hook in customer words", directives: [{ kind: "text", set: { rewrite: "customer-hook" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var ABOUT_THE_POST = /^(here is|here's|here’s|this video|this short|the next short|in this video|in this short|welcome to)\b/i;
var STOPWORDS = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
function copyStems(text, opts = {}) {
  return (stripUrls(text).toLowerCase().replace(/[’']s\b/g, "").match(/[\p{L}\p{N}]+/gu) || []).filter((w) => opts.keepStopwords || !STOPWORDS.has(w)).map((w) => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("es") && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  });
}
function openingReference(post) {
  const vo = copySentences(voiceoverScriptOf(post.aiMeta)).slice(0, 2).join(" ");
  return [String(post.title || "").trim(), vo].filter(Boolean).join(" ");
}
function openingSubstanceProblems(post) {
  const sentence = openingSentence(post);
  const words = (sentence.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
  const problems = [];
  if (words < 5) problems.push(`${words} words (at least 5)`);
  const about = sentence.match(ABOUT_THE_POST);
  if (about) problems.push(`talks about the post ("${about[0]}")`);
  const ref = openingReference(post);
  if (ref) {
    const refStems = new Set(copyStems(ref));
    const shared = [...new Set(copyStems(sentence))].filter((w) => refStems.has(w));
    if (!shared.length) problems.push("shares no word with the title or the voiceover opening");
  }
  return { sentence, words, problems };
}
var openingSubstanceCheck = {
  id: "text.opening-substance",
  version: 1,
  title: "The opening sentence says something about the topic",
  appliesTo: { kinds: ALL2 },
  run(input) {
    if (!captionOpeningLine(input.post)) return notApplicable("No caption to check.");
    if (!writerHookOf(input.post) && !voiceoverScriptOf(input.post.aiMeta)) return notApplicable("Not a writer draft (no stored writer hook or voiceover); typed copy is not measured.");
    const r = openingSubstanceProblems(input.post);
    if (!r.problems.length) return pass3();
    return {
      pass: false,
      measured: `"${r.sentence.slice(0, 120)}": ${r.problems.join("; ")}`,
      limit: "5+ words, about the topic (not the post), sharing a word with the title or voiceover",
      reason: `The opening sentence has no substance: ${r.problems.join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: `The first sentence has 5 or more words, talks about the viewer's problem or benefit (not "Here is", "This video", "The next Short", "In this video", "Welcome to"), and shares at least one word with the title or the first two voiceover sentences.`,
  manualFix: "No manual step (Rob 12/7): the writer's stored hook goes back in, then the writer writes an opening on the topic; after that a system-fix card is filed for the writer and the post reruns once the fix ships.",
  ladder: [
    { label: "Put the writer's stored hook back as the opening", directives: [{ kind: "text", set: { restoreWriterHook: true } }], blocker: "source-material" },
    { label: "Ask the writer for an opening on the topic, in customer words", directives: [{ kind: "text", set: { rewrite: "customer-opening" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var CATALOG_COPY_MIN_WORDS = 8;
function longestRun2(a, b) {
  let best = 0;
  const prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    let diag = 0;
    for (let j = 1; j <= b.length; j++) {
      const up = prev[j];
      prev[j] = a[i - 1] === b[j - 1] ? diag + 1 : 0;
      if (prev[j] > best) best = prev[j];
      diag = up;
    }
  }
  return best;
}
function kitViewerLinesOf(input) {
  var _a2, _b;
  return { problems: [...((_a2 = input.brand) == null ? void 0 : _a2.viewerProblems) || []], benefits: [...((_b = input.brand) == null ? void 0 : _b.viewerBenefits) || []] };
}
function findCatalogCopy(text, capabilities, kit = { problems: [], benefits: [] }) {
  const kitLines = [...kit.problems, ...kit.benefits];
  const viewerLines = new Set(kitLines.map((v) => copyStems(String(v), { keepStopwords: true }).join(" ")));
  const viewer = new Set(copyStems(kitLines.join(" ")));
  const hits = [];
  for (const sentence of copySentences(text)) {
    const raw = copyStems(sentence, { keepStopwords: true });
    if (raw.length < CATALOG_COPY_MIN_WORDS || viewerLines.has(raw.join(" "))) continue;
    const content = new Set(copyStems(sentence));
    for (const cap of capabilities) {
      let hit = null;
      for (const field of ["problem", "solution"]) {
        const line = cap[field];
        const run = longestRun2(raw, copyStems(line, { keepStopwords: true }));
        const internal = [...new Set(copyStems(line))].filter((w) => !viewer.has(w) && content.has(w)).length;
        const words = Math.max(run, internal);
        if (words >= CATALOG_COPY_MIN_WORDS && (!hit || words > hit.words)) hit = { sentence, capabilityId: cap.id, field, words };
      }
      if (hit) {
        hits.push(hit);
        break;
      }
    }
  }
  return hits;
}
function postBrandCapabilities(input) {
  var _a2, _b, _c;
  const notSold = new Set(((_a2 = input.brand) == null ? void 0 : _a2.notSoldCapabilities) || []);
  const shared = capabilitiesForBrandKey(((_b = input.brand) == null ? void 0 : _b.brandKey) || input.post.workspaceId);
  const own = (((_c = input.brand) == null ? void 0 : _c.brandCapabilities) || []).filter((c) => c && c.id && !shared.some((s) => s.id === c.id));
  return [...shared, ...own].filter((c) => !notSold.has(c.id));
}
function rankedViewerLines(lines, ref) {
  const words = (t) => new Set((t.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || []).map((w) => w.replace(/s$/, "")));
  const want = words(ref);
  return lines.map((raw, i) => ({ line: String(raw || "").trim(), i })).filter((x) => x.line).map((x) => __spreadProps(__spreadValues({}, x), { n: [...words(x.line)].filter((w) => want.has(w)).length })).sort((a, b) => b.n - a.n || a.i - b.i).map((x) => x.line);
}
function viewerLineAsSentence(line, end = ".") {
  const t = String(line || "").replace(/\s+/g, " ").trim().replace(/^to\s+/i, "").replace(/[.!?…]+$/, "").trim();
  if (!t) return "";
  return `${t.charAt(0).toUpperCase()}${t.slice(1)}${/^[.!?]$/.test(end) ? end : "."}`;
}
var sentenceKey = (t) => copyStems(t, { keepStopwords: true }).join(" ");
function rewriteCatalogCopy(text, capabilities, kit) {
  let out = String(text || "");
  let replaced = 0;
  let dropped = 0;
  const missing3 = [];
  for (const hit of findCatalogCopy(out, capabilities, kit)) {
    const cap = capabilities.find((c) => c.id === hit.capabilityId);
    const pool = hit.field === "problem" ? kit.problems : kit.benefits;
    if (!cap || !pool.some((l) => String(l || "").trim())) {
      missing3.push(`the brand kit has no ${hit.field === "problem" ? "viewerProblems (icp.pains)" : "viewerBenefits (icp.desires)"}`);
      continue;
    }
    const at = out.indexOf(hit.sentence);
    if (at < 0) continue;
    const present = new Set(copySentences(out.slice(0, at) + out.slice(at + hit.sentence.length)).map(sentenceKey));
    const end = (hit.sentence.match(/[.!?]$/) || ["."])[0];
    const line = rankedViewerLines(pool, cap[hit.field]).map((l) => viewerLineAsSentence(l, end)).find((l) => l && !present.has(sentenceKey(l)));
    if (line) {
      out = out.slice(0, at) + line + out.slice(at + hit.sentence.length);
    } else {
      out = (out.slice(0, at) + out.slice(at + hit.sentence.length)).replace(/[ \t]{2,}/g, " ").replace(/[ \t]+\n/g, "\n").replace(/^[ \t]+/gm, "");
      dropped += 1;
    }
    replaced += 1;
  }
  return { text: out, replaced, missing: missing3, dropped };
}
var catalogCopyCheck = {
  id: "text.catalog-copy",
  version: 1,
  title: "No internal catalog copy in the post",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const caps = postBrandCapabilities(input);
    if (!caps.length) return notApplicable("No company-brand catalog for this post's brand.");
    const kit = kitViewerLinesOf(input);
    const hits = findCatalogCopy(readerText(input.post), caps, kit);
    if (!hits.length) return pass3();
    if (!kit.problems.length && !kit.benefits.length) {
      return { pass: true, skipped: true, missingFact: true, reason: `Not measured: this brand's kit has no viewer lines (icp.pains / icp.desires), and the copy may repeat the catalog (${hits.map((h) => h.capabilityId).join(", ")}).` };
    }
    return {
      pass: false,
      measured: hits.map((h) => `${h.capabilityId} ${h.field} (${h.words} words)`).join("; "),
      limit: `fewer than ${CATALOG_COPY_MIN_WORDS} words from an internal catalog line`,
      reason: `The copy repeats the internal product catalog: ${hits.map((h) => `"${h.sentence.slice(0, 100)}" (${h.capabilityId} ${h.field})`).join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: `No sentence repeats ${CATALOG_COPY_MIN_WORDS} or more words of a capability's internal problem or solution line; the copy says what the viewer gets in their own words.`,
  manualFix: "No manual step (Rob 12/7): the copied sentences are replaced with the capability's viewer lines, then the writer rewrites in customer words; after that a system-fix card is filed for the writer or the catalog and the post reruns once the fix ships.",
  ladder: [
    { label: "Replace the copied sentences with the capability's viewer lines", directives: [{ kind: "text", set: { viewerCopy: true } }], blocker: "source-material" },
    { label: "Ask the writer to rewrite in customer words", directives: [{ kind: "text", set: { rewrite: "customer-language" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
function withWriterHook(post) {
  const hook = writerHookOf(post);
  if (!hook || knownFillerHookIn(hook)) return null;
  const lines = String(post.caption || "").split("\n");
  let i = 0;
  let dropped = false;
  while (i < lines.length && (!lines[i].trim() || knownFillerHookIn(lines[i]))) {
    if (lines[i].trim()) dropped = true;
    i++;
  }
  let rest = lines.slice(i);
  if (dropped) {
    const first = rest.findIndex((l) => l.trim());
    const sentence = first >= 0 ? copySentences(rest[first])[0] || "" : "";
    if (sentence && sentenceKey(sentence) === sentenceKey(hook)) {
      const at = rest[first].indexOf(sentence);
      const left = at >= 0 ? rest[first].slice(at + sentence.length).replace(/^\s+/, "") : "";
      rest = [...rest.slice(0, first), ...left ? [left] : [], ...rest.slice(first + 1)];
    }
  }
  if (!dropped) {
    const first = rest.findIndex((l) => l.trim());
    if (first < 0) return null;
    const sentence = copySentences(rest[first])[0] || "";
    if (copyStems(sentence, { keepStopwords: true }).join(" ") === copyStems(hook, { keepStopwords: true }).join(" ")) return null;
    const at = rest[first].indexOf(sentence);
    const left = at >= 0 ? rest[first].slice(at + sentence.length).replace(/^\s+/, "") : rest[first];
    rest = [...rest.slice(0, first), ...left ? [left] : [], ...rest.slice(first + 1)];
    while (rest.length && !rest[0].trim()) rest = rest.slice(1);
  }
  return [hook, ...rest].join("\n").trim();
}
var SENTENCE_STARTERS = ["No", "The", "This", "It", "You", "We", "Your", "Our", "They", "These", "That", "Now", "And", "But", "So", "Then"];
var ABBREVIATION = /^(?:e\.g|i\.e|vs|etc|a\.m|p\.m|approx|incl|mr|mrs|ms|dr|st|no)$/i;
function brokenCopyProblems(text) {
  const problems = [];
  const sentences = copySentences(text);
  for (let i = 1; i < sentences.length; i++) {
    const k = sentenceKey(sentences[i]);
    if (k.split(" ").length >= 2 && k === sentenceKey(sentences[i - 1])) problems.push(`repeated sentence "${sentences[i].slice(0, 60)}"`);
  }
  for (const line of proseLines(stripUrls(text))) {
    for (const m of line.matchAll(/(\S+)[.!?]\s+([a-z][\w'’-]*)/g)) {
      const prev = m[1];
      const next = m[2];
      if (prev.endsWith(".") || ABBREVIATION.test(prev) || /[.@]/.test(prev) || /[A-Z]/.test(next.slice(1))) continue;
      problems.push(`lower-case "${next}" after a sentence end ("${m[0].slice(0, 60)}")`);
    }
    const lost = line.match(new RegExp(`\\b[a-z]{2,}\\s+(?:${SENTENCE_STARTERS.join("|")})\\s+[a-z]`));
    if (lost) problems.push(`missing sentence break ("${lost[0].slice(0, 60)}")`);
  }
  return problems;
}
var brokenCopyCheck = {
  id: "text.broken-copy",
  version: 1,
  title: "No broken sentences (repeats, lower-case starts, lost periods)",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const problems = brokenCopyProblems([input.post.caption, input.post.title].filter(Boolean).join("\n"));
    if (!problems.length) return pass3();
    return {
      pass: false,
      measured: `${problems.length} problem${problems.length === 1 ? "" : "s"}`,
      limit: "none",
      reason: `The copy is broken: ${problems.join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: "No sentence is repeated back to back, every sentence after a period starts with a capital letter, and no sentence runs into the next without a period.",
  manualFix: "No manual step (Rob 12/7): the writer rewrites it; after the automatic fixes a system-fix card is filed for the splice or the writer, and the post reruns once the fix ships.",
  ladder: [
    { label: "Ask the writer to rewrite in customer words", directives: [{ kind: "text", set: { rewrite: "customer-language" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
function openingIsQuestion(post) {
  const sentence = openingSentence(post);
  return { sentence, question: /\?["'”’)]*$/.test(sentence.trim()) };
}
var openingQuestionCheck = {
  id: "text.opening-question",
  version: 1,
  title: "The opening says what the reader gets (not a question)",
  appliesTo: { kinds: ALL2 },
  run(input) {
    if (!captionOpeningLine(input.post)) return na("No caption to check.");
    const r = openingIsQuestion(input.post);
    if (!r.question) return pass3();
    return {
      pass: false,
      measured: 'opening sentence ends in "?"',
      limit: "a statement of what the reader gets",
      reason: `The caption opens with a question ("${r.sentence.slice(0, 100)}"); a first-time viewer cannot tell what the post offers (the Gemini rubric fails it as qa.opening-offer).`,
      blocker: "source-material"
    };
  },
  howToPass: "The first sentence of the caption is a statement of what the reader gets. A pain question may follow on the second line.",
  manualFix: 'No manual step (Rob 12/7): the writer reopens with what the reader gets ("Keep membership rosters and dues in one place."); after the automatic fixes a system-fix card is filed for the writer, and the post reruns once the fix ships.',
  ladder: [
    { label: "Rewrite the opening as a plain statement of the offer", directives: [{ kind: "text", set: { rewrite: "opening-plain" } }], blocker: "missing-generator-option" },
    { label: "Ask the writer for an opening on the topic, in customer words", directives: [{ kind: "text", set: { rewrite: "customer-opening" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
function otherBrandProfilesFor(input) {
  var _a2, _b;
  const own = fleetBrandKeyOf(((_a2 = input.brand) == null ? void 0 : _a2.brandKey) || "");
  const fleet = own ? Object.keys(FLEET_BRAND_FIT).filter((k) => k !== own).map((k) => ({ brand: k, names: FLEET_BRAND_FIT[k].names, lines: capabilitiesForBrand(k).flatMap((c) => [c.problem, c.solution]) })) : [];
  const registry2 = (((_b = input.brand) == null ? void 0 : _b.brandOtherBrands) || []).filter((o) => {
    var _a3;
    return (_a3 = o.lines) == null ? void 0 : _a3.length;
  }).map((o) => ({ brand: o.brand, names: [], lines: [...o.lines || []] }));
  return [...fleet, ...registry2];
}
var otherBrandLineCheck = {
  id: "text.other-brand-line",
  version: 1,
  title: "No other brand's lines or names in the copy",
  appliesTo: { kinds: ALL2 },
  run(input) {
    const others = otherBrandProfilesFor(input);
    if (!others.length) return na("No other brands to compare with (not a fleet brand and no registry lines from the desk).");
    const b = input.brand;
    const ownLines = [...(b == null ? void 0 : b.topics) || [], ...(b == null ? void 0 : b.viewerLines) || [], ...(b == null ? void 0 : b.viewerProblems) || [], ...(b == null ? void 0 : b.viewerBenefits) || [], ...postBrandCapabilities(input).flatMap((c) => [c.problem, c.solution])];
    const hits = findOtherBrandLines(readerText(input.post), others, { names: [...(b == null ? void 0 : b.brandNames) || [], ...(b == null ? void 0 : b.brandOwnTerms) || []], lines: ownLines });
    if (!hits.length) return pass3();
    return {
      pass: false,
      measured: `${hits.length} other-brand ${hits.length === 1 ? "hit" : "hits"} (${[...new Set(hits.map((h) => h.brand))].join(", ")})`,
      limit: "none",
      reason: `The copy carries another brand's ${hits.map((h) => `${h.kind} "${h.term.slice(0, 80)}" (${h.brand})`).join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: "No sentence of the caption or title is another brand's line (its product catalog problem / solution, or its kit pillars, angles and viewer lines from the registry), and no other brand is named.",
  manualFix: "No manual step (Rob 12/7): the writer rewrites it in this brand's own words; after the automatic fixes a system-fix card is filed for the writer or the brand registry, and the post reruns once the fix ships.",
  ladder: [
    { label: "Rewrite without the other brand's lines", directives: [{ kind: "text", set: { rewrite: "brand-fit" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
var CONTENT_PREFLIGHT_CHECKS = [
  hashtagDuplicatesCheck,
  bannedWordsCheck,
  emojiPolicyCheck,
  productFactsCheck,
  currentUiCheck,
  imageMatchesCaptionCheck,
  screenshotInFrameCheck,
  imageNoBannedNamesCheck,
  imageNoPeopleCheck,
  cannedHookCheck,
  openingSubstanceCheck,
  catalogCopyCheck,
  // PLAT-876 launch gate (PR-A): measured in code before Gemini ever sees the post.
  brokenCopyCheck,
  openingQuestionCheck,
  otherBrandLineCheck
];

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

// src/image-overlay.ts
function isTextImagePost(post) {
  const fmt = String(post.format || "");
  if (String(post.videoUrl || "").trim()) return false;
  if (["video", "short", "reel", "long"].includes(fmt)) return false;
  return (post.imageUrls || []).some((u) => String(u || "").trim());
}
var IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";

// src/pavilion-marketing-ban.ts
var PAVILION_MARKETING_BANNED_TERMS = [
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
var ESCAPE = /[.*+?^${}()|[\]\\]/g;
function termPattern(term) {
  return term.replace(ESCAPE, "\\$&").replace(/\s+/g, "\\s+");
}
var PAVILION_MARKETING_BANNED_RE = new RegExp(
  PAVILION_MARKETING_BANNED_TERMS.map(termPattern).join("|"),
  "i"
);
var PAVILION_DEMO_CAPTURE_RE = /\/gallery\/features\/(?:client-staff-[a-z-]+|member-hub)\.png/i;
var PAVILION_INTERNAL_CAPTURE_RE = /\/gallery\/features\/staff-pavilion-(?:home|social|customers|seo)\.png/i;
var PAVILION_APPROVED_SHMS_CAPTURE_RE = /\/gallery\/features\/shms-staff-(?:events|faq|fundraising)\.png/gi;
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
var pass4 = (reason = "OK") => ({ pass: true, reason });
var skip4 = (reason) => ({ pass: true, skipped: true, reason });
var na2 = (reason) => ({ pass: true, notApplicable: true, reason });
var missing = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
function stampedPaceSplit(m) {
  const num2 = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
  const hookWords = num2(m.voiceoverHookWords);
  const hookSec = num2(m.voiceoverHookSeconds);
  const bodyWords = num2(m.voiceoverBodyWords);
  const bodySec = num2(m.voiceoverBodySeconds);
  const spoken = typeof m.voiceoverMeasuredBy === "string" && /whisper/i.test(m.voiceoverMeasuredBy) ? { spoken: true } : {};
  return hookWords && hookSec && bodyWords && bodySec ? __spreadValues({ hookWords, hookSec, bodyWords, bodySec }, spoken) : spoken;
}
function stampedVideoTiming(post) {
  var _a2, _b;
  if (!String(post.videoUrl || "").trim()) return null;
  const m = post.aiMeta || {};
  const num2 = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
  const durationSec = num2(m.videoDurationMs) != null ? num2(m.videoDurationMs) / 1e3 : null;
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  const words = (_a2 = num2(m.voiceoverWords)) != null ? _a2 : countScriptWords(script) || null;
  const voiceoverSec = (_b = num2(m.voiceoverSeconds)) != null ? _b : num2(m.videoVoiceoverSeconds);
  const minSceneSec = num2(m.videoMinSceneSec);
  if (durationSec == null && voiceoverSec == null && minSceneSec == null) return null;
  return __spreadValues({ durationSec, voiceoverSec, words, minSceneSec }, stampedPaceSplit(m));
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
function socialPostPaceBand(post, _brand) {
  return postPaceBand({ form: socialPostIsShort(post) ? "short" : "long", meta: post.aiMeta });
}
function socialPostScriptWordTarget(post, _brand) {
  return scriptWordTarget({ form: socialPostIsShort(post) ? "short" : "long", contentType: contentTypeOfMeta(post.aiMeta) });
}
function verdictFor(input) {
  var _a2;
  if (!String(input.post.videoUrl || "").trim()) return { skip: "No video." };
  if (!socialPostIsShort(input.post)) return { skip: "Not a Short (long-form keeps its own 60 to 90 s rule)." };
  const t = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming;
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
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na2(v.skip) : v.missing ? missing(v.skip) : skip4(v.skip);
    const d2 = v.verdict.duration;
    if (!d2) return missing("Video length not measured.");
    if (d2.ok) return pass4();
    return { pass: false, measured: (_a2 = d2.measured) != null ? _a2 : 0, limit: d2.limit, reason: d2.reason, blocker: "source-material" };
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
    var _a2, _b;
    if (!String(input.post.videoUrl || "").trim()) return na2("No video.");
    const t = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming;
    if (!t) return missing("Video timing not measured (no render stamp and ffmpeg could not read the file).");
    const band = socialPostPaceBand(input.post, input.brand);
    const v = voicePaceVerdict({ words: t.words, spokenSec: (_b = t.voiceoverSec) != null ? _b : t.durationSec, hookWords: t.hookWords, hookSec: t.hookSec, bodyWords: t.bodyWords, bodySec: t.bodySec, spoken: t.spoken }, band);
    if (!v) return missing("Voiceover words or length not measured.");
    if (v.unmeasured) return missing(v.reason);
    if (v.ok) return pass4(`${v.measured} words a second, inside ${v.limit}.`);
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
    var _a2;
    const v = verdictFor(input);
    if (v.skip !== void 0) return v.skip === "No video." || v.skip.startsWith("Not a Short") ? na2(v.skip) : v.missing ? missing(v.skip) : skip4(v.skip);
    const legible = legibilityResult(input);
    if (legible) return legible;
    const s = v.verdict.scene;
    if (!s) return missing("Scene lengths not measured.");
    if (s.ok) return pass4();
    return { pass: false, measured: (_a2 = s.measured) != null ? _a2 : 0, limit: s.limit, reason: s.reason, blocker: "source-material" };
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
var PACE_PREFLIGHT_CHECKS = [minDurationCheck, voicePaceCheck, sceneReadableCheck];

// src/preflight/seo-checks.ts
var ALL3 = ["post-text", "image", "video"];
var pass5 = (reason = "OK") => ({ pass: true, reason });
function channelOf2(post) {
  return socialChannelOf(post.channel) || String(post.channel || "").toLowerCase();
}
function escapeRe2(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var URL_RE2 = /https?:\/\/[^\s<>"']+/g;
var TAG_TOKEN_RE = /(^|[^\p{L}\p{N}_&])([#＃][\p{L}\p{N}_]+)/gu;
function proseOf(text) {
  return String(text || "").replace(URL_RE2, " ").replace(TAG_TOKEN_RE, "$1 ");
}
function phraseRegex(phrase, flags = "giu") {
  return new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe2(String(phrase).trim()).replace(/\s+/g, "\\s+")}(?![\\p{L}\\p{N}_])`, flags);
}
function countPhrase(text, phrase) {
  if (!String(phrase || "").trim()) return 0;
  return (text.match(phraseRegex(phrase)) || []).length;
}
function removeHashtags(text, drop) {
  let i = -1;
  return String(text || "").split(/(https?:\/\/\S+)/g).map(
    (part) => /^https?:\/\//.test(part) ? part : part.replace(TAG_TOKEN_RE, (all, pre, tag) => {
      i += 1;
      return drop(tag, i) ? pre : all;
    })
  ).join("").split("\n").map((l) => l.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, "").replace(/^ (?=[#＃])/, "")).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
function hashtagRangeFor(input) {
  var _a2, _b;
  const ch2 = channelOf2(input.post);
  const base = SOCIAL_HASHTAG_LIMITS[ch2];
  if (!base) return null;
  const cap = (_b = (_a2 = input.brand) == null ? void 0 : _a2.maxHashtags) == null ? void 0 : _b[ch2];
  const max = typeof cap === "number" && Number.isFinite(cap) && cap >= 0 ? Math.min(base.max, cap) : base.max;
  return { min: Math.min(base.min, max), max };
}
function capHashtags(text, max, keep = []) {
  if (max <= 0) return removeHashtags(text, () => true);
  const deduped = dedupeHashtags(text);
  const tags = hashtagsIn(deduped);
  if (tags.length <= max) return deduped;
  const keepSet = new Set(keep.map((k) => k.replace(/^[#＃]/, "").toLowerCase()));
  const kept = /* @__PURE__ */ new Set();
  tags.forEach((t, i) => {
    if (kept.size < max && keepSet.has(t.slice(1).toLowerCase())) kept.add(i);
  });
  tags.forEach((_t, i) => {
    if (kept.size < max) kept.add(i);
  });
  return removeHashtags(deduped, (_t, i) => !kept.has(i));
}
var hashtagCountCheck = {
  id: "text.hashtag-count",
  version: 1,
  title: "Hashtag count for the channel",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const range = hashtagRangeFor(input);
    if (!range) return pass5("No hashtag range for this channel.");
    const n = hashtagsIn(input.post.caption).length;
    if (n >= range.min && n <= range.max) return pass5();
    const ch2 = channelOf2(input.post);
    const limit = range.max === 0 ? "0" : `${range.min}-${range.max}`;
    return {
      pass: false,
      measured: n,
      limit,
      reason: `${n} hashtag${n === 1 ? "" : "s"} on ${ch2}; the limit is ${range.max === 0 ? "none" : `${range.min} to ${range.max}`}.`,
      blocker: n > range.max ? "channel-or-brand-rule" : "source-material"
    };
  },
  howToPass: "The final caption carries the channel's hashtag count: Instagram, LinkedIn, TikTok and YouTube (description) 3 to 5, Facebook 1 to 3, Google Business none, and never more than the brand's own cap.",
  manualFix: "Delete hashtags from the end of the block until the count fits, or add researched tags for the topic when it is under the minimum.",
  ladder: [
    { label: "Dedupe the hashtags and trim the block to the channel maximum in code (no new tags)", directives: [{ kind: "text", set: { capHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with the researched hashtags at the channel count", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var BANNED_HASHTAGS = ["fyp", "foryou", "foryoupage", "viral", "trending"];
function findBannedHashtags(text) {
  const banned = new Set(BANNED_HASHTAGS);
  return hashtagsIn(text).filter((t) => banned.has(t.slice(1).toLowerCase()));
}
var hashtagBannedCheck = {
  id: "text.hashtag-banned",
  version: 1,
  title: "No engagement-bait hashtags",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const hits = findBannedHashtags(input.post.caption);
    if (!hits.length) return pass5();
    return { pass: false, measured: hits.join(" "), limit: "none of #fyp #foryou #foryoupage #viral #trending", reason: `Banned hashtag${hits.length > 1 ? "s" : ""} in the caption: ${hits.join(" ")}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "No #fyp, #foryou, #foryoupage, #viral or #trending (any case) on any channel.",
  manualFix: "Delete those hashtags; keep the researched topic tags.",
  ladder: [
    { label: "Drop the banned hashtags in code", directives: [{ kind: "text", set: { dropBannedHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with researched hashtags only", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function camelWords(tag) {
  return tag.replace(/^[#＃]/, "").match(new RegExp("\\p{Lu}+(?!\\p{Ll})|\\p{Lu}?\\p{Ll}+|\\p{N}+", "gu")) || [];
}
function findCompoundHashtags(text, brandNames = []) {
  const own = new Set(brandNames.map((n) => n.replace(/[\s#＃]+/g, "").toLowerCase()).filter(Boolean));
  return hashtagsIn(text).filter((t) => {
    const body = t.slice(1);
    if (own.has(body.toLowerCase())) return false;
    if (!new RegExp("\\p{Lu}", "u").test(body.slice(1))) return false;
    return camelWords(t).length >= 3;
  });
}
var hashtagCompoundCheck = {
  id: "text.hashtag-compound",
  version: 1,
  title: "No invented compound hashtags",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const hits = findCompoundHashtags(input.post.caption, (_a2 = input.brand) == null ? void 0 : _a2.brandNames);
    if (!hits.length) return pass5();
    return { pass: false, measured: hits.join(" "), limit: "CamelCase hashtags of 2 words or fewer", reason: `Invented compound hashtag${hits.length > 1 ? "s" : ""}: ${hits.join(" ")} (3 or more words joined; nobody searches it).`, blocker: "source-material" };
  },
  howToPass: "No hashtag joins 3 or more CamelCase words into a tag nobody searches (#CreateVideoJob). Keep researched tags people follow.",
  manualFix: "Delete the compound hashtag; keep the researched tags.",
  ladder: [
    { label: "Drop the compound hashtags in code, keeping the researched tags", directives: [{ kind: "text", set: { dropCompoundHashtags: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with researched hashtags only", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function isYouTubeShort(post) {
  return channelOf2(post) === "youtube" && socialPostIsShort(post);
}
function hasShortsTag(text) {
  return hashtagsIn(text).some((t) => t.slice(1).toLowerCase() === "shorts");
}
function addShortsTag(text, max) {
  if (hasShortsTag(text)) return capHashtags(text, max, ["#Shorts"]);
  const lines = String(text || "").trim().split("\n");
  const last = lines.length - 1;
  if (last >= 0 && /^([#＃][\p{L}\p{N}_]+[\s,]*)+$/u.test(lines[last].trim())) lines[last] = `#Shorts ${lines[last].trim()}`;
  else lines.push("", "#Shorts");
  return capHashtags(lines.join("\n"), max, ["#Shorts"]);
}
var shortsHashtagCheck = {
  id: "youtube.shorts-hashtags",
  version: 1,
  title: "YouTube Short carries #Shorts",
  group: "Channel rules",
  appliesTo: { kinds: ALL3, channels: ["youtube"] },
  run(input) {
    if (!isYouTubeShort(input.post)) return pass5("Not a YouTube Short.");
    if (hasShortsTag(input.post.caption)) return pass5();
    return { pass: false, measured: "no #Shorts", limit: "#Shorts in the hashtags", reason: "The YouTube Short has no #Shorts hashtag.", blocker: "channel-or-brand-rule" };
  },
  howToPass: "A YouTube Short's hashtags include #Shorts (it counts toward the 3 to 5).",
  manualFix: "Add #Shorts to the hashtag block and drop the weakest tag if that makes more than 5.",
  ladder: [
    { label: "Add #Shorts to the hashtag block in code (trim to 5, keeping #Shorts)", directives: [{ kind: "text", set: { addShortsTag: true } }], blocker: "channel-or-brand-rule" },
    { label: "Rewrite the copy with #Shorts and researched hashtags", directives: [{ kind: "text", set: { rewrite: "hashtag-count" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
var BRAND_NAMED_MIN = 1;
var BRAND_NAMED_MAX = 2;
function brandNameCount(post, names) {
  const text = proseOf([post.caption, post.title].filter(Boolean).join("\n"));
  const list = [...new Set(names.map((n) => String(n || "").trim()).filter(Boolean))].sort((a, b) => b.length - a.length);
  if (!list.length) return 0;
  const re = new RegExp(list.map((n) => phraseRegex(n, "giu").source).join("|"), "giu");
  return (text.match(re) || []).length;
}
var brandNamedCheck = {
  id: "text.brand-named",
  // v2 (PLAT-927 D1, Rob 12/5): no brandNames configured is NOT measured (fails at approve / publish).
  version: 2,
  title: "Copy names the brand once or twice",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2;
    const names = (((_a2 = input.brand) == null ? void 0 : _a2.brandNames) || []).filter((n2) => String(n2 || "").trim());
    if (!names.length && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No brand names configured yet (checked at Approve)." };
    if (!names.length) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: no brand names (brandNames) are configured for this brand." };
    const n = brandNameCount(input.post, names);
    if (n >= BRAND_NAMED_MIN && n <= BRAND_NAMED_MAX) return pass5();
    return {
      pass: false,
      measured: n,
      limit: `${BRAND_NAMED_MIN}-${BRAND_NAMED_MAX}`,
      reason: n ? `The copy names ${names[0]} ${n} times; the limit is ${BRAND_NAMED_MAX}.` : `The copy never names ${names[0]}; it needs ${BRAND_NAMED_MIN} or ${BRAND_NAMED_MAX} mentions.`,
      blocker: "source-material"
    };
  },
  howToPass: "The hook, body and title together name the brand (or an approved alias) once or twice. Hashtags and links do not count.",
  manualFix: "No manual step (Rob 12/7): the writer rewrites the copy naming the brand once or twice, then writes fresh copy from the brief; after that a system-fix card is filed for the writer (or the brand names in the kit) and the post reruns once the fix ships.",
  ladder: [
    { label: "Rewrite the copy naming the brand once or twice", directives: [{ kind: "text", set: { rewrite: "brand-named" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" },
    { label: "Automatic fixes used: file a system-fix card; the post reruns through the pipeline after the fix ships (never held for a person)", directives: [{ kind: "post", set: { systemFix: true } }], blocker: "source-material" }
  ]
};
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
  appliesTo: { kinds: ALL3, channels: PRIMARY_KEYWORD_CHANNELS },
  run(input) {
    const kw = storedPostKeywords(input.post.aiMeta);
    if (!kw && input.stage === "draft") return { pass: true, notApplicable: true, reason: "No researched keyword yet (checked at Approve)." };
    if (!kw) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: this post has no researched primary keyword (the writer researches one)." };
    if (primaryKeywordsIn(input.post.caption, [kw.primaryKeyword]).length) return pass5();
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
function findBannedPhrases(text, phrases) {
  const hay = String(text || "").replace(URL_RE2, " ");
  return (phrases || []).filter((p) => countPhrase(hay, p) > 0);
}
var internalJargonCheck = {
  id: "text.internal-jargon",
  // v2 (PLAT-927 QA E): a brand whose live kit has no banned phrases is not measured (fails at approve).
  version: 2,
  title: "No internal jargon",
  appliesTo: { kinds: ALL3 },
  run(input) {
    var _a2, _b;
    const phrases = (_a2 = input.brand) == null ? void 0 : _a2.bannedPhrases;
    if (!(phrases == null ? void 0 : phrases.length) && input.stage !== "draft" && (((_b = input.brand) == null ? void 0 : _b.kitMissing) || []).includes("bannedPhrases")) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: this brand's live kit lists no banned phrases (generation.bannedPhrases)." };
    if (!(phrases == null ? void 0 : phrases.length)) return pass5("No internal phrases listed for this brand.");
    const hits = findBannedPhrases([input.post.caption, input.post.title].filter(Boolean).join("\n"), phrases);
    if (!hits.length) return pass5();
    return { pass: false, measured: hits.join(", "), limit: "none", reason: `Internal phrase${hits.length > 1 ? "s" : ""} in the copy: ${hits.map((h) => `"${h}"`).join(", ")}.`, blocker: "channel-or-brand-rule" };
  },
  howToPass: "None of the brand's internal phrases (the kit's banned phrases) appear in the caption or title.",
  manualFix: "Say what the reader gets in plain words instead of the internal name.",
  ladder: [
    { label: "Rewrite the copy without the internal phrases (named to the writer)", directives: [{ kind: "text", set: { rewrite: "avoid-banned-phrases" } }], blocker: "missing-generator-option" },
    { label: "Drop every sentence that uses an internal phrase", directives: [{ kind: "text", set: { dropBannedPhraseSentences: true } }], blocker: "source-material" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function cleanUrl(u) {
  return u.replace(/[.,;:!?)\]]+$/, "");
}
function duplicateLinks(text) {
  const seen = /* @__PURE__ */ new Map();
  for (const raw of String(text || "").match(URL_RE2) || []) {
    const u = cleanUrl(raw);
    seen.set(u, (seen.get(u) || 0) + 1);
  }
  return [...seen.entries()].filter(([, n]) => n > 1).map(([u]) => u);
}
function dedupeLinks(text) {
  const seen = /* @__PURE__ */ new Set();
  return String(text || "").replace(URL_RE2, (raw) => {
    const u = cleanUrl(raw);
    if (seen.has(u)) return raw.slice(u.length);
    seen.add(u);
    return raw;
  }).split("\n").map((l) => l.replace(/[ \t]{2,}/g, " ").replace(/[ \t]+$/g, "")).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
var duplicateLinkCheck = {
  id: "text.duplicate-link",
  version: 1,
  title: "Each link once",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const dups = duplicateLinks(input.post.caption);
    if (!dups.length) return pass5();
    return { pass: false, measured: dups.join(" "), limit: "each URL once", reason: `The caption repeats ${dups.length > 1 ? "links" : "a link"}: ${dups.join(", ")}.`, blocker: "source-material" };
  },
  howToPass: "No URL appears more than once in the caption.",
  manualFix: "Delete the second copy of the link.",
  ladder: [
    { label: "Remove the repeated link in code", directives: [{ kind: "text", set: { dedupeLinks: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one link", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
  ]
};
function inlineBullets(text) {
  let n = 0;
  for (const line of String(text || "").split("\n")) {
    const at = line.indexOf("\u2022");
    if (at < 0) continue;
    const first = line.trimStart().startsWith("\u2022") ? 1 : 0;
    n += (line.match(/•/g) || []).length - first;
  }
  return n;
}
function bulletsOnLines(text) {
  return String(text || "").split("\n").map((line) => {
    const lead = line.trimStart().startsWith("\u2022");
    const parts = line.split("\u2022");
    const head = parts.shift() || "";
    if (!parts.length) return line;
    const out = lead ? [] : [head.replace(/[ \t]+$/g, "")];
    for (const p of parts) out.push(`\u2022 ${p.trim()}`);
    return out.filter((l, i) => i > 0 || l.trim()).join("\n");
  }).join("\n").trim();
}
var bulletsOnLinesCheck = {
  id: "text.bullets-on-lines",
  version: 1,
  title: "Each bullet on its own line",
  appliesTo: { kinds: ALL3 },
  run(input) {
    const n = inlineBullets(input.post.caption);
    if (!n) return pass5();
    return { pass: false, measured: n, limit: 0, reason: `${n} bullet${n === 1 ? "" : "s"} ("\u2022") run on inside a line instead of starting their own line.`, blocker: "source-material" };
  },
  howToPass: 'When the caption uses "\u2022" bullets, each bullet starts its own line.',
  manualFix: 'Put a line break before each "\u2022".',
  ladder: [
    { label: "Put each bullet on its own line in code", directives: [{ kind: "text", set: { bulletsOnLines: true } }], blocker: "source-material" },
    { label: "Rewrite the copy with one bullet per line", directives: [{ kind: "text", set: { rewrite: "channel-rules" } }], blocker: "missing-generator-option" },
    { label: "Write fresh copy from the brief", directives: [{ kind: "text", set: { rewrite: "brand-fresh" } }], blocker: "source-material" }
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
  var _a2, _b;
  const t = (_b = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming) == null ? void 0 : _b.durationSec;
  if (typeof t === "number" && Number.isFinite(t) && t > 0) return t;
  const ms = Number((input.post.aiMeta || {}).videoDurationMs);
  return Number.isFinite(ms) && ms > 0 ? ms / 1e3 : null;
}
function storedTags(post) {
  var _a2;
  const meta = post.aiMeta || {};
  const raw = (_a2 = post.tags) != null ? _a2 : Array.isArray(meta.youtubeTags) ? meta.youtubeTags : Array.isArray(meta.tags) ? meta.tags : null;
  if (!raw || !raw.length) return null;
  return raw.map((t) => String(t || "").trim()).filter(Boolean);
}
function chapterBlockFor(post, seconds) {
  const m = post.aiMeta || {};
  const script = typeof m.voiceoverScript === "string" && m.voiceoverScript.trim() ? m.voiceoverScript : voiceoverScriptOf(m);
  const lines = script ? youtubeChapterLines(script, seconds) : null;
  return (lines == null ? void 0 : lines.length) ? lines.join("\n") : "";
}
var youtubeDescriptionCheck = {
  id: "youtube.description-length",
  // v2 (PLAT-927 D1): unknown length is not measured (fails); the 10-tag minimum fails with no tags stored.
  version: 2,
  title: "Long-form YouTube description, chapters and tags",
  group: "Channel rules",
  appliesTo: { kinds: ["video"], channels: ["youtube"] },
  run(input) {
    if (!String(input.post.videoUrl || "").trim()) return pass5("No video.");
    if (socialPostIsShort(input.post)) return pass5("A Short (exempt).");
    const seconds = videoSecondsOf(input);
    if (seconds === null && input.stage === "draft") return { pass: true, notApplicable: true, reason: "Video length not known yet (checked at Approve)." };
    if (seconds === null) return { pass: true, skipped: true, missingFact: true, reason: "Not measured: the video length is unknown." };
    if (seconds < YOUTUBE_LONG_MIN_SECONDS) return pass5(`Under ${YOUTUBE_LONG_MIN_SECONDS} s.`);
    const words = descriptionWords(input.post.caption);
    const problems = [];
    if (words < YOUTUBE_DESCRIPTION_MIN_WORDS) problems.push(`the description is ${words} words, minimum ${YOUTUBE_DESCRIPTION_MIN_WORDS}`);
    if (!hasChapterLines(input.post.caption)) problems.push("the description has no chapter lines (3 or more timestamps from 0:00)");
    const tags = storedTags(input.post);
    if (tags && tags.length < YOUTUBE_LONG_MIN_TAGS || !tags && input.stage !== "draft") problems.push(`${tags ? tags.length : "no"} tags stored, minimum ${YOUTUBE_LONG_MIN_TAGS}`);
    if (!problems.length) return pass5();
    return {
      pass: false,
      measured: `${words} words${hasChapterLines(input.post.caption) ? ", chapters" : ", no chapters"}${tags ? `, ${tags.length} tags` : ""}`,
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
var SEO_PREFLIGHT_CHECKS = [
  hashtagCountCheck,
  hashtagBannedCheck,
  hashtagCompoundCheck,
  shortsHashtagCheck,
  brandNamedCheck,
  primaryKeywordCheck,
  internalJargonCheck,
  duplicateLinkCheck,
  bulletsOnLinesCheck,
  youtubeDescriptionCheck
];

// src/youtube-thumbnail.ts
var YOUTUBE_THUMBNAIL_MAX_BYTES = 2 * 1024 * 1024;
function mb(n) {
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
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
var YOUTUBE_THUMBNAIL_MIN_WIDTH = 1280;
function ladderPlan(step2, src) {
  const hd = { width: YOUTUBE_THUMBNAIL_MIN_WIDTH, height: 720 };
  if (step2 === 1) {
    const box = src ? { width: src.width, height: src.height } : { width: 3840, height: 2160 };
    return [85, 78].map((quality) => ({ box, fit: "inside", quality }));
  }
  if (step2 === 2) return [82, 75].map((quality) => ({ box: hd, fit: "cover", quality }));
  return [
    ...[65, 55, 45, 35].map((quality) => ({ box: hd, fit: "cover", quality })),
    ...[50, 35].map((quality) => ({ box: { width: 960, height: 540 }, fit: "cover", quality }))
  ];
}
async function remediateYouTubeThumbnail(input, step2, opts = {}) {
  var _a2, _b, _c;
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  const maxBytes = (_a2 = opts.maxBytes) != null ? _a2 : YOUTUBE_THUMBNAIL_MAX_BYTES;
  const sharp = opts.sharp === void 0 ? await loadSharp() : opts.sharp;
  if (!sharp) throw new Error("No image encoder (sharp) is available on this host to re-encode the thumbnail.");
  const src = imageSizeFromBytes(bytes);
  const source = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let best = null;
  for (const enc2 of ladderPlan(step2, src)) {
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
  const what = step2 === 1 ? "Re-encoded" : step2 === 2 ? "Resized and re-encoded" : "Aggressively re-encoded";
  const small = width < YOUTUBE_THUMBNAIL_MIN_WIDTH ? ` (under the ${YOUTUBE_THUMBNAIL_MIN_WIDTH} px width YouTube recommends)` : "";
  const note = `${what} the thumbnail: ${mb(bytes.byteLength)} to ${mb(out.byteLength)} JPEG, quality ${enc.quality}, ${width}x${height}${small}${fits ? "" : `, still over ${mb(maxBytes)}`}.`;
  return { bytes: new Uint8Array(out.buffer, out.byteOffset, out.byteLength), contentType: "image/jpeg", fits, width, height, note };
}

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
  for (let d2 = startDays; d2 < startDays + 60; d2++) {
    const next = t + d2 * 864e5;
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
function revoiceWordBand(d2, post, brand) {
  if (d2.set.wordBand !== "pace") return { min: SHORT_SCRIPT_WORDS.min, max: SHORT_SCRIPT_WORDS.max };
  const t = socialPostScriptWordTarget(post, brand);
  return { min: t.min, max: t.max, targetWps: t.targetWps, source: t.band.source };
}
function postPaceVerdict(input) {
  var _a2, _b, _c;
  const t = (_b = (_a2 = input.facts) == null ? void 0 : _a2.videoTiming) != null ? _b : stampedVideoTiming(input.post);
  if (!t) return null;
  return voicePaceVerdict({ words: t.words, spokenSec: (_c = t.voiceoverSec) != null ? _c : t.durationSec, hookWords: t.hookWords, hookSec: t.hookSec, bodyWords: t.bodyWords, bodySec: t.bodySec, spoken: t.spoken }, socialPostPaceBand(input.post, input.brand));
}
function revoiceRefusal(d2, post, brand, facts) {
  if (d2.kind !== "video" || d2.set.revoice !== "script-out-of-band") return null;
  if (d2.set.wordBand === "pace") {
    const v = postPaceVerdict({ post, brand, facts });
    if (v && v.miss === "slow" && !v.unmeasured) return null;
  }
  const words = postScriptWords(post);
  const band = revoiceWordBand(d2, post, brand);
  if (!words || words < band.min || words > band.max) return null;
  return {
    directive: d2,
    reason: `The script is ${words} words, inside ${band.min} to ${band.max}${band.source ? ` (the ${band.source} word target)` : ""}, so the words are not the problem: no rewrite and no new voice call.`,
    blocker: "source-material"
  };
}
function paceRetimeRefusal(d2, input) {
  if (d2.kind !== "video" || d2.set.paceMiss !== "fast") return null;
  const v = postPaceVerdict(input);
  if (!v || v.miss !== "slow") return null;
  return {
    directive: d2,
    reason: `The voice is too slow (${v.measured} words a second, under ${v.band.min}); re-timing with wider pauses would slow it more. The rewrite step writes the script to the band instead.`,
    blocker: "source-material"
  };
}
function socialDirectiveSupport(d2, hooks = {}, post, input) {
  var _a2;
  const s = d2.set;
  if (post) {
    const refused = revoiceRefusal(d2, post, input == null ? void 0 : input.brand, input == null ? void 0 : input.facts) || paceRetimeRefusal(d2, { post, brand: input == null ? void 0 : input.brand, facts: input == null ? void 0 : input.facts });
    if (refused) return refused;
  }
  if (d2.kind === "video" && (s.retime === "pauses" || s.retime === "slower") && s.regenerate !== "script" && hooks.renderVideo && ((_a2 = hooks.renderCapabilities) == null ? void 0 : _a2.retime) === false) {
    return nohook(d2, "voice re-time (this render cannot re-time a recorded voice)");
  }
  const need = (has, what) => has ? null : nohook(d2, what);
  if (d2.kind === "text" && (s.restoreWriterHook || s.viewerCopy)) return null;
  switch (d2.kind) {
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
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B;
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
  for (const d2 of directives) {
    const s = d2.set;
    if (d2.kind === "text") {
      if (s.restoreWriterHook) {
        const next = withWriterHook(post);
        if (next === null) {
          unsupported.push({ directive: d2, reason: "No usable writer hook is stored (ai_meta.post.hook is empty or a known filler line), or the caption already opens with it.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        applied.push("opening replaced with the writer's stored hook");
      } else if (s.viewerCopy) {
        const r = rewriteCatalogCopy(post.caption, postBrandCapabilities({ brand: input.brand, post }), kitViewerLinesOf(input));
        if (!r.replaced) {
          unsupported.push({ directive: d2, reason: r.missing.length ? `No viewer copy to use: ${r.missing.join("; ")}.` : "No copied catalog sentence in the caption to replace.", blocker: "source-material" });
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
            unsupported.push({ directive: d2, reason: "The post has no title and no caption sentence to take one from. Add a title.", blocker: "source-material" });
            continue;
          }
          post.title = derived;
          applied.push("title set from the caption's first sentence (caption unchanged)");
        }
      } else if (s.restoreBody) {
        const stored = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
        if (typeof stored !== "string") {
          unsupported.push({ directive: d2, reason: "The desk did not pass the stored body.", blocker: "channel-or-brand-rule" });
          continue;
        }
        post.caption = stored;
        applied.push("stored body put back");
      } else if (s.linkInBio) {
        const adapted = adaptFeedCopy(post.caption, "instagram", { linkUrl: post.linkUrl || null, env: input.env });
        if (adapted.text === post.caption || !adapted.changes.some((c) => /link/i.test(c))) {
          unsupported.push({ directive: d2, reason: "No link in the caption to move to the bio.", blocker: "source-material" });
          continue;
        }
        post.caption = adapted.text;
        applied.push('link moved to the bio ("Link in bio.")');
      } else if (s.stripHashtags || s.trimToChannelMax) {
        let next = post.caption;
        if (s.stripHashtags && ch2 === "google_business") next = stripHashtags(next);
        const max = (_b = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _b.captionMax;
        if (s.trimToChannelMax && max && next.length > max) next = truncateAtWord(next, max);
        if (next === post.caption) {
          unsupported.push({
            directive: d2,
            reason: `Nothing to strip or trim: ${((_c = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _c.label) || ch2} allows hashtags and the caption is within its limit.`,
            blocker: "channel-or-brand-rule"
          });
          continue;
        }
        const problem = socialCodeFixBodyProblem(ch2, post.caption, next);
        if (problem) {
          unsupported.push({ directive: d2, reason: problem, blocker: "channel-or-brand-rule" });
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
          unsupported.push({ directive: d2, reason: s.addChapters ? "No chapter lines could be made from the video script (no script, or the video is under 60 s)." : "Nothing to change in code for this rule.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        const lost = hashtagsIn(post.caption).some((t) => !hashtagsIn(next).some((n) => n.toLowerCase() === t.toLowerCase()));
        if (s.dropBannedPhraseSentences || lost) facts.sentenceDropApplied = true;
        applied.push(what);
      } else if (s.dedupeHashtags) {
        const next = dedupeHashtags(post.caption);
        if (next === post.caption) {
          unsupported.push({ directive: d2, reason: "No repeated hashtag to remove in code.", blocker: "source-material" });
          continue;
        }
        post.caption = next;
        applied.push("repeated hashtags removed (one block kept)");
      } else if (s.stripEmoji) {
        const before = post.caption;
        post.caption = stripEmoji(post.caption);
        if (post.title && findEmoji(post.title).length) post.title = stripEmoji(post.title);
        if (post.caption === before) {
          unsupported.push({ directive: d2, reason: "No emoji to strip in the caption.", blocker: "source-material" });
          continue;
        }
        facts.sentenceDropApplied = true;
        applied.push("emoji stripped");
      } else if (s.dropBannedWordSentences) {
        const words = ((_i = input.brand) == null ? void 0 : _i.bannedWords) || [];
        const has = (t) => findBannedWords(t, words).length > 0;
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
            unsupported.push({ directive: d2, reason: "Keyword research did not return a keyword (no writer key, or the model gave none).", blocker: "missing-generator-option" });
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
            unsupported.push({ directive: d2, reason: `The opening could not be rewritten to carry the keyword ("${kw.primaryKeyword}").`, blocker: "source-material" });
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
          unsupported.push({ directive: d2, reason: rewritten.unsupported, blocker: (_q = rewritten.blocker) != null ? _q : "missing-generator-option" });
          continue;
        }
        merge(rewritten);
        applied.push("copy regenerated");
      } else unsupported.push(nohook(d2, "copy rewrite (Write with limits)"));
    } else if (d2.kind === "link") {
      const link = String(post.linkUrl || "").trim();
      if (s.fromCaption) {
        const found = String(post.caption || "").match(/https?:\/\/[^\s<>"']+/g) || [];
        const https = found.find((u) => /^https:\/\//i.test(u));
        if (!found.length || !https && !/^https:\/\//i.test(link)) {
          unsupported.push({ directive: d2, reason: found.length ? "The caption link is not https, so it cannot be the button link." : "No link in the caption to move to the button.", blocker: "source-material" });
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
          unsupported.push({ directive: d2, reason: "No brand home page is set for this desk.", blocker: "missing-asset" });
          continue;
        }
        target = input.brand.homeUrl;
      }
      if (s.addUtm && target) {
        target = withSocialUtm(target, { channel: ch2, campaign: ((_s = input.brand) == null ? void 0 : _s.utmCampaign) || "staff", content: post.id });
      }
      post.linkUrl = target;
      applied.push("link tagged");
    } else if (d2.kind === "schedule") {
      const tz = ((_t = input.brand) == null ? void 0 : _t.timeZone) || "America/New_York";
      if (s.clear) {
        post.scheduledAt = null;
        applied.push("time cleared");
      } else {
        const at = nextFreeDay(post, input.siblings || [], s.shift === "next-free-week" ? 7 : 1, tz, opts.now);
        if (!at) unsupported.push({ directive: d2, reason: "No free day for this channel in the next 60 days.", blocker: "channel-or-brand-rule" });
        else {
          post.scheduledAt = at;
          applied.push(`moved to ${at.slice(0, 10)}`);
        }
      }
    } else if (d2.kind === "post") {
      if (s.format === "channel-default") {
        if (hooks.conformFormat) {
          const r = await hooks.conformFormat(post);
          if (r && "unsupported" in r && typeof r.unsupported === "string") {
            unsupported.push({ directive: d2, reason: r.unsupported, blocker: (_u = r.blocker) != null ? _u : "missing-asset" });
            continue;
          }
          merge(r);
          applied.push("format converted");
        } else {
          const fmt = (_w = (_v = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _v.formats) == null ? void 0 : _w[0];
          if ((_y = (_x = SOCIAL_CHANNEL_RULES[ch2]) == null ? void 0 : _x.formats) == null ? void 0 : _y.includes(post.format)) {
            unsupported.push({ directive: d2, reason: `The post is already in a format ${SOCIAL_CHANNEL_RULES[ch2].label} takes, so a format change cannot fix it.`, blocker: "channel-or-brand-rule" });
            continue;
          }
          const misfit = fmt && fmt !== post.format ? formatMediaMisfit(post, fmt) : "";
          if (misfit) unsupported.push({ directive: d2, reason: misfit, blocker: "missing-asset" });
          else if (fmt && fmt !== post.format) {
            post.format = fmt;
            applied.push(`format converted to ${fmt}`);
          } else unsupported.push({ directive: d2, reason: "The post is already in the channel default format.", blocker: "channel-or-brand-rule" });
        }
      } else if (s.systemFix) {
        unsupported.push({ directive: d2, reason: "All automatic fixes are used: a system-fix card is filed for this check (the fix goes into the generator or the check) and the post reruns through the pipeline after it ships. Nothing is held for a person.", blocker: "source-material" });
      } else if (hooks.retarget) merge(await hooks.retarget(post, String(s.retarget || s.hold || "")));
      else unsupported.push({ directive: d2, reason: "This desk has no retarget hook to move the post to another channel (a channel or brand rule).", blocker: "channel-or-brand-rule" });
    } else if (d2.kind === "video") {
      if (s.promote || s.reupload) {
        if (hooks.promoteMedia) merge(await hooks.promoteMedia(post, s.reupload ? "reupload" : "approved"));
        else unsupported.push(nohook(d2, s.reupload ? "media re-upload" : "move-to-approved-path"));
      } else if (s.uniqueFile) {
        if (hooks.copyVideo) merge(await hooks.copyVideo(post));
        else unsupported.push(nohook(d2, "copy-video-to-its-own-file"));
      } else {
        const refused = revoiceRefusal(d2, post, input.brand, input.facts) || paceRetimeRefusal(d2, { post, brand: input.brand, facts: input.facts });
        if (refused) {
          unsupported.push(refused);
          continue;
        }
        if ((s.retime === "pauses" || s.retime === "slower") && s.regenerate !== "script" && hooks.renderVideo && ((_z = hooks.renderCapabilities) == null ? void 0 : _z.retime) === false) {
          unsupported.push(nohook(d2, "voice re-time (this render cannot re-time a recorded voice)"));
          continue;
        }
        Object.assign(videoSet, s);
        videoDirs.push(d2);
      }
    } else if (d2.kind === "image") {
      if (s.source === "gallery") {
        if (hooks.pickGalleryImage) merge(await hooks.pickGalleryImage(post, { exactSize: s.exactSize === true, avoid: typeof s.avoid === "string" ? s.avoid : void 0 }));
        else unsupported.push(nohook(d2, "gallery pick"));
      } else if (s.source === "generate") {
        if (hooks.generateImage) merge(await hooks.generateImage(post, { exactSize: s.exactSize === true, addCaption: s.addCaption === true }));
        else unsupported.push({ directive: d2, reason: "Generating a new image is off for this desk.", blocker: "missing-generator-option" });
      } else if (s.addCaption) {
        if (s.refit && hooks.refitImage) merge(await hooks.refitImage(post, "canvas"));
        if (hooks.addCaption) merge(await hooks.addCaption(post, { refit: s.refit === "canvas" }));
        else unsupported.push(nohook(d2, "Add caption"));
      } else if (s.refit) {
        if (hooks.refitImage) merge(await hooks.refitImage(post, s.refit === "framed" ? "framed" : "canvas"));
        else unsupported.push(nohook(d2, "Refit to platform canvas"));
      } else if (s.drop === "unconfirmed") {
        unsupported.push({ directive: d2, reason: "A person confirms the suggested image or picks one from the gallery (Confirm or Gallery on the post).", blocker: "missing-asset" });
      } else unsupported.push(nohook(d2, `image ${JSON.stringify(s)}`));
    } else if (d2.kind === "publish") {
      if (s.hold) {
        unsupported.push({ directive: d2, reason: "Held as Not verified (sending again could post twice); a system-fix card is filed for the read-back and the post reruns after the fix ships.", blocker: "account-or-connection" });
      } else if (hooks.readBackPublish) {
        const patch = await hooks.readBackPublish(post, s.readBack === "channel-search" ? "channel-search" : "platform");
        merge(patch);
        const proof = (_A = patch == null ? void 0 : patch.aiMeta) == null ? void 0 : _A.publishProof;
        if (proof) facts.publishProof = proof;
        applied.push(s.readBack === "channel-search" ? "searched the channel for the post" : "read the post back from the platform");
      } else unsupported.push(nohook(d2, s.readBack === "channel-search" ? "channel search" : "publish read-back"));
    } else if (d2.kind === "thumbnail") {
      const step2 = [1, 2, 3].includes(Number(s.step)) ? Number(s.step) : null;
      const thumbUrl = typeof ((_B = post.aiMeta) == null ? void 0 : _B.thumbnailUrl) === "string" ? String(post.aiMeta.thumbnailUrl) : "";
      if (hooks.fixThumbnail) {
        merge(
          await hooks.fixThumbnail(post, {
            step: step2 != null ? step2 : void 0,
            quality: typeof s.quality === "number" ? s.quality : void 0,
            resize: typeof s.resize === "string" ? s.resize : void 0,
            source: typeof s.source === "string" ? s.source : void 0,
            aggressive: s.aggressive === true
          })
        );
        applied.push(`thumbnail fixed by the desk (step ${step2 != null ? step2 : "?"})`);
      } else if (!hooks.storeThumbnail || !step2) {
        unsupported.push(nohook(d2, "thumbnail store (storeThumbnail) for the recompress / resize ladder"));
      } else if (!thumbUrl) {
        unsupported.push({ directive: d2, reason: "The post has no thumbnail URL to re-encode.", blocker: "missing-asset" });
      } else {
        const src = hooks.loadThumbnail ? await hooks.loadThumbnail(post, thumbUrl) : await fetchThumbnail(thumbUrl);
        let out;
        try {
          out = await remediateYouTubeThumbnail(src, step2, { sharp: hooks.thumbnailEncoder });
        } catch (err) {
          unsupported.push({ directive: d2, reason: err instanceof Error ? err.message : "Thumbnail re-encode failed.", blocker: "missing-generator-option" });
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
      for (const d2 of videoDirs) unsupported.push(nohook(d2, "Make video"));
    } else {
      const motion = {};
      if (typeof videoSet.supersample === "number") motion.supersample = videoSet.supersample;
      if (videoSet.kenBurns === "off") motion.mode = "gentle";
      if (videoSet.motion === "static") motion.mode = "static";
      const scriptMode = String(videoSet.script || "");
      const modes = ["lengthen", "more-scenes", "fresh-angle", "pauses"];
      const mode = modes.find((m) => m === scriptMode);
      const paceDir = videoDirs.find((d2) => d2.set.wordBand === "pace" && d2.set.regenerate === "script");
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

// src/video-shake-policy.ts
var VIDEO_SHAKE_MAX_PX = 0.5;
function videoShakeMessage(shake) {
  return `Video looks shaky (frame jitter ${shake.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX}). Generate the video again.`;
}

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
function captionTitleLine(caption) {
  return caption.split("\n").map((l) => l.trim()).find(Boolean) || "";
}
var _a;
var YOUTUBE_PLATFORM_TITLE_MAX = (_a = SOCIAL_CHANNEL_RULES.youtube.titleMax) != null ? _a : 100;

// src/render-version.ts
var SOCIAL_VIDEO_RENDER_VERSION = 3;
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

// src/preflight/source-types.ts
var RENDER_SOURCES = ["render", "platform-render"];
var AF_RENDER_SOURCES = ["render", "platform-render"];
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

// src/preflight/af-video-checks.ts
var pass6 = (reason = "OK") => ({ pass: true, reason });
var skip5 = (reason) => ({ pass: true, skipped: true, reason });
var na3 = (reason) => ({ pass: true, notApplicable: true, reason });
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
  if (r.ok) return pass6(r.message);
  return { pass: false, measured, limit, reason: r.message, blocker: "source-material" };
}
function scoped(input, run) {
  const out = afVideoStandardScope(input);
  if (out) return na3(out);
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
    const w = (_b = num(meta.videoWidth)) != null ? _b : num(file == null ? void 0 : file.width);
    const h = (_c = num(meta.videoHeight)) != null ? _c : num(file == null ? void 0 : file.height);
    if (w == null || h == null) return skip5("Rendered size not stamped and the file could not be measured.");
    const r = checkOutputResolution({ width: w, height: h }, { vertical: true });
    if (!r.ok && ((_d = input.env) == null ? void 0 : _d.SOCIAL_AF_RESOLUTION_GATE) !== "hold") return na3(`${r.message} (waived: SOCIAL_AF_RESOLUTION_GATE is not "hold").`);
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
    if (typeof meta.videoCaptionsBurned !== "boolean") return skip5("Burned captions not stamped.");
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
    if (!s || typeof s !== "object") return skip5("Feature summary not stamped.");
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
    if (!Array.isArray(meta.videoCrops)) return skip5("Crops not stamped.");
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
    if (!meta.videoStreamDurations && file && !file.hasAudio) return na3("The file has no audio stream (nothing to sync).");
    const d2 = (_b = meta.videoStreamDurations) != null ? _b : file && file.videoStreamSec != null && file.audioStreamSec != null ? { v: file.videoStreamSec, a: file.audioStreamSec } : void 0;
    if (!d2 || typeof d2 !== "object") return skip5("Stream durations not stamped and not measurable from the file.");
    const r = checkAvSync({ v: num(d2.v), a: num(d2.a) });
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
function createdBeforeSpecCutoff(createdAt) {
  const t = Date.parse(String(createdAt || ""));
  return Number.isFinite(t) && t < Date.parse(SOCIAL_SPEC_CUTOFF);
}
function newPostRuleScope(post) {
  if (PAST_APPROVE.includes(String(post.status || "").toLowerCase())) return "Not applicable: already scheduled or published (this rule applies to new posts only).";
  if (createdBeforeSpecCutoff(post.createdAt)) return `Not applicable: legacy post (created before ${SOCIAL_SPEC_CUTOFF_LABEL}); this rule applies to posts created from then on.`;
  return null;
}

// src/preflight/spec-checks.ts
var ALL4 = ["post-text", "image", "video"];
var pass7 = (reason = "OK") => ({ pass: true, reason });
var na4 = (reason) => ({ pass: true, notApplicable: true, reason });
var notMeasured = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
var URL_RE3 = /https?:\/\/[^\s<>"']+/g;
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
  appliesTo: { kinds: ALL4, channels: ["linkedin"] },
  run(input) {
    const scope = newPostRuleScope(input.post);
    if (scope) return na4(scope);
    const n = String(input.post.caption || "").length;
    if (n <= LINKEDIN_MAX) return pass7(`${n} characters; the limit is ${LINKEDIN_MAX}.`);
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
    if (scope) return na4(scope);
    if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na4("No image on this post.");
    const preset = creativePresetFor({ channel: "linkedin", format: input.post.format || "feed", kind: "image", linkUrl: input.post.linkUrl || null, env: input.env });
    if (!preset) return na4("No LinkedIn image preset for this format.");
    const size = firstImageSize(input);
    if (!size) return notMeasured(MISSING_SIZE);
    const ok = [{ width: preset.width, height: preset.height }, ...preset.accept || []].some((s) => s.width === size.width && s.height === size.height);
    if (ok) return pass7(`${size.width}x${size.height}.`);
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
  appliesTo: { kinds: ALL4, channels: ["instagram"] },
  run(input) {
    const scope = newPostRuleScope(input.post);
    if (scope) return na4(scope);
    const urls = String(input.post.caption || "").match(URL_RE3) || [];
    if (!urls.length) return pass7("No link in the caption.");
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
    if (scope) return na4(scope);
    if (String(input.post.format || "feed") === "story") return na4("A story, not a feed image.");
    if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na4("No image on this post.");
    const preset = creativePresetFor({ channel: "instagram", format: input.post.format || "feed", kind: "image", env: input.env });
    const max = (_b = preset == null ? void 0 : preset.caps.maxWidth) != null ? _b : 1440;
    const size = firstImageSize(input);
    if (!size) return notMeasured(MISSING_SIZE);
    if (size.width <= max) return pass7(`${size.width} px wide; the limit is ${max}.`);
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
    if (scope) return na4(scope);
    if (!gbp4x3Enabled(input.env)) return na4("4:3 is off for this deploy (SOCIAL_GBP_4X3=0); the 1:1 photo rule applies.");
    if (!((_a2 = input.post.imageUrls) == null ? void 0 : _a2.some((u) => String(u || "").trim()))) return na4("No image on this post.");
    const size = firstImageSize(input);
    if (!size) return notMeasured(MISSING_SIZE);
    const ratio = size.width / size.height;
    if (Math.abs(ratio - 4 / 3) <= 0.01) return pass7(`${size.width}x${size.height} (4:3).`);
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
  appliesTo: { kinds: ALL4, channels: ["google_business"] },
  run(input) {
    const scope = newPostRuleScope(input.post);
    if (scope) return na4(scope);
    if (input.stage === "draft") return na4("Checked at Approve (the button link is set with the post).");
    const inline = String(input.post.caption || "").match(URL_RE3) || [];
    const button = String(input.post.linkUrl || "").trim();
    if (inline.length) {
      return { pass: false, measured: inline.length, limit: 0, reason: `The Google Business caption has a link (${String(inline[0]).slice(0, 60)}); the link goes on the post's Learn more button.`, blocker: "channel-or-brand-rule" };
    }
    if (!/^https:\/\//i.test(button)) {
      return { pass: false, measured: button ? "not https" : "none", limit: "https button link", reason: "The Google Business post has no https link for its Learn more button.", blocker: "missing-asset" };
    }
    return pass7("The link is on the Learn more button.");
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
    if (scope) return na4(scope);
    const format = String(input.post.format || "");
    if (format === "short" || format === "reel") return na4("A Short takes no custom thumbnail.");
    const thumb = typeof ((_a2 = input.post.aiMeta) == null ? void 0 : _a2.thumbnailUrl) === "string" ? String(input.post.aiMeta.thumbnailUrl).trim() : "";
    if (/^https:\/\//i.test(thumb)) return pass7("A thumbnail is attached.");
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
var pass8 = (reason = "OK") => ({ pass: true, reason });
var na5 = (reason) => ({ pass: true, notApplicable: true, reason });
var missing2 = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
var pos2 = (v) => typeof v === "number" && Number.isFinite(v) && v > 0;
function socialVoicePresence(input) {
  var _a2, _b, _c;
  const meta = input.post.aiMeta || {};
  const file = (_a2 = input.facts) == null ? void 0 : _a2.videoFile;
  if (file && file.hasAudio === false) return { present: false, reason: `The video file has no audio stream (measured with ${file.tool}): there is no voiceover.` };
  const streams = meta.videoStreamDurations;
  if (streams && typeof streams === "object" && "a" in streams && !pos2(streams.a)) return { present: false, reason: "The render stamp records no audio stream on the video: there is no voiceover." };
  const heard = (_b = input.facts) == null ? void 0 : _b.voicePace;
  if (heard && pos2(heard.words)) return { present: true, by: `transcription heard ${heard.words} words` };
  const t = (_c = input.facts) == null ? void 0 : _c.videoTiming;
  if (t && pos2(t.voiceoverSec)) return { present: true, by: `voiceover measured at ${Number(t.voiceoverSec).toFixed(1)}s` };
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
    if (!String(input.post.videoUrl || "").trim()) return na5("No video.");
    const v = socialVoicePresence(input);
    if (v.present === true) return pass8(`Voiceover present (${v.by}).`);
    if (v.present === null) return missing2(v.reason);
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
  const ch2 = chan(post.channel);
  return queued.filter((q) => q.id !== post.id && chan(q.channel) === ch2 && DUPLICATE_CAPTION_STATUSES.includes(String(q.status || "scheduled").toLowerCase()) && normalizeQueuedCaption(q.caption) === mine).map((q) => q.id);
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
var ALL5 = ["post-text", "image", "video"];
var MEDIA = ["image", "video"];
var pass9 = (reason = "OK") => ({ pass: true, reason });
var skip6 = (reason) => ({ pass: true, skipped: true, reason });
var na6 = (reason) => ({ pass: true, notApplicable: true, reason });
function channelOf3(post) {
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
  const ch2 = channelOf3(post);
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
    channel: channelOf3(post),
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
  appliesTo: { kinds: ALL5 },
  run(input) {
    const stage = input.stage === "draft" ? "draft" : "publish";
    const flags = prePublishCheck(asSocialPost(input.post), { stage }).flags.filter(
      (f) => f.message !== "YouTube title is over 70 characters." && !/is not a public https URL/.test(f.message)
    );
    if (!flags.length) return pass9();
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
  appliesTo: { kinds: ALL5, channels: ["youtube"] },
  run(input) {
    const title = youtubeTitleOf(input);
    if (!title) return { pass: false, measured: 0, limit: YOUTUBE_TITLE_MAX, reason: "YouTube needs a title.", blocker: "source-material" };
    if (title.length <= YOUTUBE_TITLE_MAX) return pass9();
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
  appliesTo: { kinds: ALL5 },
  run(input) {
    var _a2;
    const link = String(input.post.linkUrl || "").trim();
    if (!link) return pass9("No link.");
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
    return pass9();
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
  appliesTo: { kinds: ALL5 },
  run(input) {
    var _a2;
    if (((_a2 = input.brand) == null ? void 0 : _a2.marketingBan) !== "pavilion") return pass9("No ban list for this brand.");
    const p = input.post;
    const meta = p.aiMeta || {};
    const hay = [p.caption, p.title, p.linkUrl, ...p.imageUrls || [], p.videoUrl, meta.imageSourceUrl, meta.overlayText].filter(Boolean).join("\n");
    const hits = findBannedPavilionMarketingTerms(String(hay));
    if (!hits.length) return pass9();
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
  appliesTo: { kinds: ALL5 },
  run(input) {
    var _a2;
    const allowed = (_a2 = input.brand) == null ? void 0 : _a2.allowedChannels;
    if (!(allowed == null ? void 0 : allowed.length)) return pass9("Every channel allowed.");
    const ch2 = channelOf3(input.post);
    const ok = allowed.some((a) => (socialChannelOf(a) || a.toLowerCase()) === ch2);
    if (ok) return pass9();
    return { pass: false, measured: ch2, limit: allowed.join(", "), reason: `This brand does not post to ${ch2}.`, blocker: "channel-or-brand-rule" };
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
  appliesTo: { kinds: ALL5 },
  run(input) {
    var _a2;
    const at = input.post.scheduledAt;
    if (!at) return pass9("Not scheduled yet.");
    const tz = ((_a2 = input.brand) == null ? void 0 : _a2.timeZone) || "America/New_York";
    const day = dayIn(at, tz);
    const ch2 = channelOf3(input.post);
    const fmt = String(input.post.format || "");
    const clash = (input.siblings || []).filter(
      (s) => Boolean(socialChannelDayClash([s], { id: input.post.id, channel: ch2, scheduledAt: at }, { timeZone: tz }))
    );
    if (!clash.length) return pass9();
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
    if (!urls.length) return pass9("No media.");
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
    return pass9();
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
    if (!urls.length) return pass9("No media.");
    const status = (_a2 = input.facts) == null ? void 0 : _a2.mediaStatus;
    if (!status) return skip6("Media not fetched.");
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
    return measured ? pass9() : __spreadProps(__spreadValues({}, skip6("Media could not be reached (network); re-checked before send.")), { missingFact: true });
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
    if (input.stage === "draft") return na6("Media is added after the draft.");
    if (hasMedia(input.post)) return pass9();
    if (socialDeclaredMediaKind(input.post, input.brand) !== "image") return pass9("Text-only is allowed here.");
    const ch2 = channelOf3(input.post);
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
  appliesTo: { kinds: ALL5 },
  run(input) {
    if (input.stage === "draft") return na6("Media is added after the draft.");
    const declared = socialDeclaredMediaKind(input.post, input.brand);
    const carried = String(input.post.videoUrl || "").trim() ? "video" : (input.post.imageUrls || []).some((u) => String(u || "").trim()) ? "image" : "post-text";
    if (declared === "post-text" || declared === carried) return pass9();
    if (declared === "image" && carried === "video") return pass9();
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
    if (!url) return pass9("No video.");
    const ch2 = channelOf3(input.post);
    const twins = (input.siblings || []).filter(
      (s) => s.id !== input.post.id && s.status !== "cancelled" && (socialChannelOf(s.channel) || s.channel) === ch2 && String(s.videoUrl || "").trim() === url
    );
    if (!twins.length) return pass9();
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
    if (!input.post.videoUrl) return pass9("No video.");
    const s = (_a2 = input.facts) == null ? void 0 : _a2.videoShake;
    if (!s || !Number.isFinite(s.score)) return skip6("Shake not measured (no ffmpeg or the file could not be read).");
    if (s.score <= VIDEO_SHAKE_MAX_PX) return pass9();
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
    if (!socialVideoRenderOutdated({ videoUrl: input.post.videoUrl, aiMeta: input.post.aiMeta }, input.env)) return pass9();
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
    if (!errs) return skip6("Media size not measured.");
    if (!errs.length) return pass9();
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
    if ((bytes === null || bytes === void 0) && !String(((_b = input.post.aiMeta) == null ? void 0 : _b.thumbnailUrl) || "").trim()) return na6("No custom thumbnail on this post.");
    if (bytes === null || bytes === void 0) return skip6("The thumbnail size could not be read.");
    if (bytes <= YOUTUBE_THUMBNAIL_MAX_BYTES) return pass9();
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
  appliesTo: { kinds: ALL5 },
  run(input) {
    const b = input.brand;
    const key = String((b == null ? void 0 : b.brandKey) || "").toLowerCase();
    if (!key || !FLEET_BRAND_FIT[key]) return pass9("No brand-fit rules for this desk.");
    const hits = findOffBrandTerms(readerText2(input.post), { brandKey: key, ownTerms: b == null ? void 0 : b.brandOwnTerms, otherBrands: b == null ? void 0 : b.brandOtherBrands });
    if (!hits.length) return pass9();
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
    if (!isTextImagePost(input.post)) return pass9("Not an image post.");
    const p = (_a2 = input.facts) == null ? void 0 : _a2.instagramFraming;
    if (p === null || p === void 0) return skip6("Framing not measured.");
    if (!p) return pass9();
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
  appliesTo: { kinds: ALL5 },
  run(input) {
    var _a2;
    const proof = (_a2 = input.facts) == null ? void 0 : _a2.publishProof;
    if (!proof) return na6("Not published yet.");
    if (proof.ok) return pass9();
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
  appliesTo: { kinds: ALL5 },
  run(input) {
    var _a2;
    const guard = (_a2 = input.facts) == null ? void 0 : _a2.republishGuard;
    if (!guard) return na6("Not a republish.");
    if (guard.ok) return pass9();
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
var codeFixKeepsBodyCheck = {
  id: "post.code-fix-keeps-body",
  version: 1,
  title: "A code fix keeps the post's body",
  appliesTo: { kinds: ALL5 },
  run(input) {
    var _a2, _b;
    const before = (_a2 = input.facts) == null ? void 0 : _a2.storedBody;
    if (typeof before !== "string") return na6("No stored body given (not a code fix).");
    const problem = socialCodeFixBodyProblem(String(input.post.channel || ""), before, String(input.post.caption || ""), {
      allowSentenceDrops: ((_b = input.facts) == null ? void 0 : _b.sentenceDropApplied) === true
    });
    if (!problem) return pass9();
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

// src/lane-reuse.ts
var LANE_REUSE_RULES = {
  facebook: { kinds: ["short"], mode: "video" },
  linkedin: { kinds: ["short"], mode: "video" },
  google_business: { kinds: ["short"], mode: "cover" },
  tiktok: { kinds: ["video"], mode: "video", long: true }
};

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
function monthOf(at, timeZone) {
  if (!at) return "";
  const t = at instanceof Date ? at.getTime() : Date.parse(String(at));
  if (!Number.isFinite(t)) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit" }).format(new Date(t)).slice(0, 7);
}
var RECYCLE_MIN_DAYS = 90;
var DAY_MS = 24 * 3600 * 1e3;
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
function dayOf2(ms) {
  return Number.isFinite(ms) ? new Date(ms).toISOString().slice(0, 10) : "unknown date";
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
    const atMs = runAtMs(p);
    const sameMonth = Boolean(month) && monthOf(Number.isFinite(atMs) ? new Date(atMs) : null, tz) === month;
    const sameAsset = Boolean(asset) && socialAssetKey(p) === asset;
    const sameCopy = Boolean(content) && socialContentHash(p.caption) === content;
    const sameIdea = Boolean(idea) && socialIdeaKey(p) === idea;
    if (video && (isVideoPost2(p) || sameAsset)) {
      const when = `on ${dayOf2(atMs)}`;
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
    if (!video && (sameAsset || sameCopy) && Number.isFinite(atMs) && Number.isFinite(candMs)) {
      const days = Math.abs(candMs - atMs) / DAY_MS;
      if (days < minDays) {
        const what = sameAsset ? `the same ${asset.split(":")[0]}` : "the same copy";
        return { repeat: true, kind: sameAsset ? "asset" : "content", otherId: p.id, reason: `${what} ran on ${p.channel} ${Math.floor(days)} days away (${dayOf2(atMs)}, ${p.id}); image+text comes back on a platform only after ${minDays} days` };
      }
    }
  }
  return { repeat: false };
}
function assetOriginOf(p) {
  const m = p.aiMeta || {};
  const from = typeof m.recycledFrom === "string" && m.recycledFrom ? m.recycledFrom : "";
  if (m.assetOrigin === "recycled" || from) return __spreadValues({ assetOrigin: "recycled" }, from ? { recycledFrom: from } : {});
  return { assetOrigin: "unique" };
}
function assetOriginCounts(posts, month, timeZone = "America/New_York") {
  const out = { short: { unique: 0, recycled: 0 }, image: { unique: 0, recycled: 0 }, long: { unique: 0, recycled: 0 } };
  const seen = /* @__PURE__ */ new Set();
  for (const p of posts) {
    if (["cancelled", "canceled", "deleted", "archived", "rejected"].includes(String(p.status || ""))) continue;
    const t = Date.parse(String(isoOf(p.scheduledAt) || isoOf(p.publishedAt) || ""));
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
var FEED_MASTER_META = ["topic", "source", "generation", ...IMAGE_PROVENANCE_META, "imageOverlay", "mediaUse", "proofAsset", "contract", "staffFormat", "post", "model", "creatorPeak"];
function isoOf(v) {
  if (!v) return null;
  return v instanceof Date ? v.toISOString() : String(v);
}

// src/channel-spec.ts
var CHANNEL_SPEC_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
var CHANNEL_SPEC_SHORT_PACE = {
  scriptWords: __spreadValues({}, SHORT_SCRIPT_WORDS),
  targetSeconds: __spreadValues({}, SHORT_TARGET_SECONDS),
  minSeconds: SHORT_MIN_SECONDS,
  // PLAT-876 S2: the short-form band's ceiling (no flat 2.8); the post's own band is in paceBands.
  maxWordsPerSecond: PACE_FORMAT_BANDS.short.max,
  minSceneSeconds: SHORT_MIN_SCENE_SECONDS,
  speed: 1,
  paceBands: { short: __spreadValues({}, PACE_FORMAT_BANDS.short), long: __spreadValues({}, PACE_FORMAT_BANDS.long), content: PACE_CONTENT_BANDS, hookMaxWps: PACE_HOOK_MAX_WPS, hookSeconds: PACE_HOOK_SECONDS }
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
  const d2 = g(size.width, size.height);
  const w = size.width / d2;
  const h = size.height / d2;
  return w > 50 || h > 50 ? `${(size.width / size.height).toFixed(2)}:1` : `${w}:${h}`;
}
function resolveChannelSpec(brand, input) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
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
      brandPalette: [...brand.palette || []],
      screenshotMinFeedTextPx: SCREENSHOT_MIN_FEED_TEXT_PX,
      screenshotInFrame: true,
      demoScreenshots: { names: [...((_j = brand.demoScreenshots) == null ? void 0 : _j.names) || []], domains: [...((_k = brand.demoScreenshots) == null ? void 0 : _k.domains) || []] },
      noBannedNames: true,
      noPeople: true,
      allowedPeople: [...brand.allowedPeople || []],
      ownVideoFile: true,
      maxShakePx: VIDEO_SHAKE_MAX_PX,
      afVideoStandard: true
    },
    text: {
      maxChars: channel === "youtube" ? (_l = rule == null ? void 0 : rule.captionMax) != null ? _l : 5e3 : feed.maxChars,
      titleMax: channel === "youtube" ? (_m = rule == null ? void 0 : rule.titleMax) != null ? _m : 70 : null,
      titleRequired: channel === "youtube",
      descriptionRequired: channel === "youtube",
      maxHashtags,
      hashtagsOnce: true,
      oneHashtagBlock: true,
      emoji: !noEmoji.includes(channel),
      link: feed.link,
      utmRequired: Boolean(brand.requireUtm),
      bannedWords: [...brand.bannedWords || []],
      customerLanguage: { noCannedHook: true, openingSubstance: true, noCatalogCopy: true, openingStatement: true, noBrokenCopy: true },
      brandWords: (brand.wordRules || []).map((r) => ({ word: r.word, maxPerPost: 1, maxShare: r.maxShare, prompt: r.prompt, avoid: [...r.avoid || []] })),
      marketingBan: (_n = brand.marketingBan) != null ? _n : null,
      brandKey: (_o = brand.brandKey) != null ? _o : null,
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
    voice: { voiceIds: [CHANNEL_SPEC_VOICE_ID, ...(brand.voiceIds || []).filter((v) => v && v !== CHANNEL_SPEC_VOICE_ID)], renderVersion: SOCIAL_VIDEO_RENDER_VERSION, shortPace: CHANNEL_SPEC_SHORT_PACE, voiceoverRequired: true },
    repetition: {
      avoidIdeas,
      avoidAssets,
      ideaWindow: "month",
      videoAllTime: true,
      recycleMinDays: RECYCLE_MIN_DAYS,
      onePerChannelPerDay: true,
      timeZone: brand.timeZone || "America/New_York",
      noQueuedDuplicateCaption: true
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

// src/client-networks.ts
var CFJC_IDS = /* @__PURE__ */ new Set([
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
  if (CFJC_IDS.has(key)) return true;
  return key.includes("cashforjunk") || key.includes("cash-for-junk");
}
function isFcwWorkspace(workspaceId) {
  const key = workspaceId.replace(/^www\./i, "").toLowerCase();
  if (FCW_IDS.has(key)) return true;
  return key.includes("flooringclearance") || key.includes("flooring-clearance");
}

// src/ai/topics.ts
function isoWeekKey(now = /* @__PURE__ */ new Date()) {
  const d2 = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const day = d2.getUTCDay() || 7;
  d2.setUTCDate(d2.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d2.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d2.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return `${d2.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

// src/ai/calendar.ts
var MAX_CALENDAR_POSTS = 24;
var SHORT_VIDEO_REPURPOSE_NETWORKS = ["youtube", "tiktok", "instagram"];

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
  var _a2, _b;
  const now = (_a2 = opts == null ? void 0 : opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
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
  var _a2, _b, _c;
  const now = (_a2 = opts == null ? void 0 : opts.now) != null ? _a2 : /* @__PURE__ */ new Date();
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
    return slot.channels.every((ch3) => {
      if (ch3 === "instagram") {
        return posts.some((p) => {
          if (!OCCUPIES.has(String(p.status || "draft"))) return false;
          if (!postCoversChannel(p, "instagram")) return false;
          return postDayKey(p) === slot.dayKey;
        });
      }
      return covering.some((p) => postCoversChannel(p, ch3));
    });
  }
  const ch2 = slot.channels[0];
  if (!ch2) return false;
  return posts.some((p) => {
    if (!OCCUPIES.has(String(p.status || "draft"))) return false;
    if (!kindMatchesPost(slot.kind, p.format)) return false;
    if (!postCoversChannel(p, ch2)) return false;
    return postDayKey(p) === slot.dayKey;
  });
}
function weeklyTargetMet(required, posts) {
  var _a2, _b;
  const need = /* @__PURE__ */ new Map();
  for (const s of required) {
    if (s.pack) continue;
    const key = `${s.channels[0]}|${s.kind}|${s.week}`;
    need.set(key, ((_a2 = need.get(key)) != null ? _a2 : 0) + 1);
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
    var _a3, _b2;
    if (slot.pack) return false;
    const key = `${slot.channels[0]}|${slot.kind}|${slot.week}`;
    return ((_a3 = have.get(key)) != null ? _a3 : 0) >= ((_b2 = need.get(key)) != null ? _b2 : Infinity);
  };
}
function channelDayTaken(posts) {
  const rows = posts.map((p, i) => {
    var _a2;
    return {
      id: p.id || `#${i}`,
      channel: (Array.isArray(p.networks) && p.networks.length ? p.networks.map(String) : [p.channel]).join("+"),
      status: String(p.status || "draft"),
      scheduledAt: (_a2 = p.scheduledAt) != null ? _a2 : null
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
function slotOccupancy(posts, plan, opts) {
  var _a2, _b, _c;
  const weeks = Math.max(1, Math.min(12, (_a2 = opts == null ? void 0 : opts.weeks) != null ? _a2 : DEFAULT_CADENCE_WINDOW_WEEKS));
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
    for (const ch2 of slot.channels) {
      bump(ch2, slot.kind, "required");
      if (filled) bump(ch2, slot.kind, "filled");
      if (blocked) {
        const row = rowMap.get(`${ch2}|${slot.kind}`);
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
  var _a2;
  const occ = slotOccupancy(posts, plan, {
    weeks: opts == null ? void 0 : opts.weeks,
    now: opts == null ? void 0 : opts.now,
    channels: opts == null ? void 0 : opts.channels,
    through: opts == null ? void 0 : opts.through
  });
  const media = opts == null ? void 0 : opts.mediaKind;
  const channel = (_a2 = opts == null ? void 0 : opts.channel) == null ? void 0 : _a2.trim();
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

// src/checklist.ts
var catalog = null;
function socialPreflightCatalog() {
  if (!catalog) catalog = preflightCatalog(socialPreflightRegistry());
  return catalog;
}
var SOCIAL_BRAND_RULE_CHECKS = [
  "channel.allowed-for-brand",
  "text.marketing-ban",
  "text.brand-fit",
  "text.banned-words",
  "claims.product-facts",
  "image.caption-required",
  "image.framed-still",
  "image.gallery-confirmed",
  "image.current-ui",
  // PLAT-932: brand name, SEO keywords and internal phrases come from the brand kit.
  "text.brand-named",
  "text.primary-keyword",
  "text.internal-jargon"
];
function chOf(channel) {
  var _a2;
  const first = ((_a2 = String(channel || "").split(/[+,|]/)[0]) == null ? void 0 : _a2.trim()) || "";
  return socialChannelOf(first) || first.toLowerCase();
}
function withAbsoluteMedia(post, origin) {
  const o = String(origin || "").replace(/\/$/, "");
  if (!/^https:\/\//i.test(o)) return post;
  const abs = (u) => u && u.startsWith("/") && !u.startsWith("//") ? `${o}${u}` : u;
  return __spreadValues(__spreadProps(__spreadValues({}, post), {
    imageUrls: (post.imageUrls || []).map((u) => abs(String(u || "")))
  }), post.videoUrl ? { videoUrl: abs(post.videoUrl) } : {});
}
function socialAssetOrigin(post) {
  const m = post.aiMeta || {};
  if (m.assetOrigin === void 0 && m.recycledFrom === void 0) return null;
  return assetOriginOf(post).assetOrigin;
}
async function socialPostChecklist(input) {
  var _a2, _b;
  const post = withAbsoluteMedia(input.post, input.origin);
  const record = readPreflightRecord((_a2 = post.aiMeta) == null ? void 0 : _a2.preflight);
  const channel = chOf(post.channel);
  const stage = input.stage || "approve";
  const recordStale = Boolean(record && (input.stale || input.checkFingerprint && isStale(record, post)));
  const kind = record && !recordStale ? record.target.kind : socialPreflightKind(post, stage, input.brand || {});
  const status = String(post.status || "draft");
  const doLive = (_b = input.live) != null ? _b : ["draft", "failed", "scheduled", ""].includes(status);
  let live = null;
  if (doLive && (!record || recordStale)) {
    live = await evaluatePreflightChecks(
      socialPreflightRegistry(),
      { post: __spreadProps(__spreadValues({}, post), { channel }), stage, brand: __spreadProps(__spreadValues({}, input.brand || {}), { requireImageVision: false }), siblings: input.siblings },
      { kind, channel }
    );
    if (!input.brand) {
      for (const id of SOCIAL_BRAND_RULE_CHECKS) {
        if (live[id]) live[id] = { pass: true, skipped: true, reason: "Checked with the brand's rules on save and Approve." };
      }
    }
  }
  const rows = buildPreflightChecklist({ catalog: [...socialPreflightCatalog(), ...input.extraCatalog || []], kind, channel, record, recordStale, live });
  const note = recordStale ? "Changed since the last preflight: showing a live check here. Approve runs the full preflight again." : !record && live ? "No preflight on this post yet: showing a live check here. Approve runs the full preflight." : "";
  return { kind, channel, rows, record, recordStale, note, assetOrigin: socialAssetOrigin(post) };
}
function isStale(record, post) {
  if (!record.fingerprint) return false;
  return record.fingerprint !== socialPreflightFingerprint(post, "approve") && record.fingerprint !== socialPreflightFingerprint(post, "draft");
}
var CHANNEL_LABEL = {
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  youtube: "YouTube",
  google_business: "Google Business",
  facebook: "Facebook",
  instagram: "Instagram",
  x: "X",
  threads: "Threads",
  pinterest: "Pinterest"
};
function channelSpecRequirements(spec) {
  const label = CHANNEL_LABEL[spec.channel] || spec.channel;
  const t = spec.text;
  const m = spec.media;
  const out = [];
  const add = (group, text) => out.push({ group, text });
  add("Copy", `At most ${t.maxChars} characters.`);
  if (t.titleRequired) add("Copy", `A title${t.titleMax ? ` of at most ${t.titleMax} characters` : ""} and a description.`);
  add("Copy", t.maxHashtags ? `At most ${t.maxHashtags} hashtags, each once, in one block at the end.` : "No hashtags.");
  if (m.kind === "image") add("Media", `An image${m.size ? ` at exactly ${m.size.width}x${m.size.height}${m.aspect ? ` (${m.aspect})` : ""}` : ""} that shows what the caption says.`);
  if (m.kind === "video") add("Media", `A video${m.size ? ` at ${m.size.width}x${m.size.height}` : ""}, its own file (never shared with another post on ${label}), camera shake ${m.maxShakePx} px or less.`);
  if (m.kind === "either") add("Media", "An image or a video.");
  if (m.kind === "none") add("Media", "No media required; text-only is allowed here.");
  if (m.maxWidth) add("Media", `Images ${m.maxWidth}px wide or less.`);
  if (m.thumbnailRequired) add("Media", `A custom 16:9 thumbnail (1280x720${m.thumbnailMaxBytes ? `, ${Math.round(m.thumbnailMaxBytes / 1024 / 1024)} MB or less` : ""}).`);
  if (m.kind !== "video" && m.kind !== "none") {
    const src = m.allowedSources.map((s) => s === "gallery" ? "gallery stills" : s === "screenshots" ? "site screenshots" : "generated images");
    add("Media", `Image sources allowed: ${src.join(", ") || "none"}.`);
  }
  if (m.captionBand) add("Media", "Text-and-image posts carry the brand caption band.");
  if (m.framedStills) add("Media", "Screenshots are framed on the canvas, never cover-cropped.");
  if (m.galleryConfirmed) add("Media", "The gallery pick is confirmed before Approve.");
  if (m.currentUiOnly) add("Media", "App screenshots show the current screens only.");
  for (const b of m.bannedSources) add("Media", b.reason);
  add("Media", "Media links are public https.");
  if (m.kind === "video") add("Media", `Voice: the approved voice only; render version ${spec.voice.renderVersion} or newer.`);
  add("Channel rules", t.link === "bio" ? 'Links do not click here: say "link in bio", no URL in the copy.' : t.link === "button" ? "The link goes on the button, not in the copy." : "One link, in the copy.");
  add("Channel rules", t.emoji ? "Emoji allowed, sparingly." : "No emoji.");
  if (!spec.publish.allowed) add("Channel rules", `${spec.brand} does not post to ${label}.`);
  if (t.utmRequired) add("Channel rules", "Links carry UTM tags.");
  add("Channel rules", "Publishing returns a live link, and a post is never sent twice.");
  add("Schedule", `One post per channel per day (${spec.repetition.timeZone}).`);
  add("Schedule", `A new idea: never one already used on ${label} this month${m.kind === "video" ? ", or ever for a video" : ""}.`);
  if (spec.repetition.avoidIdeas.length) add("Schedule", `Already used on ${label}: ${spec.repetition.avoidIdeas.slice(0, 6).join(" | ")}${spec.repetition.avoidIdeas.length > 6 ? " \u2026" : ""}`);
  add("Schedule", `An image or text may come back after ${spec.repetition.recycleMinDays} days; a video never repeats on a channel.`);
  if (t.bannedWords.length) add("Brand voice", `Never use: ${t.bannedWords.join(", ")}.`);
  for (const w of t.brandWords) add("Brand voice", w.prompt);
  if (t.marketingBan) add("Brand voice", `No school or district names (the ${brandDisplayName("pavilion")} marketing ban).`);
  if (t.brandKey) add("Brand voice", `Written for ${spec.brand} only; never names another brand.`);
  if (t.productFacts.length) add("Compliance", `Only claim these product facts: ${t.productFacts.slice(0, 6).join("; ")}${t.productFacts.length > 6 ? " \u2026" : ""}.`);
  for (const c of t.comingSoon) add("Compliance", `Do not promote "${c}" yet (coming soon).`);
  for (const n of t.notOffered) add("Compliance", `Never claim ${n} (not offered).`);
  return out;
}
function socialChecksFor(channel, format, brand) {
  const ch2 = chOf(channel);
  const probe = { id: "spec", channel: ch2, format, caption: "", imageUrls: [] };
  const kind = ["video", "short", "reel", "long"].includes(String(format).toLowerCase()) || ch2 === "tiktok" || ch2 === "youtube" ? "video" : socialPreflightKind(probe, "approve", brand || {});
  return buildPreflightChecklist({ catalog: socialPreflightCatalog().filter((e) => catalogEntryApplies(e, kind, ch2)), kind, channel: ch2 });
}
function socialWriteRequirements(input) {
  const ch2 = chOf(input.channel);
  const brand = input.brand || { name: input.workspaceName || "This brand" };
  const spec = resolveChannelSpec(brand, { channel: ch2, format: input.format });
  return { channel: ch2, spec, requirements: channelSpecRequirements(spec), checks: socialChecksFor(ch2, spec.format, input.brand), brandRules: Boolean(input.brand) };
}
var FIX_FIELDS = ["caption", "title", "linkUrl", "imageUrls", "videoUrl", "scheduledAt", "format", "aiMeta"];
async function socialFixGaps(input) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i;
  const stage = input.stage || "approve";
  const brand = __spreadProps(__spreadValues({}, input.brand || {}), { requireImageVision: false });
  const hooks = input.hooks || {};
  const registry2 = socialPreflightRegistry();
  const original = withAbsoluteMedia(__spreadProps(__spreadValues({}, input.post), { channel: chOf(input.post.channel) }), input.origin);
  let post = __spreadProps(__spreadValues({}, original), { imageUrls: [...original.imageUrls || []] });
  const stamped = ((_a2 = input.facts) == null ? void 0 : _a2.videoTiming) === void 0 ? stampedVideoTiming(post) : null;
  let facts = stamped ? __spreadProps(__spreadValues({}, input.facts || {}), { videoTiming: stamped }) : input.facts;
  const evalNow = async () => {
    const kind = socialPreflightKind(post, stage, brand);
    const res = await evaluatePreflightChecks(registry2, __spreadValues({ post, stage, brand, siblings: input.siblings }, facts ? { facts } : {}), { kind, channel: chOf(post.channel) });
    return Object.entries(res).filter(([id, r]) => {
      var _a3;
      return !r.pass && !r.skipped && (!((_a3 = input.only) == null ? void 0 : _a3.length) || input.only.includes(id)) && (input.brand || !SOCIAL_BRAND_RULE_CHECKS.includes(id));
    });
  };
  const isRevoice = (d2) => d2.kind === "video" && d2.set.regenerate === "script";
  let revoices = 0;
  const start = await evalNow();
  const failing0 = new Set(start.map(([id]) => id));
  const nextStep = /* @__PURE__ */ new Map();
  const applied = [];
  const causeAttempts = [];
  let failing = start;
  for (let round2 = 0; round2 < 3 && failing.length; round2++) {
    const directives = [];
    const tried = /* @__PURE__ */ new Map();
    for (const [id] of failing) {
      const check = registry2.get(id);
      if (!check) continue;
      let k = (_b = nextStep.get(id)) != null ? _b : 0;
      while (k < check.ladder.length) {
        const step2 = check.ladder[k];
        k++;
        const ok = step2.directives.every(
          (d2) => d2.kind !== "publish" && !(d2.kind === "thumbnail" && !hooks.fixThumbnail && !hooks.storeThumbnail) && !(isRevoice(d2) && revoices >= 1) && !socialDirectiveSupport(d2, hooks, post, { brand, facts })
        );
        if (ok) {
          directives.push(...step2.directives);
          tried.set(id, `Step ${k}: ${step2.label}`);
          break;
        }
      }
      nextStep.set(id, k);
    }
    if (!directives.length) break;
    const before = new Map(failing);
    const out = await applySocialDirectives(__spreadValues({ post, stage, brand, siblings: input.siblings }, facts ? { facts } : {}), directives, hooks);
    if (directives.some(isRevoice) && !out.unsupported.some((u) => isRevoice(u.directive))) revoices += 1;
    if (out.post.videoUrl !== post.videoUrl && (facts == null ? void 0 : facts.videoTiming)) {
      const t = stampedVideoTiming(out.post);
      facts = __spreadProps(__spreadValues({}, facts), { videoTiming: t != null ? t : void 0 });
    }
    post = out.post;
    for (const a of out.applied) if (!applied.includes(a)) applied.push(a);
    failing = await evalNow();
    const after = new Map(failing);
    const at = (/* @__PURE__ */ new Date()).toISOString();
    for (const [id, changed] of tried) {
      const was = before.get(id);
      const still2 = after.get(id);
      const check = registry2.get(id);
      causeAttempts.push(__spreadValues({
        checkId: id,
        title: (check == null ? void 0 : check.title) || id,
        version: check == null ? void 0 : check.version,
        via: "fix-gaps",
        n: round2 + 1,
        at,
        changed,
        passed: !still2,
        failure: { measured: (_c = was == null ? void 0 : was.measured) != null ? _c : null, limit: (_d = was == null ? void 0 : was.limit) != null ? _d : null, reason: (was == null ? void 0 : was.reason) || "", blocker: (_f = (_e = was == null ? void 0 : was.blocker) != null ? _e : check == null ? void 0 : check.ladder[0].blocker) != null ? _f : "unknown" }
      }, still2 ? { measured: (_g = still2.measured) != null ? _g : null, reason: still2.reason } : {}));
    }
  }
  const still = new Set(failing.map(([id]) => id));
  const changes = {};
  for (const f of FIX_FIELDS) {
    if (JSON.stringify((_h = post[f]) != null ? _h : null) !== JSON.stringify((_i = original[f]) != null ? _i : null)) changes[f] = post[f];
  }
  return {
    post,
    applied,
    fixed: [...failing0].filter((id) => !still.has(id)),
    remaining: failing.map(([id, r]) => {
      var _a3, _b2;
      return { id, title: ((_a3 = registry2.get(id)) == null ? void 0 : _a3.title) || id, reason: r.reason, howToPass: ((_b2 = registry2.get(id)) == null ? void 0 : _b2.howToPass) || "" };
    }),
    changes,
    causeAttempts
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  LANE_REUSE_RULES,
  SOCIAL_BRAND_RULE_CHECKS,
  SOCIAL_CADENCE_TIME_ZONE,
  assetOriginCounts,
  cadenceDayPlan,
  channelCadencePlan,
  channelSpecRequirements,
  dayKeyInTimeZone,
  monthPlanRows,
  planAssetOriginCounts,
  planFillFromOpenSlots,
  resolveChannelSpec,
  socialAssetKey,
  socialAssetOrigin,
  socialChecksFor,
  socialFixGaps,
  socialPostChecklist,
  socialPreflightCatalog,
  socialWriteRequirements,
  summarizeMonthFill,
  withAbsoluteMedia,
  zonedWallTime
});
