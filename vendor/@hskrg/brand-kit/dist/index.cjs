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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  BRAND_IMAGE_SOURCES: () => BRAND_IMAGE_SOURCES,
  BRAND_KIT_PACKAGE_VERSION: () => BRAND_KIT_PACKAGE_VERSION,
  BRAND_KIT_PREFLIGHT_CHECKS: () => BRAND_KIT_PREFLIGHT_CHECKS,
  BRAND_KIT_PREFLIGHT_TARGET: () => BRAND_KIT_PREFLIGHT_TARGET,
  BRAND_PALETTES: () => BRAND_PALETTES,
  BRAND_PRODUCTS: () => BRAND_PRODUCTS,
  BRAND_VIBES: () => BRAND_VIBES,
  CLASS_BRAND_VIBES: () => CLASS_BRAND_VIBES,
  CLASS_PALETTES: () => CLASS_PALETTES,
  GENERATION_DESKS: () => GENERATION_DESKS,
  GENERATION_GUARD_LINES: () => GENERATION_GUARD_LINES,
  GENERIC_PHRASES: () => GENERIC_PHRASES,
  KIT_GENERATOR_FAULT_CHECKS: () => KIT_GENERATOR_FAULT_CHECKS,
  LOGO_IMAGE_MODELS: () => LOGO_IMAGE_MODELS,
  RESERVED_KIT_WORKSPACES: () => RESERVED_KIT_WORKSPACES,
  applyBrandKitDirectives: () => applyBrandKitDirectives,
  applySiteTokens: () => applySiteTokens,
  approveBrandKit: () => approveBrandKit,
  approvedKitVoiceIds: () => approvedKitVoiceIds,
  assertClientKitWorkspace: () => assertClientKitWorkspace,
  blogDirectionBlock: () => blogDirectionBlock,
  brandImageRules: () => brandImageRules,
  brandKitCauseContext: () => brandKitCauseContext,
  brandKitCauseInputs: () => brandKitCauseInputs,
  brandKitColorsCheck: () => brandKitColorsCheck,
  brandKitFontsCheck: () => brandKitFontsCheck,
  brandKitGenerator: () => brandKitGenerator,
  brandKitLogoCheck: () => brandKitLogoCheck,
  brandKitOtherBrandTopicsCheck: () => brandKitOtherBrandTopicsCheck,
  brandKitPreflightFingerprint: () => brandKitPreflightFingerprint,
  brandKitPreflightRecord: () => brandKitPreflightRecord,
  brandKitPreflightRegistry: () => brandKitPreflightRegistry,
  brandKitRequiredFieldsCheck: () => brandKitRequiredFieldsCheck,
  brandPreflightSeed: () => brandPreflightSeed,
  brandSystemPrompt: () => brandSystemPrompt,
  buildCanvaLogoBrief: () => buildCanvaLogoBrief,
  buildGenerationInput: () => buildGenerationInput,
  buildLogoPrompt: () => buildLogoPrompt,
  buildYamlTokens: () => buildYamlTokens,
  canvaBriefFromKit: () => canvaBriefFromKit,
  checkGenerationGuards: () => checkGenerationGuards,
  cleanFontName: () => cleanFontName,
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
  findFirstPersonPlural: () => findFirstPersonPlural,
  findWritingTermHits: () => findWritingTermHits,
  firstPersonStrategy: () => firstPersonStrategy,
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
  isValidFontName: () => isValidFontName,
  isValidHexColor: () => isValidHexColor,
  kitBelongsTo: () => kitBelongsTo,
  kitBrandNames: () => kitBrandNames,
  kitCtaUrls: () => kitCtaUrls,
  kitLockedColors: () => kitLockedColors,
  kitProblems: () => kitProblems,
  kitSystemFixNotify: () => kitSystemFixNotify,
  kitTopicLines: () => kitTopicLines,
  kitWithDirection: () => kitWithDirection,
  knownBrandIntake: () => knownBrandIntake,
  legacyCustomerWorkspaceId: () => legacyCustomerWorkspaceId,
  mergeDirection: () => mergeDirection,
  normalizeDirection: () => normalizeDirection,
  normalizeGenerationProfile: () => normalizeGenerationProfile,
  normalizeHexColor: () => normalizeHexColor,
  normalizeImageSources: () => normalizeImageSources,
  normalizePreset: () => normalizePreset,
  normalizePresets: () => normalizePresets,
  normalizeStrategy: () => normalizeStrategy,
  offerUrlsWithDirection: () => offerUrlsWithDirection,
  otherBrandProfileFromKit: () => otherBrandProfileFromKit,
  paletteById: () => paletteById,
  paletteToVibeNotes: () => paletteToVibeNotes,
  palettesForVibe: () => palettesForVibe,
  parseBrandColorsFromNotes: () => parseBrandColorsFromNotes,
  preflightBrandKit: () => preflightBrandKit,
  presetsForDesk: () => presetsForDesk,
  probeBrandKitLogo: () => probeBrandKitLogo,
  profilePromptLines: () => profilePromptLines,
  readGenerationAudit: () => readGenerationAudit,
  readKitSystemFixLink: () => readKitSystemFixLink,
  renderMarkdown: () => renderMarkdown,
  rerunSystemFixedKits: () => rerunSystemFixedKits,
  resolveColorToHex: () => resolveColorToHex,
  runBrandKitStep: () => runBrandKitStep,
  saveBrandKitFields: () => saveBrandKitFields,
  saveDirectionPresets: () => saveDirectionPresets,
  scoreBrandHex: () => scoreBrandHex,
  siteTokensSummary: () => siteTokensSummary,
  socialImageRulesFor: () => socialImageRulesFor,
  socialLinksFromHtml: () => socialLinksFromHtml,
  socialPreflightBrandFromKit: () => socialPreflightBrandFromKit,
  socialWriterFields: () => socialWriterFields,
  tenantBrandIntake: () => tenantBrandIntake,
  tenantWorkspaceId: () => tenantWorkspaceId,
  toFirstPersonSingular: () => toFirstPersonSingular,
  topicWithDirection: () => topicWithDirection,
  upsertPreset: () => upsertPreset,
  voiceDontTerms: () => voiceDontTerms,
  withLogoConcepts: () => withLogoConcepts,
  workspaceBrandKitApi: () => workspaceBrandKitApi
});
module.exports = __toCommonJS(src_exports);

