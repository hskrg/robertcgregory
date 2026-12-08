import { S as SocialPostDraft, a as SocialAspectRatio, b as SocialVideoBeatSheet, c as SocialVideoSceneSource, B as BlogPostDraft, d as BlogPillarId, M as MarketingWriteGateInput, e as BlogPostCluster, f as BlogCluster, g as BlogClusterPost, h as SocialCadenceKind, i as SocialCadencePlan, j as SocialVisualSpec, k as SocialFetch } from './compositor-s6K3Jcsn.cjs';
export { D as DEFAULT_CADENCE_WINDOW_WEEKS, l as SHORTS_PER_MONTH, m as SOCIAL_ASPECT_RATIOS, n as SOCIAL_POST_CONTRACT_VERSION, o as SOCIAL_VISUAL_TYPES, W as WEAK_CTA_PATTERNS, p as blogFaqJsonLd, q as composeBlogHtml, r as composeSocialPostText, v as validateSocialPostDraft } from './compositor-s6K3Jcsn.cjs';
import { S as SocialAiConfig, B as BrandKitInput, W as WritePostInput, a as WritePostResult, b as StoreImage, C as CadencePostLike, R as RequiredCadenceSlot, c as SocialCalendarSlot, d as SocialVideoCalendarSlot, e as BrandStyle, f as SiteScene, P as PostImageResult, g as BrandStyleFallback, h as SiteImage, i as SocialGenerationInput } from './cadence-plan-acX3JFKH.cjs';
export { j as CALENDAR_DRAFT_SOURCE, k as CALENDAR_LONG_FORM_HOUR, l as CALENDAR_LONG_FORM_MINUTE, m as CALENDAR_SLOT_HOUR, n as CALENDAR_SLOT_MINUTE, o as CadenceDayPlanRow, p as CadenceOccupancy, q as CadenceOccupancyRow, r as ChannelCadenceOpts, D as DEFAULT_CALENDAR_POSTS_PER_WEEK, s as DEFAULT_CALENDAR_WEEKDAYS, t as DEFAULT_CALENDAR_WEEKS, u as DEFAULT_VIDEO_LONG_FORM_PER_WEEK, v as DEFAULT_VIDEO_LONG_WEEKDAY, w as DEFAULT_VIDEO_SHORTS_PER_WEEK, x as DEFAULT_VIDEO_SHORT_WEEKDAYS, L as LONG_VOICE_CHARS, y as LockedVisualContext, M as MAX_CALENDAR_POSTS, z as MONTH_FILL_SLOT_CEILING, A as MonthlyCadenceRow, E as PlanFillOpts, F as SHORT_VIDEO_REPURPOSE_NETWORKS, G as SHORT_VOICE_CHARS, H as SOCIAL_CADENCE_TIME_ZONE, I as ShortsLanePlan, J as ShortsLaneRow, K as SocialVideoForm, N as StoredImage, O as brandCadencePlan, Q as cadenceChannelsEquivalent, T as cadenceDayPlan, U as cadenceKindForFormat, V as cadenceSnapshotForBrand, X as cadenceWindowEnd, Y as channelCadencePlan, Z as channelCadenceSnapshot, _ as channelCadenceTable, $ as feedChannelsForBrand, a0 as gbpChannelsForBrand, a1 as isNoVideoClientWorkspace, a2 as listRequiredSlots, a3 as monthlyCadenceGrid, a4 as planChannelForNetwork, a5 as planFillFromOpenSlots, a6 as planSocialCalendar, a7 as planSocialVideoCalendar, a8 as primaryShortVideoNetwork, a9 as resolveLaneChannels, aa as shortPackChannelsForBrand, ab as shortVideoGroupId, ac as shortVideoSeenKey, ad as shortsLanePlan, ae as slotOccupancy, af as staleDraftReason, ag as storeNetworkForPlanChannel, ah as topicsForSocialCalendar, ai as videoCalendarSeenKey, aj as videoFormForCadenceKind } from './cadence-plan-acX3JFKH.cjs';
import { S as ShortScriptRetryStep, P as ProductCapability, a as ProductCapabilityBrand } from './checks-BGJ5mekC.cjs';
export { b as bestViewerLine, c as capabilitiesForBrand, d as capabilitiesForBrandKey, e as capabilityBrandForWorkspace, f as capabilityTopic, g as findCapabilityByTopic, i as isPageOrRouteLabel, p as pageRouteCapabilityTitles, h as preferCapabilityOfferUrls } from './checks-BGJ5mekC.cjs';
import { S as SocialGeneratorHooks, P as PostKeywords, a as PoolImage } from './image-pool-DlH2MFsR.cjs';
import { U as UsableAccountLike, S as SocialAccountUsableOpts } from './account-usable-CgN3KZiX.cjs';
import { S as SharpLike } from './media-conform-QVag6zYT.cjs';
import { L as LedgerEntry, M as MediaUse } from './media-pick-BCvPW4Vk.cjs';
export { A as AI_SUBJECT_WINDOW_DAYS, E as EXCLUSIVE_ACCOUNT_SOURCES, F as FEED_WEIGHTS, I as IMAGE_WINDOW_DAYS, a as LINKEDIN_WEIGHTS, b as MediaAsset, c as MediaProvider, d as MediaSource, S as SourceWeights, V as VIDEO_WINDOW_DAYS, e as aiSubjectAllowed, f as assetAllowed, g as blockedKeysForBrand, h as hashAssetKey, l as ledgerEntriesFromUse, p as pickMedia, i as pickSource, u as unavailableKeys, w as weightsForShare } from './media-pick-BCvPW4Vk.cjs';
export { A as ApplyGeoHashtagOpts, G as GeoHashtagMode, a as GeoHashtagPolicy, b as applyGeoHashtagPolicy, c as applyGeoHashtagsToCaption, d as brandNameForGeoPolicy, g as geoHashtagPolicyForBrand, i as isLocationHashtag } from './geo-hashtags-D5j9Q_Ax.cjs';

type SocialHashtagPlatform = 'instagram' | 'tiktok' | 'linkedin' | 'facebook' | 'youtube' | 'google_business' | 'other';
type SocialHashtagPolicy = {
    platform: SocialHashtagPlatform;
    /** How many tags the draft must carry (within contract bounds). */
    count: {
        min: number;
        max: number;
    };
    /** One-line research brief for the model. */
    brief: string;
};
type ResearchedHashtags = {
    platform: SocialHashtagPlatform;
    /** Ranked shortlist (usually 8 to 12). Writer picks SOCIAL_HASHTAGS_MIN..MAX. */
    candidates: string[];
    /** Final tags to attach if the writer invents off-list tags. */
    selected: string[];
    model: string;
};
/** Normalize a raw tag into #CamelOrLower with no spaces. */
declare function normalizeHashtag(raw: string): string | null;
declare function detectHashtagPlatform(network?: string | null): SocialHashtagPlatform;
declare function hashtagPolicyForPlatform(platform: SocialHashtagPlatform): SocialHashtagPolicy;
/**
 * Research a ranked hashtag shortlist for this network + topic + brand kit.
 * Uses a dedicated model call (not the creative writer). Falls back to kit seeds.
 */
declare function researchSocialHashtags(cfg: SocialAiConfig, input: {
    network?: string | null;
    topic: string;
    brandName: string;
    kit: BrandKitInput;
}): Promise<ResearchedHashtags>;
/**
 * Hashtags locked for a network. Null leaves the set the writer researched for this post
 * (PLAT-940 / Rob 12/5: no static keyword or hashtag lists for any brand).
 * An empty array means the caption carries no hashtags.
 */
declare function lockedHashtagsForBrand(_brandName: string, network?: string | null): string[] | null;
/** Flooring Clearance Warehouse: one copy of each tag, and never #InteriorDesign. */
declare function dropBlockedHashtags(tags: string[], brandName: string, network?: string | null): string[];
/** Put a required phrase inside the first sentence. */
declare function ensurePhraseInFirstSentence(text: string, phrases: string[], fallback: string, max?: number): string;
/** Prefer writer tags that appear in the researched shortlist; otherwise use researched selected. */
declare function applyResearchedHashtags(written: string[] | undefined, researched: ResearchedHashtags): string[];

/** LinkedIn Image Fill uses long-form narrative (not the short feed blurb). */
declare function isLinkedInNarrativeNetwork(network?: string | null): boolean;
/** Exported for tests: system prompt the Fill writer sends for a network. */
declare function buildSocialWriterSystemPrompt(network: string, mediaKind?: 'image' | 'video', videoForm?: 'short' | 'long', researched?: ResearchedHashtags | null, brandName?: string, 
/** PLAT-496: kit / direction block appended after the house rules. */
promptBlock?: string, 
/** PLAT-876 S2: the post's classified content type (the voiceover word target follows its pace band). */
contentType?: string | null): string;
/**
 * PLAT-876 S2 (Rob 3:09 PM ET): the voiceover length line, targeted at the pace band up front:
 * word count = duration x target words a second (scriptWordTarget).
 */
declare function voiceoverWordTargetLine(form: 'short' | 'long', contentType?: string | null): string;
/** PLAT-496: the brand's generation block, after the house rules so it cannot loosen them. */
declare function generationPromptSuffix(generation?: {
    promptBlock?: string;
} | null): string;
/**
 * PLAT-932 / Rob 12/5 9:48 PM: the post's researched primary keyword (never a brand list) and the
 * brand's internal phrases (text.internal-jargon). The hook opens with the keyword; the phrases never appear.
 */
declare function seoKeywordLines(input: Pick<WritePostInput, 'bannedPhrases'> & {
    primaryKeyword?: string | null;
}): string;
/** Host + path only, for matching model links to crawled offer pages. */
declare function offerUrlKey(url: string): string | null;
/**
 * Map a model-written link onto an exact OFFER PAGES entry.
 * Accepts trailing slash, www, query, and hash noise; still rejects unknown paths.
 */
declare function matchOfferUrl(link: string, offerUrls: string[]): string | null;
declare function normalizeWrittenPost(raw: Record<string, unknown>): {
    draft: SocialPostDraft;
    link: string;
};
declare function writeSocialPost(cfg: SocialAiConfig, input: WritePostInput): Promise<WritePostResult>;
type PolishShortVideoStoryboardInput = {
    voiceover: string;
    /**
     * PLAT-860 retry step: 'lengthen' (same idea, more detail), 'more-scenes' (plan more scenes and
     * fill them), 'fresh-angle' (new angle on the topic). Default: a plain rewrite to 70 to 110 words.
     */
    mode?: 'rewrite' | 'lengthen' | 'more-scenes' | 'fresh-angle' | 'pauses';
    /** Word band for this rewrite (default 70 to 110). */
    minWords?: number;
    maxWords?: number;
    captions?: string;
    brandName: string;
    topic?: string;
    offerHint?: string;
    /** Exact on-screen CTA; spoken VO must end with this phrase. */
    ctaOverlay?: string;
    /** Brand voice dos (optional). */
    voiceDos?: string[];
};
type PolishShortVideoStoryboardResult = {
    ok: true;
    voiceover: string;
    captions: string;
    model: string;
} | {
    ok: false;
    error: string;
};
type ExpandLongFormVoiceoverInput = {
    voiceover: string;
    captions?: string;
    brandName: string;
    topic?: string;
    offerHint?: string;
    ctaOverlay?: string;
    voiceDos?: string[];
    /**
     * PLAT-863 / PLAT-876: the post's word range (scriptWordTarget for its stored content type). Unset =
     * the long-form range for `contentType` (no type = the format band). Below it the script is expanded,
     * above it rewritten shorter; the answer is accepted only inside it.
     */
    target?: {
        min: number;
        max: number;
    };
    contentType?: string | null;
};
/** PLAT-863: the word range a long-form narration must land in (the post's content type, else the format band). */
declare function longFormWordTarget(input: {
    target?: {
        min: number;
        max: number;
    } | null;
    contentType?: string | null;
}): {
    min: number;
    max: number;
};
type ExpandLongFormVoiceoverResult = {
    ok: true;
    voiceover: string;
    captions: string;
    model: string;
} | {
    ok: false;
    error: string;
};
/**
 * Fit a long-form storyboard VO to its word range before TTS (PLAT-863: the post's content-type range,
 * longFormWordTarget): a thin one is expanded, an overlong one rewritten shorter. The answer is accepted
 * only inside the range; anything else is an error (never a retime, never padded past the range).
 */
