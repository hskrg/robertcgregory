import {
  CLIENT_PORTFOLIO_MIRROR_URLS,
  CLIENT_SITE_PROOF_IMAGES,
  CLIENT_SITE_PROOF_PATH,
  FEATURE_PROOF_GROUPS,
  FEATURE_PROOF_IMAGES,
  FEATURE_PROOF_PATH,
  FIELDLANE_RATIOS,
  clientSiteProofForDomain,
  clientSiteProofForWorkspace,
  clientSiteProofPreferUrls,
  featureProofBrandForDomain,
  featureProofByGroup,
  featureProofForBrand,
  featureProofPreferUrls,
  fieldlaneVariant,
  galleryCatalogFor,
  galleryCatalogSize,
  galleryGroupLabel,
  galleryGroups,
  galleryItemByUrl,
  isClientSiteAssetUrl,
  isGalleryUrlAllowed,
  nextClientSiteProofImage,
  nextFeatureProofImage
} from "./chunk-GLUETDUS.js";
import {
  isCfjcWorkspace,
  isFcwWorkspace
} from "./chunk-FIRCQWPM.js";
import {
  BROLL_TOPICS,
  PAVILION_FEED_HASHTAGS,
  applyResearchedHashtags,
  buildDefaultBeatSheet,
  buildSocialWriterSystemPrompt,
  captionAllowsStaffDeskPortal,
  detectHashtagPlatform,
  dropBlockedHashtags,
  ensurePhraseInFirstSentence,
  ensureStoryboardBeats,
  expandLongFormVoiceover,
  featureHintsFromDraft,
  generationPromptSuffix,
  hashtagPolicyForPlatform,
  isLinkedInNarrativeNetwork,
  lengthenShortVoiceover,
  loadOfferUrls,
  lockedHashtagsForBrand,
  matchOfferUrl,
  nextDistinctSource,
  normalizeHashtag,
  normalizeWrittenPost,
  offerUrlKey,
  pickAssetsForTopics,
  polishShortVideoStoryboard,
  portalRoutesForCaption,
  researchSocialHashtags,
  scoreAssetForTopics,
  selectBrollTopics,
  synthesizeBeatSheetForLegacyStoryboard,
  writeSocialPost
} from "./chunk-TYW6GXWG.js";
import "./chunk-KKGRVQ5E.js";
import {
  capabilitiesForBrand,
  capabilityBrandForWorkspace,
  capabilityTopic,
  findCapabilityByTopic,
  isPageOrRouteLabel,
  pageRouteCapabilityTitles,
  preferCapabilityOfferUrls
} from "./chunk-JNG5MFEG.js";
import {
  AI_SUBJECT_WINDOW_DAYS,
  EXCLUSIVE_ACCOUNT_SOURCES,
  FEED_WEIGHTS,
  IMAGE_WINDOW_DAYS,
  LINKEDIN_WEIGHTS,
  VIDEO_WINDOW_DAYS,
  aiSubjectAllowed,
  assetAllowed,
  blockedKeysForBrand,
  hashAssetKey,
  ledgerEntriesFromUse,
  pickMedia,
  pickSource,
  unavailableKeys,
  weightsForShare
} from "./chunk-WG7OO7GM.js";
import {
  socialAccountChannels,
  socialAccountUsable
} from "./chunk-7CYA2744.js";
import {
  FILL_SKIP_BACKOFF_MS,
  FILL_SKIP_CODES,
  FILL_SKIP_LEDGER_MAX,
  OVERLAY_TEXT_MAX,
  SOCIAL_CADENCE_TIME_ZONE,
  addCalendarDays,
  cadenceChannelsEquivalent,
  dayKeyInTimeZone,
  fillRunShouldLog,
  fillSkipActive,
  fillSkipLedgerChanged,
  fillSkipLedgerRetried,
  fillSkipReason,
  fillSkipState,
  fillSkipSummary,
  fillSlotKey,
  nextFillSkipLedger,
  parseFillSkipLedger,
  parseFillSlotKey,
  partitionFillSlots,
  planChannelForNetwork,
  postOverlayText,
  startOfIsoWeekYmd,
  storeNetworkForPlanChannel,
  withFillSkipRows,
  zonedWallTime
} from "./chunk-JZASZQ4Y.js";
import {
  BLOG_CLUSTER_MAX_POSTS,
  BLOG_CLUSTER_MIN_POSTS,
  BLOG_EXTERNAL_LINKS_MAX,
  BLOG_INTERNAL_LINKS_MIN,
  BLOG_PILLARS,
  BLOG_TITLE_MAX,
  BLOG_WORDS_MAX,
  BLOG_WORDS_MIN,
  CHANNEL_CADENCE_CLIENT,
  CHANNEL_CADENCE_V2,
  DEFAULT_CADENCE_SLOT_HOUR,
  DEFAULT_CADENCE_SLOT_MINUTE,
  DEFAULT_CADENCE_WINDOW_WEEKS,
  DEFAULT_FEED_PER_WEEK,
  DEFAULT_FEED_WEEKDAYS,
  DEFAULT_GBP_PER_WEEK,
  DEFAULT_GBP_WEEKDAYS,
  DEFAULT_LONG_FORM_HOUR,
  DEFAULT_LONG_FORM_MINUTE,
  DEFAULT_LONG_FORM_PER_WEEK,
  DEFAULT_LONG_FORM_WEEKDAYS,
  DEFAULT_SHORT_PACKS_PER_WEEK,
  DEFAULT_SHORT_PACK_WEEKDAYS,
  HOUSE_STYLE_SYSTEM_LINES,
  SHORTS_PER_MONTH,
  SHORT_CARRIAGE,
  SOCIAL_ASPECT_RATIOS,
  SOCIAL_CADENCE_CONTRACT_VERSION,
  SOCIAL_CADENCE_SHORT_PACK,
  SOCIAL_POST_CONTRACT_VERSION,
  SOCIAL_VISUAL_TYPES,
  WEAK_CTA_PATTERNS,
  applyGeoHashtagPolicy,
  applyGeoHashtagsToCaption,
  assertMarketingWriteAllowed,
  blogClusterLinkPlan,
  blogFaqJsonLd,
  blogInternalLinksMax,
  blogPillarsForProduct,
  blogPostClusterRef,
  blogReadingMinutes,
  blogTargetPhraseBriefProblem,
  blogTitlePromisesBenefit,
  blogTitleReadsProblems,
  brandNameForGeoPolicy,
  composeBlogHtml,
  composeBlogMarkdown,
  composeSocialPostText,
  countWords,
  fitBlogTargetQuery,
  geoHashtagPolicyForBrand,
  imagePostAllowedOnChannel,
  isBlogInternalTarget,
  isBlogPillarId,
  isLocationHashtag,
  isShortPackRef,
  monthlyLaneTarget,
  normalizeBlogPath,
  productRequiresBlogPillar,
  socialChannelDaysTaken,
  tidyBlogTitle,
  validateBlogPostDraft,
  validateSocialPostDraft
} from "./chunk-32HDVJF4.js";
import {
  isBannedPavilionMarketingSource
} from "./chunk-WPTYTXJM.js";
import {
  FEED_SAFE_ZONE,
  FIT_PNG_KEY,
  OVERLAY_PNG_KEY,
  SHORT_FORM_SAFE_ZONE,
  conformTargetFor,
  galleryPickConfirmed,
  gbp4x3Enabled,
  imageSizeFromBytes,
  logoBox,
  readPngText,
  strictSizeProblem,
  withPngText
} from "./chunk-CJOXZKBS.js";
import {
  AI_IMAGE_TIMEOUT_MS,
  OPENAI,
  aiFetch,
  chatJson,
  visionModel
} from "./chunk-SFSXJ3OB.js";
import "./chunk-OFA4A62T.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/ai/blog.ts
import { blogContentPublishProblems } from "@hskrg/blog-staff/rules";
var SHAPE = `{"title":"","seoDescription":"","excerpt":"","category":"","pillar":"","secondaryKeywords":"","answer":"","sections":[{"heading":"","body":""}],"faq":[{"question":"","answer":""}],"cta":{"text":"","url":""}}`;
function pillarLinesForProduct(product) {
  const pillars = blogPillarsForProduct(product || "");
  if (!pillars.length) {
    return "pillar: leave blank. This product does not use Pavilion content pillars.";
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
var dashless = (s) => typeof s === "string" ? s.replace(/\s*[\u2013\u2014]\s*/g, ", ").trim() : "";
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
    title: dashless(raw.title),
    seoDescription: dashless(raw.seoDescription),
    excerpt: dashless(raw.excerpt),
    category: dashless(raw.category),
    pillar: pillar != null ? pillar : isBlogPillarId(rawPillar) ? rawPillar : void 0,
    targetQuery: phrase,
    answer: dashless(raw.answer),
    sections: list(raw.sections).map((s) => ({ heading: dashless(s == null ? void 0 : s.heading), body: dashless(s == null ? void 0 : s.body) })),
    faq: list(raw.faq).map((f) => ({ question: dashless(f == null ? void 0 : f.question), answer: dashless(f == null ? void 0 : f.answer) })),
    cta: { text: dashless(cta.text), url: typeof cta.url === "string" ? cta.url.trim() : "" }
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
  const lower = text.toLowerCase();
  let swapped = 0;
  let out = "";
  let index = 0;
  while (index < text.length) {
    const at = lower.indexOf(lowerNeedle, index);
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
    const withoutImages = text.replace(/!\[[^\]]*\]\([^)\s]+\)/g, (img) => {
      images.push(img);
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
    const path = normalizeBlogPath(new URL(url).pathname);
    if (path === "/") return "our homepage";
    const slug = path.split("/").filter(Boolean).pop() || "this page";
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
  const path = pathOfHref(url);
  return Boolean(path && (path === "/blog" || path.startsWith("/blog/")));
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
    const path = pathOfHref(href);
    if (!path || ctaPath && path === ctaPath) continue;
    paths.add(path);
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
    const path = pathOfHref(url);
    return Boolean(path) && !usedPaths.has(path);
  });
  const missing = Math.max(unlinkedSiblings.length, BLOG_INTERNAL_LINKS_MIN - usedPaths.size);
  if (missing <= 0) return draft;
  const pooled = mergeInternalCandidates(ctx.offerUrls, ctx.relatedBlogUrls || []).filter((url) => !siblings.includes(url));
  const candidates = [...unlinkedSiblings, ...pooled].filter((url) => {
    try {
      const path = pathOfHref(url);
      if (!path || path === "/") return false;
      if (ctaPath && path === ctaPath) return false;
      if (usedPaths.has(path)) return false;
      return isBlogInternalTarget(url, linkCtx);
    } catch (e) {
      return false;
    }
  });
  if (!candidates.length) return draft;
  const toAdd = candidates.slice(0, missing);
  let addIndex = 0;
  const sections = draft.sections.map((section) => {
    const url = toAdd[addIndex];
    if (!url) return section;
    const path = pathOfHref(url);
    if (path && section.body.includes(path)) return section;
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
  return blogContentPublishProblems({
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
  const pillarRule = productRequiresBlogPillar(product || "") ? "Follow the pillars. When a PILLAR is given below, the repair stays inside it. When none is given, choose the single pillar that fits this post and return its id in pillar. One pillar per post, never a blend, never blank where pillars are in play." : "pillar: leave blank. This product does not use Pavilion content pillars.";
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
    const chosen = dashless(raw.targetQuery);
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
    for (const part of dashless(modelValue).split(/[,;\n]/)) add(part);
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

// src/ai/topics.ts
var MAX_WAITING_AI_DRAFTS = 4;
function isoWeekKey(now = /* @__PURE__ */ new Date()) {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((d.getTime() - yearStart.getTime()) / 864e5 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}
var norm = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
function freshBlogTopics(opts) {
  var _a, _b, _c;
  const used = new Set(opts.used.map(norm));
  const brand = opts.brandTerms.map(norm).filter(Boolean);
  const fresh = (q) => {
    const n = norm(q);
    if (n.length < 8 || used.has(n) || brand.some((b) => n.includes(b))) return false;
    if (/^(i|we|yes|no|ok|okay|maybe|not sure)\b/.test(n)) return false;
    const words2 = n.match(/[a-z0-9']+/g) || [];
    return words2.length >= 3 && words2.some((word) => word.length >= 4);
  };
  const ideas = [...opts.ideas].filter((i) => i.status === "idea" && fresh(i.query)).sort((a, b) => b.impressions - a.impressions).map((i) => ({ query: i.query.trim(), source: "search-console" }));
  const fromKit = [...((_a = opts.kit.icp) == null ? void 0 : _a.pains) || [], ...((_c = (_b = opts.kit.growth) == null ? void 0 : _b.smm) == null ? void 0 : _c.angles) || []].map((s) => String(s || "").trim()).filter(fresh).map((query) => ({ query, source: "brand-kit" }));
  const seen = /* @__PURE__ */ new Set();
  return [...ideas, ...fromKit].filter((t) => !seen.has(norm(t.query)) && Boolean(seen.add(norm(t.query))));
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
      if (t && !seen.has(norm(t))) {
        seen.add(norm(t));
        kitTopics.push(t);
      }
    }
  }
  const capabilityTopics = [];
  for (const cap of opts.capabilities || []) {
    const t = capabilityTopic(cap);
    if (t.length >= 8 && !seen.has(norm(t))) {
      seen.add(norm(t));
      capabilityTopics.push(t);
    }
  }
  const all = [...capabilityTopics, ...kitTopics];
  const used = new Set(opts.used.map(norm));
  const fresh = all.filter((t) => !used.has(norm(t)));
  const stale = all.filter((t) => used.has(norm(t)));
  return [...fresh, ...stale].slice(0, Math.max(0, opts.count));
}

// src/ai/clusters.ts
var norm2 = (s) => s.trim().toLowerCase().replace(/\s+/g, " ");
var STOPWORDS = new Set(
  "a an and are as at be best by can do does for from get how i if in is it my of on or our the to vs we what when where which who why with you your without into about".split(
    " "
  )
);
function words(text) {
  return [
    ...new Set(
      (norm2(text).match(/[a-z0-9]+/g) || []).filter((w) => w.length > 2 && !STOPWORDS.has(w)).map((w) => w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w)
    )
  ];
}
function groupBlogThemes(opts) {
  const reserved = (opts.existing || []).flatMap((c) => c.posts.map((p) => p.query));
  let pool = freshBlogTopics(__spreadProps(__spreadValues({}, opts), { used: [...opts.used, ...reserved] })).map((t) => __spreadProps(__spreadValues({}, t), { words: words(t.query) }));
  const groups = [];
  const taken = new Set((opts.existing || []).map((c) => norm2(c.theme)));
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
  const rows = new Map((opts.rows || []).map((r) => [norm2(clean(r.query)), r]));
  const posts = [hub, ...spokes].map((topic, index) => {
    const row = rows.get(norm2(topic.query)) || {};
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
  const done = new Set(used.map(norm2));
  for (const cluster of [...clusters].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    const post = [...cluster.posts].sort((a, b) => a.position - b.position).find((p) => !p.slug && !done.has(norm2(p.query)));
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

// src/ai/site-images.ts
var SKIP_IMG = /(logo|icon|favicon|avatar|sprite|opengraph-image|twitter-image|org_riverside|demo\.onpavilion)/i;
var RASTER = /\.(jpe?g|png)$/i;
var MAX_BYTES = 8 * 1024 * 1024;
var PAVILION_PRODUCT_GALLERY = featureProofForBrand("pavilion");
function shouldSkipSiteImage(url, alt) {
  const path = url.split("?")[0] || url;
  const hay = `${url} ${alt}`;
  if (isBannedPavilionMarketingSource(hay) || isBannedPavilionMarketingSource(path)) return true;
  if (FEATURE_PROOF_PATH.test(path) || CLIENT_SITE_PROOF_PATH.test(path) || /\/gallery\/(features|clients)\//i.test(path)) {
    return false;
  }
  if (SKIP_IMG.test(hay)) return true;
  return false;
}
function siteImageKey(url) {
  try {
    const u = new URL(url.trim());
    return `${bareHost(u.hostname)}${u.pathname.replace(/\/+$/, "").toLowerCase()}`;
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
function bareHost(host) {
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
  const host = bareHost(domain);
  return found.filter((img) => {
    const u = new URL(img.url);
    return bareHost(u.hostname) === host && RASTER.test(u.pathname) && !shouldSkipSiteImage(u.pathname, img.alt);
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
  for (const img of lists.flat()) if (!byUrl.has(img.url)) byUrl.set(img.url, img);
  let linkPath2 = "";
  try {
    linkPath2 = new URL(input.link).pathname;
  } catch (e) {
  }
  const words2 = `${input.topic} ${linkPath2}`.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3);
  const score = (img) => {
    const hay = `${img.url} ${img.alt} ${img.page}`.toLowerCase();
    return (img.page === input.link ? 10 : 0) + words2.filter((w) => hay.includes(w)).length;
  };
  return [...byUrl.values()].sort((a, b) => score(b) - score(a)).slice(0, (_a = input.limit) != null ? _a : 8);
}
async function pickSiteImage(cfg, input) {
  if (!cfg.openaiKey) return null;
  const skip = skipKeys(input.excludeUrls);
  const brand = featureProofBrandForDomain(input.domain);
  const proof = brand ? featureProofForBrand(brand) : [];
  const clientProof = clientSiteProofForDomain(input.domain);
  if (skip.size > 0) {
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
    (c) => !skip.has(siteImageKey(c.url)) && !(brand && isClientSiteAssetUrl(c.url))
  );
  for (const g of [...proof, ...clientProof]) {
    if (skip.has(siteImageKey(g.url)) || collected.some((c) => siteImageKey(c.url) === siteImageKey(g.url))) continue;
    collected.push({ url: g.url, alt: g.alt, page: g.page });
  }
  for (const url of preferOrder) {
    if (skip.has(siteImageKey(url)) || collected.some((c) => siteImageKey(c.url) === siteImageKey(url))) continue;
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
    const img = await aiFetch(cfg)(url, { signal: AbortSignal.timeout(6e3) });
    const mime = (img.headers.get("content-type") || "").split(";")[0].trim();
    if (!img.ok || !/^image\/(jpeg|png)$/.test(mime)) return null;
    const bytes = Buffer.from(await img.arrayBuffer());
    if (!bytes.length || bytes.length > MAX_BYTES) return null;
    return { bytes, mime, url, hasOwnText };
  } catch (e) {
    return null;
  }
}

// src/ai/image.ts
import { Resvg } from "@resvg/resvg-js";
import satoriImport from "satori";
function satori(...args) {
  const mod = satoriImport;
  const fn = typeof mod === "function" ? mod : typeof (mod == null ? void 0 : mod.default) === "function" ? mod.default : null;
  if (!fn) throw new Error("satori module did not export a function");
  return fn(...args);
}
var HEX = /^#[0-9a-f]{6}$/i;
function readableOn(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6 ? "#111827" : "#ffffff";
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
  return contrastRatio(band, "#ffffff") >= contrastRatio(band, "#111827") ? "#ffffff" : "#111827";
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
  const png = new Resvg(svg, { fitTo: { mode: "original" } }).render().asPng();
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
  const { assertProviderSpend, openAiImageEstimateUsd } = await import("./spend-cap-F3R6R5ZW.js");
  await assertProviderSpend("openai-image", openAiImageEstimateUsd());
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
      const img = await aiFetch(cfg)(row.url, { signal: AbortSignal.timeout(15e3) });
      if (!img.ok) return { error: `${model} image URL fetch failed (${img.status})` };
      const mime = (img.headers.get("content-type") || "image/png").split(";")[0].trim() || "image/png";
      return { bytes: Buffer.from(await img.arrayBuffer()), mime };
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
async function composeAndStore(cfg, store, scene, sceneMime, visual, style, layout) {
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
    await store({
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
  const { visual, style, store } = input;
  const sources = ((_a = input.imageSources) == null ? void 0 : _a.length) ? new Set(input.imageSources) : null;
  const siteScene = input.siteScene && (!sources || sources.has("screenshots") || sources.has("gallery")) ? input.siteScene : null;
  const fit = input.fit || "cover";
  const purpose = input.purpose || "feed";
  const videoStill = purpose === "videoStill";
  if (siteScene) {
    const ownText = siteScene.hasOwnText || (cfg.openaiKey ? await sceneHasText(cfg, siteScene.bytes, siteScene.mime, true) : true);
    if (ownText) {
      const frameStyle = style || {
        primary: "#0f172a",
        secondary: "#1e293b",
        accent: "#38bdf8",
        text: "#ffffff",
        font: "Inter",
        visual: "",
        source: "site"
      };
      const headline = videoStill ? null : postOverlayText(visual.overlayText, input.overlayFallback) || null;
      let saved2 = await composeAndStore(cfg, store, siteScene.bytes, siteScene.mime, visual, frameStyle, {
        headline,
        fit: "frame",
        objectPosition: "center",
        screenshot: true
      });
      if (!saved2.ok && headline && /brand font/i.test(saved2.error)) {
        saved2 = await composeAndStore(cfg, store, siteScene.bytes, siteScene.mime, visual, frameStyle, {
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
    const saved = await composeAndStore(cfg, store, siteScene.bytes, siteScene.mime, visual, style, {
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
      const saved = await composeAndStore(cfg, store, scene.bytes, scene.mime, visual, style, {
        headline: videoStill ? null : postOverlayText(visual.overlayText, input.overlayFallback) || null,
        fit,
        // Cover: prefer top so heads stay in frame. Contain: never crops.
        objectPosition: fit === "cover" ? "center top" : "center"
      });
      return saved.ok ? __spreadProps(__spreadValues({}, saved), { model, source: "ai", sourceUrl: null }) : saved;
    }
  }
  if (videoStill && lastScene) {
    const saved = await composeAndStore(cfg, store, lastScene.bytes, lastScene.mime, visual, style, {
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
  const weekdays = (((_d = opts.weekdays) == null ? void 0 : _d.length) ? opts.weekdays : [...DEFAULT_CALENDAR_WEEKDAYS]).map((d) => Math.max(1, Math.min(7, Math.floor(d)))).slice(0, postsPerWeek);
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
  const shortWeekdays = (((_e = opts.shortWeekdays) == null ? void 0 : _e.length) ? opts.shortWeekdays : [...DEFAULT_VIDEO_SHORT_WEEKDAYS]).map((d) => Math.max(1, Math.min(7, Math.floor(d)))).slice(0, Math.max(1, shortsPerWeek));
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
    const d = days.get(s.dayKey) || { kinds: /* @__PURE__ */ new Set(), channels: /* @__PURE__ */ new Set(), long: /* @__PURE__ */ new Set() };
    if (s.kind === "video") for (const c of s.channels) d.long.add(c);
    else {
      d.kinds.add(kindOf[s.kind]);
      for (const c of s.channels) d.channels.add(c);
    }
    days.set(s.dayKey, d);
  }
  return [...days.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([dayKey, d]) => __spreadValues({
    dayKey,
    kind: d.kinds.size === 0 ? "long" : d.kinds.size === 1 ? [...d.kinds][0] : "mixed",
    channels: d.kinds.size ? [...d.channels].sort() : [...d.long].sort()
  }, d.long.size && d.kinds.size ? { long: [...d.long].sort() } : {}));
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
    const weekdays = lane.weekdays.map((d) => Math.max(1, Math.min(7, Math.floor(d)))).slice(0, lane.perWeek);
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
  const d = typeof p.scheduledAt === "string" ? new Date(p.scheduledAt) : p.scheduledAt;
  if (Number.isNaN(d.getTime())) return null;
  return dayKeyInTimeZone(d, SOCIAL_CADENCE_TIME_ZONE);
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
var LABEL = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  google_business: "Google Business",
  youtube: "YouTube",
  tiktok: "TikTok"
};
function label(channels) {
  return channels.map((c) => LABEL[c] || c).join(" + ");
}
function kindLabel(kind) {
  return kind === "video" ? "long video" : kind;
}
function shortDay(dayKey) {
  const [y, m, d] = dayKey.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" }).format(
    new Date(Date.UTC(y, m - 1, d, 12))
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

// src/ai/pool-image.ts
async function drawPoolImage(cfg, input) {
  var _a, _b;
  const img = input.image;
  if (img.source === "unsplash" && ((_a = input.imageSources) == null ? void 0 : _a.length) && !input.imageSources.includes("unsplash") && !input.imageSources.includes("gallery")) {
    return { ok: false, error: "This brand kit does not allow stock photos." };
  }
  let bytes = input.bytes;
  let mime = input.mime || "image/jpeg";
  if (!bytes) {
    if (img.source === "unsplash") return { ok: false, error: "An Unsplash photo is attached through unsplashPick (download tracking)." };
    try {
      const res = await (input.fetchImpl || fetch)(img.url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; HSKRG-Social/1.0)" }, signal: AbortSignal.timeout(15e3) });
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
    siteScene: { bytes, mime, url: img.url, hasOwnText: Boolean(img.hasOwnText) },
    visualStyle: input.visualStyle,
    imageSources: sources,
    overlayFallback: input.overlayFallback
  });
  if (!out.ok) return out;
  return __spreadProps(__spreadValues({}, out), { source: "gallery", sourceUrl: img.url });
}

// src/ai/draft.ts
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
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const style = resolveBrandStyle(input.kit, input.styleFallback);
  const capability = (_a = input.capability) != null ? _a : findCapabilityByTopic(input.capabilities, input.topic);
  const topic = capability && isPageOrRouteLabel(input.topic, capability.surface) ? capabilityTopic(capability) : input.topic;
  const loadedOffers = await loadOfferUrls(input.domain, { fetch: cfg.fetch });
  const preferredOffers = ((_c = (_b = input.generation) == null ? void 0 : _b.offerUrls) != null ? _c : []).filter((u) => /^https?:\/\//i.test(u));
  const offerUrls = [
    .../* @__PURE__ */ new Set([...preferredOffers, ...preferCapabilityOfferUrls(loadedOffers, input.domain, capability)])
  ];
  const longForm = input.mediaKind === "video" && input.videoForm === "long";
  const aspect = input.aspectRatio || (input.mediaKind === "video" ? longForm ? "16:9" : "9:16" : preferredAspectForNetwork(input.network, { format: input.format, linkUrl: input.linkUrl }));
  const siteTopic = capability ? `${capabilityTopic(capability)} ${capability.offerPath} ${topic}` : topic;
  const sitePages = capability ? preferCapabilityOfferUrls(offerUrls, input.domain, capability) : offerUrls;
  const preferredLink = sitePages[0] || offerUrls[0] || `https://${input.domain.replace(/^www\./i, "")}/`;
  const plannedHint = ((_d = capability == null ? void 0 : capability.visualHint) == null ? void 0 : _d.trim()) || `Photoreal scene for ${topic}, brand colors only, no text letters numbers logos or readable UI`;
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
    hashtags: ["#a", "#b", "#c"]
  };
  const siteScene = input.siteImages === false || (((_e = input.imageSources) == null ? void 0 : _e.length) ? !input.imageSources.some((src) => src === "screenshots" || src === "gallery") : false) ? null : await pickSiteImage(cfg, {
    domain: input.domain,
    link: preferredLink,
    pages: sitePages,
    topic: siteTopic,
    draft: provisionalDraft,
    excludeUrls: input.excludeSiteUrls,
    blockedKeys: (_f = input.blockedSiteKeys) != null ? _f : input.brand && input.ledger ? unavailableKeys(input.ledger, input.brand, input.network || "") : void 0,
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
    if (hint && !((_g = draft.visual.imagePrompt) == null ? void 0 : _g.includes(hint.slice(0, 40)))) {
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
    const hint = (_h = capability == null ? void 0 : capability.visualHint) == null ? void 0 : _h.trim();
    draft = __spreadProps(__spreadValues({}, draft), {
      visual: __spreadProps(__spreadValues({}, draft.visual), {
        type: "video",
        aspectRatio: ar,
        videoPrompt: draft.visual.videoPrompt || draft.visual.imagePrompt,
        storyboard: draft.visual.storyboard || {
          hookVisual: hint || `Photoreal frustrated trade contractor at a desk with a closed laptop, paperwork and hard hat nearby, no screen facing the camera, natural office light --ar ${ar}`,
          bodyVisual: hint || `Photoreal over-the-shoulder of a smiling contractor reviewing paper plans at a desk, tablet face-down, job site or van behind --ar ${ar}`,
          captions: draft.hook.slice(0, 80),
          voiceover: [draft.hook, draft.cta].filter(Boolean).join(" ").slice(0, longForm ? 1200 : 400)
        }
      })
    });
  }
  const linkedin = (input.network || "").toLowerCase().includes("linkedin");
  let aiBytes = null;
  const store = async (file) => {
    if (!siteScene) aiBytes = file.bytes;
    return input.store(file);
  };
  const image = siteScene || input.aiImages === true || linkedin && input.aiImages !== false ? await generatePostImage(cfg, { visual: draft.visual, style, store, siteScene, visualStyle: input.visualStyle, imageSources: input.imageSources, overlayFallback: draft.hook }) : {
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
    meta: __spreadValues(__spreadProps(__spreadValues({
      contract: SOCIAL_POST_CONTRACT_VERSION,
      model: written.model,
      imageModel: image.ok ? image.model : null,
      imageSource: image.ok ? image.source : null,
      imageSourceUrl: image.ok ? image.sourceUrl : null,
      imageError: image.ok ? null : image.error,
      // PLAT-548: the on-screen caption burned into this image (Approve checks it).
      imageOverlay: image.ok && image.overlayText ? { text: image.overlayText, url: image.url } : null,
      needsImage: image.ok ? false : true,
      syntheticMedia: image.ok && image.source === "ai"
    }, mediaUse ? { mediaUse } : {}), {
      topic,
      post: draft,
      // Fill may suggest a site/AI image; Rob must confirm or pick in Queue before Approve.
      galleryConfirmed: false
    }), ((_i = input.generation) == null ? void 0 : _i.audit) ? { generation: input.generation.audit } : {})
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
    const { isGalleryUrlAllowed: isGalleryUrlAllowed2 } = await import("./gallery-catalog-UVGLIGR3.js");
    if (!isGalleryUrlAllowed2(url, {
      domain: input.domain,
      workspaceId: input.workspaceId
    })) {
      return { ok: false, error: "That image is not in the safe public gallery for this workspace." };
    }
    const { aiFetch: aiFetch2 } = await import("./openai-OPIQYIT2.js");
    try {
      const img = await aiFetch2(cfg)(url, { signal: AbortSignal.timeout(12e3) });
      if (!img.ok) return { ok: false, error: "Could not download the gallery image." };
      const mime = (img.headers.get("content-type") || "").split(";")[0].trim() || "image/png";
      const bytes = Buffer.from(await img.arrayBuffer());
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
  primary: "#0f172a",
  secondary: "#1e293b",
  accent: "#38bdf8",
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
  const { conformImageBytes } = await import("./media-conform-D3GWU7BP.js");
  let bytes;
  try {
    bytes = await conformImageBytes(input.sharp, got.bytes, "pad", target, got.mime === "image/png", padColor);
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

// src/ai/r2.ts
import { createHash, createHmac, randomUUID } from "crypto";
var EMPTY_SHA256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
function sha256Hex(data) {
  return createHash("sha256").update(data).digest("hex");
}
function hmac(key, data) {
  return createHmac("sha256", key).update(data).digest();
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
  const toSign = ["AWS4-HMAC-SHA256", stamp, scope, sha256Hex(canonical)].join("\n");
  const kDate = hmac(`AWS4${input.secretAccessKey}`, day);
  const kSigning = hmac(hmac(hmac(kDate, input.region), input.service), "aws4_request");
  const signature = createHmac("sha256", kSigning).update(toSign).digest("hex");
  const _a = headers, { host: _host } = _a, rest = __objRest(_a, ["host"]);
  return __spreadProps(__spreadValues({}, rest), {
    authorization: `AWS4-HMAC-SHA256 Credential=${input.accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`
  });
}
function objectUrl(cfg, key) {
  const base = (cfg.endpoint || `https://${cfg.accountId}.r2.cloudflarestorage.com`).replace(/\/$/, "");
  const path = [cfg.bucket, ...key.split("/")].map(encodeURIComponent).join("/");
  return `${base}/${path}`;
}
async function r2Request(cfg, method, key, body, headers = {}) {
  var _a, _b, _c;
  const url = objectUrl(cfg, key);
  const signed = signV4({
    method,
    url,
    headers,
    payloadHash: body ? sha256Hex(body) : EMPTY_SHA256,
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
  const path = [cfg.bucket, ...key.split("/")].map(encodeURIComponent).join("/");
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
  const canonical = ["GET", `/${path}`, canonicalQuery, `host:${host}
`, "host", "UNSIGNED-PAYLOAD"].join("\n");
  const scope = `${day}/auto/s3/aws4_request`;
  const toSign = ["AWS4-HMAC-SHA256", stamp, scope, sha256Hex(canonical)].join("\n");
  const kDate = hmac(`AWS4${cfg.secretAccessKey}`, day);
  const kSigning = hmac(hmac(hmac(kDate, "auto"), "s3"), "aws4_request");
  const signature = createHmac("sha256", kSigning).update(toSign).digest("hex");
  return `${base}/${path}?${canonicalQuery}&X-Amz-Signature=${signature}`;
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
      const key = stable ? `${(_a = cfg.prefix) != null ? _a : ""}${stable}` : `${(_b = cfg.prefix) != null ? _b : ""}${base}-${randomUUID().slice(0, 8)}.${ext}`;
      await r2PutObject(cfg, key, file.bytes, file.mimeType);
      return { ok: true, id: key, url: cfg.publicUrl(key) };
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : String(e) };
    }
  };
}

// src/ai/staff.ts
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
export {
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
  PAVILION_FEED_HASHTAGS,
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
  ledgerEntriesFromUse,
  lengthenShortVoiceover,
  limitDraftLinks,
  limitExactPhrase,
  listRequiredSlots,
  loadOfferUrls,
  lockedHashtagsForBrand,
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
  researchSocialHashtags,
  resolveBrandStyle,
  resolveLaneChannels,
  resolveSecondaryKeywords,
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
  waitingDraftLimitForSource,
  weightsForShare,
  withBlogImages,
  withFillSkipRows,
  withGalleryConfirmed,
  withImageFailure,
  withRedrawnImage,
  writeBlogPost,
  writeSocialPost
};
