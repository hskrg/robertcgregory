import { n as SocialAccountState } from './account-usable-CgN3KZiX.cjs';
import { b as SocialPublishBlock, c as SocialMediaFetch, g as SocialGateSend, S as SocialPublishPass } from './publish-gate-uhb-Qa8y.cjs';
import { o as SocialPreflightPost, u as SocialPreflightBrand, bM as SocialPreflightSibling, k as SocialDemoScreenshots, aU as PreflightDirective, bN as SocialPreflightStage, t as SocialPreflightFacts, aY as PreflightGenerator, n as PreflightRecord, aX as PreflightGate, r as SocialPreflightInput, b5 as PreflightKind, aL as PreflightCauseAttemptInput, aN as PreflightCauseInputs } from './checks-DxK6bWrn.cjs';
import { S as SocialGeneratorHooks } from './image-pool-DAtoMJa8.cjs';
import { x as SocialChannel, t as SocialProvider, y as SocialFormat, A as SocialPost, z as SocialAdapter, s as SocialErrorCode, w as SocialContext, u as SocialCredentials, J as SocialPublishResult, k as SocialFetch } from './compositor-s6K3Jcsn.cjs';

type SocialMediaNeed = 'none' | 'image_or_video' | 'video';
type SocialChannelRule = {
    label: string;
    provider: SocialProvider;
    formats: readonly SocialFormat[];
    captionMax: number;
    titleMax?: number;
    maxImages: number;
    media: SocialMediaNeed;
    /** Channel can publish a post only the account owner sees (used for connection tests). */
    supportsPrivate: boolean;
    /** Adapter can delete a published post through the API. */
    canDelete: boolean;
    /** API access is approved and an adapter ships. */
    available: boolean;
};
declare const SOCIAL_CHANNEL_RULES: Record<SocialChannel, SocialChannelRule>;
/** True when this brand's config marks the channel as by-hand. The brand passes its own list. */
declare function isForcedHandPostChannel(handPost: readonly string[], channel: string): boolean;
/** Keyword-led YouTube titles stay at or under this. YouTube itself allows 100. */
declare const YOUTUBE_TITLE_MAX = 70;
/** Science & Technology. Used when a draft does not name another category id. */
declare const YOUTUBE_CATEGORY_SCIENCE_TECH = "28";
declare function youtubeTitle(post: Pick<SocialPost, 'title'>): string;
/**
 * Tags for a YouTube upload. Same limits as the video pipeline: plain text, no #,
 * emails dropped, cumulative length under 500 characters. Caption hashtags fill gaps.
 */
declare function youtubeTags(tags: readonly string[] | undefined, caption?: string): string[];
declare function youtubeCategoryId(categoryId?: string): string;
/** Page and route names that must never ship as a YouTube title or description. */
declare const YOUTUBE_INTERNAL_PAGE_NAMES: readonly ["school client staff", "client staff home", "client staff", "family member hub", "member hub", "customer video home", "create video job", "peaks discovery", "staff workspace", "client member portal", "customer marketing website", "pto membership roster", "day to day", "staff home", "programs & events", "comms & marketing", "the store"];
/**
 * Staff home nav section names. Short labels alone are common English, so they
 * only flag when several appear together (a menu dump in copy).
 */
declare const YOUTUBE_STAFF_NAV_SECTION_LABELS: readonly ["day to day", "families", "programs", "programs & events", "money", "the store", "comms & marketing", "website", "site", "help", "staff home"];
/** First matched internal page/nav phrase, or null. */
declare function findYoutubeInternalPageName(text: string): string | null;
type YoutubeTitleContext = {
    topic?: string;
    brief?: string;
    queuedTitles?: readonly string[];
};
/** Why a YouTube title cannot publish, or null when it is a real viewer title. */
declare function youtubeTitleBlocked(title: string, context?: YoutubeTitleContext): string | null;
/** Chapter lines for a non-Short of at least 60 seconds. Null when the video is not eligible. */
declare function youtubeChapterLines(script: string, durationSeconds: number): string[] | null;
type YoutubeSeoDraftInput = {
    title?: string;
    caption?: string;
    topic?: string;
    brief?: string;
    hashtags?: readonly string[];
    format?: string;
    durationSeconds?: number;
    brandUrl: string;
    voiceover?: string;
    categoryId?: string;
    /** Titles already used in this workspace queue. The draft picks another. */
    avoidTitles?: readonly string[];
    /** PLAT-934: the writer's hook (ai_meta.post.hook). The title and the description open from it. */
    hook?: string;
    /** PLAT-969 #2: the post's researched keywords (primary first), the first tags. */
    keywords?: readonly string[];
    /**
     * Per-brand (kit) link and CTA lines (RCG #250: its link / disclosure rules differ). Default: the
     * brand URL on its own line and "Get the details at <url>". `false` = no line; a string = that line.
     */
    linkLine?: string | false;
    ctaLine?: string | false;
};
/** PLAT-969 #2: what a long-form YouTube description needs (youtube.description-length). */
declare const YOUTUBE_DRAFT_MIN_WORDS = 200;
declare const YOUTUBE_DRAFT_TAGS: {
    readonly min: 10;
    readonly max: 15;
};
/**
 * PLAT-969 #2: 10 to 15 YouTube tags from the post's own words: its researched keywords and
 * hashtags first, then the phrases and words its script and caption repeat most. Never a brand list.
 */
declare function youtubeTagsDraft(input: {
    keywords?: readonly string[];
    hashtags?: readonly string[];
    text: string;
    brand?: string;
}): string[];
/**
 * PLAT-934: the canned opening lines the YouTube draft used to paste over the writer's hook (the
 * regex viewer offers, the per-brand fallbacks and the last-resort walkthrough lines). None of them
 * is written any more; preflight text.canned-hook fails a caption or description that opens with one.
 */
declare const KNOWN_FILLER_HOOKS: readonly string[];
/** The known filler hook a line equals or starts with, or ''. */
declare function knownFillerHookIn(line: string): string;
/**
 * SEO for a Staff YouTube draft: Science & Technology unless set, a title from the writer's hook or
 * voiceover, and a description that keeps the writer's first two sentences. Chapters stay when the
 * video already has them. PLAT-934: no canned hook is ever pasted in; when no title can be taken from
 * the writer's words, the title is empty and `problem: 'needs_title'` says why, so the post holds.
 */
declare function draftYoutubeSeo(input: YoutubeSeoDraftInput): {
    title: string;
    description: string;
    categoryId: string;
    /** PLAT-969 #2: long-form only, 10 to 15 tags (store them as ai_meta.youtubeTags). */
    tags?: string[];
    problem?: 'needs_title';
    reason?: string;
};
/** Tags, category, and thumbnail stored on a Staff draft (aiMeta.post / coverUrl). */
declare function youtubeSeoFromAiMeta(aiMeta: Record<string, unknown> | null | undefined): {
    tags?: string[];
    categoryId?: string;
    thumbnailUrl?: string;
};
/** Problems that block publishing. Empty means the post is valid for its channel. */
declare function validateSocialPost(post: SocialPost): string[];
/** Demo and fixture workspaces never publish and never spend paid APIs. */
declare const DEMO_SOCIAL_WORKSPACES: readonly ["fieldlane", "cedar-grove", "riverside", "northline"];
/**
 * Workspaces the scheduled publisher skips by default (createSocialStore demoWorkspaces).
 * Riverside and northline are banned demo brands and never publish. Fieldlane and Cedar Grove
 * are tenant demos: they publish due posts through their own connected profiles (PLAT-490).
 * DEMO_SOCIAL_WORKSPACES above is still the Staff demo list; it is not the publisher's list.
 */
declare const UNPUBLISHED_SOCIAL_WORKSPACES: readonly string[];
declare function isDemoSocialWorkspace(workspaceId: string | null | undefined): boolean;
declare const SOCIAL_MAX_ATTEMPTS = 3;
/** Minutes until the next attempt, or null when the post should stay failed. `attempts` counts this one. */
declare function socialRetryDelayMinutes(attempts: number, retryable: boolean): number | null;
/** Deep link with UTM tags so social clicks land on a specific offer and attribute to the channel. */
declare function withSocialUtm(url: string, opts: {
    channel: SocialChannel;
    campaign: string;
    content?: string;
}): string;

/**
 * PLAT-563: pre-publish checks. The same policy checks publishSocialPost runs (validateSocialPost)
 * run earlier, at Write / Fill, at Approve, and again just before the scheduled send. A flagged
 * post is never sent: it is held for an operator fix with a clear reason, then approved again.
 *
 * Every desk (platform, Business Rocket, Pavilion, AuraFlux) gets this from the package:
 * - runDueSocialPosts checks before it resolves credentials and hands a flagged post to
 *   store.markFailed with `failure.hold` set (no adapter call, no retry);
 * - the package desk store (createSocialStore) turns that into a hold (draft, approval cleared,
 *   ai_meta.prePublishHold) instead of a failure, and refuses Approve on a flagged post.
 */

/** The part of a post an operator edits to clear a flag. */
type SocialFixField = 'title' | 'caption' | 'link' | 'media' | 'thumbnail' | 'format' | 'visibility' | 'channel';
type SocialPrePublishFlag = {
    field: SocialFixField;
    message: string;
};
/**
 * - draft: Write and Fill. Copy only (title, caption, link, format, visibility); media is attached later.
 * - approve: same as draft. Media is checked at Approve by approveCreativeProblems (and each desk's own media gate).
 * - publish: everything validateSocialPost checks, media included.
 */
type SocialCheckStage = 'draft' | 'approve' | 'publish';
/** Stored on the row (ai_meta.prePublishHold) while a post waits for an operator fix. */
type SocialPrePublishHold = {
    reason: string;
    flags: SocialPrePublishFlag[];
    stage: SocialCheckStage;
    at: string;
};
type SocialPrePublishResult = {
    ok: boolean;
    flags: SocialPrePublishFlag[];
    /** "Held: ..." text for the queue card and notification. Empty when ok. */
    reason: string;
};
/** Which field fixes a validateSocialPost message. Unknown messages are caption problems. */
declare function socialFixFieldFor(message: string): SocialFixField;
/** Plain hold reason with the fix to make, e.g. "Held: YouTube title is over 70 characters (84). Shorten the title." */
declare function socialHoldReason(flags: readonly SocialPrePublishFlag[], post?: Pick<SocialPost, 'title'>): string;
/**
 * Pre-publish check for one post. Runs validateSocialPost (the publish gate) and maps each problem
 * to the field an operator fixes. A flagged post must not be sent.
 */
declare function prePublishCheck(post: SocialPost, opts?: {
    stage?: SocialCheckStage;
}): SocialPrePublishResult;
/** The hold record stored on a row. */
declare function socialPrePublishHold(result: SocialPrePublishResult, stage: SocialCheckStage, at?: Date): SocialPrePublishHold;
/** Read a stored hold (ai_meta.prePublishHold), or null. */
declare function readSocialPrePublishHold(aiMeta: Record<string, unknown> | null | undefined): SocialPrePublishHold | null;
/** Character count for a YouTube title field: our 70 cap, not YouTube's 100. */
declare function youtubeTitleCount(title: string): {
    length: number;
    max: number;
    over: boolean;
    label: string;
};
/**
 * Desks with no title column (Rob Referrals) use the first non-empty caption line as the YouTube
 * title. Returns that line trimmed, never cut to a length.
 */
declare function captionTitleLine(caption: string): string;
/**
 * Replace the first non-empty caption line (the YouTube title on caption-title desks) and keep the
 * rest of the caption exactly as it is. An empty caption becomes just the title.
 */
declare function withCaptionTitleLine(caption: string, title: string): string;
/** YouTube's own hard limit, for desks that cut a caption line into a title. */
declare const YOUTUBE_PLATFORM_TITLE_MAX: number;
/**
 * Write / Fill / Approve check for desks whose YouTube title is the first caption line (Rob
 * Referrals). Same rules as the publish gate (youtubeTitleBlocked, 70 max), worded for that field.
 * Null when the line is a valid title.
 */
declare function youtubeCaptionTitleProblem(caption: string, context?: YoutubeTitleContext): string | null;

/**
 * PLAT-927 D6: the ONE send entry point every brand send path calls (Buffer hand-off, publish tick,
 * past-due catch-up, Publish now, a held-post repair). It replaces each brand's own gateBeforeSend /
 * holdIfPreflightFails / repairHeldPost logic (AuraFlux send_gate.js accepted "passed OR overridden"
 * with no hard gate and re-approved repairs as grok-bot: how spo_mpDTEqZ3vV7B went out).
 *
 * Rob's flow, in code:
 *   1. The hard gate (socialPublishGateVerified) on the exact version: media bytes re-fetched and
 *      matched, approval for this version, every required result passed (preflight 100%, and the
 *      Gemini final QA where the package requires it). Pass -> send.
 *   2. Blocked -> automatic fixes within the post's budget of SOCIAL_AUTO_FIX_MAX = 3 (ai_meta.autoFix,
 *      the same counter AF's MAX_SEND_HOLDS = 3 used). A brand repair (AF re-render) counts as one.
 *      After each fix: preflight again; only a 100% pass is re-approved ('system:auto-repair'), and
 *      the gate runs again on the NEW version (so the repaired post still needs 100% + QA).
 *   3. Still blocked -> held to Drafts and Staff is alerted (Slack and/or board card) with the
 *      failing check. Never sent. An alert that cannot be delivered throws.
 * An owner override never passes here (PLAT-876 S3 QA, Rob 12/7: no overrides).
 */