declare function expandLongFormVoiceover(cfg: SocialAiConfig, input: ExpandLongFormVoiceoverInput): Promise<ExpandLongFormVoiceoverResult>;
/**
 * Rewrite an existing storyboard VO into a natural 30 to 45 s Shorts script (70 to 110 words)
 * before TTS. Used on Staff Generate / Regenerate, and (PLAT-860) by the pre-TTS gate and the
 * video.min-duration / video.voice-pace retries to lengthen a script that is too short.
 */
declare function polishShortVideoStoryboard(cfg: SocialAiConfig, input: PolishShortVideoStoryboardInput): Promise<PolishShortVideoStoryboardResult>;
/** Pages a call to action may link to, offer pages first. Falls back to the home page. */
declare function loadOfferUrls(domain: string, opts?: {
    limit?: number;
    fetch?: SocialAiConfig['fetch'];
}): Promise<string[]>;
/**
 * PLAT-860: one of the three different Short script retries (SHORT_SCRIPT_RETRY_STEPS: lengthen,
 * more scenes, fresh angle) for the pre-TTS gate and the video.min-duration / video.voice-pace
 * ladders. Same call as polishShortVideoStoryboard with the step's mode and word band.
 */
declare function lengthenShortVoiceover(cfg: SocialAiConfig, input: Omit<PolishShortVideoStoryboardInput, 'mode' | 'minWords' | 'maxWords'>, step: Pick<ShortScriptRetryStep, 'mode' | 'minWords' | 'maxWords'>): Promise<PolishShortVideoStoryboardResult>;

/**
 * Rob 12/5: no brand has a static keyword list and Rob does not pick keywords. The writer researches
 * each post's primary keyword (+ up to 3 secondary) the same way the blog cluster research works
 * (clusters.ts outlineBlogCluster: chatJson with the brand context), for THAT post's topic, video /
 * image, transcript or caption and that brand's own kit context (PLAT-936: never another brand's lines).
 *
 * Stored on the row when the copy is written: ai_meta.post.primaryKeyword, secondaryKeywords,
 * keywordSource 'writer', keywordRationale (the HSKRG / RCG rows keep the same keys in verify.postKeywords).
 * PLAT-876 S2: the same call classifies the post's content type (contentType, stored beside the
 * keyword): no extra provider call, same model. It sets the voice pace band and the script length.
 */

type KeywordResearchInput = {
    brandName: string;
    /** That brand's own kit context only (positioning, audience, angles). */
    kit?: BrandKitInput;
    network?: string;
    topic?: string;
    caption?: string;
    title?: string;
    transcript?: string;
    /** What the image / video shows (alt, scene prompt, vision summary). */
    mediaDescription?: string;
};
declare const KEYWORD_RESEARCH_SYSTEM = "You research the search keyword for ONE social post and classify what kind of content it is. Return only JSON {\"primaryKeyword\":\"\",\"secondaryKeywords\":[],\"rationale\":\"\",\"contentType\":\"\"}. contentType: exactly one of entertainment, story, fast-hook (fun, story or punchy hook content), tutorial, how-to, product-review, ugc-demo (shows how to do or use something), deep-dive, education, finance-health, personal-advice (explains, teaches or advises on a considered topic); judge it from the post and the brand series / topic lines. primaryKeyword: the phrase real people type into YouTube, Google, TikTok or Instagram search to find exactly what THIS post shows; plain words, 2 to 5 words, no brand name, no hashtags, no internal product terms. secondaryKeywords: 0 to 3 related searches. rationale: one sentence, who searches it and why it fits. Use only the brand context and the post. No statistics, no em dashes.";
/** The user message, built like clusters.ts: brand context from that brand's kit, then the post. */
declare function keywordResearchUserMessage(input: KeywordResearchInput): string;
declare function parseKeywordResearch(raw: Record<string, unknown> | null): PostKeywords | null;
/** Research one post's keywords. null = could not (no key, model error): the check stays not measured. */
declare function researchPostKeywords(cfg: SocialAiConfig, input: KeywordResearchInput): Promise<PostKeywords | null>;
/**
 * Rewrite only the opening so its first 100 characters carry the keyword. null = could not.
 * PLAT-772: `voice` (optional) adds the desk's voice rules to the instruction (RCG: first person as Rob).
 */
declare function rewriteOpeningWithKeyword(cfg: SocialAiConfig, input: {
    caption: string;
    keyword: string;
    brandName: string;
    voice?: readonly string[];
}): Promise<string | null>;
/** ai_meta with the researched keywords stored on the post (ai_meta.post.*). */
declare function withPostKeywords(aiMeta: Record<string, unknown> | null | undefined, kw: PostKeywords): Record<string, unknown>;
/**
 * Rob 12/6 (PLAT-927 P1): the primary-keyword gap-fill for the preflight fix ladder, built on the
 * writer's own research (researchPostKeywords) and opening rewrite (rewriteOpeningWithKeyword). No
 * new writer: a desk with no copy generator still gets a researched keyword before a post is held.
 */
declare function keywordGapFillHooks(cfg: SocialAiConfig, brand: {
    brandName: string;
    kit?: BrandKitInput;
}): Required<Pick<SocialGeneratorHooks, 'researchKeyword' | 'rewriteOpening'>>;

/**
 * Default beat-sheet builders for Fill / Generate video.
 * Alternates canva_asset → portal_clip → ai_gallery → site_ui.
 */

type BuildDefaultBeatSheetInput = {
    aspectRatio?: SocialAspectRatio | string | null;
    /** Preferred scene count (Shorts clamped 8–12). */
    sceneCount?: number;
    /** Optional Library / gallery asset ids to assign round-robin to non-portal scenes. */
    assetIds?: string[];
    /** Optional portal routes (defaults to Queue / Calendar / Analytics / Outbound / SEO). */
    portalRoutes?: string[];
    /**
     * When false (local non-SaaS brands: CFJC, FCW), skip portal_clip and use
     * site_ui / canva_asset while preserving alternating sources.
     */
    allowPortalClips?: boolean;
    /** Workspace offer CTA burned into the final end-card highlight words. */
    offerCta?: string | null;
    /** Hook / pattern-interrupt line for scene 1 caption highlights. */
    hookOverlay?: string | null;
    /**
     * Product/feature phrases from the VO (e.g. "job wizard", "social queue").
     * When present, proof beats prefer portal_clip (or site_ui) over AI laptop stills.
     */
    featureHints?: string[] | null;
};
/** Next source that differs from `avoid` (and optionally from portal when disabled). */
declare function nextDistinctSource(avoid: SocialVideoSceneSource | null | undefined, opts?: {
    allowPortalClips?: boolean;
    prefer?: SocialVideoSceneSource[];
}): SocialVideoSceneSource;
/**
 * Build an alternating Hook→Proof→Outcome→CTA beat sheet.
 * Shorts: 8–12 scenes at ~3.2s. Long-form: 10 scenes at ~6s (scaled at assemble).
 */
declare function buildDefaultBeatSheet(input?: BuildDefaultBeatSheetInput): SocialVideoBeatSheet;
/** Attach default beats when a video storyboard is missing them. */
declare function ensureStoryboardBeats<T extends {
    voiceover?: string;
    captions?: string;
    hookVisual?: string;
    bodyVisual?: string;
    beats?: SocialVideoBeatSheet;
}>(storyboard: T, aspectRatio?: SocialAspectRatio | string | null, opts?: Pick<BuildDefaultBeatSheetInput, 'allowPortalClips' | 'offerCta' | 'hookOverlay' | 'assetIds' | 'portalRoutes' | 'featureHints'>): T;
/**
 * Regenerate / legacy drafts: always synthesize a full 8–12 scene beat sheet even when
 * only hookVisual/bodyVisual/voiceover exist ("0 to 3s" / "3 to 15s" Fill shape).
 */
declare function synthesizeBeatSheetForLegacyStoryboard(storyboard: {
    voiceover?: string;
    captions?: string;
    hookVisual?: string;
    bodyVisual?: string;
    beats?: SocialVideoBeatSheet;
}, opts?: BuildDefaultBeatSheetInput & {
    force?: boolean;
}): SocialVideoBeatSheet;

/**
 * Pick Shorts B-roll from the caption topic, not a fixed staff-desk reel.
 */
type BrollTopicId = 'field_jobs' | 'quotes' | 'follow_up' | 'static_site' | 'workspaces' | 'social_queue' | 'calendar' | 'analytics' | 'outbound' | 'seo';
type BrollTopic = {
    id: BrollTopicId;
    /** Portal route to prefer when a matching clip exists. */
    portalRoute?: string;
    keywords: RegExp;
    /** Keywords used to score feature-proof / library stills. */
    assetHints: string[];
};
declare const BROLL_TOPICS: BrollTopic[];
declare function selectBrollTopics(text: string): BrollTopic[];
/** Portal routes implied by the caption / VO. Empty when the topic is not a Staff desk. */
declare function portalRoutesForCaption(text: string): string[];
/**
 * Staff-desk portal clips are allowed only when the caption is actually about
 * those desks (queue, calendar, analytics, outbound, SEO, or workspaces).
 */
declare function captionAllowsStaffDeskPortal(text: string): boolean;
type TopicScorable = {
    url?: string;
    alt?: string;
    keywords?: string[];
    portalRoute?: string;
    filePath?: string;
    id?: string;
};
/** Higher scores are a closer match to the caption topics. */
declare function scoreAssetForTopics(asset: TopicScorable, topics: BrollTopic[]): number;
declare function pickAssetsForTopics<T extends TopicScorable>(assets: T[], text: string): T[];
declare function featureHintsFromDraft(input: {
    hook?: string | null;
    body?: string | null;
    caption?: string | null;
    title?: string | null;
    voiceover?: string | null;
    hookVisual?: string | null;
    bodyVisual?: string | null;
    overlayText?: string | null;
}): string[];

/**
 * Writes one blog draft (blog-draft.v1) from an approved brand kit. Never publishes.
 */

