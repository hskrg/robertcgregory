import { k as SocialFetch, M as MarketingWriteGateInput, S as SocialPostDraft, N as CadenceDayKind, h as SocialCadenceKind, O as ChannelCadenceRow, i as SocialCadencePlan } from './types-CRNs4QyS.cjs';

/**
 * Product capabilities Fill uses for company-brand social (problem → solution).
 * Customer workspaces keep kit angles; brand company workspaces prefer this catalog.
 * Mirror problem/solution lines with the human product-feature writer pack.
 */
type ProductCapabilityBrand = 'businessrocket' | 'pavilion' | 'auraflux';
type ProductCapability = {
    id: string;
    brand: ProductCapabilityBrand;
    /** Short feature name. Fill uses `capabilityTopic`, never a page or route name. */
    title: string;
    problem: string;
    solution: string;
    /** Path on the brand marketing site (joined with the workspace domain). */
    offerPath: string;
    /** Scene hint for AI image prompts when no site proof fits. */
    visualHint: string;
    /** Staff / portal / marketing surface label for the writer. */
    surface: string;
    /** Optional public proof image URL (marketing asset only). */
    proofImageUrl?: string;
};
/**
 * True when a short label is a page, route, or staff screen name.
 * Sentences (the reader's problem) are not labels.
 */
declare function isPageOrRouteLabel(title: string, surface?: string): boolean;
/** Stable topic string used for calendar dedupe and capability lookup. */
declare function capabilityTopic(cap: ProductCapability): string;
declare function capabilitiesForBrand(brand: ProductCapabilityBrand): ProductCapability[];
/** Capability titles that are page or route names. Analytics hides these rows. */
declare function pageRouteCapabilityTitles(): string[];
/** Map workspace / product slug to a capability brand, or null for customer kit-only Fill. */
declare function capabilityBrandForWorkspace(workspaceId: string): ProductCapabilityBrand | null;
declare function findCapabilityByTopic(capabilities: readonly ProductCapability[] | undefined, topic: string): ProductCapability | null;
/** Prefer offer URLs whose path matches the capability; ensure the offer path URL is allowed. */
declare function preferCapabilityOfferUrls(offerUrls: string[], domain: string, capability: ProductCapability | null | undefined): string[];