/** Rob's budget of automatic fixes per post (fix ladder retries, Gemini QA fixes, send repairs). */
declare const SOCIAL_AUTO_FIX_MAX = 3;
declare function socialAutoFixCount(aiMeta: Record<string, unknown> | null | undefined): number;
type SocialSendGateDeps = {
    /** The stored post as it is now (with ai_meta). null = gone. */
    load(): Promise<(SocialPreflightPost & {
        status?: string;
    }) | null>;
    /**
     * The brand's stored preflight run (createSocialStore().runSocialPreflight): records the result
     * and content hashes for the version it judged. `maxRetries` is what is left of the budget.
     */
    runPreflight?(o: {
        stage: 'approve';
        retry: boolean;
        maxRetries: number;
    }): Promise<{
        record: {
            status: string;
            attempts?: unknown[];
        };
        deferred?: boolean;
    } | null>;
    /** Optional brand repair (AF re-render of a held post). Counts as one of the 3. true = it changed the post. */
    repair?(post: SocialPreflightPost, attempt: number): Promise<boolean>;
    /** Approve the repaired version (the store's Approve: 100% preflight, and QA where required). */
    approve?(by: string): Promise<boolean>;
    /** Save the budget used (ai_meta.autoFix.count). */
    saveAutoFixCount?(count: number): Promise<void>;
    /** Back to Drafts, approval cleared, with the reason (never sent). Runs AFTER the alert. */
    hold(reason: string, block: SocialPublishBlock): Promise<void>;
    /**
     * Staff alert (Slack and/or board card) naming brand, channel, post and failing check. Filed FIRST,
     * before the hold (a held post always has its card). Must deliver or throw; the post is held either way.
     */
    alert(info: {
        postId: string;
        channel: string;
        check: string;
        reason: string;
        attempts: number;
    }, block: SocialPublishBlock): Promise<void>;
    /** The gate's clock (scheduler runs). */
    now?: () => Date;
    /**
     * PLAT-927 QA I2: epoch ms (the cron's deadline). No fix step starts after it; a fix step that ran
     * out of time returns `deferred`. Either way the post is left for the next run: not held, not
     * alerted, and no fix spent.
     */
    deadlineAt?: number;
    /** Extra required results (PR 2 sets 'gemini-qa' by default in the package). */
    requiredResults?: readonly string[];
    brand?: SocialPreflightBrand;
    mediaFetch?: SocialMediaFetch;
    /** The exact Buffer payload, when the send is a Buffer hand-off. */
    send?: (post: SocialPreflightPost) => SocialGateSend;
};
type SocialSendGateResult = {
    ok: true;
    pass: SocialPublishPass;
    repaired: number;
    post: SocialPreflightPost;
} | {
    ok: false;
    held: true;
    check: string;
    reason: string;
    attempts: number;
}
/** Out of time (deadlineAt): left as it is for the next run. */
 | {
    ok: false;
    held: false;
    deferred: true;
    reason: string; /** PLAT-876: SOCIAL_PUBLISH_PAUSED is set. */
    publishPaused?: true;
};
/** The shared send gate. Never sends anything itself; the caller sends only on ok, with `pass`. */
declare function gateBeforeSocialSend(deps: SocialSendGateDeps): Promise<SocialSendGateResult>;

/**
 * PLAT-638: brand fit. A post must not name or target another fleet brand. On 11/30 the Business
 * Rocket LinkedIn page posted "Your class rosters are a mess, and it's costing you." (Pavilion PTO
 * copy). This is deterministic: each fleet brand has its names and a short list of distinctive
 * audience terms, and a post fails when it uses another brand's name or term that its own brand
 * does not also use. No LLM call.
 *
 * Terms are matched whole-word and case-insensitively. Keep the lists short and distinctive: a term
 * that a second brand could say in its own voice does not belong here (that brand can also list it
 * in its own `ownTerms`, which always wins).
 */
type FleetBrandFit = {
    label: string;
    /** Brand names and domains. Never in another brand's post. */
    names: readonly string[];
    /** Distinctive audience and product terms (who the brand sells to, and its jargon). */
    terms: readonly string[];
};
/** The fleet brands whose copy must not cross over. Keys are the SocialPreflightBrand.brandKey values. */
declare const FLEET_BRAND_FIT: Readonly<Record<string, FleetBrandFit>>;
/** Workspace id or alias to a fleet brand key ('br' is Business Rocket's short id). */
declare function fleetBrandKeyOf(id: string | null | undefined): string | null;
type BrandFitRules = {
    /** This post's brand (a FLEET_BRAND_FIT key). Unknown or empty: the check is off. */
    brandKey?: string | null;
    /** Terms this brand uses too, so they never count against it. */
    ownTerms?: readonly string[];
    /** More brands (for example a client's competitors) whose names must not appear. */
    otherBrands?: ReadonlyArray<{
        brand: string;
        terms: readonly string[];
    }>;
};
type BrandFitHit = {
    brand: string;
    term: string;
    excerpt: string;
};
/** Every other-brand name or term in the text (one hit per term). [] when it fits or the check is off. */
declare function findOffBrandTerms(text: string, rules: BrandFitRules): BrandFitHit[];
/** Drop every sentence (or line) that uses another brand's name or term. */
declare function dropOffBrandSentences(text: string, rules: BrandFitRules): string;

/** How late a due post may still send normally (see the file comment for why 30). */
declare const SOCIAL_PAST_DUE_GRACE_MINUTES = 30;
declare const SOCIAL_PAST_DUE_GRACE_MS: number;
/** The reason logged on every move. */
declare const SOCIAL_PAST_DUE_REASON = "past due at resume";
/** Channels this rule moves. TikTok and Google Business go through the Buffer catch-up instead. */
declare const SOCIAL_PAST_DUE_CHANNELS: readonly ["facebook", "instagram", "linkedin", "youtube"];
/** Channels the Buffer catch-up (planPastDueCatchUp) owns. Never moved here. */
declare const SOCIAL_PAST_DUE_CATCH_UP_CHANNELS: readonly ["tiktok", "google_business"];
/** How far ahead an open day is looked for (nextFreeDay's search). */
declare const SOCIAL_PAST_DUE_HORIZON_DAYS = 60;
/** True for the channels this rule moves (Facebook, Instagram, LinkedIn, YouTube). */
declare function socialPastDueChannel(channel: string): boolean;
/**
 * True when a due post is later than the grace window: it must not be sent in this run. A time that
 * cannot be read is not judged here (the stores only list rows with a time).
 */
declare function socialPostPastDue(scheduledAt: string | Date | null | undefined, now?: number | Date, graceMs?: number): boolean;
/** One move, as logged on the post (ai_meta / verify `pastDueReslots`). */
type SocialPastDueLogEntry = {
    at: string;
    from: string;
    to: string;
    reason: string;
};
type SocialPastDuePost = {
    id: string;
    /** The brand / account scope the one-per-day rule counts in (a platform row passes owner + account). */
    workspaceId: string;
    channel: string;
    scheduledAt: string;
    /** The brand's time zone for the calendar day (default America/New_York). */
    timeZone?: string;
    /** Set when Buffer already holds the post: Buffer owns its time, so it is never moved here. */
    bufferPostId?: string;
};
/** Rows that hold a day: scheduled, publishing and published posts on the same scope (the post's own row is ignored). */
type SocialPastDueSibling = SocialPreflightSibling & {
    workspaceId: string;
};
type SocialPastDueDecision = {
    id: string;
    action: 'reslot';
    from: string;
    to: string;
    reason: typeof SOCIAL_PAST_DUE_REASON;
}
/** No open day within the horizon: hold it (never sent) and file one card with this reason. */
 | {
    id: string;
    action: 'hold';
    from: string;
    reason: string;
}
/** Not this rule's post (TikTok / GBP, already on Buffer, or not past due). */
 | {
    id: string;
    action: 'skip';
    reason: string;
};
/**
 * The open slot for one past-due post: whole days forward from its own time (so it keeps its time of
 * day) to the first day at least the grace window ahead of now with no post on its channel (the shared
 * one-per-channel-per-day rule, nextFreeDay). Null when no day is open within the horizon.
 */
declare function socialPastDueSlot(post: Pick<SocialPastDuePost, 'id' | 'channel' | 'scheduledAt'>, siblings: readonly SocialPreflightSibling[], now?: number | Date, timeZone?: string): string | null;
/**
 * Plan the moves for past-due posts. Oldest first across every channel, so each channel's posts take
 * successive open days in their original order; each move takes its day before the next post looks.
 */
declare function planPastDueReslots(opts: {
    posts: readonly SocialPastDuePost[];
    siblings: readonly SocialPastDueSibling[];
    now?: number | Date;
    graceMs?: number;
}): SocialPastDueDecision[];
/** The log entry a store appends to the post for one move. */
declare function socialPastDueLogEntry(d: {
    from: string;
    to: string;
}, at?: number | Date): SocialPastDueLogEntry;
/** What a store's past-due pass did (runDueSocialPosts reports it). */
type SocialPastDueRun = {
    reslotted: Array<{
        id: string;
        from: string;
        to: string;
    }>;
    held: Array<{
        id: string;
        reason: string;
    }>;
};

type SocialAdapterMap = Partial<Record<SocialChannel, SocialAdapter>>;
declare const DEFAULT_SOCIAL_ADAPTERS: SocialAdapterMap;
type SocialRunOptions = SocialContext & {
    adapters?: SocialAdapterMap;
    /** Media probe for the creative validator (HEAD / ranged GET). Defaults to global fetch. */
    probeFetch?: typeof fetch;
    /** Set false only in tests that stub adapters with fake media URLs. */
    creativeCheck?: boolean;
    /**
     * PLAT-638: the brand-fit rules for a due post (its fleet brand). A post whose copy names or
     * targets another brand is held before it is sent. Omit for no check (RCG).
     */
    brandFit?: (post: DueSocialPost) => BrandFitRules | null | undefined;
    /**
     * PLAT-643: the publish-time media check (media.public-path at the publish stage, with a fresh
     * status read; see socialMediaPublishCheck in @hskrg/social/server). Return the hold reason, or
     * null to send. Runs after the claim (which may already have moved the render to the approved
     * path) and before credentials. A held post is never sent. Omit for no check. A check that
     * throws does not hold (the platform's own download decides).
     */
    mediaCheck?: (post: DueSocialPost) => Promise<string | null>;
    /** PLAT-927: extra results the publish gate must see passed on the current version (PR 2: Gemini final QA). */
    requiredResults?: readonly string[];
    /** PLAT-927 D3: fetch for the send-time content check (default global fetch). Tests pass a mock. */
    mediaFetch?: SocialMediaFetch;
    /** PLAT-927 D7: Staff alert for each held post (Slack / board card) when the store does not alert itself. */
    onHeld?: (info: {
        id: string;
        reason: string;
        check?: string;
    }) => Promise<void>;
    /**
     * PLAT-927 QA E4: the brand's fix step for the shared send gate (gateBeforeSocialSend), so a due post
     * that fails the gate gets the same up-to-3 automatic fixes as every other path before it is held.
     * Omit = no fix step (the gate's verdict stands); the alert and the hold still go through the gate.
     */
    sendGateFix?: (post: SocialPost & {
        id: string;
    }) => Partial<Pick<SocialSendGateDeps, 'load' | 'runPreflight' | 'repair' | 'approve' | 'saveAutoFixCount' | 'brand'>>;
    /** Internal: runDueSocialPosts hands its own verified pass on, so the media is not fetched twice. */
    verifiedPass?: SocialPublishPass;
};
/** Validate, dispatch to the channel adapter, and normalize any failure to a SocialPublishError. */
declare function publishSocialPost(post: SocialPost, creds: SocialCredentials, opts?: SocialRunOptions): Promise<SocialPublishResult>;
declare function removeSocialPost(channel: SocialChannel, externalId: string, creds: SocialCredentials, opts?: SocialRunOptions): Promise<void>;
type DueSocialPost = SocialPost & {
    id: string;
    /** Attempts including the one about to run. */
    attempts: number;
    /**
     * PLAT-876 (Rob 12/9): the post's scheduled time. With it, a claimed Facebook / Instagram / LinkedIn /
     * YouTube post later than the grace window is never sent in this run (released for its new slot).
     */
    scheduledAt?: string;
};
type SocialFailure = {
    message: string;
    code: SocialErrorCode;
    retryInMinutes: number | null;
    externalId?: string;
    /**
     * PLAT-563: set when the pre-publish check flagged the post before anything was sent. Hold the
     * row for an operator fix (approval cleared) instead of failing it. retryInMinutes is null.
     * A store that ignores this field fails the row with the hold reason, as before.
     */
    hold?: SocialPrePublishHold;
    /**
     * PLAT-638: the platform took the call but gave no post id or live link. The row is failed as
     * Not verified (code 'unverified', never Published, never retried: a resend could post twice).
     */
    unverified?: boolean;
    /** PLAT-927: set when the publish gate blocked the post (the failing check and the version hash). */
    gateBlock?: SocialPublishBlock;
};
interface SocialSchedulerStore {
    claimDue(limit: number): Promise<DueSocialPost[]>;
    /** Null when the account is not connected. */
    resolveCredentials(post: DueSocialPost): Promise<SocialCredentials | null>;
    markPublished(id: string, result: SocialPublishResult): Promise<void>;
    markFailed(id: string, failure: SocialFailure): Promise<void>;
    /**
     * PLAT-501: put a claimed post back to scheduled because the run hit its time budget before
     * sending it. Optional; without it the post stays claimed until the stale-publishing sweep.
     */
    release?(id: string): Promise<void>;
    /**
     * PLAT-927 D7: true when markFailed({ hold }) already alerts Staff (createSocialStore's
     * markSocialPostFailed does: Slack via onPublishHeld and/or the board card). A host that sets
     * neither this nor runDueSocialPosts' onHeld fails the run loudly when a post is held.
     */
    heldAlerts?: boolean;
    /**
     * PLAT-876 (Rob 12/9): move past-due posts (later than SOCIAL_PAST_DUE_GRACE_MS) to their channel's
     * next open slot (planPastDueReslots), or hold them with one card when no slot is open. Runs before
     * the claim on every tick, also while SOCIAL_PUBLISH_PAUSED is set (it sends nothing and never calls
     * Buffer). The store's claim must leave past-due rows out as well (createSocialStore's does).
     */
    reslotPastDue?(o: {
        now: Date;
        graceMs: number;
    }): Promise<SocialPastDueRun>;
}
type SocialRunSummary = {
    /** PLAT-960: SOCIAL_PRODUCTION_ENABLED is not true; nothing was claimed or sent. */
    paused?: boolean;
    /** PLAT-876: SOCIAL_PUBLISH_PAUSED is not "false"; nothing was claimed or sent. */
    publishPaused?: boolean;
    claimed: number;
    published: string[];
    failed: Array<{
        id: string;
        code: SocialErrorCode;
        error: string;
        retryInMinutes: number | null;
    }>;
    /** Claimed but not sent because the run's time budget ran out; released back to scheduled. */
    released?: string[];
    /** PLAT-563: flagged by the pre-publish check, never sent, held for an operator fix. */
    held?: Array<{
        id: string;
        reason: string;
    }>;
    /** PLAT-638: sent, but no platform post id or link came back. Failed as Not verified, never Published. */
    unverified?: Array<{
        id: string;
        reason: string;
    }>;
    /** PLAT-609: published, with a warning on the result (for example no custom YouTube thumbnail). */
    warnings?: Array<{
        id: string;
        warning: string;
    }>;
    /**
     * PLAT-876 (Rob 12/9): past-due posts moved to their next open slot or held (store.reslotPastDue), and
     * any claimed post still past due that was released unsent (`notSent`). None of them was sent.
     */
    pastDue?: SocialPastDueRun & {
        notSent?: string[];
        error?: string;
    };
};
/** PLAT-638: the hold reason when a due post's copy belongs to another brand, or null. */
declare function brandFitHoldReason(post: Pick<SocialPost, 'caption' | 'title'>, rules: BrandFitRules | null | undefined): string | null;
/**
 * Default time budget for one scheduler run (PLAT-501). A run that sends several videos can take
 * minutes; Vercel stops a 300s function mid-send, which strands claimed rows in publishing. After
 * the budget, unsent posts are released for the next run instead.
 */