type WriteBlogInput = {
    brandName: string;
    kit: BrandKitInput;
    /** Search query or topic the post answers. */
    targetQuery: string;
    /** Exactly one content pillar, on brands that run a pillar strategy. */
    pillar?: BlogPillarId;
    /**
     * Product id (pavilion | businessrocket | auraflux).
     * Pavilion injects fixed pillars; BR/AF do not.
     */
    product?: string;
    /** Pages the call to action may link to; the writer must pick one exactly. Never /blog/ posts. */
    offerUrls: string[];
    /**
     * Other posts on this site for cluster cross-links (absolute /blog/… URLs).
     * Fix gaps and the writer use these when offer pages alone cannot reach the internal-link floor.
     */
    relatedBlogUrls?: string[];
    /** Live posts of the same theme cluster. These are linked before anything else. */
    siblingLinks?: {
        url: string;
        anchor: string;
    }[];
    /** Angle, keywords and role for a post in a theme cluster (see clusterBrief). */
    clusterBrief?: string;
    /** Titles already on the blog, so the draft does not repeat them. */
    existingTitles?: string[];
    /** Extra brand facts (site copy, services, service area). Only these and the kit may be stated. */
    facts?: string;
    /** When set, refuse writes that violate Brand Lite / marketing entitlements. */
    marketingGate?: MarketingWriteGateInput;
    /** PLAT-496: brand kit / direction block for the system prompt (composes with clusterBrief). */
    directionBlock?: string;
};
/** Best attempt of a write that never went green, so a caller can save it and hand it to Fix gaps. */
type PartialBlogDraft = {
    draft: BlogPostDraft;
    markdown: string;
    minutes: number;
    /** Comma separated secondary phrases that appear word for word in `markdown`. */
    secondaryKeywords: string;
    /** Validator rows still failing, as `field: message`. */
    problems: string[];
};
type WriteBlogResult = {
    ok: true;
    draft: BlogPostDraft;
    markdown: string;
    minutes: number;
    model: string;
    secondaryKeywords: string;
} | {
    ok: false;
    error: string;
    partial?: PartialBlogDraft;
};
declare function normalizeWrittenBlog(raw: Record<string, unknown>, targetQuery: string, pillar?: BlogPillarId): BlogPostDraft;
/**
 * Soft inserts like "your" between query words break contiguous includes() checks.
 * Collapse those fillers to the exact phrase when the words appear in order.
 */
declare function injectExactPhrase(text: string, phrase: string): string;
/**
 * Keep the writer's title, trimmed to {@link BLOG_TITLE_MAX} at a word boundary, and report what
 * is wrong with it. PLAT-835: code never builds a title by putting a verb (Simplify, Build,
 * Streamline, Migrate) or the raw phrase in front of it. A title that lacks the phrase, a benefit
 * or natural wording goes back to the writer with these problems (the draft validator lists
 * them), and after the retries the draft is held with how to pass.
 */
declare function titleWithPhraseAndBenefit(phrase: string, currentTitle?: string): {
    title: string;
    phrase: string;
    problems: string[];
};
/** Title, search snippet, and opening must each contain the exact target query. */
declare function ensurePhrasePlacement(draft: BlogPostDraft): BlogPostDraft;
declare function limitExactPhrase(text: string, phrase: string, state: {
    left: number;
}): string;
/**
 * Code owns the counting, not the model: links past the cap are unwrapped to
 * plain text in reading order, using the same counts the validator uses.
 */
declare function limitDraftLinks(draft: BlogPostDraft, ctx?: {
    siteHosts?: string[];
    offerUrls?: string[];
}): BlogPostDraft;
/**
 * When the model still undershoots internal links, inject real offer and related
 * blog URLs into section bodies. Code owns the count so Fix gaps cannot loop at zero.
 * Skips paths already linked (relative or absolute) and never uses the CTA path.
 */
declare function ensureBlogInternalLinks(draft: BlogPostDraft, ctx: {
    siteHosts?: string[];
    offerUrls: string[];
    relatedBlogUrls?: string[];
    siblingLinks?: {
        url: string;
    }[];
}): BlogPostDraft;
/** The pillar whose language best matches the draft, when the model picked none. */
declare function pillarForDraft(draft: BlogPostDraft): BlogPillarId | undefined;
type RepairBlogInput = WriteBlogInput & {
    /** Brand runs a pillar strategy: the repair must land on exactly one pillar. */
    requirePillar?: boolean;
    /** The post as it stands in the editor. The repair keeps its facts and angle. */
    current: {
        title: string;
        seoDescription?: string;
        excerpt?: string;
        category?: string;
        secondaryKeywords?: string;
        bodyMarkdown: string;
    };
    /** Checklist failures to close, in plain language. */
    problems: string[];
};
type RepairBlogResult = {
    ok: true;
    draft: BlogPostDraft;
    markdown: string;
    minutes: number;
    model: string;
    secondaryKeywords: string;
    /** Set when the draft came back better but not fully clean. Named for the editor. */
    remaining?: string[];
} | {
    ok: false;
    error: string;
};
declare function repairBlogPost(cfg: SocialAiConfig, input: RepairBlogInput): Promise<RepairBlogResult>;
/**
 * Place picked pictures inside a written body: one after an early section's first
 * paragraph, one after a later section's, any rest just before the FAQ. The writer
 * never emits image URLs, so pictures only ever arrive through the picker.
 */
declare function withBlogImages(markdown: string, pictures: {
    url: string;
    alt: string;
}[]): string;
/**
 * Two to four secondary phrases that appear word for word in the body (the Staff checklist
 * requires at least two). Keeps the writer's own phrases that qualify, then fills from the
 * most repeated two-word phrases in the body so a draft never reaches Staff with none.
 */
declare function resolveSecondaryKeywords(modelValue: unknown, markdown: string, targetQuery: string): string;
declare function writeBlogPost(cfg: SocialAiConfig, input: WriteBlogInput): Promise<WriteBlogResult>;

/**
 * Pure topic rules for the weekly AI writers (blog and social). No I/O.
 */

/** Unpublished AI drafts allowed to wait for review before a weekly writer pauses. */
declare const MAX_WAITING_AI_DRAFTS = 4;
/** ISO 8601 week key, e.g. `2026-W42`. */
declare function isoWeekKey(now?: Date): string;
/** A Search Console content idea; only these fields matter for picking. */
type TopicIdea = {
    query: string;
    impressions: number;
    status: string;
};
type BlogTopic = {
    query: string;
    from: 'search-console' | 'brand-kit' | 'cluster';
    /** Set when the topic is the next post of a theme cluster. */
    cluster?: BlogPostCluster;
};
type TopicSources = {
    ideas: TopicIdea[];
    kit: BrandKitInput;
    used: string[];
    brandTerms: string[];
};
/**
 * Every unused topic in writing order: Search Console ideas by impressions, then unused pains
 * and angles from the kit. Brand-name searches and fragments are dropped.
 */
declare function freshBlogTopics(opts: TopicSources): {
    query: string;
    source: 'search-console' | 'brand-kit';
}[];
/**
 * Next blog topic. An unfinished theme cluster comes first (hub, then spokes in order);
 * otherwise the strongest unused Search Console idea, else an unused kit pain or angle.
 */
declare function pickBlogTopic(opts: TopicSources & {
    clusters?: BlogCluster[];
}): BlogTopic | null;
/**
 * Up to `count` social topics. When `capabilities` is set (company brand Fill), those titles
 * come first. Kit angles / hooks / pains fill the rest or stand alone for customer workspaces.
 * Topics already used come last, so the writer cycles instead of stopping.
 */
declare function pickSocialTopics(opts: {
    kit: BrandKitInput;
    used: string[];
    count: number;
    capabilities?: readonly ProductCapability[];
}): string[];

/**
 * Theme planning for the weekly blog writer: group candidate topics into themes, outline each
 * theme as one hub plus spokes, hand out posts hub first, and link the set together as posts
 * go live. Keeps the existing topic sources (Search Console ideas, then brand kit pains).
 */

type BlogThemeGroup = {
    theme: string;
    /** Hub candidate first. */
    topics: {
        query: string;
        source: 'search-console' | 'brand-kit';
    }[];
};
/**
 * Candidate topics grouped by a shared word. A theme needs at least 3 real topics (the
 * checklist spoke makes 4) and holds at most 5. Topics already reserved by a cluster are
 * left out, and leftovers stay available to the one-off writer.
 */
declare function groupBlogThemes(opts: {
    ideas: TopicIdea[];
    kit: BrandKitInput;
    used: string[];
    brandTerms: string[];
    existing?: BlogCluster[];
}): BlogThemeGroup[];
type OutlineRow = {
    query?: unknown;
    angle?: unknown;
    keywords?: unknown;
    tip?: unknown;
    conversionRole?: unknown;
};
/** Hub first, real topics next, the evaluation checklist last. Model text is optional. */
declare function assembleBlogCluster(opts: {
    group: BlogThemeGroup;
    brandName: string;
    rows?: OutlineRow[];
    now?: Date;
}): BlogCluster;
/** Ask the model for angles, keywords, tips and the conversion role. Falls back to plain defaults. */
declare function outlineBlogCluster(cfg: SocialAiConfig, opts: {
    group: BlogThemeGroup;
    brandName: string;
    kit: BrandKitInput;
    model?: string;
    now?: Date;
}): Promise<BlogCluster>;
/** Search Console queries a cluster reserves: mark those ideas `planned`. */
declare function plannedClusterQueries(cluster: BlogCluster): string[];
/** The next unwritten post: oldest unfinished cluster first, hub before spokes, in order. */
declare function nextClusterPost(clusters: BlogCluster[], used: string[]): {
    cluster: BlogCluster;
    post: BlogClusterPost;
} | null;
/** The writer's brief for one post in a set. */
declare function clusterBrief(cluster: BlogCluster, post: BlogClusterPost): string;
type SiblingLink = {
    url: string;
    anchor: string;
    about: string;
};
/** Planned links from this post whose targets are already live. */
declare function clusterSiblingLinks(cluster: BlogCluster, position: number, liveUrls: ReadonlyMap<number, string>): SiblingLink[];
/**
 * Add any missing planned links to a saved post. Run when a post is released, for it and for
 * every sibling that links to it, so the hub gains each spoke in the matching section and
 * nothing ever links to a page that is not live yet.
 */
declare function applyClusterLinks(markdown: string, links: SiblingLink[]): string;

type BlogPicture = {
    url: string;
    alt: string;
    source: 'gallery' | 'canva' | 'unsplash' | 'site' | 'generated';
};
/** Inline body pictures to place (plus a separate featured header). Matches withBlogImages slots. */
declare const BLOG_INLINE_PICTURE_TARGET = 2;
declare function countBlogInlineImages(markdown: string): number;
/** Normalize for exclude matching across www / query / protocol variants. */
declare function blogImageExcludeKey(url: string): string;
/** Featured + inline image URLs already used on other posts (for pickBlogPictures exclude). */
declare function collectUsedBlogImageUrls(posts: Array<{
    featuredImage?: string | null;
    bodyMarkdown?: string | null;
}>): string[];
/**
 * Top up a post body to the inline picture target. Does not touch the featured header.
 * Used by Make pictures so Staff is not stuck with header-only posts.
 */
declare function ensureBlogBodyPictures(cfg: SocialAiConfig, input: PickBlogPicturesInput & {
    markdown: string;
}): Promise<{
    markdown: string;
    added: number;
    pictures: BlogPicture[];
}>;
type PoolBrand = 'businessrocket' | 'pavilion' | 'auraflux';
/** Pool photos scored by how their tags match the post. Stable order, no repeats. */
declare function unsplashPoolPicks(query: string, count: number, exclude?: ReadonlySet<string>, brand?: PoolBrand): BlogPicture[];
/**
 * Real stock photos for video scenes, never AI. With an Unsplash key: portrait search results for
 * the topic first (each pick is registered with Unsplash's download endpoint, as the API terms
 * ask). Always topped up from the curated pool, so it works with no key.
 */
