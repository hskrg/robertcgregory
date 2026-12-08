/**
 * Holdco brands. 'rcg' (robertcgregory.com, PLAT-577) is a brand with its own brand Staff and no
 * customer website builds, so only its own rcg.* modules list it.
 */
declare const MODULE_PRODUCTS: readonly ["pavilion", "businessrocket", "auraflux", "rcg"];
type ModuleProduct = (typeof MODULE_PRODUCTS)[number];
type BlogClusterRole = 'hub' | 'spoke';
type BlogClusterPost = {
    role: BlogClusterRole;
    /** Writing and publishing order. 1 is the hub; spoke N is position N + 1. */
    position: number;
    /** The search phrase or pain this post answers. */
    query: string;
    /** Where the query came from. Only Search Console ideas are marked planned. */
    source: 'search-console' | 'brand-kit' | 'checklist';
    angle: string;
    /** Hub: about 3 core keywords. Spoke: 3 to 5 long-tail keywords. */
    keywords: string[];
    /** Spokes: a quick win for the reader. */
    tip?: string;
    /** Hub: how the post leads readers to evaluate the offer. */
    conversionRole?: string;
    /** Set once the post is written. */
    slug?: string;
};
type BlogClusterLink = {
    from: number;
    to: number;
    kind: 'up' | 'across' | 'down';
};
type BlogCluster = {
    id: string;
    theme: string;
    createdAt: string;
    posts: BlogClusterPost[];
    links: BlogClusterLink[];
};
/** What one saved post remembers about its theme. */
type BlogPostCluster = {
    clusterId: string;
    theme: string;
    role: BlogClusterRole;
    position: number;
    total: number;
};
type BlogDraftSection = {
    heading: string;
    body: string;
};
type BlogDraftFaq = {
    question: string;
    answer: string;
};
/**
 * Pavilion content pillars. Only Pavilion Brand Staff requires exactly one.
 * Business Rocket and AuraFlux do not use this vocabulary; pass requirePillar false.
 */
declare const BLOG_PILLARS: readonly [{
    readonly id: "strategic-leadership";
    readonly name: "Strategic Leadership & Stack Audits";
    readonly audience: "Board chairs, treasurers, tool consolidation";
    readonly focus: "Tech audits, financial continuity, Square merchant setups, eliminating tool sprawl.";
    readonly keywords: readonly ["PTO tech stack audit", "booster club treasurer handoff", "school non-profit merchant setup"];
}, {
    readonly id: "parent-experience";
    readonly name: "Parent Experience & Conversion";
    readonly audience: "Enrolled families, volunteer chairs";
    readonly focus: "Reducing app fatigue, mobile checkout optimization, family portals, shift signup conversion.";
    readonly keywords: readonly ["school parent app fatigue", "PTO mobile volunteer signup", "family portal user experience"];
}, {
    readonly id: "regional-authority";
    readonly name: "Regional & District Authority";
    readonly audience: "Hyper-local PTOs and regional groups";
    readonly focus: "District-specific compliance, regional community standards, localized multi-school coordination.";
    readonly keywords: readonly ["Fairfax County PTO technology guidelines", "regional booster club management"];
}, {
    readonly id: "tactical-how-to";
    readonly name: "Tactical How-To & Action Checklists";
    readonly audience: "Incoming committee chairs";
    readonly focus: "Step-by-step administrative guides, June officer handoff workflows, roster migration.";
    readonly keywords: readonly ["fall PTO dues checklist", "June PTO officer handoff guide", "migrating spreadsheets to portal"];
}];
type BlogPillarId = (typeof BLOG_PILLARS)[number]['id'];
type BlogPostDraft = {
    title: string;
    /** Search snippet. */
    seoDescription: string;
    /** Card and listing summary. */
    excerpt: string;
    category: string;
    /** Exactly one content pillar, on brands that run a pillar strategy. */
    pillar?: BlogPillarId;
    /** The search query or topic the post answers. */
    targetQuery: string;
    /** Direct answer to the target query; the opening paragraph. */
    answer: string;
    sections: BlogDraftSection[];
    faq: BlogDraftFaq[];
    cta: {
        text: string;
        url: string;
    };
};
/** HTML body for CMSs that store HTML (WordPress), in the same order as the markdown. */
declare function composeBlogHtml(draft: BlogPostDraft): string;
/** FAQPage JSON-LD for the FAQ block (for answer engines; not a rich-result play). */
declare function blogFaqJsonLd(faq: BlogDraftFaq[]): Record<string, unknown> | null;

/**
 * Entitlement gate for OpenAI marketing writers.
 * Brand company Staff always may write. Customers are gated by product policy.
 */

type MarketingWriteSurface = 'blog' | 'social' | 'drip' | 'outbound' | 'ads' | 'seo-blog' | 'brand-kit';
type MarketingWriteActor = 'brand-staff' | 'customer-staff' | 'system';
type MarketingWriteGateInput = {
    product: ModuleProduct;
    actor: MarketingWriteActor;
    surface: MarketingWriteSurface;
    /** True when writing for a customer org (not the brand company site). */
    isCustomerOrg?: boolean;
    /** Customer paid the full marketing add-on. */
    fullMarketingAddOn?: boolean;
    /** Customer has an approved Brand Lite kit when Lite is required. */
    brandLiteApprovedKit?: boolean;
};

/**
 * social-cadence.v1 — required posting cadence per brand (slots open / filled).
 * Fill drafts only open cells in a rolling window. Short packs repurpose one
 * creative across YouTube + TikTok + Instagram.
 */