declare const SOCIAL_RUN_BUDGET_MS = 180000;
/** The one scheduler loop: claim due posts, publish each, and record the outcome with the retry policy. */
declare function runDueSocialPosts(store: SocialSchedulerStore, opts?: SocialRunOptions & {
    limit?: number;
    budgetMs?: number;
    now?: () => number;
    deadlineAt?: number;
}): Promise<SocialRunSummary>;

/**
 * Desk activity log (PLAT-502). One append-only event shape that every Staff desk writes for
 * every action, automated or manual: Fill, draft, approve, schedule, publish attempt, platform
 * response, retry, failure, blog publish, SEO change, outbound send or draft, gallery capture,
 * the post-publish verifier, rollback and republish. Each brand stores events in its own table
 * (deskLogSchemaSql); the Admin desk reads them back. Pure, no I/O.
 *
 * Nothing secret is ever stored: every free-text field and the meta object go through
 * redactDeskSecrets before they are written.
 */
/** `connections` (PLAT-527): the Admin desk Connections log (reconnect reminders, scoped revokes). */
declare const DESK_LOG_DESKS: readonly ["social", "blog", "seo", "outbound", "gallery", "fill", "referrals", "admin", "connections"];
type DeskLogDesk = (typeof DESK_LOG_DESKS)[number];
declare const DESK_LOG_ACTIONS: readonly ["fill", "fill_skip", "draft", "approve", "schedule", "publish_attempt", "platform_response", "retry", "failure", "blog_publish", "seo_change", "outbound_send", "outbound_draft", "gallery_capture", "verify", "rollback", "republish", "resolve", "note", "reminder", "disconnect"];
type DeskLogAction = (typeof DESK_LOG_ACTIONS)[number];
/**
 * ok: the action worked (for a publish, the platform accepted it; it is not Verified yet).
 * verified: the verifier found it live with a permalink and matching media and caption.
 * unverified: Staff says published but the platform has no live post (or no permalink).
 * mismatch: live, but the media or caption differs from what was approved.
 * failed / skipped: an error, or a skip with its reason (never silent).
 * info: a neutral step (approve, schedule, resolve).
 */
declare const DESK_LOG_OUTCOMES: readonly ["ok", "verified", "unverified", "mismatch", "failed", "skipped", "info"];
type DeskLogOutcome = (typeof DESK_LOG_OUTCOMES)[number];
/** Outcomes that open a discrepancy and a Staff notification until resolved or superseded. */
declare const DESK_LOG_PROBLEM_OUTCOMES: readonly DeskLogOutcome[];
type DeskLogEvent = {
    id: string;
    at: string;
    /** Staff email, or "system:<job>" for automated work. */
    actor: string;
    /** Brand label (Business Rocket, Pavilion, AuraFlux, Rob Referrals, a tenant name). */
    brand: string;
    /** Workspace / owner scope the object belongs to. */
    workspaceId: string;
    desk: DeskLogDesk;
    action: DeskLogAction;
    outcome: DeskLogOutcome;
    /** The post, blog, SEO page, outbound send or capture id this event is about. */
    objectId: string;
    channel: string;
    /** One-line summary of what was asked (no secrets). */
    request: string;
    /** HTTP or platform status code when there was one, else null. */
    responseCode: number | null;
    platformPostId: string;
    platformUrl: string;
    error: string;
    /** Small structured detail (reason codes, observed media, attempt numbers). Redacted. */
    meta: Record<string, unknown>;
    /** The event this one resolves or follows up on (resolve, rollback, republish). */
    refEventId: string;
};
type DeskLogInput = Partial<Omit<DeskLogEvent, 'id' | 'at'>> & Pick<DeskLogEvent, 'desk' | 'action' | 'outcome' | 'objectId'> & {
    id?: string;
    at?: string;
};
/**
 * Removes anything that looks like a credential: bearer and basic auth, access_token / key / secret
 * query params and JSON fields, Meta (EAA...), Google (ya29.), OpenAI/Stripe style keys, JWTs and
 * long opaque hex/base64 strings. Platform ids (numeric or short) are kept.
 */
declare function redactDeskSecrets(text: string): string;
/** Deep copy of meta with secret-looking keys dropped and every string redacted. */
declare function redactDeskMeta(meta: unknown, depth?: number): Record<string, unknown>;
/** Normalizes and redacts one event. Throws only on a missing object id. */
declare function buildDeskEvent(input: DeskLogInput, now?: Date): DeskLogEvent;
/** Table DDL for one brand's desk log. Append-only: the app never updates or deletes rows. */
declare function deskLogSchemaSql(table?: string): string;
/** Short label for a desk log line, e.g. "Instagram publish: mismatch". */
declare function deskEventLabel(e: Pick<DeskLogEvent, 'desk' | 'action' | 'outcome' | 'channel'>): string;
/**
 * The plain steps a desk action goes through (PLAT-502 slice 3). Brands log blog, SEO, outbound
 * and gallery work with deskStep instead of picking action and outcome by hand.
 */
declare const DESK_STEPS: readonly ["drafted", "approved", "scheduled", "published", "sent", "failed", "skipped"];
type DeskStep = (typeof DESK_STEPS)[number];
type DeskStepInput = Omit<DeskLogInput, 'desk' | 'action' | 'outcome'> & {
    /**
     * For failed / skipped: which step it was (defaults to the desk's publish/send step). A failed
     * draft is { step: 'failed', of: 'drafted' }, so the next good draft clears it.
     */
    of?: Exclude<DeskStep, 'failed' | 'skipped'>;
    /** Why it failed or was skipped. Required for both: no silent skip. */
    reason?: string;
};
/**
 * One desk step as a desk log input. drafted / published / sent are "ok"; approved / scheduled
 * are "info"; failed and skipped are problems that open a discrepancy (and a Staff notification
 * through deskDiscrepancyNotifications, under the PLAT-492 mutes) until a later success of the
 * same step or a resolve. A failed or skipped step with no reason gets "No reason given" so the
 * log never hides it.
 */
declare function deskStep(desk: DeskLogDesk, step: DeskStep, input: DeskStepInput): DeskLogInput;
type DeskDiscrepancy = {
    /** The problem event the item is built from (latest one for the object). */
    event: DeskLogEvent;
    /** How many problem events this object has had (rollbacks, retries). */
    attempts: number;
    kind: 'unverified' | 'mismatch' | 'failed' | 'skipped';
};
/**
 * The open discrepancy queue: for each (workspace, object), the latest event decides. A problem
 * outcome (unverified, mismatch, failed, skipped) is open until a later verified/ok event or a
 * resolve event for that object. Newest first.
 */
declare function openDeskDiscrepancies(events: readonly DeskLogEvent[]): DeskDiscrepancy[];
type DeskDailyCount = {
    day: string;
    total: number;
} & Record<DeskLogOutcome, number>;
/** Counts per New York day (newest first) and outcome, for the Admin desk header. */
declare function deskDailyCounts(events: readonly DeskLogEvent[], timeZone?: string): DeskDailyCount[];
type DeskLogFilter = {
    workspaceId?: string;
    brand?: string;
    desk?: string;
    outcome?: string;
    objectId?: string;
    q?: string;
    sinceIso?: string;
};
/** In-memory filter with the same meaning as the store's list query. */
declare function filterDeskEvents(events: readonly DeskLogEvent[], f: DeskLogFilter): DeskLogEvent[];
/**
 * PLAT-827: Gallery capture health over a window, for the fleet report and a Staff row. Every
 * `gallery_capture` event counts: ok/verified is a success, failed/skipped is a failure. Three or more
 * failures with no success in the window is an alert (a gallery that never produces anything).
 */
declare function galleryCaptureHealth(events: readonly Pick<DeskLogEvent, 'action' | 'outcome' | 'at'>[], now: number, windowMs?: number): {
    successes: number;
    failures: number;
    total: number;
    successRate: number | null;
    alert: boolean;
};

type ConnectionDirectoryRow = {
    /** Brand label ("Business Rocket", "Rob Referrals"). */
    brand: string;
    workspaceId: string;
    network: string;
    /** Page / org / channel / profile name. */
    accountLabel: string;
    /** Meta Page id, LinkedIn urn, YouTube channel id. Public ids only. */
    accountRef: string;
    /** Row app_key label (linkedin_main, google_youtube, meta_br_smm, ...). */
    appKey: string;
    /** Env var NAME of the client id for that app (LINKEDIN_CLIENT_ID). Never the value. */
    clientKeyName: string;
    /** Google account email or LinkedIn member urn the grant belongs to. Never a token. */
    identity: string;
    /** Staff email that connected it, when the brand stores one. */
    connectedBy: string;
    /**
     * When a Staff connect last saved the row (the brand's connect stamp, meta.connectedAt).
     * PLAT-653: never updated_at. Every token-health check bumps updated_at, so the 7:00 AM ET
     * check of FCW read as "a new Facebook connect in FCW at 7:00 AM" and was named as the cause
     * of the QA Sandbox Page failure found by the same run. Null when no connect stamp exists.
     */
    connectedAt: string | null;
    status: string | null;
    health: string | null;
    /** last_ok_at: the last passing probe, refresh, connect or publish. */
    lastVerifiedAt: string | null;
    /** Real hard expiry. Null for refreshable Google/TikTok grants and never-expiring tokens. */
    expiresAt: string | null;
    /** Plain words for the expiry column ("Refreshes automatically", "Never expires", ...). */
    expiryNote: string;
    lastError: string | null;
    lastErrorAt: string | null;
    lastErrorHttp: number | null;
    /** Set by buildConnectionDirectory when this row is part of a grouped event. */
    eventId?: string;
    /**
     * PLAT-653: set by buildConnectionDirectory from the shared socialAccountUsability (the rule
     * the desks, Fill and publish use), so Admin and the desk never disagree.
     */
    usable?: boolean;
    state?: SocialAccountState;
    /** "Connected", "Needs reconnect", "Wrong Page", ... */
    statusText?: string;
};
type ConnectionInvalidationEvent = {
    id: string;
    network: string;
    clientKeyName: string;
    identity: string;
    /** First and last failure time in the group. */
    at: string;
    lastAt: string;
    brands: string[];
    rows: Array<{
        brand: string;
        workspaceId: string;
        accountLabel: string;
    }>;
    /** A fresh connect on the same app and login (another brand) just before the failures. */
    cause: {
        brand: string;
        workspaceId: string;
        accountLabel: string;
        at: string;
    } | null;
    text: string;
};
type ConnectionSourceStatus = {
    source: string;
    ok: boolean;
    rows: number;
    error?: string;
};
type ConnectionDirectory = {
    generatedAt: string;
    rows: ConnectionDirectoryRow[];
    events: ConnectionInvalidationEvent[];
    sources: ConnectionSourceStatus[];
};
/** Env NAME of the client id behind an app key (TikTok uses its client key name). */
declare function appClientKeyName(appKey: string | null | undefined): string;
/**
 * An identity cell: an email, a LinkedIn/Google urn or a short id. Anything that looks like a
 * token, or is long or has spaces, is dropped, so a token can never reach the view by mistake.
 */
declare function safeConnectionIdentity(raw: unknown): string;
/**
 * The expiry column. Google access tokens last an hour by design, so a refreshable Google grant
 * shows no date (PLAT-527: never a past-due Google access expiry). TikTok refreshes too.
 * LinkedIn without a refresh token and Meta with a debug_token date show the real date.
 */
declare function connectionExpiry(input: {
    network: string;
    expiresAt?: string | null;
    refreshable?: boolean;
    neverExpires?: boolean;
}): {
    expiresAt: string | null;
    expiryNote: string;
};
/** Clean one row from a brand (or from JSON). Unknown fields are dropped. */
declare function connectionDirectoryRow(input: Partial<Record<keyof ConnectionDirectoryRow, unknown>>): ConnectionDirectoryRow;
/** Rows from a brand endpoint's JSON (`{ rows: [...] }` or a bare array). */
declare function parseConnectionDirectoryRows(raw: unknown): ConnectionDirectoryRow[];
/** A row that needs Rob: revoked, or in error. A transient (degraded) check is not an invalidation. */
declare function connectionInvalidated(r: Pick<ConnectionDirectoryRow, 'status' | 'health'>): boolean;
/**
 * Fold invalidated rows that share a network, app and login, and failed within `windowMs` of
 * each other, into one event. When another row on that app and login (in a different
 * workspace) was connected shortly before, it is named as the likely cause.
 */
declare function connectionInvalidationEvents(rows: readonly ConnectionDirectoryRow[], opts?: {
    windowMs?: number;
}): ConnectionInvalidationEvent[];
/** Hide direct TikTok/GBP rows Buffer owns (they publish nothing; item 7). */
declare function withoutBufferOwnedConnections(rows: readonly ConnectionDirectoryRow[], opts?: {
    alwaysBuffer?: Iterable<string>;
}): ConnectionDirectoryRow[];
/** Sorted rows plus the grouped events. Rows inside an event carry its id. */
declare function buildConnectionDirectory(rows: readonly ConnectionDirectoryRow[], opts?: {
    sources?: ConnectionSourceStatus[];
    now?: number;
    windowMs?: number;
}): ConnectionDirectory;