declare function stockVideoStills(query: string, count: number, opts?: {
    unsplashKey?: string;
    exclude?: ReadonlySet<string>;
    fetchImpl?: typeof fetch;
    brand?: PoolBrand;
}): Promise<BlogPicture[]>;
type PickBlogPicturesInput = {
    /** Search phrase or topic the pictures should illustrate. */
    query: string;
    domain: string;
    /** Pages to crawl for site photos, best first. */
    pages: string[];
    count?: number;
    /**
     * Absolute image URLs already used on this blog (other posts + this draft).
     * Matched by host+path so the same screenshot does not appear on two posts.
     */
    exclude?: string[];
    /** Unsplash API key. The verified pool is used when it is absent. */
    unsplashKey?: string;
    /** Brand image store. Generated scenes are skipped without one. */
    store?: StoreImage;
    /** Staff / brand workspace id for gallery catalog scope (br, pavilion, auraflux). */
    workspaceId?: string;
    /**
     * Hosted Canva brand-library exports (or other approved brand folder URLs).
     * Prefer these after product gallery screenshots and before Unsplash.
     */
    canvaUrls?: Array<string | {
        url: string;
        alt?: string;
    }>;
};
/**
 * Gallery / portal screenshots first, Canva brand library second, site crawl third,
 * Unsplash fourth, generated scene last. Never reuses a URL in `exclude`.
 */
declare function pickBlogPictures(cfg: SocialAiConfig, input: PickBlogPicturesInput): Promise<BlogPicture[]>;

/**
 * PLAT-631 items 2, 6 and 7: which channels count toward open slots, and where stale drafts go.
 *
 * - Item 2: a channel counts only with a connected, healthy account (or when the brand posts it by
 *   hand or through Buffer). Business Rocket showed "Instagram · feed 0/13 · 13 open" with no
 *   Instagram account, because the panel counted every configured channel.
 * - Items 6 and 7: a draft dated in the past (FCW, Nov 23) or with no date (CFJC GBP) holds no
 *   slot, so it sat while Fill drafted over the days it should have taken. Fill moves each one to
 *   the earliest open cadence day for its channel and format (the same open cells Fill would fill),
 *   or flags it with the reason when no day is open. Nothing is deleted.
 */

/** One account row as brands store it (Business Rocket platform/status/health/meta; Pavilion/AF channel). */
type SlotAccountLike = UsableAccountLike;
/**
 * Connected and usable (PLAT-653: the shared {@link socialAccountUsable}, the same rule Admin
 * Connections and publish use): status connected, token health not expired, revoked or error,
 * and on the workspace's pinned Page (PLAT-606 aliases count) when the row names one.
 */
declare function slotAccountHealthy(account: SlotAccountLike, opts?: SocialAccountUsableOpts): boolean;
/**
 * Split configured channels into the ones that count toward open slots (`live`) and the ones that
 * do not (`notConnected`). `byHand` channels count without an account (posted by hand or through
 * Buffer, such as Business Rocket LinkedIn, Google Business and TikTok).
 */
declare function cadenceChannelsWithHealthyAccounts(channels: readonly string[], accounts: readonly SlotAccountLike[], opts?: {
    byHand?: readonly string[];
    workspaceId?: string | null;
}): {
    live: string[];
    notConnected: string[];
};
type DraftReslotPost = CadencePostLike & {
    id: string;
};
type DraftReslot = {
    id: string;
    reason: 'past' | 'undated';
    /** The draft's old time (ISO), or null when it had none. */
    from: string | null;
    kind: SocialCadenceKind;
    channels: string[];
    /** The new slot, or null when it was flagged. */
    to: Date | null;
    dayKey: string | null;
    /** One line for the Fill message, desk log, and the draft's flag. */
    note: string;
};
/** Longest search for a stale draft's new day (the cadence window cap). */
declare const DRAFT_RESLOT_MAX_WEEKS = 12;
/**
 * Plan new slots for past-dated and undated drafts. Pure: the brand writes the moves.
 * - Oldest first (undated last), each to the earliest open cell of its own channel and format
 *   inside the Fill window (`weeks`, `through`), then up to 12 weeks out when the window is full.
 * - A draft on several networks (FCW Facebook + Instagram) needs a day open on every one of them.
 * - Open cells follow the same rules as Fill: one post per channel per day (PLAT-642 shared rule),
 *   never past a week's target. Each move takes its cell, so two drafts never share one.
 * - A draft on a channel outside `channels` (not connected) or with no open day is flagged, not moved.
 */
declare function planDraftReslots(posts: readonly DraftReslotPost[], plan: SocialCadencePlan, opts?: {
    now?: Date;
    weeks?: number;
    through?: string | null;
    channels?: readonly string[];
    only?: (post: DraftReslotPost) => boolean;
}): DraftReslot[];

/**
 * Monthly social sprint: plan a month of open cadence slots into time-boxed chunks
 * so Staff Fill can finish without one 300s Vercel request doing the whole month.
 *
 * Sprint-tagged drafts bypass the weekly waiting-draft choke. They still need
 * Rob image OK / Canva finals before schedule.
 */

/** aiMeta.source for month-ahead sprint drafts (distinct from weekly calendar fill). */
declare const MONTHLY_SPRINT_SOURCE = "monthly-sprint";
/**
 * Slots per HTTP Fill chunk. One feed post or one short pack can take 30 to 90s
 * (copy + image or storyboard). Three units usually fit under the 240s budget.
 */
declare const MONTHLY_SPRINT_CHUNK_SLOTS = 3;
/** Soft ceiling for sprint-tagged drafts waiting for approve (about one brand-month). */
declare const MONTHLY_SPRINT_WAITING_DRAFT_LIMIT = 48;
/** Default wall time for one chunk under Vercel maxDuration 300s. */
declare const MONTHLY_SPRINT_CHUNK_BUDGET_MS = 220000;
/** Brand stagger between fleet waves so the shared OpenAI key is not hammered. */
declare const MONTHLY_SPRINT_BRAND_STAGGER_MS = 180000;
declare const MONTHLY_SPRINT_BRANDS: readonly ["pavilion", "businessrocket", "auraflux"];
type MonthlySprintBrand = (typeof MONTHLY_SPRINT_BRANDS)[number];
type MonthlySprintMediaKind = 'image' | 'video';
type MonthlySprintChunkPlan = {
    /** 0-based chunk index in this media wave. */
    chunkIndex: number;
    /** Inclusive start into the open-slot list. */
    cursor: number;
    /** Exclusive end into the open-slot list. */
    end: number;
    /** How many open slots this chunk should attempt. */
    size: number;
    mediaKind: MonthlySprintMediaKind;
};
type MonthlySprintProgress = {
    brand: string;
    mediaKind: MonthlySprintMediaKind;
    /** Open slots planned for this media kind before generation. */
    planned: number;
    /** Slot index to start the next chunk (0 when fresh). */
    cursor: number;
    /** Slots successfully drafted so far in this sprint wave. */
    drafted: number;
    /** Slots skipped (errors, duplicates, time). */
    skipped: number;
    /** True when cursor >= planned. */
    done: boolean;
    note: string;
};
type MonthlySprintScorecard = {
    brand: string;
    image: MonthlySprintProgress;
    video: MonthlySprintProgress;
    /** Drafts with an image URL ready for Rob / Canva. */
    imageReady: number;
    /** Video drafts with an mp4 attached. */
    videoReady: number;
    /** Drafts still blocked (no image, video generating, or video error). */
    blocked: number;
};
type MonthlySprintChunkResult = {
    drafted: number;
    skipped: number;
    note: string;
    weekKeys: string[];
    /** Next cursor after this chunk. */
    cursor: number;
    remaining: number;
    done: boolean;
    source: typeof MONTHLY_SPRINT_SOURCE;
};
declare function isMonthlySprintSource(source: unknown): boolean;
/**
 * Waiting-draft ceiling. Weekly automation stays at MAX_WAITING_AI_DRAFTS.
 * Sprint mode allows a full month of drafts per brand.
 */
declare function waitingDraftLimitForSource(source: unknown): number;
declare function countWaitingDrafts(posts: Array<{
    status?: string | null;
    aiMeta?: Record<string, unknown> | null;
}>, opts?: {
    source?: string;
}): number;
/**
 * Whether weekly/cron writers should pause. Sprint-tagged drafts do not count
 * against the weekly waiting cap.
 */
declare function shouldPauseForWaitingDrafts(posts: Array<{
    status?: string | null;
    aiMeta?: Record<string, unknown> | null;
}>, opts?: {
    force?: boolean;
}): {
    pause: boolean;
    waiting: number;
    limit: number;
    note: string;
};
type SlotLike = RequiredCadenceSlot | SocialCalendarSlot | SocialVideoCalendarSlot;
/**
 * Slice open slots into Fill chunks that fit one serverless budget.
 */
declare function planMonthlySprintChunks(openSlots: readonly SlotLike[], opts?: {
    chunkSize?: number;
    mediaKind?: MonthlySprintMediaKind;
    /** Cap total slots planned (defaults to MAX_CALENDAR_POSTS). */
    max?: number;
}): MonthlySprintChunkPlan[];
/** Next chunk from a cursor into an open-slot list. */
declare function nextMonthlySprintChunk(openCount: number, cursor: number, opts?: {
    chunkSize?: number;
    mediaKind?: MonthlySprintMediaKind;
}): MonthlySprintChunkPlan | null;
/**
 * Slice open slots for one Fill HTTP chunk. When sprint is false, returns the
 * full list (subject to max) and marks done.
 */
declare function sliceOpenSlotsForChunk<T>(openSlots: readonly T[], opts?: {
    sprint?: boolean;
    cursor?: number;
    chunkSize?: number;
    max?: number;
}): {
    slots: T[];
    cursor: number;
    nextCursor: number;
    remaining: number;
    done: boolean;
    planned: number;
};
type KeyedSlot = {
    scheduledAt: Date;
    channels: readonly string[];
    kind?: string;
};
/**
 * Sprint cursor for a cadence slot (PLAT-631): its time in ms x 64 plus a fixed channel and kind
 * rank, so the order matches the open-slot list and the cursor survives drafts dropping out.
 */
declare function sprintSlotKey(slot: KeyedSlot): number;
declare function fillDraftSource(sprint?: boolean): string;
/** True for weekly calendar fill or monthly sprint drafts. */
declare function isCalendarOrSprintSource(source: unknown): boolean;
declare function emptyMonthlySprintProgress(brand: string, mediaKind: MonthlySprintMediaKind): MonthlySprintProgress;
declare function applyChunkToProgress(prev: MonthlySprintProgress, chunk: MonthlySprintChunkResult, planned: number): MonthlySprintProgress;
/**
 * Scorecard helpers for Staff / fleet CLI. Callers supply counts from their store.
 */
declare function buildMonthlySprintScorecard(input: {
    brand: string;
    image: MonthlySprintProgress;
    video: MonthlySprintProgress;
    imageReady: number;
    videoReady: number;
    blocked: number;
}): MonthlySprintScorecard;
/**
 * Pure orchestrator plan for one brand + media kind: how many chunks and in what order.
 * Brand apps run each chunk via Fill with source monthly-sprint.
 */
declare function runMonthlySocialSprintPlan(opts: {
    brand: string;
    openSlotCount: number;
    mediaKind: MonthlySprintMediaKind;
    chunkSize?: number;
    cursor?: number;
}): {
    brand: string;
    mediaKind: MonthlySprintMediaKind;
    planned: number;
    chunks: MonthlySprintChunkPlan[];
    next: MonthlySprintChunkPlan | null;
};

