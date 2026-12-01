import { b as SocialVideoMotion } from './compositor-CMtilE13.cjs';
import { w as SocialChannel, s as SocialProvider, x as SocialFormat, z as SocialPost, y as SocialAdapter, r as SocialErrorCode, u as SocialContext, t as SocialCredentials, I as SocialPublishResult, S as SocialFetch } from './types-M_n6LGBi.cjs';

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
};
/** Swap the opening lines. Chapter lines, the brand URL, hashtags, and the CTA stay. */
declare function replaceYoutubeDescriptionHook(description: string, hook1: string, hook2: string): string;
/**
 * SEO for a Staff YouTube draft: a viewer title, Science & Technology unless set,
 * and a description whose hook matches that title. Chapters stay when the video already has them.
 */
declare function draftYoutubeSeo(input: YoutubeSeoDraftInput): {
    title: string;
    description: string;
    categoryId: string;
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
 * PLAT-548: text+image posts carry our own on-screen caption (the headline band). The composer
 * marks each PNG it makes with a tEXt chunk (`hskrg:overlay`), and the draft meta records it
 * (ai_meta.imageOverlay). Approve reads either one, so no OCR is needed. No Node imports: the
 * root entry uses it.
 */
declare const OVERLAY_PNG_KEY = "hskrg:overlay";
/** PLAT-556: how the composer fitted the scene ({ fit, ratio, screenshot }). */
declare const FIT_PNG_KEY = "hskrg:fit";
/** Readable on a phone: at most this many characters in the burned headline. */
declare const OVERLAY_TEXT_MAX = 48;
/** Stored with the draft (ai_meta.imageOverlay). `url` ties it to the image it was burned into. */
type ImageOverlayStamp = {
    text: string;
    url: string;
};
/** Insert a tEXt chunk right after IHDR (so a short ranged read finds it). Non-PNG bytes are returned as is. */
declare function withPngText(png: Uint8Array, key: string, value: string): Uint8Array;
/** Value of a tEXt chunk before the first IDAT, or null. Works on a truncated (ranged) read. */
declare function readPngText(png: Uint8Array, key: string): string | null;
/**
 * The headline to burn into a text+image post: the writer's overlayText, else the first words of
 * the hook. At most OVERLAY_TEXT_MAX characters, never cut mid-word, no trailing punctuation.
 */
declare function postOverlayText(overlayText: string | null | undefined, fallback?: string | null): string;
/** A text+image post (single image or carousel): images, no video. */
declare function isTextImagePost(post: {
    imageUrls?: readonly string[] | null;
    videoUrl?: string | null;
    format?: string | null;
}): boolean;
/**
 * What the stored draft says about the first image's overlay: true (ours, with text), or null
 * when unknown (then Approve reads the PNG marker). An operator confirm counts as true.
 */
declare function imageOverlayFromMeta(aiMeta: Record<string, unknown> | null | undefined, imageUrl: string | null | undefined): boolean | null;
declare const IMAGE_OVERLAY_MESSAGE = "Image has no on-screen caption text. Use New image (site or gallery) so the headline band is added, or pick an image that already shows the caption.";
/** Shown (not blocking) where the brand has not wired Add caption yet (requireImageCaption off). */
declare const IMAGE_OVERLAY_WARNING = "No on-screen caption: add one when Add caption is available.";
/** What the composer wrote into the PNG (FIT_PNG_KEY), or null when the file has no record. */
type StillFitMark = {
    fit: string;
    ratio?: string;
    screenshot: boolean;
};
declare function readStillFit(png: Uint8Array): StillFitMark | null;
/** The still came from a screenshot or gallery capture (UI that must not be cropped). */
declare function isScreenshotStill(aiMeta: Record<string, unknown> | null | undefined): boolean;
declare const STILL_CROPPED_MESSAGE = "Screenshot is cover-cropped, so part of the page is cut off at the edges. Use Refit to platform canvas (framed on the brand background, nothing cropped) or Replace image.";
declare const STILL_UNVERIFIED_MESSAGE = "Screenshot has no framing record, so it may be cover-cropped (cut off at the edges). Use Refit to platform canvas or Replace image.";
/**
 * Framing problem for a still, or null. `mark` is the file's own fit record (null when absent).
 * A refit or operator replace recorded for this URL (ai_meta.imageFit) always passes.
 */
declare function stillFramingProblem(input: {
    aiMeta: Record<string, unknown> | null | undefined;
    imageUrl: string;
    mark: StillFitMark | null;
}): string | null;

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
};
/** Validate, dispatch to the channel adapter, and normalize any failure to a SocialPublishError. */
declare function publishSocialPost(post: SocialPost, creds: SocialCredentials, opts?: SocialRunOptions): Promise<SocialPublishResult>;
declare function removeSocialPost(channel: SocialChannel, externalId: string, creds: SocialCredentials, opts?: SocialRunOptions): Promise<void>;
type DueSocialPost = SocialPost & {
    id: string;
    /** Attempts including the one about to run. */
    attempts: number;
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
}
type SocialRunSummary = {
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
    /** When the row was last saved by a connect (updated_at). */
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

declare const YOUTUBE_THUMBNAIL_MAX_BYTES: number;
/** The slice of sharp this needs (`(await import('sharp')).default`). */
type ThumbnailSharpLike = (input: Buffer, options?: {
    failOn?: string;
}) => {
    rotate(): {
        resize(o: {
            width: number;
            height: number;
            fit: 'inside' | 'cover';
            withoutEnlargement: boolean;
            position?: string;
        }): {
            jpeg(o: {
                quality: number;
                mozjpeg?: boolean;
            }): {
                toBuffer(): Promise<Buffer>;
            };
        };
    };
};
type FittedThumbnail = {
    bytes: Uint8Array;
    contentType: 'image/jpeg' | 'image/png';
    /** Empty when the file was already under the limit. */
    note: string;
};
/** Content type from the bytes, then the URL. */
declare function thumbnailContentType(bytes: Uint8Array, url?: string): 'image/jpeg' | 'image/png';
/**
 * Bytes YouTube will take as a thumbnail (2 MB or less). Throws a plain message when the image
 * cannot be brought under the limit (no image encoder, or still too big at 1280x720 quality 48).
 */
declare function fitYouTubeThumbnail(input: ArrayBuffer | Uint8Array, opts?: {
    url?: string;
    maxBytes?: number;
    sharp?: ThumbnailSharpLike | null;
}): Promise<FittedThumbnail>;
/**
 * PLAT-618: the preflight seed check's 3-step remediation ladder for media.youtube-thumbnail-size.
 * Each step is a different change, tried on retries 1, 2 and 3; the check then re-measures the bytes.
 *  1. recompress: re-encode as JPEG at the same size (quality 85, then 78).
 *  2. resize: 16:9 at 1280x720 (YouTube's recommended size, never wider-than-source), quality 82, then 75.
 *  3. aggressive: 1280x720 at quality 65 down to 35; only if that is still over, 960x540 (below the
 *     1280 minimum we aim for, so the note says so).
 */
type YouTubeThumbnailStep = 1 | 2 | 3;
declare const YOUTUBE_THUMBNAIL_MIN_WIDTH = 1280;
type RemediatedThumbnail = {
    bytes: Uint8Array;
    contentType: 'image/jpeg';
    /** True when the result is at or under the limit. */
    fits: boolean;
    width: number | null;
    height: number | null;
    /** Plain words for the attempt log. */
    note: string;
};
/**
 * Apply one ladder step to the thumbnail bytes. Returns the first encode that fits, or the smallest
 * one (fits: false). Throws only when no image encoder (sharp) is available.
 */
declare function remediateYouTubeThumbnail(input: ArrayBuffer | Uint8Array, step: YouTubeThumbnailStep, opts?: {
    maxBytes?: number;
    sharp?: ThumbnailSharpLike | null;
}): Promise<RemediatedThumbnail>;
type UploadReadyThumbnail = {
    /** The bytes to send to thumbnails.set, or null: publish the video without a custom thumbnail. */
    thumb: FittedThumbnail | null;
    /** Plain words for the publish result when the thumbnail was skipped (a warning, never an error). */
    warning?: string;
};
/**
 * PLAT-609 (reopen): the publish-time thumbnail fix, for every brand, with no desk hook. Under the
 * limit the bytes go out untouched. Over it, the PLAT-618 ladder runs in memory (step 1 recompress,
 * step 2 resize to 1280x720, step 3 aggressive) and the first result under the limit is sent. When
 * nothing gets under (or no encoder is available), the result says so and the caller publishes the
 * video without the custom thumbnail. Never throws.
 */
declare function youtubeThumbnailForUpload(input: ArrayBuffer | Uint8Array, opts?: {
    url?: string;
    maxBytes?: number;
    sharp?: ThumbnailSharpLike | null;
}): Promise<UploadReadyThumbnail>;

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
 * PLAT-618 @hskrg/preflight: the types every Staff preflight shares.
 *
 * A check is a pass test plus a plain-language "how to pass" and a three-step remediation ladder.
 * The runner runs checks; the retry engine applies ladder step N to each failing check on retry N,
 * asks the caller to regenerate with those directives, and checks again. After 3 failed retries the
 * item is needs_review with, per failing check: why it failed, why it cannot pass automatically,
 * and what it takes to pass.
 */
/** What was produced. P1 covers social (post-text, image, video); blog and email come in P2/P3. */
type PreflightKind = 'post-text' | 'image' | 'video' | 'blog' | 'email';
/**
 * Why an item cannot pass on its own (Rob, 11/30). Every failing check and every ladder step that
 * did not fix it names one of these.
 */
type PreflightBlocker = 'source-material' | 'missing-asset' | 'channel-or-brand-rule' | 'account-or-connection' | 'missing-generator-option' | 'unknown';
declare const PREFLIGHT_BLOCKER_LABEL: Record<PreflightBlocker, string>;
/**
 * One machine-readable instruction for the generator, e.g. { kind: 'video', set: { kenBurns: 'off' } }.
 * `kind` names the part of the item it changes (video, image, text, link, schedule, post, thumbnail, publish).
 */
type PreflightDirective = {
    kind: 'video' | 'image' | 'text' | 'link' | 'schedule' | 'post' | 'thumbnail' | 'publish';
    set: Record<string, string | number | boolean>;
};
/** What the item is and where it goes. */
type PreflightTarget = {
    kind: PreflightKind;
    channel?: string;
};
/** The result of one check's pass test. `reason` is plain language, measured against the limit. */
type PreflightCheckResult = {
    pass: boolean;
    /** The measured value, e.g. 1.4 (px), 84 (characters), '1080x1080'. */
    measured?: string | number | boolean | null;
    /** The limit it was measured against, e.g. 0.5, 70, '1200x627'. */
    limit?: string | number | null;
    /** Plain words, e.g. "Frame jitter 1.40 px, limit 0.5 px." Required on a fail. */
    reason: string;
    /** Why it cannot pass on its own, when the check knows better than the ladder step. */
    blocker?: PreflightBlocker;
    /** True when the check could not measure (no ffmpeg, unreadable file). Counts as a pass. */
    skipped?: boolean;
};
/** One rung of a check's remediation ladder. */
type PreflightLadderStep = {
    /** Plain words for what this retry changes, e.g. "Supersample the pan 8x". */
    label: string;
    directives: PreflightDirective[];
    /** If this step still fails, the most likely blocker. */
    blocker: PreflightBlocker;
};
type PreflightCheck<I = unknown> = {
    id: string;
    version: number;
    /** Short name for the desk and the board card. */
    title: string;
    appliesTo: {
        kinds: readonly PreflightKind[];
        /** Omit for every channel. */
        channels?: readonly string[];
    };
    run(input: I): PreflightCheckResult | Promise<PreflightCheckResult>;
    /** The exact pass criteria in plain language. */
    howToPass: string;
    /** A suggested manual fix for an operator. */
    manualFix: string;
    /** Exactly three distinct steps, tried in order on retries 1, 2 and 3. */
    ladder: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
};
/** One failing check in one attempt. */
type PreflightFailure = {
    checkId: string;
    version: number;
    title: string;
    measured: string | number | boolean | null;
    limit: string | number | null;
    reason: string;
    blocker: PreflightBlocker;
};
/** The ladder step one retry applied for one check. */
type PreflightStepApplied = {
    checkId: string;
    step: 1 | 2 | 3;
    label: string;
};
/** What the generator reports back for one directive it could not apply. */
type PreflightUnsupported = {
    directive: PreflightDirective;
    reason: string;
    blocker?: PreflightBlocker;
};
type PreflightAttempt = {
    /** 0 = the first check, 1..3 = retries. */
    n: number;
    at: string;
    directives: PreflightDirective[];
    steps: PreflightStepApplied[];
    failures: PreflightFailure[];
    /** Directives the generator could not apply, with why. */
    unsupported?: PreflightUnsupported[];
    /** The raw error when regenerate threw (secrets stripped). */
    error?: string;
};
/** Rob's three parts, per failing check. */
type PreflightReviewItem = {
    checkId: string;
    version: number;
    title: string;
    /** 1. Why it failed: measured vs limit, in plain words. */
    whyFailed: string;
    measured: string | number | boolean | null;
    limit: string | number | null;
    /** 2. Why it cannot pass automatically: each retry, what it changed, why it still failed. */
    whyNotAutomatic: {
        blocker: PreflightBlocker;
        summary: string;
        retries: Array<{
            n: number;
            changed: string;
            stillFailed: string;
            blocker: PreflightBlocker;
        }>;
    };
    /** 3. What it takes to pass: the exact criteria plus a suggested manual fix. */
    whatItTakes: {
        criteria: string;
        manualFix: string;
    };
};
type PreflightOverride = {
    by: string;
    at: string;
    reason: string;
    fingerprint: string;
};
type PreflightStatus = 'passed' | 'needs_review';
/** Stored on the item (social: ai_meta.preflight). */
type PreflightRecord = {
    schema: 1;
    status: PreflightStatus;
    target: PreflightTarget;
    /** Content fingerprint the record was made for. A changed item needs a new preflight. */
    fingerprint: string;
    /** id@version of every check that ran. */
    checks: string[];
    attempts: PreflightAttempt[];
    /** Per failing check (needs_review only). */
    review: PreflightReviewItem[];
    /** Plain "how to pass" lines for the failing checks (needs_review only). */
    howToPass: string[];
    at: string;
    /** An owner passed it from review with a written reason (audited). */
    override?: PreflightOverride;
};

/** Stable text for a directive list: order-free, so the same set always compares equal. */
declare function directivesKey(directives: readonly PreflightDirective[]): string;
/** Throws when a check is not a valid registry entry (id, version, 3 distinct ladder steps, texts). */
declare function assertPreflightCheck(check: PreflightCheck<never>): void;
type PreflightRegistry<I> = {
    register(check: PreflightCheck<I>): PreflightRegistry<I>;
    get(id: string): PreflightCheck<I> | undefined;
    all(): PreflightCheck<I>[];
    /** Checks that apply to this kind and channel, in registration order. */
    forTarget(kind: PreflightKind, channel?: string): PreflightCheck<I>[];
};
declare function createPreflightRegistry<I>(checks?: readonly PreflightCheck<I>[]): PreflightRegistry<I>;

declare const PREFLIGHT_MAX_RETRIES = 3;
/** Strip bearer tokens and query secrets from a raw error before it is stored or filed. */
declare function safePreflightText(text: string, max?: number): string;
type PreflightRunResult = {
    pass: boolean;
    /** id@version of every check that ran. */
    checks: string[];
    failures: PreflightFailure[];
};
/** Run every check that applies to the target once. A check that throws is a fail (blocker unknown). */
declare function runPreflight<I>(registry: PreflightRegistry<I>, input: I, target: PreflightTarget): Promise<PreflightRunResult>;
/** What the caller's regenerate returns: the new item, and any directive it could not apply. */
type PreflightRegenerateResult<I> = {
    input: I;
    unsupported?: PreflightUnsupported[];
};
type PreflightRegenerate<I> = (directives: PreflightDirective[], failures: PreflightFailure[], ctx: {
    attempt: number;
    input: I;
    steps: PreflightStepApplied[];
}) => Promise<PreflightRegenerateResult<I>>;
type PreflightRetryOptions<I> = {
    registry: PreflightRegistry<I>;
    input: I;
    target: PreflightTarget;
    /** Content fingerprint of an item (stored on the record). Defaults to '' (caller sets it). */
    fingerprint?: (input: I) => string;
    /** Make the item again with these directives. Omit to only check (no retries). */
    regenerate?: PreflightRegenerate<I>;
    maxRetries?: number;
    now?: () => Date;
};
type PreflightRetryResult<I> = {
    record: PreflightRecord;
    input: I;
};
/**
 * Pick the directives for retry `n`: ladder step n for each failing check. If that exact set was
 * already tried, move each failing check up its ladder until the set is new. Returns null when
 * every remaining combination repeats an earlier retry (the engine then stops: a retry may never
 * repeat identical directives).
 */
declare function nextDirectives<I>(registry: PreflightRegistry<I>, failures: readonly PreflightFailure[], n: number, tried: ReadonlySet<string>, usedSteps: Map<string, number>): {
    directives: PreflightDirective[];
    steps: PreflightStepApplied[];
    key: string;
} | null;
/**
 * The retry engine. Check; on a fail, up to 3 retries, each applying the next ladder step per
 * failing check and calling `regenerate`. Never repeats an identical directive set. Ends passed or
 * needs_review with the full review record.
 */
declare function runPreflightWithRetries<I>(opts: PreflightRetryOptions<I>): Promise<PreflightRetryResult<I>>;
/** "Measured 1.4, limit 0.5." style tail when the reason does not already carry the numbers. */
declare function whyFailedText(f: Pick<PreflightFailure, 'reason' | 'measured' | 'limit'>): string;
declare function buildPreflightRecord<I>(opts: {
    registry: PreflightRegistry<I>;
    target: PreflightTarget;
    attempts: PreflightAttempt[];
    checks: string[];
    pass: boolean;
    fingerprint: string;
    at?: Date;
}): PreflightRecord;

/** Shortest written reason an owner override accepts. */
declare const PREFLIGHT_OVERRIDE_REASON_MIN = 10;
/** FNV-1a 32-bit, hex. Browser and Node, no crypto import. */
declare function preflightHash(text: string): string;
/** Read a stored record (e.g. ai_meta.preflight), or null when missing or not a record. */
declare function readPreflightRecord(raw: unknown): PreflightRecord | null;
type PreflightGate = {
    ok: true;
    via: 'passed' | 'override';
} | {
    ok: false;
    reason: string;
    stale?: boolean;
};
/**
 * May this item be approved or published? Only with a record for this exact content that passed,
 * or an owner override (written reason) made for this exact content.
 */
declare function preflightGate(record: PreflightRecord | null, fingerprint: string): PreflightGate;
/** An owner passes an item from review. Throws without a written reason. Returns the new record. */
declare function overridePreflight(record: PreflightRecord, input: {
    by: string;
    reason: string;
    fingerprint: string;
    at?: Date;
}): PreflightRecord;
/** The three parts for one check, as plain text lines (desk, board card, notifications). */
declare function reviewItemLines(item: PreflightReviewItem): string[];
/** Markdown body for the board card and alert: the item link, then the three parts per check. */
declare function renderPreflightMarkdown(record: PreflightRecord, item: {
    title: string;
    url?: string;
    id: string;
    brand?: string;
    desk?: string;
}): string;

/**
 * PLAT-618: the social preflight checks. Every check that already existed on the desks (PLAT-545
 * shake, PLAT-597 render version, PLAT-548 caption, PLAT-556 framed stills, PLAT-476 channel
 * aspect, PLAT-563 YouTube title and channel policy, PLAT-609 public path and Pavilion GBP off,
 * PLAT-597b shared video, YouTube thumbnail cap, one post per channel per day, UTM links, the
 * Pavilion marketing ban) is wrapped here as a registry entry with a version, a pass test, a
 * plain-language "how to pass" and a 3-step remediation ladder of generator directives.
 *
 * Checks are pure: anything that needs the network or ffmpeg (shake, PNG markers, image sizes,
 * thumbnail bytes) is measured first into `facts` (see facts.ts). A fact that could not be
 * measured skips that check rather than failing it, exactly as the desks did before.
 */

/** The post as the desk stores it (createSocialStore toPost shape; extra fields are ignored). */
type SocialPreflightPost = {
    id: string;
    workspaceId?: string;
    channel: string;
    format: string;
    caption: string;
    title?: string;
    linkUrl?: string;
    imageUrls: string[];
    videoUrl?: string;
    scheduledAt?: string | null;
    status?: string;
    aiMeta?: Record<string, unknown> | null;
};
/** Another post on the same desk (for one-per-day and shared-video). */
type SocialPreflightSibling = {
    id: string;
    channel: string;
    status: string;
    scheduledAt?: string | null;
    videoUrl?: string | null;
};
/** Per-brand rules. Everything is optional; omitted rules are off. */
type SocialPreflightBrand = {
    /** Channels this workspace posts to (Pavilion: no google_business). Omit for all. */
    allowedChannels?: readonly string[];
    /** 'pavilion': the PLAT marketing ban on Stone Hill, SHMS, Riverside... */
    marketingBan?: 'pavilion' | null;
    /**
     * Links must already carry utm_source. Default false: the scheduled publisher adds UTM tags to
     * any link without them (scheduler withPublishUtm), so only invalid or non-public links fail.
     */
    requireUtm?: boolean;
    /** PLAT-548: text+image posts must carry our on-screen caption. */
    requireImageCaption?: boolean;
    /** PLAT-556: screenshot stills must be framed, never cover-cropped. */
    requireFramedStills?: boolean;
    /** Desks whose YouTube title is the first caption line (Rob Referrals). */
    captionTitle?: boolean;
    /** Day boundary for one-per-channel-per-day. Default America/New_York. */
    timeZone?: string;
    /** Brand home page, for the link ladder (step 2). */
    homeUrl?: string;
    /** UTM campaign (default 'staff'). */
    utmCampaign?: string;
    /**
     * PLAT-638 brand fit: this post's fleet brand ('pavilion' | 'businessrocket' | 'auraflux'). The
     * copy must not name or target another fleet brand. Omit to turn the check off (RCG).
     */
    brandKey?: string | null;
    /** Terms this brand also uses, so they never count against it. */
    brandOwnTerms?: readonly string[];
    /** More names that must not appear (a client's competitors). */
    brandOtherBrands?: ReadonlyArray<{
        brand: string;
        terms: readonly string[];
    }>;
};
/** Measured before the checks run. undefined / null = not measured (the check is skipped). */
type SocialPreflightFacts = {
    /** PLAT-545 frame jitter (px) on the attached video. */
    videoShake?: {
        score: number;
    } | null;
    /** PLAT-548: the first image carries our on-screen caption. */
    imageOverlay?: boolean | null;
    /** PLAT-556: why the still's framing is off, '' when fine. */
    stillProblem?: string | null;
    /** PLAT-476 creative validator errors at Approve (aspect, pixels, duration, caps). */
    creativeErrors?: Array<{
        message: string;
    }> | null;
    /** YouTube thumbnail size in bytes. */
    thumbnailBytes?: number | null;
    /** HTTP status of each media URL (PLAT-609 public, readable). */
    mediaStatus?: Record<string, number> | null;
    /**
     * PLAT-638: why an Instagram still is clipped ('' when framed). Measured for every Instagram
     * image post, whatever the brand's framed-still switch says.
     */
    instagramFraming?: string | null;
    /**
     * PLAT-638: set only after a publish call. ok false = the platform gave no post id or live link
     * (the post must not show as Published). Undefined before publish (the check skips).
     */
    publishProof?: {
        ok: boolean;
        reason?: string;
        externalId?: string;
        url?: string;
    } | null;
    /**
     * PLAT-636: set only for Republish now (republishDuplicateGuard). ok false = a network of the post
     * already has a platform id or live link, or an upload whose result was never saved. Undefined
     * otherwise (the check skips).
     */
    republishGuard?: {
        ok: boolean;
        reason?: string;
    } | null;
};
/**
 * - draft: right after Write / Fill. Copy and schedule checks only; media comes later.
 * - approve: Approve and after Make video / New image. Everything.
 * - publish: Publish now. Everything, and media must already be on the approved (public) path.
 */
type SocialPreflightStage = 'draft' | 'approve' | 'publish';
type SocialPreflightInput = {
    post: SocialPreflightPost;
    stage: SocialPreflightStage;
    brand?: SocialPreflightBrand;
    siblings?: readonly SocialPreflightSibling[];
    facts?: SocialPreflightFacts;
    env?: Record<string, string | undefined>;
};
type SocialCheck = PreflightCheck<SocialPreflightInput>;
/** The preflight kind of a post at a stage (draft: copy only). */
declare function socialPreflightKind(post: SocialPreflightPost, stage: SocialPreflightStage): PreflightKind;
declare const channelPolicyCheck: SocialCheck;
declare const youtubeTitleCheck: SocialCheck;
declare const linkUtmCheck: SocialCheck;
declare const marketingBanCheck: SocialCheck;
declare const channelAllowedCheck: SocialCheck;
declare const onePerDayCheck: SocialCheck;
declare const publicPathCheck: SocialCheck;
declare const sharedVideoCheck: SocialCheck;
declare const shakeCheck: SocialCheck;
declare const renderVersionCheck: SocialCheck;
declare const captionRequiredCheck: SocialCheck;
declare const framedStillCheck: SocialCheck;
declare const channelAspectCheck: SocialCheck;
declare const thumbnailSizeCheck: SocialCheck;
declare const brandFitCheck: SocialCheck;
declare const instagramFramingCheck: SocialCheck;
declare const publishPlatformIdCheck: SocialCheck;
/**
 * PLAT-636: Republish now never sends a network that is already live (or may be). The 11/30 BR
 * YouTube + TikTok Short went live on YouTube, Staff lost the id, and a second Republish would have
 * uploaded it twice. Every brand's Republish runs this before anything is queued.
 */
declare const publishNoDuplicateCheck: SocialCheck;
/**
 * PLAT-636: the refusal text for Republish now when publish.no-duplicate fails: the check id and
 * version, why, and how to pass. null when the guard passes.
 */
declare function republishNoDuplicateRefusal(guard: {
    ok: boolean;
    reason?: string;
} | null | undefined): string | null;
/** GBP hashtags are part of post.channel-policy (prePublishCheck); exported for the desk wording. */
declare function gbpHashtagReason(caption: string): string | null;
declare const SOCIAL_PREFLIGHT_CHECKS: readonly SocialCheck[];
/** The shared social registry (built once). */
declare function socialPreflightRegistry(): PreflightRegistry<SocialPreflightInput>;

/**
 * PLAT-618: turn preflight directives into changes on a social post.
 *
 * Text, link and schedule directives are applied here (deterministic, no paid call): word-boundary
 * title truncate, hashtag strip and caption trim, dropping sentences with banned names, UTM tags,
 * next free day. Media and rewrite directives go to the desk's generator hooks (the same calls
 * Make video, Refit, Gallery, Add caption and Write already make). A directive with no hook comes
 * back as unsupported with the reason, so the review record can say "missing generator option".
 */

type Patch = Partial<SocialPreflightPost>;
/** What a desk can do on request. Each returns the changed fields (or the whole post). */
type SocialGeneratorHooks = {
    /** Regenerate copy. field 'title' with titleMax / titleTemplate, or rewrite: 'channel-rules' | 'avoid-banned-terms'. */
    rewriteText?(post: SocialPreflightPost, opts: {
        field?: 'title' | 'caption';
        titleMax?: number;
        titleTemplate?: string;
        rewrite?: string;
        avoidTerms?: string[];
    }): Promise<Patch>;
    /** Make the video again (renderSocialVideo `motion`, a scene-order seed, or a fresh script). */
    renderVideo?(post: SocialPreflightPost, opts: {
        motion?: SocialVideoMotion;
        seed?: string;
        freshScript?: boolean;
    }): Promise<Patch>;
    /** Move media to the approved public path ('approved') or upload it again ('reupload'). */
    promoteMedia?(post: SocialPreflightPost, mode: 'approved' | 'reupload'): Promise<Patch>;
    /** Copy the video to a key of its own for this post. */
    copyVideo?(post: SocialPreflightPost): Promise<Patch>;
    /** Add caption band to the first image (refit first when asked). */
    addCaption?(post: SocialPreflightPost, opts: {
        refit?: boolean;
    }): Promise<Patch>;
    /** Refit the first image: 'framed' (whole still on the brand background) or 'canvas' (exact channel size). */
    refitImage?(post: SocialPreflightPost, mode: 'framed' | 'canvas'): Promise<Patch>;
    pickGalleryImage?(post: SocialPreflightPost, opts: {
        exactSize?: boolean;
        avoid?: string;
    }): Promise<Patch>;
    /** New image (AI or composed). Off on desks that do not generate images. */
    generateImage?(post: SocialPreflightPost, opts: {
        exactSize?: boolean;
        addCaption?: boolean;
    }): Promise<Patch>;
    /** Desk-owned thumbnail fix (takes the ladder step). When given, the package ladder below is not used. */
    fixThumbnail?(post: SocialPreflightPost, opts: {
        step?: number;
        quality?: number;
        resize?: string;
        source?: string;
        aggressive?: boolean;
    }): Promise<Patch>;
    /**
     * PLAT-618 thumbnail ladder: the package re-encodes the thumbnail (sharp) for the step, and the desk
     * stores the new bytes and returns the patch (usually aiMeta with the new thumbnailUrl).
     */
    storeThumbnail?(post: SocialPreflightPost, file: {
        bytes: Uint8Array;
        contentType: 'image/jpeg';
        note: string;
    }): Promise<Patch>;
    /** Read the current thumbnail. Default: fetch(url). */
    loadThumbnail?(post: SocialPreflightPost, url: string): Promise<Uint8Array>;
    /** The image encoder for the thumbnail ladder. Default: import('sharp'); null = none. */
    thumbnailEncoder?: ThumbnailSharpLike | null;
    /** Move the post to another channel, or hold it by hand. */
    retarget?(post: SocialPreflightPost, mode: string): Promise<Patch>;
    /** Switch the post to the channel's default format. */
    conformFormat?(post: SocialPreflightPost): Promise<Patch>;
    /**
     * PLAT-638: find the platform post id / live link of a post that was sent ('platform' reads the
     * publish or Buffer post back, 'channel-search' looks for it on the channel). Never sends again.
     * Return aiMeta.publishProof ({ ok, externalId, url }) in the patch when found.
     */
    readBackPublish?(post: SocialPreflightPost, mode: 'platform' | 'channel-search'): Promise<Patch>;
};
type SocialApplyResult = {
    post: SocialPreflightPost;
    unsupported: PreflightUnsupported[];
    applied: string[];
    /** Facts the applier measured itself (the new thumbnail's byte size), merged over re-gathered facts. */
    facts?: Partial<SocialPreflightFacts>;
};
/** Cut at the last word boundary at or under `max`, without trailing punctuation. */
declare function truncateAtWord(text: string, max: number): string;
/** Remove #hashtags outside URLs. */
declare function stripHashtags(text: string): string;
/** Drop every sentence (or line) that names a banned Pavilion term. */
declare function dropBannedSentences(text: string): string;
/** The first day from `startDays` on (same time of day) with no occupying post on this channel. */
declare function nextFreeDay(post: SocialPreflightPost, siblings: readonly SocialPreflightSibling[], startDays: number, timeZone?: string): string | null;
/** Apply one retry's directives to the post. Never throws for a missing hook; a hook error throws. */
declare function applySocialDirectives(input: SocialPreflightInput, directives: readonly PreflightDirective[], hooks?: SocialGeneratorHooks): Promise<SocialApplyResult>;

/**
 * PLAT-618: run social preflight on one post, with up to 3 different retries, and keep the record.
 *
 * Desks call preflightSocialPost after Write / Fill (stage draft), after Make video / New image
 * (stage approve, with hooks so retries can re-render or re-pick), and createSocialStore runs it at
 * Approve when the stored record is missing or stale (check only). Approve and Publish now refuse a
 * post without a passing record for its current content unless an owner override exists.
 */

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
    /** Generator hooks for media retries. Text / link / schedule retries need none. */
    hooks?: SocialGeneratorHooks;
    /** false = check only, no retries (Approve on a stale record). Default true. */
    retry?: boolean;
    env?: Record<string, string | undefined>;
    /** File or update the item's board card on needs_review. */
    notify?: SocialPreflightNotify;
    now?: () => Date;
};
type PreflightSocialPostResult = {
    record: PreflightRecord;
    /** The post after any retries (unchanged when it passed first time). */
    post: SocialPreflightPost;
    changed: boolean;
};
declare function preflightSocialPost(opts: PreflightSocialPostOptions): Promise<PreflightSocialPostResult>;
/** File (or comment on) the item's board card with the three parts per failing check. */
declare function announceNeedsReview(record: PreflightRecord, post: SocialPreflightPost, notify: SocialPreflightNotify): Promise<void>;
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
}): Promise<PreflightSocialPostResult & {
    proof: {
        ok: boolean;
        reason?: string;
        externalId?: string;
        url?: string;
    };
}>;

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