/**
 * Buffer account model. Caps below are from Buffer's pricing page, API limits
 * guide, and channel-connection article, read 2026-11-22. Cutover defaults off.
 */
declare const BUFFER_FREE_CHANNEL_CAP = 3;
declare const BUFFER_FREE_QUEUE_CAP = 10;
declare const BUFFER_FREE_USER_CAP = 1;
declare const BUFFER_FREE_LIFETIME_PER_NETWORK = 8;
/** Limits guide: 600 requests per day on Free. Pricing page also says 1,000 per channel up to 3,000. The poll uses the tighter daily number. */
declare const BUFFER_FREE_DAILY_REQUESTS = 600;
declare const BUFFER_FREE_15_MIN_REQUESTS = 150;
declare const BUFFER_POLL_INTERVAL_MS: number;
declare const BUFFER_POLL_STATUSES: readonly ["scheduled", "sent", "error"];
declare const BUFFER_MAX_SEND_ATTEMPTS = 4;
declare const BUFFER_RETRY_BASE_MS: number;
type BufferOwner = 'businessrocket' | 'pavilion' | 'auraflux' | 'rcg';
/** facebook / instagram exist only on the RCG login (PLAT-612) and are mapped, not sending, for now. */
type BufferChannelKind = 'tiktok' | 'google_business' | 'facebook' | 'instagram';
type BufferHandoffState = 'pending_handoff' | 'queued' | 'published' | 'failed';
type BufferChannelSlot = {
    workspaceId: string;
    channel: BufferChannelKind;
    label: string;
    /**
     * PLAT-612: mapped on Buffer for status, but this channel still publishes on its native path.
     * The text says why; Buffer handoff refuses it and the channel is never "sending".
     */
    mappedOnly?: string;
};
type BufferAccountPlan = {
    owner: BufferOwner;
    login: string;
    channels: BufferChannelSlot[];
};
/**
 * Four Free logins. Business Rocket is at the 3-channel ceiling. PLAT-612 (Rob 11/30): RCG
 * (workspace rob-referrals) has its own Buffer login and no longer rides Pavilion's.
 */
declare const BUFFER_ACCOUNTS: BufferAccountPlan[];
/** The Staff workspace that owns (and may save) each login. RCG Staff runs as workspace rob-referrals. */
declare const BUFFER_OWNER_WORKSPACE: Record<BufferOwner, string>;
declare function isBufferChannelKind(value: unknown): value is BufferChannelKind;
declare function isBufferOwner(value: unknown): value is BufferOwner;
declare function bufferAccount(owner: BufferOwner): BufferAccountPlan;
/** Staff workspace ids and the short names already used in brand code. */
declare function normalizeBufferWorkspace(workspaceId: string): string;
declare function bufferCutoverKey(workspaceId: string, channel: string): string;
declare function bufferSlot(workspaceId: string, channel: string): BufferChannelSlot | null;
declare function bufferOwnerForWorkspace(workspaceId: string, channel: string): BufferOwner | null;
/** Brand Staff that owns the login. CFJC never manages it; RCG (rob-referrals) manages its own. */
declare function canManageBufferConnection(viewerWorkspace: string, owner: BufferOwner): boolean;
/**
 * CFJC sees only its own mapped channel on the Business Rocket login.
 * The owning brand sees every channel on its login.
 */
declare function visibleBufferChannels(owner: BufferOwner, viewerWorkspace: string): BufferChannelSlot[];
declare function assertBufferAccountsFitFree(): void;
type BufferCutoverFlags = Record<string, boolean>;
/** Missing flags are off. Native adapters and by-hand posting stay until a key is set true. */
declare function bufferCutoverOn(flags: BufferCutoverFlags | undefined, workspaceId: string, channel: string): boolean;
declare function bufferPollRequestsPerDay(logins?: number): number;
declare function bufferHandoffLabel(state: BufferHandoffState | undefined): string | null;
declare function bufferFleetCounts(states: Array<BufferHandoffState | undefined>): {
    pendingHandoff: number;
    queued: number;
    published: number;
    failed: number;
};
declare function bufferFleetReportLines(counts: {
    pendingHandoff: number;
    queued: number;
    published: number;
    failed: number;
}): string[];
declare function bufferRollback(): {
    steps: string[];
    cutover: BufferCutoverFlags;
};
declare function bufferConnectionSteps(): string[];
/**
 * PLAT-546 item 7: true when Buffer owns this workspace's channel (it is in a Buffer slot), so a
 * leftover direct TikTok or Google Business Profile row publishes nothing. Staff Accounts shows
 * only the Buffer connection for it, and the token-health cron skips the direct row (no probe, no
 * reconnect alert). `alwaysBuffer` lists channels a brand sends only through Buffer for every
 * workspace (Business Rocket BUFFER_ONLY_NETWORKS). Pure: no Buffer API call.
 */
declare function bufferOwnsChannel(workspaceId: string, channel: string, opts?: {
    alwaysBuffer?: Iterable<string>;
}): boolean;
/** Rows whose direct connection Buffer owns are dropped (token-health lists, Fleet, banners). */
declare function withoutBufferOwnedRows<T>(rows: readonly T[], keyOf: (row: T) => {
    workspaceId: string;
    channel: string;
}, opts?: {
    alwaysBuffer?: Iterable<string>;
}): T[];

type BufferQueuePost = {
    id: string;
    workspaceId: string;
    channel: BufferChannelKind;
    scheduledAt: string;
    approvedBy: string;
    qaPassed: boolean;
    handoff: BufferHandoffState;
    bufferPostId?: string;
    mediaUrl: string;
    mediaKind: 'image' | 'video';
    text: string;
    attempts: number;
    lastAttemptAt?: string;
    retryable: boolean;
    inFlight: boolean;
};
declare function bufferMediaProblem(post: Pick<BufferQueuePost, 'channel' | 'mediaUrl' | 'mediaKind'>): string | null;
declare function bufferRetryDelayMs(attempts: number): number;
/**
 * Approved posts only, soonest first, at most 10 waiting (queued) per channel.
 * A post that already has a Buffer id is never selected again.
 */
declare function selectBufferSends(posts: BufferQueuePost[], flags: BufferCutoverFlags, nowIso: string): BufferQueuePost[];
declare function claimBufferSend(post: BufferQueuePost): {
    ok: true;
    post: BufferQueuePost;
} | {
    ok: false;
    reason: 'duplicate' | 'in_flight';
};
declare function applyBufferCreateResult(post: BufferQueuePost, result: {
    ok: true;
    id: string;
} | {
    ok: false;
    error: string;
    retryable: boolean;
}, nowIso: string): BufferQueuePost;
/** Notify Me is a failed handoff. Buffer did not take the post for automatic publish. */
declare function classifyBufferRemote(remote: {
    status?: string;
    schedulingType?: string;
    error?: string;
}): {
    handoff: BufferHandoffState;
    error: string;
    notifyMe: boolean;
};
declare function applyBufferPollStatus(post: BufferQueuePost, remoteStatus: string): BufferQueuePost;
declare function applyBufferPollNodes(posts: BufferQueuePost[], nodes: Array<{
    id: string;
    status?: string;
}>): BufferQueuePost[];
type BufferCreateInput = {
    text: string;
    channelId: string;
    dueAt: string;
    asset: {
        image?: {
            url: string;
        };
        video?: {
            url: string;
        };
    };
    /**
     * Buffer PostTypeGoogleBusiness: event | offer | whats_new. PLAT-559: Instagram needs its type and
     * shouldShareToFeed (a Reel also shows on the grid); Facebook needs its type and annotations.
     */
    metadata?: {
        google: {
            type: 'whats_new';
        };
    } | {
        instagram: {
            type: 'post' | 'reel';
            shouldShareToFeed: true;
        };
    } | {
        facebook: {
            type: 'post' | 'reel';
            annotations: [];
        };
    };
};
declare function buildBufferCreateInput(post: BufferQueuePost, channelId: string, nowIso?: string): {
    ok: true;
    input: BufferCreateInput;
} | {
    ok: false;
    error: string;
};
/** What the BR pilot would send if those two flags were on. Does not call Buffer. */
declare function bufferPilotPreview(posts: BufferQueuePost[], nowIso: string): {
    tiktok: BufferQueuePost[];
    google_business: BufferQueuePost[];
    pastDueHeld: BufferQueuePost[];
};
declare function bufferQueueRoom(posts: BufferQueuePost[], workspaceId: string, channel: BufferChannelKind): number;
declare function bufferWorkspaceChannel(workspaceId: string, channel: string): string;

declare const BUFFER_API_URL = "https://api.buffer.com";
type BufferFetch = (url: string, init: {
    method: string;
    headers: Record<string, string>;
    body: string;
}) => Promise<{
    status: number;
    headers?: {
        get(name: string): string | null;
    };
    json(): Promise<unknown>;
    text(): Promise<string>;
}>;
declare function redactBufferSecret(text: string, secret: string): string;
declare function postGraphql(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    query: string;
    variables: Record<string, unknown>;
}): Promise<{
    ok: true;
    data: unknown;
} | {
    ok: false;
    error: string;
    retryable: boolean;
    retryAfterMs?: number;
    status: number;
}>;
/** PLAT-832: the GraphQL call the sync / reconcile module uses (delete, edit, list). Never logs the key. */
declare const bufferGraphql: typeof postGraphql;
declare function bufferListOrganizations(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
}): Promise<{
    ok: true;
    organizations: Array<{
        id: string;
        name: string;
    }>;
} | {
    ok: false;
    error: string;
}>;
declare function bufferListChannels(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    organizationId: string;
}): Promise<{
    ok: true;
    channels: Array<{
        id: string;
        name: string;
        displayName: string;
        service: string;
    }>;
} | {
    ok: false;
    error: string;
}>;
type BufferRemotePost = {
    id: string;
    status: string;
    schedulingType: string;
    error: string;
};
declare function bufferReadPost(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    organizationId: string;
    id: string;
}): Promise<{
    ok: true;
    post: BufferRemotePost;
} | {
    ok: false;
    error: string;
    retryable: boolean;
}>;
/**
 * PLAT-638: the live link of a post Buffer sent (its externalLink on the network). A separate query
 * so an API that does not know the field never breaks the status read: any error gives ''. A sent
 * post with no link is Not verified, never Published.
 */
declare function bufferReadPostLink(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    id: string;
}): Promise<string>;
declare function bufferCreatePost(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    input: BufferCreateInput;
    /**
     * PLAT-927: the publish gate's pass for exactly this payload (socialPublishGate with `send`).
     * Missing, or for other text / media, and nothing is sent.
     */
    pass: SocialPublishPass;
}): Promise<{
    ok: true;
    id: string;
} | {
    ok: false;
    error: string;
    retryable: boolean;
    retryAfterMs?: number; /** HTTP status when Buffer answered (429 = rate limited). */
    status?: number;
}>;
declare function bufferPollVariables(organizationId: string, channelIds: string[], status: (typeof BUFFER_POLL_STATUSES)[number]): {
    first: number;
    input: {
        organizationId: string;
        filter: {
            status: ("error" | "scheduled" | "sent")[];
            channelIds: string[];
        };
    };
};
declare function bufferPollPlan(connections: Array<{
    owner: BufferOwner;
    organizationId: string;
    channelIds: string[];
}>): {
    owner: BufferOwner;
    query: string;
    variables: ReturnType<typeof bufferPollVariables>;
}[];
declare function bufferPollNodes(payload: unknown): Array<{
    id: string;
    status?: string;
}>;
declare function bufferRequestHasSecret(body: string, secret: string): boolean;

/**
 * PLAT-638: Published needs a platform id. A post is shown as Published only when the publish
 * response (direct adapter, or Buffer's sent post) gave the platform's own post id or live URL.
 * Anything else (an empty id, a placeholder, a Buffer id with no live link, a row whose other
 * networks never went out) is "Not verified": it is failed, flagged through the preflight review
 * path (check publish.platform-id) and never counted as Published.
 *
 * 11/30 example: the Business Rocket YouTube Short "Live Job Tracking Customers Can Open" showed
 * Published in Staff with nothing on @businessrocket_ai.
 */
/** error_code / ai_meta marker for a post the platform never confirmed. */
declare const SOCIAL_UNVERIFIED_CODE = "unverified";
type PlatformPostProof = {
    ok: true;
    externalId: string;
    url: string;
} | {
    ok: false;
    reason: string;
};
/**
 * Is this publish result proof that the post is live? It needs the platform's own post id (not a
 * Buffer id, not a placeholder) or a live https URL on the platform.
 */
declare function platformPostProof(result: {
    externalId?: string | null;
    url?: string | null;
} | null | undefined): PlatformPostProof;
type RowPublishVerdict = {
    /** published: every network has proof. pending: some still waiting on a send. unverified: sent but no proof. */
    state: 'published' | 'pending' | 'unverified';
    /** Networks with no proof yet. */
    missing: string[];
    reason: string;
};
/**
 * Multi-network rows (Business Rocket: one post, several networks). The row is Published only when
 * every network has a platform id or live link. A Buffer "sent" counts for its network only with a
 * live link; it never makes the whole row Published while another network (YouTube) has no id.
 */
declare function socialRowPublishVerdict(input: {
    networks: readonly string[];
    /** Platform ids per network key (as the desk stores them). */
    externalPostIds?: Record<string, string | null | undefined> | null;
    /** Live links per network key (Buffer's sent post link, or a platform URL). */
    liveLinks?: Record<string, string | null | undefined> | null;
    /** Networks that are still waiting to be sent (scheduled with Buffer, not yet due). */
    waiting?: readonly string[];
}): RowPublishVerdict;
/** PLAT-636: a sent post with no live link this long after it went out is flagged (PLAT-616/618). */
declare const LIVE_LINK_GRACE_MINUTES = 30;
/**
 * PLAT-636: the live URL for a platform post id, for networks whose API gives an id but no link.
 * Facebook (page_post id), LinkedIn (share / ugcPost URN) and YouTube (video id) can be built from the
 * id. Instagram media ids, TikTok publish ids and Google Business names cannot (they need the
 * platform's own permalink), so they give ''. A Buffer id, a placeholder or a "manual" marker gives ''.
 * An id that is already a live https platform URL is returned as it is.
 */