declare const SOCIAL_CADENCE_CONTRACT_VERSION: "social-cadence.v1";
declare const SOCIAL_CADENCE_KINDS: readonly ["feed", "short", "video"];
type SocialCadenceKind = (typeof SOCIAL_CADENCE_KINDS)[number];
/** One short pack occupies every short-capable channel that day. */
declare const SOCIAL_CADENCE_SHORT_PACK: "pack:shorts";
type SocialCadenceShortPack = typeof SOCIAL_CADENCE_SHORT_PACK;
type SocialCadenceChannelRef = readonly string[] | SocialCadenceShortPack;
type SocialCadenceLane = {
    kind: SocialCadenceKind;
    channels: SocialCadenceChannelRef;
    /** ISO weekdays: 1 = Monday … 7 = Sunday. */
    weekdays: readonly number[];
    hour: number;
    minute: number;
    /** Target posts (or packs) per ISO week. */
    perWeek: number;
    /**
     * Post only every Nth ISO week (TikTok long form is every 2 weeks). Weeks are counted from
     * ISO week 1, so the same weeks are picked on every run. Omit for weekly.
     */
    everyWeeks?: number;
    /**
     * PLAT-861: at most this many posts a calendar month (Rob 12/3: 3 long videos a month). The lane
     * runs on the first N occurrences of its weekday in each month (1st, 2nd, 3rd Thursday), so every
     * run picks the same days. Omit for no monthly cap.
     */
    perMonth?: number;
};
type SocialCadencePlan = {
    version: typeof SOCIAL_CADENCE_CONTRACT_VERSION;
    /** Brand product key: pavilion | businessrocket | auraflux */
    product: string;
    lanes: readonly SocialCadenceLane[];
};
declare const DEFAULT_CADENCE_WINDOW_WEEKS = 4;
/**
 * Per channel cadence, per brand (AF, BR, Pavilion, RCG). Monthly targets are 4 ISO weeks.
 *
 * PLAT-861, Rob's final plan (12/3), the BY-DAY model: "each day you post you are posting one
 * render of image+text or video to all video platforms and all image+text platforms".
 *   - Video days Mon / Wed / Fri (12 Shorts a month): one Short render the same day to TikTok,
 *     YouTube Shorts, Instagram Reels, Facebook video and LinkedIn video.
 *   - Image+text days Tue / Thu / Sat (about 13 a month): one image and caption the same day to
 *     Facebook, Instagram and LinkedIn.
 *   - Long videos: 3 a month on the first 3 Thursdays, YouTube ONLY (no TikTok long).
 *   - Google Business, 2 posts a week: Mon (that day's Short cover, plus the Short in the profile's
 *     videos) and Thu (that day's image). Every Short also goes to the profile's videos
 *     (runGbpProfileVideos), with or without a GBP post.
 * Posts a month (AF, BR with GBP): TikTok 12, YouTube 15, Instagram 25, Facebook 25, LinkedIn 25,
 * GBP 8, about 110. Clients use {@link CHANNEL_CADENCE_CLIENT}.
 */
type ChannelCadenceRow = {
    kind: SocialCadenceKind;
    perWeek: number;
    weekdays: readonly number[];
    everyWeeks?: number;
    /** PLAT-861: monthly cap (first N of the weekday each month). */
    perMonth?: number;
};
/** PLAT-861: distinct Shorts each brand makes a month. */
declare const SHORTS_PER_MONTH = 12;
/** PLAT-861: what a posting day carries. */
type CadenceDayKind = 'short' | 'image' | 'long';

declare const SOCIAL_POST_CONTRACT_VERSION: "social-post.v1";
declare const SOCIAL_VISUAL_TYPES: readonly ["image", "carousel", "infographic", "video", "gif"];
type SocialVisualType = (typeof SOCIAL_VISUAL_TYPES)[number];
/** 1.91:1 is the LinkedIn link preview (1200x627). 4:3 is the gated Google Business canvas (SOCIAL_GBP_4X3). */
declare const SOCIAL_ASPECT_RATIOS: readonly ["1:1", "4:5", "9:16", "16:9", "1.91:1", "4:3"];
type SocialAspectRatio = (typeof SOCIAL_ASPECT_RATIOS)[number];
type SocialVideoStoryboard = {
    hookVisual: string;
    bodyVisual: string;
    captions: string;
    voiceover: string;
    /** Multi-scene beat sheet for the FFmpeg compositor. Optional for legacy drafts. */
    beats?: SocialVideoBeatSheet;
};
declare const SOCIAL_VIDEO_SCENE_SOURCES: readonly ["canva_asset", "portal_clip", "ai_gallery", "site_ui"];
type SocialVideoSceneSource = (typeof SOCIAL_VIDEO_SCENE_SOURCES)[number];
declare const SOCIAL_VIDEO_CAMERA_MOTIONS: readonly ["zoom-in", "pan-left", "static-ui"];
type SocialVideoCameraMotion = (typeof SOCIAL_VIDEO_CAMERA_MOTIONS)[number];
declare const SOCIAL_VIDEO_TRANSITIONS: readonly ["smoothleft", "wiperight", "slideup", "fade", "concat"];
type SocialVideoTransition = (typeof SOCIAL_VIDEO_TRANSITIONS)[number];
type SocialVideoScene = {
    /** Scene length in seconds. Shorts: 2.5 to 4.2. */
    duration: number;
    source: SocialVideoSceneSource;
    /** Library / gallery asset id when not a live portal route. */
    assetId?: string;
    /** Staff route for portal_clip scenes (e.g. /staff/social/queue). */
    portalRoute?: string;
    cameraMotion: SocialVideoCameraMotion;
    transitionIn: SocialVideoTransition;
    captionHighlightWords?: string[];
};
type SocialVideoBeatSheet = {
    scenes: SocialVideoScene[];
};
/** `imagePrompt` is always required: it is the post image, or the cover frame when the type is video. */
type SocialVisualSpec = {
    type: SocialVisualType;
    aspectRatio: SocialAspectRatio;
    concept: string;
    overlayText: string;
    imagePrompt: string;
    videoPrompt?: string;
    storyboard?: SocialVideoStoryboard;
};
type SocialPostDraft = {
    hook: string;
    body: string;
    cta: string;
    visual: SocialVisualSpec;
    hashtags: string[];
};
declare const WEAK_CTA_PATTERNS: readonly RegExp[];
type SocialPostProblem = {
    field: string;
    message: string;
};
/** opts.channel (PLAT-932): check the hashtag count against that channel's range (Facebook 1 to 3). */
declare function validateSocialPostDraft(draft: SocialPostDraft, opts?: {
    channel?: string | null;
}): SocialPostProblem[];
/** Caption text in posting order: hook, body, call to action, hashtags. */
declare function composeSocialPostText(draft: SocialPostDraft): string;
/** Live Buffer state for one channel, read from the vault (`loadBufferConnectionPublic`). */
type BufferSurfaceState = {
    cutover: boolean;
    mapped: boolean;
};

