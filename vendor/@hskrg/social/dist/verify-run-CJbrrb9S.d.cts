import { n as SocialAccountState } from './account-usable-CgN3KZiX.cjs';
import { b as SocialPreflightPost, c4 as SocialPreflightStage, c1 as SocialPreflightBrand, c3 as SocialPreflightSibling, c2 as SocialPreflightFacts, bx as PreflightRecord, bk as PreflightGate } from './image-pool-C_IpEX7H.cjs';
import { S as SocialGeneratorHooks } from './apply-rKNBazXH.cjs';
import { x as SocialChannel, t as SocialProvider, y as SocialFormat, A as SocialPost, z as SocialAdapter, s as SocialErrorCode, w as SocialContext, u as SocialCredentials, J as SocialPublishResult, k as SocialFetch } from './types-CRNs4QyS.cjs';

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
    /**
     * PLAT-643: the publish-time media check (media.public-path at the publish stage, with a fresh
     * status read; see socialMediaPublishCheck in @hskrg/social/server). Return the hold reason, or
     * null to send. Runs after the claim (which may already have moved the render to the approved
     * path) and before credentials. A held post is never sent. Omit for no check. A check that
     * throws does not hold (the platform's own download decides).
     */
    mediaCheck?: (post: DueSocialPost) => Promise<string | null>;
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
}): Promise<{
    ok: true;
    id: string;
} | {
    ok: false;
    error: string;
    retryable: boolean;
    retryAfterMs?: number;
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

/**
 * PLAT-832: keep Buffer in step with our post rows.
 *
 * Before this, the Buffer client could only create posts. Cancelling, deleting, re-drafting or
 * rescheduling a row that was already handed to Buffer left the Buffer post queued, and it still went
 * out (BR TikToks cancelled 11/24 were still queued in Buffer for 12/14-12/18). This module:
 *
 * - adds the Buffer mutations we were missing (deletePost, editPost) and a paged posts list;
 * - decides, from a row before and after a change, whether Buffer must withdraw or update the post
 *   (planBufferSync, pure);
 * - runs that decision against Buffer (executeBufferSync), reading the post first so a post Buffer
 *   already SENT is never "withdrawn": it comes back as already_sent with its live link, so the
 *   caller records it as published instead of cancelled (the Pavilion 11/30 and 12/2 TikToks);
 * - gives the ai_meta patch to store (bufferSyncMetaPatch). A failed withdraw keeps bufferPostId and
 *   sets bufferStatus = withdraw_failed so Staff, the board and the daily reconcile see it.
 *
 * Nothing here logs or returns the API key.
 */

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

export { type DeskLogDesk as $, AVERAGE_HASH_MAX_DISTANCE as A, type BufferOwner as B, type BufferCreateInput as C, type DeskLogInput as D, type BufferEditInput as E, type BufferHandoffState as F, type BufferMutationResult as G, type BufferRemotePost as H, type BufferSyncOutcome as I, type BufferSyncPlan as J, type BufferSyncRow as K, CAPTION_MATCH_MIN as L, type ConnectionDirectory as M, type ConnectionDirectoryRow as N, type ConnectionInvalidationEvent as O, type ConnectionSourceStatus as P, DEFAULT_SOCIAL_ADAPTERS as Q, DEMO_SOCIAL_WORKSPACES as R, DESK_LOG_ACTIONS as S, DESK_LOG_DESKS as T, DESK_LOG_OUTCOMES as U, DESK_LOG_PROBLEM_OUTCOMES as V, DESK_STEPS as W, type DeskDailyCount as X, type YoutubeTitleContext as Y, type DeskDiscrepancy as Z, type DeskLogAction as _, type BufferChannelKind as a, YOUTUBE_STAFF_NAV_SECTION_LABELS as a$, type DeskLogEvent as a0, type DeskLogFilter as a1, type DeskLogOutcome as a2, type DeskLogWriter as a3, type DeskStep as a4, type DeskStepInput as a5, type DeskWrite as a6, type DueSocialPost as a7, FLEET_BRAND_FIT as a8, type FleetBrandFit as a9, type SocialFixField as aA, type SocialMediaNeed as aB, type SocialPrePublishFlag as aC, type SocialPrePublishHold as aD, type SocialPrePublishResult as aE, type SocialPreflightNotify as aF, type SocialRunOptions as aG, type SocialRunSummary as aH, type SocialSchedulerStore as aI, UNPUBLISHED_SOCIAL_WORKSPACES as aJ, VERIFY_BACKFILL_DAYS as aK, VERIFY_DEFAULT_WINDOW_HOURS as aL, VERIFY_GRACE_MINUTES as aM, VERIFY_ON_OPEN_MIN_INTERVAL_MS as aN, VERIFY_ON_OPEN_WAIT_MS as aO, VERIFY_ROLLBACK_CAP as aP, type VerifiablePost as aQ, type VerifierStore as aR, type VerifierSummary as aS, type VerifyLookupCreds as aT, type VerifyMedia as aU, type VerifyOnOpenResult as aV, type VerifyResult as aW, type VerifyState as aX, YOUTUBE_CATEGORY_SCIENCE_TECH as aY, YOUTUBE_INTERNAL_PAGE_NAMES as aZ, YOUTUBE_PLATFORM_TITLE_MAX as a_, LIVE_LINK_GRACE_MINUTES as aa, type LiveLinkBackfillPlan as ab, type LiveLinkBackfillRow as ac, PUBLISH_LOG_MAX as ad, PUBLISH_REASON_MIN as ae, type PlatformObservation as af, type PlatformPostProof as ag, type PreflightCardSink as ah, type PreflightSocialPostOptions as ai, type PreflightSocialPostResult as aj, type PublishLogEntry as ak, type PublishNowCheck as al, type PublishNowKind as am, type RepublishDuplicateGuard as an, type RepublishLiveCopy as ao, type RepublishWhy as ap, type RollbackPlan as aq, type RowPublishVerdict as ar, SOCIAL_CHANNEL_RULES as as, SOCIAL_MAX_ATTEMPTS as at, SOCIAL_RUN_BUDGET_MS as au, SOCIAL_UNVERIFIED_CODE as av, type SocialAdapterMap as aw, type SocialChannelRule as ax, type SocialCheckStage as ay, type SocialFailure as az, type BufferCutoverFlags as b, deskStep as b$, YOUTUBE_TITLE_MAX as b0, type YoutubeSeoDraftInput as b1, announceNeedsReview as b2, announcePreflightOverride as b3, appClientKeyName as b4, applyBufferCreateResult as b5, applyBufferPollNodes as b6, applyBufferPollStatus as b7, applyRollback as b8, assertBufferAccountsFitFree as b9, bufferPollRequestsPerDay as bA, bufferPollVariables as bB, bufferQueueRoom as bC, bufferReadPost as bD, bufferReadPostLink as bE, bufferRequestHasSecret as bF, bufferRetryDelayMs as bG, bufferRollback as bH, bufferSentLinkState as bI, bufferSlot as bJ, bufferSyncMetaPatch as bK, bufferWorkspaceChannel as bL, buildBufferCreateInput as bM, buildConnectionDirectory as bN, buildDeskEvent as bO, canManageBufferConnection as bP, captionOverlap as bQ, captionTitleLine as bR, claimBufferSend as bS, classifyBufferRemote as bT, connectionDirectoryRow as bU, connectionExpiry as bV, connectionInvalidated as bW, connectionInvalidationEvents as bX, deskDailyCounts as bY, deskEventLabel as bZ, deskLogSchemaSql as b_, assessPublishedPost as ba, averageHash as bb, averageHashDistance as bc, brandFitHoldReason as bd, brandPublishNowCheck as be, bufferAccount as bf, bufferConnectionSteps as bg, bufferCreatePost as bh, bufferCutoverKey as bi, bufferCutoverOn as bj, bufferDeletePost as bk, bufferEditPost as bl, bufferFleetCounts as bm, bufferFleetReportLines as bn, bufferGraphql as bo, bufferHandoffLabel as bp, bufferIdsOfMeta as bq, bufferListChannels as br, bufferListOrganizations as bs, bufferListPosts as bt, bufferMediaProblem as bu, bufferOwnerForWorkspace as bv, bufferOwnsChannel as bw, bufferPilotPreview as bx, bufferPollNodes as by, bufferPollPlan as bz, type BufferQueuePost as c, storedLiveLink as c$, draftYoutubeSeo as c0, dropOffBrandSentences as c1, duplicateHashtags as c2, executeBufferSync as c3, filterDeskEvents as c4, findOffBrandTerms as c5, findYoutubeInternalPageName as c6, flagUnverifiedPublish as c7, fleetBrandKeyOf as c8, galleryCaptureHealth as c9, preflightSocialPost as cA, publishSocialPost as cB, readPublishLog as cC, readSocialPrePublishHold as cD, redactBufferSecret as cE, redactDeskMeta as cF, redactDeskSecrets as cG, removeSocialPost as cH, replaceYoutubeDescriptionHook as cI, republishDuplicateGuard as cJ, republishEligibility as cK, resetVerifyOnDeskOpen as cL, runDueSocialPosts as cM, runPublishVerifier as cN, safeConnectionIdentity as cO, selectBufferSends as cP, setPreflightCardSink as cQ, socialFixFieldFor as cR, socialHoldReason as cS, socialPrePublishHold as cT, socialPreflightCheckSet as cU, socialPreflightFingerprint as cV, socialPreflightGate as cW, socialPreflightRecordOf as cX, socialRetryDelayMinutes as cY, socialRowPublishVerdict as cZ, socialVideoQuietHours as c_, isBufferChannelKind as ca, isBufferOwner as cb, isDemoSocialWorkspace as cc, isFalsePublished as cd, isForcedHandPostChannel as ce, isOverduePost as cf, lateBy as cg, liveLinkOverdue as ch, loggedSchedulerStore as ci, lookupBufferPost as cj, lookupFacebookPost as ck, lookupInstagramMedia as cl, lookupYouTubeVideo as cm, mediaProblems as cn, normalizeBufferWorkspace as co, normalizeCaption as cp, observePublishedPost as cq, openDeskDiscrepancies as cr, parseConnectionDirectoryRows as cs, planBufferSync as ct, planFalsePublishedRollback as cu, planLiveLinkBackfill as cv, platformPostProof as cw, platformPostUrl as cx, prePublishCheck as cy, preflightCardSink as cz, type BufferFetch as d, syncBufferAfterChange as d0, validateSocialPost as d1, verifyOnDeskOpen as d2, verifyTarget as d3, visibleBufferChannels as d4, withCaptionTitleLine as d5, withPlatformPostUrl as d6, withPreflightRecord as d7, withPublishLog as d8, withSocialUtm as d9, withoutBufferOwnedConnections as da, withoutBufferOwnedRows as db, youtubeCaptionTitleProblem as dc, youtubeCategoryId as dd, youtubeChapterLines as de, youtubeSeoFromAiMeta as df, youtubeTags as dg, youtubeTitle as dh, youtubeTitleBlocked as di, youtubeTitleCount as dj, type BufferSentLinkState as e, type BufferListedPost as f, BUFFER_ACCOUNTS as g, BUFFER_API_URL as h, BUFFER_FREE_15_MIN_REQUESTS as i, BUFFER_FREE_CHANNEL_CAP as j, BUFFER_FREE_DAILY_REQUESTS as k, BUFFER_FREE_LIFETIME_PER_NETWORK as l, BUFFER_FREE_QUEUE_CAP as m, BUFFER_FREE_USER_CAP as n, BUFFER_LIST_MAX_PAGES as o, BUFFER_LIST_PAGE_SIZE as p, BUFFER_MAX_SEND_ATTEMPTS as q, BUFFER_OWNER_WORKSPACE as r, BUFFER_POLL_INTERVAL_MS as s, BUFFER_POLL_STATUSES as t, BUFFER_RETRY_BASE_MS as u, BUFFER_SENDING_STATUSES as v, type BrandFitHit as w, type BrandFitRules as x, type BufferAccountPlan as y, type BufferChannelSlot as z };