declare function platformPostUrl(channel: string, externalId: string | null | undefined): string;
/** PLAT-636: the publish result with its live URL filled from the id when the API gave none. */
declare function withPlatformPostUrl<T extends {
    externalId?: string | null;
    url?: string | null;
}>(channel: string, result: T): T;
/** PLAT-636: the live link Staff shows for a stored post (saved link first, else built from the id). */
declare function storedLiveLink(channel: string, stored: {
    externalId?: string | null;
    externalUrl?: string | null;
}): string;
/** PLAT-636: no link this long after the post went out (or Buffer first said "sent")? */
declare function liveLinkOverdue(since: string | Date | null | undefined, now?: Date, graceMinutes?: number): boolean;
type BufferSentLinkState = {
    state: 'live';
    url: string;
}
/** Buffer says sent, no link yet: keep polling; firstSentAt is stored on the row. */
 | {
    state: 'waiting';
    firstSentAt: string;
}
/** Still no link LIVE_LINK_GRACE_MINUTES after Buffer first said sent: Not verified, flag it. */
 | {
    state: 'unverified';
    firstSentAt: string;
    reason: string;
};
/**
 * PLAT-636: what to do with a Buffer post that Buffer reports as sent. With a live link it is
 * Published with that link. Without one it stays on the poll list (Buffer can fill externalLink a
 * few minutes late) until LIVE_LINK_GRACE_MINUTES after it was first seen sent, then it is Not
 * verified and flagged through the publish.platform-id review.
 */
declare function bufferSentLinkState(opts: {
    link: string | null | undefined;
    firstSentAt?: string | null;
    now?: Date;
}): BufferSentLinkState;
/** PLAT-636 backfill: one stored post and the live URL the backfill would save for it. */
type LiveLinkBackfillRow = {
    id: string;
    channel: string;
    externalId: string;
    externalUrl: string;
    status: string;
    publishedAt?: string | null;
};
type LiveLinkBackfillPlan = {
    set: Array<{
        id: string;
        channel: string;
        url: string;
    }>;
    /** Published, no link, and the id cannot be turned into one (Instagram, TikTok, Buffer): the verifier or Buffer read must supply it. */
    needsLookup: Array<{
        id: string;
        channel: string;
        externalId: string;
    }>;
    alreadyLinked: number;
};
/** PLAT-636: dry-run plan for the 30-day backfill. Pure; the script applies `set` only with --apply. */
declare function planLiveLinkBackfill(rows: readonly LiveLinkBackfillRow[]): LiveLinkBackfillPlan;
/** One network of a post that is already out (or may be). */
type RepublishLiveCopy = {
    network: string;
    externalId: string;
    url: string;
};
type RepublishDuplicateGuard = {
    ok: boolean;
    /** Networks with a platform post id or live link already: never sent again. */
    live: RepublishLiveCopy[];
    /** Networks whose last upload started but whose result was never saved (may be live). */
    unknown: Array<{
        network: string;
        startedAt: string;
    }>;
    /** Networks Republish may send (no id, no link, no upload in doubt). */
    send: string[];
    /** Why Republish is refused ('' when ok). */
    reason: string;
};
/**
 * PLAT-636 (check publish.no-duplicate): may Republish now send this post again? 11/30: the BR
 * YouTube + TikTok Short "Live Job Tracking Customers Can Open" went live on YouTube, Staff lost the
 * id and failed the post, and a second Republish would have uploaded the Short twice.
 *
 * A network that already has a platform post id or a live link is live and is never sent again. A
 * network whose upload started (`inflight[network]`, stamped before the upload) but whose result
 * was never saved may be live too. Republish is refused when any network is in doubt, or when every
 * network is already live (there is nothing left to send). Keys may be desk keys ('meta' for
 * Facebook); they are matched to their network. Pure.
 */
declare function republishDuplicateGuard(input: {
    networks: readonly string[];
    externalPostIds?: Record<string, unknown> | null;
    liveLinks?: Record<string, unknown> | null;
    inflight?: Record<string, unknown> | null;
}): RepublishDuplicateGuard;

type BufferMutationResult = {
    ok: true;
} | {
    ok: false;
    error: string;
    retryable: boolean;
    gone?: boolean;
};
/** Delete one Buffer post. A post Buffer no longer has counts as deleted (gone: true). */
declare function bufferDeletePost(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    id: string;
}): Promise<BufferMutationResult & {
    gone?: boolean;
}>;
type BufferEditInput = {
    id: string;
    dueAt?: string;
    text?: string;
    asset?: {
        image?: {
            url: string;
        };
        video?: {
            url: string;
        };
    };
};
/** Edit one queued Buffer post (time, text, media). Keeps it an automatic, custom-scheduled post. */
declare function bufferEditPost(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    input: BufferEditInput;
    /** PLAT-927: a text or media edit puts new content in Buffer, so it needs a gate pass for that exact payload. */
    pass?: SocialPublishPass;
}): Promise<BufferMutationResult & {
    dueAt?: string;
}>;
type BufferListedPost = {
    id: string;
    /** Buffer PostStatus: draft | error | needs_approval | scheduled | sending | sent */
    status: string;
    dueAt: string;
    sentAt: string;
    channelId: string;
    externalLink: string;
    schedulingType: string;
    error: string;
};
declare const BUFFER_LIST_PAGE_SIZE = 50;
declare const BUFFER_LIST_MAX_PAGES = 6;
/**
 * Every post on these channels with these statuses (read only), newest due first. Pages until done
 * or maxPages; `truncated` says more were left (the reconcile then does not report "missing in
 * Buffer" from an incomplete list).
 */
declare function bufferListPosts(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    organizationId: string;
    channelIds: string[];
    statuses: string[];
    /** Only posts due at or after this time (ISO). */
    dueAfter?: string;
    maxPages?: number;
    pageSize?: number;
}): Promise<{
    ok: true;
    posts: BufferListedPost[];
    truncated: boolean;
    requests: number;
} | {
    ok: false;
    error: string;
    requests: number;
}>;
/** A post row as the sync needs it (any brand's table maps onto this). */
type BufferSyncRow = {
    id: string;
    /** The brand's status string (scheduled, publishing, published, partial, draft, cancelled, canceled, failed...). */
    status: string;
    scheduledAt: string;
    text: string;
    /** The Buffer post this row was handed to, if any (ai_meta.bufferPostId). */
    bufferPostId?: string;
    mediaUrl?: string;
    mediaKind?: 'image' | 'video';
};
/** Statuses under which Buffer should still send the post. */
declare const BUFFER_SENDING_STATUSES: readonly string[];
type BufferSyncPlan = {
    action: 'none';
    reason: string;
} | {
    action: 'withdraw';
    bufferPostId: string;
    reason: string;
} | {
    action: 'edit';
    bufferPostId: string;
    reason: string;
    dueAt?: string;
    text?: string;
    asset?: BufferEditInput['asset'];
};
/**
 * Pure. `before` is the row as it was, `after` the row now (null when the row was deleted).
 * - No Buffer id before, or the row was already published: nothing to do.
 * - Deleted, or no longer scheduled/publishing (cancelled, draft, failed, held): withdraw.
 * - Still scheduled with a new time, text or media: edit the Buffer post to match.
 */
declare function planBufferSync(before: BufferSyncRow | null, after: BufferSyncRow | null): BufferSyncPlan;
type BufferSyncOutcome = {
    outcome: 'none';
    reason: string;
} | {
    outcome: 'withdrawn';
    bufferPostId: string;
    reason: string;
    gone?: boolean;
} | {
    outcome: 'withdraw_failed';
    bufferPostId: string;
    reason: string;
    error: string;
} | {
    outcome: 'edited';
    bufferPostId: string;
    reason: string;
    dueAt?: string;
} | {
    outcome: 'edit_failed';
    bufferPostId: string;
    reason: string;
    error: string;
}
/** Buffer had already sent it: record it as published with this link (never cancelled). */
 | {
    outcome: 'already_sent';
    bufferPostId: string;
    reason: string;
    link: string;
    sentAt: string;
};
/**
 * Run a plan against Buffer. Reads the post first: a sent post is reported (already_sent, with its
 * live link), never deleted. An edit to a time already past (or within a minute) withdraws instead,
 * so the past-due catch-up hands it over again at the next open slot. Never throws.
 */
declare function executeBufferSync(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    plan: BufferSyncPlan;
    now?: Date;
}): Promise<BufferSyncOutcome>;
/**
 * The ai_meta patch for an outcome (merge it into the row's ai_meta). A withdrawn post loses its
 * bufferPostId (kept in bufferWithdrawnIds), so Approve can hand it over again; a failed withdraw
 * keeps it with bufferStatus withdraw_failed for Staff, the board and the next reconcile.
 */
declare function bufferSyncMetaPatch(outcome: BufferSyncOutcome, meta?: Record<string, unknown> | null | undefined, now?: Date): Record<string, unknown> | null;
/** Every Buffer id a row carries: the current one, per-channel ids (BR) and withdrawn ones. */
declare function bufferIdsOfMeta(meta: Record<string, unknown> | null | undefined): {
    current: string[];
    withdrawn: string[];
};
/**
 * Convenience for brand code: plan + run + the meta patch, from the row before and after a change.
 * Never throws. The caller saves `metaPatch` (when the row still exists) and, on already_sent,
 * records the row as published with `outcome.link`.
 */
declare function syncBufferAfterChange(args: {
    fetchImpl: BufferFetch;
    apiKey: string;
    before: BufferSyncRow | null;
    after: BufferSyncRow | null;
    meta?: Record<string, unknown> | null;
    now?: Date;
}): Promise<{
    plan: BufferSyncPlan;
    outcome: BufferSyncOutcome;
    metaPatch: Record<string, unknown> | null;
}>;

/**
 * PLAT-772 (Rob 12/7): screenshots of a brand's own demo and example sites may be a post's image.
 *
 * The brand's kit (@hskrg/brand-kit brandImageRules) lists its demo sites by name and domain; the
 * desk passes them on its preflight brand (demoScreenshots) and its final-QA brand. This module is
 * the one place both Gemini prompts (image-vision.ts, final-qa.ts) get the wording from, so the
 * shared code names no brand. The rule:
 *   - a readable, fully in-frame screenshot of an allowed demo site PASSES (it is on-brand and it
 *     matches a caption about the product);
 *   - an unreadable, cropped or cut-off one FAILS;
 *   - a banned name (SOCIAL_BANNED_BRANDING plus the brand's other brands) visible inside it FAILS,
 *     and a banned name is never an allowed demo name.
 * A brand with no demo sites gets no allow rule (the prompts stay as they were).
 */

/** Names that must never appear on any fleet post (other schools, customers, demo and bank names). */
declare const SOCIAL_BANNED_BRANDING: readonly string[];
/** Banned names found in text (whole words, any case). */
declare function bannedBrandingHits(text: string, extra?: readonly string[]): string[];
/** Lowercase letters and digits only: "The-Perch.com" -> "theperchcom". */
declare function squashName(s: string): string;
/**
 * The demo sites a brand may show, with any name or domain that contains a banned name removed
 * (the ban always wins). null when nothing is left (no allow rule).
 */
declare function allowedDemoScreenshots(rules: SocialDemoScreenshots | null | undefined, extraBanned?: readonly string[]): SocialDemoScreenshots | null;
/**
 * PLAT-772 (Rob 12/7): no images of people for every brand (stock and Unsplash included). The
 * brand kit may name the only people who may appear; a person counts as one of them only when the
 * post itself identifies them (their name on screen, or the caption names them or is in their own
 * first-person voice about themselves). Faces are never used to guess who someone is.
 */
declare function peopleRuleLine(brandName: string, allowedPeople: readonly string[] | null | undefined): string;
/** The never-appear list for a brand (shared ban list plus its other brands), de-duplicated. */
declare function bannedNamesFor(extra?: readonly string[]): string[];
/**
 * The allow-rule lines for a Gemini prompt ([] when the brand has no demo sites). Both the
 * preflight vision look and the final QA use them.
 */
declare function demoScreenshotRuleLines(brandName: string, rules: SocialDemoScreenshots | null | undefined, extraBanned?: readonly string[]): string[];

declare const PUBLISH_REASON_MIN = 3;
/** History entries kept on a post. */
declare const PUBLISH_LOG_MAX = 50;
/** Video does not go out from 11 PM to 3 AM Eastern (same window as the Rob Referrals desk). */
declare function socialVideoQuietHours(now?: Date): boolean;
/** Scheduled time passed without publishing. */
declare function isOverduePost(p: {
    status: string;
    scheduledAt: string | null | undefined;
}, now?: Date): boolean;
/** "2h 5m late" for an overdue post. */
declare function lateBy(scheduledAt: string, now?: Date): string;
type PublishNowKind = 'publish_now' | 'republish_now';
type PublishNowCheck = {
    ok: true;
    kind: PublishNowKind;
    reason: string;
    /** PLAT-508: why the post did not publish. */
    why?: RepublishWhy;
    /** PLAT-508: Staff marked it published but it is not live; roll it back (PLAT-502) before sending. */
    rollbackFirst?: boolean;
} | {
    ok: false;
    error: string;
    byHand?: boolean;
};
/** PLAT-508: the four ways a post "did not publish". */
type RepublishWhy = 'failed' | 'overdue' | 'no_link' | 'not_live';
/**
 * PLAT-508: did this post fail to publish, and why. Failed, scheduled and overdue, published with
 * no platform id and no permalink ("Published (no link)"), or flagged not live by the verifier.
 * A published post that has a real platform id but no link yet is NOT eligible until the verifier
 * says it is missing, so a live post is never sent twice. A post marked posted by hand is out.
 * Pass `externalId` only when the app knows it; when it is undefined, only the verifier decides.
 */
declare function republishEligibility(p: {
    status: string;
    scheduledAt?: string | null;
    externalId?: string | null;
    externalUrl?: string | null;
    verifyState?: string | null;
    postedByHand?: boolean;
}, now?: Date): {
    eligible: true;
    why: RepublishWhy;
    rollbackFirst: boolean;
} | {
    eligible: false;
};
/**
 * Who may publish now (same rule as the Rob Referrals desk). Only a failed post or a scheduled one
 * whose time has passed without publishing: that is Republish now. A draft is never published from
 * here; it goes through Approve (every Approve check) first. Everything needs a reason. Video is
 * held during quiet hours. Pass `approvedBy` when the app records it: an unapproved row is refused.
 */
