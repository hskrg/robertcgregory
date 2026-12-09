import {
  ensureVoiceoverEndsWithCta
} from "./chunk-KKGRVQ5E.js";
import {
  researchPostKeywords
} from "./chunk-4WRNYAFL.js";
import {
  OPENAI,
  aiFetch,
  chatJson
} from "./chunk-N6E3ZEBT.js";
import {
  assertSocialProductionEnabled
} from "./chunk-TYLEMFN3.js";
import {
  BRAND_NAMED_MAX,
  BRAND_NAMED_MIN,
  HOUSE_STYLE_SYSTEM_LINES,
  LONG_TARGET_SECONDS,
  SHORT_SCRIPT_WORDS,
  SHORT_TARGET_SECONDS,
  SOCIAL_HASHTAGS_MAX,
  SOCIAL_HASHTAGS_MIN,
  SOCIAL_VIDEO_SHORTS_SCENE_MAX,
  SOCIAL_VIDEO_SHORTS_SCENE_MIN,
  applyGeoHashtagPolicy,
  assertMarketingWriteAllowed,
  bestViewerLine,
  brandNameCount,
  capabilityTopic,
  composeSocialPostText,
  geoHashtagPolicyForBrand,
  primaryKeywordsIn,
  scriptWordTarget,
  socialHashtagLimits,
  stripGbpHashtags,
  validateSocialPostDraft
} from "./chunk-H4H2ET7G.js";
import {
  preflightHash
} from "./chunk-VWYTJOEE.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/ai/hashtags.ts
var TAG_RE = /^#[\p{L}\p{N}_]+$/u;
function normalizeHashtag(raw) {
  const cleaned = String(raw || "").trim().replace(/^#+/, "").replace(/[\s-]+/g, "").replace(/[^\p{L}\p{N}_]/gu, "");
  if (!cleaned) return null;
  const tag = `#${cleaned}`;
  return TAG_RE.test(tag) ? tag : null;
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
    const tag = normalizeHashtag(raw);
    if (!tag) return;
    const key = tag.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push(tag);
  };
  for (const seed of seeds) {
    const words = seed.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 4 && w.length <= 24);
    for (const w of words.slice(0, 3)) push(w);
    if (words.length >= 2) push(words.slice(0, 2).join(""));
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
  const fromModel = Array.isArray(raw == null ? void 0 : raw.hashtags) ? raw.hashtags.map((t) => normalizeHashtag(String(t))).filter((t) => Boolean(t)) : [];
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
  const fromWriter = (written || []).map((t) => normalizeHashtag(t)).filter((t) => t != null && allowed.has(t.toLowerCase()));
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
  const featureRoutes = FEATURE_PORTAL_HINTS.filter((h) => h.re.test(hintText)).map((h) => h.route);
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
    let path = u.pathname || "/";
    if (path.length > 1) path = path.replace(/\/+$/, "");
    return `${host}${path}`;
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
      const { assertProviderSpend, openAiTextEstimateUsd } = await import("./spend-cap-F3R6R5ZW.js");
      await assertProviderSpend("openai-text", openAiTextEstimateUsd());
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
      let words = vo.trim().split(/\s+/).filter(Boolean).length;
      const longRange = longFormWordTarget({ contentType: keywords == null ? void 0 : keywords.contentType });
      if (input.videoForm === "long" && words > 0 && (words < longRange.min || words > longRange.max) && sb) {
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
          words = vo.split(/\s+/).filter(Boolean).length;
        }
      }
      if (input.videoForm === "long" && (words < longRange.min || words > longRange.max)) {
        problems.push(
          `storyboard.voiceover: long-form needs ${longRange.min} to ${longRange.max} words for this post's content type (has ${words})`
        );
      }
      if (input.videoForm === "short" && (words < SHORT_SCRIPT_WORDS.min || words > SHORT_SCRIPT_WORDS.max)) {
        problems.push(
          `storyboard.voiceover: Shorts need ${SHORT_SCRIPT_WORDS.min} to ${SHORT_SCRIPT_WORDS.max} spoken words for a 30 to 45s cut at a natural pace (has ${words})`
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
    const { assertProviderSpend, openAiTextEstimateUsd } = await import("./spend-cap-F3R6R5ZW.js");
    await assertProviderSpend("openai-text", openAiTextEstimateUsd());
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
    const { assertProviderSpend, openAiTextEstimateUsd } = await import("./spend-cap-F3R6R5ZW.js");
    await assertProviderSpend("openai-text", openAiTextEstimateUsd());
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
async function lengthenShortVoiceover(cfg, input, step) {
  return polishShortVideoStoryboard(cfg, __spreadProps(__spreadValues({}, input), { mode: step.mode, minWords: step.minWords, maxWords: step.maxWords }));
}

export {
  normalizeHashtag,
  detectHashtagPlatform,
  hashtagPolicyForPlatform,
  researchSocialHashtags,
  lockedHashtagsForBrand,
  dropBlockedHashtags,
  ensurePhraseInFirstSentence,
  applyResearchedHashtags,
  BROLL_TOPICS,
  selectBrollTopics,
  portalRoutesForCaption,
  captionAllowsStaffDeskPortal,
  scoreAssetForTopics,
  pickAssetsForTopics,
  featureHintsFromDraft,
  nextDistinctSource,
  buildDefaultBeatSheet,
  ensureStoryboardBeats,
  synthesizeBeatSheetForLegacyStoryboard,
  isLinkedInNarrativeNetwork,
  buildSocialWriterSystemPrompt,
  voiceoverWordTargetLine,
  generationPromptSuffix,
  seoKeywordLines,
  offerUrlKey,
  matchOfferUrl,
  normalizeWrittenPost,
  writeSocialPost,
  longFormWordTarget,
  expandLongFormVoiceover,
  polishShortVideoStoryboard,
  loadOfferUrls,
  lengthenShortVoiceover
};