declare const SOCIAL_CONTRACT_VERSION = "social.v1";
declare const SOCIAL_CHANNELS: readonly ["facebook", "instagram", "youtube", "tiktok", "google_business", "linkedin"];
type SocialChannel = (typeof SOCIAL_CHANNELS)[number];
declare const SOCIAL_FORMATS: readonly ["feed", "carousel", "story", "reel", "video", "short"];
type SocialFormat = (typeof SOCIAL_FORMATS)[number];
type SocialVisibility = 'public' | 'private';
type SocialPost = {
    channel: SocialChannel;
    format: SocialFormat;
    caption: string;
    /** Viewer-facing YouTube title. Empty blocks publish. */
    title?: string;
    /** Calendar topic. A YouTube title that copies this is rejected. */
    topic?: string;
    /** Brief or pain-point text. A YouTube title that copies this is rejected. */
    brief?: string;
    /** Other queued YouTube titles in this workspace. A repeat is rejected. */
    queuedTitles?: readonly string[];
    /** YouTube tags. Hashtags in the caption are used when this is empty. */
    tags?: string[];
    /** YouTube category id. Science & Technology (28) when omitted. */
    categoryId?: string;
    /** Custom YouTube thumbnail. Separate from image posts so a video is not rejected as an image. */
    thumbnailUrl?: string;
    linkUrl?: string;
    imageUrls: string[];
    videoUrl?: string;
    /** Defaults to public. Private is only accepted where the channel supports it. */
    visibility?: SocialVisibility;
    /**
     * AI disclosure. true = media is AI-generated or synthetic (generated imagery, TTS narration).
     * Adapters that support a disclosure field send it; undefined sends nothing.
     */
    syntheticMedia?: boolean;
    /** PLAT-545: frame jitter measured on this exact video (ai_meta.videoShake). Shaky blocks Approve and send. */
    videoShake?: {
        score: number;
        shaky: boolean;
    };
    /**
     * PLAT-548: a text+image post's first image carries our on-screen caption. false = known
     * missing (blocks Approve and send); undefined = not checked.
     */
    imageOverlay?: boolean;
    /** PLAT-556: why the still's framing is off (a cover-cropped screenshot). Blocks Approve and send. */
    stillProblem?: string;
    /**
     * PLAT-927: the stored post's ai_meta (publishApproval, publishResults, preflight). publishSocialPost
     * and runDueSocialPosts refuse to send without a gate pass built from it.
     */
    aiMeta?: Record<string, unknown> | null;
};
type MetaCredentials = {
    provider: 'meta';
    pageId: string;
    pageAccessToken: string;
    igUserId?: string;
};
type YouTubeCredentials = {
    provider: 'youtube';
    accessToken: string;
    channelId?: string;
};
type TikTokCredentials = {
    provider: 'tiktok';
    accessToken: string;
};
type GoogleBusinessCredentials = {
    provider: 'google_business';
    accessToken: string;
    accountId: string;
    locationId: string;
};
type LinkedInCredentials = {
    provider: 'linkedin';
    accessToken: string;
    organizationUrn: string;
};
type SocialCredentials = MetaCredentials | YouTubeCredentials | TikTokCredentials | GoogleBusinessCredentials | LinkedInCredentials;
type SocialProvider = SocialCredentials['provider'];
type SocialPublishResult = {
    externalId: string;
    url?: string;
    visibility: SocialVisibility;
    /**
     * PLAT-609: the post went out, but something optional did not (for example the YouTube custom
     * thumbnail could not be brought under 2 MB). Plain words; never a failed post.
     */
    warnings?: string[];
    /** PLAT-609: what the adapter changed on the way out (for example a recompressed thumbnail). */
    notes?: string[];
};
type SocialErrorCode = 'auth' | 'config' | 'validation' | 'rate_limit' | 'transient' | 'platform';
type SocialFetch = (input: string | URL, init?: RequestInit) => Promise<Response>;
type SocialContext = {
    fetch?: SocialFetch;
    sleep?: (ms: number) => Promise<void>;
};
type ResolvedSocialContext = Required<SocialContext>;
interface SocialAdapter {
    readonly channel: SocialChannel;
    publish(post: SocialPost, creds: SocialCredentials, ctx: ResolvedSocialContext): Promise<SocialPublishResult>;
    remove?(externalId: string, creds: SocialCredentials, ctx: ResolvedSocialContext): Promise<void>;
}

/**
 * Punctuation micro-pauses for Shorts VO.
 * Edge: SSML <break>. Local clone: segment synth + silence concat.
 */
declare const VOICEOVER_PAUSE_SENTENCE_MS = 300;
declare const VOICEOVER_PAUSE_COMMA_MS = 150;
/** Extra video after spoken VO so the last word is not clipped by the cut. */
declare const SOCIAL_VIDEO_END_BUFFER_SECONDS = 0.5;
type VoiceoverPhrase = {
    text: string;
    /** Silence to append after this phrase (ms). */
    pauseAfterMs: number;
};
/**
 * Split spoken copy on punctuation so TTS can breathe between clauses.
 * Keeps the punctuation on the phrase that owns it.
 */
declare function splitVoiceoverPhrases(text: string): VoiceoverPhrase[];
/**
 * Insert SSML breaks after sentence/comma punctuation (plain text in, SSML fragments out).
 * Caller must escape non-break text separately when wrapping emphasis.
 */
declare function injectSsmlBreaksEscaped(escapedPlain: string): string;
/**
 * On-screen caption that mirrors the spoken VO (first sentences that fit).
 * Prefer captionCuesFromVoiceover for timed lower-thirds on Generate video.
 */
declare function captionsFromSpokenVoiceover(voiceover: string, maxChars?: number): string;
type CaptionCue = {
    text: string;
    startSec: number;
    endSec: number;
};
/** Soft wrap a sentence into readable caption chunks (word boundaries). */
declare function chunkCaptionLine(text: string, maxChars?: number): string[];
/**
 * Timed lower-third cues that track the full spoken VO line by line.
 * Timing is proportional to chunk length across the speakable window
 * (totalSeconds minus optional CTA mute tail).
 */
declare function captionCuesFromVoiceover(voiceover: string, totalSeconds: number, opts?: {
    maxChars?: number;
    muteLastSeconds?: number;
    maxCues?: number;
}): CaptionCue[];

/**
 * Aspect ratio + duration policy for Staff Generate video.
 *
 * 9:16 Shorts/Reels/TikTok: follow spoken VO + end buffer, hard max 60s.
 * 16:9 brand pitch: default 60s, floor 60s, hard max 90s (serverless VO budget).
 * Shorts are COMPOSED at 720x1280 (width x height) and long-form at 1280x720 so the multi-scene
 * compositor fits serverless / 512Mi to 2Gi hosts (composing 1080x1920 OOMs ffmpeg on small boxes).
 * PLAT-933: a Short is DELIVERED at outputWidth x outputHeight = 1080x1920 (the AF customer standard,
 * video.af-resolution): renderSocialVideo runs one final lanczos scale pass on the finished file
 * (one thread, audio copied) and stamps the size it PROBES on the output, never this table.
 * Timeline length follows VO, then clamped to that policy.
 */
