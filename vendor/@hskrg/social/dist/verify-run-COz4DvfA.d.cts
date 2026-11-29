import { e as SocialChannel, b as SocialProvider, f as SocialFormat, k as SocialPost, g as SocialAdapter, a as SocialErrorCode, d as SocialContext, c as SocialCredentials, l as SocialPublishResult, S as SocialFetch } from './types-DBtTp6rW.cjs';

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

type SocialAdapterMap = Partial<Record<SocialChannel, SocialAdapter>>;
declare const DEFAULT_SOCIAL_ADAPTERS: SocialAdapterMap;
type SocialRunOptions = SocialContext & {
    adapters?: SocialAdapterMap;
    /** Media probe for the creative validator (HEAD / ranged GET). Defaults to global fetch. */
    probeFetch?: typeof fetch;
    /** Set false only in tests that stub adapters with fake media URLs. */
    creativeCheck?: boolean;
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
};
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
 * Publish now / Republish now for the brand social queues (PLAT-481 brand part, decision A on the
 * card). The Rob Referrals desk has its own weekly caps (platform lib/referrals/rob-caps.ts).
 * Brand queues have no weekly publish cap, so this covers what they share: a required reason,
 * the approval rule, video quiet hours (11 PM to 3 AM Eastern), Overdue, and a history kept in
 * the post's ai_meta.publishLog. Pure.
 */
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

export { type SocialPrePublishHold as $, AVERAGE_HASH_MAX_DISTANCE as A, PUBLISH_REASON_MIN as B, CAPTION_MATCH_MIN as C, type DeskLogInput as D, type PlatformObservation as E, FIT_PNG_KEY as F, type PublishLogEntry as G, type PublishNowCheck as H, IMAGE_OVERLAY_MESSAGE as I, type PublishNowKind as J, type RollbackPlan as K, SOCIAL_MAX_ATTEMPTS as L, SOCIAL_RUN_BUDGET_MS as M, STILL_CROPPED_MESSAGE as N, OVERLAY_PNG_KEY as O, PUBLISH_LOG_MAX as P, STILL_UNVERIFIED_MESSAGE as Q, type RepublishWhy as R, SOCIAL_CHANNEL_RULES as S, type SocialAdapterMap as T, type SocialChannelRule as U, type SocialCheckStage as V, type SocialFailure as W, type SocialFixField as X, type YoutubeTitleContext as Y, type SocialMediaNeed as Z, type SocialPrePublishFlag as _, type ConnectionDirectory as a, observePublishedPost as a$, type SocialPrePublishResult as a0, type SocialRunOptions as a1, type SocialRunSummary as a2, type SocialSchedulerStore as a3, type StillFitMark as a4, UNPUBLISHED_SOCIAL_WORKSPACES as a5, VERIFY_BACKFILL_DAYS as a6, VERIFY_DEFAULT_WINDOW_HOURS as a7, VERIFY_GRACE_MINUTES as a8, VERIFY_ON_OPEN_MIN_INTERVAL_MS as a9, connectionDirectoryRow as aA, connectionExpiry as aB, connectionInvalidated as aC, connectionInvalidationEvents as aD, deskDailyCounts as aE, deskEventLabel as aF, deskLogSchemaSql as aG, deskStep as aH, draftYoutubeSeo as aI, duplicateHashtags as aJ, filterDeskEvents as aK, findYoutubeInternalPageName as aL, imageOverlayFromMeta as aM, isDemoSocialWorkspace as aN, isFalsePublished as aO, isForcedHandPostChannel as aP, isOverduePost as aQ, isScreenshotStill as aR, isTextImagePost as aS, lateBy as aT, loggedSchedulerStore as aU, lookupBufferPost as aV, lookupFacebookPost as aW, lookupInstagramMedia as aX, lookupYouTubeVideo as aY, mediaProblems as aZ, normalizeCaption as a_, VERIFY_ON_OPEN_WAIT_MS as aa, VERIFY_ROLLBACK_CAP as ab, type VerifiablePost as ac, type VerifierStore as ad, type VerifierSummary as ae, type VerifyLookupCreds as af, type VerifyMedia as ag, type VerifyOnOpenResult as ah, type VerifyResult as ai, type VerifyState as aj, YOUTUBE_CATEGORY_SCIENCE_TECH as ak, YOUTUBE_INTERNAL_PAGE_NAMES as al, YOUTUBE_PLATFORM_TITLE_MAX as am, YOUTUBE_STAFF_NAV_SECTION_LABELS as an, YOUTUBE_TITLE_MAX as ao, type YoutubeSeoDraftInput as ap, appClientKeyName as aq, applyRollback as ar, assessPublishedPost as as, averageHash as at, averageHashDistance as au, brandPublishNowCheck as av, buildConnectionDirectory as aw, buildDeskEvent as ax, captionOverlap as ay, captionTitleLine as az, type ConnectionDirectoryRow as b, openDeskDiscrepancies as b0, parseConnectionDirectoryRows as b1, planFalsePublishedRollback as b2, postOverlayText as b3, prePublishCheck as b4, publishSocialPost as b5, readPngText as b6, readPublishLog as b7, readSocialPrePublishHold as b8, readStillFit as b9, youtubeSeoFromAiMeta as bA, youtubeTags as bB, youtubeTitle as bC, youtubeTitleBlocked as bD, youtubeTitleCount as bE, redactDeskMeta as ba, redactDeskSecrets as bb, removeSocialPost as bc, replaceYoutubeDescriptionHook as bd, republishEligibility as be, resetVerifyOnDeskOpen as bf, runDueSocialPosts as bg, runPublishVerifier as bh, safeConnectionIdentity as bi, socialFixFieldFor as bj, socialHoldReason as bk, socialPrePublishHold as bl, socialRetryDelayMinutes as bm, socialVideoQuietHours as bn, stillFramingProblem as bo, validateSocialPost as bp, verifyOnDeskOpen as bq, verifyTarget as br, withCaptionTitleLine as bs, withPngText as bt, withPublishLog as bu, withSocialUtm as bv, withoutBufferOwnedConnections as bw, youtubeCaptionTitleProblem as bx, youtubeCategoryId as by, youtubeChapterLines as bz, type ConnectionInvalidationEvent as c, type ConnectionSourceStatus as d, DEFAULT_SOCIAL_ADAPTERS as e, DEMO_SOCIAL_WORKSPACES as f, DESK_LOG_ACTIONS as g, DESK_LOG_DESKS as h, DESK_LOG_OUTCOMES as i, DESK_LOG_PROBLEM_OUTCOMES as j, DESK_STEPS as k, type DeskDailyCount as l, type DeskDiscrepancy as m, type DeskLogAction as n, type DeskLogDesk as o, type DeskLogEvent as p, type DeskLogFilter as q, type DeskLogOutcome as r, type DeskLogWriter as s, type DeskStep as t, type DeskStepInput as u, type DeskWrite as v, type DueSocialPost as w, IMAGE_OVERLAY_WARNING as x, type ImageOverlayStamp as y, OVERLAY_TEXT_MAX as z };