declare function brandPublishNowCheck(input: {
    status: string;
    scheduledAt?: string | null;
    isVideo: boolean;
    reason: string | null | undefined;
    approvedBy?: string | null;
    now?: Date;
    /** PLAT-508: so "Published (no link)" and verifier not-live posts can be republished. */
    externalId?: string | null;
    externalUrl?: string | null;
    verifyState?: string | null;
    postedByHand?: boolean;
    /** PLAT-508: Buffer / by-hand channels get Mark as posted or Retry instead. */
    byHand?: boolean;
    /**
     * PLAT-618: the post's preflight gate (socialPreflightGate(post)). When given, Publish now is
     * refused unless the post has a passing record for its current content or an owner override.
     */
    preflight?: {
        ok: true;
    } | {
        ok: false;
        reason: string;
    };
    /**
     * PLAT-636 (check publish.no-duplicate): a multi-network desk (Business Rocket) passes its
     * republishDuplicateGuard result. Single-network desks need not: a failed or overdue post that
     * already has a platform id or live link (externalId / externalUrl) is refused the same way.
     */
    duplicate?: Pick<RepublishDuplicateGuard, 'ok' | 'reason'> | null;
}): PublishNowCheck;
type PublishLogEntry = {
    at: string;
    actor: string;
    action: PublishNowKind | 'approve' | 'conform' | string;
    reason?: string;
    result?: 'ok' | 'failed' | 'refused';
    detail?: string;
};
/** Read ai_meta.publishLog safely (newest last). */
declare function readPublishLog(meta: Record<string, unknown> | null | undefined): PublishLogEntry[];
/** New ai_meta with one more history entry (keeps the last PUBLISH_LOG_MAX). */
declare function withPublishLog(meta: Record<string, unknown> | null | undefined, entry: Omit<PublishLogEntry, 'at'> & {
    at?: string;
}): Record<string, unknown>;

/**
 * PLAT-924 / PLAT-925 / PLAT-926: the Gemini final QA, the LAST step before a post can be sent.
 *
 * It runs only after preflight is all green (first generation or any retry), on the finished,
 * rendered asset: a social image or carousel with its caption, a social video (every desk), and
 * AuraFlux Peaks output (AF calls runSocialFinalQa itself; see the PR). Checks:
 *   qa.media-present, qa.renders, qa.matches-caption, qa.readable, qa.correct-brand,
 *   qa.no-wrong-branding, qa.platform-fit
 * A model error, a timeout, an unreadable or unparseable answer, no media and no key are all a
 * FAIL (status 'error' or 'failed'); both block in the publish gate. Nothing here fails open.
 *
 * The result is stored as the publish gate's 'gemini-qa' result, bound to the version hash.
 * Key: GEMINI_API_KEY (the variable the PLAT-902 vision probe already reads). No default key.
 */

/** Tries of QA -> Fix gaps -> preflight -> QA before one board card is filed (PLAT-930). */
declare const FINAL_QA_MAX_TRIES = 3;
declare const FINAL_QA_TIMEOUT_MS = 45000;
/**
 * PLAT-969 #7: model calls per QA run. A qa.model error (unreadable or empty answer, HTTP 429 / 5xx,
 * timeout, network) is asked again in the same run; it is never a content fail and never a fix.
 */
declare const FINAL_QA_MODEL_TRIES = 3;
/** PLAT-969 #7: room for the whole JSON answer (1024 cut it off), and no thinking tokens eating it. */
declare const FINAL_QA_MAX_OUTPUT_TOKENS = 4096;

declare const FINAL_QA_CHECKS: readonly ["qa.media-present", "qa.renders", "qa.matches-caption", "qa.readable", "qa.correct-brand", "qa.no-wrong-branding", "qa.platform-fit", "qa.no-people", "qa.opening-offer", "qa.opening-insider", "qa.opening-self", "qa.opening-quote"];
type FinalQaCheck = (typeof FINAL_QA_CHECKS)[number] | 'qa.model';
/** From the brand's Staff brand kit: name, palette (#rrggbb), logo description. */
type FinalQaBrand = {
    name: string;
    palette?: readonly string[];
    logo?: string;
    otherFleetBrands?: readonly string[];
    /** PLAT-772: the brand's own demo / example sites (brand kit). Their screenshots count as on-brand when readable and in frame. */
    demoScreenshots?: SocialDemoScreenshots;
    /** PLAT-772: the only people who may appear (kit allowedPeople, e.g. RCG's Rob Gregory). Everyone else fails qa.no-people. */
    allowedPeople?: readonly string[];
};
type FinalQaFailure = {
    check: FinalQaCheck;
    reason: string;
};
type FinalQaResult = {
    /** passed: every check passed. failed: the model looked and found a problem. error: the look could not happen. */
    status: 'passed' | 'failed' | 'error';
    failures: FinalQaFailure[];
    model: string;
    at: string;
};
type FinalQaAsset = Pick<SocialPreflightPost, 'channel' | 'format' | 'caption' | 'imageUrls'> & Partial<Pick<SocialPreflightPost, 'title' | 'videoUrl'>> & {
    /** Spoken words of a video (voiceover script), for the opening rubric's quotes. */
    transcript?: string;
    /**
     * B run (12/8): a system-fix rerun's fix keys. A rerun re-judges the SAME version after a fix
     * shipped, so the per-version cache must not answer with the verdict from before the fix.
     */
    cacheSalt?: string;
    /** The publish gate's version hash: results are cached per version (D4). */
    versionHash?: string;
};
/** The opening the rubric judges: the first non-empty line of the caption (else the title). */
declare function openingLine(asset: Pick<FinalQaAsset, 'caption' | 'title'>): string;
/**
 * A rubric quote counts only when it is verbatim (whitespace normalized) in the real caption, title,
 * opening or transcript. An empty quote is never verbatim; openingRubricFailures decides when an
 * empty quote is allowed (PLAT-968a: a good "no" has nothing to quote).
 */
declare function quoteIsVerbatim(quote: unknown, asset: Pick<FinalQaAsset, 'caption' | 'title' | 'transcript'>): boolean;
declare function finalQaPrompt(asset: FinalQaAsset, brand: FinalQaBrand, kind: 'image' | 'carousel' | 'video'): string;
/**
 * PLAT-927 QA D4: the opening rubric. Any answer in the bad direction, "unsure", a missing answer,
 * or a quote that is not verbatim in the real caption / title / opening / transcript is a failure.
 * null = the rubric is missing or malformed (the caller treats it as an unreadable answer).
 * PLAT-968a: a good-direction "no" on insiderTerms / selfReferential has nothing to quote, so an
 * empty quote there passes. An empty quote where one is required (offerClear, a bad answer,
 * "unsure") is an unreadable answer (null: a qa.model error that is asked again), never a content
 * fail. A non-empty quote that is not word for word in the post is the same: unreadable (null).
 * qa.opening-quote stays in the check list for old stored results only; nothing emits it now.
 */
declare function openingRubricFailures(raw: unknown, asset: Pick<FinalQaAsset, 'caption' | 'title' | 'transcript'>): FinalQaFailure[] | null;
/** Strict parse. null when any key is missing or not a boolean (the caller fails the post). */
declare function parseFinalQaAnswer(text: unknown, asset?: Pick<FinalQaAsset, 'caption' | 'title' | 'transcript'>): FinalQaFailure[] | null;
type FetchLike = (url: string, init?: Record<string, unknown>) => Promise<{
    ok: boolean;
    status?: number;
    headers: {
        get(name: string): string | null;
    };
    arrayBuffer(): Promise<ArrayBuffer>;
    json(): Promise<unknown>;
}>;
type FinalQaDeps = {
    /**
     * PLAT-876 cohort rerun (stop on the first vendor error): how many model calls at most (default
     * FINAL_QA_MODEL_TRIES). The check-only rerun passes 1, so a 429 / 5xx / timeout is ONE call, no retry.
     */
    modelTries?: number;
    /** Default process.env.GEMINI_API_KEY. Empty and no `ask`: status 'error' (blocks). */
    apiKey?: string;
    fetchImpl?: FetchLike;
    /** Tests or another model: answer the prompt for the media. */
    ask?(input: {
        prompt: string;
        media: Array<{
            url: string;
            mimeType: string;
        }>;
    }): Promise<string | null>;
    model?: string;
    timeoutMs?: number;
    now?: () => Date;
    /** A smaller copy of a large video for the model read (default ffmpeg 720p low bitrate). Tests mock it. */
    makeVideoProxy?: (video: Uint8Array, deadlineAt?: number) => Promise<Uint8Array | null>;
    /** PLAT-927 QA E5: epoch ms; the proxy encode is killed at it (the cron's per-post deadline). */
    deadlineAt?: number;
};
/** ffmpeg: 720p (short side), 12 fps, ~600 kbps video, mono 48 kbps audio. null when ffmpeg is not available. */
declare function makeVideoProxy(video: Uint8Array, deadlineAt?: number): Promise<Uint8Array | null>;
declare function runSocialFinalQa(asset: FinalQaAsset, brand: FinalQaBrand, deps?: FinalQaDeps): Promise<FinalQaResult>;
/** One line for the gate result detail and the board card. */
declare function finalQaDetail(r: FinalQaResult): string;
/**
 * PLAT-930: the Fix gaps step for a QA failure, on try `n` (0-based). The same directive kinds the
 * preflight ladders use, applied with the desk's generator hooks (applySocialDirectives). Copy
 * problems rewrite the copy; media problems make new media (step 1 gallery, 2 generate, 3 again).
 */
declare function finalQaFixDirectives(failures: readonly FinalQaFailure[], n: number, post: {
    videoUrl?: string | null;
}): PreflightDirective[];

/**
 * PLAT-618: run social preflight on one post, with up to 3 different retries, and keep the record.
 *
 * Desks call preflightSocialPost after Write / Fill (stage draft), after Make video / New image
 * (stage approve, with hooks so retries can re-render or re-pick), and createSocialStore runs it at
 * Approve when the stored record is missing or stale (check only). Approve and Publish now refuse a
 * post without a passing record for its current content unless an owner override exists.
 */

/**
 * PLAT-771: the ids and versions of every social check. It is part of the fingerprint, so a record
 * made before a check was added or changed is stale: Approve and the pre-send gates run preflight
 * again instead of trusting a pass from an older, smaller check set.
 */
declare function socialPreflightCheckSet(): string;
/** What the content of a post is, for "did it change since its preflight". */
declare function socialPreflightFingerprint(post: SocialPreflightPost, stage: SocialPreflightStage): string;
/** Where a needs-review item is announced (board card). Brands may replace it. */
type SocialPreflightNotify = {
    brand: string;
    brandLabel?: string;
    desk?: string;
    /** Staff link to the post. */
    itemUrl?: string;
    /** The board card filer. Server desks get the @hskrg/board-notify filer from @hskrg/social/server. */
    sink?: PreflightCardSink | null;
};
type PreflightCardSink = (event: {
    brand: string;
    brandLabel?: string;
    desk: string;
    itemId: string;
    itemTitle: string;
    itemUrl: string;
    checkIds: string[];
    body: string;
    event: 'failed' | 'passed' | 'overridden';
    by?: string;
    reason?: string;
    /** Rob 12/7 (S4): a Gemini fail on a 100%-green post (a preflight false positive): one card per brand and QA code. */
    falsePositive?: {
        qaCode: string;
        versionHash: string;
        preflightPassed: string[];
    };
    /** Rob 12/7: failing checks whose ladder ends in a system fix (never a person): one global-fix card per brand + check. */
    globalFix?: {
        checkIds: string[];
        fingerprint?: string;
    };
}) => unknown;
/**
 * Process-wide fallback filer for needs-review items, used when `notify.sink` is not given.
 * Server desks pass the @hskrg/board-notify filer (socialPreflightNotify in @hskrg/social/server).
 */
declare function setPreflightCardSink(sink: PreflightCardSink | null): void;
declare function preflightCardSink(): PreflightCardSink | null;
type PreflightSocialPostOptions = {
    post: SocialPreflightPost;
    stage: SocialPreflightStage;
    brand?: SocialPreflightBrand;
    siblings?: readonly SocialPreflightSibling[];
    /** Measured facts for the post as it is now. */
    facts?: SocialPreflightFacts;
    /** Measure facts again after a retry changed the post (shake on the new render...). */
    gatherFacts?: (post: SocialPreflightPost) => Promise<SocialPreflightFacts>;
    /**
     * Generator hooks for media retries. Text / link / schedule / format retries need none: PLAT-650,
     * with no hooks the code-only ladder steps still run, and only the steps that need a generator
     * are skipped (recorded as a missing generator option).
     */
    hooks?: SocialGeneratorHooks;
    /** false = check only, no retries (Approve on a stale record). Default true. */
    retry?: boolean;
    /** PLAT-927 (Rob's flow): retries left in the post's budget of 3 automatic fixes. Default 3. */
    maxRetries?: number;
    env?: Record<string, string | undefined>;
    /** File or update the item's board card on needs_review. */
    notify?: SocialPreflightNotify;
    now?: () => Date;
    /**
     * PLAT-876: who made the post, for the record's causes. Every field is optional: desk and brand
     * default to `notify` (or the brand's key), workspace to the post's, and the generator is read
     * from what the generators stamp on ai_meta (socialCauseGenerator).
     */
    cause?: {
        desk?: string;
        brand?: string;
        workspace?: string; /** PLAT-876 launch gate: or per failing check (a desk whose generators differ by part). */
        generator?: PreflightGenerator | null | ((checkId: string) => PreflightGenerator | null);
    };
    /**
     * PLAT-876: the post's stored record, whose causes are kept and this run's attempts appended.
     * Default: the record on post.aiMeta.preflight. Pass the record of an earlier run in the same
     * pass (a retry after a check-only run) so it is not lost; null = start fresh.
     */
    previous?: PreflightRecord | null;
};
type PreflightSocialPostResult = {
    record: PreflightRecord;
    /** The post after any retries (unchanged when it passed first time). */
    post: SocialPreflightPost;
    changed: boolean;
    /** PLAT-772 (g1): the facts the final version was judged on (the store stamps the measured image facts). */
    facts?: SocialPreflightFacts;
};
declare function preflightSocialPost(opts: PreflightSocialPostOptions): Promise<PreflightSocialPostResult>;
/** PLAT-934: one check's outcome on the final version of the post (ai_meta.preflight.results). */
type SocialPreflightCheckResult = {
    id: string;
    version: number;
    result: 'passed' | 'failed' | 'skipped';
    reason: string;
};
/** The stored record, with per-check results next to the existing `checks` id@version list. */
type SocialPreflightRecord = PreflightRecord & {
    results?: SocialPreflightCheckResult[];
};
/**
 * PLAT-934: per-check results for the version the record judged. A check in the last attempt's
 * failures is failed with that reason; every other applicable check is run once more (checks are
 * pure) to tell passed from skipped.
 */