/** Longest a skipped slot waits before Fill tries it again with nothing changed. */
declare const FILL_SKIP_BACKOFF_MS: number;
/** Most entries kept (nearest days first). The desk log caps meta at 4000 characters. */
declare const FILL_SKIP_LEDGER_MAX = 30;
type FillSkipCode = 
/** Fill has no maker for this channel and format (Facebook or LinkedIn shorts, TikTok long). */
'no_video_maker'
/** The channel has no connected, healthy account. */
 | 'no_account'
/** Another post already holds the channel's day. */
 | 'day_held'
/** The brand kit gave no topic for the slot. */
 | 'no_topic'
/** The picked topic is already drafted that week. */
 | 'duplicate'
/** The writer (or its guard) refused the draft. This is the one that spends, so it backs off too. */
 | 'draft_failed';
declare const FILL_SKIP_CODES: readonly FillSkipCode[];
/** One skipped slot. Short keys keep the ledger inside the desk event's meta. */
type FillSkipEntry = {
    /** fillSlotKey: `YYYY-MM-DD|channel|kind`. */
    k: string;
    c: FillSkipCode;
    /** fillSkipState of what the reason depends on. */
    s: string;
    /** When it was tried (ms). */
    a: number;
    /** Short detail (the writer's error), only for draft_failed. */
    d?: string;
};
type FillSlotLike = {
    dayKey?: string;
    scheduledAt?: Date | string | null;
    channels: readonly string[];
    kind?: string;
};
/** Stable key of a cadence slot: its New York day, channel(s) and kind. */
declare function fillSlotKey(slot: FillSlotLike): string;
/** Short stamp (FNV-1a, base36) of what a skip reason depends on. Same input, same stamp. */
declare function fillSkipState(...parts: unknown[]): string;
/** Ledger from a desk event's meta (or anything else). Bad rows are dropped. */
declare function parseFillSkipLedger(raw: unknown): FillSkipEntry[];
/** True while the slot waits: same state, tried less than a day ago. */
declare function fillSkipActive(entry: FillSkipEntry, opts: {
    now?: Date | number;
    state: string;
}): boolean;
/**
 * Split open slots into the ones to try now and the ones still backed off. Call it before slicing a
 * sprint chunk, so a tick moves on to the next fillable slot instead of the same three.
 */
declare function partitionFillSlots<T>(slots: readonly T[], ledger: readonly FillSkipEntry[], opts: {
    now?: Date | number;
    keyOf: (slot: T) => string;
    stateOf: (slot: T) => string;
}): {
    fresh: T[];
    waiting: Array<{
        slot: T;
        entry: FillSkipEntry;
    }>;
};
/**
 * The ledger after a run. `attempted` is every slot key the run tried (filled or skipped); `skips`
 * are the ones it skipped. Kept: earlier entries the run did not touch, still inside the backoff
 * window and not for a past day. Dropped: slots the run filled, expired entries, past days, and
 * (with `openKeys`) slots no longer open (a post took the day).
 */
declare function nextFillSkipLedger(prev: readonly FillSkipEntry[], opts: {
    now?: Date | number;
    attempted: readonly string[];
    skips: readonly FillSkipEntry[];
    /** Every open slot key this run planned (unfiltered). An entry whose slot is no longer open is dropped. */
    openKeys?: ReadonlySet<string>;
}): FillSkipEntry[];
/** True when the ledger gained, lost or changed a slot (code or state). Same set means no new event. */
declare function fillSkipLedgerChanged(prev: readonly FillSkipEntry[], next: readonly FillSkipEntry[]): boolean;
/** A slot in both ledgers was tried again (its attempt time moved forward). */
declare function fillSkipLedgerRetried(prev: readonly FillSkipEntry[], next: readonly FillSkipEntry[]): boolean;
/** Parts of a ledger key. */
declare function parseFillSlotKey(key: string): {
    dayKey: string;
    channels: string[];
    kind: string;
};
/** One line for one skipped slot, e.g. "Facebook short Tue Dec 1: Fill has no short maker for Facebook. …". */
declare function fillSkipReason(entry: FillSkipEntry): string;
/**
 * The panel and desk note: one line per channel, kind and reason, with its days, e.g.
 * "Facebook short (Tue Dec 1, Tue Dec 8): Fill has no short maker for Facebook. …".
 */
declare function fillSkipSummary(ledger: readonly FillSkipEntry[], opts?: {
    max?: number;
}): string[];
/**
 * Slot panel rows with the skip note (PLAT-652): `fillSkipped` slots waiting on a change and the one
 * reason line, so the panel says why a row stays open instead of the desk logging it every tick.
 */
declare function withFillSkipRows<R extends {
    channel: string;
    kind: string;
}>(rows: readonly R[], ledger: readonly FillSkipEntry[]): Array<R & {
    fillSkipped?: number;
    fillSkipNote?: string;
}>;
/**
 * Whether a Fill run writes a desk event (PLAT-652): it drafted something, or the skip ledger
 * changed, or a run-level note (no kit, no key) is new or a day old. Otherwise the tick is silent.
 */
declare function fillRunShouldLog(opts: {
    drafted: number;
    prevLedger: readonly FillSkipEntry[];
    nextLedger: readonly FillSkipEntry[] | null;
    note?: string;
    prevNote?: string | null;
    prevAt?: string | number | null;
    now?: Date | number;
}): boolean;

/** WCAG contrast ratio of two #rrggbb colors (1 to 21). Non-hex input counts as 1. */
declare function contrastRatio(a: string, b: string): number;
/**
 * PLAT-548: headline color on the band. The kit text color when it reads (4.5:1, WCAG AA),
 * otherwise white or near-black, whichever contrasts more.
 */
declare function bandTextColor(band: string, text: string): string;
/** Kit colors win, then the brand's site palette. No colors at all returns null (no image). */
declare function resolveBrandStyle(kit: BrandKitInput, fallback?: BrandStyleFallback | null): BrandStyle | null;
declare const POST_CANVAS: Record<string, {
    width: number;
    height: number;
    band: number;
}>;
/** Aspect of the scene area under the band, used to pick the generation size. */
declare function sceneShape(ratio: string): 'landscape' | 'square' | 'portrait';
/** `headline: null` drops the band (the image carries its own text). `fit: 'contain'` never crops. */
/**
 * Size the brand band and headline font so every word stays inside the band.
 * Long blog titles (~60 chars) used to spill onto the photo under a fixed 30% band.
 */
declare function fitHeadlineBand(input: {
    width: number;
    height: number;
    bandShare: number;
    headline: string;
}): {
    band: number;
    fontSize: number;
    padX: number;
    textMaxWidth: number;
};
/** The scene's real format from its first bytes (a server can send the wrong content-type). */
declare function sceneImageFormat(bytes: Buffer, mime?: string): 'png' | 'jpeg' | 'gif' | 'webp' | 'avif' | 'other';
/**
 * PLAT-772: the renderer (satori) reads PNG and JPEG only; a WebP gallery still (the Cedar Grove
 * 16x9 captures) threw "u is not iterable" and every Instagram still pick failed. Anything else is
 * converted to PNG with sharp first.
 */
declare function sceneForCompose(scene: Buffer, sceneMime: string, deps?: {
    sharp?: (input: Buffer) => {
        png(): {
            toBuffer(): Promise<Buffer>;
        };
    };
}): Promise<{
    scene: Buffer;
    sceneMime: string;
}>;
declare function composePostImage(input: {
    scene: Buffer;
    sceneMime: string;
    headline: string | null;
    ratio: string;
    style: BrandStyle;
    /**
     * cover: crop to fill. contain: letterbox on primary (legacy).
     * frame: soft cover wash behind a contained screenshot (no primary bars, no crop of UI).
     */
    fit?: 'cover' | 'contain' | 'frame';
    /** Prefer top for people so heads are not cut by cover crop under the brand band. */
    objectPosition?: string;
    /**
     * Brand mark to stamp (HOUSE: ~10% of width, inside the per-format safe box, never the
     * bottom-left frame corner on 9:16). `aspect` is mark width / height.
     */
    logo?: {
        bytes: Buffer;
        mime: string;
        aspect?: number;
    };
    fetch?: SocialAiConfig['fetch'];
    /** PLAT-556: the scene is a screenshot or other UI image (recorded in the PNG fit marker). */
    screenshot?: boolean;
}): Promise<{
    bytes: Buffer;
    width: number;
    height: number;
    logo?: {
        x: number;
        y: number;
        w: number;
        h: number;
    };
    overlayText: string | null;
}>;
/** Scene-only prompt: drops quoted words, hex colors, and any clause asking for text. */
declare function scenePrompt(raw: string, opts?: {
    stripDevices?: boolean;
}): string;
/** Shared anti-sameness line so Fill/Write do not converge on one stock face. */
declare const SCENE_VARIETY_HINT = "Subject variety: do not default to the same young woman streamer or gamer look. Vary gender, age, ethnicity, wardrobe, and setting. Prefer over-the-shoulder, hands-at-work without facing screens, or environment-led shots when they fit the topic. Never a celebrity lookalike.";
/** Last-resort scene when device-heavy prompts keep painting UI letters. */
declare const SAFE_ENVIRONMENT_SCENE = "Photorealistic candid workplace scene outdoors or at a plain wooden table. Two real people talking, natural gestures, soft daylight, shallow depth of field. Absolutely no computers, phones, tablets, monitors, keyboards, screens, posters, signs, labels, packaging, or printed apparel.";
/**
 * Blank soft-glow monitors look fake in feed. Rewrite those prompts so New image / Fill
 * prefer closed lids, screens turned away, or people-and-desk scenes without a white glow.
 */
declare function scrubFacingBlankScreens(raw: string): string;
/**
 * Full prompt sent to the image model. Later attempts strip devices and escalate no-text rules.
 */
declare function buildAiScenePrompt(visual: Pick<SocialVisualSpec, 'imagePrompt'>, style: BrandStyle, attempt?: number): string;
/**
 * Vision check so a scene with clear words never reaches a post.
 * Ignores blur, texture, jewelry, and tiny unreadable marks (those were false-rejecting New image).
 * `onError` is the answer when the check fails to parse.
 */
declare function sceneHasText(cfg: SocialAiConfig, bytes: Buffer, mime: string, onError?: boolean): Promise<boolean>;
/**
 * Reject face-on blank glowing monitors (common fake AI desk shot).
 * `onError` is the answer when the check fails to parse.
 */
declare function sceneHasBlankFacingScreen(cfg: SocialAiConfig, bytes: Buffer, mime: string, onError?: boolean): Promise<boolean>;
/**
 * gpt-image-1 shut down 2026-10-23. dall-e-3 shut down 2026-05-12.
 * Prefer Sunburst, then Flare, then 1.5 (deprecated, off Dec 1 2026).
 */
declare const DEFAULT_IMAGE_MODELS: readonly ["gpt-image-2.5-sunburst", "gpt-image-2.5-flare", "gpt-image-1.5"];
/** One text-free editorial scene for a blog body, stored through the brand's image store. */
declare function generateBlogScene(cfg: SocialAiConfig, input: {
    prompt: string;
    store: StoreImage;
}): Promise<{
    ok: true;
    url: string;
} | {
    ok: false;
    error: string;
}>;
/**
 * Renders and stores the post image. A site screenshot is cropped to the network canvas
 * (cover). Instagram is 1080x1350. Facebook, LinkedIn, and Google are 1080x1080.
 * A text-free site photo still gets the brand band on that crop. Otherwise an AI scene is drawn.
 *
 * `purpose: 'videoStill'` is the fast path for Generate video (one model, device-stripped
 * prompts, accept last scene if vision still nags). Feed New image keeps the full retry matrix.
 */