/** OpenAI access for the writer, image, and vision calls. The package never reads env. */
type SocialAiConfig = {
    openaiKey: string;
    /** Writer model. Default gpt-4o-mini. */
    textModel?: string;
    /** Scene model. Default gpt-image-2.5-sunburst; falls back through flare then gpt-image-1.5. */
    imageModel?: string;
    /** Vision model for text checks and site-image picks. Default gpt-4o-mini. */
    visionModel?: string;
    fetch?: SocialFetch;
    /** Brand mark stamped into the safe-zone logo box of every composed post image (PLAT-266). */
    logo?: {
        bytes: Buffer;
        mime: string;
        aspect?: number;
    };
};
/** The brand kit fields the writer reads. Structurally matches each app's approved kit output. */
type BrandKitInput = {
    positioning?: {
        statement?: string;
        uvp?: string;
    };
    icp?: {
        summary?: string;
        pains?: string[];
    };
    voice?: {
        dos?: string[];
        donts?: string[];
    };
    tokens?: {
        toneKeywords?: string[];
        colors?: {
            primary?: string;
            secondary?: string;
            accent?: string;
        };
        fonts?: {
            display?: string;
            body?: string;
        };
    };
    archetype?: {
        visual?: string;
    };
    growth?: {
        smm?: {
            angles?: string[];
        };
        ads?: {
            hooks?: string[];
        };
    };
};
type BrandStyle = {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    font: string;
    visual: string;
    source: 'kit' | 'site';
};
/** Brand site palette used when the kit has no colors. Supplied by the brand adapter. */
type BrandStyleFallback = Omit<BrandStyle, 'visual' | 'source' | 'text'> & {
    text?: string;
};
/** Visual already chosen before copy (site screenshot or planned AI scene). */
type LockedVisualContext = {
    source: 'site' | 'planned';
    /** What the reader will see. Writer must align hook/body/CTA to this. */
    description: string;
    /** Public source URL when source is site. */
    url?: string;
    /** Site frames that already carry a headline (post as-is, no band). */
    hasOwnText?: boolean;
};
/** PLAT-496: generation inputs from the brand kit and the direction box. All optional. */
type SocialGenerationInput = {
    /** Text block appended to the writer's system prompt (kit voice, direction, must/never). */
    promptBlock: string;
    /** Preferred offer links (kit CTA links plus the direction's CTA link), before domain links. */
    offerUrls?: string[];
    /** Stored on the draft as meta.generation (kit id, direction id, preset). */
    audit?: Record<string, unknown>;
};
type WritePostInput = {
    brandName: string;
    kit: BrandKitInput;
    topic: string;
    offerUrls: string[];
    style: BrandStyle | null;
    network?: string;
    /** Prefer still vs motion visual when the channel supports both. */
    mediaKind?: 'image' | 'video';
    /** Video Fill lane: short (9:16) vs long-form YouTube (16:9). */
    videoForm?: 'short' | 'long';
    /** When set, refuse writes that violate Brand Lite / marketing entitlements. */
    marketingGate?: MarketingWriteGateInput;
    /** Company-brand Fill: concrete portal / site capability (problem → solution). */
    capability?: ProductCapability | null;
    /**
     * When set, the creative is already chosen. Write hook/body/CTA/overlay to match it.
     * Do not invent a different scene in visual.*.
     */
    lockedVisual?: LockedVisualContext | null;
    /** National brands only: keep service-area location hashtags when true. */
    local?: boolean;
    /** Real service-area place name required with local=true (e.g. Calgary). */
    serviceArea?: string | null;
    /** PLAT-496: kit and direction prompt block, preferred offer links, audit. */
    generation?: SocialGenerationInput;
};
type WritePostResult = {
    ok: true;
    draft: SocialPostDraft;
    text: string;
    link: string;
    model: string;
} | {
    ok: false;
    error: string;
};
type StoredImage = {
    ok: true;
    id: string;
    url: string;
} | {
    ok: false;
    error: string;
};
/** Saves a finished post image and returns its public URL. `r2ImageStore` is the standard one. */
type StoreImage = (file: {
    filename: string;
    mimeType: string;
    bytes: Buffer;
    width?: number;
    height?: number;
    /** When set, the object key is `prefix + key` with no random suffix. */
    key?: string;
}) => Promise<StoredImage>;
type SiteImage = {
    url: string;
    alt: string;
    page: string;
};
type SiteScene = {
    bytes: Buffer;
    mime: string;
    url: string;
    hasOwnText: boolean;
};
type PostImageResult = {
    ok: true;
    assetId: string;
    url: string;
    model: string;
    source: 'site' | 'ai' | 'gallery';
    sourceUrl: string | null;
    /** PLAT-548: the headline burned into the image (null when none, e.g. a video still). */
    overlayText?: string | null;
} | {
    ok: false;
    error: string;
};

/**
 * Pure calendar planning for kit-driven Social drafts weeks ahead.
 * Brands write posts and persist; this only plans slots and picks topics.
 * Shorts/Reels: one 9:16 creative repurposes across YouTube, TikTok, and IG
 * (like feed image+text across image platforms). Long-form is YouTube-only.
 */