declare function socialPreflightResults(record: PreflightRecord, input: SocialPreflightInput, target: {
    kind: PreflightKind;
    channel: string;
}): Promise<SocialPreflightCheckResult[]>;
/** File (or comment on) the item's board card with the three parts per failing check. */
declare function announceNeedsReview(record: PreflightRecord, post: SocialPreflightPost, notify: SocialPreflightNotify): Promise<void>;
declare function SYSTEM_FIX_CHECKS(): Set<string>;
/** Comment on the item's card after an owner override (who and why). */
declare function announcePreflightOverride(record: PreflightRecord, post: SocialPreflightPost, notify: SocialPreflightNotify): Promise<void>;
/** The stored record on a post (ai_meta.preflight). */
declare function socialPreflightRecordOf(aiMeta: Record<string, unknown> | null | undefined): PreflightRecord | null;
/**
 * May this post be approved / published as it is now? A passing record (or an owner override)
 * made for this exact content at a final stage. A draft-stage record never lets media through.
 */
declare function socialPreflightGate(post: SocialPreflightPost): PreflightGate;
/** ai_meta with the record set (and the audit line for an override). */
declare function withPreflightRecord(aiMeta: Record<string, unknown> | null | undefined, record: PreflightRecord): Record<string, unknown>;
/**
 * PLAT-638: a publish that came back without a platform post id or live link. Runs the
 * publish.platform-id check through the preflight review path: up to 3 different retries (read the
 * post back, search the channel, hold), never a second send. Returns the record; needs_review files
 * the board card like any other preflight failure.
 */
declare function flagUnverifiedPublish(opts: {
    post: SocialPreflightPost;
    reason: string;
    hooks?: SocialGeneratorHooks;
    notify?: SocialPreflightNotify;
    now?: () => Date;
    /** PLAT-876: as preflightSocialPost's `cause` (the generator defaults to the post's publisher). */
    cause?: {
        desk?: string;
        brand?: string;
        workspace?: string; /** PLAT-876 launch gate: or per failing check (a desk whose generators differ by part). */
        generator?: PreflightGenerator | null | ((checkId: string) => PreflightGenerator | null);
    };
    /** PLAT-876: the post's stored record (default post.aiMeta.preflight); its causes are kept and appended to. */
    previous?: PreflightRecord | null;
}): Promise<PreflightSocialPostResult & {
    proof: {
        ok: boolean;
        reason?: string;
        externalId?: string;
        url?: string;
    };
}>;

/**
 * PLAT-876 Stage 2a: the social half of the cause log. Which generator or fill step made the part of
 * the post a check failed on (text, image, video), read from what the generators already stamp on
 * ai_meta (contract + model + post from draftAiPost, imageSource / imageModel, the render stamp,
 * laneReuse, recycledFrom, feedPack, the kit audit in ai_meta.generation), and the inputs that
 * mattered for that check (counts and flags only). An explicit ai_meta.origin
 * ({ fn, pkg, version, template, promptHash, model }) wins when a generator sets one.
 */

/** Which part of the post a check judges. */
declare function socialCausePart(checkId: string): 'video' | 'image' | 'text';
/**
 * The generator behind the part of the post `checkId` judges, from the post's ai_meta. null when
 * nothing was stamped (a post written by hand, or made before the stamps).
 */
declare function socialCauseGenerator(aiMeta: Record<string, unknown> | null | undefined, checkId: string): PreflightGenerator | null;
/**
 * The inputs that mattered for one check: counts and yes/no flags measured on the post the check saw.
 * Never the copy itself.
 */
declare function socialCauseInputs(input: SocialPreflightInput, checkId: string): PreflightCauseInputs;
/**
 * PLAT-876: a Fix the gaps click's attempts (socialFixGaps `causeAttempts`) appended to the causes
 * on the post's stored record. Returns the post's ai_meta with only `preflight.causes` changed
 * (status, review, fingerprint, results and every other ai_meta key stay as stored), or null when
 * there is nothing to store: no attempts, or no stored record to append to (a Fix the gaps on a
 * post that never ran preflight). The caller writes the returned ai_meta in its own update of the
 * post; read the row fresh first so a concurrent change is not overwritten.
 */
declare function appendFixGapsCauses(aiMeta: Record<string, unknown> | null | undefined, attempts: readonly PreflightCauseAttemptInput[] | null | undefined, context?: {
    desk?: string;
    brand?: string;
    workspace?: string;
    itemId?: string;
}): Record<string, unknown> | null;

type VerifyState = 'verified' | 'no_link' | 'not_found' | 'mismatch' | 'pending' | 'unverifiable';
type VerifyMedia = {
    url?: string;
    width?: number;
    height?: number;
    /** Content hash or perceptual hash, when the caller can compute one. */
    hash?: string;
    kind?: 'image' | 'video';
};
type VerifiablePost = {
    id: string;
    workspaceId: string;
    brand?: string;
    channel: string;
    /** Platform id as stored (Meta post id, IG media id, YouTube video id, "buffer:<id>"). */
    externalId: string;
    externalUrl: string;
    status: string;
    scheduledAt: string | null;
    publishedAt: string | null;
    /** The approved caption (title + description for YouTube). */
    caption: string;
    /** The approved media in order. */
    media: VerifyMedia[];
    /** Number of automatic rollbacks so far (from ai_meta.verifyRollbacks). */
    rollbacks: number;
    /** State of the last verifier check, so an unchanged result is not logged again. */
    lastVerifyState?: VerifyState | '';
    isVideo?: boolean;
};
type PlatformObservation = {
    found: boolean;
    /** Still processing (YouTube upload, Buffer sending). */
    processing?: boolean;
    permalink?: string;
    caption?: string;
    media?: VerifyMedia[];
    /** HTTP or platform status for the log. */
    code?: number | null;
    /** Buffer only: Buffer's own status ("sent", "error", "scheduled", ...). */
    bufferStatus?: string;
    error?: string;
};
type VerifyResult = {
    state: VerifyState;
    reasons: string[];
    permalink: string;
    observed: PlatformObservation | null;
};
/** Lowercase, hashtags as a set, links and whitespace normalized, for caption comparison. */
declare function normalizeCaption(text: string): string;
/** Hashtags that appear more than once (the AuraFlux inline + trailing block case). */
declare function duplicateHashtags(text: string): string[];
/** Share of approved words found on the platform caption, 0..1. */
declare function captionOverlap(approved: string, live: string): number;
/** Below this share of approved words the live caption is a different caption. */
declare const CAPTION_MATCH_MIN = 0.85;
/**
 * Compares approved media with what the platform shows. Hash wins when both sides have one;
 * otherwise the aspect ratio must agree within 2%. With nothing comparable, it is not a mismatch.
 */
declare function mediaProblems(approved: readonly VerifyMedia[], live: readonly VerifyMedia[] | undefined): string[];
/**
 * 64-bit average hash ("ahash:<16 hex>") from an 8x8 grayscale thumbnail (64 bytes, 0-255).
 * Platforms recompress uploads, so exact file hashes never match; an average hash survives
 * recompression and resizing but not a different picture.
 */
declare function averageHash(gray8x8: ArrayLike<number>): string;
/** Bits that differ between two average hashes (64 when they are not comparable). */
declare function averageHashDistance(a: string, b: string): number;
/** Up to this many differing bits is the same picture after platform recompression. */
declare const AVERAGE_HASH_MAX_DISTANCE = 10;
/** Pure verdict for one post from one platform observation (null = no lookup possible). */
declare function assessPublishedPost(post: VerifiablePost, observed: PlatformObservation | null): VerifyResult;
/** False-published: Staff says published but the platform has no live post. Rolled back. */
declare function isFalsePublished(result: VerifyResult): boolean;
/** Automatic rollbacks allowed per post before it stops and raises a notification. */
declare const VERIFY_ROLLBACK_CAP = 3;
type RollbackPlan = {
    action: 'republish_now';
    scheduledAt: string;
    attempt: number;
} | {
    action: 'next_open_slot';
    scheduledAt: string;
    attempt: number;
} | {
    action: 'cap_reached';
    attempt: number;
};
/**
 * Rob's overdue rule for a false-published rollback (t877u): scheduled earlier the same New York
 * day goes out right away (a few minutes ahead, for Buffer); otherwise it takes the next open
 * slot. After VERIFY_ROLLBACK_CAP automatic rollbacks it stops and asks for a person.
 */
declare function planFalsePublishedRollback(opts: {
    post: Pick<VerifiablePost, 'scheduledAt' | 'rollbacks'>;
    now?: Date;
    /** Next open slot for this channel (catch-up nextOpenDailySlots or the desk's cadence). */
    nextOpenSlot: string | null;
    leadMinutes?: number;
    cap?: number;
}): RollbackPlan;
type VerifyLookupCreds = {
    provider: 'meta';
    pageAccessToken: string;
} | {
    provider: 'youtube';
    accessToken?: string;
    apiKey?: string;
} | {
    provider: 'buffer';
    lookup: (id: string) => Promise<{
        ok: true;
        status: string;
        error?: string;
        externalUrl?: string;
    } | {
        ok: false;
        error: string;
    }>;
};
/** Facebook Page post: permalink_url, message and the attached picture. */
declare function lookupFacebookPost(id: string, token: string, fetchImpl?: SocialFetch): Promise<PlatformObservation>;
/** Instagram media: permalink, caption, media type and the image or thumbnail URL. */
declare function lookupInstagramMedia(id: string, token: string, fetchImpl?: SocialFetch): Promise<PlatformObservation>;
/** YouTube video: exists, processed, public/unlisted, with title + description as the caption. */
declare function lookupYouTubeVideo(id: string, creds: {
    accessToken?: string;
    apiKey?: string;
}, fetchImpl?: SocialFetch): Promise<PlatformObservation>;
/** Buffer: only "sent" with no error counts as out. The caller passes a bufferReadPost wrapper. */
declare function lookupBufferPost(id: string, lookup: Extract<VerifyLookupCreds, {
    provider: 'buffer';
}>['lookup']): Promise<PlatformObservation>;
/** The platform id to look up, without a "buffer:" prefix, and whether it is a Buffer id. */
declare function verifyTarget(post: Pick<VerifiablePost, 'externalId' | 'externalUrl' | 'channel'>): {
    id: string;
    viaBuffer: boolean;
} | null;
/** One lookup for any channel. Returns null when no lookup exists for the channel or creds. */
declare function observePublishedPost(post: VerifiablePost, creds: VerifyLookupCreds | null, fetchImpl?: SocialFetch): Promise<PlatformObservation | null>;

/**
 * The verifier job and the false-published rollback worker (PLAT-502). Generic over a small store
 * interface, so the brand desks (createSocialStore), the Rob Referrals desk and tenant desks all
 * run the same loop. Every check that changes a post's state, every rollback and every
 * republish plan is written to the desk log.
 *
 * There is no verifier cron (Rob, 11/28): the verifier runs when Staff opens the Admin desk,
 * through verifyOnDeskOpen below.
 *
 * autoRollback is off unless the app turns it on (SOCIAL_VERIFIER_AUTO_ROLLBACK=1 in the brands):
 * with it off the job only verifies, logs and notifies, and the log entry carries the plan that
 * "Roll back and republish" would apply.
 */

interface VerifierStore {
    /** Published posts whose scheduled time is in [sinceIso, untilIso] and that are not Verified yet. */
    listForVerify(opts: {
        sinceIso: string;
        untilIso: string;
        limit: number;
    }): Promise<VerifiablePost[]>;
    credsFor(post: VerifiablePost): Promise<VerifyLookupCreds | null>;
    /** Save the verdict (state, reasons, permalink, observed media/caption, checked time). */
    saveVerify(post: VerifiablePost, result: VerifyResult): Promise<void>;
    /**
     * Roll a false-published row back to Approved and not published: status scheduled (approval
     * kept), published time, external id, external url and visibility cleared, the new time set and
     * the rollback count bumped. False when the row is no longer published.
     */
    rollbackToApproved(post: VerifiablePost, plan: {
        scheduledAt: string;
        attempt: number;
    }): Promise<boolean>;
    nextOpenSlot(post: VerifiablePost): Promise<string | null>;
    /** Optional: add width/height/average hash to the platform's media before comparing. */
    enrichObservation?(observed: PlatformObservation): Promise<PlatformObservation>;
}
/** A desk log input whose desk defaults to social. */
type DeskWrite = Omit<DeskLogInput, 'desk'> & {
    desk?: DeskLogInput['desk'];
};
interface DeskLogWriter {
    append(event: DeskLogEvent): Promise<void>;
}
type VerifierSummary = {
    checked: number;
    verified: number;
    mismatch: number;
    falsePublished: number;
    rolledBack: number;
    capReached: number;
    pending: number;
    unverifiable: number;
    events: DeskLogEvent[];
};
declare const VERIFY_DEFAULT_WINDOW_HOURS = 48;
/** First-run backfill (Rob t875u): the last 14 days. */
declare const VERIFY_BACKFILL_DAYS = 14;
/** A post is checked this long after its scheduled time, so platforms can finish processing. */
declare const VERIFY_GRACE_MINUTES = 10;
declare function runPublishVerifier(opts: {
    store: VerifierStore;
    log: DeskLogWriter;
    brand: string;
    now?: Date;
    fetch?: SocialFetch;
    autoRollback?: boolean;
    backfill?: boolean;
    windowHours?: number;
    limit?: number;
    /** Optional push (chat/email) for a problem event; mutes are checked by the caller. */
    notify?: (event: DeskLogEvent) => Promise<void> | void;
}): Promise<VerifierSummary>;
/**
 * Roll back a false-published row and queue the republish (automatic or the manual
 * "Roll back and republish" button). Logs the rollback and the republish plan.
 */