/** PLAT-496: where a post image may come from (brand kit imageSources). */
type SocialImageSource = 'ai' | 'screenshots' | 'unsplash' | 'gallery';
declare function generatePostImage(cfg: SocialAiConfig, input: {
    visual: SocialVisualSpec;
    style: BrandStyle | null;
    store: StoreImage;
    siteScene?: SiteScene | null;
    /** Blog heroes use contain so faces are never cropped under the brand band. */
    fit?: 'cover' | 'contain' | 'frame';
    /** `videoStill` stays under serverless Generate video budgets. Default `feed`. */
    purpose?: 'feed' | 'videoStill';
    /**
     * New image / redraw after a text-stuck failure: skip the weak first attempt and
     * start on device-stripped / stronger no-text prompts.
     */
    preferSafeScene?: boolean;
    /** PLAT-496: the kit's visual style line, added to the AI scene prompt. */
    visualStyle?: string;
    /** PLAT-496: image sources the kit allows. Unset = every source, as before. */
    imageSources?: readonly SocialImageSource[];
    /** PLAT-548: headline fallback when the draft has no overlayText (the post hook). */
    overlayFallback?: string | null;
}): Promise<PostImageResult>;

/**
 * PLAT-836 follow-up: draw an image-pool still (site photo, recycled still, Unsplash photo) on the
 * brand template, the way a gallery pick is drawn. The package gallery path only takes its static
 * catalog; the pool is built server side from the brand's own sources, so it is its own allowlist.
 * Unsplash bytes come from unsplashPick (download tracked, cropped by Unsplash); other stills are
 * downloaded here with a public GET.
 */

declare function drawPoolImage(cfg: SocialAiConfig, input: {
    image: PoolImage;
    visual: SocialVisualSpec;
    style: BrandStyle | null;
    store: StoreImage;
    /** Unsplash: the bytes from unsplashPick (required, so the download is tracked). */
    bytes?: Buffer;
    mime?: string;
    visualStyle?: string;
    imageSources?: readonly SocialImageSource[];
    overlayFallback?: string | null;
    fetchImpl?: typeof fetch;
}): Promise<PostImageResult>;

/** Neutral black band, white text: used when the brand kit has no colors (PLAT-940: never a brand color). */
declare const CAPTION_DEFAULT_STYLE: BrandStyle;
type Fetch$1 = (input: string | URL, init?: RequestInit) => Promise<Response>;
/** Clean an operator headline: one line, whole words, at most OVERLAY_TEXT_MAX characters. */
declare function captionHeadline(raw: string): string;
/** The canvas a captioned image is drawn on for this channel and format (same as generated posts). */
declare function captionRatioFor(channel: string, format: string, linkUrl?: string | null): string;
type BurnCaptionResult = {
    ok: true;
    bytes: Buffer;
    width: number;
    height: number;
    overlayText: string;
    ratio: string;
} | {
    ok: false;
    error: string;
};
/** Compose the band onto image bytes. `fit: 'frame'` for screenshots (never crops the UI). */
declare function burnCaptionOnImage(input: {
    image: Buffer;
    mime: string;
    headline: string;
    ratio: string;
    style?: BrandStyle | null;
    fit?: 'cover' | 'frame';
    fetch?: Fetch$1;
}): Promise<BurnCaptionResult>;
type AddCaptionResult = {
    ok: true;
    overlayText: string;
    url?: string;
    assetId?: string;
    previewDataUrl?: string;
    width: number;
    height: number;
} | {
    ok: false;
    error: string;
};
/**
 * Add caption to an image URL (Write composer, or the first step for a saved draft). With
 * `preview: true` nothing is stored: the result carries a PNG data URL to show. Otherwise the
 * captioned copy is stored with `store` and its URL returned.
 */
declare function addCaptionToImageUrl(cfg: {
    fetch?: Fetch$1;
}, input: {
    imageUrl: string;
    headline: string;
    channel: string;
    format: string;
    linkUrl?: string | null;
    kit?: BrandKitInput;
    styleFallback?: BrandStyleFallback | null;
    style?: BrandStyle | null;
    fit?: 'cover' | 'frame';
    store?: StoreImage;
    preview?: boolean;
}): Promise<AddCaptionResult>;
/** The desk store methods Add caption needs (createSocialStore provides both). */
type CaptionDesk = {
    getSocialPost(workspaceId: string, id: string): Promise<{
        channel: string;
        format: string;
        linkUrl: string;
        imageUrls: string[];
        status: string;
        aiMeta: Record<string, unknown> | null;
    } | null>;
    captionSocialPostImage(workspaceId: string, id: string, fromUrl: string, toUrl: string, aiMeta: Record<string, unknown>): Promise<boolean>;
};
/** ai_meta after Add caption: the stamp for the new image, the original kept, any old hold cleared. */
declare function captionedAiMeta(aiMeta: Record<string, unknown> | null | undefined, input: {
    text: string;
    url: string;
    originalUrl: string;
}): Record<string, unknown>;
/**
 * Add caption to a saved draft's image (the first one unless `imageUrl` names another). Stores
 * the captioned copy, swaps it into image_urls in place, records ai_meta.imageOverlay and keeps
 * the original URL. Approve then passes the PLAT-548 check. Draft and failed rows only.
 */
declare function addCaptionToSocialPost(cfg: {
    fetch?: Fetch$1;
}, input: {
    desk: CaptionDesk;
    workspaceId: string;
    postId: string;
    headline: string;
    imageUrl?: string;
    kit?: BrandKitInput;
    styleFallback?: BrandStyleFallback | null;
    style?: BrandStyle | null;
    fit?: 'cover' | 'frame';
    store: StoreImage;
    preview?: boolean;
}): Promise<AddCaptionResult>;

type Fetch = (input: string | URL, init?: RequestInit) => Promise<Response>;
/** Desk store methods Refit / Replace need (createSocialStore provides both). */
type RefitDesk = {
    getSocialPost(workspaceId: string, id: string): Promise<{
        channel: string;
        format: string;
        caption: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        status: string;
        aiMeta: Record<string, unknown> | null;
    } | null>;
    refitSocialPostImage(workspaceId: string, id: string, fromUrl: string, toUrl: string, aiMeta: Record<string, unknown>): Promise<boolean>;
};
type RefitResult = {
    ok: true;
    url: string;
    width: number;
    height: number;
    note: string;
} | {
    ok: false;
    error: string;
};
/**
 * PLAT-772: reads a stored image straight from the brand's storage (an R2 key, a relative
 * /api/cms-media path, or an own-media URL on a non-public host such as localhost). null when the
 * URL is not the brand's own object, so the public https fetch runs instead.
 */
type ReadStoredImage = (url: string) => Promise<{
    bytes: Buffer;
    mime?: string;
} | null>;
type RefitCfg = {
    fetch?: Fetch;
    readImage?: ReadStoredImage;
};
/** ai_meta after a refit or replace: original kept, framing recorded for this URL. */
declare function refitAiMeta(aiMeta: Record<string, unknown> | null | undefined, input: {
    url: string;
    originalUrl: string;
    fit: 'frame' | 'operator';
    overlayText: string | null;
}): Record<string, unknown>;
/**
 * Refit to platform canvas: frame the source still on the exact channel canvas and swap it in.
 * Draft, failed and scheduled posts; time, copy, networks and status are not touched.
 */
declare function refitSocialPostImage(cfg: RefitCfg, input: {
    desk: RefitDesk;
    workspaceId: string;
    postId: string;
    store: StoreImage;
    imageUrl?: string;
    kit?: BrandKitInput;
    styleFallback?: BrandStyleFallback | null;
    style?: BrandStyle | null;
}): Promise<RefitResult>;
/**
 * Replace image: swap in a file the operator made (for example Grok's spec refits) as is. It must
 * already be the channel's exact size; nothing is recropped. Original URL kept on the draft.
 */
declare function replaceSocialPostImage(cfg: RefitCfg, input: {
    desk: RefitDesk;
    workspaceId: string;
    postId: string;
    newUrl: string;
    imageUrl?: string;
}): Promise<RefitResult>;
/**
 * PLAT-772 feed reuse: give a reused image+text placement its own channel size from the pack's one
 * master image. Kept as is when the channel already takes the master's exact size (Instagram 4:5 on
 * Facebook and LinkedIn); a screenshot or gallery still is refit (framed) from its source; any
 * other image (an AI scene with its caption already burned in) is padded on the brand background,
 * so nothing is cropped and no second caption is drawn. No AI calls.
 */
declare function conformReusedFeedImage(cfg: RefitCfg, input: {
    desk: RefitDesk;
    workspaceId: string;
    postId: string;
    store: StoreImage;
    sharp: SharpLike;
    kit?: BrandKitInput;
    styleFallback?: BrandStyleFallback | null;
    style?: BrandStyle | null;
    /** Pad colour (#rrggbb); defaults to the brand style background. */
    padColor?: string | null;
}): Promise<RefitResult & {
    action?: 'keep' | 'refit' | 'pad';
}>;

/**
 * Product feature screenshots for Site image / Fill (PLAT-183 pack).
 * Files live under each brand's public/gallery/features/. Pavilion marketing catalogs
 * exclude Riverside demo-tenant stills and any SHMS / Stone Hill capture.
 */

/**
 * Surface a still was captured from (PLAT-388 / PLAT-389). marketing_site = the tenant's public
 * pages, member_portal = the member / client portal, client_staff = the tenant's Staff desk.
 * Video clips get their own group once the R2 video catalog lands (PLAT-425 / PLAT-494).
 */
declare const FEATURE_PROOF_GROUPS: readonly ["marketing_site", "member_portal", "client_staff"];
type FeatureProofGroup = (typeof FEATURE_PROOF_GROUPS)[number];
type FeatureProofImage = SiteImage & {
    brand: ProductCapabilityBrand;
    /** Topic / surface keywords for prefer ranking. */
    keywords: string[];
    /** Explicit surface tag. Older rows without one are grouped by keyword (gallery-catalog). */
    group?: FeatureProofGroup;
};
/** Aspect-ratio variants shipped for every Fieldlane asset (manifest.json). */
declare const FIELDLANE_RATIOS: readonly ["16x9", "1x1", "4x5", "og"];
type FieldlaneRatio = (typeof FIELDLANE_RATIOS)[number];
/** Same Fieldlane crop at another aspect ratio, e.g. 16x9 -> 1x1 for a square post. */
declare function fieldlaneVariant(url: string, ratio: FieldlaneRatio): string;
declare const FEATURE_PROOF_IMAGES: FeatureProofImage[];
/** Paths under /gallery/ that Site image must never skip as logos. */
declare const FEATURE_PROOF_PATH: RegExp;
declare function featureProofBrandForDomain(domain: string): ProductCapabilityBrand | null;
declare function featureProofForBrand(brand: ProductCapabilityBrand): FeatureProofImage[];
/** Marketing-safe catalog rows with an explicit surface tag (PLAT-388 / PLAT-389). */
declare function featureProofByGroup(brand: ProductCapabilityBrand, group: FeatureProofGroup): FeatureProofImage[];
/** Prefer order: keyword hits first, then stable catalog order. */
declare function featureProofPreferUrls(brand: ProductCapabilityBrand, topic: string): string[];
/**
 * Pick the least recently used catalog item for a brand (PLAT-387).
 * `excludeUrls` is ordered oldest -> newest usage on this account. Items never used win first
 * (topic score breaks ties, then catalog order); otherwise the one used longest ago wins.
 * `blockedKeys` are assets already used by another brand and are never returned.
 * Returns null only when every item is blocked.
 */
