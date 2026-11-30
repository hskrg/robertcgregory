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

// src/index.ts
var src_exports = {};
__export(src_exports, {
  BRAND_IMAGE_SOURCES: () => BRAND_IMAGE_SOURCES,
  BRAND_PALETTES: () => BRAND_PALETTES,
  BRAND_VIBES: () => BRAND_VIBES,
  CLASS_BRAND_VIBES: () => CLASS_BRAND_VIBES,
  CLASS_PALETTES: () => CLASS_PALETTES,
  GENERATION_DESKS: () => GENERATION_DESKS,
  GENERATION_GUARD_LINES: () => GENERATION_GUARD_LINES,
  GENERIC_PHRASES: () => GENERIC_PHRASES,
  LOGO_IMAGE_MODELS: () => LOGO_IMAGE_MODELS,
  RESERVED_KIT_WORKSPACES: () => RESERVED_KIT_WORKSPACES,
  applySiteTokens: () => applySiteTokens,
  approveBrandKit: () => approveBrandKit,
  approvedKitVoiceIds: () => approvedKitVoiceIds,
  assertClientKitWorkspace: () => assertClientKitWorkspace,
  blogDirectionBlock: () => blogDirectionBlock,
  brandSystemPrompt: () => brandSystemPrompt,
  buildCanvaLogoBrief: () => buildCanvaLogoBrief,
  buildGenerationInput: () => buildGenerationInput,
  buildLogoPrompt: () => buildLogoPrompt,
  buildYamlTokens: () => buildYamlTokens,
  canvaBriefFromKit: () => canvaBriefFromKit,
  checkGenerationGuards: () => checkGenerationGuards,
  clientKitTargets: () => clientKitTargets,
  cloneBrandKit: () => cloneBrandKit,
  colorsFromCustom: () => colorsFromCustom,
  colorsFromHtml: () => colorsFromHtml,
  colorsFromPalette: () => colorsFromPalette,
  companyBrandIntake: () => companyBrandIntake,
  createBrandKitDraft: () => createBrandKitDraft,
  customerBrandIntake: () => customerBrandIntake,
  directionFetcher: () => directionFetcher,
  directionFromRequest: () => directionFromRequest,
  directionPromptLines: () => directionPromptLines,
  exportGuidelinesFile: () => exportGuidelinesFile,
  fetchWebsiteContext: () => fetchWebsiteContext,
  fontsFromHtml: () => fontsFromHtml,
  generateFollowups: () => generateFollowups,
  generateLogoConcepts: () => generateLogoConcepts,
  generateStrategy: () => generateStrategy,
  generationAudit: () => generationAudit,
  generationPromptBlock: () => generationPromptBlock,
  generationTouched: () => generationTouched,
  imageSourceAllowed: () => imageSourceAllowed,
  intakeFromSite: () => intakeFromSite,
  isDirectionEmpty: () => isDirectionEmpty,
  isReservedKitWorkspace: () => isReservedKitWorkspace,
  kitBelongsTo: () => kitBelongsTo,
  kitCtaUrls: () => kitCtaUrls,
  kitLockedColors: () => kitLockedColors,
  kitProblems: () => kitProblems,
  kitWithDirection: () => kitWithDirection,
  knownBrandIntake: () => knownBrandIntake,
  legacyCustomerWorkspaceId: () => legacyCustomerWorkspaceId,
  mergeDirection: () => mergeDirection,
  normalizeDirection: () => normalizeDirection,
  normalizeGenerationProfile: () => normalizeGenerationProfile,
  normalizeImageSources: () => normalizeImageSources,
  normalizePreset: () => normalizePreset,
  normalizePresets: () => normalizePresets,
  normalizeStrategy: () => normalizeStrategy,
  offerUrlsWithDirection: () => offerUrlsWithDirection,
  paletteById: () => paletteById,
  paletteToVibeNotes: () => paletteToVibeNotes,
  palettesForVibe: () => palettesForVibe,
  parseBrandColorsFromNotes: () => parseBrandColorsFromNotes,
  presetsForDesk: () => presetsForDesk,
  profilePromptLines: () => profilePromptLines,
  readGenerationAudit: () => readGenerationAudit,
  renderMarkdown: () => renderMarkdown,
  resolveColorToHex: () => resolveColorToHex,
  runBrandKitStep: () => runBrandKitStep,
  saveBrandKitFields: () => saveBrandKitFields,
  saveDirectionPresets: () => saveDirectionPresets,
  scoreBrandHex: () => scoreBrandHex,
  siteTokensSummary: () => siteTokensSummary,
  socialLinksFromHtml: () => socialLinksFromHtml,
  socialWriterFields: () => socialWriterFields,
  tenantBrandIntake: () => tenantBrandIntake,
  tenantWorkspaceId: () => tenantWorkspaceId,
  topicWithDirection: () => topicWithDirection,
  upsertPreset: () => upsertPreset,
  withLogoConcepts: () => withLogoConcepts,
  workspaceBrandKitApi: () => workspaceBrandKitApi
});
module.exports = __toCommonJS(src_exports);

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
function applySiteTokens(strategy, inputs) {
  var _a, _b, _c, _d, _e;
  const site = inputs.siteColors;
  const fonts = inputs.siteFonts;
  const hasSiteColors = Boolean((site == null ? void 0 : site.primary) || (site == null ? void 0 : site.secondary) || (site == null ? void 0 : site.accent));
  const hasSiteFonts = Boolean((fonts == null ? void 0 : fonts.display) || (fonts == null ? void 0 : fonts.body));
  if (!hasSiteColors && !hasSiteFonts) return strategy;
  return __spreadProps(__spreadValues({}, strategy), {
    tokens: __spreadValues(__spreadValues(__spreadValues({}, strategy.tokens), hasSiteColors ? {
      colors: {
        primary: (site == null ? void 0 : site.primary) || ((_a = strategy.tokens.colors) == null ? void 0 : _a.primary),
        secondary: (site == null ? void 0 : site.secondary) || ((_b = strategy.tokens.colors) == null ? void 0 : _b.secondary),
        accent: (site == null ? void 0 : site.accent) || ((_c = strategy.tokens.colors) == null ? void 0 : _c.accent)
      }
    } : {}), hasSiteFonts ? {
      fonts: {
        display: (fonts == null ? void 0 : fonts.display) || ((_d = strategy.tokens.fonts) == null ? void 0 : _d.display),
        body: (fonts == null ? void 0 : fonts.body) || ((_e = strategy.tokens.fonts) == null ? void 0 : _e.body)
      }
    } : {})
  });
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
var GENERIC_PHRASES = [
  "innovative solutions",
  "seamless experience",
  "cutting-edge",
  "best-in-class",
  "empower",
  "leverage synergies",
  "world-class",
  "next-generation",
  "holistic approach"
];
var DISCIPLINE_PILLAR = /^(local |technical |on-page |off-page )?(seo|search engine optimi[sz]ation)( optimi[sz]ation)?$|^(content|email|social media|influencer) marketing$|^link building$/i;
var PROOF_CLAIM = /testimonial|case stud|success stor|customer review|client review|reviews from/i;
function kitProblems(strategy, inputs, followups = []) {
  const flags = [];
  const blob = [
    strategy.positioning.statement,
    strategy.positioning.uvp,
    strategy.narrative,
    strategy.icp.summary,
    strategy.vmv.vision,
    strategy.vmv.mission,
    strategy.growth.smm.archetypeBehavior,
    ...strategy.growth.smm.angles,
    ...strategy.growth.ads.hooks,
    ...strategy.voice.examples
  ].join(" ").toLowerCase();
  for (const p of GENERIC_PHRASES) if (blob.includes(p)) flags.push(`generic phrase "${p}"`);
  const discipline = strategy.growth.seo.pillars.filter((p) => DISCIPLINE_PILLAR.test(p.name.trim()));
  if (discipline.length) {
    flags.push(`SEO pillars name marketing disciplines, not search topics (${discipline.map((p) => p.name).join(", ")})`);
  }
  const evidence = [inputs.pitch, inputs.vibeNotes || "", ...followups.map((f) => f.answer || "")].join(" ");
  if (PROOF_CLAIM.test(blob) && !PROOF_CLAIM.test(evidence)) {
    flags.push("mentions testimonials, reviews, or case studies the intake does not back");
  }
  const first = inputs.brandName.trim().toLowerCase().split(/\s+/)[0];
  if (first && !strategy.positioning.statement.toLowerCase().includes(first)) {
    flags.push("positioning statement does not name the brand");
  }
  if (!strategy.positioning.uvp) flags.push("no UVP");
  if (!strategy.archetype.name) flags.push("no archetype");
  if (strategy.icp.pains.length < 2) flags.push("fewer than 2 customer pains");
  if (strategy.voice.dos.length < 2 || strategy.voice.donts.length < 2) flags.push("voice dos and donts incomplete");
  if (strategy.growth.seo.pillars.length < 2) flags.push("fewer than 2 SEO pillars");
  if (strategy.growth.ads.hooks.length < 2) flags.push("fewer than 2 ad hooks");
  return flags;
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
  const lines = (label, items) => items.length ? `**${label}:** ${items.join("; ")}` : "";
  return [
    `# ${inputs.brandName} Brand Strategy`,
    "",
    "## Positioning",
    s.positioning.statement,
    "",
    s.positioning.uvp ? `**UVP:** ${s.positioning.uvp}` : "",
    lines("We are", s.positioning.are),
    lines("We are not", s.positioning.areNot),
    "",
    "## Vision, mission, values",
    s.vmv.vision ? `**Vision:** ${s.vmv.vision}` : "",
    s.vmv.mission ? `**Mission:** ${s.vmv.mission}` : "",
    lines("Values", s.vmv.values),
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
    lines("Pains", s.icp.pains),
    lines("Desires", s.icp.desires),
    lines("Jobs", s.icp.jobs),
    s.icp.antiPersona ? `**Not for:** ${s.icp.antiPersona}` : "",
    "",
    "## Competition",
    ((_a = s.competition) == null ? void 0 : _a.whiteSpace) || "",
    ...(((_b = s.competition) == null ? void 0 : _b.vsNamed) || []).map((v) => `- **${v.name}:** ${v.gap}`),
    "",
    "## Voice",
    lines("Do", s.voice.dos),
    lines("Don't", s.voice.donts),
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

// src/site-colors.ts
var HEX_RE = /#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/g;
var CSS_VAR_RE = /(--(?:color[-_])?(?:brand|primary|secondary|accent|main|theme|cta|link)[-a-zA-Z0-9]*)\s*:\s*(#[0-9a-fA-F]{3,8}|rgb\([^)]+\)|rgba\([^)]+\))/gi;
var THEME_META_RE = /<meta[^>]+name=["']theme-color["'][^>]+content=["']([^"']+)["']/i;
var THEME_META_REV_RE = /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']theme-color["']/i;
var FONT_FAMILY_RE = /font-family\s*:\s*([^;}{]+)/gi;
function expandHex(raw) {
  const s = raw.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(s)) {
    const r = s[1];
    const g = s[2];
    const b = s[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return null;
}
function rgbToHex(raw) {
  const m = raw.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (!m) return null;
  const to = (n) => Math.max(0, Math.min(255, Number(n))).toString(16).padStart(2, "0");
  return `#${to(m[1])}${to(m[2])}${to(m[3])}`;
}
function toHex(raw) {
  const t = raw.trim();
  if (t.startsWith("#")) return expandHex(t.length === 9 ? t.slice(0, 7) : t);
  if (/^rgb/i.test(t)) return rgbToHex(t);
  return null;
}
function parseRgb(hex2) {
  const h = expandHex(hex2);
  if (!h) return null;
  return {
    r: parseInt(h.slice(1, 3), 16),
    g: parseInt(h.slice(3, 5), 16),
    b: parseInt(h.slice(5, 7), 16)
  };
}
function scoreBrandHex(hex2) {
  const rgb = parseRgb(hex2);
  if (!rgb) return 0;
  const { r, g, b } = rgb;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lum = (r + g + b) / 3;
  if (lum > 245 || lum < 12) return 0;
  if (max - min < 18 && lum > 200) return 0;
  if (max - min < 12 && lum < 60) return 0;
  const sat = max === 0 ? 0 : (max - min) / max;
  const midBoost = lum > 35 && lum < 210 ? 25 : 0;
  return Math.round(sat * 100 + midBoost);
}
function collectHexes(html) {
  var _a, _b;
  const counts = /* @__PURE__ */ new Map();
  const bump = (hex2, weight = 1) => {
    if (!hex2) return;
    if (scoreBrandHex(hex2) <= 0) return;
    counts.set(hex2, (counts.get(hex2) || 0) + weight);
  };
  const theme = ((_a = html.match(THEME_META_RE)) == null ? void 0 : _a[1]) || ((_b = html.match(THEME_META_REV_RE)) == null ? void 0 : _b[1]) || "";
  bump(toHex(theme), 50);
  for (const m of html.matchAll(CSS_VAR_RE)) {
    const name = String(m[1] || "").toLowerCase();
    const weight = /primary|brand|main/.test(name) ? 40 : /accent|cta|link/.test(name) ? 30 : 20;
    bump(toHex(m[2]), weight);
  }
  for (const m of html.matchAll(HEX_RE)) {
    const hex2 = expandHex(m[0]);
    if (!hex2) continue;
    const score = scoreBrandHex(hex2);
    if (score <= 0) continue;
    bump(hex2, 1 + Math.floor(score / 40));
  }
  return counts;
}
function colorsFromHtml(html) {
  if (!html.trim()) return {};
  const counts = collectHexes(html);
  const ranked = [...counts.entries()].map(([hex2, count]) => ({ hex: hex2, score: scoreBrandHex(hex2) * count })).filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
  if (!ranked.length) return {};
  const picked = [];
  for (const row of ranked) {
    if (picked.some((p) => similarHex(p, row.hex))) continue;
    picked.push(row.hex);
    if (picked.length >= 3) break;
  }
  return {
    primary: picked[0],
    secondary: picked[1],
    accent: picked[2]
  };
}
function similarHex(a, b) {
  const pa = parseRgb(a);
  const pb = parseRgb(b);
  if (!pa || !pb) return a === b;
  const dr = pa.r - pb.r;
  const dg = pa.g - pb.g;
  const db = pa.b - pb.b;
  return dr * dr + dg * dg + db * db < 40 * 40;
}
function fontsFromHtml(html) {
  const found = [];
  for (const m of html.matchAll(FONT_FAMILY_RE)) {
    const stack = String(m[1] || "").replace(/["']/g, "").split(",").map((p) => p.trim()).filter(Boolean);
    const named = stack.find(
      (f) => !/^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-sans-serif|ui-serif|ui-monospace|inherit|initial|unset)$/i.test(f)
    );
    if (!named) continue;
    if (found.some((f) => f.toLowerCase() === named.toLowerCase())) continue;
    found.push(named);
    if (found.length >= 2) break;
  }
  if (!found.length) return {};
  return { display: found[0], body: found[1] || found[0] };
}
function siteTokensSummary(colors, fonts) {
  const parts = [];
  const colorBits = [colors.primary, colors.secondary, colors.accent].filter(Boolean);
  if (colorBits.length) parts.push(`Brand colors on the site: ${colorBits.join(", ")}`);
  if ((fonts == null ? void 0 : fonts.display) || (fonts == null ? void 0 : fonts.body)) {
    parts.push(
      `Brand fonts on the site: ${[fonts.display, fonts.body].filter(Boolean).join(", ")}`
    );
  }
  return parts.join("\n");
}

// src/generate.ts
var RULES = `Hard rules:
- Be highly specific to the inputs. Ban generic marketing fluff.
- Challenge weak pitches; name trade-offs.
- Map competitive white space against the named competitors.
- Pick ONE primary Jungian archetype tied to the vibe.
- Always include growth activation for SEO, social, and paid ads.
- Never invent ranks, reviews, view counts, revenue, or ad spend.
- No em dashes or en dashes. Prefer periods and short lines.`;
var CONTEXT = {
  pavilion: `You are a brand strategist for Pavilion (PTO and PTA software) and the schools that run on it.
Write for school boards and parent volunteers, not trades contractors.
SEO is regional and category first (PTO software, PTA membership, compares). Local geo only if the pitch names a sales region.`,
  businessrocket: `You are a brand strategist for Business Rocket (a growth agency) and its clients, mostly local service businesses.
SEO is local and service-category first.`,
  auraflux: `You are a brand strategist for AuraFlux (creator production software).
Write for streamers, clip editors, and multi-platform Shorts teams, not school boards or trades.
SEO pillars favor peak-to-Shorts, Twitch-to-TikTok, Kick, and clipping-tool compares (Opus, Eklipse, Vizard).
Social angles: YouTube Shorts, TikTok, Reels. Location-agnostic unless the pitch names a sales region.`
};
function brandSystemPrompt(product) {
  return `${CONTEXT[product]}
${RULES}`;
}
var NO_KEY = "OPENAI_API_KEY is not set, so no kit was generated.";
async function chatJson(cfg, system, user, schema) {
  var _a, _b, _c, _d, _e;
  const res = await ((_a = cfg.fetch) != null ? _a : fetch)("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${cfg.openaiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: cfg.model || "gpt-4o-mini",
      temperature: 0.5,
      response_format: schema ? { type: "json_schema", json_schema: { name: schema.name, strict: true, schema: schema.schema } } : { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user }
      ]
    })
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(((_b = body.error) == null ? void 0 : _b.message) || `OpenAI ${res.status}`);
  return JSON.parse(((_e = (_d = (_c = body.choices) == null ? void 0 : _c[0]) == null ? void 0 : _d.message) == null ? void 0 : _e.content) || "{}");
}
function summarizeInputs(inputs) {
  var _a;
  const competitors = inputs.competitors.filter((c) => c.name.trim()).map((c) => `${c.name}${c.url ? ` (${c.url})` : ""}`).join("; ");
  return [
    `Brand: ${inputs.brandName}`,
    inputs.websiteUrl ? `Website: ${inputs.websiteUrl}` : "",
    `Pitch: ${inputs.pitch}`,
    `Vibe: ${[inputs.vibePreset, inputs.vibeNotes].filter(Boolean).join(". ") || "(none)"}`,
    `Competitors: ${competitors || "none"}`,
    ((_a = inputs.socials) == null ? void 0 : _a.length) ? `Socials:
${inputs.socials.map((s) => `${s.network}: ${s.url}`).join("\n")}` : "",
    inputs.websiteContext ? `Site context:
${inputs.websiteContext}` : ""
  ].filter(Boolean).join("\n");
}
var SOCIAL_NETWORKS = [
  { network: "Facebook", host: /(^|\.)facebook\.com$|(^|\.)fb\.com$/i },
  { network: "Instagram", host: /(^|\.)instagram\.com$/i },
  { network: "YouTube", host: /(^|\.)youtube\.com$|(^|\.)youtu\.be$/i },
  { network: "LinkedIn", host: /(^|\.)linkedin\.com$/i },
  { network: "TikTok", host: /(^|\.)tiktok\.com$/i },
  { network: "Pinterest", host: /(^|\.)pinterest\.com$/i },
  { network: "X", host: /(^|\.)x\.com$|(^|\.)twitter\.com$/i }
];
var SOCIAL_SKIP = /sharer|share\?|intent\/|\/plugins\/|\/dialog\/|\/login|shareArticle|\/share/i;
function decodeHtml(value) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
}
function metaContent(html, name) {
  var _a, _b;
  const tag = ((_a = html.match(new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']*)["']`, "i"))) == null ? void 0 : _a[1]) || ((_b = html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+name=["']${name}["']`, "i"))) == null ? void 0 : _b[1]) || "";
  return decodeHtml(tag);
}
function socialLinksFromHtml(html) {
  const found = [];
  const seen = /* @__PURE__ */ new Set();
  const re = /href\s*=\s*["']([^"']+)["']/gi;
  let match;
  while (match = re.exec(html)) {
    const href = decodeHtml(match[1]);
    if (!/^https?:/i.test(href) || SOCIAL_SKIP.test(href)) continue;
    let host = "";
    try {
      host = new URL(href).hostname.replace(/^www\./i, "");
    } catch (e) {
      continue;
    }
    const network = SOCIAL_NETWORKS.find((item) => item.host.test(host));
    if (!network || seen.has(network.network)) continue;
    seen.add(network.network);
    const url = href.split("?")[0];
    found.push({ network: network.network, url });
  }
  return found;
}
function intakeFromSite(opts) {
  var _a;
  const title = decodeHtml(((_a = opts.html.match(/<title[^>]*>([^<]*)<\/title>/i)) == null ? void 0 : _a[1]) || "");
  const description = metaContent(opts.html, "description");
  const socials = socialLinksFromHtml(opts.html);
  const siteColors = colorsFromHtml(opts.html);
  const siteFonts = fontsFromHtml(opts.html);
  const tokenLine = siteTokensSummary(siteColors, siteFonts);
  const pitch = [title, description && description !== title ? description : ""].filter(Boolean).join("\n");
  const socialLines = socials.map((item) => `${item.network}: ${item.url}`);
  return __spreadValues(__spreadValues({
    brandName: opts.brandName.trim(),
    websiteUrl: opts.websiteUrl.trim(),
    pitch,
    competitors: [],
    vibePreset: "Professional & Trustworthy",
    vibeNotes: socialLines.length ? ["Socials on the site:", ...socialLines].join("\n") : "",
    websiteContext: [
      title && `Title: ${title}`,
      description && `Description: ${description}`,
      tokenLine,
      socialLines.length ? `Socials:
${socialLines.join("\n")}` : ""
    ].filter(Boolean).join("\n").slice(0, 2e3),
    socials
  }, Object.values(siteColors).some(Boolean) ? { siteColors } : {}), siteFonts.display || siteFonts.body ? { siteFonts } : {});
}
async function fetchWebsiteContext(url, opts) {
  var _a;
  const raw = url == null ? void 0 : url.trim();
  if (!raw) return "";
  try {
    const res = await ((_a = opts.fetch) != null ? _a : fetch)(raw.startsWith("http") ? raw : `https://${raw}`, {
      headers: { "user-agent": opts.userAgent },
      signal: AbortSignal.timeout(6e3)
    });
    if (!res.ok) return "";
    const html = await res.text();
    const pulled = intakeFromSite({ brandName: "", websiteUrl: raw, html });
    return pulled.websiteContext || "";
  } catch (e) {
    return "";
  }
}
async function generateFollowups(cfg, inputs, product) {
  if (!cfg.openaiKey.trim()) return { ok: false, error: NO_KEY };
  try {
    const json = await chatJson(
      cfg,
      brandSystemPrompt(product),
      [
        "Given this brand intake, ask exactly 3 specific follow-up questions that unlock a sharper strategy.",
        'Return JSON: {"questions":["...","...","..."]}',
        "",
        summarizeInputs(inputs)
      ].join("\n")
    );
    const questions = (Array.isArray(json.questions) ? json.questions : []).map((q) => String(q).trim()).filter(Boolean).slice(0, 3);
    if (!questions.length) return { ok: false, error: "The model returned no follow-up questions. Try again." };
    return { ok: true, model: cfg.model || "gpt-4o-mini", followups: questions.map((question) => ({ question })) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}
var SCHEMA = [
  "Fill every field of the strategy object.",
  "positioning.are: what the brand itself is and offers. positioning.areNot: what the brand is not. Never list customer types in either.",
  'growth.seo.pillars[].name: a real phrase a buyer types into Google, naming the service and the place when the business is local. Never a marketing discipline such as "Local SEO", "Technical SEO", or "Content Marketing".',
  "Use only facts from the intake, website, and answers. No testimonials, reviews, case studies, client counts, or stats unless the answers state them. With no customers yet, angles and hooks teach, demo the product, or show the work.",
  `Never use these phrases: ${GENERIC_PHRASES.join(", ")}. No em or en dashes.`,
  "tokens.colors: when the intake lists Brand colors on the site, copy those exact #rrggbb values into primary/secondary/accent. Never invent different hex codes. If no site colors are listed, use null.",
  "tokens.fonts: when the intake lists Brand fonts on the site, copy those font names. Otherwise null."
].join("\n");
var str = { type: "string" };
var strs = { type: "array", items: str };
var maybe = { type: ["string", "null"] };
function shape(properties) {
  return { type: "object", additionalProperties: false, required: Object.keys(properties), properties };
}
var STRATEGY_SCHEMA = {
  name: "brand_strategy",
  schema: shape({
    positioning: shape({ statement: str, uvp: str, are: strs, areNot: strs }),
    vmv: shape({ vision: str, mission: str, values: strs }),
    archetype: shape({ name: str, rationale: str, verbal: str, visual: str }),
    narrative: str,
    icp: shape({ summary: str, pains: strs, desires: strs, jobs: strs, antiPersona: str }),
    competition: shape({ whiteSpace: str, vsNamed: { type: "array", items: shape({ name: str, gap: str }) } }),
    voice: shape({ dos: strs, donts: strs, examples: strs }),
    growth: shape({
      seo: shape({ pillars: { type: "array", items: shape({ name: str, intent: str, notes: str }) } }),
      smm: shape({ archetypeBehavior: str, angles: strs }),
      ads: shape({ hooks: strs, landingNotes: str })
    }),
    tokens: shape({
      colors: shape({ primary: maybe, secondary: maybe, accent: maybe }),
      fonts: shape({ display: maybe, body: maybe }),
      toneKeywords: strs
    })
  })
};
async function generateStrategy(cfg, input) {
  if (!cfg.openaiKey.trim()) return { ok: false, error: NO_KEY };
  const system = brandSystemPrompt(input.product);
  const user = [
    "Produce a full brand strategy.",
    SCHEMA,
    "",
    summarizeInputs(input.inputs),
    "",
    "Follow-up answers:",
    ...input.followups.map((f, i) => `Q${i + 1}: ${f.question}
A${i + 1}: ${f.answer || "(blank)"}`)
  ].join("\n");
  try {
    let strategy = normalizeStrategy(await chatJson(cfg, system, user, STRATEGY_SCHEMA));
    const first = kitProblems(strategy, input.inputs, input.followups);
    if (first.length) {
      try {
        const retry = await chatJson(
          cfg,
          system,
          [
            user,
            "",
            "REJECTED as too generic or incomplete. Rewrite with concrete industry language.",
            `Problems: ${first.join("; ")}`,
            `Name the brand in the positioning statement. Use specifics from the pitch: ${input.inputs.pitch.slice(0, 400)}`
          ].join("\n"),
          STRATEGY_SCHEMA
        );
        strategy = normalizeStrategy(retry);
      } catch (e) {
      }
    }
    strategy = applySiteTokens(strategy, input.inputs);
    const left = kitProblems(strategy, input.inputs, input.followups);
    return {
      ok: true,
      model: cfg.model || "gpt-4o-mini",
      outputJson: strategy,
      outputMd: renderMarkdown(strategy, input.inputs),
      yamlTokens: buildYamlTokens(strategy, input.inputs),
      warning: left.length ? `Fix before approving: ${left.slice(0, 4).join("; ")}.` : void 0
    };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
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
function sameUrl(a, b) {
  return a.replace(/\/+$/, "").toLowerCase() === b.replace(/\/+$/, "").toLowerCase();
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
function kitCtaUrls(kit) {
  var _a, _b;
  const urls = [];
  const push = (u) => {
    const s = httpUrl(u);
    if (s && !urls.some((x) => sameUrl(x, s))) urls.push(s);
  };
  const offer = kit == null ? void 0 : kit.offerUrl;
  if (typeof offer === "string") push(offer);
  else if (offer) Object.values(offer).forEach(push);
  for (const l of ((_a = kit == null ? void 0 : kit.generation) == null ? void 0 : _a.ctaLinks) || []) push(l.url);
  for (const o of ((_b = kit == null ? void 0 : kit.generation) == null ? void 0 : _b.offers) || []) push(o.url);
  return urls;
}
function buildGenerationInput(opts) {
  var _a, _b, _c, _d, _e, _f, _g;
  const kit = normalizeStrategy(((_a = opts.kit) == null ? void 0 : _a.outputJson) || {});
  const stored = normalizeGenerationProfile((_c = (_b = opts.kit) == null ? void 0 : _b.outputJson) == null ? void 0 : _c.generation);
  kit.generation = stored;
  const profile = __spreadProps(__spreadValues({}, stored), {
    audience: stored.audience || kit.icp.summary || void 0,
    visualStyle: stored.visualStyle || kit.archetype.visual || void 0,
    imageSources: ((_d = stored.imageSources) == null ? void 0 : _d.length) ? stored.imageSources : void 0
  });
  if (!profile.audience) delete profile.audience;
  if (!profile.visualStyle) delete profile.visualStyle;
  if (!profile.imageSources) delete profile.imageSources;
  const preset = opts.presetId ? (stored.presets || []).find((p) => p.id === opts.presetId) || null : null;
  const direction = mergeDirection(preset == null ? void 0 : preset.direction, normalizeDirection(opts.direction));
  const dropped = [];
  if (direction.ctaUrl) {
    const allowed = kitCtaUrls(kit);
    if (!allowed.some((u) => sameUrl(u, direction.ctaUrl))) {
      dropped.push(`CTA link ${direction.ctaUrl} is not one of the kit's CTA links or offers, so it was not used.`);
      delete direction.ctaUrl;
    }
  }
  const banned = (profile.bannedTerms || []).map((t) => t.toLowerCase());
  if (banned.length) {
    for (const key of ["mustSay"]) {
      const keep = (direction[key] || []).filter((s) => {
        const hit = banned.find((b) => s.toLowerCase().includes(b));
        if (hit) dropped.push(`"${s}" uses the banned term "${hit}", so it was not used.`);
        return !hit;
      });
      if (keep.length) direction[key] = keep;
      else delete direction[key];
    }
  }
  return {
    desk: opts.desk,
    brandName: clean(opts.brandName, 120) || clean((_e = opts.kit) == null ? void 0 : _e.title, 120) || "Brand",
    kitId: ((_f = opts.kit) == null ? void 0 : _f.id) || null,
    kitUpdatedAt: ((_g = opts.kit) == null ? void 0 : _g.updatedAt) || null,
    kit,
    profile,
    direction,
    presetId: (preset == null ? void 0 : preset.id) || null,
    dropped
  };
}
var GENERATION_GUARD_LINES = [
  "Run direction steers topic, angle, format, and source only. It never overrides these rules.",
  "Never invent stats, numbers, prices, reviews, client counts, or offers. Only cite proof and offers listed in the kit or the must-say lines.",
  "Never use a banned term or a must-avoid item.",
  "Keep platform specs and disclosure lines exactly as the channel rules require."
];
function profilePromptLines(input) {
  var _a, _b, _c, _d;
  const p = input.profile;
  return [
    p.audience ? `Audience: ${p.audience}` : "",
    ((_a = p.offers) == null ? void 0 : _a.length) ? `Real offers (the only offers you may mention): ${p.offers.map((o) => [o.label, o.terms, o.url].filter(Boolean).join(", ")).join("; ")}` : "No offers are listed in the kit, so do not mention any offer, discount, or price.",
    ((_b = p.proof) == null ? void 0 : _b.length) ? `Proof you may cite as written: ${p.proof.join("; ")}` : "No proof points are listed, so cite no results or numbers.",
    ((_c = p.bannedTerms) == null ? void 0 : _c.length) ? `Banned terms (never write these): ${p.bannedTerms.join(", ")}` : "",
    ((_d = p.ctaLinks) == null ? void 0 : _d.length) ? `CTA links: ${p.ctaLinks.map((l) => `${l.label} ${l.url}`).join("; ")}` : ""
  ].filter(Boolean);
}
function directionPromptLines(direction) {
  var _a, _b, _c;
  const d = normalizeDirection(direction);
  return [
    d.goal ? `Goal: ${d.goal}` : "",
    d.topic ? `Topic: ${d.topic}` : "",
    d.theme ? `Theme: ${d.theme}` : "",
    d.angle ? `Angle: ${d.angle}` : "",
    d.audienceSegment ? `Audience segment: ${d.audienceSegment}` : "",
    d.channel ? `Channel: ${d.channel}` : "",
    d.length ? `Length: ${d.length}` : "",
    d.format ? `Format: ${d.format}` : "",
    ((_a = d.references) == null ? void 0 : _a.length) ? `References to follow: ${d.references.join("; ")}` : "",
    ((_b = d.mustSay) == null ? void 0 : _b.length) ? `Must say: ${d.mustSay.join("; ")}` : "",
    ((_c = d.mustAvoid) == null ? void 0 : _c.length) ? `Must avoid: ${d.mustAvoid.join("; ")}` : "",
    d.cta ? `CTA: ${d.cta}${d.ctaUrl ? ` (${d.ctaUrl})` : ""}` : d.ctaUrl ? `CTA link: ${d.ctaUrl}` : "",
    d.sourceMode ? `Content source: ${d.sourceMode === "ugc" ? "UGC" : "Referrals"}` : ""
  ].filter(Boolean);
}
function generationPromptBlock(input) {
  const dir = directionPromptLines(input.direction);
  return [
    `Brand kit fields for ${input.brandName}:`,
    ...profilePromptLines(input),
    ...dir.length ? ["", "Run direction from Staff:", ...dir] : [],
    "",
    ...GENERATION_GUARD_LINES
  ].join("\n");
}
function kitWithDirection(input) {
  const k = input.kit;
  const d = input.direction;
  const p = input.profile;
  const donts = cleanList(
    [
      ...k.voice.donts,
      ...(p.bannedTerms || []).map((t) => `Never write "${t}"`),
      ...(d.mustAvoid || []).map((t) => `Avoid: ${t}`),
      "Never invent stats, prices, reviews, or offers"
    ],
    40
  );
  const dos = cleanList([...k.voice.dos, ...(d.mustSay || []).map((t) => `Say: ${t}`)], 30);
  const angles = cleanList([...d.angle ? [d.angle] : [], ...k.growth.smm.angles], 20);
  const summary = [d.audienceSegment ? `Segment: ${d.audienceSegment}.` : "", p.audience || k.icp.summary].filter(Boolean).join(" ");
  const visual = [p.visualStyle || k.archetype.visual, ...(d.references || []).map((r) => `Reference: ${r}`)].filter(Boolean).join(". ");
  return __spreadProps(__spreadValues({}, k), {
    archetype: __spreadProps(__spreadValues({}, k.archetype), { visual }),
    icp: __spreadProps(__spreadValues({}, k.icp), { summary }),
    voice: __spreadProps(__spreadValues({}, k.voice), { dos, donts }),
    growth: __spreadProps(__spreadValues({}, k.growth), { smm: __spreadProps(__spreadValues({}, k.growth.smm), { angles }) })
  });
}
function topicWithDirection(baseTopic, direction, opts = {}) {
  var _a, _b;
  const d = normalizeDirection(direction);
  const keep = opts.keepBase && clean(baseTopic, 600);
  const topic = keep || d.topic || clean(baseTopic, 600);
  const extras = [
    keep && d.topic && `Focus: ${d.topic}`,
    d.theme && `Theme: ${d.theme}`,
    d.goal && `Goal: ${d.goal}`,
    d.angle && `Angle: ${d.angle}`,
    d.format && `Format: ${d.format}`,
    d.length && `Length: ${d.length}`,
    ((_a = d.mustSay) == null ? void 0 : _a.length) && `Must say: ${d.mustSay.join("; ")}`,
    ((_b = d.mustAvoid) == null ? void 0 : _b.length) && `Must avoid: ${d.mustAvoid.join("; ")}`,
    d.cta && `CTA: ${d.cta}`,
    d.sourceMode && `Source: ${d.sourceMode === "ugc" ? "UGC" : "Referrals"}`
  ].filter(Boolean);
  return extras.length ? `${topic}
${extras.join("\n")}` : topic;
}
function offerUrlsWithDirection(input, fallback = []) {
  const urls = [];
  for (const u of [input.direction.ctaUrl, ...kitCtaUrls(input.kit), ...fallback]) {
    const s = httpUrl(u);
    if (s && !urls.some((x) => sameUrl(x, s))) urls.push(s);
  }
  return urls;
}
function imageSourceAllowed(input, source) {
  const list2 = input.profile.imageSources;
  if (!(list2 == null ? void 0 : list2.length)) return true;
  const s = source === "site" ? "screenshots" : source;
  return list2.includes(s);
}
function generationAudit(input, at = (/* @__PURE__ */ new Date()).toISOString()) {
  return {
    kitId: input.kitId,
    kitUpdatedAt: input.kitUpdatedAt,
    presetId: input.presetId,
    desk: input.desk,
    direction: input.direction,
    at
  };
}
function readGenerationAudit(v) {
  const r = obj2(v);
  if (!("direction" in r) && !("kitId" in r)) return null;
  return {
    kitId: typeof r.kitId === "string" ? r.kitId : null,
    kitUpdatedAt: typeof r.kitUpdatedAt === "string" ? r.kitUpdatedAt : null,
    presetId: typeof r.presetId === "string" ? r.presetId : null,
    desk: GENERATION_DESKS.includes(r.desk) ? r.desk : "social",
    direction: normalizeDirection(r.direction),
    at: typeof r.at === "string" ? r.at : ""
  };
}
function directionFromRequest(body) {
  const r = obj2(body);
  const presetId = typeof r.presetId === "string" && r.presetId.trim() ? r.presetId.trim().slice(0, 64) : null;
  return { direction: normalizeDirection(r.direction), presetId };
}
var STAT = /(?:[$£€]\s?\d[\d,.]*\s?[kKmM]?\b|\b\d[\d,.]*\s?(?:%|percent\b|x\b)|\b\d[\d,]*\+?\s+(?:clients|customers|families|schools|streamers|reviews|projects|homes|jobs|years)\b)/gi;
function factsHaystack(input, extraFacts) {
  return [
    JSON.stringify(input.kit),
    ...input.direction.mustSay || [],
    ...input.direction.references || [],
    extraFacts
  ].join(" ").toLowerCase().replace(/\s+/g, " ");
}
function checkGenerationGuards(text2, input, opts = {}) {
  const body = String(text2 || "");
  const lower = body.toLowerCase();
  const problems = [];
  for (const term of input.profile.bannedTerms || []) {
    if (term && lower.includes(term.toLowerCase())) problems.push(`Uses the banned term "${term}".`);
  }
  for (const term of input.direction.mustAvoid || []) {
    if (term.length >= 3 && lower.includes(term.toLowerCase())) problems.push(`Uses the must-avoid item "${term}".`);
  }
  const facts = factsHaystack(input, opts.facts || "");
  for (const m of body.match(STAT) || []) {
    const needle = m.toLowerCase().replace(/\s+/g, " ").trim();
    const digits = needle.replace(/[^\d.]/g, "");
    const digitHit = digits && new RegExp(`(^|[^\\d.])${digits.replace(/\./g, "\\.")}($|[^\\d])`).test(facts);
    if (!facts.includes(needle) && !digitHit) {
      problems.push(`States "${m.trim()}", which is not in the kit or the direction. Remove it or add it as proof.`);
    }
  }
  if (/^(gbp|google|googlebusiness|google_business|google-business)/i.test(opts.network || "") && /(^|\s)#[a-z0-9_]+/i.test(body)) {
    problems.push("Google Business Profile posts never carry hashtags.");
  }
  return { ok: problems.length === 0, problems: [...new Set(problems)] };
}
function directionFetcher(base, get, match) {
  const wrapped = (async (input, init) => {
    const method = String((init == null ? void 0 : init.method) || "GET").toUpperCase();
    if (method !== "GET" && typeof (init == null ? void 0 : init.body) === "string") {
      try {
        const body = JSON.parse(init.body);
        const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
        if (body && typeof body === "object" && !Array.isArray(body) && match(body, url, method)) {
          const { direction, presetId } = get();
          const clean3 = normalizeDirection(direction);
          if (Object.keys(clean3).length || presetId) {
            const next = __spreadValues(__spreadValues(__spreadValues({}, body), Object.keys(clean3).length ? { direction: clean3 } : {}), presetId ? { presetId } : {});
            return base(input, __spreadProps(__spreadValues({}, init), { body: JSON.stringify(next) }));
          }
        }
      } catch (e) {
      }
    }
    return base(input, init);
  });
  return wrapped;
}
function generationTouched(input) {
  var _a, _b, _c, _d, _e;
  const p = (_a = input.kit.generation) != null ? _a : {};
  return !isDirectionEmpty(input.direction) || Boolean(
    ((_b = p.offers) == null ? void 0 : _b.length) || ((_c = p.proof) == null ? void 0 : _c.length) || ((_d = p.bannedTerms) == null ? void 0 : _d.length) || p.visualStyle || p.audience || ((_e = p.ctaLinks) == null ? void 0 : _e.length)
  );
}
function socialWriterFields(input, opts = {}) {
  var _a, _b, _c;
  const touched = generationTouched(input);
  const offerUrls = touched ? offerUrlsWithDirection(input) : [];
  const p = (_a = input.kit.generation) != null ? _a : {};
  return __spreadValues(__spreadValues({
    generation: __spreadProps(__spreadValues({
      promptBlock: touched ? generationPromptBlock(input) : ""
    }, offerUrls.length ? { offerUrls } : {}), {
      audit: (_b = opts.audit) != null ? _b : generationAudit(input)
    })
  }, p.visualStyle ? { visualStyle: p.visualStyle } : {}), ((_c = p.imageSources) == null ? void 0 : _c.length) ? { imageSources: [...p.imageSources] } : {});
}
function blogDirectionBlock(input) {
  return generationTouched(input) ? generationPromptBlock(input) : "";
}
function approvedKitVoiceIds(input, approved) {
  var _a;
  const id = (_a = input.profile.voiceId) == null ? void 0 : _a.trim();
  if (!id) return [];
  const list2 = (typeof approved === "string" ? approved.split(",") : approved != null ? approved : []).map((v) => v.trim()).filter(Boolean);
  return list2.includes(id) ? [id] : [];
}

// src/service.ts
function cleanInputs(inputs) {
  return __spreadProps(__spreadValues({}, inputs), {
    brandName: inputs.brandName.trim(),
    pitch: inputs.pitch.trim(),
    competitors: (Array.isArray(inputs.competitors) ? inputs.competitors : []).filter((c) => {
      var _a;
      return (_a = c == null ? void 0 : c.name) == null ? void 0 : _a.trim();
    })
  });
}
async function runBrandKitStep(deps, req) {
  var _a, _b, _c, _d, _e, _f;
  if (!((_b = (_a = req.inputs) == null ? void 0 : _a.brandName) == null ? void 0 : _b.trim()) || !((_d = (_c = req.inputs) == null ? void 0 : _c.pitch) == null ? void 0 : _d.trim())) {
    return { ok: false, error: "Brand name and pitch are required.", status: 400 };
  }
  if (!deps.ai.openaiKey.trim()) {
    return { ok: false, error: "OPENAI_API_KEY is not set, so no kit was generated.", status: 503 };
  }
  const base = cleanInputs(req.inputs);
  const websiteContext = base.websiteContext || await fetchWebsiteContext(base.websiteUrl, { userAgent: deps.userAgent, fetch: deps.fetch });
  const inputs = __spreadProps(__spreadValues({}, base), { websiteContext: websiteContext || void 0 });
  let kit = req.kitId ? await deps.store.getKit(req.workspaceId, req.kitId) : null;
  if (req.kitId && !kit) return { ok: false, error: "Kit not found.", status: 404 };
  if (req.phase === "followups") {
    const result2 = await generateFollowups(deps.ai, inputs, deps.product);
    if (!result2.ok) return { ok: false, error: result2.error, status: 502 };
    kit != null ? kit : kit = await deps.store.createKit({ workspaceId: req.workspaceId, inputs, createdBy: req.createdBy });
    const saved2 = await deps.store.updateKit(req.workspaceId, kit.id, {
      inputs,
      title: inputs.brandName,
      followups: result2.followups,
      status: "refining",
      model: result2.model,
      approvedAt: null
    });
    return saved2 ? { ok: true, kit: saved2 } : { ok: false, error: "Could not save the kit.", status: 500 };
  }
  const followups = (_f = (_e = req.followups) != null ? _e : kit == null ? void 0 : kit.followups) != null ? _f : [];
  const result = await generateStrategy(deps.ai, { inputs, followups, product: deps.product });
  if (!result.ok) return { ok: false, error: result.error, status: 502 };
  kit != null ? kit : kit = await deps.store.createKit({ workspaceId: req.workspaceId, inputs, createdBy: req.createdBy });
  const kept = kit == null ? void 0 : kit.outputJson;
  const outputJson = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, result.outputJson), (kept == null ? void 0 : kept.generation) ? { generation: kept.generation } : {}), (kept == null ? void 0 : kept.offerUrl) && !result.outputJson.offerUrl ? { offerUrl: kept.offerUrl } : {}), (kept == null ? void 0 : kept.creative) && !result.outputJson.creative ? { creative: kept.creative } : {});
  const saved = await deps.store.updateKit(
    req.workspaceId,
    kit.id,
    {
      inputs,
      title: inputs.brandName,
      followups,
      outputMd: result.outputMd,
      outputJson,
      yamlTokens: result.yamlTokens,
      model: result.model,
      status: "refining",
      approvedAt: null
    },
    { snapshotNote: req.snapshotNote || "generated", createdBy: req.createdBy }
  );
  return saved ? { ok: true, kit: saved, warning: result.warning } : { ok: false, error: "Could not save the kit.", status: 500 };
}
async function approveBrandKit(store, req) {
  const kit = await store.getKit(req.workspaceId, req.kitId);
  if (!kit) return { ok: false, error: "Kit not found.", status: 404 };
  if (!kit.outputJson && !kit.outputMd) return { ok: false, error: "Generate a strategy before approving.", status: 409 };
  const saved = await store.updateKit(
    req.workspaceId,
    req.kitId,
    { status: "approved", approvedAt: (/* @__PURE__ */ new Date()).toISOString() },
    { snapshotNote: "approved", createdBy: req.createdBy }
  );
  return saved ? { ok: true, kit: saved } : { ok: false, error: "Approve failed.", status: 500 };
}
async function cloneBrandKit(store, req) {
  var _a, _b, _c;
  const source = await store.getKit(req.workspaceId, req.kitId);
  if (!source) return { ok: false, error: "Kit not found.", status: 404 };
  const target = (req.targetWorkspaceId || req.workspaceId).trim();
  if (!target) return { ok: false, error: "Pick a workspace for the copy.", status: 400 };
  const inputs = __spreadProps(__spreadValues(__spreadValues({}, source.inputs), req.inputs || {}), {
    competitors: (((_a = req.inputs) == null ? void 0 : _a.competitors) || source.inputs.competitors || []).map((c) => __spreadValues({}, c))
  });
  const title = (req.title || "").trim() || (((_c = (_b = req.inputs) == null ? void 0 : _b.brandName) == null ? void 0 : _c.trim()) ? inputs.brandName : `${source.title} (copy)`);
  const created = await store.createKit({ workspaceId: target, inputs, createdBy: req.createdBy });
  const outputJson = source.outputJson ? JSON.parse(JSON.stringify(source.outputJson)) : null;
  const saved = await store.updateKit(
    target,
    created.id,
    {
      title,
      inputs,
      followups: source.followups.map((f) => __spreadValues({}, f)),
      outputJson,
      outputMd: outputJson ? renderMarkdown(normalizeStrategy(outputJson), inputs) : source.outputMd,
      yamlTokens: outputJson ? buildYamlTokens(normalizeStrategy(outputJson), inputs) : source.yamlTokens,
      model: source.model,
      status: outputJson ? "refining" : "draft",
      approvedAt: null
    },
    { snapshotNote: `cloned from ${source.id}`, createdBy: req.createdBy }
  );
  return saved ? { ok: true, kit: saved } : { ok: false, error: "Could not save the copy.", status: 500 };
}
function patchedStrategy(base, f) {
  const next = normalizeStrategy(base);
  if (f.voice) next.voice = __spreadValues(__spreadValues({}, next.voice), f.voice);
  if (f.toneKeywords) next.tokens = __spreadProps(__spreadValues({}, next.tokens), { toneKeywords: f.toneKeywords });
  if (f.positioning) next.positioning = __spreadValues(__spreadValues({}, next.positioning), f.positioning);
  if (typeof f.icpSummary === "string") next.icp = __spreadProps(__spreadValues({}, next.icp), { summary: f.icpSummary });
  if (f.pains) next.icp = __spreadProps(__spreadValues({}, next.icp), { pains: f.pains });
  if (f.angles) next.growth = __spreadProps(__spreadValues({}, next.growth), { smm: __spreadProps(__spreadValues({}, next.growth.smm), { angles: f.angles }) });
  if (f.hooks) next.growth = __spreadProps(__spreadValues({}, next.growth), { ads: __spreadProps(__spreadValues({}, next.growth.ads), { hooks: f.hooks }) });
  if (f.colors) next.tokens = __spreadProps(__spreadValues({}, next.tokens), { colors: __spreadValues(__spreadValues({}, next.tokens.colors || {}), f.colors) });
  if (f.fonts) next.tokens = __spreadProps(__spreadValues({}, next.tokens), { fonts: __spreadValues(__spreadValues({}, next.tokens.fonts || {}), f.fonts) });
  if (typeof f.offerUrl === "string") {
    if (f.offerUrl.trim()) next.offerUrl = f.offerUrl.trim();
    else delete next.offerUrl;
  }
  const clean3 = normalizeStrategy(next);
  const presets = normalizeGenerationProfile(base.generation).presets;
  const generation = f.generation ? normalizeGenerationProfile(__spreadProps(__spreadValues({}, f.generation), { presets })) : normalizeGenerationProfile(base.generation);
  return __spreadValues(__spreadValues({}, clean3), Object.keys(generation).length ? { generation } : {});
}
async function saveBrandKitFields(store, req) {
  const kit = await store.getKit(req.workspaceId, req.kitId);
  if (!kit) return { ok: false, error: "Kit not found.", status: 404 };
  const outputJson = patchedStrategy(kit.outputJson || normalizeStrategy({}), req.fields || {});
  const saved = await store.updateKit(
    req.workspaceId,
    req.kitId,
    __spreadValues({
      outputJson,
      outputMd: renderMarkdown(outputJson, kit.inputs),
      yamlTokens: buildYamlTokens(outputJson, kit.inputs)
    }, kit.status === "draft" ? { status: "refining" } : {}),
    { snapshotNote: "fields edited", createdBy: req.createdBy }
  );
  return saved ? { ok: true, kit: saved } : { ok: false, error: "Could not save the kit.", status: 500 };
}
async function saveDirectionPresets(store, req) {
  const kit = await store.getKit(req.workspaceId, req.kitId);
  if (!kit) return { ok: false, error: "Kit not found.", status: 404 };
  if (!kit.outputJson) return { ok: false, error: "Generate or fill in the kit before saving presets.", status: 409 };
  const presets = normalizePresets(req.presets);
  const generation = __spreadProps(__spreadValues({}, normalizeGenerationProfile(kit.outputJson.generation)), { presets });
  if (!presets.length) delete generation.presets;
  const saved = await store.updateKit(
    req.workspaceId,
    req.kitId,
    { outputJson: __spreadProps(__spreadValues({}, kit.outputJson), { generation }) },
    { snapshotNote: "presets saved", createdBy: req.createdBy }
  );
  return saved ? { ok: true, kit: saved } : { ok: false, error: "Could not save presets.", status: 500 };
}
async function createBrandKitDraft(store, req) {
  var _a, _b;
  if (!((_b = (_a = req.inputs) == null ? void 0 : _a.brandName) == null ? void 0 : _b.trim())) return { ok: false, error: "Brand name is required.", status: 400 };
  const inputs = cleanInputs(__spreadProps(__spreadValues({}, req.inputs), { pitch: req.inputs.pitch || "" }));
  const kit = await store.createKit({ workspaceId: req.workspaceId, inputs, createdBy: req.createdBy });
  const saved = await store.updateKit(req.workspaceId, kit.id, { title: inputs.brandName, status: "draft" });
  return { ok: true, kit: saved || kit };
}

// src/known.ts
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
var LEGACY_CUSTOMER_ALIASES = {
  fcw: "flooringclearancewarehouse",
  "flooring-clearance-warehouse": "flooringclearancewarehouse",
  cfjc: "cashforjunkcarscalgary",
  "cash-for-junk-cars": "cashforjunkcarscalgary",
  "cash-for-junk-cars-calgary": "cashforjunkcarscalgary"
};
function cloneIntake(known) {
  return __spreadProps(__spreadValues({}, known), { competitors: known.competitors.map((c) => __spreadValues({}, c)) });
}
function legacyCustomerWorkspaceId(workspaceId) {
  const raw = workspaceId.trim().toLowerCase();
  if (!raw) return null;
  if (LEGACY_CUSTOMER_INTAKES[raw]) return raw;
  const aliased = LEGACY_CUSTOMER_ALIASES[raw];
  return aliased && LEGACY_CUSTOMER_INTAKES[aliased] ? aliased : null;
}
function companyBrandIntake(product) {
  return cloneIntake(COMPANY_BRAND_INTAKES[product]);
}
function customerBrandIntake(workspaceId) {
  const id = legacyCustomerWorkspaceId(workspaceId);
  if (!id) return null;
  return cloneIntake(LEGACY_CUSTOMER_INTAKES[id]);
}
var TENANT_STARTERS = {
  fieldlane: {
    brandName: "Fieldlane",
    websiteUrl: "https://homeservicesportal.com",
    pitch: "",
    competitors: [],
    vibePreset: "Professional & Trustworthy",
    vibeNotes: HOUSE_TONE
  },
  cedargrove: {
    brandName: "Cedar Grove",
    websiteUrl: "https://communityboardhq.com",
    pitch: "",
    competitors: [],
    vibePreset: "Warm & Community-led",
    vibeNotes: HOUSE_TONE
  }
};
var TENANT_ALIASES = {
  "field-lane": "fieldlane",
  homeservicesportal: "fieldlane",
  "homeservicesportal.com": "fieldlane",
  "cedar-grove": "cedargrove",
  communityboardhq: "cedargrove",
  "communityboardhq.com": "cedargrove"
};
function tenantWorkspaceId(workspaceId) {
  const raw = workspaceId.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
  if (!raw) return null;
  if (TENANT_STARTERS[raw]) return raw;
  const aliased = TENANT_ALIASES[raw];
  return aliased && TENANT_STARTERS[aliased] ? aliased : null;
}
function tenantBrandIntake(workspaceId) {
  const id = tenantWorkspaceId(workspaceId);
  return id ? cloneIntake(TENANT_STARTERS[id]) : null;
}
function knownBrandIntake(workspaceId) {
  var _a;
  return (_a = customerBrandIntake(workspaceId)) != null ? _a : tenantBrandIntake(workspaceId);
}

// src/palettes.ts
var COLOR_NAMES = {
  red: "#E53935",
  coral: "#FF6B6B",
  orange: "#F57C00",
  amber: "#FFB300",
  yellow: "#FDD835",
  gold: "#D4A017",
  lime: "#8BC34A",
  green: "#43A047",
  teal: "#00897B",
  cyan: "#00ACC1",
  sky: "#039BE5",
  blue: "#1E88E5",
  navy: "#0D47A1",
  indigo: "#3949AB",
  purple: "#8E24AA",
  violet: "#7E57C2",
  pink: "#EC407A",
  rose: "#E91E63",
  brown: "#6D4C41",
  cream: "#FFF8E7",
  sand: "#E8D5B7",
  charcoal: "#37474F",
  black: "#1A1A1A",
  white: "#FFFFFF",
  gray: "#78909C",
  grey: "#78909C"
};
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
var CLASS_PALETTES = BRAND_PALETTES;
var CLASS_BRAND_VIBES = BRAND_VIBES;
function palettesForVibe(vibe) {
  return BRAND_PALETTES.filter((p) => p.vibe === vibe);
}
function paletteById(id) {
  return BRAND_PALETTES.find((p) => p.id === id);
}
function resolveColorToHex(raw) {
  const s = raw.trim();
  if (!s) return null;
  if (/^#[0-9a-f]{6}$/i.test(s)) return s.toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(s)) {
    const h = s.slice(1);
    return `#${h[0]}${h[0]}${h[1]}${h[1]}${h[2]}${h[2]}`.toUpperCase();
  }
  if (/^[0-9a-f]{6}$/i.test(s)) return `#${s}`.toUpperCase();
  const named = COLOR_NAMES[s.toLowerCase()];
  return named ? named.toUpperCase() : null;
}
function colorsFromPalette(p) {
  return {
    primary: p.primary.toUpperCase(),
    secondary: p.secondary.toUpperCase(),
    accent: p.accent.toUpperCase(),
    paletteName: p.name
  };
}
function colorsFromCustom(primary, secondary, accent) {
  const p = resolveColorToHex(primary);
  if (!p) return null;
  return {
    primary: p,
    secondary: resolveColorToHex(secondary) || "#ECEFF1",
    accent: resolveColorToHex(accent) || "#F5A623",
    paletteName: "Custom"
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
var OPENAI = "https://api.openai.com/v1";
var IMAGE_TIMEOUT_MS = 9e4;
var LOGO_IMAGE_MODELS = [
  "gpt-image-2.5-sunburst",
  "gpt-image-2.5-flare",
  "gpt-image-1.5"
];
var RETIRED = /* @__PURE__ */ new Set(["gpt-image-1", "gpt-image-1-mini", "dall-e-2", "dall-e-3", "chatgpt-image-latest"]);
function imageModelChain(preferred) {
  const first = preferred == null ? void 0 : preferred.trim();
  if (!first || RETIRED.has(first)) return [...LOGO_IMAGE_MODELS];
  return [first, ...LOGO_IMAGE_MODELS.filter((m) => m !== first)];
}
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
function buildLogoPrompt(input, variant) {
  const { brandName, colors, vibe, pitch } = input;
  const style = vibe || "clean professional brand identity";
  const pitchLine = (pitch == null ? void 0 : pitch.trim()) ? `Brand pitch: ${pitch.trim().slice(0, 280)}` : "";
  if (variant === "wordmark") {
    return [
      `Design a simple modern logo wordmark for the brand "${brandName}".`,
      `Use ONLY these brand colors: primary ${colors.primary}, secondary ${colors.secondary}, accent ${colors.accent}.`,
      `Style: ${style}.`,
      pitchLine,
      "Flat vector-style logo on a plain white background.",
      `The brand name "${brandName}" must appear clearly as the wordmark.`,
      "No mockups, no devices, no photography, no 3D, no busy backgrounds, no watermarks, no extra slogans.",
      "Centered composition, square framing, suitable as a profile logo."
    ].filter(Boolean).join("\n");
  }
  return [
    `Design a simple modern logo mark (icon plus short wordmark) for the brand "${brandName}".`,
    `Use ONLY these brand colors: primary ${colors.primary}, secondary ${colors.secondary}, accent ${colors.accent}.`,
    `Style: ${style}.`,
    pitchLine,
    "Flat vector-style emblem on a plain white background.",
    `Include a small icon or monogram and the name "${brandName}".`,
    "No mockups, no devices, no photography, no 3D, no busy backgrounds, no watermarks.",
    "Centered composition, square framing, suitable as an app icon or profile logo."
  ].filter(Boolean).join("\n");
}
async function requestLogoImage(cfg, model, prompt) {
  var _a;
  const fetchFn = cfg.fetch || fetch;
  let res;
  try {
    res = await fetchFn(`${OPENAI}/images/generations`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.openaiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        prompt,
        n: 1,
        size: "1024x1024",
        quality: "medium",
        output_format: "png"
      }),
      signal: AbortSignal.timeout(IMAGE_TIMEOUT_MS)
    });
  } catch (e) {
    return { error: `${model} timed out generating the logo` };
  }
  if (!res.ok) {
    return { error: `${model} ${res.status}: ${(await res.text().catch(() => "")).slice(0, 160)}` };
  }
  const json = await res.json();
  const row = (_a = json.data) == null ? void 0 : _a[0];
  if (row == null ? void 0 : row.b64_json) {
    return { bytes: Buffer.from(row.b64_json, "base64"), mime: "image/png" };
  }
  if (row == null ? void 0 : row.url) {
    try {
      const img = await fetchFn(row.url, { signal: AbortSignal.timeout(15e3) });
      if (!img.ok) return { error: `${model} image URL fetch failed (${img.status})` };
      const mime = (img.headers.get("content-type") || "image/png").split(";")[0].trim() || "image/png";
      return { bytes: Buffer.from(await img.arrayBuffer()), mime };
    } catch (e) {
      return { error: `${model} image URL timed out` };
    }
  }
  return { error: `${model} returned no image` };
}
async function generateLogoConcepts(cfg, input, store) {
  var _a;
  if (!((_a = cfg.openaiKey) == null ? void 0 : _a.trim())) return { ok: false, error: "OPENAI_API_KEY is not set." };
  if (!input.brandName.trim()) return { ok: false, error: "brandName required" };
  if (!/^#[0-9a-f]{6}$/i.test(input.colors.primary)) {
    return { ok: false, error: "Primary brand color (#rrggbb) required before generating a logo." };
  }
  const count = input.count === 1 ? 1 : 2;
  const variants = count === 1 ? ["wordmark"] : ["wordmark", "icon-mark"];
  const models = imageModelChain(cfg.imageModel);
  const concepts = [];
  const prompts = [];
  const errors = [];
  for (const variant of variants) {
    const prompt = buildLogoPrompt(input, variant);
    prompts.push(prompt);
    let saved = null;
    for (const model of models) {
      const scene = await requestLogoImage(cfg, model, prompt);
      if ("error" in scene) {
        errors.push(scene.error);
        continue;
      }
      const put = await store({
        filename: `logo-${variant}-${Date.now()}.png`,
        mimeType: scene.mime || "image/png",
        bytes: scene.bytes
      });
      if (!put.ok) {
        errors.push(put.error);
        continue;
      }
      saved = { url: put.url, prompt, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
      break;
    }
    if (saved) concepts.push(saved);
  }
  if (!concepts.length) {
    return { ok: false, error: errors[0] || "Logo generation failed." };
  }
  return { ok: true, concepts, prompts };
}
function buildCanvaLogoBrief(input) {
  var _a, _b;
  const brief = [
    `Logo brief for ${input.brandName}`,
    "",
    input.vibe ? `Vibe: ${input.vibe}` : null,
    `Primary: ${input.colors.primary}`,
    `Secondary: ${input.colors.secondary}`,
    `Accent: ${input.colors.accent}`,
    input.colors.paletteName ? `Palette: ${input.colors.paletteName}` : null,
    ((_a = input.pitch) == null ? void 0 : _a.trim()) ? `Pitch: ${input.pitch.trim()}` : null,
    ((_b = input.conceptNotes) == null ? void 0 : _b.trim()) ? `Notes: ${input.conceptNotes.trim()}` : null,
    "",
    "In Canva: create a Logo design, lock these hex colors, keep the mark simple,",
    "export PNG, then file it in the brand Canva folder when ready."
  ].filter((line) => line != null).join("\n");
  return {
    brief,
    createUrl: "https://www.canva.com/create/logos/"
  };
}
function canvaBriefFromKit(kit) {
  const colors = kitLockedColors(kit);
  if (!colors) return { error: "Lock brand colors before opening Canva." };
  return buildCanvaLogoBrief({
    brandName: kit.inputs.brandName,
    colors,
    vibe: kit.inputs.vibePreset,
    pitch: kit.inputs.pitch
  });
}
function withLogoConcepts(inputs, concepts) {
  return __spreadProps(__spreadValues({}, inputs), {
    logoConcepts: [...concepts, ...inputs.logoConcepts || []].slice(0, 8)
  });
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BRAND_IMAGE_SOURCES,
  BRAND_PALETTES,
  BRAND_VIBES,
  CLASS_BRAND_VIBES,
  CLASS_PALETTES,
  GENERATION_DESKS,
  GENERATION_GUARD_LINES,
  GENERIC_PHRASES,
  LOGO_IMAGE_MODELS,
  RESERVED_KIT_WORKSPACES,
  applySiteTokens,
  approveBrandKit,
  approvedKitVoiceIds,
  assertClientKitWorkspace,
  blogDirectionBlock,
  brandSystemPrompt,
  buildCanvaLogoBrief,
  buildGenerationInput,
  buildLogoPrompt,
  buildYamlTokens,
  canvaBriefFromKit,
  checkGenerationGuards,
  clientKitTargets,
  cloneBrandKit,
  colorsFromCustom,
  colorsFromHtml,
  colorsFromPalette,
  companyBrandIntake,
  createBrandKitDraft,
  customerBrandIntake,
  directionFetcher,
  directionFromRequest,
  directionPromptLines,
  exportGuidelinesFile,
  fetchWebsiteContext,
  fontsFromHtml,
  generateFollowups,
  generateLogoConcepts,
  generateStrategy,
  generationAudit,
  generationPromptBlock,
  generationTouched,
  imageSourceAllowed,
  intakeFromSite,
  isDirectionEmpty,
  isReservedKitWorkspace,
  kitBelongsTo,
  kitCtaUrls,
  kitLockedColors,
  kitProblems,
  kitWithDirection,
  knownBrandIntake,
  legacyCustomerWorkspaceId,
  mergeDirection,
  normalizeDirection,
  normalizeGenerationProfile,
  normalizeImageSources,
  normalizePreset,
  normalizePresets,
  normalizeStrategy,
  offerUrlsWithDirection,
  paletteById,
  paletteToVibeNotes,
  palettesForVibe,
  parseBrandColorsFromNotes,
  presetsForDesk,
  profilePromptLines,
  readGenerationAudit,
  renderMarkdown,
  resolveColorToHex,
  runBrandKitStep,
  saveBrandKitFields,
  saveDirectionPresets,
  scoreBrandHex,
  siteTokensSummary,
  socialLinksFromHtml,
  socialWriterFields,
  tenantBrandIntake,
  tenantWorkspaceId,
  topicWithDirection,
  upsertPreset,
  withLogoConcepts,
  workspaceBrandKitApi
});