type SocialVideoLayoutId = '9:16' | '16:9';
type SocialVideoLayout = {
    id: SocialVideoLayoutId;
    /** Compose size (the compositor and the stills work at this size). */
    width: number;
    height: number;
    /** PLAT-933: delivered file size (the final scale pass; the stamp is probed on the file). */
    outputWidth: number;
    outputHeight: number;
    /** Used when VO duration is unknown / zero. */
    defaultSeconds: number;
    /** Pad short VO up to this floor (reach / format norms). */
    minSeconds: number;
    /** Hard cap; null = follow full VO. */
    maxSeconds: number | null;
    /** Share of total duration for the hook still (rest is body). */
    hookShare: number;
    /** Optimal reach band (docs / Staff copy only). */
    targetSeconds: {
        min: number;
        max: number;
    };
};
declare const SOCIAL_VIDEO_LAYOUTS: Record<SocialVideoLayoutId, SocialVideoLayout>;
/** 9:16 aliases kept for existing imports. */
declare const SOCIAL_VIDEO_WIDTH: number;
declare const SOCIAL_VIDEO_HEIGHT: number;
declare const SOCIAL_HOOK_SECONDS = 3;
declare const SOCIAL_BODY_SECONDS = 12;
/** Final on-screen CTA card length for Shorts (seconds). */
declare const SOCIAL_CTA_END_SECONDS = 3;
/** Reserve the last N seconds for the CTA card when the cut is long enough. */
declare function resolveCtaEndSeconds(totalSeconds: number): number;
declare function resolveSocialVideoLayout(aspectRatio?: string | null): SocialVideoLayout;
type SocialVideoTimeline = {
    layout: SocialVideoLayout;
    width: number;
    height: number;
    totalSeconds: number;
    hookSeconds: number;
    bodySeconds: number;
    /** Final CTA card length (0 when the cut is too short). */
    ctaEndSeconds: number;
    voiceoverSeconds: number;
    /** True when timeline is longer than natural VO (floor stretch). */
    padded: boolean;
    /** Always false. Short VO is silence-padded; we never slow speech with atempo. */
    stretched: boolean;
    /** True when we truncated VO to the hard max. */
    trimmed: boolean;
};
/**
 * Pick output duration from VO length + layout policy.
 * Matches VO when it sits inside the layout floor/cap; otherwise pads or trims.
 */
declare function resolveSocialVideoTimeline(input: {
    aspectRatio?: string | null;
    voiceoverSeconds: number;
    /** Explicit total from the caller (overrides VO, still clamped). */
    totalSeconds?: number;
    /**
     * Legacy flag. Short VO is always silence-padded now (never slowed with atempo).
     */
    padShortVoiceover?: boolean;
}): SocialVideoTimeline;
/** FFmpeg scale+crop chain for a layout (force cover, then crop to exact frame). */
declare function scaleCropFilter(width: number, height: number, zoom?: number): string;

/** Smallest body-text height (px) we accept in a 1080x1920 frame. */
declare const MIN_TEXT_PX_AT_1080 = 24;
/** What a cropped panel aims for: about 2x 14px UI text. */
declare const PANEL_TARGET_TEXT_PX_AT_1080 = 28;
/** App UI body text in CSS px (Staff and portal cards, table rows). */
declare const UI_BODY_TEXT_CSS_PX = 14;
/** A panel may enlarge source pixels at most this much before it turns soft; beyond it the still is dropped. */
declare const MAX_PANEL_UPSCALE = 2.6;
/** Reference frame the guard measures in (encode may be 720x1280; text scales with it). */
declare const LEGIBILITY_FRAME: {
    readonly width: 1080;
    readonly height: 1920;
};
type SourceKind = 'ui' | 'photo';
type LegibilityPlacement = 'cover' | 'contain';
type PanelCrop = {
    x: number;
    y: number;
    w: number;
    h: number;
};
type LegibilityPlan = {
    action: 'keep';
    textPx: number;
    pixelRatio: number;
} | {
    action: 'panel';
    textPx: number;
    before: number;
    crop: PanelCrop;
    pixelRatio: number;
} | {
    action: 'drop';
    textPx: number;
    reason: string;
    pixelRatio: number;
};
/**
 * Device pixel ratio of a UI capture, from its pixel size when the caller does not know it.
 * Landscape: 1920-wide desktop captures are 1x; 2560+ are retina (2x).
 * Portrait: <= 600 wide is a 1x phone or narrow capture; up to 1000 is a 2x phone (390/430 CSS);
 * up to 1279 is a 3x phone; 1280 and wider is a full-page desktop capture (1x, 2x from 2560).
 */
declare function inferUiPixelRatio(width: number, height: number): number;
/** Scale from source pixels to the 1080x1920 reference frame for a placement. */
declare function placementScale(width: number, height: number, placement: LegibilityPlacement, frame?: {
    width: number;
    height: number;
}): number;
/** Body-text height (px at 1080x1920) for a source placed whole (cover or contain). */
declare function textPxAt1080(input: {
    width: number;
    height: number;
    placement: LegibilityPlacement;
    pixelRatio?: number;
    /** Landscape stills lose their page gutters first (the compositor keeps the inner column). */
    gutterFraction?: number;
}): number;
/**
 * Decide how a source is shown in a vertical frame.
 * `focus` is the centre of the region worth reading, as fractions of the source (default: the
 * middle of the content column, upper third, where page titles and first cards sit).
 */
declare function planVerticalSource(input: {
    width: number;
    height: number;
    kind?: SourceKind;
    placement: LegibilityPlacement;
    pixelRatio?: number;
    gutterFraction?: number;
    focus?: {
        x: number;
        y: number;
    };
}): LegibilityPlan;
/** Width and height of a PNG, JPEG, or WebP from its header bytes; null when unknown. */
declare function imageSizeFromBytes(buf: Uint8Array): {
    width: number;
    height: number;
} | null;
/** Width and height of the first video stream, read from `ffmpeg -i` (no ffprobe needed). */
declare function parseFfmpegVideoSize(stderr: string): {
    width: number;
    height: number;
} | null;
/**
 * PLAT-617 sub-check: text clipped at the frame edge.
 * A grayscale frame of the source; the guard reads one with ffmpeg only for panel crops.
 */
type GrayFrame = {
    width: number;
    height: number;
    data: Uint8Array;
};
/** Horizontal luminance step that counts as a glyph or UI edge (0..255). */
declare const EDGE_STEP = 40;
/** More edge rows than this at a cut means a text line is cut through mid-word. */
declare const EDGE_CLIP_MAX_ROWS = 2;
/**
 * Edge map of a gray frame with two prefix sums: down each column (for vertical cuts) and along
 * each row (for horizontal cuts), so any band count is O(1).
 */
type EdgeIndex = {
    width: number;
    height: number;
    colPrefix: Int32Array;
    rowPrefix: Int32Array;
};
declare function buildEdgeIndex(frame: GrayFrame): EdgeIndex;
/** Rows (inside y0..y1) with an edge in any of the columns around a vertical cut at `cut`. */
declare function edgeRowsAtCut(index: EdgeIndex, cut: number, y0: number, y1: number): number;
type EdgeClip = {
    left: number;
    right: number;
    top: number;
    bottom: number;
    clipped: boolean;
};
/**
 * Does this crop cut through text at any edge (including words the source itself clipped)?
 * PLAT-617b: a cut is clean only when a word-sized blank gap sits just inside it. A cut that
 * merely lands between two letters ("C|reate") showed a partial word in production, so the check
 * looks at the `gap` columns (or rows) inside each edge, not only the cut line itself.
 */