/** aiMeta.source for Staff-generated multi-week calendar drafts. */
declare const CALENDAR_DRAFT_SOURCE = "ai-calendar";
/** Default horizon for "fill from brand kit" on Staff Social. */
declare const DEFAULT_CALENDAR_WEEKS = 4;
/** Default posts per week (Mon / Wed / Fri). */
declare const DEFAULT_CALENDAR_POSTS_PER_WEEK = 3;
/** Cap so one Staff click cannot burn the OpenAI budget. */
declare const MAX_CALENDAR_POSTS = 24;
/** Local publish hour for planned slots. */
declare const CALENDAR_SLOT_HOUR = 9;
declare const CALENDAR_SLOT_MINUTE = 30;
/** ISO weekday: 1 = Monday … 7 = Sunday. Default Mon/Wed/Fri. */
declare const DEFAULT_CALENDAR_WEEKDAYS: readonly [1, 3, 5];
/** Shorts / Reels cadence: Mon / Wed / Fri (3 packs per week → 3 per platform via reuse). */
declare const DEFAULT_VIDEO_SHORT_WEEKDAYS: readonly [1, 3, 5];
declare const DEFAULT_VIDEO_SHORTS_PER_WEEK = 3;
/** YouTube long-form: Friday 11:00 (1 per week). */
declare const DEFAULT_VIDEO_LONG_WEEKDAY = 5;
declare const DEFAULT_VIDEO_LONG_FORM_PER_WEEK = 1;
declare const CALENDAR_LONG_FORM_HOUR = 11;
declare const CALENDAR_LONG_FORM_MINUTE = 0;
type SocialCalendarSlot = {
    week: string;
    /** Instant for 9:30 or 11:00 America/New_York. */
    scheduledAt: Date;
    slotIndex: number;
};
type SocialVideoForm = 'short' | 'long';
type SocialVideoCalendarSlot = SocialCalendarSlot & {
    kind: SocialVideoForm;
};
/**
 * Spaced publish slots for the next `weeks` ISO weeks, skipping times already past.
 * Weekdays default to Mon/Wed/Fri at 9:30 America/New_York.
 */
declare function planSocialCalendar(opts: {
    weeks?: number;
    postsPerWeek?: number;
    now?: Date;
    weekdays?: number[];
    hour?: number;
    minute?: number;
}): SocialCalendarSlot[];
/**
 * Video Fill slots: 3 Shorts (Mon/Wed/Fri 9:30) + 1 long-form (Fri 11:00) per week.
 * Shorts and long-form are separate lanes so YouTube can hold both in one week.
 */
declare function planSocialVideoCalendar(opts: {
    weeks?: number;
    now?: Date;
    shortsPerWeek?: number;
    longFormPerWeek?: number;
    shortWeekdays?: number[];
    longWeekday?: number;
    shortHour?: number;
    shortMinute?: number;
    longHour?: number;
    longMinute?: number;
}): SocialVideoCalendarSlot[];
/**
 * Shorts / Reels are one 9:16 creative across YouTube Shorts, TikTok, and Instagram Reels
 * (same idea as feed image+text across Meta / LinkedIn / GMB). Long-form stays YouTube-only.
 */
declare const SHORT_VIDEO_REPURPOSE_NETWORKS: readonly ["youtube", "tiktok", "instagram"];
/** Dedup key for a short slot (shared across YT / TikTok / IG, not per-network). */
declare function shortVideoSeenKey(week: string, topic: string): string;
/** Dedup key for calendar video drafts. Short form collapses all short networks into one key. */
declare function videoCalendarSeenKey(opts: {
    week: string;
    topic: string;
    /** Channel/network id; ignored for short form (repurpose pack). */
    network?: string;
    form: SocialVideoForm;
}): string;
/** Shared id so Generate video can attach one mp4 to every Short/Reel sibling draft. */
declare function shortVideoGroupId(week: string, topic: string): string;
/** Prefer YouTube as the writer network when drafting a multi-network Short. */
declare function primaryShortVideoNetwork(networks: readonly string[]): string;
/** Topics for every planned slot. Company brands pass capabilities first; else kit angles. */
declare function topicsForSocialCalendar(opts: {
    kit: BrandKitInput;
    used: string[];
    slots: SocialCalendarSlot[];
    capabilities?: readonly ProductCapability[];
}): string[];

/**
 * Staff Social cadence wall clock is America/New_York so Vercel (UTC) and
 * Rob's laptop agree on Mon/Wed/Fri 9:30 and Friday 11:00.
 */
declare const SOCIAL_CADENCE_TIME_ZONE = "America/New_York";
/** YYYY-MM-DD in the cadence timezone. */
declare function dayKeyInTimeZone(date: Date, timeZone?: string): string;
/**
 * Instant whose wall clock in `timeZone` is year-month-day hour:minute.
 * Iterates a few times so DST folds land correctly.
 */