// src/types.ts
var BRAND_PRODUCTS = ["pavilion", "businessrocket", "auraflux", "rcg"];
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
function exportGuidelinesFile(kit2) {
  const strategy = kit2.outputJson ? normalizeStrategy(kit2.outputJson) : null;
  const yaml = kit2.yamlTokens || (strategy ? buildYamlTokens(strategy, kit2.inputs) : "---\n---\n");
  const body = kit2.outputMd || (strategy ? renderMarkdown(strategy, kit2.inputs) : "# Brand guidelines\n");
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

// ../preflight/dist/index.js
var PREFLIGHT_BLOCKER_LABEL = {
  "source-material": "source material",
  "missing-asset": "missing asset",
  "channel-or-brand-rule": "a channel or brand rule",
  "account-or-connection": "an account or connection problem",
  "missing-generator-option": "a missing generator option",
  unknown: "an unknown cause"
};
function directivesKey(directives) {
  const one = (d2) => `${d2.kind}{${Object.keys(d2.set).sort().map((k) => `${k}=${JSON.stringify(d2.set[k])}`).join(",")}}`;
  return [...new Set(directives.map(one))].sort().join(";");
}
function assertPreflightCheck(check) {
  var _a, _b, _c, _d, _e;
  const where = `Preflight check ${(check == null ? void 0 : check.id) || "(no id)"}`;
  if (!check || typeof check.id !== "string" || !/^[a-z0-9][a-z0-9.-]*$/.test(check.id)) throw new Error(`${where}: id must be lowercase dotted words.`);
  if (!Number.isInteger(check.version) || check.version < 1) throw new Error(`${where}: version must be a positive integer.`);
  if (!((_a = check.title) == null ? void 0 : _a.trim())) throw new Error(`${where}: needs a title.`);
  if (!((_b = check.howToPass) == null ? void 0 : _b.trim())) throw new Error(`${where}: needs a plain-language howToPass.`);
  if (!((_c = check.manualFix) == null ? void 0 : _c.trim())) throw new Error(`${where}: needs a suggested manualFix.`);
  if (!((_e = (_d = check.appliesTo) == null ? void 0 : _d.kinds) == null ? void 0 : _e.length)) throw new Error(`${where}: appliesTo.kinds is empty.`);
  if (typeof check.run !== "function") throw new Error(`${where}: run is not a function.`);
  if (!Array.isArray(check.ladder) || check.ladder.length !== 3) throw new Error(`${where}: the ladder needs exactly 3 steps.`);
  const keys = check.ladder.map((s, i) => {
    var _a2, _b2;
    if (!((_a2 = s.label) == null ? void 0 : _a2.trim())) throw new Error(`${where}: ladder step ${i + 1} needs a label.`);
    if (!((_b2 = s.directives) == null ? void 0 : _b2.length)) throw new Error(`${where}: ladder step ${i + 1} has no directives.`);
    return directivesKey(s.directives);
  });
  if (new Set(keys).size !== 3) throw new Error(`${where}: the 3 ladder steps must be different.`);
}
function preflightSourceApplies(check, source) {
  const list2 = check.appliesTo.sources;
  if (!(list2 == null ? void 0 : list2.length)) return true;
  return Boolean(source) && list2.includes(String(source));
}
function preflightSourceNotApplicableReason(source, label) {
  const words = label ? label(source) : String(source || "unknown source").replace(/-/g, " ");
  return `Not applicable: ${words}.`;
}
function createPreflightRegistry(checks = [], opts = {}) {
  const byId = /* @__PURE__ */ new Map();
  const scope = (check) => {
    var _a;
    if (!((_a = check.appliesTo.sources) == null ? void 0 : _a.length)) return check;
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
  const registry = {
    register(check) {
      assertPreflightCheck(check);
      if (check.appliesTo.sources && (!check.appliesTo.sources.length || check.appliesTo.sources.some((x) => !/^[a-z0-9][a-z0-9-]*$/.test(String(x))))) {
        throw new Error(`Preflight check ${check.id}: appliesTo.sources must be non-empty lowercase ids.`);
      }
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, scope(check));
      return registry;
    },
    get: (id) => byId.get(id),
    all: () => [...byId.values()],
    forTarget(kind, channel) {
      const ch = String(channel || "").toLowerCase();
      return [...byId.values()].filter(
        (c) => {
          var _a;
          return c.appliesTo.kinds.includes(kind) && (!((_a = c.appliesTo.channels) == null ? void 0 : _a.length) || ch && c.appliesTo.channels.includes(ch));
        }
      );
    }
  };
  for (const c of checks) registry.register(c);
  return registry;
}
var PREFLIGHT_CAUSE_MAX = 30;
var PREFLIGHT_CAUSE_ATTEMPTS_MAX = 20;
var INPUT_KEYS_MAX = 12;
function cut(text2, max) {
  return String(text2 != null ? text2 : "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[email]").slice(0, max);
}
function safeCauseInputs(raw) {
  const out = {};
  for (const [k, v] of Object.entries(raw || {})) {
    if (Object.keys(out).length >= INPUT_KEYS_MAX) break;
    const key = String(k).slice(0, 40);
    if (v === null || typeof v === "boolean") out[key] = v;
    else if (typeof v === "number") {
      if (Number.isFinite(v)) out[key] = Math.round(v * 100) / 100;
    } else if (typeof v === "string") {
      if (v.length <= 40 && !v.includes("@") && !/\d{7,}/.test(v)) out[key] = v;
    }
  }
  return out;
}
function safeCauseMeasured(v) {
  if (v === null || v === void 0) return null;
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v !== "string") return null;
  if (v.length > 40 || v.includes("@") || /\d{7,}/.test(v)) return null;
  return cut(v, 40);
}
function safeCauseLimit(v) {
  const out = safeCauseMeasured(v);
  return typeof out === "boolean" ? String(out) : out;
}
function scrubCause(c) {
  return __spreadProps(__spreadValues({}, c), {
    title: cut(c.title, 120),
    desk: cut(c.desk, 40),
    brand: cut(c.brand, 60),
    workspace: cut(c.workspace, 80),
    itemId: cut(c.itemId, 120),
    generator: safeGenerator(c.generator),
    inputs: safeCauseInputs(c.inputs),
    measured: safeCauseMeasured(c.measured),
    limit: safeCauseLimit(c.limit),
    reason: cut(c.reason, 200),
    attempts: (c.attempts || []).map((s) => {
      const out = __spreadProps(__spreadValues({}, s), { changed: cut(s.changed, 200) });
      if ("measured" in s) out.measured = safeCauseMeasured(s.measured);
      if ("reason" in s) out.reason = cut(s.reason, 200);
      return out;
    })
  });
}
function safeGenerator(g) {
  if (!g || typeof g !== "object") return null;
  const r = g;
  const fn = cut(r.fn, 80).trim();
  if (!fn) return null;
  const opt = (k, max = 80) => typeof r[k] === "string" && String(r[k]).trim() ? { [k]: cut(r[k], max).trim() } : {};
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({ fn }, opt("pkg")), opt("version", 40)), opt("template")), opt("promptHash", 64)), opt("model", 60));
}
function preflightCausesFromAttempts(opts) {
  var _a;
  const ctx = opts.context || {};
  const causes = /* @__PURE__ */ new Map();
  for (const a of opts.attempts) {
    const failing = new Map(a.failures.map((f) => [f.checkId, f]));
    for (const [id, cause] of causes) {
      const step3 = a.steps.find((s) => s.checkId === id);
      const still = failing.get(id);
      cause.attempts.push(__spreadValues(__spreadValues({
        via: "retry",
        n: a.n,
        at: a.at,
        changed: a.error ? "The retry errored; nothing changed." : step3 ? `Step ${step3.step}: ${step3.label}` : "Nothing for this check (another check was being fixed).",
        passed: !still
      }, still ? { measured: safeCauseMeasured(still.measured), reason: cut(still.reason, 200) } : {}), a.error ? { reason: cut(a.error, 200) } : {}));
    }
    for (const f of a.failures) {
      if (causes.has(f.checkId)) continue;
      const input = opts.inputAt ? opts.inputAt(a.n) : void 0;
      const gen = typeof ctx.generator === "function" ? input !== void 0 ? ctx.generator(f.checkId, input) : null : (_a = ctx.generator) != null ? _a : null;
      let inputs = {};
      try {
        inputs = ctx.inputs && input !== void 0 ? safeCauseInputs(ctx.inputs(input, f.checkId)) : {};
      } catch (e) {
        inputs = {};
      }
      causes.set(f.checkId, __spreadProps(__spreadValues({
        checkId: f.checkId,
        version: f.version,
        title: cut(f.title, 120),
        desk: cut(ctx.desk || "", 40),
        brand: cut(ctx.brand || "", 60),
        workspace: cut(ctx.workspace || "", 80),
        itemId: cut(ctx.itemId || "", 120),
        kind: opts.target.kind
      }, opts.target.channel ? { channel: opts.target.channel } : {}), {
        generator: safeGenerator(gen),
        inputs,
        measured: safeCauseMeasured(f.measured),
        limit: safeCauseLimit(f.limit),
        reason: cut(f.reason, 200),
        blocker: f.blocker,
        at: a.at,
        attempts: [
          {
            via: a.n === 0 ? opts.recheck ? "recheck" : "create" : "retry",
            n: a.n,
            at: a.at,
            changed: a.n === 0 ? opts.recheck ? "Checked again." : "First check." : "A retry for another check brought this one in.",
            passed: false,
            measured: safeCauseMeasured(f.measured),
            reason: cut(f.reason, 200)
          }
        ]
      }));
    }
  }
  return [...causes.values()].slice(0, PREFLIGHT_CAUSE_MAX);
}
var stepKey = (s) => `${s.via}|${s.n}|${s.at}`;
function capSteps(steps) {
  if (steps.length <= PREFLIGHT_CAUSE_ATTEMPTS_MAX) return steps;
  return [steps[0], ...steps.slice(steps.length - (PREFLIGHT_CAUSE_ATTEMPTS_MAX - 1))];
}
function mergePreflightCauses(previous, next, at) {
  const prev = (previous || []).filter((c) => c && typeof c === "object" && c.checkId);
  if (!prev.length) return next.map((c) => __spreadProps(__spreadValues({}, c), { attempts: capSteps([...c.attempts]) }));
  const out = prev.map(scrubCause);
  const byId = new Map(out.map((c) => [c.checkId, c]));
  const seenNow = /* @__PURE__ */ new Set();
  for (const n of next) {
    seenNow.add(n.checkId);
    const old = byId.get(n.checkId);
    if (!old) {
      out.push(__spreadProps(__spreadValues({}, n), { attempts: [...n.attempts] }));
      byId.set(n.checkId, out[out.length - 1]);
      continue;
    }
    const have = new Set(old.attempts.map(stepKey));
    for (const s of n.attempts) if (!have.has(stepKey(s))) old.attempts.push(s);
    if (!old.generator && n.generator) old.generator = n.generator;
    if (!Object.keys(old.inputs || {}).length && Object.keys(n.inputs).length) old.inputs = n.inputs;
    for (const k of ["desk", "brand", "workspace", "itemId"]) if (!old[k] && n[k]) old[k] = n[k];
  }
  for (const c of out) {
    if (seenNow.has(c.checkId)) continue;
    const last = c.attempts[c.attempts.length - 1];
    if (last && last.passed) continue;
    if (c.attempts.some((s) => s.at === at && s.via === "recheck")) continue;
    c.attempts.push({ via: "recheck", n: 0, at, changed: "Checked again.", passed: true });
  }
  return out.map((c) => __spreadProps(__spreadValues({}, c), { attempts: capSteps(c.attempts) })).slice(-PREFLIGHT_CAUSE_MAX);
}
function readPreflightCauses(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.filter((c) => Boolean(c && typeof c === "object" && typeof c.checkId === "string" && Array.isArray(c.attempts)));
}
var PREFLIGHT_MAX_RETRIES = 3;
function safePreflightText(text2, max = 500) {
  return String(text2 || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").slice(0, max);
}
async function runPreflight(registry, input, target, opts = {}) {
  const checks = registry.forTarget(target.kind, target.channel);
  const failures = [];
  const requiredPassed = [];
  for (const check of checks) {
    const f = await runOne(check, input, opts, requiredPassed);
    if (f) failures.push(f);
  }
  return { pass: failures.length === 0, checks: checks.map((c) => `${c.id}@${c.version}`), failures, requiredPassed };
}
async function runOne(check, input, opts = {}, requiredPassed = []) {
  var _a, _b, _c, _d;
  try {
    const r = await check.run(input);
    if (r.notApplicable) {
      if (check.required) requiredPassed.push(check.id);
      return null;
    }
    if (r.skipped && (r.missingFact && check.requireFacts && opts.requireFacts || check.required)) {
      return {
        checkId: check.id,
        version: check.version,
        title: check.title,
        measured: "not measured",
        limit: "measured",
        reason: `Not measured, so not passed: ${r.reason || "the fact this check needs is missing."} This check must be measured before approve or publish.`,
        blocker: check.required ? (_a = r.blocker) != null ? _a : check.ladder[0].blocker : "unknown"
      };
    }
    if (r.pass && !r.skipped && check.required) requiredPassed.push(check.id);
    if (r.pass || r.skipped) return null;
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: (_b = r.measured) != null ? _b : null,
      limit: (_c = r.limit) != null ? _c : null,
      reason: r.reason || `${check.title} failed.`,
      blocker: (_d = r.blocker) != null ? _d : check.ladder[0].blocker
    };
  } catch (err) {
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: null,
      limit: null,
      reason: `The check itself errored: ${safePreflightText(err instanceof Error ? err.message : String(err), 300)}`,
      blocker: "unknown"
    };
  }
}
function nextDirectives(registry, failures, n, tried, usedSteps, skip2) {
  var _a, _b;
  for (let bump = 0; bump < PREFLIGHT_MAX_RETRIES; bump++) {
    const steps = [];
    const directives = [];
    const skipped = [];
    for (const f of failures) {
      const check = registry.get(f.checkId);
      if (!check) continue;
      const floor = ((_a = usedSteps.get(f.checkId)) != null ? _a : 0) + 1;
      let idx = Math.max(n, floor) + bump;
      while (idx <= 3 && skip2) {
        const why = skip2(f.checkId, idx, check.ladder[idx - 1]);
        if (!why) break;
        skipped.push({ checkId: f.checkId, step: idx, label: check.ladder[idx - 1].label, reason: why.reason, blocker: (_b = why.blocker) != null ? _b : "missing-generator-option" });
        idx++;
      }
      if (idx > 3) continue;
      const step3 = check.ladder[idx - 1];
      steps.push({ checkId: f.checkId, step: idx, label: step3.label });
      directives.push(...step3.directives);
    }
    if (!directives.length) return skipped.length ? { directives, steps, key: "", skipped } : null;
    const key = directivesKey(directives);
    if (!tried.has(key)) return { directives, steps, key, skipped };
  }
  return null;
}
function plainValue(v) {
  if (v === null || v === void 0 || v === "") return "";
  return typeof v === "number" ? String(Math.round(v * 100) / 100) : String(v);
}
function whyFailedText(f) {
  const m = plainValue(f.measured);
  const l = plainValue(f.limit);
  const reason = f.reason.trim();
  if (!m && !l) return reason;
  if (m && reason.includes(m) || l && reason.includes(l)) return reason;
  return `${reason} (measured ${m || "unknown"}, limit ${l || "unknown"}).`;
}
function reviewItem(registry, last, attempts, allSkipped = []) {
  var _a, _b, _c, _d, _e, _f;
  const check = registry.get(last.checkId);
  const retries = [];
  for (const a of attempts) {
    if (a.n === 0) continue;
    const step3 = a.steps.find((s) => s.checkId === last.checkId);
    const stillFailing = a.failures.find((f) => f.checkId === last.checkId);
    const unsupported2 = (a.unsupported || []).filter((u) => {
      var _a2;
      return !step3 || ((_a2 = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _a2.directives.some((d2) => directivesKey([d2]) === directivesKey([u.directive])));
    });
    let blocker2 = (_a = stillFailing == null ? void 0 : stillFailing.blocker) != null ? _a : last.blocker;
    let stillFailed;
    if (a.error) {
      blocker2 = "unknown";
      stillFailed = `The retry errored: ${a.error}`;
    } else if (unsupported2.length) {
      blocker2 = (_b = unsupported2[0].blocker) != null ? _b : "missing-generator-option";
      stillFailed = unsupported2.map((u) => u.reason).join(" ");
    } else if (stillFailing) {
      blocker2 = step3 ? stillFailing.blocker !== last.blocker ? stillFailing.blocker : (_d = (_c = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _c.blocker) != null ? _d : stillFailing.blocker : stillFailing.blocker;
      stillFailed = whyFailedText(stillFailing);
    } else {
      stillFailed = "Passed on this retry, but a later retry for another check brought it back.";
    }
    retries.push({ n: a.n, changed: step3 ? `Step ${step3.step}: ${step3.label}` : "Nothing for this check (another check was being fixed).", stillFailed, blocker: blocker2 });
  }
  const skipped = allSkipped.filter((s) => s.checkId === last.checkId).sort((a, b) => a.step - b.step);
  const blocker = retries.length ? retries[retries.length - 1].blocker : skipped.length ? skipped[skipped.length - 1].blocker : last.blocker;
  const skippedText = skipped.length ? ` Skipped for a missing generator option: ${skipped.map((s) => `step ${s.step} (${s.label})`).join(", ")}.` : "";
  const summary = retries.length ? `${retries.length} automatic ${retries.length === 1 ? "retry" : "retries"} did not fix it.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : skipped.length ? `No automatic retry could run: every remaining step needs a generator option this desk does not have.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : `No automatic retry was available here (the generator was not called). The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.`;
  return {
    checkId: last.checkId,
    version: last.version,
    title: last.title,
    whyFailed: whyFailedText(last),
    measured: last.measured,
    limit: last.limit,
    whyNotAutomatic: __spreadValues({ blocker, summary, retries }, skipped.length ? { skipped } : {}),
    whatItTakes: { criteria: (_e = check == null ? void 0 : check.howToPass) != null ? _e : last.reason, manualFix: (_f = check == null ? void 0 : check.manualFix) != null ? _f : "" }
  };
}
function buildPreflightRecord(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const last = opts.attempts[opts.attempts.length - 1];
  const review = opts.pass ? [] : last.failures.map((f) => reviewItem(opts.registry, f, opts.attempts, opts.skipped));
  const at = ((_a = opts.at) != null ? _a : /* @__PURE__ */ new Date()).toISOString();
  const prevCauses = (_c = (_b = opts.cause) == null ? void 0 : _b.previous) == null ? void 0 : _c.causes;
  let causes = [];
  try {
    const fresh = preflightCausesFromAttempts({
      attempts: opts.attempts,
      target: opts.target,
      context: (_d = opts.cause) == null ? void 0 : _d.context,
      inputAt: (_e = opts.cause) == null ? void 0 : _e.inputAt,
      recheck: Boolean((_f = opts.cause) == null ? void 0 : _f.previous)
    });
    causes = mergePreflightCauses(prevCauses, fresh, ((_g = opts.attempts[0]) == null ? void 0 : _g.at) || at);
  } catch (e) {
    causes = prevCauses ? [...prevCauses] : [];
  }
  return __spreadValues(__spreadValues(__spreadValues({
    schema: 1,
    status: opts.pass ? "passed" : "needs_review",
    target: opts.target,
    fingerprint: opts.fingerprint,
    checks: opts.checks,
    attempts: opts.attempts,
    review,
    howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`),
    at
  }, ((_h = opts.skipped) == null ? void 0 : _h.length) ? { skipped: [...opts.skipped] } : {}), opts.requiredPassed ? { requiredPassed: [...opts.requiredPassed] } : {}), (causes == null ? void 0 : causes.length) ? { causes } : {});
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
function preflightHash(text2) {
  return sha256Hex(text2);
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
function renderPreflightMarkdown(record, item) {
  var _a;
  const lines = [
    `Preflight needs review: **${item.title || item.id}**${item.brand ? ` (${item.brand}${item.desk ? `, ${item.desk}` : ""})` : ""}.`,
    "",
    item.url ? `Item: ${item.url} (post id ${item.id})` : `Item: post id ${item.id}`,
    `Target: ${record.target.kind}${record.target.channel ? ` on ${record.target.channel}` : ""}. Attempts: ${record.attempts.length} (1 check + ${Math.max(0, record.attempts.length - 1)} retries).`,
    ""
  ];
  for (const r of record.review) {
    lines.push(`### ${r.title} (${r.checkId} v${r.version})`, "");
    lines.push(`**1. Why it failed:** ${r.whyFailed}`, "");
    lines.push(`**2. Why it can't pass automatically:** ${r.whyNotAutomatic.summary}`);
    for (const t of r.whyNotAutomatic.retries) {
      lines.push(`- Retry ${t.n}: ${t.changed}. Still failed: ${t.stillFailed} Blocker: ${(_a = PREFLIGHT_BLOCKER_LABEL[t.blocker]) != null ? _a : t.blocker}.`);
    }
    lines.push("", `**3. What it takes to pass:** ${r.whatItTakes.criteria}`);
    if (r.whatItTakes.manualFix) lines.push(`Suggested manual fix: ${r.whatItTakes.manualFix}`);
    lines.push("");
  }
  return lines.join("\n").trim();
}
function newPreflightJob(itemId, opts = {}) {
  var _a, _b;
  const at = ((_a = opts.now) != null ? _a : /* @__PURE__ */ new Date()).toISOString();
  return __spreadValues({
    schema: 1,
    key: `${itemId}@${at}`,
    stage: (_b = opts.stage) != null ? _b : "draft",
    status: "queued",
    startedAt: at,
    attempts: [],
    tried: [],
    usedSteps: {},
    checks: []
  }, opts.reason ? { reason: opts.reason } : {});
}
async function stepPreflightJob(opts) {
  var _a, _b;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const job = __spreadProps(__spreadValues({}, opts.job), { status: "running", attempts: [...opts.job.attempts], tried: [...opts.job.tried], usedSteps: __spreadValues({}, opts.job.usedSteps) });
  let input = opts.input;
  const finish = (pass3) => {
    var _a2;
    return {
      job,
      input,
      record: buildPreflightRecord(__spreadValues({
        registry: opts.registry,
        target: opts.target,
        attempts: job.attempts,
        checks: job.checks,
        pass: pass3,
        fingerprint: opts.fingerprint(input),
        at: now()
      }, opts.cause || opts.previous ? { cause: { context: opts.cause, inputAt: () => input, previous: (_a2 = opts.previous) != null ? _a2 : null } } : {}))
    };
  };
  if (!job.attempts.length) {
    const run = await runPreflight(opts.registry, input, opts.target);
    job.checks = run.checks;
    job.attempts.push({ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures });
    return run.pass ? finish(true) : { job, input, record: null };
  }
  const last = job.attempts[job.attempts.length - 1];
  const max = Math.min((_b = opts.maxRetries) != null ? _b : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  if (!last.failures.length) return finish(true);
  const n = job.attempts.length;
  if (n > max) return finish(false);
  const pick = nextDirectives(opts.registry, last.failures, n, new Set(job.tried), new Map(Object.entries(job.usedSteps)));
  if (!pick) return finish(false);
  job.tried.push(pick.key);
  for (const s of pick.steps) job.usedSteps[s.checkId] = s.step;
  const attempt = { n, at: now().toISOString(), directives: pick.directives, steps: pick.steps, failures: last.failures };
  try {
    const applied = await opts.apply(input, pick.directives, last.failures, n);
    input = applied.input;
    if (applied.unsupported.length) attempt.unsupported = applied.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
    if (opts.refresh) input = await opts.refresh(input).catch(() => input);
    const run = await runPreflight(opts.registry, input, opts.target);
    job.checks = run.checks;
    attempt.failures = run.failures;
  } catch (err) {
    attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
  }
  job.attempts.push(attempt);
  if (!attempt.failures.length) return finish(true);
  if (job.attempts.length > max) return finish(false);
  return { job, input, record: null };
}
async function preflightNow(opts) {
  var _a;
  let job = newPreflightJob(opts.itemId, { stage: opts.stage, now: (_a = opts.now) == null ? void 0 : _a.call(opts) });
  let input = opts.input;
  for (let i = 0; i <= PREFLIGHT_MAX_RETRIES + 1; i++) {
    const out = await stepPreflightJob(__spreadProps(__spreadValues({}, opts), { job, input, maxRetries: opts.retry === false ? 0 : opts.maxRetries }));
    job = out.job;
    input = out.input;
    if (out.record) return { record: out.record, input };
  }
  throw new Error("Preflight did not finish.");
}
async function announcePreflight(notify, item, e) {
  if (!(notify == null ? void 0 : notify.sink)) return;
  const body = e.event === "failed" ? renderPreflightMarkdown(e.record, { id: item.id, title: item.title, url: notify.itemUrl, brand: notify.brandLabel || notify.brand, desk: notify.desk }) : e.event === "passed" ? "Preflight passed." : "";
  try {
    await notify.sink(__spreadValues(__spreadValues({
      brand: notify.brand,
      brandLabel: notify.brandLabel,
      desk: notify.desk,
      itemId: item.id,
      itemTitle: String(item.title || item.id).replace(/\s+/g, " ").slice(0, 80),
      itemUrl: notify.itemUrl || "",
      checkIds: e.record.review.map((r) => r.checkId),
      body,
      event: e.event
    }, e.by ? { by: e.by } : {}), e.reason ? { reason: e.reason } : {}));
  } catch (err) {
    console.error("[preflight] board card failed", err instanceof Error ? err.message.slice(0, 200) : "failed");
  }
}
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
var ESC = /[.*+?^${}()|[\]\\]/g;
function excerptAround(text2, index, len) {
  const start = Math.max(0, index - 30);
  return text2.slice(start, index + len + 30).replace(/\s+/g, " ").trim();
}
function findWritingTermHits(text2, terms) {
  const hits = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of terms || []) {
    const term = String(raw || "").trim();
    if (term.length < 3 || seen.has(term.toLowerCase())) continue;
    const re = new RegExp(`(^|[^\\p{L}\\p{N}-])(${term.replace(ESC, "\\$&").replace(/\s+/g, "\\s+")})(?=$|[^\\p{L}\\p{N}-])`, "iu");
    const m = re.exec(text2);
    if (m) {
      seen.add(term.toLowerCase());
      hits.push({ term, excerpt: excerptAround(text2, m.index + m[1].length, m[2].length) });
    }
  }
  return hits;
}
function voiceDontTerms(donts) {
  const out = [];
  for (const d2 of donts || []) {
    for (const m of String(d2 || "").matchAll(/["“”']([^"“”']{3,40})["“”']/g)) out.push(m[1].trim());
  }
  return [...new Set(out)];
}
var PLURAL = /\b(we|we're|we've|we'll|we'd|our|ours|ourselves|us)\b/gi;
var URLISH = /\]\([^)]*\)|https?:\/\/[^\s<>"')\]]+|\b[\w.-]+@[\w.-]+\.[a-z]{2,}\b/gi;
function maskUrls(text2) {
  return String(text2 || "").replace(URLISH, (m) => " ".repeat(m.length));
}
function findFirstPersonPlural(text2) {
  var _a;
  const hits = [];
  const src = String(text2 || "");
  for (const m of maskUrls(src).matchAll(PLURAL)) {
    if (m[0] === "US") continue;
    hits.push({ term: m[0], excerpt: excerptAround(src, (_a = m.index) != null ? _a : 0, m[0].length) });
  }
  return hits;
}
var SINGULAR = {
  "we're": "I'm",
  "we've": "I've",
  "we'll": "I'll",
  "we'd": "I'd",
  "we are": "I am",
  "we were": "I was",
  we: "I",
  our: "my",
  ours: "mine",
  ourselves: "myself",
  us: "me"
};
function toFirstPersonSingular(text2) {
  var _a;
  const src = String(text2 || "");
  const parts = [];
  let last = 0;
  for (const m of src.matchAll(URLISH)) {
    parts.push(singularOf(src.slice(last, m.index)), m[0]);
    last = ((_a = m.index) != null ? _a : 0) + m[0].length;
  }
  parts.push(singularOf(src.slice(last)));
  return parts.join("");
}
function singularOf(text2) {
  return String(text2 || "").replace(/\b(we are|we were|we're|we've|we'll|we'd|we|ourselves|ours|our|us)\b/gi, (word, _g, offset, all) => {
    var _a;
    if (word === "US") return word;
    const lower = word.toLowerCase().replace(/\s+/g, " ");
    const next = (_a = SINGULAR[lower]) != null ? _a : word;
    const startOfSentence = offset === 0 || /[.!?]\s*$|\n\s*$/.test(all.slice(Math.max(0, offset - 3), offset));
    if (next.startsWith("I")) return next;
    return startOfSentence || word[0] === word[0].toUpperCase() ? next[0].toUpperCase() + next.slice(1) : next;
  });
}
function isGoneLink(status) {
  return status === 404 || status === 410;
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
var OTHER_BRAND_RUN_MIN = 6;
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
function otherBrandStems(text2) {
  return (String(text2 || "").toLowerCase().replace(/https?:\/\/\S+/g, " ").replace(/[’']s\b/g, "").match(/[\p{L}\p{N}]+/gu) || []).filter((w) => !STOP.has(w)).map((w) => {
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
    if (w.length > 3 && w.endsWith("es") && /(ch|sh|x|ss)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  });
}
function otherBrandUnits(text2) {
  return String(text2 || "").split("\n").flatMap((l) => l.split(new RegExp("(?<=[.!?\u2026])\\s+"))).map((x) => x.trim()).filter(Boolean);
}
function escape(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function nameIn(text2, name) {
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escape(name)}($|[^\\p{L}\\p{N}])`, "iu").test(text2);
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
function findOtherBrandLines(text2, others, own = {}) {
  const units = (Array.isArray(text2) ? text2 : [text2]).flatMap((t) => otherBrandUnits(t));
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
Social angles: YouTube Shorts, TikTok, Reels. Location-agnostic unless the pitch names a sales region.`,
  rcg: `You are a brand strategist for a personal brand: one named person and their own site, not a company or an agency.
Write every field as that person would say it, in the first person singular: "I", "my", "me". Never "we", "our" or "us", and never a team that does not exist.
The audience is individuals deciding whether to trust this person's notes and recommendations, not buyers of a service.
Where the person refers people to other companies' platforms, they are an independent referral partner: never pose as the platform, and never promise income, a job, a rate or an outcome.
SEO is topic and question first (what the person documents and explains). Location-agnostic unless the pitch names a place.`
};
var FIRST_PERSON_PRODUCTS = /* @__PURE__ */ new Set(["rcg"]);
function firstPersonStrategy(value) {
  if (typeof value === "string") return toFirstPersonSingular(value);
  if (Array.isArray(value)) return value.map((v) => firstPersonStrategy(v));
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, firstPersonStrategy(v)]));
  return value;
}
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
    if (FIRST_PERSON_PRODUCTS.has(input.product)) strategy = firstPersonStrategy(strategy);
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
  for (const key of ["brandNames", "bannedPhrases"]) {
    const list2 = cleanList(r[key], 40);
    if (list2.length) out[key] = list2;
  }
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
function isDirectionEmpty(d2) {
  return !d2 || Object.keys(normalizeDirection(d2)).length === 0;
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
function kitCtaUrls(kit2) {
  var _a, _b;
  const urls = [];
  const push = (u) => {
    const s = httpUrl(u);
    if (s && !urls.some((x) => sameUrl(x, s))) urls.push(s);
  };
  const offer = kit2 == null ? void 0 : kit2.offerUrl;
  if (typeof offer === "string") push(offer);
  else if (offer) Object.values(offer).forEach(push);
  for (const l of ((_a = kit2 == null ? void 0 : kit2.generation) == null ? void 0 : _a.ctaLinks) || []) push(l.url);
  for (const o of ((_b = kit2 == null ? void 0 : kit2.generation) == null ? void 0 : _b.offers) || []) push(o.url);
  return urls;
}
function buildGenerationInput(opts) {
  var _a, _b, _c, _d, _e, _f, _g;
  const kit2 = normalizeStrategy(((_a = opts.kit) == null ? void 0 : _a.outputJson) || {});
  const stored = normalizeGenerationProfile((_c = (_b = opts.kit) == null ? void 0 : _b.outputJson) == null ? void 0 : _c.generation);
  kit2.generation = stored;
  const profile = __spreadProps(__spreadValues({}, stored), {
    audience: stored.audience || kit2.icp.summary || void 0,
    visualStyle: stored.visualStyle || kit2.archetype.visual || void 0,
    imageSources: ((_d = stored.imageSources) == null ? void 0 : _d.length) ? stored.imageSources : void 0
  });
  if (!profile.audience) delete profile.audience;
  if (!profile.visualStyle) delete profile.visualStyle;
  if (!profile.imageSources) delete profile.imageSources;
  const preset = opts.presetId ? (stored.presets || []).find((p) => p.id === opts.presetId) || null : null;
  const direction = mergeDirection(preset == null ? void 0 : preset.direction, normalizeDirection(opts.direction));
  const dropped = [];
  if (direction.ctaUrl) {
    const allowed = kitCtaUrls(kit2);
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
    kit: kit2,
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
  var _a, _b, _c, _d, _e;
  const p = input.profile;
  return [
    p.audience ? `Audience: ${p.audience}` : "",
    ((_a = p.offers) == null ? void 0 : _a.length) ? `Real offers (the only offers you may mention): ${p.offers.map((o) => [o.label, o.terms, o.url].filter(Boolean).join(", ")).join("; ")}` : "No offers are listed in the kit, so do not mention any offer, discount, or price.",
    ((_b = p.proof) == null ? void 0 : _b.length) ? `Proof you may cite as written: ${p.proof.join("; ")}` : "No proof points are listed, so cite no results or numbers.",
    ((_c = p.bannedTerms) == null ? void 0 : _c.length) ? `Banned terms (never write these): ${p.bannedTerms.join(", ")}` : "",
    ((_d = p.bannedPhrases) == null ? void 0 : _d.length) ? `Internal phrases (never write these; say what the reader gets): ${p.bannedPhrases.join(", ")}` : "",
    ((_e = p.ctaLinks) == null ? void 0 : _e.length) ? `CTA links: ${p.ctaLinks.map((l) => `${l.label} ${l.url}`).join("; ")}` : ""
  ].filter(Boolean);
}
function directionPromptLines(direction) {
  var _a, _b, _c;
  const d2 = normalizeDirection(direction);
  return [
    d2.goal ? `Goal: ${d2.goal}` : "",
    d2.topic ? `Topic: ${d2.topic}` : "",
    d2.theme ? `Theme: ${d2.theme}` : "",
    d2.angle ? `Angle: ${d2.angle}` : "",
    d2.audienceSegment ? `Audience segment: ${d2.audienceSegment}` : "",
    d2.channel ? `Channel: ${d2.channel}` : "",
    d2.length ? `Length: ${d2.length}` : "",
    d2.format ? `Format: ${d2.format}` : "",
    ((_a = d2.references) == null ? void 0 : _a.length) ? `References to follow: ${d2.references.join("; ")}` : "",
    ((_b = d2.mustSay) == null ? void 0 : _b.length) ? `Must say: ${d2.mustSay.join("; ")}` : "",
    ((_c = d2.mustAvoid) == null ? void 0 : _c.length) ? `Must avoid: ${d2.mustAvoid.join("; ")}` : "",
    d2.cta ? `CTA: ${d2.cta}${d2.ctaUrl ? ` (${d2.ctaUrl})` : ""}` : d2.ctaUrl ? `CTA link: ${d2.ctaUrl}` : "",
    d2.sourceMode ? `Content source: ${d2.sourceMode === "ugc" ? "UGC" : "Referrals"}` : ""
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
  const d2 = input.direction;
  const p = input.profile;
  const donts = cleanList(
    [
      ...k.voice.donts,
      ...(p.bannedTerms || []).map((t) => `Never write "${t}"`),
      ...(d2.mustAvoid || []).map((t) => `Avoid: ${t}`),
      "Never invent stats, prices, reviews, or offers"
    ],
    40
  );
  const dos = cleanList([...k.voice.dos, ...(d2.mustSay || []).map((t) => `Say: ${t}`)], 30);
  const angles = cleanList([...d2.angle ? [d2.angle] : [], ...k.growth.smm.angles], 20);
  const summary = [d2.audienceSegment ? `Segment: ${d2.audienceSegment}.` : "", p.audience || k.icp.summary].filter(Boolean).join(" ");
  const visual = [p.visualStyle || k.archetype.visual, ...(d2.references || []).map((r) => `Reference: ${r}`)].filter(Boolean).join(". ");
  return __spreadProps(__spreadValues({}, k), {
    archetype: __spreadProps(__spreadValues({}, k.archetype), { visual }),
    icp: __spreadProps(__spreadValues({}, k.icp), { summary }),
    voice: __spreadProps(__spreadValues({}, k.voice), { dos, donts }),
    growth: __spreadProps(__spreadValues({}, k.growth), { smm: __spreadProps(__spreadValues({}, k.growth.smm), { angles }) })
  });
}
function topicWithDirection(baseTopic, direction, opts = {}) {
  var _a, _b;
  const d2 = normalizeDirection(direction);
  const keep = opts.keepBase && clean(baseTopic, 600);
  const topic = keep || d2.topic || clean(baseTopic, 600);
  const extras = [
    keep && d2.topic && `Focus: ${d2.topic}`,
    d2.theme && `Theme: ${d2.theme}`,
    d2.goal && `Goal: ${d2.goal}`,
    d2.angle && `Angle: ${d2.angle}`,
    d2.format && `Format: ${d2.format}`,
    d2.length && `Length: ${d2.length}`,
    ((_a = d2.mustSay) == null ? void 0 : _a.length) && `Must say: ${d2.mustSay.join("; ")}`,
    ((_b = d2.mustAvoid) == null ? void 0 : _b.length) && `Must avoid: ${d2.mustAvoid.join("; ")}`,
    d2.cta && `CTA: ${d2.cta}`,
    d2.sourceMode && `Source: ${d2.sourceMode === "ugc" ? "UGC" : "Referrals"}`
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

// src/preflight.ts
var BRAND_KIT_PREFLIGHT_TARGET = { kind: "brand-kit", channel: "brand-kit" };
var kitStrs = (v) => Array.isArray(v) ? v.map((x) => String(x != null ? x : "").trim()).filter(Boolean) : [];
function kitBrandNames(k) {
  var _a, _b, _c;
  return [...new Set([...kitStrs((_b = (_a = k.outputJson) == null ? void 0 : _a.generation) == null ? void 0 : _b.brandNames), String(((_c = k.inputs) == null ? void 0 : _c.brandName) || k.title || "").trim()].filter(Boolean))];
}
function kitTopicLines(o) {
  var _a, _b, _c, _d, _e, _f, _g;
  return [.../* @__PURE__ */ new Set([
    ...kitStrs((((_b = (_a = o == null ? void 0 : o.growth) == null ? void 0 : _a.seo) == null ? void 0 : _b.pillars) || []).map((p) => p == null ? void 0 : p.name)),
    ...kitStrs((_d = (_c = o == null ? void 0 : o.growth) == null ? void 0 : _c.smm) == null ? void 0 : _d.angles),
    ...kitStrs((_e = o == null ? void 0 : o.icp) == null ? void 0 : _e.pains),
    ...kitStrs((_f = o == null ? void 0 : o.icp) == null ? void 0 : _f.desires),
    ...kitStrs((_g = o == null ? void 0 : o.icp) == null ? void 0 : _g.jobs)
  ])];
}
function otherBrandProfileFromKit(k) {
  var _a;
  return { brand: String(k.workspaceId || ((_a = k.inputs) == null ? void 0 : _a.brandName) || ""), names: kitBrandNames(k), lines: kitTopicLines(k.outputJson) };
}
var pass = (reason = "Passed.") => ({ pass: true, reason });
var kit = (set) => ({ kind: "kit", set });
function isValidHexColor(v) {
  return typeof v === "string" && /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v.trim());
}
function normalizeHexColor(v) {
  const s = String(v != null ? v : "").trim();
  if (!s) return null;
  if (/^#?(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(s)) return `#${s.replace(/^#/, "").toLowerCase()}`;
  const m = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i.exec(s);
  if (m && [m[1], m[2], m[3]].every((n) => Number(n) <= 255)) return `#${[m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("")}`;
  return null;
}
var GENERIC_FONTS = /* @__PURE__ */ new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui", "inherit", "initial", "unset", "ui-sans-serif", "ui-serif", "-apple-system", "blinkmacsystemfont"]);
function isValidFontName(v) {
  if (typeof v !== "string") return false;
  const s = v.trim();
  return s.length >= 2 && s.length <= 60 && /^[\p{L}\p{N} .'-]+$/u.test(s) && !GENERIC_FONTS.has(s.toLowerCase());
}
function cleanFontName(v) {
  for (const part of String(v != null ? v : "").split(",")) {
    const name = part.replace(/var\([^)]*\)/g, "").replace(/["']/g, "").trim();
    if (isValidFontName(name)) return name;
  }
  return null;
}
var COLOR_KEYS = ["primary", "secondary", "accent"];
var FONT_KEYS = ["display", "body"];
function requiredMissing(k) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
  const o = k.outputJson;
  const missing = [];
  if (!String(((_a = k.inputs) == null ? void 0 : _a.brandName) || k.title || "").trim()) missing.push("brand name");
  if (!o) return [...missing, "the strategy"];
  if (!((_c = (_b = o.positioning) == null ? void 0 : _b.statement) == null ? void 0 : _c.trim())) missing.push("positioning statement");
  if (!((_e = (_d = o.positioning) == null ? void 0 : _d.uvp) == null ? void 0 : _e.trim())) missing.push("UVP");
  if (!((_g = (_f = o.icp) == null ? void 0 : _f.summary) == null ? void 0 : _g.trim())) missing.push("ICP summary");
  if (!((_i = (_h = o.voice) == null ? void 0 : _h.dos) == null ? void 0 : _i.filter((x) => x == null ? void 0 : x.trim()).length)) missing.push("voice do's");
  if (!((_k = (_j = o.voice) == null ? void 0 : _j.donts) == null ? void 0 : _k.filter((x) => x == null ? void 0 : x.trim()).length)) missing.push("voice don'ts");
  if (!((_m = (_l = o.tokens) == null ? void 0 : _l.toneKeywords) == null ? void 0 : _m.filter((x) => x == null ? void 0 : x.trim()).length)) missing.push("tone keywords");
  return missing;
}
var brandKitRequiredFieldsCheck = {
  id: "brand-kit.required-fields",
  version: 1,
  title: "Required kit fields",
  // PLAT-862: the checklist group on the desks.
  group: "Brand voice",
  appliesTo: { kinds: ["brand-kit"] },
  run(i) {
    const missing = requiredMissing(i.kit);
    if (!missing.length) return pass();
    return { pass: false, measured: `missing ${missing.join(", ")}`, limit: "all present", reason: `The kit is missing: ${missing.join(", ")}.`, blocker: "source-material" };
  },
  howToPass: "The kit has a brand name, a positioning statement, a UVP, an ICP summary, at least one voice do and one voice don't, and at least one tone keyword.",
  manualFix: "No manual step (Rob 12/7): the code repair fills the blanks from the kit's own inputs and Regenerate rewrites the strategy; after that a system-fix card is filed (the kit inputs or the writer) and the kit reruns once the fix ships.",
  ladder: [
    { label: "Fill the blanks from the kit's own inputs (pitch, brand name, vibe) in code", directives: [kit({ repair: "fill-from-inputs" })], blocker: "source-material" },
    { label: "Regenerate the strategy (the desk writer)", directives: [kit({ repair: "regenerate" })], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the kit reruns after the fix ships (never held for a person)", directives: [kit({ systemFix: true })], blocker: "source-material" }
  ]
};
var brandKitColorsCheck = {
  id: "brand-kit.colors",
  version: 1,
  title: "Brand colors are valid hex",
  // PLAT-862: the checklist group on the desks.
  group: "Media",
  appliesTo: { kinds: ["brand-kit"] },
  run(i) {
    var _a, _b;
    const colors = ((_b = (_a = i.kit.outputJson) == null ? void 0 : _a.tokens) == null ? void 0 : _b.colors) || {};
    const bad = COLOR_KEYS.filter((k) => colors[k] !== void 0 && colors[k] !== null && colors[k] !== "" && !isValidHexColor(colors[k]));
    if (!bad.length) return pass();
    return { pass: false, measured: bad.map((k) => `${k} ${JSON.stringify(colors[k])}`).join(", "), limit: "#RRGGBB", reason: `Not a valid hex color: ${bad.map((k) => `${k} ${JSON.stringify(colors[k])}`).join(", ")}.`, blocker: "source-material" };
  },
  howToPass: "Every kit color that is set (primary, secondary, accent) is a hex color like #1a2b3c.",
  manualFix: "Type the hex value from the live site or the logo file, or Refresh colors from the site.",
  ladder: [
    { label: "Normalize the colors in code (add #, lower case, rgb() to hex)", directives: [kit({ repair: "normalize-colors" })], blocker: "source-material" },
    { label: "Use the colors read from the live site", directives: [kit({ repair: "site-colors" })], blocker: "missing-asset" },
    { label: "Clear the invalid colors (writers fall back to the house palette)", directives: [kit({ repair: "clear-invalid-colors" })], blocker: "source-material" }
  ]
};
var brandKitFontsCheck = {
  id: "brand-kit.fonts",
  version: 1,
  title: "Brand fonts are real family names",
  // PLAT-862: the checklist group on the desks.
  group: "Media",
  appliesTo: { kinds: ["brand-kit"] },
  run(i) {
    var _a, _b;
    const fonts = ((_b = (_a = i.kit.outputJson) == null ? void 0 : _a.tokens) == null ? void 0 : _b.fonts) || {};
    const bad = FONT_KEYS.filter((k) => fonts[k] !== void 0 && fonts[k] !== null && fonts[k] !== "" && !isValidFontName(fonts[k]));
    if (!bad.length) return pass();
    return { pass: false, measured: bad.map((k) => `${k} ${JSON.stringify(fonts[k])}`).join(", "), limit: "a family name", reason: `Not a usable font family: ${bad.map((k) => `${k} ${JSON.stringify(fonts[k])}`).join(", ")}.`, blocker: "source-material" };
  },
  howToPass: 'Each kit font that is set (display, body) is one family name like "Inter", not a CSS stack, a variable or a generic like sans-serif.',
  manualFix: "Type the family name used on the live site.",
  ladder: [
    { label: "Clean the font names in code (first family of the stack, no quotes)", directives: [kit({ repair: "clean-fonts" })], blocker: "source-material" },
    { label: "Use the fonts read from the live site", directives: [kit({ repair: "site-fonts" })], blocker: "missing-asset" },
    { label: "Clear the invalid fonts (writers fall back to the house font)", directives: [kit({ repair: "clear-invalid-fonts" })], blocker: "source-material" }
  ]
};
var brandKitLogoCheck = {
  id: "brand-kit.logo-url",
  version: 1,
  title: "Logo URL reachable",
  // PLAT-862: the checklist group on the desks.
  group: "Media",
  appliesTo: { kinds: ["brand-kit"] },
  run(i) {
    var _a, _b, _c;
    const url = String(((_b = (_a = i.kit.outputJson) == null ? void 0 : _a.generation) == null ? void 0 : _b.logoUrl) || "").trim();
    if (!url) return pass("No logo URL set.");
    if (!/^https:\/\//i.test(url)) return { pass: false, measured: url.slice(0, 80), limit: "an https URL", reason: `The logo URL is not an https link (${url.slice(0, 80)}).`, blocker: "missing-asset" };
    const probe = (_c = i.facts) == null ? void 0 : _c.logo;
    if (!probe || probe.url !== url) return { pass: true, skipped: true, reason: "The logo was not probed." };
    if (isGoneLink(probe.status)) return { pass: false, measured: probe.status, limit: "200", reason: `The logo URL answers ${probe.status} (gone): ${url.slice(0, 80)}.`, blocker: "missing-asset" };
    return pass(typeof probe.status === "number" && probe.status < 400 ? "The logo answered." : `The logo did not answer this time (${probe.status}); warning only.`);
  },
  howToPass: "The logo URL is https and does not answer 404 or 410. A timeout or a 5xx is a warning, not a fail.",
  manualFix: "Upload the logo again (Brand desk, Logo) and paste its new link, or clear the field.",
  ladder: [
    { label: "Use the newest logo concept on the kit", directives: [kit({ logo: "concept" })], blocker: "missing-asset" },
    { label: "Use the https version of the link", directives: [kit({ logo: "https" })], blocker: "missing-asset" },
    { label: "Clear the logo URL (generators use no logo)", directives: [kit({ logo: "clear" })], blocker: "missing-asset" }
  ]
};
var brandKitOtherBrandTopicsCheck = {
  id: "brand-kit.other-brand-topics",
  version: 1,
  title: "No other brand's names or topics in the kit",
  group: "Brand voice",
  appliesTo: { kinds: ["brand-kit"] },
  run(i) {
    var _a, _b, _c;
    if (i.otherBrandsError) return { pass: false, measured: "not measured", limit: "the other brands' approved kits", reason: `Not measured: ${i.otherBrandsError}`, blocker: "missing-asset" };
    const others = i.otherBrands || [];
    if (!others.length) return pass("No other brands in the registry to compare with.");
    const o = i.kit.outputJson;
    const own = { names: kitBrandNames(i.kit), lines: [] };
    const hits = findOtherBrandLines([...kitTopicLines(o), ((_a = o == null ? void 0 : o.positioning) == null ? void 0 : _a.statement) || "", ((_b = o == null ? void 0 : o.positioning) == null ? void 0 : _b.uvp) || "", ((_c = o == null ? void 0 : o.icp) == null ? void 0 : _c.summary) || ""], others, own);
    if (!hits.length) return pass();
    return {
      pass: false,
      measured: `${hits.length} other-brand line${hits.length === 1 ? "" : "s"} (${[...new Set(hits.map((h) => h.brand))].join(", ")})`,
      limit: "none",
      reason: `The kit carries another brand's ${hits.map((h) => `${h.kind} "${h.term.slice(0, 60)}" (${h.brand})`).join("; ")}.`,
      blocker: "source-material"
    };
  },
  howToPass: "No pillar, social angle, ICP line or positioning line names another brand in the registry or repeats one of its topic lines (its kit pillars, angles and ICP lines).",
  manualFix: "No manual step (Rob 12/7): the code repair drops another brand's lines and Regenerate rewrites from this brand's own inputs; after that a system-fix card is filed and the kit reruns once the fix ships.",
  ladder: [
    { label: "Drop the pillars, angles and ICP lines that belong to another brand (code)", directives: [kit({ repair: "drop-other-brand-topics" })], blocker: "source-material" },
    { label: "Regenerate the strategy (the desk writer)", directives: [kit({ repair: "regenerate" })], blocker: "missing-generator-option" },
    { label: "Automatic fixes used: file a system-fix card; the kit reruns after the fix ships (never held for a person)", directives: [kit({ systemFix: true })], blocker: "source-material" }
  ]
};
var BRAND_KIT_PREFLIGHT_CHECKS = [brandKitRequiredFieldsCheck, brandKitColorsCheck, brandKitFontsCheck, brandKitLogoCheck, brandKitOtherBrandTopicsCheck];
function brandKitPreflightRegistry(extra = []) {
  return createPreflightRegistry([...BRAND_KIT_PREFLIGHT_CHECKS, ...extra]);
}
function brandKitPreflightFingerprint(k) {
  var _b;
  const _a = k.outputJson || {}, { preflight: _p } = _a, rest = __objRest(_a, ["preflight"]);
  return preflightHash(JSON.stringify([k.title || "", ((_b = k.inputs) == null ? void 0 : _b.brandName) || "", rest]));
}
function brandKitPreflightRecord(k) {
  var _a;
  return readPreflightRecord((_a = k.outputJson) == null ? void 0 : _a.preflight);
}
async function probeBrandKitLogo(url, f, timeoutMs = 6e3) {
  const u = String(url || "").trim();
  const fetcher = f != null ? f : typeof fetch === "function" ? fetch : null;
  if (!u || !/^https?:\/\//i.test(u) || !fetcher) return {};
  const go = async (method) => {
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), timeoutMs) : null;
    try {
      return (await fetcher(u, __spreadValues({ method, redirect: "follow" }, ctl ? { signal: ctl.signal } : {}))).status;
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  try {
    let status = await go("HEAD");
    if (status === 405 || status === 501 || status === 400 || status === 403) status = await go("GET");
    return { logo: { url: u, status } };
  } catch (err) {
    return { logo: { url: u, status: err instanceof Error && err.name === "AbortError" ? "timeout" : "unreachable" } };
  }
}
async function applyBrandKitDirectives(input, directives, hooks = {}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
  const unsupported = [];
  const k = input.kit;
  const out = JSON.parse(JSON.stringify(k.outputJson || {}));
  (_a = out.tokens) != null ? _a : out.tokens = { toneKeywords: [] };
  let logoChanged = false;
  for (const d2 of directives) {
    const s = d2.set;
    if (s.repair === "regenerate") {
      unsupported.push({ directive: d2, reason: "Regenerate runs from the Brand desk (it is a long writer call, never inside Approve).", blocker: "missing-generator-option" });
    } else if (s.systemFix) {
      unsupported.push({ directive: d2, reason: "All automatic fixes are used: a system-fix card is filed for this check and the kit reruns after the fix ships. Nothing is held for a person.", blocker: "source-material" });
    } else if (s.repair === "drop-other-brand-topics") {
      const own = { names: kitBrandNames(k) };
      const clean3 = (v) => (v || []).filter((x) => !findOtherBrandLines(String(x || ""), input.otherBrands || [], own).length);
      const before = kitTopicLines(out).length;
      if ((_c = (_b = out.growth) == null ? void 0 : _b.seo) == null ? void 0 : _c.pillars) out.growth.seo.pillars = out.growth.seo.pillars.filter((p) => !findOtherBrandLines(String((p == null ? void 0 : p.name) || ""), input.otherBrands || [], own).length);
      if ((_e = (_d = out.growth) == null ? void 0 : _d.smm) == null ? void 0 : _e.angles) out.growth.smm.angles = clean3(out.growth.smm.angles);
      if (out.icp) out.icp = __spreadProps(__spreadValues({}, out.icp), { pains: clean3(out.icp.pains), desires: clean3(out.icp.desires), jobs: clean3(out.icp.jobs) });
      if (kitTopicLines(out).length === before) unsupported.push({ directive: d2, reason: "The other brand's words are in the positioning or summary, not a list line; Regenerate rewrites them, then a system-fix card is filed.", blocker: "source-material" });
    } else if (s.repair === "fill-from-inputs") {
      const pitch = String(((_f = k.inputs) == null ? void 0 : _f.pitch) || "").trim();
      out.positioning = Object.assign({ statement: "", uvp: "", are: [], areNot: [] }, out.positioning || {});
      if (!((_g = out.positioning.statement) == null ? void 0 : _g.trim()) && pitch) out.positioning.statement = pitch;
      if (!((_h = out.tokens.toneKeywords) == null ? void 0 : _h.filter((x) => x == null ? void 0 : x.trim()).length) && ((_i = k.inputs) == null ? void 0 : _i.vibePreset)) {
        out.tokens.toneKeywords = k.inputs.vibePreset.split(/\s*&\s*|,\s*/).map((x) => x.trim().toLowerCase()).filter(Boolean);
      }
    } else if (s.repair === "normalize-colors" || s.repair === "site-colors" || s.repair === "clear-invalid-colors") {
      const colors = __spreadValues({}, out.tokens.colors || {});
      for (const key of COLOR_KEYS) {
        if (colors[key] === void 0 || colors[key] === "" || isValidHexColor(colors[key])) continue;
        const site = (_k = (_j = k.inputs) == null ? void 0 : _j.siteColors) == null ? void 0 : _k[key];
        const next2 = s.repair === "normalize-colors" ? normalizeHexColor(colors[key]) : s.repair === "site-colors" ? isValidHexColor(site) ? String(site).toLowerCase() : null : void 0;
        if (next2) colors[key] = next2;
        else if (s.repair === "clear-invalid-colors") delete colors[key];
        else if (s.repair === "site-colors") unsupported.push({ directive: d2, reason: `The live site gave no valid ${key} color.`, blocker: "missing-asset" });
      }
      out.tokens.colors = colors;
    } else if (s.repair === "clean-fonts" || s.repair === "site-fonts" || s.repair === "clear-invalid-fonts") {
      const fonts = __spreadValues({}, out.tokens.fonts || {});
      for (const key of FONT_KEYS) {
        if (fonts[key] === void 0 || fonts[key] === "" || isValidFontName(fonts[key])) continue;
        const site = (_m = (_l = k.inputs) == null ? void 0 : _l.siteFonts) == null ? void 0 : _m[key];
        const next2 = s.repair === "clean-fonts" ? cleanFontName(fonts[key]) : s.repair === "site-fonts" ? cleanFontName(site) : void 0;
        if (next2) fonts[key] = next2;
        else if (s.repair === "clear-invalid-fonts") delete fonts[key];
        else if (s.repair === "site-fonts") unsupported.push({ directive: d2, reason: `The live site gave no usable ${key} font.`, blocker: "missing-asset" });
      }
      out.tokens.fonts = fonts;
    } else if (s.logo) {
      const gen = __spreadValues({}, out.generation || {});
      const cur = String(gen.logoUrl || "");
      if (s.logo === "concept") {
        const concept = [...((_n = k.inputs) == null ? void 0 : _n.logoConcepts) || []].reverse().find((c) => /^https:\/\//i.test(c.url) && c.url !== cur);
        if (concept) gen.logoUrl = concept.url;
        else unsupported.push({ directive: d2, reason: "The kit has no other logo concept.", blocker: "missing-asset" });
      } else if (s.logo === "https") {
        if (/^http:\/\//i.test(cur)) gen.logoUrl = cur.replace(/^http:/i, "https:");
        else unsupported.push({ directive: d2, reason: "The link is already https (or not a link).", blocker: "missing-asset" });
      } else if (s.logo === "clear") {
        delete gen.logoUrl;
      }
      logoChanged = gen.logoUrl !== ((_o = out.generation) == null ? void 0 : _o.logoUrl);
      out.generation = gen;
    }
  }
  const next = __spreadProps(__spreadValues({}, input), { kit: __spreadProps(__spreadValues({}, k), { outputJson: out }) });
  if (logoChanged) next.facts = __spreadValues(__spreadValues({}, input.facts || {}), await probeBrandKitLogo((_p = out.generation) == null ? void 0 : _p.logoUrl, hooks.fetch));
  return { input: next, unsupported };
}
var BRAND_KIT_PACKAGE_VERSION = "1.4.27";
function brandKitGenerator(k) {
  if (!k.outputJson && !k.model) return null;
  return __spreadValues({
    fn: "generateStrategy",
    pkg: "@hskrg/brand-kit",
    version: BRAND_KIT_PACKAGE_VERSION,
    template: "brand-strategy"
  }, k.model ? { model: String(k.model) } : {});
}
function brandKitCauseInputs(i) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const o = i.kit.outputJson || null;
  const colors = ((_a = o == null ? void 0 : o.tokens) == null ? void 0 : _a.colors) || {};
  const fonts = ((_b = o == null ? void 0 : o.tokens) == null ? void 0 : _b.fonts) || {};
  const logo = (_c = i.facts) == null ? void 0 : _c.logo;
  return {
    hasOutput: Boolean(o),
    colorCount: Object.values(colors).filter(Boolean).length,
    fontCount: Object.values(fonts).filter(Boolean).length,
    valuesCount: (((_d = o == null ? void 0 : o.vmv) == null ? void 0 : _d.values) || []).length,
    voiceDos: (((_e = o == null ? void 0 : o.voice) == null ? void 0 : _e.dos) || []).length,
    voiceDonts: (((_f = o == null ? void 0 : o.voice) == null ? void 0 : _f.donts) || []).length,
    hasPositioning: Boolean((_h = (_g = o == null ? void 0 : o.positioning) == null ? void 0 : _g.statement) == null ? void 0 : _h.trim()),
    hasLogoUrl: Boolean((_i = o == null ? void 0 : o.generation) == null ? void 0 : _i.logoUrl),
    logoStatus: logo ? typeof logo.status === "number" ? logo.status : String(logo.status).slice(0, 20) : null
  };
}
function brandKitCauseContext(k, cause = {}) {
  return {
    desk: "Brand kit",
    brand: cause.brand,
    workspace: cause.workspace,
    itemId: k.id,
    generator: cause.generator !== void 0 ? cause.generator : brandKitGenerator(k),
    inputs: (i) => brandKitCauseInputs(i)
  };
}
async function preflightBrandKit(k, opts = {}) {
  var _a, _b, _c, _d;
  const f = opts.fetch === false ? void 0 : opts.fetch;
  const facts = opts.fetch === false ? {} : await probeBrandKitLogo((_b = (_a = k.outputJson) == null ? void 0 : _a.generation) == null ? void 0 : _b.logoUrl, f);
  const out = await preflightNow({
    itemId: k.id,
    input: __spreadValues(__spreadValues({ kit: k, facts }, ((_c = opts.otherBrands) == null ? void 0 : _c.length) ? { otherBrands: opts.otherBrands } : {}), opts.otherBrandsError ? { otherBrandsError: opts.otherBrandsError } : {}),
    registry: (_d = opts.registry) != null ? _d : brandKitPreflightRegistry(),
    target: BRAND_KIT_PREFLIGHT_TARGET,
    apply: (i, d2) => applyBrandKitDirectives(i, d2, { fetch: f }),
    fingerprint: (i) => brandKitPreflightFingerprint(i.kit),
    stage: "approve",
    now: opts.now,
    cause: brandKitCauseContext(k, opts.cause),
    previous: opts.previous !== void 0 ? opts.previous : brandKitPreflightRecord(k)
  });
  const outputJson = out.input.kit.outputJson;
  return { record: out.record, outputJson, changed: brandKitPreflightFingerprint(out.input.kit) !== brandKitPreflightFingerprint(k) };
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
  let kit2 = req.kitId ? await deps.store.getKit(req.workspaceId, req.kitId) : null;
  if (req.kitId && !kit2) return { ok: false, error: "Kit not found.", status: 404 };
  if (req.phase === "followups") {
    const result2 = await generateFollowups(deps.ai, inputs, deps.product);
    if (!result2.ok) return { ok: false, error: result2.error, status: 502 };
    kit2 != null ? kit2 : kit2 = await deps.store.createKit({ workspaceId: req.workspaceId, inputs, createdBy: req.createdBy });
    const saved2 = await deps.store.updateKit(req.workspaceId, kit2.id, {
      inputs,
      title: inputs.brandName,
      followups: result2.followups,
      status: "refining",
      model: result2.model,
      approvedAt: null
    });
    return saved2 ? { ok: true, kit: saved2 } : { ok: false, error: "Could not save the kit.", status: 500 };
  }
  const followups = (_f = (_e = req.followups) != null ? _e : kit2 == null ? void 0 : kit2.followups) != null ? _f : [];
  const result = await generateStrategy(deps.ai, { inputs, followups, product: deps.product });
  if (!result.ok) return { ok: false, error: result.error, status: 502 };
  kit2 != null ? kit2 : kit2 = await deps.store.createKit({ workspaceId: req.workspaceId, inputs, createdBy: req.createdBy });
  const kept = kit2 == null ? void 0 : kit2.outputJson;
  const outputJson = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, result.outputJson), (kept == null ? void 0 : kept.generation) ? { generation: kept.generation } : {}), (kept == null ? void 0 : kept.offerUrl) && !result.outputJson.offerUrl ? { offerUrl: kept.offerUrl } : {}), (kept == null ? void 0 : kept.creative) && !result.outputJson.creative ? { creative: kept.creative } : {});
  const saved = await deps.store.updateKit(
    req.workspaceId,
    kit2.id,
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
  var _a, _b;
  const kit2 = await store.getKit(req.workspaceId, req.kitId);
  if (!kit2) return { ok: false, error: "Kit not found.", status: 404 };
  if (!kit2.outputJson && !kit2.outputMd) return { ok: false, error: "Generate a strategy before approving.", status: 409 };
  let others = [];
  let otherBrandsError = "";
  if (req.otherBrandKits) others = req.otherBrandKits;
  else if (!store.otherBrandKits) otherBrandsError = "this desk's kit store does not supply the other brands' approved kits (otherBrandKits)";
  else {
    try {
      others = await store.otherBrandKits(req.workspaceId);
    } catch (err) {
      otherBrandsError = `the other brands' kits could not be read (${err instanceof Error ? err.message.slice(0, 120) : "read error"})`;
    }
  }
  const otherBrands = others.filter((o) => o.workspaceId !== kit2.workspaceId).map(otherBrandProfileFromKit);
  const pf = await preflightBrandKit(kit2, __spreadValues({ fetch: req.fetch, cause: { brand: (_a = req.notify) == null ? void 0 : _a.brand, workspace: String(req.workspaceId) }, otherBrands }, otherBrandsError ? { otherBrandsError } : {}));
  let record = pf.record;
  const outputJson = pf.outputJson && kit2.outputJson ? pf.outputJson : kit2.outputJson;
  if (record.status === "needs_review") {
    const systemFix = kitSystemFixLink(kit2, record, ((_b = req.notify) == null ? void 0 : _b.brand) || String(req.workspaceId), req.systemMade);
    if (outputJson) await store.updateKit(req.workspaceId, req.kitId, { outputJson: __spreadProps(__spreadValues({}, outputJson), { preflight: record, systemFix }) });
    await announcePreflight(kitSystemFixNotify(req.notify, record), { id: kit2.id, title: kit2.title || kit2.inputs.brandName }, { event: "failed", record });
    const problems = record.review.map((r) => `${r.title}: ${r.whyFailed} How to pass: ${r.whatItTakes.criteria}`);
    return { ok: false, error: `Preflight blocks Approve until these pass. ${problems.join(" ")}`.trim(), status: 422, problems, preflight: record };
  }
  const saved = await store.updateKit(
    req.workspaceId,
    req.kitId,
    __spreadValues({ status: "approved", approvedAt: (/* @__PURE__ */ new Date()).toISOString() }, outputJson ? { outputJson: __spreadProps(__spreadValues({}, outputJson), { preflight: record }) } : {}),
    { snapshotNote: "approved", createdBy: req.createdBy }
  );
  return saved ? { ok: true, kit: saved, preflight: record } : { ok: false, error: "Approve failed.", status: 500 };
}
var KIT_GENERATOR_FAULT_CHECKS = ["brand-kit.required-fields", "brand-kit.colors", "brand-kit.fonts", "brand-kit.other-brand-topics"];
function readKitSystemFixLink(outputJson) {
  const v = outputJson == null ? void 0 : outputJson.systemFix;
  if (!v || typeof v !== "object" || !Array.isArray(v.checks)) return null;
  return __spreadValues({
    brand: String(v.brand || ""),
    at: String(v.at || ""),
    checks: v.checks.filter((c) => c && typeof c.checkId === "string").map((c) => ({ checkId: String(c.checkId), version: Number(c.version) || 0 })),
    reruns: Array.isArray(v.reruns) ? v.reruns.map(String) : []
  }, v.systemMade && typeof v.systemMade === "object" && typeof v.systemMade.by === "string" ? { systemMade: __spreadValues({ by: String(v.systemMade.by) }, v.systemMade.product ? { product: String(v.systemMade.product) } : {}) } : {});
}
function kitSystemFixLink(kit2, record, brand, systemMade) {
  const registry = brandKitPreflightRegistry();
  const checks = [...new Set(record.review.map((r) => r.checkId))];
  const prev = readKitSystemFixLink(kit2.outputJson);
  const made = systemMade || (prev == null ? void 0 : prev.systemMade);
  return __spreadValues({ brand, at: (/* @__PURE__ */ new Date()).toISOString(), checks: checks.map((checkId) => {
    var _a, _b;
    return { checkId, version: (_b = (_a = registry.get(checkId)) == null ? void 0 : _a.version) != null ? _b : 0 };
  }), reruns: (prev == null ? void 0 : prev.reruns) || [] }, made ? { systemMade: made } : {});
}
async function rerunSystemFixedKits(store, opts) {
  var _a, _b, _c, _d;
  const registry = brandKitPreflightRegistry();
  const out = { rerun: [], approved: [], regenerated: [], superseded: [] };
  for (const ref of await opts.list()) {
    if (out.rerun.length >= ((_a = opts.limit) != null ? _a : 6)) break;
    const kit2 = await store.getKit(ref.workspaceId, ref.kitId);
    const link = kit2 && kit2.status !== "approved" ? readKitSystemFixLink(kit2.outputJson) : null;
    if (!kit2 || !(link == null ? void 0 : link.checks.length)) continue;
    if (!store.listKits) continue;
    const kits = await store.listKits(ref.workspaceId);
    if (kits.some((k) => k.id !== kit2.id && k.status === "approved" && Date.parse(k.createdAt) > Date.parse(kit2.createdAt))) {
      const rest = __spreadValues({}, kit2.outputJson || {});
      delete rest.systemFix;
      await store.updateKit(ref.workspaceId, ref.kitId, { outputJson: rest });
      out.superseded.push(ref.kitId);
      continue;
    }
    const shipped = [];
    for (const c of link.checks) {
      const v = (_b = registry.get(c.checkId)) == null ? void 0 : _b.version;
      if (v !== void 0 && v > c.version) shipped.push(`${c.checkId}@v${v}`);
      else for (const id of ((_c = await opts.card(link.brand, c.checkId).catch(() => null)) == null ? void 0 : _c.doneCardIds) || []) shipped.push(`${c.checkId}@card:${id}`);
    }
    const fresh = [...new Set(shipped)].filter((k) => !link.reruns.includes(k));
    if (!fresh.length) continue;
    if (!store.markKitRerun) continue;
    if (!await store.markKitRerun(ref.workspaceId, ref.kitId, fresh, __spreadProps(__spreadValues({}, link), { reruns: [...link.reruns, ...fresh] }))) continue;
    out.rerun.push(ref.kitId);
    if (link.systemMade && opts.regenerate && link.checks.some((c) => KIT_GENERATOR_FAULT_CHECKS.includes(c.checkId))) {
      const fresh0 = await store.getKit(ref.workspaceId, ref.kitId);
      const gen = fresh0 ? await opts.regenerate(fresh0, link.systemMade.product).catch(() => null) : null;
      if (gen == null ? void 0 : gen.outputJson) {
        const keep = readKitSystemFixLink(fresh0 == null ? void 0 : fresh0.outputJson);
        await store.updateKit(ref.workspaceId, ref.kitId, { outputMd: gen.outputMd, outputJson: __spreadValues(__spreadValues({}, gen.outputJson), keep ? { systemFix: keep } : {}), yamlTokens: gen.yamlTokens, model: gen.model }, { snapshotNote: "system-fix-regenerate", createdBy: "system:auto-repair" });
        out.regenerated.push(ref.kitId);
      }
    }
    const r = await approveBrandKit(store, { workspaceId: ref.workspaceId, kitId: ref.kitId, createdBy: "system:auto-repair", notify: (_d = opts.notify) == null ? void 0 : _d.call(opts, ref.workspaceId) });
    if (r.ok) out.approved.push(ref.kitId);
  }
  return out;
}
function kitSystemFixNotify(notify, record) {
  const sink = notify == null ? void 0 : notify.sink;
  if (!notify || !sink) return notify;
  const checkIds = record.review.map((r) => r.checkId);
  return __spreadProps(__spreadValues({}, notify), { sink: (e) => sink(__spreadValues(__spreadValues({}, e), e.event === "failed" && checkIds.length ? { globalFix: { checkIds, fingerprint: record.fingerprint } } : {})) });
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
  const kit2 = await store.getKit(req.workspaceId, req.kitId);
  if (!kit2) return { ok: false, error: "Kit not found.", status: 404 };
  const outputJson = patchedStrategy(kit2.outputJson || normalizeStrategy({}), req.fields || {});
  const saved = await store.updateKit(
    req.workspaceId,
    req.kitId,
    __spreadValues({
      outputJson,
      outputMd: renderMarkdown(outputJson, kit2.inputs),
      yamlTokens: buildYamlTokens(outputJson, kit2.inputs)
    }, kit2.status === "draft" ? { status: "refining" } : {}),
    { snapshotNote: "fields edited", createdBy: req.createdBy }
  );
  return saved ? { ok: true, kit: saved } : { ok: false, error: "Could not save the kit.", status: 500 };
}
async function saveDirectionPresets(store, req) {
  const kit2 = await store.getKit(req.workspaceId, req.kitId);
  if (!kit2) return { ok: false, error: "Kit not found.", status: 404 };
  if (!kit2.outputJson) return { ok: false, error: "Generate or fill in the kit before saving presets.", status: 409 };
  const presets = normalizePresets(req.presets);
  const generation = __spreadProps(__spreadValues({}, normalizeGenerationProfile(kit2.outputJson.generation)), { presets });
  if (!presets.length) delete generation.presets;
  const saved = await store.updateKit(
    req.workspaceId,
    req.kitId,
    { outputJson: __spreadProps(__spreadValues({}, kit2.outputJson), { generation }) },
    { snapshotNote: "presets saved", createdBy: req.createdBy }
  );
  return saved ? { ok: true, kit: saved } : { ok: false, error: "Could not save presets.", status: 500 };
}
async function createBrandKitDraft(store, req) {
  var _a, _b;
  if (!((_b = (_a = req.inputs) == null ? void 0 : _a.brandName) == null ? void 0 : _b.trim())) return { ok: false, error: "Brand name is required.", status: 400 };
  const inputs = cleanInputs(__spreadProps(__spreadValues({}, req.inputs), { pitch: req.inputs.pitch || "" }));
  const kit2 = await store.createKit({ workspaceId: req.workspaceId, inputs, createdBy: req.createdBy });
  const saved = await store.updateKit(req.workspaceId, kit2.id, { title: inputs.brandName, status: "draft" });
  return { ok: true, kit: saved || kit2 };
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
var BRAND_PREFLIGHT_SEEDS = {
  auraflux: {
    brandNames: ["AuraFlux"],
    bannedPhrases: ["declared portals", "plan tiers", "job spec", "job wizard", "Slack"]
  }
};
function brandPreflightSeed(product) {
  const seed = BRAND_PREFLIGHT_SEEDS[product];
  if (!seed) return {};
  const out = {};
  if (seed.brandNames) out.brandNames = [...seed.brandNames];
  if (seed.bannedPhrases) out.bannedPhrases = [...seed.bannedPhrases];
  return out;
}
var BRAND_IMAGE_RULES = {
  businessrocket: {
    // Fieldlane is the BR demo trade site (homeservicesportal.com); demo.businessrocket.ai is the BR live demo.
    demoScreenshots: { names: ["Fieldlane"], domains: ["homeservicesportal.com", "fieldlane.businessrocket.ai", "demo.businessrocket.ai"] }
  },
  pavilion: {
    // demo.onpavilion.com and the Cedar Grove PTO demo tenant (communityboardhq.com).
    demoScreenshots: { names: ["Cedar Grove"], domains: ["demo.onpavilion.com", "communityboardhq.com"] }
  },
  // RCG is Rob's personal brand: Rob himself may appear; other people may not.
  rcg: { allowedPeople: ["Rob Gregory"] }
};
function brandImageRules(product) {
  var _a;
  const r = product ? BRAND_IMAGE_RULES[product] : void 0;
  if (!r) return {};
  const out = {};
  if (r.demoScreenshots) out.demoScreenshots = { names: [...r.demoScreenshots.names], domains: [...r.demoScreenshots.domains] };
  if ((_a = r.allowedPeople) == null ? void 0 : _a.length) out.allowedPeople = [...r.allowedPeople];
  return out;
}
function socialImageRulesFor(product) {
  return brandImageRules(product);
}
var HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
var hexes = (c) => [c == null ? void 0 : c.primary, c == null ? void 0 : c.secondary, c == null ? void 0 : c.accent].map((x) => String(x || "").trim()).filter((x) => HEX.test(x));
var strs2 = (v) => Array.isArray(v) ? v.map((x) => String(x || "").trim()).filter(Boolean) : [];
function socialPreflightBrandFromKit(kitRecord, opts = {}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
  const kit2 = kitRecord;
  const out = (kit2 == null ? void 0 : kit2.outputJson) || {};
  const gen = out.generation || {};
  const intake = opts.product ? COMPANY_BRAND_INTAKES[opts.product] : void 0;
  const brandNames = kit2 ? [...new Set([...strs2(gen.brandNames), String(((_a = kit2.inputs) == null ? void 0 : _a.brandName) || "").trim()].filter(Boolean))] : [];
  const livePalette = kit2 ? [.../* @__PURE__ */ new Set([...hexes((_b = out.tokens) == null ? void 0 : _b.colors), ...hexes((_c = kit2.inputs) == null ? void 0 : _c.siteColors)])] : [];
  const palette = livePalette;
  const topics = strs2((((_e = (_d = out.growth) == null ? void 0 : _d.seo) == null ? void 0 : _e.pillars) || []).map((p) => p == null ? void 0 : p.name));
  const viewerLines = strs2([(_f = out.icp) == null ? void 0 : _f.summary, ...((_g = out.icp) == null ? void 0 : _g.jobs) || []]);
  const viewerProblems = strs2((_h = out.icp) == null ? void 0 : _h.pains);
  const viewerBenefits = strs2((_i = out.icp) == null ? void 0 : _i.desires).length ? strs2((_j = out.icp) == null ? void 0 : _j.desires) : strs2((_k = out.icp) == null ? void 0 : _k.jobs);
  const bannedPhrases = strs2(gen.bannedPhrases);
  const src = (v) => v.length ? "live kit" : "missing";
  const sources = {
    brandNames: src(brandNames),
    // Rob I3: only an approved kit's own colors count; there is no draft fallback.
    palette: livePalette.length ? "live kit" : "missing",
    topics: src(topics),
    viewerLines: src(viewerLines),
    viewerProblems: src(viewerProblems),
    viewerBenefits: src(viewerBenefits),
    // Rob F: an approved kit with an empty list is measured "none banned"; only no kit at all is missing.
    bannedPhrases: kit2 ? "live kit" : "missing"
  };
  const kitMissing = [];
  if (!kit2) kitMissing.push("kit (no approved Staff kit)");
  for (const [k, v] of Object.entries(sources)) if (v === "missing") kitMissing.push(k);
  const kitText = kit2 ? [(_l = out.positioning) == null ? void 0 : _l.statement, (_m = out.positioning) == null ? void 0 : _m.uvp, out.narrative, (_n = kit2.inputs) == null ? void 0 : _n.pitch].filter(Boolean).join("\n") : String((intake == null ? void 0 : intake.pitch) || "");
  const displayName = brandNames[0] || String((intake == null ? void 0 : intake.brandName) || opts.product || "");
  return { brandNames, palette, topics, viewerLines, viewerProblems, viewerBenefits, bannedPhrases, kitMissing, sources, kitText, displayName };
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
function kitLockedColors(kit2) {
  var _a, _b;
  const fromTokens = (_b = (_a = kit2.outputJson) == null ? void 0 : _a.tokens) == null ? void 0 : _b.colors;
  if ((fromTokens == null ? void 0 : fromTokens.primary) && /^#[0-9a-f]{6}$/i.test(fromTokens.primary)) {
    return {
      primary: fromTokens.primary.toUpperCase(),
      secondary: (fromTokens.secondary || "#ECEFF1").toUpperCase(),
      accent: (fromTokens.accent || "#F5A623").toUpperCase()
    };
  }
  const site = kit2.inputs.siteColors;
  if ((site == null ? void 0 : site.primary) && /^#[0-9a-f]{6}$/i.test(site.primary)) {
    return {
      primary: site.primary.toUpperCase(),
      secondary: (site.secondary || "#ECEFF1").toUpperCase(),
      accent: (site.accent || "#F5A623").toUpperCase()
    };
  }
  return parseBrandColorsFromNotes(kit2.inputs.vibeNotes) || parseBrandColorsFromNotes(kit2.inputs.websiteContext);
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
function canvaBriefFromKit(kit2) {
  const colors = kitLockedColors(kit2);
  if (!colors) return { error: "Lock brand colors before opening Canva." };
  return buildCanvaLogoBrief({
    brandName: kit2.inputs.brandName,
    colors,
    vibe: kit2.inputs.vibePreset,
    pitch: kit2.inputs.pitch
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
function kitBelongsTo(kit2, workspaceId) {
  return Boolean(kit2 && clean2(String(kit2.workspaceId || "")) === clean2(workspaceId));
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
  const own = (kit2) => {
    if (!kitBelongsTo(kit2, ws)) throw new Error("That kit belongs to another workspace.");
    return kit2;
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
  BRAND_KIT_PACKAGE_VERSION,
  BRAND_KIT_PREFLIGHT_CHECKS,
  BRAND_KIT_PREFLIGHT_TARGET,
  BRAND_PALETTES,
  BRAND_PRODUCTS,
  BRAND_VIBES,
  CLASS_BRAND_VIBES,
  CLASS_PALETTES,
  GENERATION_DESKS,
  GENERATION_GUARD_LINES,
  GENERIC_PHRASES,
  KIT_GENERATOR_FAULT_CHECKS,
  LOGO_IMAGE_MODELS,
  RESERVED_KIT_WORKSPACES,
  applyBrandKitDirectives,
  applySiteTokens,
  approveBrandKit,
  approvedKitVoiceIds,
  assertClientKitWorkspace,
  blogDirectionBlock,
  brandImageRules,
  brandKitCauseContext,
  brandKitCauseInputs,
  brandKitColorsCheck,
  brandKitFontsCheck,
  brandKitGenerator,
  brandKitLogoCheck,
  brandKitOtherBrandTopicsCheck,
  brandKitPreflightFingerprint,
  brandKitPreflightRecord,
  brandKitPreflightRegistry,
  brandKitRequiredFieldsCheck,
  brandPreflightSeed,
  brandSystemPrompt,
  buildCanvaLogoBrief,
  buildGenerationInput,
  buildLogoPrompt,
  buildYamlTokens,
  canvaBriefFromKit,
  checkGenerationGuards,
  cleanFontName,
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
  findFirstPersonPlural,
  findWritingTermHits,
  firstPersonStrategy,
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
  isValidFontName,
  isValidHexColor,
  kitBelongsTo,
  kitBrandNames,
  kitCtaUrls,
  kitLockedColors,
  kitProblems,
  kitSystemFixNotify,
  kitTopicLines,
  kitWithDirection,
  knownBrandIntake,
  legacyCustomerWorkspaceId,
  mergeDirection,
  normalizeDirection,
  normalizeGenerationProfile,
  normalizeHexColor,
  normalizeImageSources,
  normalizePreset,
  normalizePresets,
  normalizeStrategy,
  offerUrlsWithDirection,
  otherBrandProfileFromKit,
  paletteById,
  paletteToVibeNotes,
  palettesForVibe,
  parseBrandColorsFromNotes,
  preflightBrandKit,
  presetsForDesk,
  probeBrandKitLogo,
  profilePromptLines,
  readGenerationAudit,
  readKitSystemFixLink,
  renderMarkdown,
  rerunSystemFixedKits,
  resolveColorToHex,
  runBrandKitStep,
  saveBrandKitFields,
  saveDirectionPresets,
  scoreBrandHex,
  siteTokensSummary,
  socialImageRulesFor,
  socialLinksFromHtml,
  socialPreflightBrandFromKit,
  socialWriterFields,
  tenantBrandIntake,
  tenantWorkspaceId,
  toFirstPersonSingular,
  topicWithDirection,
  upsertPreset,
  voiceDontTerms,
  withLogoConcepts,
  workspaceBrandKitApi
});