declare function textClippedAtEdges(index: EdgeIndex, crop: PanelCrop, gap?: number, fontPx?: number): EdgeClip;
/** Word-gap width (source px) for text of this size: wider than letter spacing, under a word space. */
declare function wordGapPx(fontPx: number): number;
/**
 * Choose the readable region for a panel so no edge cuts a text line. Width sets the text size
 * (between the 24px floor and the enlargement limit); height is free between PANEL_MIN_FILL and
 * PANEL_MAX_FILL of the frame, so the top and bottom can sit in blank stripes (below a full-width
 * trial banner or nav row, under a paragraph). Returns the best region and the sub-check result.
 */
declare function snapPanelToTextGaps(frame: GrayFrame | EdgeIndex, plan: {
    crop: PanelCrop;
    pixelRatio: number;
}, opts?: {
    searchFraction?: number;
    /** PLAT-617b: measured small-text line height of the source (see measureSmallTextRun). */
    measured?: MeasuredText | null;
    /** PLAT-876 PR-B QA r4: the widest region to try (bounds the search). */
    maxWidth?: number;
}): {
    crop: PanelCrop;
    textPx: number;
    clip: EdgeClip;
    moved: boolean;
};
/**
 * PLAT-617b: measure the text instead of assuming 14px. Real pages carry 11-12px labels and
 * captions; a region sized for 14px body text put those at 18px in a 1080 frame.
 */
type MeasuredText = {
    /** 25th percentile of text-line heights in source px (the small text that must stay readable). */
    smallRunPx: number;
    /** Estimated font size of that text in source px. */
    fontPx: number;
    /** Widest source region that keeps that text at MIN_TEXT_PX_AT_1080 in a 1080-wide frame. */
    readableWidth: number;
    lines: number;
};
/** A text line's ink run (cap top to descender, plus antialiasing) is about its font size. */
declare const TEXT_RUN_TO_FONT = 1;
/** Heights (source px) of text-line runs inside a band, sorted. */
declare function textLineRuns(index: EdgeIndex, x0: number, x1: number, y0?: number, y1?: number, maxRun?: number): number[];
declare function measureSmallText(index: EdgeIndex, x0?: number, x1?: number, maxRun?: number): MeasuredText | null;

/**
 * PLAT-923d / PLAT-969 #3 (Rob's system item 4: "video fact stamps on every render"): the AuraFlux
 * video facts the shared renderer actually knows, computed from what it did. Honest facts only:
 *
 *   - crops: for every scene in the final cut, the source pixels that end up on screen and the
 *     delivered-frame slot they fill (AfCropPanel). The fill counts the Ken Burns end zoom and the
 *     PLAT-933 output scale (a 720x1280 composition delivered at 1080x1920 fills 1.5x more), so the
 *     video.af-crop-upscale reading is the real upscale of the delivered file.
 *   - features: what the render was asked to deliver (the voiceover and the brand end card) and what
 *     the finished file shows was delivered (an audio stream; the end card the render verified).
 *   - captions: the shared renderer never burns captions (placement null).
 */

/**
 * PLAT-876 PR-B QA: the most the compositor enlarges a framed panel on the DELIVERED frame. A hair under
 * the AF crop-upscale limit (video.af-crop-upscale), so a panel the generator draws always passes it.
 */
declare const AF_PANEL_MAX_UPSCALE: number;
/**
 * The on-frame width (composed pixels, even) a panel of `cropW` source pixels is drawn at: the frame
 * width, or narrower when that would enlarge it past AF_PANEL_MAX_UPSCALE on the delivered frame.
 */
declare function panelFitWidth(cropW: number, frameW: number, outScale?: number): number;
/** Same shape as @hskrg/preflight AfCropPanel. */
type RenderCropPanel = {
    srcW: number;
    srcH: number;
    slotW: number;
    slotH: number;
    label?: string;
};
/** Same shape as @hskrg/preflight AfFeatureSummary. */
type RenderFeatureSummary = {
    featuresOrdered: string[];
    featuresApplied: string[];
    featuresNotApplied: string[];
    manifestPresent: boolean;
};
type Size = {
    width: number;
    height: number;
};
/**
 * Cover fill: the source is scaled by s = max(W*z/sw, H*z/sh) and the frame shows W/s x H/s of it.
 * `outScale` = delivered width / composed width.
 */
declare function coverCropPanel(src: Size, frame: Size, opts?: {
    zoom?: number;
    outScale?: number;
    label?: string;
}): RenderCropPanel;
/** Contain fit: the whole source, scaled by min(W/sw, H/sh), on the frame. */
declare function containCropPanel(src: Size, frame: Size, opts?: {
    zoom?: number;
    outScale?: number;
    label?: string;
}): RenderCropPanel;
/** A legibility panel: the crop rect scaled to the frame width, capped at the AF upscale (panelPrep). */
declare function panelCropPanel(crop: PanelCrop, frame: Size, opts?: {
    outScale?: number;
    label?: string;
}): RenderCropPanel;
/**
 * The crop one compositor scene puts on screen (buildScenePrepFilter), or null when its source size is
 * unknown. Mirrors the prep paths: panel crops, stills (gutter trim on landscape in 9:16, Ken Burns end
 * zoom, gentle cover, static contain), UI clips (contain + zoom), portal clips (contain on the frame).
 */
declare function sceneCropPanel(scene: Pick<CompositorSceneInput, 'type' | 'fit' | 'crop'>, src: Size | null, opts: {
    width: number;
    height: number;
    isVertical: boolean;
    motion?: SocialVideoMotion | null;
    outScale?: number;
    label?: string;
    boxblur?: boolean;
}): RenderCropPanel | null;
/** What the render was asked to deliver and what the finished file shows it delivered. */
declare function renderFeatureSummary(input: {
    endCard: boolean;
    hasAudio: boolean | null | undefined;
}): RenderFeatureSummary;
/**
 * PLAT-876 PR-B QA r4: a Short must be mostly content. When the legibility guard (or the AF re-frame)
 * drops scenes, their time moves to a content neighbour; if what is left of the content the render
 * planned is under this share of the runtime (or nothing is left but the title card), the render is
 * blocked ("Render blocked", the system-fix card + rerun path) instead of shipping a near-empty Short.
 * Half: a 30 s Short keeps at least 15 s of its own content scenes (the 2.5 s title card is not content).
 */