declare function zonedWallTime(year: number, month: number, day: number, hour: number, minute: number, timeZone?: string): Date;
/**
 * BR stores Facebook Page drafts as `meta`; contracts/plan use `facebook`.
 * Treat them as the same feed channel for occupancy and Fill matching.
 */
declare function cadenceChannelsEquivalent(a: string, b: string): boolean;
/** Map a store network onto the plan channel id (meta → facebook). */
declare function planChannelForNetwork(network: string): string;
/** Prefer the workspace store id when drafting (facebook → meta when meta is connected). */
declare function storeNetworkForPlanChannel(planChannel: string, connected: readonly string[]): string;

/**
 * Brand cadence plan → required / open / filled slots for Staff Fill.
 * Short packs: one day occupies every short-capable brand channel (repurpose).
 */

type CadencePostLike = {
    id?: string;
    channel: string;
    format?: string | null;
    scheduledAt?: string | Date | null;
    status?: string | null;
    /** Multi-network BR short row: networks covered by this draft. */
    networks?: readonly string[] | null;
    /** Pack siblings share this id (Pavilion / AuraFlux). */
    videoGroupId?: string | null;
};
type RequiredCadenceSlot = {
    kind: SocialCadenceKind;
    /** YYYY-MM-DD local */
    dayKey: string;
    week: string;
    scheduledAt: Date;
    /** Channels this slot must cover (pack = all short networks). */
    channels: readonly string[];
    pack: boolean;
};
type CadenceOccupancyRow = {
    channel: string;
    kind: SocialCadenceKind;
    required: number;
    filled: number;
    open: number;
    /** Open cells skipped because the channel already has a post that day (1 per channel per day). */
    blocked?: number;
    /**
     * PLAT-631 item 2: the brand configured this channel but has no connected, healthy account for
     * it, so it has no required or open cells (the panel says "not connected" instead of "13 open").
     */
    notConnected?: boolean;
    /** PLAT-631 items 6 and 7: drafts on this channel dated before now (Fill moves them first). */
    pastDrafts?: number;
    /** PLAT-631 items 6 and 7: drafts on this channel with no date (Fill gives them a slot first). */
    undatedDrafts?: number;
};
type CadenceOccupancy = {
    windowWeeks: number;
    required: RequiredCadenceSlot[];
    open: RequiredCadenceSlot[];
    rows: CadenceOccupancyRow[];
};
/** Short networks this channel list can fill as one pack. */
declare function shortPackChannelsForBrand(channels: readonly string[]): string[];
/** Feed channels for image Fill (excludes YouTube / TikTok / GBP). */
declare function feedChannelsForBrand(channels: readonly string[]): string[];
/** Google Business Profile gets its own 1 to 2 posts/week lane. */
declare function gbpChannelsForBrand(channels: readonly string[]): string[];
/** Default required cadence for the channels a brand configured. */
declare function brandCadencePlan(channels: readonly string[]): SocialCadencePlan;
type ChannelCadenceOpts = {
    /**
     * PLAT-861: the workspace the plan is for. The client workspaces with no video (FCW, CFJC) get
     * CHANNEL_CADENCE_CLIENT (image+text days on their wired channels); brands get the by-day table.
     */
    workspaceId?: string | null;
    /** Explicit table (tests, or a brand that opts out). Wins over workspaceId. */
    table?: Readonly<Record<string, readonly ChannelCadenceRow[]>>;
};
/** PLAT-861: true for the client workspaces on CHANNEL_CADENCE_CLIENT (image+text only). */
declare function isNoVideoClientWorkspace(workspaceId: string | null | undefined): boolean;
/** PLAT-861: the per channel table for a workspace (brands: by-day model; FCW/CFJC: client days). */
declare function channelCadenceTable(opts?: ChannelCadenceOpts): Readonly<Record<string, readonly ChannelCadenceRow[]>>;
/**
 * Rob's per channel cadence (CHANNEL_CADENCE_V2) for the channels a brand configured:
 * one lane per channel and format, so each channel has its own target and no channel posts
 * twice on one day. Shorts are one 9:16 pack reused across channels on different days.
 * PLAT-861 by-day model: each posting day carries ONE asset on every channel that takes it (video
 * days: one Short render everywhere; image+text days: one image everywhere; long video days). Pass
 * `workspaceId` so FCW and CFJC get the client table (image+text days on their wired channels).
 */
