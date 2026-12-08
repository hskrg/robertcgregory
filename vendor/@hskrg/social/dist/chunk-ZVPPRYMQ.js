import {
  assetOriginOf,
  resolveChannelSpec
} from "./chunk-3EJ76K5R.js";
import {
  socialPreflightFingerprint
} from "./chunk-2T5FBXD5.js";
import {
  applySocialDirectives,
  socialDirectiveSupport,
  socialPreflightKind,
  socialPreflightRegistry
} from "./chunk-PJKTVM23.js";
import {
  stampedVideoTiming
} from "./chunk-H4H2ET7G.js";
import {
  brandDisplayName,
  buildPreflightChecklist,
  catalogEntryApplies,
  evaluatePreflightChecks,
  preflightCatalog,
  readPreflightRecord,
  socialChannelOf
} from "./chunk-VWYTJOEE.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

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
  var _a;
  const first = ((_a = String(channel || "").split(/[+,|]/)[0]) == null ? void 0 : _a.trim()) || "";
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
  var _a, _b;
  const post = withAbsoluteMedia(input.post, input.origin);
  const record = readPreflightRecord((_a = post.aiMeta) == null ? void 0 : _a.preflight);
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
  const ch = chOf(channel);
  const probe = { id: "spec", channel: ch, format, caption: "", imageUrls: [] };
  const kind = ["video", "short", "reel", "long"].includes(String(format).toLowerCase()) || ch === "tiktok" || ch === "youtube" ? "video" : socialPreflightKind(probe, "approve", brand || {});
  return buildPreflightChecklist({ catalog: socialPreflightCatalog().filter((e) => catalogEntryApplies(e, kind, ch)), kind, channel: ch });
}
function socialWriteRequirements(input) {
  const ch = chOf(input.channel);
  const brand = input.brand || { name: input.workspaceName || "This brand" };
  const spec = resolveChannelSpec(brand, { channel: ch, format: input.format });
  return { channel: ch, spec, requirements: channelSpecRequirements(spec), checks: socialChecksFor(ch, spec.format, input.brand), brandRules: Boolean(input.brand) };
}
var FIX_FIELDS = ["caption", "title", "linkUrl", "imageUrls", "videoUrl", "scheduledAt", "format", "aiMeta"];
async function socialFixGaps(input) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const stage = input.stage || "approve";
  const brand = __spreadProps(__spreadValues({}, input.brand || {}), { requireImageVision: false });
  const hooks = input.hooks || {};
  const registry = socialPreflightRegistry();
  const original = withAbsoluteMedia(__spreadProps(__spreadValues({}, input.post), { channel: chOf(input.post.channel) }), input.origin);
  let post = __spreadProps(__spreadValues({}, original), { imageUrls: [...original.imageUrls || []] });
  const stamped = ((_a = input.facts) == null ? void 0 : _a.videoTiming) === void 0 ? stampedVideoTiming(post) : null;
  let facts = stamped ? __spreadProps(__spreadValues({}, input.facts || {}), { videoTiming: stamped }) : input.facts;
  const evalNow = async () => {
    const kind = socialPreflightKind(post, stage, brand);
    const res = await evaluatePreflightChecks(registry, __spreadValues({ post, stage, brand, siblings: input.siblings }, facts ? { facts } : {}), { kind, channel: chOf(post.channel) });
    return Object.entries(res).filter(([id, r]) => {
      var _a2;
      return !r.pass && !r.skipped && (!((_a2 = input.only) == null ? void 0 : _a2.length) || input.only.includes(id)) && (input.brand || !SOCIAL_BRAND_RULE_CHECKS.includes(id));
    });
  };
  const isRevoice = (d) => d.kind === "video" && d.set.regenerate === "script";
  let revoices = 0;
  const start = await evalNow();
  const failing0 = new Set(start.map(([id]) => id));
  const nextStep = /* @__PURE__ */ new Map();
  const applied = [];
  const causeAttempts = [];
  let failing = start;
  for (let round = 0; round < 3 && failing.length; round++) {
    const directives = [];
    const tried = /* @__PURE__ */ new Map();
    for (const [id] of failing) {
      const check = registry.get(id);
      if (!check) continue;
      let k = (_b = nextStep.get(id)) != null ? _b : 0;
      while (k < check.ladder.length) {
        const step = check.ladder[k];
        k++;
        const ok = step.directives.every(
          (d) => d.kind !== "publish" && !(d.kind === "thumbnail" && !hooks.fixThumbnail && !hooks.storeThumbnail) && !(isRevoice(d) && revoices >= 1) && !socialDirectiveSupport(d, hooks, post, { brand, facts })
        );
        if (ok) {
          directives.push(...step.directives);
          tried.set(id, `Step ${k}: ${step.label}`);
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
      const check = registry.get(id);
      causeAttempts.push(__spreadValues({
        checkId: id,
        title: (check == null ? void 0 : check.title) || id,
        version: check == null ? void 0 : check.version,
        via: "fix-gaps",
        n: round + 1,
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
      var _a2, _b2;
      return { id, title: ((_a2 = registry.get(id)) == null ? void 0 : _a2.title) || id, reason: r.reason, howToPass: ((_b2 = registry.get(id)) == null ? void 0 : _b2.howToPass) || "" };
    }),
    changes,
    causeAttempts
  };
}

export {
  socialPreflightCatalog,
  SOCIAL_BRAND_RULE_CHECKS,
  withAbsoluteMedia,
  socialAssetOrigin,
  socialPostChecklist,
  channelSpecRequirements,
  socialChecksFor,
  socialWriteRequirements,
  socialFixGaps
};