declare const SHORT_MIN_CONTENT_SHARE = 0.5;
/** What the 9:16 legibility guard did, stamped on the render (aiMeta.videoLegibility). */
type RenderLegibilityFacts = {
    /** Content scenes the render planned (the title card is not content). */
    scenes: number;
    /** Content scenes dropped as unreadable. */
    dropped: number;
    /** Seconds of the planned content scenes that are still shown (their own time, not time moved to them). */
    contentSeconds: number;
    /** contentSeconds / the planned runtime. */
    contentShare: number;
    /** The smallest text (px on the 1080x1920 frame) any kept scene or overlay draws; null when none has text. */
    minTextPx: number | null;
    /**
     * PLAT-876 PR-B QA r6: the end card's CTA text as drawn on the delivered frame (its own layout: font
     * px x the delivered scale; a Ken Burns zoom only enlarges it). Null when the render has no end card.
     */
    endCardTextPx?: number | null;
    /** False when the render planned an end card but its CTA text was not drawn (e.g. no font). */
    endCardDrawn?: boolean;
};
type LegibilityRowLike = {
    index: number;
    plan: string;
    textPx: number | null;
};
/** The legibility facts of a Short from its planned scenes and the guard's rows. */
declare function shortLegibilityFacts(scenes: ReadonlyArray<{
    duration: number;
    isTitle?: boolean;
}>, rows: ReadonlyArray<LegibilityRowLike>): RenderLegibilityFacts;
/** Why a Short's legibility facts block it (null when they pass). */
declare function shortLegibilityProblem(f: RenderLegibilityFacts, minTextPx: number): string | null;

/**
 * Multi-scene FFmpeg compositor for beat-sheet video.
 * Builds filter graphs programmatically (no per-video ad-hoc shell).
 * Ken Burns via scale+crop (or zoompan when available); xfade when available.
 */

declare const COMPOSITOR_XFADE_DURATION = 0.35;

type FfmpegFilterCapabilities = {
    zoompan: boolean;
    xfade: boolean;
    boxblur: boolean;
};
/** Probe ffmpeg -filters once per binary path. */
declare function detectFfmpegFilters(ffmpegPath: string): FfmpegFilterCapabilities;
/** Reset capability cache (tests). */
declare function resetFfmpegFilterCache(): void;
/** PLAT-876 PR-B QA r5: marks renderSocialVideo's own title card (internal; not exported from the package). */
declare const TITLE_CARD_SCENE: unique symbol;
type CompositorSceneInput = {
    /** Absolute path to image or video file. */
    filePath: string;
    /** Original asset filename/url/alt, so the pre-render guard can see where the scene came from. */
    sourceLabel?: string;
    type: 'image' | 'video';
    duration: number;
    transition: SocialVideoTransition;
    cameraMotion: SocialVideoCameraMotion;
    /** On-screen hook for this beat. When set, it replaces proportional VO caption chunks. */
    captionText?: string;
    /**
     * contain: scale down and pad. Use for UI captures so labels are not cropped off the sides.
     * cover: fill the frame (default).
     */
    fit?: 'cover' | 'contain';
    /**
     * PLAT-617: 'ui' for app screenshots and portal captures, 'photo' for photos and AI stills.
     * Unset is measured like 'ui' (a photo passes anyway unless it is tiny).
     */
    sourceKind?: SourceKind;
    /** Device pixel ratio of a UI capture when the caller knows it (else inferred from its size). */
    uiPixelRatio?: number;
    /** Centre of the region worth reading, as fractions of the source (panel crops aim here). */
    focus?: {
        x: number;
        y: number;
    };
    /** Source-pixel crop applied before any fit or motion. Set by the legibility guard. */
    crop?: PanelCrop;
    /**
     * PLAT-876 PR-B QA r5: INTERNAL marker (a module-private symbol, not exported from the package), set
     * only by renderSocialVideo on the title card it generates. No caller can set it. The guard measures
     * the card like any scene; the marker only keeps it out of the content count and keeps dropped
     * scenes' time off it.
     */
    [TITLE_CARD_SCENE]?: true;
};
/**
 * Merge consecutive image scenes that share the same file bytes.
 * Prevents Ken Burns hard-resets when a brand resolver reused one still across beats.
 */
declare function coalesceIdenticalImageScenes(scenes: CompositorSceneInput[]): Promise<CompositorSceneInput[]>;
/**
 * PLAT-618: preflight remediation for shaky renders (the video.shake ladder).
 * - kenburns (default): slow zoom / pan on stills, supersampled `supersample` times.
 * - gentle: no zoom or pan; stills fill the frame and cut (ladder step 2).
 * - static: framed stills, whole image on the frame, no motion, hard cuts (ladder step 3).
 */
type SocialVideoMotion = {
    mode?: 'kenburns' | 'gentle' | 'static';
    /** Ken Burns supersample factor, 1 to 8. Default KEN_BURNS_SUPERSAMPLE (4). */
    supersample?: number;
};
declare const SOCIAL_VIDEO_SUPERSAMPLE_MAX = 8;
/** The supersample factor a motion asks for (clamped 1..8). */
declare function motionSupersample(motion?: SocialVideoMotion | null): number;
type BuildSceneFilterGraphOpts = {
    /** PLAT-618: motion for stills (default Ken Burns). */
    motion?: SocialVideoMotion;
    scenes: CompositorSceneInput[];
    width: number;
    height: number;
    /** true = 9:16 Shorts */
    isVertical: boolean;
    voiceoverSeconds?: number;
    captionCues?: CaptionCue[];
    /** Override detection (tests). */
    capabilities?: FfmpegFilterCapabilities;
    /** Use xfade when capability is present. Default true. */
    preferXfade?: boolean;
    /** Delivered width / composed width (caps the panel upscale). */
    outScale?: number;
};
/**
 * Per-scene video prep: Ken Burns on stills; blur-pillarbox for 16:9 video in 9:16.
 */
declare function buildScenePrepFilter(sceneIndex: number, scene: CompositorSceneInput, opts: {
    width: number;
    height: number;
    isVertical: boolean;
    fps: number;
    caps: FfmpegFilterCapabilities;
    motion?: SocialVideoMotion;
    /** Delivered width / composed width (PLAT-933: 1.5 for a Short); caps the panel upscale. */
    outScale?: number;
}): string;
/**
 * Build a multi-scene filter_complex string. Labels [vout] and [aout].
 * Scene inputs are 0..n-1; audio is n; caption PNGs follow when cues are set.
 */
declare function buildSceneFilterGraph(opts: BuildSceneFilterGraphOpts): string;
/** One caption window per beat that supplied captionText. Times follow the scene cuts. */
declare function cuesFromSceneCaptions(scenes: Array<{
    duration: number;
    captionText?: string;
}>): CaptionCue[];
/** Sum scene durations with xfade overlap when using xfade. */
declare function beatSheetTotalSeconds(scenes: {
    duration: number;
}[], useXfade: boolean, xfadeDur?: number): number;
/**
 * Proportionally scale scene durations so joined length (with xfade overlaps)
 * equals the exact voiceover duration. Zero dead air / no early VO cutoff.
 */