declare function nextFeatureProofImage(brand: ProductCapabilityBrand, topic: string, excludeUrls: string[] | undefined, keyOf: (url: string) => string, blockedKeys?: Iterable<string>): FeatureProofImage | null;

/**
 * Client marketing-site screenshots for Social Site image / Fill.
 * CFJC live shots are hosted on the client domain (same-host crawl) and mirrored
 * on businessrocket.ai for BR brand posts that show sites we built.
 */

type ClientSiteProofImage = SiteImage & {
    /** Workspace ids / slugs that should prefer these shots. */
    workspaceIds: string[];
    keywords: string[];
};
/** Client screenshots mirrored on a brand host. Never offered to that brand's desk (PLAT-631). */
declare const CLIENT_PORTFOLIO_MIRROR_URLS: readonly string[];
/** Client site shots, each only on its own client's desk (workspace id or client domain). */
declare const CLIENT_SITE_PROOF_IMAGES: ClientSiteProofImage[];
/**
 * PLAT-631 item 5: true for a client's screenshot (any /gallery/clients/ path, on any host). A
 * brand desk (Business Rocket, Pavilion, AuraFlux) must never pick one for its own posts.
 */
declare function isClientSiteAssetUrl(url: string): boolean;
/** Paths under /gallery/clients/ that Site image must never skip as logos. */
declare const CLIENT_SITE_PROOF_PATH: RegExp;
/** Proof shots hosted on this marketing host (client domain or BR portfolio mirror). */
declare function clientSiteProofForDomain(domain: string): ClientSiteProofImage[];
/** Proof shots for a Staff workspace id (CFJC client or BR brand portfolio). */
declare function clientSiteProofForWorkspace(workspaceId: string): ClientSiteProofImage[];
declare function clientSiteProofPreferUrls(domainOrWorkspace: string, topic: string): string[];
declare function nextClientSiteProofImage(domainOrWorkspace: string, excludeUrls: string[] | undefined, keyOf: (url: string) => string): ClientSiteProofImage | null;

type GalleryGroup = 'brand_staff' | 'client_staff' | 'member' | 'marketing_site' | 'client_site' | 'demo';
type GalleryItem = {
    id: string;
    url: string;
    alt: string;
    page: string;
    group: GalleryGroup;
    keywords: string[];
    /** Beat-sheet source bucket for video asset rotation. */
    source: SocialVideoSceneSource;
    aspectRatio: SocialAspectRatio;
    /** One-sentence description for beat-sheet selection. */
    visualDescription: string;
    /** Alias of keywords for Fill / compositor tagging. */
    tags: string[];
};
/** Images allowed in the public Staff gallery for a brand domain or workspace. */
declare function galleryCatalogFor(input: {
    domain?: string;
    workspaceId?: string;
    brand?: ProductCapabilityBrand | null;
}): GalleryItem[];
declare function galleryItemByUrl(url: string, input: {
    domain?: string;
    workspaceId?: string;
    brand?: ProductCapabilityBrand | null;
}): GalleryItem | null;
/** Whether a URL is in the safe public catalog for this workspace. */
declare function isGalleryUrlAllowed(url: string, input: {
    domain?: string;
    workspaceId?: string;
    brand?: ProductCapabilityBrand | null;
}): boolean;
declare function galleryGroups(): GalleryGroup[];
declare function galleryGroupLabel(group: GalleryGroup): string;
/** Full feature catalog length (tests / ops). */
declare function galleryCatalogSize(): number;

/**
 * Picks an image from the brand's own site for a post. Only same-domain JPEG/PNG images;
 * generated share cards, logos, and icons are skipped.
 */

/** @deprecated Use featureProofForBrand('pavilion'); kept for older imports/tests. */
declare const PAVILION_PRODUCT_GALLERY: SiteImage[];
/** Compare site image URLs ignoring www, query, and hash so exclude actually sticks. */
declare function siteImageKey(url: string): string;
/** Prefer feature-proof URLs for Pavilion (legacy name). */
declare function pavilionGalleryPreferUrls(topic: string): string[];
/** Next Pavilion feature-proof shot after excludes (legacy name). */
declare function nextPavilionGalleryImage(topic: string, excludeUrls?: string[]): SiteImage | null;
/** Same-domain raster images on one page (og:image plus img tags). */
declare function imagesInHtml(html: string, page: string, domain: string): SiteImage[];
/** Same-domain images, those from the linked page and topic-matching pages first. */
declare function collectSiteImages(cfg: Pick<SocialAiConfig, 'fetch'>, input: {
    domain: string;
    link: string;
    pages: string[];
    topic: string;
    limit?: number;
}): Promise<SiteImage[]>;
/** Vision pick of the one site image that fits the post, or null when none do. */
declare function pickSiteImage(cfg: SocialAiConfig, input: {
    domain: string;
    link: string;
    pages: string[];
    topic: string;
    draft: Pick<SocialPostDraft, 'hook' | 'visual'>;
    /** Skip these source URLs so Fill / batch drafts do not reuse the same photo. */
    excludeUrls?: string[];
    /** siteImageKey values already used by other brands; never returned. */
    blockedKeys?: string[];
    /** Prefer these public proof URLs when they appear in candidates (capability proof). */
    preferUrls?: string[];
}): Promise<SiteScene | null>;

/**
 * PLAT-936: the storyboard scenes when the writer returned none. Built from THIS post's capability
 * visual hint, else the writer's own scene, else the brand kit's visual style and the topic. Never a
 * fixed scene from shared code (it was a trade contractor for every brand, Pavilion and AF included).
 */
declare function fallbackStoryboardVisuals(input: {
    hint?: string | null;
    concept?: string | null;
    kitVisual?: string | null;
    topic: string;
    ar: string;
}): {
    hookVisual: string;
    bodyVisual: string;
};
/** Saved with the draft so Staff can see the visual spec and redraw the image later. */
type AiPostMeta = {
    contract: string;
    model: string;
    /** PLAT-876: the writer's system prompt hash (WritePostResult.promptHash), for the cause log. */
    promptHash?: string;
    imageModel: string | null;
    imageSource: 'site' | 'ai' | 'gallery' | null;
    /** Ledger record (asset keys, brand, AI subject) so the stored media ledger can dedupe later posts. */
    mediaUse?: MediaUse;
    imageSourceUrl: string | null;
    imageError: string | null;
    /** True when AI image generation failed; Queue shows "Image failed, try New image". */
    needsImage?: boolean;
    /** True when the saved image is AI-generated; publish with the platform AI label (post.syntheticMedia). */
    syntheticMedia?: boolean;
    topic: string;
    post: SocialPostDraft;
    /**
     * Image+text Approve gate: true after Rob confirms or picks from the gallery.
     * Fill suggestions leave this false until confirmed.
     */
    galleryConfirmed?: boolean;
    /** PLAT-496: kit id, direction id and preset used for this draft. */
    generation?: Record<string, unknown>;
    /** PLAT-548: the on-screen caption burned into the image at `url` (null when none). */
    imageOverlay?: {
        text: string;
        url: string;
    } | null;
};
type AiDraftInput = {
    /** PLAT-496: kit and direction prompt block, preferred offer links, audit (meta.generation). */
    generation?: SocialGenerationInput;
    /** PLAT-496: kit visual style line and allowed image sources for the post image. */
    visualStyle?: string;
    imageSources?: readonly SocialImageSource[];
    brandName: string;
    kit: BrandKitInput;
    /** Brand site host, e.g. businessrocket.ai. Offer links and site images come from it. */
    domain: string;
    topic: string;
    network?: string;
    /** Post format (feed, story, reel, short, carousel). A Story gets 9:16, never the 4:5 feed default. */
    format?: string;
    /** Link the post will carry. LinkedIn link posts get the 1.91:1 link-preview canvas. */
    linkUrl?: string | null;
    /** Force canvas ratio after the writer runs (platform resize). */
    aspectRatio?: SocialPostDraft['visual']['aspectRatio'];
    /** Prefer still vs motion when the channel supports both (Fill Image+text vs Video). */
    mediaKind?: 'image' | 'video';
    /** Video Fill lane: short (9:16) vs long-form YouTube (16:9). */
    videoForm?: 'short' | 'long';
    styleFallback?: BrandStyleFallback | null;
    store: StoreImage;
    /** Try a fitting image from the brand site before drawing one. Default true. */
    siteImages?: boolean;
    /**
     * Opt-in: draw an AI image when no real site screenshot fits. Default false, so drafts use
     * real screenshots only and are left needing an image instead of silently going AI.
     */
    aiImages?: boolean;
    /** Site photo URLs already used on other drafts in this Fill run (or queue). */
    excludeSiteUrls?: string[];
    /** siteImageKey values used by other brands (see media-ledger blockedKeysForBrand); never picked. */
    blockedSiteKeys?: string[];
    /** Brand id and stored media ledger (store.loadMediaLedger). Derives blockedSiteKeys when not passed. */
    brand?: string;
    ledger?: LedgerEntry[];
    /** Company-brand catalog; topic is matched to a capability when set. */
    capabilities?: readonly ProductCapability[];
    /** Explicit capability (overrides topic lookup). */
    capability?: ProductCapability | null;
};
type AiDraftResult = {
    ok: true;
    text: string;
    linkUrl: string;
    image: {
        assetId: string;
        url: string;
    } | null;
    meta: AiPostMeta;
} | {
    ok: false;
    error: string;
};
/** Human network label for the writer prompt. */
declare function networkDisplayName(network: string): string;
/**
 * Default canvas for each platform when Fill/Write does not pass aspectRatio.
 * Feed channels get still ratios; short-form video channels get 9:16 cover frames.
 */
declare function preferredAspectForNetwork(network: string | undefined, opts?: {
    format?: string;
    linkUrl?: string | null;
    env?: Record<string, string | undefined>;
}): SocialPostDraft['visual']['aspectRatio'];
/**
 * Chooses the visual first (site screenshot or planned AI scene), then writes copy to match.
 * Image failures still keep the draft.
 */
declare function draftAiPost(cfg: SocialAiConfig, input: AiDraftInput): Promise<AiDraftResult>;
/** New image for a saved AI draft: a fresh AI scene, a brand site photo, or an explicit gallery URL. */
declare function redrawPostImage(cfg: SocialAiConfig, input: {
    meta: Pick<AiPostMeta, 'post' | 'imageSourceUrl'> & {
        topic?: string;
        imageSourceUrl?: string | null;
    };
    kit: BrandKitInput;
    domain: string;
    linkUrl: string;
    source: 'ai' | 'site' | 'gallery';
    /** Required when source is gallery: public URL from galleryCatalogFor. */
    galleryUrl?: string;
    styleFallback?: BrandStyleFallback | null;
    store: StoreImage;
    /** Extra site URLs to skip (in addition to the draft's current imageSourceUrl). */
    excludeUrls?: string[];
    /** siteImageKey values used by other brands; never picked. */
    blockedKeys?: string[];
    /** Derives blockedKeys from the stored media ledger when blockedKeys is not passed. */
    brand?: string;
    ledger?: LedgerEntry[];
    channel?: string;
    workspaceId?: string;
    /** PLAT-496: kit visual style and allowed image sources. */
    visualStyle?: string;
    imageSources?: readonly SocialImageSource[];
}): Promise<PostImageResult>;