declare function channelCadencePlan(channels: readonly string[], opts?: ChannelCadenceOpts): SocialCadencePlan;
/** PLAT-861: voice characters one Short spends (30 to 45 s at a natural pace, PLAT-860). */
declare const SHORT_VOICE_CHARS = 600;
/** PLAT-861: voice characters one long video spends (Rob 12/3: about 4,200). */
declare const LONG_VOICE_CHARS = 4200;
type ShortsLaneRow = {
    channel: string;
    /** Shorts this channel carries a month (one per distinct Short, never twice). */
    perMonth: number;
    /** 'home' = the pack makes it there; 'video' = native video reuse; 'cover' = GBP Monday cover post. */
    carriage: 'home' | 'video' | 'cover';
    weekdays: readonly number[];
};
type ShortsLanePlan = {
    /** Distinct Shorts the brand makes a month (renders; each spends voice once). */
    shortsPerMonth: number;
    /** Long videos the brand makes a month (3, YouTube only). */
    longPerMonth: number;
    rows: ShortsLaneRow[];
    /**
     * PLAT-861 (Rob 12/3): Shorts uploaded to the Google Business profile's videos a month (every
     * Short, with or without a GBP post; runGbpProfileVideos). 0 without a GBP channel.
     */
    gbpProfileVideosPerMonth: number;
    /** Voice characters a month: Shorts x SHORT_VOICE_CHARS + long videos x LONG_VOICE_CHARS. */
    voiceChars: number;
    line: string;
};
/**
 * PLAT-861 item 5: the Short lanes the planner and the calendar (PLAT-859) show, and the voice
 * credit forecast. Reused placements spend nothing: one render per Short, every platform reuses it.
 */
declare function shortsLanePlan(channels: readonly string[], opts?: ChannelCadenceOpts & {
    shortChars?: number;
    longChars?: number;
}): ShortsLanePlan;
type CadenceDayPlanRow = {
    /** YYYY-MM-DD, cadence time zone. */
    dayKey: string;
    /** The day's one shared asset: a Short render or an image+text ('long' = only a long video; 'mixed' = a conflict). */
    kind: CadenceDayKind | 'mixed';
    /** Every channel that posts the day's shared asset. */
    channels: string[];
    /** PLAT-861: channels with a long video that day (YouTube only, first 3 Thursdays). */
    long?: string[];
};
/**
 * PLAT-861 by-day model, for the planner and the calendar (PLAT-859): the month's posting days,
 * each with its ONE asset kind and the channels it goes to the same day. Built from the same
 * listRequiredSlots the month fill uses (no second source of truth). `month` is YYYY-MM.
 */
declare function cadenceDayPlan(channels: readonly string[], month: string, opts?: ChannelCadenceOpts): CadenceDayPlanRow[];

/**
 * Last instant of the cadence window (PLAT-631). The window is `weeks` rolling weeks from now,
 * and never past `through` (YYYY-MM-DD, inclusive, cadence time zone) when one is set. Slots
 * after it are never required, so Fill cannot jump past an open day in the window to one after it.
 */
declare function cadenceWindowEnd(opts?: {
    weeks?: number;
    now?: Date;
    through?: string | null;
}): Date;
declare function resolveLaneChannels(plan: SocialCadencePlan, lane: SocialCadencePlan['lanes'][number]): string[];
/**
 * Future required cells for the next `weeks` of cadence days (skip times already past).
 * Short pack → one slot per day covering all pack channels.
 * Feed / long → one slot per channel per day.
 * Wall times are America/New_York so UTC servers still land on 9:30 / 11:00 ET.
 */
