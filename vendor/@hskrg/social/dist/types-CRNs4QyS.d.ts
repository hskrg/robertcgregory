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
declare function validateSocialPostDraft(draft: SocialPostDraft): SocialPostProblem[];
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

export { type SocialPost as A, type BlogPostDraft as B, type BufferSurfaceState as C, DEFAULT_CADENCE_WINDOW_WEEKS as D, type MetaCredentials as E, SOCIAL_CHANNELS as F, type GoogleBusinessCredentials as G, SOCIAL_CONTRACT_VERSION as H, SOCIAL_FORMATS as I, type SocialPublishResult as J, type SocialVisibility as K, type LinkedInCredentials as L, type MarketingWriteGateInput as M, type CadenceDayKind as N, type ChannelCadenceRow as O, type SocialVideoTransition as P, type SocialVideoCameraMotion as Q, type ResolvedSocialContext as R, type SocialPostDraft as S, type TikTokCredentials as T, WEAK_CTA_PATTERNS as W, type YouTubeCredentials as Y, type SocialAspectRatio as a, type SocialVideoBeatSheet as b, type SocialVideoSceneSource as c, type BlogPillarId as d, type BlogPostCluster as e, type BlogCluster as f, type BlogClusterPost as g, type SocialCadenceKind as h, type SocialCadencePlan as i, type SocialVisualSpec as j, type SocialFetch as k, SHORTS_PER_MONTH as l, SOCIAL_ASPECT_RATIOS as m, SOCIAL_POST_CONTRACT_VERSION as n, SOCIAL_VISUAL_TYPES as o, blogFaqJsonLd as p, composeBlogHtml as q, composeSocialPostText as r, type SocialErrorCode as s, type SocialProvider as t, type SocialCredentials as u, validateSocialPostDraft as v, type SocialContext as w, type SocialChannel as x, type SocialFormat as y, type SocialAdapter as z };