declare function normalizeSceneDurationsToVoiceover<T extends {
    duration: number;
}>(scenes: T[], voiceoverSeconds: number, useXfade: boolean): T[];
/** Extend the last scene so joined duration reaches the layout floor (16:9 min 60s). */
declare function padScenesToDuration<T extends {
    duration: number;
}>(scenes: T[], targetSeconds: number, useXfade: boolean): T[];
type LegibilityMode = 'replace' | 'refuse' | 'off';
type SceneLegibilityRow = {
    index: number;
    source: string;
    width: number | null;
    height: number | null;
    plan: LegibilityPlan['action'] | 'unknown';
    textPx: number | null;
    reason?: string;
    /** Panel crops: edge rows at the left/right cut after snapping, and whether text is still cut. */
    edgeClip?: EdgeClip;
    /** True when the panel was moved or resized to stop cutting text at its edges. */
    snapped?: boolean;
    /**
     * PLAT-876 PR-B QA r3: the source text size (px in the source) textPx was computed from: the
     * measured small text, else the UI body-text model. A later re-frame recomputes textPx from it.
     */
    sourceTextPx?: number;
    /** PLAT-876 PR-B QA r5: what the scene is (output only): renderSocialVideo's own title card. */
    role?: 'title-card';
};
/** First frame of a scene source as 8-bit gray (for the text-clip sub-check). Null on failure. */
declare function readGrayFrame(ffmpegPath: string, scene: CompositorSceneInput, size: {
    width: number;
    height: number;
}): Promise<GrayFrame | null>;
/** Pixel size of a scene source: header bytes for stills, `ffmpeg -i` for clips. */
declare function probeSceneSize(ffmpegPath: string, scene: CompositorSceneInput): Promise<{
    width: number;
    height: number;
} | null>;
/**
 * Move each dropped scene's time to a neighbour so the voiceover still lines up: the previous kept
 * CONTENT scene, else the next one (PLAT-876 PR-B QA r4: never the title card, which would otherwise
 * fill a Short whose content was dropped). Only when no content is left does a title card take it.
 */
declare function moveDroppedTime(scenes: CompositorSceneInput[], kept: Array<CompositorSceneInput | null>): CompositorSceneInput[];
/**
 * PLAT-617 legibility guard for 9:16. Each scene keeps its placement when its UI text lands at
 * MIN_TEXT_PX_AT_1080 or more; otherwise it gets a readable 9:16 panel crop, or (no pixels for
 * one) it is dropped and its time goes to the previous kept scene (the next one for the first).
 * mode 'refuse' throws instead of dropping. Throws when nothing legible is left.
 */
declare function applyVerticalLegibility(scenes: CompositorSceneInput[], opts: {
    ffmpegPath: string;
    mode?: LegibilityMode;
    probe?: typeof probeSceneSize;
    readFrame?: typeof readGrayFrame;
}): Promise<{
    scenes: CompositorSceneInput[];
    report: SceneLegibilityRow[];
}>;
/**
 * PLAT-617b: can this UI still or clip be shown in a 9:16 video (readable, no cut words)? Brands
 * call it before using a gallery screenshot so they can pick another source instead of having the
 * render drop the scene.
 */
declare function checkVerticalUiSource(filePath: string, opts?: {
    type?: 'image' | 'video';
    ffmpegPath?: string;
    uiPixelRatio?: number;
}): Promise<{
    ok: boolean;
    row: SceneLegibilityRow | null;
    reason?: string;
}>;
/** Encode thread cap per scene clip (sequential path holds one scene in RAM). */
declare const COMPOSITOR_FFMPEG_THREADS = 1;
type AssembleBeatSheetVideoInput = {
    scenes: CompositorSceneInput[];
    voiceoverMp3: Buffer;
    captions: string;
    ctaOverlayText?: string | null;
    accentColor?: string | null;
    aspectRatio?: string | null;
    /** Optional CTA still (image buffer) for final scene override. */
    ctaStill?: Buffer | null;
    padShortVoiceover?: boolean;
    workDir?: string;
    keepWorkDir?: boolean;
    capabilities?: FfmpegFilterCapabilities;
    /**
     * Use xfade when the binary supports it. Ignored by the sequential encoder
     * (concat -c copy has hard cuts). Kept for API compatibility / tests.
     */
    preferXfade?: boolean;
    /**
     * Prefer zoompan Ken Burns when available. Default true off Render;
     * scale+crop on low-RAM hosts.
     */
    preferZoompan?: boolean;
    /** Aborts the ffmpeg child so a route timeout actually stops the encode. */
    signal?: AbortSignal;
    /**
     * When false, identical stills stay separate cuts so each beat keeps its caption window.
     * Default true (legacy Ken Burns continuity).
     */
    coalesceIdenticalStills?: boolean;
    /** PLAT-618: still motion (preflight shake ladder). Default Ken Burns. */
    motion?: SocialVideoMotion;
    /**
     * PLAT-617: 9:16 legibility guard. 'replace' (default) crops unreadable UI sources to a readable
     * panel or drops them; 'refuse' throws instead of dropping; 'off' skips the check.
     */
    legibility?: LegibilityMode;
};
type AssembleBeatSheetVideoResult = {
    bytes: Buffer;
    mimeType: 'video/mp4';
    width: number;
    height: number;
    durationMs: number;
    path: string;
    timeline: SocialVideoTimeline;
    usedXfade: boolean;
    usedZoompan: boolean;
    /** True when scenes were encoded one-at-a-time then concat -c copy. */
    usedSequential: boolean;
    /** PLAT-617: what the 9:16 legibility guard did per source scene (empty for 16:9). */
    legibility: SceneLegibilityRow[];
    /** PLAT-876 PR-B QA r4: the guard's outcome as render facts (9:16 only; stamped as aiMeta.videoLegibility). */
    legibilityFacts?: RenderLegibilityFacts;
    /** PLAT-876 PR-B QA r7: the end card's CTA text was drawn (any layout); undefined when there is no end card. */
    endCardDrawn?: boolean;
    /** PLAT-860: each scene's on-screen length in the final cut (seconds), for video.scene-readable. */
    sceneSeconds?: number[];
    /**
     * PLAT-923d: the crop each scene in the final cut puts on screen, against the DELIVERED frame
     * (layout output size), for video.af-crop-upscale. Scenes whose source size could not be read are left out.
     */
    crops?: RenderCropPanel[];
};
/** Map global caption cues into a scene's local timeline. */
declare function captionCuesForSceneWindow(cues: CaptionCue[], sceneStartSec: number, sceneDuration: number): Array<{
    text: string;
    localStart: number;
    localEnd: number;
}>;
/**
 * Assemble a multi-scene beat-sheet mp4.
 *
 * Two-stage (default): encode each scene to a tiny intermediate mp4 one at a
 * time, then `ffmpeg -f concat -c copy` + mux VO. Peak RAM stays near one
 * scene (~40MB) instead of 8–12 simultaneous streams (OOM on Render standard).
 */