declare function listRequiredSlots(plan: SocialCadencePlan, opts?: {
    weeks?: number;
    now?: Date;
    channels?: readonly string[];
    through?: string | null;
}): RequiredCadenceSlot[];
/** Cadence kind of a stored post format (reel counts as short; carousel and story as feed). */
declare function cadenceKindForFormat(format?: string | null): SocialCadenceKind;
/** Occupancy for the plan window: required cells, open cells, and per-channel×kind counts. */
declare function slotOccupancy(posts: CadencePostLike[], plan: SocialCadencePlan, opts?: {
    weeks?: number;
    now?: Date;
    channels?: readonly string[];
    through?: string | null;
}): CadenceOccupancy;
type PlanFillOpts = {
    weeks?: number;
    now?: Date;
    mediaKind?: 'image' | 'video';
    /** Limit to one channel (shorts still return the pack day if channel is in the pack). */
    channel?: string;
    /** When set, only require / open these plan channels (meta maps to facebook). */
    channels?: readonly string[];
    /** Last day of the window (YYYY-MM-DD, cadence time zone, inclusive). PLAT-631. */
    through?: string | null;
    max?: number;
};
/**
 * Open slots to draft. Image → feed lanes; video → short packs + long-form.
 * Caps at MAX_CALENDAR_POSTS (pack counts as one fill unit).
 */
/** Most open slots one planFillFromOpenSlots call returns when the caller asks (`max`). */
declare const MONTH_FILL_SLOT_CEILING = 400;
declare function planFillFromOpenSlots(posts: CadencePostLike[], plan: SocialCadencePlan, opts?: PlanFillOpts): RequiredCadenceSlot[];
/** Map cadence kind to legacy video form for brand fill writers. */
declare function videoFormForCadenceKind(kind: SocialCadenceKind): SocialVideoForm | null;
/** Compact rows for Staff Queue slots board. */
declare function cadenceSnapshotForBrand(channels: readonly string[], posts: CadencePostLike[], opts?: {
    weeks?: number;
    now?: Date;
    channels?: readonly string[];
    through?: string | null;
}): {
    windowWeeks: number;
    rows: CadenceOccupancyRow[];
};
type MonthlyCadenceRow = {
    channel: string;
    kind: SocialCadenceKind;
    /** Rob's monthly target (4 ISO weeks; every-N-weeks lanes divided by N). */
    target: number;
    /** Occupying posts of this kind on this channel scheduled in the month. */
    booked: number;
    gap: number;
    over: number;
};
/**
 * Staff grid: per channel and format monthly target versus booked, with gaps and over
 * booking flagged. `month` is YYYY-MM in the cadence time zone. Pack lanes count once per
 * pack channel.
 */
declare function monthlyCadenceGrid(plan: SocialCadencePlan, posts: CadencePostLike[], month: string): MonthlyCadenceRow[];
/**
 * Staff Queue snapshot on Rob's per channel cadence (channelCadencePlan): the rolling window
 * rows plus this month's target versus booked grid. `month` defaults to the current month in
 * the cadence time zone.
 *
 * PLAT-631:
 * - `notConnected` lists configured channels with no connected, healthy account
 *   (cadenceChannelsWithHealthyAccounts). They add no required or open cells; each gets rows
 *   flagged `notConnected` so the panel can say so.
 * - Each row counts the drafts on its channel that are past-dated or undated (Fill re-slots them).
 */
declare function channelCadenceSnapshot(channels: readonly string[], posts: CadencePostLike[], opts?: {
    weeks?: number;
    now?: Date;
    channels?: readonly string[];
    month?: string;
    through?: string | null;
    notConnected?: readonly string[];
    /** PLAT-861: FCW and CFJC keep their 11/26 cadence. */
    workspaceId?: string | null;
    /** PLAT-861: explicit cadence table (wins over workspaceId). */
    table?: ChannelCadenceOpts['table'];
}): {
    windowWeeks: number;
    rows: CadenceOccupancyRow[];
    month: string;
    monthly: MonthlyCadenceRow[];
    notConnected: string[];
    staleDrafts: {
        past: number;
        undated: number;
    };
};
/**
 * PLAT-631 items 6 and 7: why a draft needs a new slot, or null when it is fine.
 * - 'past': a draft whose time has passed (FCW's Nov 23 drafts). It can never publish there and
 *   holds no slot in the window, so Fill drafted over it while it sat.
 * - 'undated': a draft with no time (CFJC's GBP drafts from the weekly writer). It holds no slot,
 *   so the panel said full while it sat at "No date set".
 * Only drafts: scheduled, failed and published rows are someone else's job.
 */
