'use client'
"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj3, key, value) => key in obj3 ? __defProp(obj3, key, { enumerable: true, configurable: true, writable: true, value }) : obj3[key] = value;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/staff.tsx
var staff_exports = {};
__export(staff_exports, {
  BrandKitStaff: () => BrandKitStaff,
  ClientBrandKitStaff: () => ClientBrandKitStaff,
  DirectionBox: () => DirectionBox,
  EMPTY_DIRECTION: () => EMPTY_DIRECTION,
  KitDirectionBox: () => KitDirectionBox,
  KitFields: () => KitFields,
  directionBody: () => directionBody
});
module.exports = __toCommonJS(staff_exports);
var import_react23 = require("react");

// ../social-staff/dist/index.js
var import_jsx_runtime = require("react/jsx-runtime");
var import_react = require("react");
var import_react2 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var import_react3 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var import_react4 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var import_react5 = require("react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var import_react6 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var import_react7 = require("react");
var import_react8 = require("react");
var import_react9 = require("react");
var import_jsx_runtime7 = require("react/jsx-runtime");
var import_jsx_runtime8 = require("react/jsx-runtime");
var import_jsx_runtime9 = require("react/jsx-runtime");
var import_jsx_runtime10 = require("react/jsx-runtime");
var import_react10 = require("react");
var import_jsx_runtime11 = require("react/jsx-runtime");
var import_react11 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
var import_react12 = require("react");
var import_jsx_runtime13 = require("react/jsx-runtime");
var import_react13 = require("react");
var import_jsx_runtime14 = require("react/jsx-runtime");
var import_jsx_runtime15 = require("react/jsx-runtime");
var import_react14 = require("react");
var import_jsx_runtime16 = require("react/jsx-runtime");
var import_react15 = require("react");
var import_jsx_runtime17 = require("react/jsx-runtime");
var import_react16 = require("react");
var import_react17 = require("react");
var import_react18 = require("react");
var import_jsx_runtime18 = require("react/jsx-runtime");
var import_jsx_runtime19 = require("react/jsx-runtime");
var import_react19 = require("react");
var import_jsx_runtime20 = require("react/jsx-runtime");
var import_react20 = require("react");
var import_jsx_runtime21 = require("react/jsx-runtime");
var import_jsx_runtime22 = require("react/jsx-runtime");
var import_jsx_runtime23 = require("react/jsx-runtime");
var import_jsx_runtime24 = require("react/jsx-runtime");
var import_jsx_runtime25 = require("react/jsx-runtime");
var import_react21 = require("react");
var import_jsx_runtime26 = require("react/jsx-runtime");
var import_jsx_runtime27 = require("react/jsx-runtime");
var VIDEO_GENERATING_STALE_MS = 5 * 60 * 1e3;
var ui = {
  card: "rounded-xl border border-[var(--social-line,#e5e7eb)] bg-white p-4",
  input: "w-full rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm text-[var(--social-ink,#1a1a1a)]",
  label: "block space-y-1 text-xs font-medium text-[var(--social-ink,#1a1a1a)]",
  primary: "inline-flex items-center rounded-lg bg-[var(--social-accent,#0f172a)] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50",
  secondary: "inline-flex items-center rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)] disabled:opacity-50",
  danger: "inline-flex items-center rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50",
  muted: "text-[var(--social-muted,#5a6070)]",
  ink: "text-[var(--social-ink,#1a1a1a)]",
  pillOn: "rounded-full border border-[var(--social-accent,#0f172a)] bg-[var(--social-accent,#0f172a)] px-3 py-1 text-xs font-semibold text-white",
  pillOff: "rounded-full border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-1 text-xs font-semibold text-[var(--social-ink,#1a1a1a)] hover:bg-[var(--social-soft,#f3f4f6)]",
  notice: "sticky top-2 z-10 whitespace-pre-line rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800",
  warning: "sticky top-2 z-10 whitespace-pre-line rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900",
  error: "whitespace-pre-line rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900"
};

// src/strategy.ts
function text(v) {
  if (typeof v !== "string") return "";
  return v.replace(/\s+[—–]\s+/g, ". ").replace(/[—–]/g, "-").trim();
}
function list(v) {
  return Array.isArray(v) ? v.map(text).filter(Boolean) : [];
}
function obj(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}
function hex(v) {
  const s = typeof v === "string" ? v.trim() : "";
  return /^#[0-9a-f]{6}$/i.test(s) ? s : void 0;
}
function normalizeStrategy(raw) {
  var _a;
  const s = obj((_a = obj(raw).strategy) != null ? _a : raw);
  const pos = obj(s.positioning);
  const vmv = obj(s.vmv);
  const arch = obj(s.archetype);
  const icp = obj(s.icp);
  const comp = obj(s.competition);
  const voice = obj(s.voice);
  const growth = obj(s.growth);
  const seo = obj(growth.seo);
  const smm = obj(growth.smm);
  const ads = obj(growth.ads);
  const tokens = obj(s.tokens);
  const colors = obj(tokens.colors);
  const fonts = obj(tokens.fonts);
  const palette = { primary: hex(colors.primary), secondary: hex(colors.secondary), accent: hex(colors.accent) };
  const type = { display: text(fonts.display) || void 0, body: text(fonts.body) || void 0 };
  const creativeRaw = obj(s.creative);
  const logoPlacement = obj(creativeRaw.logoPlacement);
  const disclosure = obj(creativeRaw.disclosure);
  const hookSeconds = obj(creativeRaw.hookSeconds);
  const offerRaw = s.offerUrl;
  const offerUrl = typeof offerRaw === "string" && offerRaw.trim() ? offerRaw.trim() : offerRaw && typeof offerRaw === "object" && !Array.isArray(offerRaw) ? Object.fromEntries(
    Object.entries(offerRaw).map(([k, v]) => [k, typeof v === "string" ? v.trim() : ""]).filter(([, v]) => v)
  ) : void 0;
  const creative = Object.keys(creativeRaw).length > 0 ? {
    logoPlacement: Object.keys(logoPlacement).length ? {
      corner: text(logoPlacement.corner) || void 0,
      widthPercent: typeof logoPlacement.widthPercent === "number" ? logoPlacement.widthPercent : void 0,
      clearSpaceRatio: typeof logoPlacement.clearSpaceRatio === "number" ? logoPlacement.clearSpaceRatio : void 0,
      note: text(logoPlacement.note) || void 0
    } : void 0,
    disclosure: Object.keys(disclosure).length ? {
      organic: text(disclosure.organic) || void 0,
      paid: text(disclosure.paid) || void 0
    } : void 0,
    titleCase: text(creativeRaw.titleCase) || void 0,
    hookSeconds: Object.keys(hookSeconds).length ? {
      min: typeof hookSeconds.min === "number" ? hookSeconds.min : void 0,
      max: typeof hookSeconds.max === "number" ? hookSeconds.max : void 0
    } : void 0,
    loudnessLufs: typeof creativeRaw.loudnessLufs === "number" ? creativeRaw.loudnessLufs : void 0
  } : void 0;
  return __spreadValues(__spreadValues(__spreadValues({
    positioning: { statement: text(pos.statement), uvp: text(pos.uvp), are: list(pos.are), areNot: list(pos.areNot) },
    vmv: { vision: text(vmv.vision), mission: text(vmv.mission), values: list(vmv.values) },
    archetype: { name: text(arch.name), rationale: text(arch.rationale), verbal: text(arch.verbal), visual: text(arch.visual) },
    narrative: text(s.narrative) || void 0,
    icp: {
      summary: text(icp.summary),
      pains: list(icp.pains),
      desires: list(icp.desires),
      jobs: list(icp.jobs),
      antiPersona: text(icp.antiPersona)
    },
    competition: {
      whiteSpace: text(comp.whiteSpace),
      vsNamed: (Array.isArray(comp.vsNamed) ? comp.vsNamed : []).map((v) => ({ name: text(obj(v).name), gap: text(obj(v).gap) })).filter((v) => v.name)
    },
    voice: { dos: list(voice.dos), donts: list(voice.donts), examples: list(voice.examples) },
    growth: {
      seo: {
        pillars: (Array.isArray(seo.pillars) ? seo.pillars : []).map((p) => ({ name: text(obj(p).name), intent: text(obj(p).intent), notes: text(obj(p).notes) })).filter((p) => p.name)
      },
      smm: { archetypeBehavior: text(smm.archetypeBehavior) || text(smm.notes), angles: list(smm.angles) },
      ads: { hooks: list(ads.hooks), landingNotes: text(ads.landingNotes) || text(ads.notes) }
    },
    tokens: __spreadProps(__spreadValues(__spreadValues({}, Object.values(palette).some(Boolean) ? { colors: palette } : {}), type.display || type.body ? { fonts: type } : {}), {
      toneKeywords: list(tokens.toneKeywords)
    })
  }, offerUrl && (typeof offerUrl === "string" || Object.keys(offerUrl).length) ? { offerUrl } : {}), creative ? { creative } : {}), Object.keys(obj(s.generation)).length ? { generation: obj(s.generation) } : {});
}
function generationLines(g) {
  var _a, _b, _c, _d, _e;
  if (!g) return [];
  const out = [
    g.audience ? `**Audience:** ${g.audience}` : "",
    ((_a = g.offers) == null ? void 0 : _a.length) ? `**Offers:** ${g.offers.map((o) => [o.label, o.terms, o.url].filter(Boolean).join(", ")).join("; ")}` : "",
    ((_b = g.proof) == null ? void 0 : _b.length) ? `**Proof:** ${g.proof.join("; ")}` : "",
    ((_c = g.bannedTerms) == null ? void 0 : _c.length) ? `**Banned terms:** ${g.bannedTerms.join(", ")}` : "",
    g.visualStyle ? `**Visual style:** ${g.visualStyle}` : "",
    ((_d = g.imageSources) == null ? void 0 : _d.length) ? `**Image sources:** ${g.imageSources.join(", ")}` : "",
    g.voiceId ? `**Voice ID:** ${g.voiceId}` : "",
    ((_e = g.ctaLinks) == null ? void 0 : _e.length) ? `**CTA links:** ${g.ctaLinks.map((l) => `${l.label} ${l.url}`).join("; ")}` : ""
  ].filter(Boolean);
  return out.length ? ["", "## Generation inputs", ...out] : [];
}
function renderMarkdown(s, inputs) {
  var _a, _b;
  const lines2 = (label, items) => items.length ? `**${label}:** ${items.join("; ")}` : "";
  return [
    `# ${inputs.brandName} Brand Strategy`,
    "",
    "## Positioning",
    s.positioning.statement,
    "",
    s.positioning.uvp ? `**UVP:** ${s.positioning.uvp}` : "",
    lines2("We are", s.positioning.are),
    lines2("We are not", s.positioning.areNot),
    "",
    "## Vision, mission, values",
    s.vmv.vision ? `**Vision:** ${s.vmv.vision}` : "",
    s.vmv.mission ? `**Mission:** ${s.vmv.mission}` : "",
    lines2("Values", s.vmv.values),
    "",
    "## Archetype",
    s.archetype.name ? `**${s.archetype.name}.** ${s.archetype.rationale}` : "",
    s.archetype.verbal ? `Verbal: ${s.archetype.verbal}` : "",
    s.archetype.visual ? `Visual: ${s.archetype.visual}` : "",
    s.narrative ? `
> ${s.narrative}
` : "",
    "## Ideal customer",
    s.icp.summary,
    lines2("Pains", s.icp.pains),
    lines2("Desires", s.icp.desires),
    lines2("Jobs", s.icp.jobs),
    s.icp.antiPersona ? `**Not for:** ${s.icp.antiPersona}` : "",
    "",
    "## Competition",
    ((_a = s.competition) == null ? void 0 : _a.whiteSpace) || "",
    ...(((_b = s.competition) == null ? void 0 : _b.vsNamed) || []).map((v) => `- **${v.name}:** ${v.gap}`),
    "",
    "## Voice",
    lines2("Do", s.voice.dos),
    lines2("Don't", s.voice.donts),
    ...s.voice.examples.map((e) => `- ${e}`),
    "",
    "## Growth",
    "### SEO",
    ...s.growth.seo.pillars.map((p) => `- **${p.name}** (${p.intent}): ${p.notes}`),
    "### Social",
    s.growth.smm.archetypeBehavior,
    ...s.growth.smm.angles.map((a) => `- ${a}`),
    "### Paid ads",
    ...s.growth.ads.hooks.map((h) => `- ${h}`),
    s.growth.ads.landingNotes,
    ...generationLines(s.generation)
  ].filter((l, i, all) => l !== "" || all[i - 1] !== "").join("\n");
}
function buildYamlTokens(s, inputs) {
  const arr = (items) => `[${items.map((t) => JSON.stringify(t)).join(", ")}]`;
  return [
    "---",
    `brand: ${JSON.stringify(inputs.brandName)}`,
    `archetype: ${JSON.stringify(s.archetype.name)}`,
    `tone_keywords: ${arr(s.tokens.toneKeywords)}`,
    `uvp: ${JSON.stringify(s.positioning.uvp)}`,
    `icp_summary: ${JSON.stringify(s.icp.summary)}`,
    `icp_pains: ${arr(s.icp.pains)}`,
    `icp_desires: ${arr(s.icp.desires)}`,
    `voice_dos: ${arr(s.voice.dos)}`,
    `voice_donts: ${arr(s.voice.donts)}`,
    `seo_pillars: ${arr(s.growth.seo.pillars.map((p) => p.name))}`,
    `smm_angles: ${arr(s.growth.smm.angles)}`,
    `ad_hooks: ${arr(s.growth.ads.hooks)}`,
    `growth_landing_notes: ${JSON.stringify(s.growth.ads.landingNotes)}`,
    "---",
    ""
  ].join("\n");
}
function exportGuidelinesFile(kit) {
  const strategy = kit.outputJson ? normalizeStrategy(kit.outputJson) : null;
  const yaml = kit.yamlTokens || (strategy ? buildYamlTokens(strategy, kit.inputs) : "---\n---\n");
  const body = kit.outputMd || (strategy ? renderMarkdown(strategy, kit.inputs) : "# Brand guidelines\n");
  return body.trimStart().startsWith("---") ? body : `${yaml}${body}`;
}

// src/types.ts
var BRAND_IMAGE_SOURCES = ["ai", "screenshots", "unsplash", "gallery"];
var GENERATION_DESKS = ["fill", "social", "blog", "outbound", "image", "video"];
var BRAND_VIBES = [
  "Bold & Disruptive",
  "Professional & Trustworthy",
  "Playful & Friendly",
  "Premium & Minimal",
  "Warm & Community-led"
];

// src/palettes.ts
var BRAND_PALETTES = [
  { id: "bold-volt", vibe: "Bold & Disruptive", name: "Volt punch", primary: "#111111", secondary: "#FFEE00", accent: "#FF3D00" },
  { id: "bold-magenta", vibe: "Bold & Disruptive", name: "Magenta blast", primary: "#C51162", secondary: "#212121", accent: "#00E5FF" },
  { id: "bold-ember", vibe: "Bold & Disruptive", name: "Ember night", primary: "#1A0A00", secondary: "#FF6D00", accent: "#FFD180" },
  { id: "pro-navy", vibe: "Professional & Trustworthy", name: "Navy trust", primary: "#0A3D62", secondary: "#1A6BB5", accent: "#F5A623" },
  { id: "pro-slate", vibe: "Professional & Trustworthy", name: "Slate calm", primary: "#263238", secondary: "#546E7A", accent: "#26A69A" },
  { id: "pro-forest", vibe: "Professional & Trustworthy", name: "Forest board", primary: "#1B5E20", secondary: "#ECEFF1", accent: "#2E7D32" },
  { id: "play-coral", vibe: "Playful & Friendly", name: "Coral splash", primary: "#FF6B6B", secondary: "#4ECDC4", accent: "#FFE66D" },
  { id: "play-grape", vibe: "Playful & Friendly", name: "Grape soda", primary: "#7B2CBF", secondary: "#FF9F1C", accent: "#2EC4B6" },
  { id: "play-sky", vibe: "Playful & Friendly", name: "Sky lemonade", primary: "#4CC9F0", secondary: "#F72585", accent: "#FFD60A" },
  { id: "play-mint", vibe: "Playful & Friendly", name: "Mint pop", primary: "#06D6A0", secondary: "#118AB2", accent: "#EF476F" },
  { id: "prem-ink", vibe: "Premium & Minimal", name: "Ink and gold", primary: "#0D0D0D", secondary: "#F5F5F0", accent: "#C9A227" },
  { id: "prem-stone", vibe: "Premium & Minimal", name: "Stone quiet", primary: "#2C2C2C", secondary: "#E8E4DF", accent: "#8B7355" },
  { id: "prem-ocean", vibe: "Premium & Minimal", name: "Deep ocean", primary: "#0B1D2A", secondary: "#E6EEF2", accent: "#5B8FA8" },
  { id: "warm-hearth", vibe: "Warm & Community-led", name: "Hearth", primary: "#8B4513", secondary: "#FFF3E0", accent: "#E07A5F" },
  { id: "warm-peach", vibe: "Warm & Community-led", name: "Peach porch", primary: "#C45C26", secondary: "#2F4858", accent: "#F4A261" },
  { id: "warm-grove", vibe: "Warm & Community-led", name: "Grove", primary: "#3D5A40", secondary: "#F1E8D6", accent: "#BC6C25" }
];
function palettesForVibe(vibe) {
  return BRAND_PALETTES.filter((p) => p.vibe === vibe);
}
function paletteById(id) {
  return BRAND_PALETTES.find((p) => p.id === id);
}
function colorsFromPalette(p) {
  return {
    primary: p.primary.toUpperCase(),
    secondary: p.secondary.toUpperCase(),
    accent: p.accent.toUpperCase(),
    paletteName: p.name
  };
}
function paletteToVibeNotes(colors, extraNotes) {
  const colorLine = `Brand colors: primary ${colors.primary} secondary ${colors.secondary} accent ${colors.accent}`;
  const nameLine = colors.paletteName ? `Palette: ${colors.paletteName}` : "";
  return [colorLine, nameLine, extraNotes == null ? void 0 : extraNotes.trim()].filter(Boolean).join("\n");
}
function parseBrandColorsFromNotes(text2) {
  var _a, _b, _c, _d, _e;
  if (!(text2 == null ? void 0 : text2.trim())) return null;
  const primary = (_a = text2.match(/\bprimary\s+(#[0-9a-f]{6})\b/i)) == null ? void 0 : _a[1];
  const secondary = (_b = text2.match(/\bsecondary\s+(#[0-9a-f]{6})\b/i)) == null ? void 0 : _b[1];
  const accent = (_c = text2.match(/\baccent\s+(#[0-9a-f]{6})\b/i)) == null ? void 0 : _c[1];
  if (!primary) return null;
  const paletteName = (_e = (_d = text2.match(/\bPalette:\s*(.+)$/im)) == null ? void 0 : _d[1]) == null ? void 0 : _e.trim();
  return {
    primary: primary.toUpperCase(),
    secondary: (secondary || "#ECEFF1").toUpperCase(),
    accent: (accent || "#F5A623").toUpperCase(),
    paletteName
  };
}

// src/logo.ts
function kitLockedColors(kit) {
  var _a, _b;
  const fromTokens = (_b = (_a = kit.outputJson) == null ? void 0 : _a.tokens) == null ? void 0 : _b.colors;
  if ((fromTokens == null ? void 0 : fromTokens.primary) && /^#[0-9a-f]{6}$/i.test(fromTokens.primary)) {
    return {
      primary: fromTokens.primary.toUpperCase(),
      secondary: (fromTokens.secondary || "#ECEFF1").toUpperCase(),
      accent: (fromTokens.accent || "#F5A623").toUpperCase()
    };
  }
  const site = kit.inputs.siteColors;
  if ((site == null ? void 0 : site.primary) && /^#[0-9a-f]{6}$/i.test(site.primary)) {
    return {
      primary: site.primary.toUpperCase(),
      secondary: (site.secondary || "#ECEFF1").toUpperCase(),
      accent: (site.accent || "#F5A623").toUpperCase()
    };
  }
  return parseBrandColorsFromNotes(kit.inputs.vibeNotes) || parseBrandColorsFromNotes(kit.inputs.websiteContext);
}

// src/direction.ts
var MAX_TEXT = 400;
var MAX_ITEMS = 12;
var MAX_PRESETS = 40;
function clean(v, max = MAX_TEXT) {
  if (typeof v !== "string") return "";
  return v.replace(/\s+[—–]\s+/g, ". ").replace(/[—–]/g, "-").replace(/\s+/g, " ").trim().slice(0, max);
}
function cleanList(v, max = MAX_ITEMS) {
  const raw = Array.isArray(v) ? v : typeof v === "string" ? v.split(/\n|;/) : [];
  const out = [];
  for (const item of raw) {
    const s = clean(item);
    if (s && !out.some((o) => o.toLowerCase() === s.toLowerCase())) out.push(s);
  }
  return out.slice(0, max);
}
function obj2(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}
function httpUrl(v) {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return "";
  try {
    const u = new URL(s);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : "";
  } catch (e) {
    return "";
  }
}
var OVERRIDE = /\b(ignore|disregard|override|forget)\b[^.]{0,40}\b(rules?|instructions?|guards?|guidelines?|kit|system)\b/i;
function guardSafe(s) {
  return OVERRIDE.test(s) ? "" : s;
}
function normalizeImageSources(v) {
  const raw = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[,\n]/) : [];
  const out = [];
  for (const item of raw) {
    const s = String(item).trim().toLowerCase().replace(/s$/, "");
    const hit = BRAND_IMAGE_SOURCES.find((src) => src === s || src.replace(/s$/, "") === s);
    if (hit && !out.includes(hit)) out.push(hit);
  }
  return out;
}
function normalizeOffers(v) {
  return (Array.isArray(v) ? v : []).map((o) => {
    if (typeof o === "string") return { label: clean(o) };
    const r = obj2(o);
    const url = httpUrl(r.url);
    const terms = clean(r.terms);
    return __spreadValues(__spreadValues({ label: clean(r.label) }, url ? { url } : {}), terms ? { terms } : {});
  }).filter((o) => o.label).slice(0, MAX_ITEMS);
}
function normalizeCtaLinks(v) {
  return (Array.isArray(v) ? v : []).map((o) => {
    const r = obj2(o);
    return { label: clean(r.label) || clean(r.url, 80), url: httpUrl(r.url) };
  }).filter((o) => o.url).slice(0, MAX_ITEMS);
}
function normalizePreset(v, now = (/* @__PURE__ */ new Date()).toISOString()) {
  const r = obj2(v);
  const name = clean(r.name, 80);
  if (!name) return null;
  const desk = GENERATION_DESKS.includes(r.desk) ? r.desk : "any";
  const id = clean(r.id, 64).replace(/[^a-z0-9_-]/gi, "") || `preset_${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}_${desk}`;
  return {
    id,
    name,
    desk,
    direction: normalizeDirection(r.direction),
    createdAt: clean(r.createdAt, 40) || now,
    updatedAt: clean(r.updatedAt, 40) || now
  };
}
function normalizePresets(v) {
  const out = [];
  for (const item of Array.isArray(v) ? v : []) {
    const p = normalizePreset(item);
    if (p && !out.some((o) => o.id === p.id)) out.push(p);
  }
  return out.slice(0, MAX_PRESETS);
}
function normalizeGenerationProfile(v) {
  const r = obj2(v);
  const out = {};
  const audience = clean(r.audience);
  if (audience) out.audience = audience;
  const offers = normalizeOffers(r.offers);
  if (offers.length) out.offers = offers;
  const proof = cleanList(r.proof);
  if (proof.length) out.proof = proof;
  const banned = cleanList(r.bannedTerms, 40);
  if (banned.length) out.bannedTerms = banned;
  const visualStyle = clean(r.visualStyle, 600);
  if (visualStyle) out.visualStyle = visualStyle;
  const logoUrl = httpUrl(r.logoUrl);
  if (logoUrl) out.logoUrl = logoUrl;
  const sources = normalizeImageSources(r.imageSources);
  if (sources.length) out.imageSources = sources;
  const voiceId = clean(r.voiceId, 120).replace(/\s+/g, "");
  if (voiceId) out.voiceId = voiceId;
  const cta = normalizeCtaLinks(r.ctaLinks);
  if (cta.length) out.ctaLinks = cta;
  const presets = normalizePresets(r.presets);
  if (presets.length) out.presets = presets;
  return out;
}
function normalizeDirection(v) {
  const r = obj2(v);
  const out = {};
  for (const key of ["goal", "topic", "theme", "angle", "audienceSegment", "channel", "length", "format", "cta"]) {
    const s = guardSafe(clean(r[key]));
    if (s) out[key] = s;
  }
  for (const key of ["references", "mustSay", "mustAvoid"]) {
    const items = cleanList(r[key]).map(guardSafe).filter(Boolean);
    if (items.length) out[key] = items;
  }
  const ctaUrl = httpUrl(r.ctaUrl);
  if (ctaUrl) out.ctaUrl = ctaUrl;
  if (r.sourceMode === "referrals" || r.sourceMode === "ugc") out.sourceMode = r.sourceMode;
  return out;
}
function isDirectionEmpty(d) {
  return !d || Object.keys(normalizeDirection(d)).length === 0;
}
function mergeDirection(base, typed) {
  const a = normalizeDirection(base);
  const b = normalizeDirection(typed);
  const merged = __spreadValues(__spreadValues({}, a), b);
  for (const key of ["references", "mustSay", "mustAvoid"]) {
    const items = cleanList([...a[key] || [], ...b[key] || []]);
    if (items.length) merged[key] = items;
    else delete merged[key];
  }
  return merged;
}
function upsertPreset(presets, raw) {
  const next = normalizePreset(raw);
  if (!next) return presets || [];
  const list2 = (presets || []).filter(
    (p) => p.id !== next.id && !(p.name.toLowerCase() === next.name.toLowerCase() && p.desk === next.desk)
  );
  return [__spreadProps(__spreadValues({}, next), { updatedAt: (/* @__PURE__ */ new Date()).toISOString() }), ...list2];
}
function presetsForDesk(profile, desk) {
  return ((profile == null ? void 0 : profile.presets) || []).filter((p) => p.desk === "any" || p.desk === desk || desk === "social" && p.desk === "fill");
}

// src/workspace.ts
var RESERVED_KIT_WORKSPACES = [
  "class-brands",
  "br",
  "businessrocket",
  "business-rocket",
  "pavilion",
  "op",
  "auraflux",
  "af",
  "hskrg",
  "rcg"
];
function clean2(id) {
  return String(id || "").trim().toLowerCase();
}
function isReservedKitWorkspace(workspaceId, extraReserved = []) {
  const id = clean2(workspaceId);
  return RESERVED_KIT_WORKSPACES.includes(id) || extraReserved.map(clean2).includes(id);
}
function assertClientKitWorkspace(workspaceId, opts = {}) {
  const id = clean2(workspaceId);
  if (!id || !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(id)) throw new Error("Pick the client workspace for this kit.");
  if ((opts.allow || []).map(clean2).includes(id)) return id;
  if (isReservedKitWorkspace(id, opts.extraReserved)) {
    throw new Error(`A client kit cannot be saved to ${id}. Pick the client's own workspace.`);
  }
  return id;
}
function clientKitTargets(targets, opts = {}) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const t of targets) {
    const id = clean2(t.id);
    if (!id || seen.has(id) || isReservedKitWorkspace(id, opts.extraReserved)) continue;
    seen.add(id);
    out.push({ id, label: String(t.label || id).trim() || id });
  }
  return out;
}
function kitBelongsTo(kit, workspaceId) {
  return Boolean(kit && clean2(String(kit.workspaceId || "")) === clean2(workspaceId));
}

// src/workspace-api.ts
function workspaceBrandKitApi(workspaceId, opts = {}) {
  const ws = assertClientKitWorkspace(workspaceId, { allow: opts.allow });
  const base = (opts.base || "/api/staff/brand").replace(/\/$/, "");
  const f = opts.fetchImpl || ((...a) => fetch(...a));
  const q = `workspaceId=${encodeURIComponent(ws)}`;
  const kitPath = (kitId) => `${base}/${encodeURIComponent(kitId)}`;
  async function call(url, body) {
    const res = await f(url, body === void 0 ? void 0 : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  }
  const own = (kit) => {
    if (!kitBelongsTo(kit, ws)) throw new Error("That kit belongs to another workspace.");
    return kit;
  };
  const edit = async (body) => own((await call(`${base}/edit`, __spreadProps(__spreadValues({}, body), { workspaceId: ws }))).kit);
  return __spreadProps(__spreadValues({
    list: async () => ((await call(`${base}/active?list=1&${q}`)).kits || []).filter((k) => kitBelongsTo(k, ws)),
    step: async (req) => {
      const out = await call(`${base}/generate`, __spreadProps(__spreadValues({}, req), { workspaceId: ws }));
      own(out.kit);
      return out;
    },
    approve: async (kitId) => own((await call(`${kitPath(kitId)}/approve`, { workspaceId: ws })).kit),
    exportUrl: (kitId) => `${kitPath(kitId)}/export?${q}`
  }, opts.docx ? { exportDocxUrl: (kitId) => `${kitPath(kitId)}/export?${q}&format=docx` } : {}), {
    generateLogos: async (kitId) => {
      const out = await call(`${kitPath(kitId)}/logos`, { workspaceId: ws });
      own(out.kit);
      return out;
    },
    canvaBrief: (kitId) => call(`${kitPath(kitId)}/canva-brief?${q}`),
    create: (inputs) => edit({ action: "create", inputs }),
    clone: (kitId, o) => edit({ action: "clone", kitId, title: o == null ? void 0 : o.title }),
    saveFields: (kitId, fields) => edit({ action: "fields", kitId, fields }),
    savePresets: (kitId, presets) => edit({ action: "presets", kitId, presets })
  });
}

// src/direction-box.tsx
var import_react22 = require("react");
var import_jsx_runtime28 = require("react/jsx-runtime");
var EMPTY_DIRECTION = { direction: {}, presetId: null };
var LIST_KEYS = ["references", "mustSay", "mustAvoid"];
function lines(v) {
  return (v || []).join("\n");
}
function toList(v) {
  return v.split("\n").map((s) => s.trim()).filter(Boolean);
}
var FIELDS = [
  { key: "goal", label: "Goal", placeholder: "Book demo calls this week" },
  { key: "topic", label: "Topic or theme", placeholder: "Spring drain cleaning" },
  { key: "theme", label: "Blog theme cluster", placeholder: "Composes with the cluster plan", desks: ["blog"] },
  { key: "angle", label: "Angle", placeholder: "Show the before and after" },
  { key: "audienceSegment", label: "Audience segment", placeholder: "New homeowners in Loudoun" },
  { key: "format", label: "Format", placeholder: "Checklist, how-to, story" },
  { key: "length", label: "Length", placeholder: "Short, medium, long" },
  { key: "cta", label: "CTA", placeholder: "Reply yes for a walkthrough" }
];
function DirectionBox({
  desk,
  value,
  onChange,
  profile,
  onSavePreset,
  onDeletePreset,
  showSourceMode = false,
  title = "Direction",
  disabled = false
}) {
  const [open, setOpen] = (0, import_react22.useState)(!isDirectionEmpty(value.direction));
  const [presetName, setPresetName] = (0, import_react22.useState)("");
  const [busy, setBusy] = (0, import_react22.useState)(false);
  const [error, setError] = (0, import_react22.useState)(null);
  const presets = (0, import_react22.useMemo)(() => presetsForDesk(profile || void 0, desk), [profile, desk]);
  const chosen = presets.find((p) => p.id === value.presetId);
  const d = value.direction;
  const set = (patch) => onChange(__spreadProps(__spreadValues({}, value), { direction: __spreadValues(__spreadValues({}, d), patch) }));
  const ctaLinks = (profile == null ? void 0 : profile.ctaLinks) || [];
  const empty = isDirectionEmpty(d) && !chosen;
  const savePreset = async () => {
    if (!onSavePreset || !presetName.trim()) return;
    setBusy(true);
    setError(null);
    try {
      await onSavePreset({ name: presetName.trim(), desk, direction: normalizeDirection(mergeDirection(chosen == null ? void 0 : chosen.direction, d)) });
      setPresetName("");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
    "details",
    {
      className: `rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2`,
      open,
      onToggle: (e) => setOpen(e.target.open),
      "data-testid": `direction-box-${desk}`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("summary", { className: `cursor-pointer text-sm font-semibold ${ui.ink}`, children: [
          title,
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: `ml-2 text-xs font-normal ${ui.muted}`, children: empty ? "Empty: uses the approved kit as is." : chosen ? `Preset: ${chosen.name}` : "Custom direction" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "mt-3 space-y-3", children: [
          presets.length ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: "Saved preset" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "select",
              {
                className: ui.input,
                disabled,
                value: value.presetId || "",
                onChange: (e) => onChange(__spreadProps(__spreadValues({}, value), { presetId: e.target.value || null })),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("option", { value: "", children: "None" }),
                  presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("option", { value: p.id, children: [
                    p.name,
                    p.desk === "any" ? " (all desks)" : ""
                  ] }, p.id))
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "grid gap-2 sm:grid-cols-2", children: FIELDS.filter((f) => !f.desks || f.desks.includes(desk)).map((f) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: f.label }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "input",
              {
                className: ui.input,
                disabled,
                value: String(d[f.key] || ""),
                placeholder: (chosen == null ? void 0 : chosen.direction[f.key]) ? String(chosen.direction[f.key]) : f.placeholder,
                onChange: (e) => set({ [f.key]: e.target.value })
              }
            )
          ] }, f.key)) }),
          ctaLinks.length ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: "CTA link (from the kit)" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("select", { className: ui.input, disabled, value: d.ctaUrl || "", onChange: (e) => set({ ctaUrl: e.target.value || void 0 }), children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("option", { value: "", children: "Kit default" }),
              ctaLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("option", { value: l.url, children: l.label }, l.url))
            ] })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "grid gap-2 sm:grid-cols-3", children: LIST_KEYS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: key === "mustSay" ? "Must say (one per line)" : key === "mustAvoid" ? "Must avoid (one per line)" : "References (one per line)" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "textarea",
              {
                className: `${ui.input} min-h-16`,
                disabled,
                value: lines(d[key]),
                onChange: (e) => set({ [key]: toList(e.target.value) })
              }
            )
          ] }, key)) }),
          showSourceMode ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("label", { className: ui.label, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: "Content source" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
              "select",
              {
                className: ui.input,
                disabled,
                value: d.sourceMode || "",
                onChange: (e) => set({ sourceMode: e.target.value || void 0 }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("option", { value: "", children: "Desk default" }),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("option", { value: "referrals", children: "Referrals" }),
                  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("option", { value: "ugc", children: "UGC" })
                ]
              }
            )
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: `text-xs ${ui.muted}`, children: "Direction steers topic, angle, format, and source. Guards stay on: no invented stats or offers, banned terms, platform specs, and disclosures." }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "flex flex-wrap items-end gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { type: "button", className: ui.secondary, disabled: disabled || empty, onClick: () => onChange({ direction: {}, presetId: null }), children: "Clear" }),
            onSavePreset ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                "input",
                {
                  className: `${ui.input} max-w-56`,
                  disabled: disabled || busy,
                  value: presetName,
                  placeholder: "Preset name",
                  onChange: (e) => setPresetName(e.target.value)
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { type: "button", className: ui.secondary, disabled: disabled || busy || !presetName.trim() || empty, onClick: () => void savePreset(), children: "Save as preset" })
            ] }) : null,
            onDeletePreset && chosen ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "button",
              {
                type: "button",
                className: ui.secondary,
                disabled: disabled || busy,
                onClick: () => {
                  void onDeletePreset(chosen.id);
                  onChange(__spreadProps(__spreadValues({}, value), { presetId: null }));
                },
                children: "Delete preset"
              }
            ) : null
          ] }),
          error ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: ui.error, children: error }) : null
        ] })
      ]
    }
  );
}
function directionBody(value) {
  const direction = normalizeDirection(value.direction);
  return __spreadValues(__spreadValues({}, Object.keys(direction).length ? { direction } : {}), value.presetId ? { presetId: value.presetId } : {});
}
function KitDirectionBox({
  desk,
  value,
  onChange,
  loadKit,
  savePresets,
  showSourceMode,
  title,
  disabled
}) {
  var _a;
  const [kit, setKit] = (0, import_react22.useState)(null);
  const [loaded, setLoaded] = (0, import_react22.useState)(false);
  (0, import_react22.useEffect)(() => {
    let cancel = false;
    loadKit().then((k) => {
      if (!cancel) setKit(k);
    }).catch(() => {
      if (!cancel) setKit(null);
    }).finally(() => {
      if (!cancel) setLoaded(true);
    });
    return () => {
      cancel = true;
    };
  }, [loadKit]);
  const profile = ((_a = kit == null ? void 0 : kit.outputJson) == null ? void 0 : _a.generation) || null;
  const presets = (profile == null ? void 0 : profile.presets) || [];
  const save = async (next) => {
    if (!kit || !savePresets) return;
    setKit(await savePresets(kit.id, next));
  };
  if (loaded && !kit) {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: `text-xs ${ui.muted}`, children: "No approved brand kit yet, so there is no direction box. Approve a kit in Brand kit." });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
    DirectionBox,
    {
      desk,
      value,
      onChange,
      profile,
      showSourceMode,
      title,
      disabled: disabled || !loaded,
      onSavePreset: kit && savePresets ? async (p) => {
        const now = (/* @__PURE__ */ new Date()).toISOString();
        await save(upsertPreset(presets, __spreadProps(__spreadValues({}, p), { createdAt: now, updatedAt: now })));
      } : void 0,
      onDeletePreset: kit && savePresets ? async (id) => save(presets.filter((x) => x.id !== id)) : void 0
    }
  );
}