/** One brand's R2 bucket. Credentials are passed in; the package never reads env. */
type R2Config = {
    accountId: string;
    accessKeyId: string;
    secretAccessKey: string;
    bucket: string;
    /** Key prefix such as `social/br/`. Images are written under it. */
    prefix?: string;
    /** Public URL for a stored key: an app route that reads the object, or a public R2 domain. */
    publicUrl: (key: string) => string;
    /** Default `https://{accountId}.r2.cloudflarestorage.com`. */
    endpoint?: string;
    fetch?: SocialFetch;
    now?: () => Date;
};
type R2Object = {
    bytes: Buffer;
    contentType: string;
};
/** AWS Signature V4 headers for one request. Signs host plus every header passed in. */
declare function signV4(input: {
    method: string;
    url: string;
    headers: Record<string, string>;
    payloadHash: string;
    accessKeyId: string;
    secretAccessKey: string;
    region: string;
    service: string;
    now: Date;
}): Record<string, string>;
declare function r2PutObject(cfg: R2Config, key: string, bytes: Buffer, contentType: string, cacheControl?: string): Promise<void>;
/** Server-side copy. The destination key is a new object; the source stays until deleted. */
declare function r2CopyObject(cfg: R2Config, fromKey: string, toKey: string): Promise<void>;
/** Removes one object. A missing key is already gone. */
declare function r2DeleteObject(cfg: R2Config, key: string): Promise<void>;
/** Reads one object for an app's image route. Null when it does not exist. */
declare function r2GetObject(cfg: R2Config, key: string): Promise<R2Object | null>;
/**
 * Short-lived signed GET URL for an R2 object (query-string SigV4).
 * Prefer redirecting video clients here instead of buffering the whole file in a Vercel function.
 * Range requests are served by R2 against this URL.
 */
declare function r2PresignedGetUrl(cfg: Omit<R2Config, 'publicUrl'> & {
    publicUrl?: R2Config['publicUrl'];
}, key: string, expiresInSeconds?: number): string;
/** The key under `prefix` named by an image route, or null for anything outside it. */
declare function r2KeyUnder(prefix: string, raw: string): string | null;
/** `StoreImage` that writes to R2 and returns `cfg.publicUrl(key)`. The key doubles as the asset id. */
declare function r2ImageStore(cfg: R2Config): StoreImage;

/** Largest AI meta a Staff app stores with a draft (JSON characters). */
declare const AI_META_MAX = 40000;
/** AI meta sent with a saved draft: undefined when not sent, null when empty, not an object, or too big. */
declare function parseAiMeta(v: unknown): Record<string, unknown> | null | undefined;
/** True when the saved meta has the five-part post, so the image can be redrawn. */
declare function hasAiPost(meta: unknown): meta is AiPostMeta;
/** What the shared Social screen's AI write expects back (social-staff StaffAiDraft). */
type AiStaffDraft = {
    ok: true;
    caption: string;
    linkUrl: string;
    imageUrls: string[];
    mediaAssetIds: string[];
    ai: AiPostMeta;
    warning?: string;
} | {
    ok: false;
    error: string;
};
declare function toAiStaffDraft(out: AiDraftResult): AiStaffDraft;
/** Saved meta after a new image, with the old image error cleared. */
declare function withRedrawnImage<M extends Record<string, unknown>>(meta: M, image: Extract<PostImageResult, {
    ok: true;
}>): M & Pick<AiPostMeta, 'imageModel' | 'imageSource' | 'imageSourceUrl' | 'imageError' | 'needsImage'>;
/** Persist a failed redraw so Queue shows needs-image instead of a silent blank. */
declare function withImageFailure<M extends Record<string, unknown>>(meta: M, error: string): M & {
    imageError: string;
    needsImage: true;
};
/** Gallery pick or explicit confirm of the suggested Site image before Approve. */
declare function withGalleryConfirmed<M extends Record<string, unknown>>(meta: M, image?: Extract<PostImageResult, {
    ok: true;
}> | null): M & {
    galleryConfirmed: true;
} & Partial<Pick<AiPostMeta, 'imageModel' | 'imageSource' | 'imageSourceUrl' | 'imageError'>>;
/** Image+text drafts need a confirmed gallery pick (or confirm of the Fill suggestion). */
declare function needsGalleryConfirm(meta: unknown, opts?: {
    isVideo?: boolean;
}): boolean;

export { AI_META_MAX, type AddCaptionResult, type AiDraftInput, type AiDraftResult, type AiPostMeta, type AiStaffDraft, BLOG_INLINE_PICTURE_TARGET, BROLL_TOPICS, type BlogPicture, type BlogThemeGroup, type BlogTopic, BrandKitInput, BrandStyle, BrandStyleFallback, type BrollTopic, type BrollTopicId, type BuildDefaultBeatSheetInput, type BurnCaptionResult, CAPTION_DEFAULT_STYLE, CLIENT_PORTFOLIO_MIRROR_URLS, CLIENT_SITE_PROOF_IMAGES, CLIENT_SITE_PROOF_PATH, CadencePostLike, type CaptionDesk, type ClientSiteProofImage, DEFAULT_IMAGE_MODELS, DRAFT_RESLOT_MAX_WEEKS, type DraftReslot, type DraftReslotPost, type ExpandLongFormVoiceoverInput, type ExpandLongFormVoiceoverResult, FEATURE_PROOF_GROUPS, FEATURE_PROOF_IMAGES, FEATURE_PROOF_PATH, FIELDLANE_RATIOS, FILL_SKIP_BACKOFF_MS, FILL_SKIP_CODES, FILL_SKIP_LEDGER_MAX, type FeatureProofGroup, type FeatureProofImage, type FieldlaneRatio, type FillSkipCode, type FillSkipEntry, type FillSlotLike, type GalleryGroup, type GalleryItem, KEYWORD_RESEARCH_SYSTEM, type KeywordResearchInput, LedgerEntry, MAX_WAITING_AI_DRAFTS, MONTHLY_SPRINT_BRANDS, MONTHLY_SPRINT_BRAND_STAGGER_MS, MONTHLY_SPRINT_CHUNK_BUDGET_MS, MONTHLY_SPRINT_CHUNK_SLOTS, MONTHLY_SPRINT_SOURCE, MONTHLY_SPRINT_WAITING_DRAFT_LIMIT, MediaUse, type MonthlySprintBrand, type MonthlySprintChunkPlan, type MonthlySprintChunkResult, type MonthlySprintMediaKind, type MonthlySprintProgress, type MonthlySprintScorecard, PAVILION_PRODUCT_GALLERY, POST_CANVAS, type PartialBlogDraft, type PickBlogPicturesInput, type PolishShortVideoStoryboardInput, type PolishShortVideoStoryboardResult, PostImageResult, ProductCapability, ProductCapabilityBrand, type R2Config, type R2Object, type ReadStoredImage, type RefitDesk, type RefitResult, type RepairBlogInput, type RepairBlogResult, RequiredCadenceSlot, type ResearchedHashtags, SAFE_ENVIRONMENT_SCENE, SCENE_VARIETY_HINT, type SiblingLink, SiteImage, SiteScene, type SlotAccountLike, SocialAiConfig, SocialCalendarSlot, SocialGenerationInput, type SocialHashtagPlatform, type SocialHashtagPolicy, type SocialImageSource, SocialPostDraft, SocialVideoCalendarSlot, SocialVisualSpec, StoreImage, type TopicIdea, type TopicScorable, type WriteBlogInput, type WriteBlogResult, WritePostInput, WritePostResult, addCaptionToImageUrl, addCaptionToSocialPost, applyChunkToProgress, applyClusterLinks, applyResearchedHashtags, assembleBlogCluster, bandTextColor, blogImageExcludeKey, buildAiScenePrompt, buildDefaultBeatSheet, buildMonthlySprintScorecard, buildSocialWriterSystemPrompt, burnCaptionOnImage, cadenceChannelsWithHealthyAccounts, captionAllowsStaffDeskPortal, captionHeadline, captionRatioFor, captionedAiMeta, clientSiteProofForDomain, clientSiteProofForWorkspace, clientSiteProofPreferUrls, clusterBrief, clusterSiblingLinks, collectSiteImages, collectUsedBlogImageUrls, composePostImage, conformReusedFeedImage, contrastRatio, countBlogInlineImages, countWaitingDrafts, detectHashtagPlatform, draftAiPost, drawPoolImage, dropBlockedHashtags, emptyMonthlySprintProgress, ensureBlogBodyPictures, ensureBlogInternalLinks, ensurePhraseInFirstSentence, ensurePhrasePlacement, ensureStoryboardBeats, expandLongFormVoiceover, fallbackStoryboardVisuals, featureHintsFromDraft, featureProofBrandForDomain, featureProofByGroup, featureProofForBrand, featureProofPreferUrls, fieldlaneVariant, fillDraftSource, fillRunShouldLog, fillSkipActive, fillSkipLedgerChanged, fillSkipLedgerRetried, fillSkipReason, fillSkipState, fillSkipSummary, fillSlotKey, fitHeadlineBand, freshBlogTopics, galleryCatalogFor, galleryCatalogSize, galleryGroupLabel, galleryGroups, galleryItemByUrl, generateBlogScene, generatePostImage, generationPromptSuffix, groupBlogThemes, hasAiPost, hashtagPolicyForPlatform, imagesInHtml, injectExactPhrase, isCalendarOrSprintSource, isClientSiteAssetUrl, isGalleryUrlAllowed, isLinkedInNarrativeNetwork, isMonthlySprintSource, isoWeekKey, keywordGapFillHooks, keywordResearchUserMessage, lengthenShortVoiceover, limitDraftLinks, limitExactPhrase, loadOfferUrls, lockedHashtagsForBrand, longFormWordTarget, matchOfferUrl, needsGalleryConfirm, networkDisplayName, nextClientSiteProofImage, nextClusterPost, nextDistinctSource, nextFeatureProofImage, nextFillSkipLedger, nextMonthlySprintChunk, nextPavilionGalleryImage, normalizeHashtag, normalizeWrittenBlog, normalizeWrittenPost, offerUrlKey, outlineBlogCluster, parseAiMeta, parseFillSkipLedger, parseFillSlotKey, parseKeywordResearch, partitionFillSlots, pavilionGalleryPreferUrls, pickAssetsForTopics, pickBlogPictures, pickBlogTopic, pickSiteImage, pickSocialTopics, pillarForDraft, planDraftReslots, planMonthlySprintChunks, plannedClusterQueries, polishShortVideoStoryboard, portalRoutesForCaption, preferredAspectForNetwork, r2CopyObject, r2DeleteObject, r2GetObject, r2ImageStore, r2KeyUnder, r2PresignedGetUrl, r2PutObject, redrawPostImage, refitAiMeta, refitSocialPostImage, repairBlogPost, replaceSocialPostImage, researchPostKeywords, researchSocialHashtags, resolveBrandStyle, resolveSecondaryKeywords, rewriteOpeningWithKeyword, runMonthlySocialSprintPlan, sceneForCompose, sceneHasBlankFacingScreen, sceneHasText, sceneImageFormat, scenePrompt, sceneShape, scoreAssetForTopics, scrubFacingBlankScreens, selectBrollTopics, seoKeywordLines, shouldPauseForWaitingDrafts, signV4, siteImageKey, sliceOpenSlotsForChunk, slotAccountHealthy, sprintSlotKey, stockVideoStills, synthesizeBeatSheetForLegacyStoryboard, titleWithPhraseAndBenefit, toAiStaffDraft, unsplashPoolPicks, voiceoverWordTargetLine, waitingDraftLimitForSource, withBlogImages, withFillSkipRows, withGalleryConfirmed, withImageFailure, withPostKeywords, withRedrawnImage, writeBlogPost, writeSocialPost };