declare function assembleBeatSheetVideo(input: AssembleBeatSheetVideoInput): Promise<AssembleBeatSheetVideoResult>;
/**
 * PLAT-876 PR-B QA: scenes (not already framed) whose crop would fill the delivered frame past the AF
 * upscale limit are FRAMED instead, drawn by panelPrep at no more than that limit.
 *
 * PLAT-876 PR-B QA r3 (legibility): the frame is a full-width panel of the middle of the source (the
 * content column of a landscape page, where the cover crop looked), never the whole source shrunk to
 * fit: a 1920x1080 page keeps its 14px text at about 24.3px (whole-page framing drew it about 8px).
 * When the text the source carries (its legibility row) would still be drawn under
 * MIN_TEXT_PX_AT_1080 at the AF limit, the scene is dropped and its time goes to a neighbour, exactly
 * like the legibility guard (system fix, no person; mode 'refuse' blocks the render instead). The
 * legibility rows are updated in place from the DRAWN geometry (panelCropPanel = what panelPrep draws).
 */
declare function frameOverUpscaledScenes(scenes: CompositorSceneInput[], opts: {
    ffmpegPath: string;
    width: number;
    height: number;
    motion?: SocialVideoMotion;
    outScale: number;
    boxblur?: boolean;
    probe?: (scene: CompositorSceneInput) => Promise<{
        width: number;
        height: number;
    } | null>;
    /** The legibility guard's rows (updated in place for re-framed and dropped scenes). */
    report?: SceneLegibilityRow[];
    mode?: LegibilityMode;
    /** First frame as gray (default readGrayFrame), for the edge-clip check. */
    readFrame?: typeof readGrayFrame;
}): Promise<CompositorSceneInput[]>;

export { type SceneLegibilityRow as $, type SocialPost as A, type BlogPostDraft as B, type BufferSurfaceState as C, DEFAULT_CADENCE_WINDOW_WEEKS as D, type MetaCredentials as E, SOCIAL_CHANNELS as F, type GoogleBusinessCredentials as G, SOCIAL_CONTRACT_VERSION as H, SOCIAL_FORMATS as I, type SocialPublishResult as J, type SocialVisibility as K, type LinkedInCredentials as L, type MarketingWriteGateInput as M, type CadenceDayKind as N, type ChannelCadenceRow as O, type SocialVideoMotion as P, type SocialVideoTimeline as Q, type ResolvedSocialContext as R, type SocialPostDraft as S, type TikTokCredentials as T, type RenderCropPanel as U, type RenderLegibilityFacts as V, WEAK_CTA_PATTERNS as W, type CaptionCue as X, type YouTubeCredentials as Y, type SocialVideoLayout as Z, type RenderFeatureSummary as _, type SocialAspectRatio as a, panelCropPanel as a$, type CompositorSceneInput as a0, AF_PANEL_MAX_UPSCALE as a1, type AssembleBeatSheetVideoInput as a2, type AssembleBeatSheetVideoResult as a3, type BuildSceneFilterGraphOpts as a4, COMPOSITOR_FFMPEG_THREADS as a5, COMPOSITOR_XFADE_DURATION as a6, EDGE_CLIP_MAX_ROWS as a7, EDGE_STEP as a8, type EdgeClip as a9, type VoiceoverPhrase as aA, applyVerticalLegibility as aB, assembleBeatSheetVideo as aC, beatSheetTotalSeconds as aD, buildEdgeIndex as aE, buildSceneFilterGraph as aF, buildScenePrepFilter as aG, captionCuesForSceneWindow as aH, captionCuesFromVoiceover as aI, captionsFromSpokenVoiceover as aJ, checkVerticalUiSource as aK, chunkCaptionLine as aL, coalesceIdenticalImageScenes as aM, containCropPanel as aN, coverCropPanel as aO, cuesFromSceneCaptions as aP, detectFfmpegFilters as aQ, edgeRowsAtCut as aR, frameOverUpscaledScenes as aS, imageSizeFromBytes as aT, inferUiPixelRatio as aU, injectSsmlBreaksEscaped as aV, measureSmallText as aW, motionSupersample as aX, moveDroppedTime as aY, normalizeSceneDurationsToVoiceover as aZ, padScenesToDuration as a_, type EdgeIndex as aa, type FfmpegFilterCapabilities as ab, type GrayFrame as ac, LEGIBILITY_FRAME as ad, type LegibilityMode as ae, type LegibilityPlan as af, MAX_PANEL_UPSCALE as ag, MIN_TEXT_PX_AT_1080 as ah, type MeasuredText as ai, PANEL_TARGET_TEXT_PX_AT_1080 as aj, type PanelCrop as ak, SHORT_MIN_CONTENT_SHARE as al, SOCIAL_BODY_SECONDS as am, SOCIAL_CTA_END_SECONDS as an, SOCIAL_HOOK_SECONDS as ao, SOCIAL_VIDEO_END_BUFFER_SECONDS as ap, SOCIAL_VIDEO_HEIGHT as aq, SOCIAL_VIDEO_LAYOUTS as ar, SOCIAL_VIDEO_SUPERSAMPLE_MAX as as, SOCIAL_VIDEO_WIDTH as at, type SocialVideoLayoutId as au, type SourceKind as av, TEXT_RUN_TO_FONT as aw, UI_BODY_TEXT_CSS_PX as ax, VOICEOVER_PAUSE_COMMA_MS as ay, VOICEOVER_PAUSE_SENTENCE_MS as az, type SocialVideoBeatSheet as b, panelFitWidth as b0, parseFfmpegVideoSize as b1, placementScale as b2, planVerticalSource as b3, probeSceneSize as b4, readGrayFrame as b5, renderFeatureSummary as b6, resetFfmpegFilterCache as b7, resolveCtaEndSeconds as b8, resolveSocialVideoLayout as b9, resolveSocialVideoTimeline as ba, scaleCropFilter as bb, sceneCropPanel as bc, shortLegibilityFacts as bd, shortLegibilityProblem as be, snapPanelToTextGaps as bf, splitVoiceoverPhrases as bg, textClippedAtEdges as bh, textLineRuns as bi, textPxAt1080 as bj, wordGapPx as bk, type SocialVideoSceneSource as c, type BlogPillarId as d, type BlogPostCluster as e, type BlogCluster as f, type BlogClusterPost as g, type SocialCadenceKind as h, type SocialCadencePlan as i, type SocialVisualSpec as j, type SocialFetch as k, SHORTS_PER_MONTH as l, SOCIAL_ASPECT_RATIOS as m, SOCIAL_POST_CONTRACT_VERSION as n, SOCIAL_VISUAL_TYPES as o, blogFaqJsonLd as p, composeBlogHtml as q, composeSocialPostText as r, type SocialErrorCode as s, type SocialProvider as t, type SocialCredentials as u, validateSocialPostDraft as v, type SocialContext as w, type SocialChannel as x, type SocialFormat as y, type SocialAdapter as z };