// src/staff.tsx
var import_jsx_runtime29 = require("react/jsx-runtime");
var TABS = ["Positioning", "Customer", "Competition", "Voice", "Archetype", "Growth"];
function emptyInputs() {
  return {
    brandName: "",
    websiteUrl: "",
    pitch: "",
    competitors: [{ name: "" }, { name: "" }, { name: "" }],
    vibePreset: BRAND_VIBES[1],
    vibeNotes: ""
  };
}
function withThreeCompetitors(inputs) {
  const competitors = [...inputs.competitors || []];
  while (competitors.length < 3) competitors.push({ name: "" });
  return __spreadProps(__spreadValues({}, inputs), { competitors });
}
function activeKitId(kits) {
  var _a;
  return (_a = kits.filter((k) => k.status === "approved").sort((a, b) => String(b.approvedAt || b.updatedAt).localeCompare(String(a.approvedAt || a.updatedAt)))[0]) == null ? void 0 : _a.id;
}
function guidelinesFilename(brandName) {
  return `${(brandName || "brand").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-guidelines.md`;
}
function preview(tab, s) {
  var _a, _b;
  const join = (items) => items.join("\n");
  switch (tab) {
    case "Positioning":
      return [s.positioning.statement, "", `UVP: ${s.positioning.uvp}`, "", `We are: ${s.positioning.are.join("; ")}`, `We are not: ${s.positioning.areNot.join("; ")}`].join("\n");
    case "Customer":
      return [s.icp.summary, "", `Pains: ${s.icp.pains.join("; ")}`, `Desires: ${s.icp.desires.join("; ")}`, `Jobs: ${s.icp.jobs.join("; ")}`, `Not for: ${s.icp.antiPersona}`].join("\n");
    case "Competition":
      return [((_a = s.competition) == null ? void 0 : _a.whiteSpace) || "", "", join((((_b = s.competition) == null ? void 0 : _b.vsNamed) || []).map((v) => `${v.name}: ${v.gap}`))].join("\n");
    case "Voice":
      return [`Do: ${s.voice.dos.join("; ")}`, `Don't: ${s.voice.donts.join("; ")}`, "", join(s.voice.examples.map((e) => `\u2022 ${e}`))].join("\n");
    case "Archetype":
      return [s.archetype.name, s.archetype.rationale, "", `Vision: ${s.vmv.vision}`, `Mission: ${s.vmv.mission}`, `Values: ${s.vmv.values.join(", ")}`, "", s.narrative || ""].join("\n");
    case "Growth":
      return [
        "SEO",
        join(s.growth.seo.pillars.map((p) => `\u2022 ${p.name} (${p.intent}): ${p.notes}`)),
        "",
        "Social",
        s.growth.smm.archetypeBehavior,
        join(s.growth.smm.angles.map((a) => `\u2022 ${a}`)),
        "",
        "Ads",
        join(s.growth.ads.hooks.map((h) => `\u2022 ${h}`)),
        s.growth.ads.landingNotes
      ].join("\n");
  }
}
function Diff({ before, after }) {
  const pillars = (s) => s.growth.seo.pillars.map((p) => p.name).join(", ") || "None";
  const rows = [
    ["UVP", before.positioning.uvp || "None", after.positioning.uvp || "None"],
    ["SEO pillars", pillars(before), pillars(after)]
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("details", { className: "rounded-lg border border-[var(--social-line,#e5e7eb)] px-3 py-2 text-sm", open: true, children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("summary", { className: `cursor-pointer text-xs font-semibold ${ui.ink}`, children: "Previous vs current" }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dl", { className: "mt-2 grid gap-2 md:grid-cols-2", children: rows.map(([label, a, b]) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "contents", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("dt", { className: `text-xs font-semibold uppercase ${ui.muted}`, children: [
          "Previous ",
          label
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dd", { className: ui.ink, children: a })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("dt", { className: `text-xs font-semibold uppercase ${ui.muted}`, children: [
          "Current ",
          label
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("dd", { className: ui.ink, children: b })
      ] })
    ] }, label)) })
  ] });
}
var toLines = (v) => (v || []).join("\n");
var fromLines = (v) => v.split("\n").map((x) => x.trim()).filter(Boolean);
function offersToText(offers) {
  return (offers || []).map((o) => [o.label, o.url || "", o.terms || ""].join(" | ").replace(/( \| )+$/, "")).join("\n");
}
function textToOffers(v) {
  return fromLines(v).map((line) => {
    const [label, url, terms] = line.split("|").map((x) => x.trim());
    return __spreadValues(__spreadValues({ label }, url ? { url } : {}), terms ? { terms } : {});
  });
}
function linksToText(links) {
  return (links || []).map((l) => `${l.label} | ${l.url}`).join("\n");
}
function textToLinks(v) {
  return fromLines(v).map((line) => {
    const parts = line.split("|").map((x) => x.trim());
    return parts.length > 1 ? { label: parts[0], url: parts[1] } : { label: parts[0], url: parts[0] };
  });
}
function KitFields({
  kit,
  busy,
  onSave,
  onSavePresets
}) {
  const s = (0, import_react23.useMemo)(() => normalizeStrategy(kit.outputJson || {}), [kit]);
  const g = (0, import_react23.useMemo)(() => {
    var _a;
    return normalizeGenerationProfile((_a = kit.outputJson) == null ? void 0 : _a.generation);
  }, [kit]);
  const [f, setF] = (0, import_react23.useState)(() => {
    var _a, _b, _c, _d, _e;
    return {
      statement: s.positioning.statement,
      uvp: s.positioning.uvp,
      audience: g.audience || "",
      icpSummary: s.icp.summary,
      pains: toLines(s.icp.pains),
      dos: toLines(s.voice.dos),
      donts: toLines(s.voice.donts),
      examples: toLines(s.voice.examples),
      tone: s.tokens.toneKeywords.join(", "),
      angles: toLines(s.growth.smm.angles),
      hooks: toLines(s.growth.ads.hooks),
      offers: offersToText(g.offers),
      proof: toLines(g.proof),
      banned: toLines(g.bannedTerms),
      visualStyle: g.visualStyle || s.archetype.visual,
      logoUrl: g.logoUrl || "",
      imageSources: g.imageSources || [],
      voiceId: g.voiceId || "",
      ctaLinks: linksToText(g.ctaLinks),
      offerUrl: typeof s.offerUrl === "string" ? s.offerUrl : "",
      primary: ((_a = s.tokens.colors) == null ? void 0 : _a.primary) || "",
      secondary: ((_b = s.tokens.colors) == null ? void 0 : _b.secondary) || "",
      accent: ((_c = s.tokens.colors) == null ? void 0 : _c.accent) || "",
      display: ((_d = s.tokens.fonts) == null ? void 0 : _d.display) || "",
      body: ((_e = s.tokens.fonts) == null ? void 0 : _e.body) || ""
    };
  });
  const [presets, setPresets] = (0, import_react23.useState)(g.presets || []);
  const set = (patch) => setF(__spreadValues(__spreadValues({}, f), patch));
  const area = (key, label, hint) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("textarea", { className: `${ui.input} min-h-16`, value: String(f[key]), placeholder: hint, onChange: (e) => set({ [key]: e.target.value }) })
  ] });
  const line = (key, label, hint) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("input", { className: ui.input, value: String(f[key]), placeholder: hint, onChange: (e) => set({ [key]: e.target.value }) })
  ] });
  const save = () => onSave({
    positioning: { statement: f.statement, uvp: f.uvp },
    icpSummary: f.icpSummary,
    pains: fromLines(f.pains),
    voice: { dos: fromLines(f.dos), donts: fromLines(f.donts), examples: fromLines(f.examples) },
    toneKeywords: f.tone.split(",").map((x) => x.trim()).filter(Boolean),
    angles: fromLines(f.angles),
    hooks: fromLines(f.hooks),
    offerUrl: f.offerUrl,
    colors: { primary: f.primary, secondary: f.secondary, accent: f.accent },
    fonts: { display: f.display, body: f.body },
    generation: {
      audience: f.audience,
      offers: textToOffers(f.offers),
      proof: fromLines(f.proof),
      bannedTerms: fromLines(f.banned),
      visualStyle: f.visualStyle,
      logoUrl: f.logoUrl,
      imageSources: normalizeImageSources(f.imageSources),
      voiceId: f.voiceId,
      ctaLinks: textToLinks(f.ctaLinks)
    }
  });
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "space-y-3", "data-testid": "brand-kit-fields", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: "Edit the saved kit field by field. Real facts only.\nOffers and proof listed here are the only ones writers may use." }),
    line("statement", "Positioning statement"),
    line("uvp", "UVP"),
    line("audience", "Audience", "Who every writer speaks to"),
    area("icpSummary", "Customer summary"),
    area("pains", "Customer pains (one per line)"),
    area("dos", "Voice do (one per line)"),
    area("donts", "Voice don't (one per line)"),
    area("examples", "Voice examples (one per line)"),
    line("tone", "Tone keywords (comma separated)"),
    area("angles", "Social angles (one per line)"),
    area("hooks", "Ad hooks (one per line)"),
    area("offers", "Offers: label | url | terms (one per line, real offers only)"),
    area("proof", "Proof (one per line, real results only)"),
    area("banned", "Banned terms (one per line)"),
    area("visualStyle", "Visual style"),
    line("logoUrl", "Logo URL", "https://"),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("fieldset", { className: "space-y-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("legend", { className: `text-xs font-medium ${ui.ink}`, children: "Image sources" }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "flex flex-wrap gap-3", children: BRAND_IMAGE_SOURCES.map((src) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: "flex items-center gap-1 text-sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
          "input",
          {
            type: "checkbox",
            checked: f.imageSources.includes(src),
            onChange: (e) => set({ imageSources: e.target.checked ? [...f.imageSources, src] : f.imageSources.filter((x) => x !== src) })
          }
        ),
        src === "ai" ? "AI" : src === "screenshots" ? "Screenshots" : src === "unsplash" ? "Unsplash" : "Gallery"
      ] }, src)) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: `text-xs ${ui.muted}`, children: "None checked allows every source." })
    ] }),
    line("voiceId", "Voice ID (video narration)"),
    area("ctaLinks", "CTA links: label | url (one per line)"),
    line("offerUrl", "Default offer URL", "https://"),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "grid gap-2 sm:grid-cols-3", children: [
      line("primary", "Primary color", "#rrggbb"),
      line("secondary", "Secondary color", "#rrggbb"),
      line("accent", "Accent color", "#rrggbb")
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "grid gap-2 sm:grid-cols-2", children: [
      line("display", "Display font"),
      line("body", "Body font")
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.primary, disabled: busy, onClick: save, children: busy ? "Saving\u2026" : "Save fields" }),
    onSavePresets ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "space-y-2 border-t border-[var(--social-line,#e5e7eb)] pt-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-xs font-semibold uppercase ${ui.muted}`, children: "Direction presets" }),
      presets.length ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("ul", { className: "space-y-1 text-sm", children: presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("li", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("span", { className: ui.ink, children: [
          p.name,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("span", { className: ui.muted, children: [
            "(",
            p.desk,
            ")"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setPresets(presets.filter((x) => x.id !== p.id)), children: "Remove" })
      ] }, p.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-sm ${ui.muted}`, children: "No presets yet. Save one from the Direction box on any desk." }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => onSavePresets(presets), children: "Save presets" })
    ] }) : null
  ] });
}
function KitEditor({
  api,
  kit,
  knownInputs,
  onSaved,
  publicMode
}) {
  var _a, _b, _c, _d, _e;
  const [inputs, setInputs] = (0, import_react23.useState)(() => withThreeCompetitors((kit == null ? void 0 : kit.inputs) || knownInputs || emptyInputs()));
  const [followups, setFollowups] = (0, import_react23.useState)((kit == null ? void 0 : kit.followups) || []);
  const [step, setStep] = (0, import_react23.useState)((kit == null ? void 0 : kit.outputJson) ? "kit" : ((_a = kit == null ? void 0 : kit.followups) == null ? void 0 : _a.length) ? "questions" : "intake");
  const [tab, setTab] = (0, import_react23.useState)("Positioning");
  const [email, setEmail] = (0, import_react23.useState)("");
  const [previous, setPrevious] = (0, import_react23.useState)(null);
  const [busy, setBusy] = (0, import_react23.useState)(false);
  const [error, setError] = (0, import_react23.useState)(null);
  const [notice, setNotice] = (0, import_react23.useState)(null);
  const [warning, setWarning] = (0, import_react23.useState)(null);
  const [paletteId, setPaletteId] = (0, import_react23.useState)("");
  const [logoConcepts, setLogoConcepts] = (0, import_react23.useState)((kit == null ? void 0 : kit.inputs.logoConcepts) || []);
  const strategy = (0, import_react23.useMemo)(() => (kit == null ? void 0 : kit.outputJson) ? normalizeStrategy(kit.outputJson) : null, [kit]);
  const emailOk = !publicMode || email.includes("@");
  const canEditFields = !publicMode && Boolean(api.saveFields);
  const intakeOk = Boolean(inputs.brandName.trim() && inputs.pitch.trim());
  const noWebsite = !((_b = inputs.websiteUrl) == null ? void 0 : _b.trim());
  const vibePalettes = (0, import_react23.useMemo)(() => palettesForVibe(inputs.vibePreset || BRAND_VIBES[1]), [inputs.vibePreset]);
  const lockedColors = (0, import_react23.useMemo)(() => {
    if (kit) return kitLockedColors({ inputs: kit.inputs, outputJson: kit.outputJson });
    return kitLockedColors({ inputs, outputJson: null });
  }, [kit, inputs]);
  async function run(fn) {
    setBusy(true);
    setError(null);
    setNotice(null);
    setWarning(null);
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }
  const leadEmail = publicMode ? email.trim() || void 0 : void 0;
  const askQuestions = () => run(async () => {
    const out = await api.step({ phase: "followups", kitId: kit == null ? void 0 : kit.id, inputs, email: leadEmail });
    setFollowups(out.kit.followups);
    onSaved(out.kit);
    setStep("questions");
  });
  const generate = () => run(async () => {
    const before = strategy;
    const out = await api.step({ phase: "strategy", kitId: kit == null ? void 0 : kit.id, inputs, followups, email: leadEmail });
    setPrevious(before);
    onSaved(out.kit);
    setStep("kit");
    if (out.warning) setWarning(out.warning);
  });
  const saveDraft = () => run(async () => {
    if (!api.create) return;
    const created = await api.create(inputs);
    onSaved(created);
    setNotice("Draft saved with no AI.\nFill in the fields, then approve.");
    if (canEditFields) setStep("fields");
  });
  const clone = () => run(async () => {
    if (!kit || !api.clone) return;
    const copy = await api.clone(kit.id);
    onSaved(copy);
    setNotice(`Copied as "${copy.title}". Edit the copy, then approve it to make it active.`);
  });
  const approve = () => run(async () => {
    if (!kit || !api.approve) return;
    onSaved(await api.approve(kit.id));
    setNotice("Approved.\nSocial, SEO, and Ads now write from this kit.");
  });
  const refreshColors = () => run(async () => {
    if (!kit || !api.refreshColors) return;
    const out = await api.refreshColors(kit.id);
    onSaved(out.kit);
    setNotice(
      out.summary ? `Colors refreshed from the website.
${out.summary}` : "Colors refreshed from the website."
    );
  });
  const applyPalette = (id) => {
    setPaletteId(id);
    const pal = paletteById(id) || vibePalettes[0];
    if (!pal) return;
    const colors = colorsFromPalette(pal);
    const priorNotes = (inputs.vibeNotes || "").split("\n").filter((line) => !/^Brand colors:/i.test(line) && !/^Palette:/i.test(line)).join("\n").trim();
    setInputs(__spreadProps(__spreadValues({}, inputs), {
      vibePreset: pal.vibe,
      siteColors: { primary: colors.primary, secondary: colors.secondary, accent: colors.accent },
      vibeNotes: paletteToVibeNotes(colors, priorNotes)
    }));
  };
  const generateLogos = () => run(async () => {
    if (!kit || !api.generateLogos) return;
    const out = await api.generateLogos(kit.id);
    setLogoConcepts(out.concepts);
    onSaved(out.kit);
    setNotice("Logo concepts ready. Copy the Canva brief to finish the mark in Canva.");
  });
  const copyCanvaBrief = () => run(async () => {
    if (!kit || !api.canvaBrief) return;
    const out = await api.canvaBrief(kit.id);
    await navigator.clipboard.writeText(out.brief);
    setNotice("Canva brief copied. Open Canva to finish the logo.");
    window.open(out.createUrl, "_blank", "noopener,noreferrer");
  });
  const download = () => {
    if (!kit) return;
    if (api.exportUrl) {
      window.location.href = api.exportUrl(kit.id);
      return;
    }
    const url = URL.createObjectURL(new Blob([exportGuidelinesFile(kit)], { type: "text/markdown;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = guidelinesFilename(kit.inputs.brandName);
    a.click();
    URL.revokeObjectURL(url);
  };
  const setCompetitor = (i, patch) => {
    const competitors = [...inputs.competitors];
    competitors[i] = __spreadValues(__spreadValues({}, competitors[i]), patch);
    setInputs(__spreadProps(__spreadValues({}, inputs), { competitors }));
  };
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "grid gap-4 lg:grid-cols-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: `${ui.card} space-y-4`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "flex flex-wrap gap-2", children: ["intake", "questions", "kit", ...canEditFields ? ["fields"] : []].map((s) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        "button",
        {
          type: "button",
          className: step === s ? ui.pillOn : ui.pillOff,
          disabled: busy || s === "questions" && !followups.length || s === "kit" && !strategy || s === "fields" && !kit,
          onClick: () => setStep(s),
          children: s === "intake" ? "Intake" : s === "questions" ? "Questions" : s === "kit" ? "Kit" : "Fields"
        },
        s
      )) }),
      step === "intake" ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "space-y-3", children: [
        publicMode ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Email (needed for the full kit)" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("input", { className: ui.input, type: "email", value: email, placeholder: "you@company.com", onChange: (e) => setEmail(e.target.value) })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Brand name" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("input", { className: ui.input, value: inputs.brandName, onChange: (e) => setInputs(__spreadProps(__spreadValues({}, inputs), { brandName: e.target.value })) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Website" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "input",
            {
              className: ui.input,
              value: inputs.websiteUrl || "",
              placeholder: "https://",
              onChange: (e) => setInputs(__spreadProps(__spreadValues({}, inputs), { websiteUrl: e.target.value }))
            }
          )
        ] }),
        ((_c = inputs.socials) == null ? void 0 : _c.length) ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "space-y-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-xs font-medium ${ui.ink}`, children: "Socials on the site" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("ul", { className: "space-y-1 text-sm", children: inputs.socials.map((item) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("a", { className: "underline", href: item.url, target: "_blank", rel: "noreferrer", children: item.network }) }, item.network)) })
        ] }) : null,
        inputs.websiteContext ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: "Pulled from the live site and its social links.\nEdit anything that is wrong, then generate." }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Pitch" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "textarea",
            {
              className: `${ui.input} min-h-24`,
              value: inputs.pitch,
              placeholder: "What you sell, who you serve, and why you win.",
              onChange: (e) => setInputs(__spreadProps(__spreadValues({}, inputs), { pitch: e.target.value }))
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "space-y-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-xs font-medium ${ui.ink}`, children: "Competitors" }),
          inputs.competitors.slice(0, 3).map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "grid gap-2 sm:grid-cols-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("input", { className: ui.input, placeholder: `Competitor ${i + 1}`, value: c.name, onChange: (e) => setCompetitor(i, { name: e.target.value }) }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("input", { className: ui.input, placeholder: "URL (optional)", value: c.url || "", onChange: (e) => setCompetitor(i, { url: e.target.value }) })
          ] }, i))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Vibe" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "select",
            {
              className: ui.input,
              value: inputs.vibePreset || BRAND_VIBES[1],
              onChange: (e) => {
                const vibe = e.target.value;
                setInputs(__spreadProps(__spreadValues({}, inputs), { vibePreset: vibe }));
                const first = palettesForVibe(vibe)[0];
                if (noWebsite && first) applyPalette(first.id);
              },
              children: BRAND_VIBES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("option", { children: v }, v))
            }
          )
        ] }),
        noWebsite ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Color palette (no website)" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "select",
            {
              className: ui.input,
              value: paletteId || ((_d = vibePalettes[0]) == null ? void 0 : _d.id) || "",
              onChange: (e) => applyPalette(e.target.value),
              children: vibePalettes.map((p) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("option", { value: p.id, children: p.name }, p.id))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: `mt-1 text-xs ${ui.muted}`, children: "Pick a palette so logo concepts and Canva have locked hex colors." })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Tone notes" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("textarea", { className: `${ui.input} min-h-16`, value: inputs.vibeNotes || "", onChange: (e) => setInputs(__spreadProps(__spreadValues({}, inputs), { vibeNotes: e.target.value })) })
        ] }),
        publicMode && !emailOk ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Add your email to generate the kit." }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.primary, disabled: busy || !intakeOk || !emailOk, onClick: () => void generate(), children: busy ? "Working\u2026" : "Generate kit" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy || !intakeOk, onClick: () => void askQuestions(), children: "Sharpen with three questions" }),
          !publicMode && api.create && !kit ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy || !inputs.brandName.trim(), onClick: () => void saveDraft(), children: "Save draft (no AI)" }) : null
        ] })
      ] }) : null,
      step === "questions" ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "space-y-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: "Answer these three questions.\nThen generate the full kit." }),
        followups.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: ui.label, children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: f.question }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "textarea",
            {
              className: `${ui.input} min-h-16`,
              value: f.answer || "",
              onChange: (e) => setFollowups(followups.map((x, j) => j === i ? __spreadProps(__spreadValues({}, x), { answer: e.target.value }) : x))
            }
          )
        ] }, i)),
        publicMode && !emailOk ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Add your email on the Intake step to generate the kit." }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setStep("intake"), children: "Back" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.primary, disabled: busy || !emailOk, onClick: () => void generate(), children: busy ? "Generating\u2026" : "Generate kit" })
        ] })
      ] }) : null,
      step === "kit" && kit ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "space-y-3", children: [
        !publicMode ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("p", { className: `text-sm ${ui.muted}`, children: [
          "Status: ",
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("strong", { className: ui.ink, children: kit.status })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          api.approve ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.primary, disabled: busy || kit.status === "approved", onClick: () => void approve(), children: kit.status === "approved" ? "Approved" : "Approve kit" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy || !strategy, onClick: download, children: "Download brand-guidelines.md" }),
          api.exportDocxUrl ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy || !strategy,
              onClick: () => {
                if (kit && api.exportDocxUrl) window.location.href = api.exportDocxUrl(kit.id);
              },
              children: "Download Word file"
            }
          ) : null,
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setStep("intake"), children: "Edit intake and regenerate" }),
          canEditFields ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => setStep("fields"), children: "Edit fields" }) : null,
          api.clone ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy, onClick: () => void clone(), children: "Clone kit" }) : null,
          api.refreshColors ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.secondary, disabled: busy || !kit, onClick: () => void refreshColors(), children: "Pull colors from website" }) : null,
          api.generateLogos ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy || !kit || !lockedColors,
              onClick: () => void generateLogos(),
              children: "Generate logo concepts"
            }
          ) : null,
          api.canvaBrief ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            "button",
            {
              type: "button",
              className: ui.secondary,
              disabled: busy || !kit || !lockedColors,
              onClick: () => void copyCanvaBrief(),
              children: "Copy Canva brief"
            }
          ) : null
        ] }),
        logoConcepts.length || ((_e = kit.inputs.logoConcepts) == null ? void 0 : _e.length) ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "flex flex-wrap gap-3", children: (logoConcepts.length ? logoConcepts : kit.inputs.logoConcepts || []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("a", { href: c.url, target: "_blank", rel: "noreferrer", className: "block", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("img", { src: c.url, alt: "Logo concept", className: "h-24 w-24 rounded border object-contain bg-white" }) }, c.url)) }) : null,
        !lockedColors ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-xs ${ui.muted}`, children: "Lock colors (website pull or no-site palette) before logo or Canva." }) : null
      ] }) : null,
      step === "fields" && kit && api.saveFields ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        KitFields,
        {
          kit,
          busy,
          onSave: (fields) => run(async () => {
            onSaved(await api.saveFields(kit.id, fields));
            setNotice(kit.status === "approved" ? "Saved. The kit stays approved and active." : "Saved.");
          }),
          onSavePresets: api.savePresets ? (presets) => run(async () => {
            onSaved(await api.savePresets(kit.id, presets));
            setNotice("Presets saved.");
          }) : void 0
        }
      ) : null,
      notice ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: ui.notice, children: notice }) : null,
      warning ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: ui.warning, children: warning }) : null,
      error ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: ui.error, children: error }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("section", { className: `${ui.card} space-y-3`, children: strategy ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "flex flex-wrap gap-1.5", children: TABS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: tab === t ? ui.pillOn : ui.pillOff, onClick: () => setTab(t), children: t }, t)) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h3", { className: `text-lg font-semibold ${ui.ink}`, children: tab }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: `whitespace-pre-wrap text-sm leading-relaxed ${ui.ink}`, children: preview(tab, strategy) }),
      previous ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Diff, { before: previous, after: strategy }) : null
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `whitespace-pre-line text-sm ${ui.muted}`, children: busy ? "Working\u2026" : "Check the intake, then Generate kit.\nThe kit shows here for you to approve." }) })
  ] });
}
function BrandKitStaff({
  api,
  intro = "The approved kit is the voice, customer, and pillar source for Social, SEO, and Ads.",
  initialKitId,
  knownInputs,
  onKitChange,
  publicMode = false
}) {
  var _a;
  const [kits, setKits] = (0, import_react23.useState)(publicMode ? [] : null);
  const [chosenId, setOpenId] = (0, import_react23.useState)(publicMode ? "new" : initialKitId != null ? initialKitId : null);
  const openId = chosenId != null ? chosenId : knownInputs && (kits == null ? void 0 : kits.length) === 0 ? "new" : null;
  const [error, setError] = (0, import_react23.useState)(null);
  const load = (0, import_react23.useCallback)(async () => {
    if (publicMode) return;
    try {
      setKits(await api.list());
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }, [api, publicMode]);
  (0, import_react23.useEffect)(() => {
    void load();
  }, [load]);
  const open = (id) => {
    setOpenId(id);
    onKitChange == null ? void 0 : onKitChange(id);
  };
  const saved = (kit) => {
    setKits((prev) => [kit, ...(prev || []).filter((k) => k.id !== kit.id)]);
    if (openId !== kit.id) open(kit.id);
  };
  const active = kits ? activeKitId(kits) : void 0;
  const openKit = openId && openId !== "new" ? (kits || []).find((k) => k.id === openId) || null : null;
  const editor = kits && (openId === "new" || openKit) ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(KitEditor, { api, kit: openKit, knownInputs, onSaved: saved, publicMode }, (_a = openKit == null ? void 0 : openKit.id) != null ? _a : "new") : null;
  if (publicMode) return editor;
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "space-y-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-sm ${ui.muted}`, children: intro }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: ui.primary, onClick: () => open("new"), children: "New kit" })
    ] }),
    error ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: ui.error, children: error }) : null,
    kits === null && !error ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-sm ${ui.muted}`, children: "Loading kits\u2026" }) : null,
    kits && openId && openId !== "new" && !openKit ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: ui.error, children: "That kit was not found in this workspace." }) : null,
    kits && kits.length === 0 && openId === null ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: `${ui.card} text-center`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `font-semibold ${ui.ink}`, children: "No kits yet" }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `mt-1 whitespace-pre-line text-sm ${ui.muted}`, children: "Start a kit with New kit.\nApprove it so Staff can write posts from it." })
    ] }) : null,
    kits && kits.length ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("ul", { className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3", children: kits.map((k) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
      "button",
      {
        type: "button",
        onClick: () => open(k.id),
        className: `${ui.card} w-full text-left ${openId === k.id ? "ring-2 ring-[var(--social-accent,#0f172a)]" : ""}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("strong", { className: `truncate text-sm ${ui.ink}`, children: k.title }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: `text-xs font-semibold uppercase ${ui.muted}`, children: k.id === active ? "active" : k.status })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("p", { className: `mt-1 text-xs ${ui.muted}`, children: [
            "Updated ",
            new Date(k.updatedAt).toLocaleDateString()
          ] })
        ]
      }
    ) }, k.id)) }) : null,
    editor
  ] });
}
function ClientBrandKitStaff({
  targets,
  initialWorkspaceId,
  base,
  docx = false,
  knownInputsFor,
  intro = "This client's own kit. Fill, Write, Blog and Outbound for this client write from it once approved.",
  onWorkspaceChange
}) {
  var _a;
  const options = (0, import_react23.useMemo)(() => clientKitTargets(targets), [targets]);
  const initial = ((_a = options.find((o) => o.id === String(initialWorkspaceId || "").trim().toLowerCase())) == null ? void 0 : _a.id) || "";
  const [workspaceId, setWorkspaceId] = (0, import_react23.useState)(initial);
  const api = (0, import_react23.useMemo)(() => workspaceId ? workspaceBrandKitApi(workspaceId, { base, docx }) : null, [workspaceId, base, docx]);
  const known = (0, import_react23.useMemo)(() => workspaceId ? knownInputsFor == null ? void 0 : knownInputsFor(workspaceId) : void 0, [workspaceId, knownInputsFor]);
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "space-y-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: `block text-sm ${ui.ink}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "font-semibold", children: "Client workspace" }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
        "select",
        {
          className: "mt-1 block w-full rounded-lg border border-[var(--social-line,#e5e7eb)] bg-white px-3 py-2 text-sm",
          value: workspaceId,
          onChange: (e) => {
            setWorkspaceId(e.target.value);
            onWorkspaceChange == null ? void 0 : onWorkspaceChange(e.target.value);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("option", { value: "", children: "Pick the new client\u2026" }),
            options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("option", { value: o.id, children: o.label }, o.id))
          ]
        }
      )
    ] }),
    !options.length ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: `text-sm ${ui.muted}`, children: "No client workspaces to set up yet." }) : null,
    api ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(BrandKitStaff, { api, knownInputs: known, intro }, workspaceId) : null
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BrandKitStaff,
  ClientBrandKitStaff,
  DirectionBox,
  EMPTY_DIRECTION,
  KitDirectionBox,
  KitFields,
  directionBody
});
