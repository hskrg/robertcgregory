import {
  chatJson
} from "./chunk-5NGHBK7W.js";
import {
  socialContentTypeOf,
  voiceoverScriptOf,
  withStoredPostKeywords
} from "./chunk-WJXYSOJV.js";
import {
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/ai/keywords.ts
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

export {
  KEYWORD_RESEARCH_SYSTEM,
  keywordResearchUserMessage,
  parseKeywordResearch,
  researchPostKeywords,
  rewriteOpeningWithKeyword,
  withPostKeywords,
  keywordGapFillHooks
};