export { type PreflightCheckResult as $, AVERAGE_HASH_MAX_DISTANCE as A, type BufferSentLinkState as B, CAPTION_MATCH_MIN as C, type DeskLogInput as D, type FittedThumbnail as E, FIT_PNG_KEY as F, type FleetBrandFit as G, IMAGE_OVERLAY_WARNING as H, IMAGE_OVERLAY_MESSAGE as I, type ImageOverlayStamp as J, type LiveLinkBackfillPlan as K, LIVE_LINK_GRACE_MINUTES as L, type LiveLinkBackfillRow as M, OVERLAY_TEXT_MAX as N, OVERLAY_PNG_KEY as O, PREFLIGHT_BLOCKER_LABEL as P, PREFLIGHT_MAX_RETRIES as Q, PREFLIGHT_OVERRIDE_REASON_MIN as R, PUBLISH_LOG_MAX as S, PUBLISH_REASON_MIN as T, type PlatformObservation as U, type PlatformPostProof as V, type PreflightAttempt as W, type PreflightBlocker as X, type YoutubeTitleContext as Y, type PreflightCardSink as Z, type PreflightCheck as _, type BrandFitHit as a, VERIFY_DEFAULT_WINDOW_HOURS as a$, type PreflightDirective as a0, type PreflightFailure as a1, type PreflightGate as a2, type PreflightKind as a3, type PreflightLadderStep as a4, type PreflightOverride as a5, type PreflightRecord as a6, type PreflightRegenerate as a7, type PreflightRegenerateResult as a8, type PreflightRegistry as a9, type SocialAdapterMap as aA, type SocialApplyResult as aB, type SocialChannelRule as aC, type SocialCheck as aD, type SocialCheckStage as aE, type SocialFailure as aF, type SocialFixField as aG, type SocialGeneratorHooks as aH, type SocialMediaNeed as aI, type SocialPrePublishFlag as aJ, type SocialPrePublishHold as aK, type SocialPrePublishResult as aL, type SocialPreflightBrand as aM, type SocialPreflightFacts as aN, type SocialPreflightInput as aO, type SocialPreflightNotify as aP, type SocialPreflightPost as aQ, type SocialPreflightSibling as aR, type SocialPreflightStage as aS, type SocialRunOptions as aT, type SocialRunSummary as aU, type SocialSchedulerStore as aV, type StillFitMark as aW, type ThumbnailSharpLike as aX, UNPUBLISHED_SOCIAL_WORKSPACES as aY, type UploadReadyThumbnail as aZ, VERIFY_BACKFILL_DAYS as a_, type PreflightRetryOptions as aa, type PreflightRetryResult as ab, type PreflightReviewItem as ac, type PreflightRunResult as ad, type PreflightSocialPostOptions as ae, type PreflightSocialPostResult as af, type PreflightStatus as ag, type PreflightStepApplied as ah, type PreflightTarget as ai, type PreflightUnsupported as aj, type PublishLogEntry as ak, type PublishNowCheck as al, type PublishNowKind as am, type RemediatedThumbnail as an, type RepublishDuplicateGuard as ao, type RepublishLiveCopy as ap, type RepublishWhy as aq, type RollbackPlan as ar, type RowPublishVerdict as as, SOCIAL_CHANNEL_RULES as at, SOCIAL_MAX_ATTEMPTS as au, SOCIAL_PREFLIGHT_CHECKS as av, SOCIAL_RUN_BUDGET_MS as aw, SOCIAL_UNVERIFIED_CODE as ax, STILL_CROPPED_MESSAGE as ay, STILL_UNVERIFIED_MESSAGE as az, type BrandFitRules as b, framedStillCheck as b$, VERIFY_GRACE_MINUTES as b0, VERIFY_ON_OPEN_MIN_INTERVAL_MS as b1, VERIFY_ON_OPEN_WAIT_MS as b2, VERIFY_ROLLBACK_CAP as b3, type VerifiablePost as b4, type VerifierStore as b5, type VerifierSummary as b6, type VerifyLookupCreds as b7, type VerifyMedia as b8, type VerifyOnOpenResult as b9, buildPreflightRecord as bA, captionOverlap as bB, captionRequiredCheck as bC, captionTitleLine as bD, channelAllowedCheck as bE, channelAspectCheck as bF, channelPolicyCheck as bG, connectionDirectoryRow as bH, connectionExpiry as bI, connectionInvalidated as bJ, connectionInvalidationEvents as bK, createPreflightRegistry as bL, deskDailyCounts as bM, deskEventLabel as bN, deskLogSchemaSql as bO, deskStep as bP, directivesKey as bQ, draftYoutubeSeo as bR, dropBannedSentences as bS, dropOffBrandSentences as bT, duplicateHashtags as bU, filterDeskEvents as bV, findOffBrandTerms as bW, findYoutubeInternalPageName as bX, fitYouTubeThumbnail as bY, flagUnverifiedPublish as bZ, fleetBrandKeyOf as b_, type VerifyResult as ba, type VerifyState as bb, YOUTUBE_CATEGORY_SCIENCE_TECH as bc, YOUTUBE_INTERNAL_PAGE_NAMES as bd, YOUTUBE_PLATFORM_TITLE_MAX as be, YOUTUBE_STAFF_NAV_SECTION_LABELS as bf, YOUTUBE_THUMBNAIL_MAX_BYTES as bg, YOUTUBE_THUMBNAIL_MIN_WIDTH as bh, YOUTUBE_TITLE_MAX as bi, type YouTubeThumbnailStep as bj, type YoutubeSeoDraftInput as bk, announceNeedsReview as bl, announcePreflightOverride as bm, appClientKeyName as bn, applyRollback as bo, applySocialDirectives as bp, assertPreflightCheck as bq, assessPublishedPost as br, averageHash as bs, averageHashDistance as bt, brandFitCheck as bu, brandFitHoldReason as bv, brandPublishNowCheck as bw, bufferSentLinkState as bx, buildConnectionDirectory as by, buildDeskEvent as bz, type ConnectionDirectory as c, safePreflightText as c$, gbpHashtagReason as c0, imageOverlayFromMeta as c1, instagramFramingCheck as c2, isDemoSocialWorkspace as c3, isFalsePublished as c4, isForcedHandPostChannel as c5, isOverduePost as c6, isScreenshotStill as c7, isTextImagePost as c8, lateBy as c9, preflightSocialPost as cA, publicPathCheck as cB, publishNoDuplicateCheck as cC, publishPlatformIdCheck as cD, publishSocialPost as cE, readPngText as cF, readPreflightRecord as cG, readPublishLog as cH, readSocialPrePublishHold as cI, readStillFit as cJ, redactDeskMeta as cK, redactDeskSecrets as cL, remediateYouTubeThumbnail as cM, removeSocialPost as cN, renderPreflightMarkdown as cO, renderVersionCheck as cP, replaceYoutubeDescriptionHook as cQ, republishDuplicateGuard as cR, republishEligibility as cS, republishNoDuplicateRefusal as cT, resetVerifyOnDeskOpen as cU, reviewItemLines as cV, runDueSocialPosts as cW, runPreflight as cX, runPreflightWithRetries as cY, runPublishVerifier as cZ, safeConnectionIdentity as c_, linkUtmCheck as ca, liveLinkOverdue as cb, loggedSchedulerStore as cc, lookupBufferPost as cd, lookupFacebookPost as ce, lookupInstagramMedia as cf, lookupYouTubeVideo as cg, marketingBanCheck as ch, mediaProblems as ci, nextDirectives as cj, nextFreeDay as ck, normalizeCaption as cl, observePublishedPost as cm, onePerDayCheck as cn, openDeskDiscrepancies as co, overridePreflight as cp, parseConnectionDirectoryRows as cq, planFalsePublishedRollback as cr, planLiveLinkBackfill as cs, platformPostProof as ct, platformPostUrl as cu, postOverlayText as cv, prePublishCheck as cw, preflightCardSink as cx, preflightGate as cy, preflightHash as cz, type ConnectionDirectoryRow as d, setPreflightCardSink as d0, shakeCheck as d1, sharedVideoCheck as d2, socialFixFieldFor as d3, socialHoldReason as d4, socialPrePublishHold as d5, socialPreflightFingerprint as d6, socialPreflightGate as d7, socialPreflightKind as d8, socialPreflightRecordOf as d9, youtubeTags as dA, youtubeThumbnailForUpload as dB, youtubeTitle as dC, youtubeTitleBlocked as dD, youtubeTitleCheck as dE, youtubeTitleCount as dF, socialPreflightRegistry as da, socialRetryDelayMinutes as db, socialRowPublishVerdict as dc, socialVideoQuietHours as dd, stillFramingProblem as de, storedLiveLink as df, stripHashtags as dg, thumbnailContentType as dh, thumbnailSizeCheck as di, truncateAtWord as dj, validateSocialPost as dk, verifyOnDeskOpen as dl, verifyTarget as dm, whyFailedText as dn, withCaptionTitleLine as dp, withPlatformPostUrl as dq, withPngText as dr, withPreflightRecord as ds, withPublishLog as dt, withSocialUtm as du, withoutBufferOwnedConnections as dv, youtubeCaptionTitleProblem as dw, youtubeCategoryId as dx, youtubeChapterLines as dy, youtubeSeoFromAiMeta as dz, type ConnectionInvalidationEvent as e, type ConnectionSourceStatus as f, DEFAULT_SOCIAL_ADAPTERS as g, DEMO_SOCIAL_WORKSPACES as h, DESK_LOG_ACTIONS as i, DESK_LOG_DESKS as j, DESK_LOG_OUTCOMES as k, DESK_LOG_PROBLEM_OUTCOMES as l, DESK_STEPS as m, type DeskDailyCount as n, type DeskDiscrepancy as o, type DeskLogAction as p, type DeskLogDesk as q, type DeskLogEvent as r, type DeskLogFilter as s, type DeskLogOutcome as t, type DeskLogWriter as u, type DeskStep as v, type DeskStepInput as w, type DeskWrite as x, type DueSocialPost as y, FLEET_BRAND_FIT as z };