declare function staleDraftReason(post: Pick<CadencePostLike, 'status' | 'scheduledAt'>, now?: Date): 'past' | 'undated' | null;

export { capabilityBrandForWorkspace as $, type LockedVisualContext as A, type BrandKitInput as B, type CadencePostLike as C, DEFAULT_CALENDAR_POSTS_PER_WEEK as D, MONTH_FILL_SLOT_CEILING as E, type MonthlyCadenceRow as F, type PlanFillOpts as G, SHORT_VIDEO_REPURPOSE_NETWORKS as H, SHORT_VOICE_CHARS as I, SOCIAL_CADENCE_TIME_ZONE as J, type ShortsLanePlan as K, LONG_VOICE_CHARS as L, MAX_CALENDAR_POSTS as M, type ShortsLaneRow as N, type SocialVideoForm as O, type ProductCapability as P, type StoredImage as Q, type RequiredCadenceSlot as R, type SocialAiConfig as S, brandCadencePlan as T, cadenceChannelsEquivalent as U, cadenceDayPlan as V, type WritePostInput as W, cadenceKindForFormat as X, cadenceSnapshotForBrand as Y, cadenceWindowEnd as Z, capabilitiesForBrand as _, type WritePostResult as a, capabilityTopic as a0, channelCadencePlan as a1, channelCadenceSnapshot as a2, channelCadenceTable as a3, feedChannelsForBrand as a4, findCapabilityByTopic as a5, gbpChannelsForBrand as a6, isNoVideoClientWorkspace as a7, isPageOrRouteLabel as a8, listRequiredSlots as a9, monthlyCadenceGrid as aa, pageRouteCapabilityTitles as ab, planChannelForNetwork as ac, planFillFromOpenSlots as ad, planSocialCalendar as ae, planSocialVideoCalendar as af, preferCapabilityOfferUrls as ag, primaryShortVideoNetwork as ah, resolveLaneChannels as ai, shortPackChannelsForBrand as aj, shortVideoGroupId as ak, shortVideoSeenKey as al, shortsLanePlan as am, slotOccupancy as an, staleDraftReason as ao, storeNetworkForPlanChannel as ap, topicsForSocialCalendar as aq, videoCalendarSeenKey as ar, videoFormForCadenceKind as as, dayKeyInTimeZone as at, zonedWallTime as au, type StoreImage as b, type SocialCalendarSlot as c, type SocialVideoCalendarSlot as d, type BrandStyle as e, type SiteScene as f, type PostImageResult as g, type BrandStyleFallback as h, type SiteImage as i, type ProductCapabilityBrand as j, type SocialGenerationInput as k, CALENDAR_DRAFT_SOURCE as l, CALENDAR_LONG_FORM_HOUR as m, CALENDAR_LONG_FORM_MINUTE as n, CALENDAR_SLOT_HOUR as o, CALENDAR_SLOT_MINUTE as p, type CadenceDayPlanRow as q, type CadenceOccupancy as r, type CadenceOccupancyRow as s, type ChannelCadenceOpts as t, DEFAULT_CALENDAR_WEEKDAYS as u, DEFAULT_CALENDAR_WEEKS as v, DEFAULT_VIDEO_LONG_FORM_PER_WEEK as w, DEFAULT_VIDEO_LONG_WEEKDAY as x, DEFAULT_VIDEO_SHORTS_PER_WEEK as y, DEFAULT_VIDEO_SHORT_WEEKDAYS as z };