declare function applyRollback(opts: {
    post: VerifiablePost;
    plan: Exclude<RollbackPlan, {
        action: 'cap_reached';
    }>;
    store: Pick<VerifierStore, 'rollbackToApproved'>;
    write: (input: DeskWrite) => Promise<DeskLogEvent>;
    refEventId?: string;
    actor: string;
    note?: string;
}): Promise<boolean>;
/**
 * Wraps a scheduler store so every publish attempt, platform response, failure and release is
 * written to the desk log (PLAT-502). Logging never fails the publish.
 */
declare function loggedSchedulerStore(store: SocialSchedulerStore, log: DeskLogWriter, ctx: {
    brand: string;
    /** Per-post brand label (a platform desk hosts several brands). Defaults to ctx.brand. */
    brandFor?: (post: DueSocialPost) => string;
    workspaceFor?: (post: DueSocialPost) => string;
    desk?: DeskLogInput['desk'];
}): SocialSchedulerStore;
/** verifyOnDeskOpen: at most one run per key in this long, so reloads and Refresh do not re-check. */
declare const VERIFY_ON_OPEN_MIN_INTERVAL_MS: number;
/** verifyOnDeskOpen: how long opening the desk waits for the run before showing what is logged. */
declare const VERIFY_ON_OPEN_WAIT_MS = 20000;
type VerifyOnOpenResult<T> = {
    /** True when this call started a run. */
    ran: boolean;
    /** Why no run started: one is already running, or one ran within the interval. */
    skipped?: 'running' | 'recent';
    /** The run's result, when it finished within the wait. */
    result: T | null;
    /** The run is still going in the background; its events show on the next load. */
    timedOut: boolean;
    error?: string;
};
/**
 * Run the post-publish verifier because Staff opened the Admin desk (PLAT-502; Rob 11/28: no
 * verifier cron). Throttled per key (brand or deploy) to one run per VERIFY_ON_OPEN_MIN_INTERVAL_MS
 * and never two at once; backfill skips the interval but not the overlap guard. Waits up to
 * VERIFY_ON_OPEN_WAIT_MS, then lets the desk load. Never throws: a verifier failure must not stop
 * Staff from opening the desk.
 */
declare function verifyOnDeskOpen<T>(key: string, run: () => Promise<T>, opts?: {
    backfill?: boolean;
    now?: number;
    minIntervalMs?: number;
    waitMs?: number;
}): Promise<VerifyOnOpenResult<T>>;
/** Tests only: forget the throttle state. */
declare function resetVerifyOnDeskOpen(): void;

export { type DeskDailyCount as $, AVERAGE_HASH_MAX_DISTANCE as A, type BufferOwner as B, type BufferChannelSlot as C, type DeskLogInput as D, type BufferCreateInput as E, type FinalQaAsset as F, type BufferEditInput as G, type BufferHandoffState as H, type BufferMutationResult as I, type BufferRemotePost as J, type BufferSyncOutcome as K, type BufferSyncPlan as L, type BufferSyncRow as M, CAPTION_MATCH_MIN as N, type ConnectionDirectory as O, type ConnectionDirectoryRow as P, type ConnectionInvalidationEvent as Q, type ConnectionSourceStatus as R, type SocialSendGateDeps as S, DEFAULT_SOCIAL_ADAPTERS as T, DEMO_SOCIAL_WORKSPACES as U, DESK_LOG_ACTIONS as V, DESK_LOG_DESKS as W, DESK_LOG_OUTCOMES as X, type YoutubeTitleContext as Y, DESK_LOG_PROBLEM_OUTCOMES as Z, DESK_STEPS as _, type BufferChannelKind as a, type SocialRunSummary as a$, type DeskDiscrepancy as a0, type DeskLogAction as a1, type DeskLogDesk as a2, type DeskLogEvent as a3, type DeskLogFilter as a4, type DeskLogOutcome as a5, type DeskLogWriter as a6, type DeskStep as a7, type DeskStepInput as a8, type DeskWrite as a9, SOCIAL_PAST_DUE_CATCH_UP_CHANNELS as aA, SOCIAL_PAST_DUE_CHANNELS as aB, SOCIAL_PAST_DUE_GRACE_MINUTES as aC, SOCIAL_PAST_DUE_GRACE_MS as aD, SOCIAL_PAST_DUE_HORIZON_DAYS as aE, SOCIAL_PAST_DUE_REASON as aF, SOCIAL_RUN_BUDGET_MS as aG, SOCIAL_UNVERIFIED_CODE as aH, SYSTEM_FIX_CHECKS as aI, type SocialAdapterMap as aJ, type SocialChannelRule as aK, type SocialCheckStage as aL, type SocialFailure as aM, type SocialFixField as aN, type SocialMediaNeed as aO, type SocialPastDueDecision as aP, type SocialPastDueLogEntry as aQ, type SocialPastDuePost as aR, type SocialPastDueRun as aS, type SocialPastDueSibling as aT, type SocialPrePublishFlag as aU, type SocialPrePublishHold as aV, type SocialPrePublishResult as aW, type SocialPreflightCheckResult as aX, type SocialPreflightNotify as aY, type SocialPreflightRecord as aZ, type SocialRunOptions as a_, type DueSocialPost as aa, FLEET_BRAND_FIT as ab, type FleetBrandFit as ac, KNOWN_FILLER_HOOKS as ad, LIVE_LINK_GRACE_MINUTES as ae, type LiveLinkBackfillPlan as af, type LiveLinkBackfillRow as ag, PUBLISH_LOG_MAX as ah, PUBLISH_REASON_MIN as ai, type PlatformObservation as aj, type PlatformPostProof as ak, type PreflightCardSink as al, type PreflightSocialPostOptions as am, type PreflightSocialPostResult as an, type PublishLogEntry as ao, type PublishNowCheck as ap, type PublishNowKind as aq, type RepublishDuplicateGuard as ar, type RepublishLiveCopy as as, type RepublishWhy as at, type RollbackPlan as au, type RowPublishVerdict as av, SOCIAL_AUTO_FIX_MAX as aw, SOCIAL_BANNED_BRANDING as ax, SOCIAL_CHANNEL_RULES as ay, SOCIAL_MAX_ATTEMPTS as az, type BufferCutoverFlags as b, bufferPollRequestsPerDay as b$, type SocialSchedulerStore as b0, type SocialSendGateResult as b1, UNPUBLISHED_SOCIAL_WORKSPACES as b2, VERIFY_BACKFILL_DAYS as b3, VERIFY_DEFAULT_WINDOW_HOURS as b4, VERIFY_GRACE_MINUTES as b5, VERIFY_ON_OPEN_MIN_INTERVAL_MS as b6, VERIFY_ON_OPEN_WAIT_MS as b7, VERIFY_ROLLBACK_CAP as b8, type VerifiablePost as b9, averageHash as bA, averageHashDistance as bB, bannedBrandingHits as bC, bannedNamesFor as bD, brandFitHoldReason as bE, brandPublishNowCheck as bF, bufferAccount as bG, bufferConnectionSteps as bH, bufferCreatePost as bI, bufferCutoverKey as bJ, bufferCutoverOn as bK, bufferDeletePost as bL, bufferEditPost as bM, bufferFleetCounts as bN, bufferFleetReportLines as bO, bufferGraphql as bP, bufferHandoffLabel as bQ, bufferIdsOfMeta as bR, bufferListChannels as bS, bufferListOrganizations as bT, bufferListPosts as bU, bufferMediaProblem as bV, bufferOwnerForWorkspace as bW, bufferOwnsChannel as bX, bufferPilotPreview as bY, bufferPollNodes as bZ, bufferPollPlan as b_, type VerifierStore as ba, type VerifierSummary as bb, type VerifyLookupCreds as bc, type VerifyMedia as bd, type VerifyOnOpenResult as be, type VerifyResult as bf, type VerifyState as bg, YOUTUBE_CATEGORY_SCIENCE_TECH as bh, YOUTUBE_DRAFT_MIN_WORDS as bi, YOUTUBE_DRAFT_TAGS as bj, YOUTUBE_INTERNAL_PAGE_NAMES as bk, YOUTUBE_PLATFORM_TITLE_MAX as bl, YOUTUBE_STAFF_NAV_SECTION_LABELS as bm, YOUTUBE_TITLE_MAX as bn, type YoutubeSeoDraftInput as bo, allowedDemoScreenshots as bp, announceNeedsReview as bq, announcePreflightOverride as br, appClientKeyName as bs, appendFixGapsCauses as bt, applyBufferCreateResult as bu, applyBufferPollNodes as bv, applyBufferPollStatus as bw, applyRollback as bx, assertBufferAccountsFitFree as by, assessPublishedPost as bz, type BufferQueuePost as c, planPastDueReslots as c$, bufferPollVariables as c0, bufferQueueRoom as c1, bufferReadPost as c2, bufferReadPostLink as c3, bufferRequestHasSecret as c4, bufferRetryDelayMs as c5, bufferRollback as c6, bufferSentLinkState as c7, bufferSlot as c8, bufferSyncMetaPatch as c9, fleetBrandKeyOf as cA, galleryCaptureHealth as cB, gateBeforeSocialSend as cC, isBufferChannelKind as cD, isBufferOwner as cE, isDemoSocialWorkspace as cF, isFalsePublished as cG, isForcedHandPostChannel as cH, isOverduePost as cI, knownFillerHookIn as cJ, lateBy as cK, liveLinkOverdue as cL, loggedSchedulerStore as cM, lookupBufferPost as cN, lookupFacebookPost as cO, lookupInstagramMedia as cP, lookupYouTubeVideo as cQ, mediaProblems as cR, normalizeBufferWorkspace as cS, normalizeCaption as cT, observePublishedPost as cU, openDeskDiscrepancies as cV, parseConnectionDirectoryRows as cW, peopleRuleLine as cX, planBufferSync as cY, planFalsePublishedRollback as cZ, planLiveLinkBackfill as c_, bufferWorkspaceChannel as ca, buildBufferCreateInput as cb, buildConnectionDirectory as cc, buildDeskEvent as cd, canManageBufferConnection as ce, captionOverlap as cf, captionTitleLine as cg, claimBufferSend as ch, classifyBufferRemote as ci, connectionDirectoryRow as cj, connectionExpiry as ck, connectionInvalidated as cl, connectionInvalidationEvents as cm, demoScreenshotRuleLines as cn, deskDailyCounts as co, deskEventLabel as cp, deskLogSchemaSql as cq, deskStep as cr, draftYoutubeSeo as cs, dropOffBrandSentences as ct, duplicateHashtags as cu, executeBufferSync as cv, filterDeskEvents as cw, findOffBrandTerms as cx, findYoutubeInternalPageName as cy, flagUnverifiedPublish as cz, type BufferFetch as d, type FinalQaDeps as d$, platformPostProof as d0, platformPostUrl as d1, prePublishCheck as d2, preflightCardSink as d3, preflightSocialPost as d4, publishSocialPost as d5, readPublishLog as d6, readSocialPrePublishHold as d7, redactBufferSecret as d8, redactDeskMeta as d9, socialPreflightResults as dA, socialRetryDelayMinutes as dB, socialRowPublishVerdict as dC, socialVideoQuietHours as dD, squashName as dE, storedLiveLink as dF, syncBufferAfterChange as dG, validateSocialPost as dH, verifyOnDeskOpen as dI, verifyTarget as dJ, visibleBufferChannels as dK, withCaptionTitleLine as dL, withPlatformPostUrl as dM, withPreflightRecord as dN, withPublishLog as dO, withSocialUtm as dP, withoutBufferOwnedConnections as dQ, withoutBufferOwnedRows as dR, youtubeCaptionTitleProblem as dS, youtubeCategoryId as dT, youtubeChapterLines as dU, youtubeSeoFromAiMeta as dV, youtubeTags as dW, youtubeTagsDraft as dX, youtubeTitle as dY, youtubeTitleBlocked as dZ, youtubeTitleCount as d_, redactDeskSecrets as da, removeSocialPost as db, republishDuplicateGuard as dc, republishEligibility as dd, resetVerifyOnDeskOpen as de, runDueSocialPosts as df, runPublishVerifier as dg, safeConnectionIdentity as dh, selectBufferSends as di, setPreflightCardSink as dj, socialAutoFixCount as dk, socialCauseGenerator as dl, socialCauseInputs as dm, socialCausePart as dn, socialFixFieldFor as dp, socialHoldReason as dq, socialPastDueChannel as dr, socialPastDueLogEntry as ds, socialPastDueSlot as dt, socialPostPastDue as du, socialPrePublishHold as dv, socialPreflightCheckSet as dw, socialPreflightFingerprint as dx, socialPreflightGate as dy, socialPreflightRecordOf as dz, type BufferSentLinkState as e, type FinalQaBrand as e0, FINAL_QA_CHECKS as e1, FINAL_QA_MAX_OUTPUT_TOKENS as e2, FINAL_QA_MAX_TRIES as e3, FINAL_QA_MODEL_TRIES as e4, FINAL_QA_TIMEOUT_MS as e5, type FinalQaCheck as e6, type FinalQaFailure as e7, finalQaDetail as e8, finalQaFixDirectives as e9, finalQaPrompt as ea, makeVideoProxy as eb, openingLine as ec, openingRubricFailures as ed, parseFinalQaAnswer as ee, quoteIsVerbatim as ef, runSocialFinalQa as eg, type BufferListedPost as f, type FinalQaResult as g, BUFFER_ACCOUNTS as h, BUFFER_API_URL as i, BUFFER_FREE_15_MIN_REQUESTS as j, BUFFER_FREE_CHANNEL_CAP as k, BUFFER_FREE_DAILY_REQUESTS as l, BUFFER_FREE_LIFETIME_PER_NETWORK as m, BUFFER_FREE_QUEUE_CAP as n, BUFFER_FREE_USER_CAP as o, BUFFER_LIST_MAX_PAGES as p, BUFFER_LIST_PAGE_SIZE as q, BUFFER_MAX_SEND_ATTEMPTS as r, BUFFER_OWNER_WORKSPACE as s, BUFFER_POLL_INTERVAL_MS as t, BUFFER_POLL_STATUSES as u, BUFFER_RETRY_BASE_MS as v, BUFFER_SENDING_STATUSES as w, type BrandFitHit as x, type BrandFitRules as y, type BufferAccountPlan as z };
