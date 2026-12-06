/** Feed channels that take an image+text post and can share one image (X when a brand has it). */
declare const FEED_REUSE_CHANNELS: readonly string[];
type FeedLinkMode = 'inline' | 'bio' | 'button';
type FeedReuseRule = {
    channel: string;
    label: string;
    emoji: boolean;
    maxHashtags: number;
    maxChars: number;
    /** inline: the URL stays in the copy; bio: Instagram links do not click, so "Link in bio"; button: GBP's CTA carries it. */
    link: FeedLinkMode;
    /** Exact image size for the channel (null: no registry rule, the master is kept). */
    size: {
        width: number;
        height: number;
        label: string;
    } | null;
};
declare function feedReuseRule(channel: string, opts?: {
    noEmojiChannels?: readonly string[];
    linkUrl?: string | null;
    env?: Record<string, string | undefined>;
}): FeedReuseRule;
type AdaptedFeedCopy = {
    text: string;
    changes: string[];
    rule: FeedReuseRule;
};
/**
 * The copy for one channel: emoji per the brand's policy, hashtags deduped into one block and
 * capped for the channel (none on Google Business), the link handled the channel's way, and the
 * caption within the channel's length. Idempotent.
 */
declare function adaptFeedCopy(text: string, channel: string, opts?: {
    noEmojiChannels?: readonly string[];
    linkUrl?: string | null;
    env?: Record<string, string | undefined>;
}): AdaptedFeedCopy;
type FeedSlotLike = {
    channels: readonly string[];
    scheduledAt: string | Date;
    dayKey?: string;
    week?: string;
    kind?: string;
};
type FeedPack<S extends FeedSlotLike = FeedSlotLike> = {
    /** feed:<master slot key>. Stored on every member as ai_meta.feedPack.id. */
    id: string;
    master: S;
    /** Other channels, each once, reusing the master's image with their own copy and size. */
    siblings: S[];
};
declare function feedSlotKey(slot: FeedSlotLike): string;
/**
 * Group open feed slots into packs: a slot joins a pack on the same day first, else the nearest one
 * within `maxDaysApart` days (same week when both carry a week key) that has no post on its channel
 * yet. A slot on a channel that cannot share (not an image feed channel) is its own pack.
 * The master is the member on the channel most others accept as is (Instagram first).
 */
declare function planFeedPacks<S extends FeedSlotLike>(slots: readonly S[], opts?: {
    maxDaysApart?: number;
    channels?: readonly string[];
}): FeedPack<S>[];
type FeedPreflightExpectation = {
    checkId: string;
    expect: 'pass' | 'decided at --apply';
    how: string;
};
/**
 * What preflight is expected to say for one reused placement on `channel`. The reuse step shapes the
 * copy and the image to the channel's rules, so those checks are expected to pass; the vision and
 * brand-word checks read the real copy and image, so they are decided when --apply runs them.
 */
declare function expectedFeedPreflight(channel: string, opts?: {
    noEmojiChannels?: readonly string[];
    linkUrl?: string | null;
    bannedWords?: readonly string[];
    vision?: boolean;
    env?: Record<string, string | undefined>;
}): FeedPreflightExpectation[];

/**
 * PLAT-618 @hskrg/preflight: the types every Staff preflight shares.
 *
 * A check is a pass test plus a plain-language "how to pass" and a three-step remediation ladder.
 * The runner runs checks; the retry engine applies ladder step N to each failing check on retry N,
 * asks the caller to regenerate with those directives, and checks again. After 3 failed retries the
 * item is needs_review with, per failing check: why it failed, why it cannot pass automatically,
 * and what it takes to pass.
 */
/**
 * What was produced. P1 covers social (post-text, image, video), P2 blog, P3 writing (email for
 * outbound, newsletter for drips and broadcasts, page for page copy) and the brand kit.
 */
type PreflightKind = 'post-text' | 'image' | 'video' | 'blog' | 'email' | 'newsletter' | 'page' | 'brand-kit';
/**
 * Why an item cannot pass on its own (Rob, 11/30). Every failing check and every ladder step that
 * did not fix it names one of these.
 */
type PreflightBlocker = 'source-material' | 'missing-asset' | 'channel-or-brand-rule' | 'account-or-connection' | 'missing-generator-option' | 'unknown';
declare const PREFLIGHT_BLOCKER_LABEL: Record<PreflightBlocker, string>;
/**
 * One machine-readable instruction for the generator, e.g. { kind: 'video', set: { kenBurns: 'off' } }.
 * `kind` names the part of the item it changes (video, image, text, link, schedule, post, thumbnail, publish,
 * email headers and footer, brand kit fields).
 */
type PreflightDirective = {
    kind: 'video' | 'image' | 'text' | 'link' | 'schedule' | 'post' | 'thumbnail' | 'publish' | 'email' | 'kit';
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
    /** PLAT-862: the checklist group on the desks. Omit to derive it from the id prefix. */
    group?: 'Copy' | 'Media' | 'Channel rules' | 'Schedule' | 'Brand voice' | 'Compliance';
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
/**
 * PLAT-650: a ladder step the engine skipped because the desk has no generator option for it (a
 * desk with no hooks still runs the code-only steps: truncate, convert format, re-slot, strip). A
 * skipped step is not a retry; it is recorded here as a missing generator option.
 */
type PreflightSkippedStep = {
    checkId: string;
    step: 1 | 2 | 3;
    label: string;
    reason: string;
    blocker: PreflightBlocker;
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
        /** PLAT-650: steps skipped for a missing generator option (not counted as retries). */
        skipped?: PreflightSkippedStep[];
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
    /** PLAT-650: ladder steps skipped for a missing generator option. */
    skipped?: PreflightSkippedStep[];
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
    /**
     * PLAT-650: can the caller apply this directive? Return why not (blocker
     * 'missing-generator-option') when it needs a generator option the caller does not have, or null.
     * A ladder step whose directives are all unsupported is skipped (recorded, not a retry), so the
     * code-only steps (truncate, convert format, re-slot, strip) still run on a desk with no generator.
     * Omit to try every step in order (the PLAT-618 behavior).
     */
    supports?: (directive: PreflightDirective, input: I) => PreflightUnsupported | null;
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
declare function nextDirectives<I>(registry: PreflightRegistry<I>, failures: readonly PreflightFailure[], n: number, tried: ReadonlySet<string>, usedSteps: Map<string, number>, skip?: (checkId: string, step: 1 | 2 | 3, ladderStep: PreflightLadderStep) => PreflightUnsupported | null): {
    directives: PreflightDirective[];
    steps: PreflightStepApplied[];
    key: string;
    skipped: PreflightSkippedStep[];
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
    /** PLAT-650: steps skipped for a missing generator option. */
    skipped?: readonly PreflightSkippedStep[];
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

/** A preflight in progress, stored on the item between steps. */
type PreflightJob = {
    schema: 1;
    /** Stable per run: the item id plus the time the run started. */
    key: string;
    stage: string;
    status: 'queued' | 'running';
    startedAt: string;
    /** Another worker holds the job until then. */
    leaseUntil?: string;
    attempts: PreflightAttempt[];
    /** Directive sets already tried (a retry never repeats one). */
    tried: string[];
    /** Highest ladder step used per check. */
    usedSteps: Record<string, number>;
    checks: string[];
    /** Why the job was started (approve, send, run, cron). */
    reason?: string;
};
declare function readPreflightJob(raw: unknown): PreflightJob | null;
declare function newPreflightJob(itemId: string, opts?: {
    stage?: string;
    reason?: string;
    now?: Date;
}): PreflightJob;
/** True when the stored job is waiting for a worker (queued, or running with an expired lease). */
declare function preflightJobWaiting(job: unknown, now?: Date): boolean;
/** Apply one retry's directives. Return the changed item and every directive it could not apply. */
type PreflightApply<I> = (input: I, directives: PreflightDirective[], failures: PreflightFailure[], attempt: number) => Promise<{
    input: I;
    unsupported: PreflightUnsupported[];
}>;
type PreflightStepOptions<I> = {
    job: PreflightJob;
    input: I;
    registry: PreflightRegistry<I>;
    target: PreflightTarget;
    apply: PreflightApply<I>;
    fingerprint: (input: I) => string;
    /** Re-measure facts (link probes) after a retry changed the item. */
    refresh?: (input: I) => Promise<I>;
    maxRetries?: number;
    now?: () => Date;
};
type PreflightStepResult<I> = {
    job: PreflightJob;
    input: I;
    record: PreflightRecord | null;
};
/** One step: the first check, or one retry. `record` is set when the run finished. */
declare function stepPreflightJob<I>(opts: PreflightStepOptions<I>): Promise<PreflightStepResult<I>>;
/**
 * The whole run in one call, for items whose retries are all fast code repairs (the send gate,
 * the brand kit Approve). Desks with slow (writer) retries queue a job and use runPreflightJob.
 */
declare function preflightNow<I>(opts: Omit<PreflightStepOptions<I>, 'job'> & {
    itemId: string;
    stage?: string;
    retry?: boolean;
}): Promise<{
    record: PreflightRecord;
    input: I;
}>;
/** Same shape as @hskrg/social's PreflightCardSink and the blog sink, so desks pass one filer. */
type PreflightCardEvent = {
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
};
type PreflightCardSinkFn = (event: PreflightCardEvent) => unknown;
type PreflightItemNotify = {
    brand: string;
    brandLabel?: string;
    /** "Outbound", "Newsletter", "Brand kit"... */
    desk: string;
    /** The desk link for the item (desk URL plus the item id). */
    itemUrl?: string;
    sink?: PreflightCardSinkFn | null;
};
/** Send one card event. A failing sink never breaks the desk. */
declare function announcePreflight(notify: PreflightItemNotify | undefined, item: {
    id: string;
    title: string;
}, e: {
    event: 'failed' | 'passed' | 'overridden';
    record: PreflightRecord;
    by?: string;
    reason?: string;
}): Promise<void>;
/** How a desk loads and saves one item's preflight state. Saves go to the same row, never a new one. */
type PreflightJobStore<I> = {
    load(id: string): Promise<{
        input: I;
        job: unknown;
        record: unknown;
        title?: string;
    } | null>;
    /** `input` is the item after this step (save only what changed), `job` null when done. */
    save(id: string, update: {
        input: I;
        changed: boolean;
        job: PreflightJob | null;
        record?: PreflightRecord;
    }): Promise<void>;
};
type PreflightJobOptions<I> = Omit<PreflightStepOptions<I>, 'job' | 'input'> & {
    store: PreflightJobStore<I>;
    notify?: PreflightItemNotify;
    /** The desk's auto-proceed for a green item. Runs once per pass. */
    onPassed?: (input: I, record: PreflightRecord) => Promise<void>;
    /** Stop starting new steps after this long (a running step finishes). Default 200 s. */
    budgetMs?: number;
    /** How long one step may hold the job. Default 280 s. */
    leaseMs?: number;
};
type PreflightJobResult = {
    id: string;
    status: 'passed' | 'needs_review' | 'pending' | 'busy' | 'missing' | 'idle';
    retries: number;
    note: string;
};
/** Queue a fresh preflight on an item. A job another worker holds keeps going. */
declare function queuePreflightJob<I>(store: PreflightJobStore<I>, id: string, opts?: {
    stage?: string;
    reason?: string;
    now?: Date;
}): Promise<PreflightJob | null>;
/**
 * Advance one item's queued preflight one step at a time under a lease, saving after each step,
 * until it passes, goes to needs_review, or the time budget is spent (a sweep resumes it).
 */
declare function runPreflightJob<I>(id: string, opts: PreflightJobOptions<I>): Promise<PreflightJobResult>;
/** Advance every queued or stale job in `ids`, one item after another, within one time budget. */
declare function sweepPreflightJobs<I>(ids: readonly string[], opts: PreflightJobOptions<I>): Promise<PreflightJobResult[]>;
/** What a desk shows for an item: status, the three parts per failing check, a running job. */
type PreflightSummary = {
    status: 'passed' | 'needs_review' | 'running' | 'queued' | 'none';
    at?: string;
    retries: number;
    review: PreflightRecord['review'];
    howToPass: string[];
    override?: {
        by: string;
        at: string;
        reason: string;
    };
    stale?: boolean;
};
declare function preflightSummary(record: unknown, job: unknown, fingerprint?: string): PreflightSummary;

/**
 * PLAT-618 P3b: the shared image checks for everything Staff makes (social images, blog header and
 * inline pictures, newsletter images). Moved here from @hskrg/social so every desk runs the same
 * pass tests, ladders and probes:
 *
 * - image.caption-required (PLAT-548): an image that needs a caption has one. On a social
 *   text+image post that is our on-screen caption band (the PNG `hskrg:overlay` marker); on a blog
 *   or newsletter picture it is the alt text a reader and a search engine see.
 * - image.framed-still (PLAT-556): a Staff screenshot is framed on the brand background, never
 *   cover-cropped (the PNG `hskrg:fit` marker, or a stored refit record).
 * - image.exact-size: the file is exactly the target size of its slot (blog header 1200x630...).
 * - image.gallery-confirmed: the image was picked or confirmed from the brand gallery (social Fill
 *   suggestion confirmed), or comes from a source the desk confirms (its gallery, its own storage,
 *   its site, its picture library), never a hot-linked file from somewhere else.
 *
 * Each check is a factory over a `subjects` selector, so a desk maps its own item to the images it
 * shows and keeps one check id, version and ladder across desks. A fact that could not be measured
 * skips that image (as the social desks always did). No Node imports: browser and server.
 */

declare const OVERLAY_PNG_KEY = "hskrg:overlay";
/** PLAT-556: how the composer fitted the scene ({ fit, ratio, screenshot }). */
declare const FIT_PNG_KEY = "hskrg:fit";
/** Insert a tEXt chunk right after IHDR (so a short ranged read finds it). Non-PNG bytes are returned as is. */
declare function withPngText(png: Uint8Array, key: string, value: string): Uint8Array;
/** Value of a tEXt chunk before the first IDAT, or null. Works on a truncated (ranged) read. */
declare function readPngText(png: Uint8Array, key: string): string | null;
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
/** Parse width and height from the first bytes of a PNG, JPEG, GIF, or WebP. */
declare function imageSizeFromBytes(buf: Uint8Array): {
    width: number;
    height: number;
    mime: string;
} | null;
/**
 * The social rule (needsGalleryConfirm): an operator picked the image from the gallery or
 * confirmed the Fill suggestion (galleryConfirmed), or the attached image came from a gallery pick
 * (an https imageSourceUrl).
 */
declare function galleryPickConfirmed(meta: Record<string, unknown> | null | undefined): boolean;
/** Picture sources every desk's picker uses (Unsplash library, Canva brand exports, R2 public buckets). */
declare const IMAGE_PICKER_HOSTS: readonly string[];
/**
 * Is this picture from a confirmed source: a relative URL on the desk's own site, the desk's
 * hosts (site, gallery, storage), or a picker library (IMAGE_PICKER_HOSTS)? Returns why not, or ''.
 */
declare function imageSourceProblem(url: string, hosts: readonly string[]): string;
/** What one ranged read of an image says. Undefined fields were not measured. */
type PreflightImageFacts = {
    /** HTTP status (0 = unreachable). */
    status?: number;
    width?: number;
    height?: number;
    mime?: string;
    /** Our caption band marker (PNG). null = not a PNG we could read. */
    overlay?: boolean | null;
    /** The composer's fit record (PNG). null = none in the file. */
    fit?: StillFitMark | null;
};
/** One ranged GET (first 64 KB): status, pixel size, the overlay and fit markers. Never throws. */
declare function probeImage(url: string, opts?: {
    fetch?: typeof fetch;
    timeoutMs?: number;
    origin?: string;
}): Promise<PreflightImageFacts>;
/** Probe several images (de-duplicated, a few at a time). */
declare function probeImages(urls: readonly string[], opts?: {
    fetch?: typeof fetch;
    timeoutMs?: number;
    origin?: string;
    max?: number;
    concurrency?: number;
}): Promise<Record<string, PreflightImageFacts>>;
type PreflightPicture = {
    url: string;
    alt: string;
};
/** Every ![alt](url) in a markdown body, in order. */
declare function markdownPictures(markdown: string): PreflightPicture[];
/** Every <img src alt> in an HTML body, in order (tracking pixels skipped). */
declare function htmlPictures(html: string): PreflightPicture[];
/** Set the alt text of every markdown picture with this URL. */
declare function setMarkdownPictureAlt(markdown: string, url: string, alt: string): string;
/** Remove every markdown picture with this URL (and the blank line it leaves). */
declare function dropMarkdownPicture(markdown: string, url: string): string;
/** Set the alt of every <img> with this src. */
declare function setHtmlPictureAlt(html: string, url: string, alt: string): string;
/** Remove every <img> with this src. */
declare function dropHtmlPicture(html: string, url: string): string;
/** Plain alt text from nearby words: the section heading or title, trimmed to 120 characters. */
declare function altTextFrom(...candidates: Array<string | null | undefined>): string;
/**
 * One image as a check sees it. Every requirement is optional: a check only looks at subjects that
 * need it, and a measured value of null or undefined skips that subject (not measured).
 */
type PreflightImageSubject = {
    url: string;
    /** Plain words for the slot: "image", "header image", "inline picture 2". */
    label: string;
    /** The caption this slot needs: our on-screen band (social) or alt text (blog, newsletter). */
    caption?: 'overlay' | 'alt' | null;
    /** overlay: the caption band marker was found. */
    overlay?: boolean | null;
    /** alt: the alt text as stored. */
    alt?: string | null;
    /** The still must be framed (PLAT-556). */
    framed?: boolean;
    /** '' = framed, a message = what is wrong, null = not measured. */
    stillProblem?: string | null;
    /** Exact pixel size this slot needs. */
    size?: {
        width: number;
        height: number;
    } | null;
    /** The file's measured pixel size. null = not measured. */
    measured?: {
        width: number;
        height: number;
    } | null;
    /** The image must be confirmed from the gallery (or a confirmed source). */
    gallery?: boolean;
    /** true = confirmed, false = not, null = unknown (skipped). */
    confirmed?: boolean | null;
    /** Why it is not confirmed (shown in the reason). */
    confirmProblem?: string;
};
type ImageCheckOptions<I> = {
    kinds: readonly PreflightKind[];
    channels?: readonly string[];
    /** The images of this item that the checks look at. */
    subjects: (input: I) => readonly PreflightImageSubject[] | null | undefined;
};
/** The image directives desks handle (social applySocialDirectives, blog and writing appliers). */
declare const IMAGE_DIRECTIVE: {
    readonly addCaption: PreflightDirective;
    readonly refitAddCaption: PreflightDirective;
    readonly generateAddCaption: PreflightDirective;
    readonly refitFramed: PreflightDirective;
    readonly gallery: PreflightDirective;
    readonly generateExact: PreflightDirective;
    readonly refitCanvas: PreflightDirective;
    readonly galleryExact: PreflightDirective;
    readonly galleryReplace: PreflightDirective;
    readonly generateReplace: PreflightDirective;
    readonly dropUnconfirmed: PreflightDirective;
};
/** PLAT-548 caption ladder (unchanged from social v1). */
declare const IMAGE_CAPTION_LADDER: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
/** PLAT-556 framed-still ladder (unchanged from social v1). */
declare const IMAGE_FRAMED_LADDER: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
/** Size and aspect ladder (the social media.channel-aspect ladder). */
declare const IMAGE_SIZE_LADDER: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
declare const IMAGE_GALLERY_LADDER: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
/** image.caption-required (PLAT-548). */
declare function imageCaptionCheck<I>(o: ImageCheckOptions<I>): PreflightCheck<I>;
/** image.framed-still (PLAT-556). */
declare function imageFramedStillCheck<I>(o: ImageCheckOptions<I>): PreflightCheck<I>;
/** image.exact-size: the file is exactly the size of its slot. */
declare function imageExactSizeCheck<I>(o: ImageCheckOptions<I>): PreflightCheck<I>;
/** image.gallery-confirmed: picked or confirmed from the gallery, or from a confirmed source. */
declare function imageGalleryConfirmedCheck<I>(o: ImageCheckOptions<I>): PreflightCheck<I>;
/** All four shared image checks over one selector, in registry order. */
declare function imagePreflightChecks<I>(o: ImageCheckOptions<I>): PreflightCheck<I>[];
/** Image check ids (desks list them, and skip them where a stage has no images). */
declare const IMAGE_CHECK_IDS: readonly string[];
/**
 * The subject for one picture from its probe: framing from the fit marker (a framed refit record
 * on `meta` wins), the measured size, and the confirmed source.
 */
declare function pictureSubject(pic: PreflightPicture & {
    label: string;
}, facts: PreflightImageFacts | undefined, rules: {
    caption?: 'alt' | 'overlay' | null;
    framed?: boolean;
    size?: {
        width: number;
        height: number;
    } | null;
    hosts?: readonly string[] | null;
    meta?: Record<string, unknown> | null;
}): PreflightImageSubject;

/**
 * PLAT-618 P3: the writing preflight (outbound email, newsletters, page copy).
 *
 * The checks here are desk-neutral. Each desk wraps them with its own compliance logic (outbound's
 * complianceFooterLines and consent rules, the newsletter's complianceFooter and list headers) by
 * passing that logic as hooks, so nothing is forked:
 * - writing.suppression, writing.unsubscribe, writing.postal-address, writing.sender-name
 * - writing.links (only a definite 404 or 410 fails: the same rule as blog.broken-links v2)
 * - writing.banned-terms (brand kit banned terms, quoted voice don'ts, house phrases)
 * - writing.dashes (house voice rule), writing.marketing-ban (Pavilion), writing.merge-tags
 * - writing.first-person-singular (RCG: "I", never we, our or us; Rob 12/1)
 *
 * Every check has 3 different ladder steps: a deterministic code repair first, then the desk's
 * writer (targeted rewrite, regenerate) when it has one, or a second code repair.
 */

type WritingStage = 'draft' | 'approve' | 'send';
type WritingDraft = {
    id: string;
    /** Desk label for the item (campaign name, step). */
    title?: string;
    subject: string;
    /** Plain text body. At the send stage it includes the footer. */
    body: string;
    html?: string;
    headers?: Record<string, string>;
    fromName?: string;
    fromEmail?: string;
};
type WritingCompliance = {
    /** The person or brand the mail is from. */
    senderName?: string;
    /** Legal sender name in the footer. */
    senderCompany?: string;
    postalAddress?: string;
    unsubscribeUrl?: string;
    /**
     * True at the send stage: the footer (company, postal address, unsubscribe) and the
     * List-Unsubscribe headers must be on the message. Templates (approve) get them at send.
     */
    requireFooter?: boolean;
};
type WritingRecipient = {
    email: string;
    /** Suppression reason (unsubscribe, bounce, complaint, crm) or true. Falsy = not suppressed. */
    suppressed?: string | boolean | null;
    /** Recipient-level consent refusal from the desk's own rule (outbound CASL). */
    consentRefusal?: string | null;
};
type WritingBannedHit = {
    term: string;
    excerpt: string;
};
/**
 * A banned wording as plain data, so a brand can send one spec to the server gate and to a desk's
 * live checklist. `source` is a RegExp source matched as a whole word (never inside a longer word);
 * `flags` may add "i". `replace` is the rewording for this shape ($1.. are the source's groups);
 * a pattern without it only finds.
 */
type WritingBanPattern = {
    term: string;
    source: string;
    flags?: string;
    replace?: string;
};
/** The text a reader sees: no tags, links, email addresses or merge tags (a tracking token never counts). */
declare function readableWritingText(text: string): string;
/**
 * marketingBan and marketingBanRewrite built from one list of patterns (PLAT-862). The finder reads
 * the readable text only and reports each term once. The rewrite applies every pattern that has a
 * `replace`, in order, and leaves links, tags, addresses and merge tags as they are.
 */
declare function writingBanFromPatterns(patterns: readonly WritingBanPattern[] | null | undefined): {
    marketingBan: (text: string) => WritingBannedHit[];
    marketingBanRewrite: (text: string) => string;
};
type WritingBrandRules = {
    /** Words or names that must never appear (brand kit generation.bannedTerms, house phrases). */
    bannedTerms?: readonly string[];
    /** 'i' = first person singular only (RCG). */
    voice?: 'i' | 'we';
    /** The brand's marketing ban finder (Pavilion: findBannedPavilionMarketingTerms). */
    marketingBan?: ((text: string) => WritingBannedHit[]) | null;
    /**
     * The brand's own rewording for a marketingBan hit that keeps the sentence's meaning (in code, no
     * writer). Returns the text unchanged where it has no rewording. When set, the marketing-ban repair
     * rewords first and drops only the sentences that still have a hit.
     */
    marketingBanRewrite?: ((text: string) => string) | null;
    /**
     * The fewest words a body may keep after a drop-sentences repair. Set to stop a repair from
     * passing an email that lost the sentence carrying its message: a drop that would leave fewer is
     * not applied and the item is held for a person. Off when not set (only an empty body is refused).
     */
    minWordsAfterDrop?: number;
    /**
     * PLAT-814: this brand never greets "Hi there,": a filled message with no first name opens with a
     * plain "Hello," instead. Off by default ("Hi there," is a normal greeting; a bare "there," never is).
     */
    requireFirstName?: boolean;
    /** Off for desks that do not follow the house dash rule. Default on. */
    dashes?: boolean;
    /**
     * P3b: hosts whose pictures count as confirmed (the brand gallery, its storage, its site). Set to
     * turn on image.gallery-confirmed for pictures in the copy; picture libraries are always allowed.
     */
    imageHosts?: readonly string[];
};
type WritingLinkStatus = {
    url: string;
    status: number | string;
};
type WritingFacts = {
    /** Links that did not answer (probeWritingLinks). Undefined = not probed (check skipped). */
    brokenLinks?: WritingLinkStatus[];
    /** P3b: each picture's probe (probeWritingImages). Undefined = not probed (size and framing skip). */
    images?: Record<string, PreflightImageFacts>;
};
type WritingPreflightInput = {
    draft: WritingDraft;
    stage: WritingStage;
    compliance?: WritingCompliance;
    recipient?: WritingRecipient;
    brand?: WritingBrandRules;
    facts?: WritingFacts;
};
/** Banned terms the text uses (case-insensitive, word bounded, terms under 3 characters ignored). */
declare function findWritingTermHits(text: string, terms: readonly string[] | undefined): WritingBannedHit[];
/**
 * Phrases a brand kit's voice don'ts forbid word for word: anything in quotes
 * ('Don\'t say "cheap"' gives cheap). Free-text don'ts are prompt guidance, not checkable.
 */
declare function voiceDontTerms(donts: readonly string[] | undefined): string[];
/** First person plural words in the text (RCG voice: never we, our or us). Links are skipped. */
declare function findFirstPersonPlural(text: string): WritingBannedHit[];
/** Code repair: rewrite we/our/us in first person singular (I, my, me). Keeps sentence case. */
declare function toFirstPersonSingular(text: string): string;
/** House rule: no em or en dashes. Code repair: a comma instead. */
declare function replaceWritingDashes(text: string): string;
/** {{tag}}, {{tag|fallback}} and {tag} left in the text after merge. */
declare function findUnresolvedMergeTags(text: string): string[];
/** Code repair: a tag with a fallback becomes the fallback; a bare tag is removed. */
declare function fillMergeTagFallbacks(text: string): string;
/** Code repair: drop every sentence (or line) that matches. The rest of the text stays word for word. */
declare function dropSentences(text: string, match: (sentence: string) => boolean): string;
/** Every http(s) link in the text and the html hrefs. */
declare function writingLinks(draft: Pick<WritingDraft, 'body' | 'html'>): string[];
/** A link answer that proves the page is gone. Anything else (5xx, timeout, DNS) may be transient. */
declare function isGoneLink(status: number | string): boolean;
/**
 * Probe the draft's links (HEAD, then GET when HEAD is refused). Returns every link that did not
 * answer 2xx-4xx-ok; only 404 and 410 fail writing.links, the rest are warnings.
 */
declare function probeWritingLinks(draft: Pick<WritingDraft, 'body' | 'html'>, opts?: {
    fetch?: typeof fetch;
    skip?: readonly string[];
    timeoutMs?: number;
    max?: number;
}): Promise<WritingFacts>;
/** Transient link problems (5xx, timeout, DNS): never a fail, kept as warnings. */
declare function writingLinkWarnings(input: Pick<WritingPreflightInput, 'draft' | 'facts'>): WritingLinkStatus[];
declare const WRITING_DIRECTIVE: {
    readonly footer: PreflightDirective;
    readonly headers: PreflightDirective;
    readonly rebuild: PreflightDirective;
    readonly refreshSettings: PreflightDirective;
    readonly refreshSender: PreflightDirective;
    readonly senderCompany: PreflightDirective;
    readonly refreshSuppression: PreflightDirective;
    readonly skipRecipient: PreflightDirective;
    readonly stopRecipient: PreflightDirective;
    readonly holdSettings: PreflightDirective;
    readonly unlink: PreflightDirective;
    readonly rewrite: (target: string) => PreflightDirective;
    readonly regenerate: PreflightDirective;
    readonly drop: (target: string) => PreflightDirective;
    readonly dashes: PreflightDirective;
    readonly firstPerson: PreflightDirective;
    readonly mergeFallbacks: PreflightDirective;
    readonly opener: PreflightDirective;
    readonly placeholderValues: PreflightDirective;
    readonly doubledWords: PreflightDirective;
    readonly signOff: PreflightDirective;
    readonly subjectLength: PreflightDirective;
};
type WritingCheckScope = {
    kinds: readonly PreflightKind[];
    channels?: readonly string[];
};
/** Check ids that are about the recipient, not the copy. The send gate skips the recipient on these. */
declare const WRITING_RECIPIENT_CHECKS: readonly string[];
declare function writingPreflightChecks(scope: WritingCheckScope): PreflightCheck<WritingPreflightInput>[];
/** Check ids added by outreachCopyChecks, in checklist order. */
declare const OUTREACH_CHECK_IDS: readonly string[];
/**
 * The outreach checks. Templates (draft, approve) are read the way a contact with no fields gets
 * them, so a bad fallback shows before anyone is mailed; the send gate reads the filled message.
 */
declare function outreachCopyChecks(scope: WritingCheckScope): PreflightCheck<WritingPreflightInput>[];
/** Every picture in the copy (markdown body, then html), de-duplicated by URL. */
declare function writingPictures(draft: Pick<WritingDraft, 'body' | 'html'>): Array<{
    url: string;
    alt: string;
}>;
/**
 * The pictures the image checks look at. The template (draft, approve) is checked; the send stage
 * is not (the copy passed at the approve point, and a send never waits on an image probe).
 */
declare function writingImageSubjects(input: WritingPreflightInput): PreflightImageSubject[];
/** The shared image checks over the pictures in the copy (newsletters; outbound mail is plain text). */
declare function writingImageChecks(scope: WritingCheckScope): PreflightCheck<WritingPreflightInput>[];
/** Probe the pictures in the copy (status, size, framing marker). */
declare function probeWritingImages(draft: Pick<WritingDraft, 'body' | 'html'>, opts?: {
    fetch?: typeof fetch;
    origin?: string;
}): Promise<Record<string, PreflightImageFacts>>;
/** A registry of the writing checks plus any desk checks. */
declare function writingPreflightRegistry(scope: WritingCheckScope, extra?: readonly PreflightCheck<WritingPreflightInput>[]): PreflightRegistry<WritingPreflightInput>;
/** What the copy is: subject, body, html, sender. Schedule and recipient do not count. */
declare function writingPreflightFingerprint(draft: Partial<WritingDraft>): string;
type WritingRewriteRequest = {
    draft: WritingDraft;
    mode: 'rewrite' | 'regenerate';
    /** links, banned-terms, dashes, marketing-ban, merge-tags, voice, opener, placeholder-values, tracking-claim, doubled-words, sign-off, subject-length. */
    targets: string[];
    /** The failing reasons, as the writer's problem lines. */
    problems: string[];
    attempt: number;
};
/** What a desk can do on a retry. Every hook is optional; a missing one is a missing generator option. */
type WritingHooks = {
    /** The desk's compliance footer (outbound complianceFooterLines, newsletter complianceFooter). */
    footer?: (input: WritingPreflightInput) => string;
    /** The desk's List-Unsubscribe headers. */
    headers?: (input: WritingPreflightInput) => Record<string, string>;
    /** Reload settings, sender or suppression (returns the changed parts). */
    refresh?: (what: 'settings' | 'sender' | 'suppression', input: WritingPreflightInput) => Promise<Partial<WritingPreflightInput> | null>;
    /** The desk's writer (Fill, drip copy). Returns the new subject and body, or null. */
    rewrite?: (req: WritingRewriteRequest) => Promise<Pick<WritingDraft, 'subject' | 'body'> | null>;
    /** Re-probe links after the copy changed. */
    facts?: (draft: WritingDraft) => Promise<WritingFacts>;
};
/**
 * Apply one retry's directives to the draft. Code repairs run here; writer steps go to
 * hooks.rewrite (at most one writer call per retry); anything the desk cannot do is returned as
 * unsupported with why.
 */
declare function applyWritingDirectives(input: WritingPreflightInput, directives: readonly PreflightDirective[], failures: readonly PreflightFailure[], hooks?: WritingHooks, attempt?: number): Promise<{
    input: WritingPreflightInput;
    unsupported: PreflightUnsupported[];
}>;

/**
 * PLAT-814: the text rules for one-to-one outreach email (outbound). Pure functions, no imports, so
 * the checks (writing.ts outreachCopyChecks), the code repairs and the desks read the same rules.
 *
 * Every rule here is a defect that reached real prospects (12/3 fleet audit):
 * - a bare fallback opener ("there, I am assuming…") and a subject starting with it ("there - Quick question")
 * - a fallback that only makes sense as a value ("Text me at our shop line"), "your's", empty brackets
 * - a claim that we tracked the reader ("Saw you checked my last note")
 * - a doubled word or organization label ("Navy Elementary PTO PTO")
 * - a first touch with no sign-off name above the footer
 */
type OutreachHit = {
    term: string;
    excerpt: string;
};
/** The template as a contact with no fields would read it: every tag becomes its fallback. */
declare function renderOutreachFallbacks(text: string): string;
/** The body above the compliance footer (the last line that is only "--"), and the footer. */
declare function splitOutreachFooter(body: string): {
    core: string;
    footer: string;
};
/** A person's name to sign with (never empty, a placeholder, an address or the company itself). */
declare function outreachSignerName(fromName: string | null | undefined, senderCompany?: string | null): string;
/**
 * True when the body is signed by a person above the footer: one of its last lines is the sender's
 * name (or a {{sender_name}} tag in a template), or a short name on the line after a closing
 * ("Best,", "Peace,").
 */
declare function hasOutreachSignOff(body: string, opts?: {
    senderName?: string | null;
}): boolean;
/** Code repair: add "Best," and the name above the footer. Null when there is nothing to sign with. */
declare function addOutreachSignOff(body: string, opts?: {
    senderName?: string | null;
    template?: boolean;
}): string | null;
/**
 * The mailbox signature under a body, without saying the name twice: when the body already ends on
 * the signature's first line (the sender's name), that line of the signature is left out.
 */
declare function appendOutreachSignature(body: string, signature: string | null | undefined): string;
/**
 * What is wrong with the opener as the reader sees it (tags already filled, or filled with their
 * fallbacks). Empty when it reads like a person wrote it.
 */
declare function findPlaceholderOpener(subject: string, body: string, opts?: {
    requireFirstName?: boolean;
}): string[];
/** Code repair for the opener, on a template or a filled message. */
declare function repairPlaceholderOpener(subject: string, body: string, opts?: {
    requireFirstName?: boolean;
}): {
    subject: string;
    body: string;
};
/** Fallback phrases that only make sense as a value. Each one was sent to a real prospect, or is a stock placeholder. */
declare const OUTREACH_PLACEHOLDER_PHRASES: readonly string[];
/**
 * Placeholders a reader would see: a fallback that is not a value ("at our shop line"), "your's",
 * empty or bracketed blanks, a literal undefined or null; and in a template, a phone tag whose
 * fallback is not a number.
 */
declare function findPlaceholderValues(text: string): OutreachHit[];
/**
 * Code repair for the placeholders code can fix without guessing a value: "your's", a possessive
 * on a bare "your" fallback ("{{company|your}}'s" reads "your's"; it becomes "your team's"), a
 * bracketed name in the greeting (the first-name tag), and empty brackets.
 */
declare function repairPlaceholderValues(text: string): string;
/** The longest subject a template may have, read with every tag on its fallback. */
declare const OUTREACH_SUBJECT_MAX = 78;
/** Code repair: drop trailing clauses (after " / ", " - ", ": ", ", " or " | ") until the subject fits. Null when no cut makes it fit. */
declare function shortenOutreachSubject(subject: string, max?: number): string | null;
/** A sentence that tells the reader we watched them open, read or click. */
declare function findTrackingClaims(text: string): OutreachHit[];
/**
 * A word said twice in a row ("PTO PTO", "the the"), two organization labels in a row ("PTA PTO"),
 * and in a template an organization label right after the company tag (the name may already end in it).
 */
declare function findDoubledWords(text: string): OutreachHit[];
/** Code repair: keep the first of a doubled pair; drop a label that follows the company tag. */
declare function repairDoubledWords(text: string): string;

/** The one table (a migration file per brand; never run from an agent session). */
declare const WRITING_JOBS_TABLE = "staff_preflight_jobs";
declare const WRITING_JOBS_SQL = "create table if not exists staff_preflight_jobs (\n  id text primary key,\n  desk text not null,\n  title text not null default '',\n  origin text not null default '',\n  draft jsonb not null,\n  job jsonb,\n  record jsonb,\n  created_at timestamptz not null default now(),\n  updated_at timestamptz not null default now()\n);\ncreate index if not exists staff_preflight_jobs_waiting on staff_preflight_jobs (desk, updated_at) where job is not null;";
/** Any pg-like client (pg Pool, a Neon wrapper): query(text, params) -> { rows }. */
type WritingJobsDb = {
    query: (text: string, params?: unknown[]) => Promise<{
        rows: Array<Record<string, unknown>>;
    }>;
};
/** True when the jobs table exists (catalog read, cached 5 minutes per client). Never runs DDL. */
declare function writingJobsReady(db: WritingJobsDb): Promise<boolean>;
/** One item the desk wants rewritten: its copy as it stands now. */
type WritingJobItem = {
    /** Stable item id, desk scoped (e.g. outbound:<workspace>:<campaign>:<step>:<variant>). */
    id: string;
    desk: string;
    title: string;
    draft: WritingDraft;
};
/** The copy fingerprint a write-back compares against (a person's edit since queueing wins). */
declare function writingOrigin(draft: Pick<WritingDraft, 'subject' | 'body' | 'html'>): string;
type WritingQueueResult = {
    id: string;
    queued: boolean;
    why: 'queued' | 'running' | 'same-copy-reviewed' | 'same-copy-passed' | 'not-ready';
};
/**
 * Queue a writer run for one item (no work happens here). Idempotent: a running job keeps going,
 * and the exact copy that already ended in review or passed is not queued again.
 */
declare function queueWritingJob(db: WritingJobsDb, item: WritingJobItem, opts?: {
    reason?: string;
    now?: Date;
}): Promise<WritingQueueResult>;
/** Item ids of a desk whose job is waiting (queued, or a lease that expired), oldest first. */
declare function waitingWritingJobs(db: WritingJobsDb, desk: string, opts?: {
    now?: Date;
    limit?: number;
}): Promise<string[]>;
/** The stored result for an item (the desk shows it): passed copy, or the review. */
declare function readWritingJob(db: WritingJobsDb, id: string): Promise<{
    draft: WritingDraft;
    job: PreflightJob | null;
    record: PreflightRecord | null;
    origin: string;
} | null>;
type WritingJobRunOptions = {
    registry: PreflightRegistry<WritingPreflightInput>;
    target: PreflightTarget;
    /** The desk's writer (outbound Fill, the drip writer). Required: this is why the job exists. */
    rewrite: NonNullable<WritingHooks['rewrite']>;
    brand?: WritingBrandRules;
    /** Probe links again after a rewrite (404/410 only fail). */
    fetch?: typeof fetch;
    /** The card sink, per item (so each card links to its own campaign). */
    notify?: PreflightItemNotify | ((id: string) => PreflightItemNotify | undefined);
    /**
     * Write green copy back to the desk. `origin` is the fingerprint of the copy that was queued:
     * write only when the desk copy still matches it (writingOrigin), and return whether it wrote.
     */
    writeBack?: (id: string, draft: WritingDraft, origin: string) => Promise<boolean>;
    budgetMs?: number;
    leaseMs?: number;
    now?: () => Date;
};
/**
 * Advance queued writer jobs, one item after another, within one time budget (default 200 s).
 * Each step saves on the item's row; a green item is written back through `writeBack`.
 * Never throws (a failing item is logged and the rest go on).
 */
declare function runWritingJobs(db: WritingJobsDb, ids: readonly string[], opts: WritingJobRunOptions): Promise<PreflightJobResult[]>;
/** A desk's sweep: every waiting job of `desk`, oldest first, within the budget. */
declare function sweepWritingJobs(db: WritingJobsDb, desk: string, opts: WritingJobRunOptions): Promise<{
    waiting: number;
    results: PreflightJobResult[];
}>;
/** The plain problem lines a rewrite prompt carries (the writer is told exactly what failed). */
declare function writingRewriteLines(req: {
    mode: 'rewrite' | 'regenerate';
    problems: string[];
    targets: string[];
}): string[];
/**
 * An in-memory stand-in for the jobs table (desk tests, local runs). It understands exactly the
 * statements this module sends.
 */
declare function memoryWritingJobsDb(opts?: {
    ready?: boolean;
}): WritingJobsDb & {
    rows: Map<string, Record<string, unknown>>;
};

/**
 * PLAT-862 (Rob 12/3, a requirement): the preflight checklist every producing desk shows on every
 * item, like the blog editor's "Before this can publish" card. Framework-neutral: this file turns a
 * check registry (the SAME registry the generators self-check against and preflight runs) plus the
 * item's stored record and/or a live run into rows; ./ui renders them.
 *
 * No rule text lives here: every row's words come from the registered check (title, howToPass,
 * manualFix, ladder labels) and every state from a real run (live or the stored record).
 */

/** The groups a checklist is laid out in, in this order. */
declare const PREFLIGHT_GROUPS: readonly ["Copy", "Media", "Channel rules", "Schedule", "Brand voice", "Compliance"];
type PreflightGroup = (typeof PREFLIGHT_GROUPS)[number];
/** The group a check is shown under: its own `group`, a known id, or its id prefix. Null = unknown. */
declare function preflightGroupOf(check: {
    id: string;
    group?: PreflightGroup;
}): PreflightGroup | null;
/** One registered check, as plain data a desk can render (no run function). */
type PreflightCatalogEntry = {
    id: string;
    version: number;
    title: string;
    group: PreflightGroup;
    howToPass: string;
    manualFix: string;
    kinds: readonly PreflightKind[];
    channels?: readonly string[];
    /** The three automatic retries, in order (what each one changes). */
    ladder: readonly string[];
};
/** The registry as plain data. Checks with no known group show under Channel rules. */
declare function preflightCatalog<I>(registry: PreflightRegistry<I> | readonly PreflightCheck<I>[]): PreflightCatalogEntry[];
/** Does this entry apply to the item (same rule as registry.forTarget)? */
declare function catalogEntryApplies(entry: Pick<PreflightCatalogEntry, 'kinds' | 'channels'>, kind: PreflightKind, channel?: string): boolean;
/**
 * pass / fail, pending = applies but not measured yet (no record, changed since, or a fact that is
 * only measured later), not_applicable = skipped because it does not apply to this item.
 */
type PreflightRowState = 'pass' | 'fail' | 'pending' | 'not_applicable';
type PreflightRetryLine = {
    n: number;
    /** What the retry changed (the ladder step label). */
    changed: string;
    /** fixed = the check passed after this retry; failed = it still failed; skipped = no generator option. */
    outcome: 'fixed' | 'failed' | 'skipped';
    reason?: string;
};
type PreflightChecklistRow = {
    id: string;
    version: number;
    title: string;
    group: PreflightGroup;
    state: PreflightRowState;
    /** Where the state came from: this browser's live run, the stored preflight, or neither. */
    source: 'live' | 'record' | 'stale-record' | 'none';
    measured: string | number | boolean | null;
    limit: string | number | null;
    /** Plain words, measured against the limit (fail), or why it is not checked yet. */
    reason: string;
    howToPass: string;
    manualFix: string;
    retries: PreflightRetryLine[];
};
type PreflightChecklistSummary = {
    total: number;
    passed: number;
    failed: number;
    pending: number;
    notApplicable: number;
    /** "14/15 passed · 1 needs fix" */
    line: string;
};
type BuildPreflightChecklistInput = {
    catalog: readonly PreflightCatalogEntry[];
    kind: PreflightKind;
    channel?: string;
    /** The item's stored record (e.g. ai_meta.preflight). */
    record?: PreflightRecord | null;
    /** The record was made for different content (fingerprint mismatch). Its results show as last check. */
    recordStale?: boolean;
    /** Results of a live run in this view, by check id (evaluatePreflightChecks). */
    live?: Readonly<Record<string, PreflightCheckResult>> | null;
    /** Include rows for checks that do not apply (state not_applicable). Default false. */
    includeNotApplicable?: boolean;
    /** Rows for checks in the record that the catalog does not list (a brand's own checks). Default true. */
    includeRecordOnly?: boolean;
};
/** The retry history for one check from a stored record: each retry, what it changed, and how it ended. */
declare function preflightRetryHistory(record: PreflightRecord | null | undefined, checkId: string): PreflightRetryLine[];
/**
 * The checklist rows for one item. State precedence: a fresh stored record (the server ran the real
 * checks with the brand's rules and measured facts), then a live run here, then a stale record's
 * fail (shown as the last check), else not checked yet.
 */
declare function buildPreflightChecklist(input: BuildPreflightChecklistInput): PreflightChecklistRow[];
/** Counts plus the collapsed line, e.g. "14/15 passed · 1 needs fix". */
declare function preflightChecklistSummary(rows: readonly PreflightChecklistRow[]): PreflightChecklistSummary;
/** Rows in group order (Copy, Media, Channel rules, Schedule, Brand voice, Compliance), fails first in each. */
declare function groupPreflightRows(rows: readonly PreflightChecklistRow[]): Array<{
    group: PreflightGroup;
    rows: PreflightChecklistRow[];
}>;
/**
 * Run every check that applies, once, keeping each check's full result (pass, fail, or skipped
 * because a fact was not measured). The desk's live view; runPreflight keeps only failures.
 */
declare function evaluatePreflightChecks<I>(registry: PreflightRegistry<I>, input: I, target: {
    kind: PreflightKind;
    channel?: string;
}): Promise<Record<string, PreflightCheckResult>>;
/** One requirement line for the "what this will need" view (before generating). */
type PreflightRequirement = {
    group: PreflightGroup;
    text: string;
};
/** Measured vs limit in plain words: "84 / 70", "1080x1350 (needs 1080x1080)". */
declare function measuredVsLimit(row: Pick<PreflightChecklistRow, 'measured' | 'limit'>): string;
/**
 * The done-rule (PLAT-862): a check is not done until a desk can show it. Every registered check needs
 * a short plain-words title, a plain-words how-to-pass and a manual fix, and a group. Returns the
 * problems (empty = every check is ready to show).
 */
declare function checklistReadinessProblems<I>(checks: readonly PreflightCheck<I>[]): string[];
/**
 * "What this will need" from the registry itself: every check that will run on this kind and
 * channel, as its plain how-to-pass line, in group order. Desks add their spec lines on top.
 */
declare function catalogRequirements(catalog: readonly PreflightCatalogEntry[], kind: PreflightKind, channel?: string): PreflightRequirement[];

type PreflightFixGapsOutcome<I> = {
    input: I;
    applied: string[];
    fixed: string[];
    remaining: Array<{
        id: string;
        title: string;
        reason: string;
        howToPass: string;
    }>;
};
declare function preflightFixGaps<I>(opts: {
    registry: PreflightRegistry<I>;
    input: I;
    target: (input: I) => {
        kind: PreflightKind;
        channel?: string;
    };
    /** Apply one round's directives (the desk's retry applier). */
    apply: (input: I, directives: PreflightDirective[], failures: PreflightFailure[], round: number) => Promise<{
        input: I;
        unsupported?: PreflightUnsupported[];
        applied?: string[];
    }>;
    /** Can the desk run this directive here? Default: yes. */
    supported?: (d: PreflightDirective) => boolean;
    /** Only these check ids (the red rows). Empty or omitted: every failing check. */
    only?: readonly string[];
    /** Checks never attempted here (e.g. a recipient check on a template). */
    skip?: readonly string[];
    rounds?: number;
}): Promise<PreflightFixGapsOutcome<I>>;
/** Can a writing desk run this directive with these hooks? (Code repairs always; the rest need a hook.) */
declare function writingDirectiveSupported(d: PreflightDirective, hooks?: WritingHooks): boolean;
/**
 * Fix the gaps on writing (outbound steps and Focus touches, newsletter issues, page copy): code
 * repairs everywhere (dashes, first person, merge-tag fallbacks, sentence drops, alt text, gone
 * links, sender fallback), the desk's writer and footer/header builders when it passes them.
 * Recipient checks are never attempted on copy. Never saves.
 */
declare function writingFixGaps(opts: {
    registry: PreflightRegistry<WritingPreflightInput>;
    input: WritingPreflightInput;
    target: {
        kind: PreflightKind;
        channel?: string;
    };
    hooks?: WritingHooks;
    only?: readonly string[];
}): Promise<PreflightFixGapsOutcome<WritingPreflightInput> & {
    changes: Partial<Pick<WritingPreflightInput['draft'], 'subject' | 'body' | 'fromName' | 'html'>>;
}>;

/**
 * PLAT-866: the AuraFlux customer-production video output checks, in the shared registry, so brand
 * Shorts (Business Rocket, Pavilion, RCG) and AF customer production pass the same standard.
 *
 * Pure functions over measured facts (ffprobe size, the processing manifest summary, the recorded
 * caption placement, crop source and slot sizes, measured stream durations). No ffmpeg here.
 * AF is the source of truth: every threshold below is copied exactly from auraflux at
 * AF_VIDEO_OUTPUT_SOURCE.commit (file:line beside each). Never loosen one here; change it in AF first,
 * then refresh the frozen fixtures and AF_OUTPUT_CHECK_IDS (see video-output.test.ts).
 *
 * The results keep AF's shape and wording ({ id, ok, severity, message, details }) so AF can consume
 * these functions from the vendored package with identical pass/fail.
 */
declare const AF_VIDEO_OUTPUT_SOURCE: {
    readonly repo: "hskrg/auraflux";
    readonly commit: "00538b30bd4befaf6b408424b4ebc2877cb14b2e";
};
/** lib/preflight_checks/peaks_output_checks.js:17 */
declare const AF_EXPECTED_VERTICAL: {
    readonly width: 1080;
    readonly height: 1920;
};
/** lib/preflight_checks/peaks_output_checks.js:19: bottom share of a 9:16 frame covered by platform UI. */
declare const AF_PLATFORM_UI_BOTTOM_SHARE = 0.25;
/** lib/preflight_checks/peaks_output_checks.js:21: brand lower-third bar (96 px + 10 px margin) over 1920, i.e. (96 + 10) / 1920 (a literal so bundles tree-shake it; the golden test asserts it equals AF's). */
declare const AF_NAME_BAR_BOTTOM_SHARE = 0.05520833333333333;
/** lib/preflight_checks/peaks_output_checks.js:22 */
declare const AF_NAME_BAR_MAX_SHARE = 0.07;
/** lib/content_library/vertical_crop.js:787 (cappedPanelSize compares with a 0.001 slack, :944). */
declare const AF_MAX_UPSCALE_RATIO = 1.75;
declare const AF_UPSCALE_SLACK = 0.001;
/** lib/assembly_postprocess.js:79 (_avSyncOk default tolerance, seconds). */
declare const AF_AV_SYNC_TOLERANCE_SEC = 0.25;
/** lib/peaks_output_spec.js:26: social loudness target (-14 LUFS integrated, -1 dBTP, LRA 11). Applied by AF, not measured. */
declare const AF_LOUDNORM: {
    readonly I: -14;
    readonly TP: -1;
    readonly LRA: 11;
};
/** lib/content_library/peak_overlays.js:15: AF end card length (seconds). Rendered by AF, not checked by AF. */
declare const AF_END_CARD_SEC = 1.5;
/** The check ids in AF's peaks_output_checks.js CHECKS (drift-checked against the frozen AF copy). */
declare const AF_OUTPUT_CHECK_IDS: readonly ["af.output.resolution", "af.output.features", "af.output.captions_safe"];
/** AF pipeline rules (not in CHECKS) ported as checks over the same thresholds. */
declare const AF_PIPELINE_CHECK_IDS: readonly ["af.output.crop_upscale", "af.output.av_sync"];
type AfOutputSeverity = 'blocker' | 'major' | 'minor';
type AfOutputResult = {
    id: string;
    ok: boolean;
    severity: AfOutputSeverity;
    message: string;
    details: Record<string, unknown>;
};
type AfOutputSize = {
    width: number;
    height: number;
};
/** af.output.resolution: a vertical output must be exactly 1080x1920 (peaks_output_checks.js:32-41). */
declare function checkOutputResolution(size: AfOutputSize | null | undefined, { vertical }?: {
    vertical?: boolean | null;
}): AfOutputResult;
type AfFeatureSummary = {
    featuresOrdered?: string[];
    featuresApplied?: string[];
    featuresNotApplied?: string[];
    manifestPresent?: boolean;
};
/** af.output.features: every ordered feature was applied (peaks_output_checks.js:47-57). */
declare function checkFeaturesDelivered(summary: AfFeatureSummary | null | undefined): AfOutputResult;
type AfCaptionPlacement = {
    vertical: boolean;
    bottomShare: number;
};
type AfCaptionFacts = {
    captionsOrdered?: boolean;
    captionsApplied?: boolean;
    placement?: AfCaptionPlacement | null;
    nameBarShare?: number;
};
/** af.output.captions_safe: captions present and above the platform-UI zone and the name bar (peaks_output_checks.js:66-77). */
declare function checkCaptionsSafeZone({ captionsOrdered, captionsApplied, placement, nameBarShare }?: AfCaptionFacts): AfOutputResult;
/** One cropped panel: the source crop rect size and the output slot it fills. */
type AfCropPanel = {
    srcW: number;
    srcH: number;
    slotW: number;
    slotH: number;
    label?: string;
};
/**
 * af.output.crop_upscale: no crop is scaled past 1.75x to fill its slot. Same test as AF
 * cappedPanelSize (vertical_crop.js:940-954): fill = max(slotW/srcW, slotH/srcH), sides floored at 2,
 * over when fill > 1.75 + 0.001 (where AF pads the panel instead of stretching). No panels = pass.
 */
declare function checkCropUpscale(panels: readonly AfCropPanel[] | null | undefined): AfOutputResult;
/** Measured stream durations (seconds); null when ffprobe could not read one. */
type AfStreamDurations = {
    v: number | null;
    a: number | null;
};
/**
 * af.output.av_sync: audio and video streams end within 0.25 s of each other (assembly_postprocess.js:79-83).
 * As in AF, a duration that could not be measured never blocks.
 */
declare function checkAvSync(d: AfStreamDurations | null | undefined, toleranceSec?: number): AfOutputResult;
/** Every ported check by id (AF CHECKS first, then the pipeline rules). */
declare const AF_VIDEO_OUTPUT_CHECKS: {
    readonly 'af.output.resolution': typeof checkOutputResolution;
    readonly 'af.output.features': typeof checkFeaturesDelivered;
    readonly 'af.output.captions_safe': typeof checkCaptionsSafeZone;
    readonly 'af.output.crop_upscale': typeof checkCropUpscale;
    readonly 'af.output.av_sync': typeof checkAvSync;
};

/** Channels with no emoji unless the brand says otherwise (Rob 12/2). */
declare const DEFAULT_NO_EMOJI_CHANNELS: readonly string[];
/** A coming-soon feature and the phrases that would promote it. Patterns are RegExp sources (case-insensitive). */
type ComingSoonClaim = {
    feature: string;
    patterns: readonly string[];
};
/** What the image shows, measured by the desk's vision probe (Gemini on AuraFlux). */
type SocialImageVision = {
    /** The image URL that was looked at. */
    url: string;
    /** True when the image is an app screenshot. */
    screenshot?: boolean;
    /** True when the screenshot shows a retired screen or an older UI than the current one. */
    outdatedUi: boolean;
    outdatedReason?: string;
    /** False when the image does not show what the caption claims. */
    matchesCaption: boolean;
    mismatchReason?: string;
    /** The UI version the image was compared with. */
    uiVersion?: string;
    model?: string;
};
/** The current app UI, as the brand describes it to the vision probe and the retired-file check. */
type SocialCurrentUi = {
    /** Bumps when the app UI changes; a stored vision answer for an older version is measured again. */
    version: string;
    /** Today's main navigation, in order. */
    nav?: readonly string[];
    /** Screens, buttons and labels that no longer exist ("Create a video" wizard, "Start production"). */
    retired: readonly string[];
    /** Gallery file names (or URL fragments) known to show retired UI. */
    retiredFiles?: readonly string[];
};
/** Hashtags in the text (outside URLs), in order, as written. */
declare function hashtagsIn(text: string): string[];
/** Duplicate hashtags (case-insensitive) and whether more than one hashtag block exists. */
declare function hashtagDuplicates(text: string): {
    repeated: string[];
    blocks: number;
};
/**
 * Keep the first use of each hashtag, drop later repeats, and fold every hashtag block into one block
 * at the end. Prose is kept as written.
 */
declare function dedupeHashtags(text: string): string;
declare const hashtagDuplicatesCheck: SocialCheck;
/** Banned words found in the text (outside URLs), with a short excerpt each. Hashtags count too (#ViralShorts). */
declare function findBannedWords(text: string, words: readonly string[] | undefined): Array<{
    term: string;
    excerpt: string;
}>;
/** Drop every sentence (or hashtag) that uses one of the words. */
declare function dropSentencesWith(text: string, has: (s: string) => boolean): string;
declare const bannedWordsCheck: SocialCheck;
/** Emoji in the text (pictographs and flags; the © ® ™ marks are not counted). */
declare function findEmoji(text: string): string[];
/** Remove emoji and the spacing they leave behind. */
declare function stripEmoji(text: string): string;
declare function noEmojiChannelsOf(input: SocialPreflightInput): readonly string[];
declare const emojiPolicyCheck: SocialCheck;
/** The coming-soon claims the text makes. */
declare function findComingSoonClaims(text: string, claims: readonly ComingSoonClaim[] | undefined): Array<{
    feature: string;
    excerpt: string;
}>;
declare const productFactsCheck: SocialCheck;
/** A retired gallery file or retired-UI alt text on the post (no network). '' when none. */
declare function retiredUiMatch(post: SocialPreflightPost, ui: SocialCurrentUi | undefined): string;
declare const currentUiCheck: SocialCheck;
declare const imageMatchesCaptionCheck: SocialCheck;
declare const CONTENT_PREFLIGHT_CHECKS: readonly SocialCheck[];

/**
 * PLAT-860 (Rob 12/3: "the one thing i dont want anymore are these 12-13s videos that are crazy
 * rushed"): hard checks on every Short (9:16 Short, Reel, TikTok), measured on the rendered file.
 *
 * - video.min-duration: the Short runs 25 s or more (aim 30 to 45 s).
 * - video.voice-pace: the voice speaks 2.8 words a second or slower.
 * - video.scene-readable: no scene is on screen for less than 1.5 s.
 *
 * Each has three different retries, then the post is held with how to pass. Long-form video is
 * not checked.
 *
 * PLAT-860c (12/3): a pace or scene miss never costs a second voice call. The first two steps of
 * video.voice-pace and video.scene-readable re-time the EXISTING audio (wider pauses, up to 3%
 * slower playback, merged scenes): the voiceover text is unchanged, so no new voice characters
 * are spent. The last step may rewrite and re-voice, once, and only when the script itself is the
 * problem (outside 70 to 110 words); a script inside the band is never re-voiced for pace.
 * Facts come from the render stamp (videoDurationMs, voiceoverSeconds, voiceoverWords,
 * videoMinSceneSec) or an ffmpeg read of the file; a fact that could not be measured skips.
 */

type Check = PreflightCheck<SocialPreflightInput>;
/** The measured timing of the attached video (SocialPreflightFacts.videoTiming). */
type SocialVideoTiming = {
    /** Rendered length (seconds). */
    durationSec?: number | null;
    /** Voiceover audio length (seconds). */
    voiceoverSec?: number | null;
    /** Spoken words in the voiceover. */
    words?: number | null;
    /** Shortest scene (seconds). */
    minSceneSec?: number | null;
};
/**
 * The timing a render stamped on the post (no file read): what a retry is judged on right after
 * its re-render. null = no stamp. Same fields and order as gatherVideoTiming.
 */
declare function stampedVideoTiming(post: SocialPreflightPost): SocialVideoTiming | null;
/** Is the attached video a Short? (measured size first, then the post's format and channel) */
declare function socialPostIsShort(post: SocialPreflightPost): boolean;
/** Marks a rewrite step that runs only when the script is outside the 70 to 110 word band. */
declare const REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND = "script-out-of-band";
declare const minDurationCheck: Check;
declare const voicePaceCheck: Check;
declare const sceneReadableCheck: Check;
declare const PACE_PREFLIGHT_CHECKS: readonly Check[];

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
    /** 'pavilion': the PLAT marketing ban (the brand's list of customer and demo names). */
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
    /**
     * PLAT-618 P3b: image+text drafts need a confirmed gallery pick (or a confirmed Fill suggestion),
     * the same rule as the desk's Approve (needsGalleryConfirm). On for desks that enforce it.
     */
    requireGalleryConfirmed?: boolean;
    /**
     * PLAT-836 source mix (Rob 12/3: "gallery, unsplash and openai generated as long as its a mix"):
     * with requireGalleryConfirmed, an image our generator made (imageSource 'ai' with its model and
     * scene prompt recorded) counts as confirmed, the same way a gallery, site or Unsplash pick does.
     * Every other image check still runs. Off by default (Pavilion keeps gallery-confirmed only).
     */
    confirmAiImages?: boolean;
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
    /** PLAT-771: words this brand never uses (AuraFlux: viral, AI). All-caps terms match only in capitals. */
    bannedWords?: readonly string[];
    /** PLAT-771: channels with no emoji. Default LinkedIn, Google Business and Facebook; [] turns it off. */
    noEmojiChannels?: readonly string[];
    /** PLAT-771: coming-soon features (from the brand's product facts) the copy must not promote. */
    comingSoonClaims?: readonly ComingSoonClaim[];
    /** PLAT-771: the current app UI, for the outdated-screenshot check. */
    currentUi?: SocialCurrentUi;
    /** PLAT-771: image checks fail (instead of skipping) when the vision probe could not run. */
    requireImageVision?: boolean;
    /**
     * PLAT-833: feed channels whose posts must carry an image or a video (image.required-for-feed).
     * Default FEED_IMAGE_REQUIRED_CHANNELS (Facebook, Instagram, LinkedIn, Google Business).
     */
    imageRequiredChannels?: readonly string[];
    /** PLAT-833: channels where this brand explicitly allows a text-only feed post. Default none. */
    textOnlyChannels?: readonly string[];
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
    /** PLAT-831: Content-Type of each media URL, read anonymously (no cookie, no session). */
    mediaContentType?: Record<string, string> | null;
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
    /**
     * PLAT-654: the post's body (caption) as the desk stores it, before any code fix. When given,
     * post.code-fix-keeps-body checks that a code fix shortened it only as far as the channel limit
     * requires and kept its hashtags where the channel allows them. Undefined = the check skips.
     */
    storedBody?: string | null;
    /** PLAT-654: a brand-rule sentence drop ran (banned names, another brand's terms); set by the applier. */
    sentenceDropApplied?: boolean;
    /** PLAT-771: what the first image shows (vision probe). undefined / null = not measured. */
    imageVision?: SocialImageVision | null;
    /** PLAT-860: the attached video's length, voiceover length, spoken words and shortest scene. */
    videoTiming?: SocialVideoTiming | null;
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
/** PLAT-833: feed channels whose posts carry an image or a video unless the brand allows text-only. */
declare const FEED_IMAGE_REQUIRED_CHANNELS: readonly string[];
/**
 * PLAT-833: the media kind this post must carry, from what it says about itself (not from what it
 * has): 'video' for a video/short/reel format, 'image' for a feed post on an image-required channel
 * or a post flagged ai_meta.needsImage, else 'post-text'.
 */
declare function socialDeclaredMediaKind(post: SocialPreflightPost, brand?: SocialPreflightBrand): PreflightKind;
/**
 * The preflight kind of a post at a stage (draft: copy only). PLAT-833: a post that must carry an
 * image (socialDeclaredMediaKind) is preflighted as 'image' even with none attached, never as
 * 'post-text', so the image checks run (and image.required-for-feed fails it).
 */
declare function socialPreflightKind(post: SocialPreflightPost, stage: SocialPreflightStage, brand?: SocialPreflightBrand): PreflightKind;
declare const channelPolicyCheck: SocialCheck;
declare const youtubeTitleCheck: SocialCheck;
declare const linkUtmCheck: SocialCheck;
declare const marketingBanCheck: SocialCheck;
declare const channelAllowedCheck: SocialCheck;
declare const onePerDayCheck: SocialCheck;
/** PLAT-643: a staff-video/unapproved/ render, plain or encoded URL. */
declare function isUnapprovedVideoUrl(url: string | null | undefined): boolean;
declare const publicPathCheck: SocialCheck;
/** PLAT-831: a Content-Type a platform can fetch as media (not a JSON error or an HTML sign-in page). */
declare function isMediaContentType(contentType: string | null | undefined, kind?: 'image' | 'video' | 'any'): boolean;
/**
 * PLAT-831: every media URL the post will publish answers an anonymous fetch (no cookie, no Staff
 * session) with 200/206 and an image/* or video/* body. Buffer (TikTok, Google Business) and the
 * networks fetch the file anonymously; a Staff-only URL (401), a missing copy (404) or a JSON error
 * body is a hard fail. Before publish, a render still under staff-video/unapproved/ that answers
 * 401/403 passes here (Approve and the handoff move it to staff-video/approved/, and this check runs
 * again at the publish stage right before the handoff or send). A URL the probe could not reach at
 * all is not measured (skipped); the publish-stage gate re-reads it.
 */
declare const publicFetchCheck: SocialCheck;
/**
 * PLAT-833: a feed post on Facebook, Instagram, LinkedIn or Google Business (the brand's
 * imageRequiredChannels), or any post flagged ai_meta.needsImage, carries an image or a video,
 * unless the brand explicitly allows text-only on that channel (textOnlyChannels). Runs for every
 * kind, so a text-only row can never pass as post-text. Draft stage skips (media comes after Write).
 */
declare const imageRequiredForFeedCheck: SocialCheck;
/**
 * PLAT-833: the kind the post declares (video format, image-required feed channel or needsImage)
 * matches what the row carries. A video-format post with no video, or an image post carrying only
 * text, fails; the record's target kind then says what the post really is.
 */
declare const targetMatchesPostCheck: SocialCheck;
declare const sharedVideoCheck: SocialCheck;
declare const shakeCheck: SocialCheck;
declare const renderVersionCheck: SocialCheck;
/** PLAT-548, shared since P3b (@hskrg/preflight image.caption-required): our caption band. */
declare const captionRequiredCheck: SocialCheck;
/** PLAT-556, shared since P3b (@hskrg/preflight image.framed-still). */
declare const framedStillCheck: SocialCheck;
/**
 * PLAT-836 source mix: the image came from our generator and says so (imageSource 'ai', the model,
 * and the scene prompt: imagePrompt on the meta or the draft's visual.imagePrompt).
 */
declare function aiImageRecorded(meta: Record<string, unknown> | null | undefined): boolean;
/**
 * PLAT-618 P3b (@hskrg/preflight image.gallery-confirmed): an AI image+text draft's image was
 * picked from the gallery or its Fill suggestion was confirmed (needsGalleryConfirm). Video posts
 * and hand-made posts (no AI post meta) do not need it.
 */
declare const galleryConfirmedCheck: SocialCheck;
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
/**
 * PLAT-654 (regression from PLAT-650): the RCG title step replaced a one-paragraph YouTube caption
 * with its first 70 characters and lost the hashtags. A code fix may shorten the body only as far as
 * the channel's real limit requires, and may drop hashtags only where the channel forbids them
 * (Google Business). Runs when the desk passes the stored body (facts.storedBody).
 */
declare const codeFixKeepsBodyCheck: SocialCheck;
/** GBP hashtags are part of post.channel-policy (prePublishCheck); exported for the desk wording. */
declare function gbpHashtagReason(caption: string): string | null;
declare const SOCIAL_PREFLIGHT_CHECKS: readonly SocialCheck[];
/** The shared social registry (built once). */
declare function socialPreflightRegistry(): PreflightRegistry<SocialPreflightInput>;

/** Rob-HSKRG: the only voice Make video may store (same id as video/platform-tts). */
declare const CHANNEL_SPEC_VOICE_ID = "FuTer9FwKXtQWNVaEkED";
type ChannelSpecImageSource = 'gallery' | 'screenshots' | 'ai';
/** What a brand adds to its preflight rules so a generator can make posts to spec. */
type ChannelSpecBrand = SocialPreflightBrand & {
    /** Display name (AuraFlux, Pavilion, Business Rocket). */
    name: string;
    /** Words used only sparingly, per post and per channel month (AuraFlux: viral). */
    wordRules?: readonly MonthWordRule[];
    /** Feed image sources the brand allows (kit imageSources). Default gallery and screenshots. */
    imageSources?: readonly ChannelSpecImageSource[];
    /** Sources a still may never come from, with why (Pavilion: Staff screens). Matched on URL and alt. */
    bannedSources?: ReadonlyArray<{
        pattern: RegExp;
        reason: string;
    }>;
    /** Product facts the copy may use (the writer's ground truth). */
    productFacts?: readonly string[];
    /** Things the brand does not offer, never claimed (Business Rocket: growth guarantees). */
    notOffered?: readonly string[];
    /** Extra approved voice ids (a kit voice Rob approved). Rob-HSKRG is always allowed. */
    voiceIds?: readonly string[];
    /** Feed channels whose posts must carry an image (PLAT-833 default: Facebook, Instagram, LinkedIn, Google Business). */
    imageRequiredChannels?: readonly string[];
    /** Hashtag cap per channel (default the feed copy rules: Instagram 5, Facebook and LinkedIn 3, GBP 0). */
    maxHashtags?: Readonly<Record<string, number>>;
};
type ChannelSpecMedia = {
    /** What the post must carry: an image, a video, either, or nothing required. */
    kind: 'image' | 'video' | 'either' | 'none';
    /** Exact canvas (null: the channel takes any size). */
    size: {
        width: number;
        height: number;
        label: string;
    } | null;
    aspect: string | null;
    maxWidth: number | null;
    /** YouTube long-form: a custom thumbnail (16:9, 2 MB or less) is attached. */
    thumbnailRequired: boolean;
    thumbnailMaxBytes: number | null;
    allowedSources: readonly ChannelSpecImageSource[];
    bannedSources: ReadonlyArray<{
        pattern: RegExp;
        reason: string;
    }>;
    /** Media URLs are public https (never localhost, a relative path or a bare storage key). */
    publicHttps: true;
    /** Text+image posts carry the brand caption band (PLAT-548). */
    captionBand: boolean;
    /** Screenshots are framed on the canvas, never cover-cropped (PLAT-556). */
    framedStills: boolean;
    /** Gallery picks are confirmed (PLAT-618 P3b). */
    galleryConfirmed: boolean;
    /** App screenshots show the current UI only (AuraFlux). */
    currentUiOnly: boolean;
    /** The image shows what the caption says (picked together with the caption). */
    matchCaption: true;
    /** One file per post on a channel: a video is never shared by two posts on the same channel. */
    ownVideoFile: true;
    maxShakePx: number;
    /** PLAT-866: Shorts meet the AuraFlux customer-production video standard (@hskrg/preflight video-output). */
    afVideoStandard: true;
};
type ChannelSpecText = {
    maxChars: number;
    titleMax: number | null;
    titleRequired: boolean;
    descriptionRequired: boolean;
    maxHashtags: number;
    hashtagsOnce: true;
    oneHashtagBlock: true;
    emoji: boolean;
    link: FeedLinkMode;
    utmRequired: boolean;
    bannedWords: readonly string[];
    /** Sparing words: at most once a post, never as a promise, about maxShare of the channel's month. */
    brandWords: ReadonlyArray<{
        word: string;
        maxPerPost: 1;
        maxShare: number;
        prompt: string;
        avoid: readonly string[];
    }>;
    marketingBan: 'pavilion' | null;
    brandKey: string | null;
    otherBrands: ReadonlyArray<{
        brand: string;
        terms: readonly string[];
    }>;
    productFacts: readonly string[];
    comingSoon: readonly string[];
    notOffered: readonly string[];
    /** A code fix may shorten the body only to the channel limit and keeps its hashtags. */
    keepBodyOnFix: true;
};
type ChannelSpecVoice = {
    voiceIds: readonly string[];
    renderVersion: number;
    /**
     * PLAT-860: the Shorts pacing rule the writer is given and preflight confirms: a 70 to 110 word
     * script (30 to 45 s at natural speed 1.0), the cut 25 s or more, 2.8 words a second or slower,
     * every scene 1.5 s or more.
     */
    shortPace: {
        scriptWords: {
            min: number;
            max: number;
        };
        targetSeconds: {
            min: number;
            max: number;
        };
        minSeconds: number;
        maxWordsPerSecond: number;
        minSceneSeconds: number;
        speed: 1;
    };
};
/** PLAT-860: the Shorts pacing rule as spec fields (shorts-pace.ts). */
declare const CHANNEL_SPEC_SHORT_PACE: ChannelSpecVoice['shortPace'];
type ChannelSpecRepetition = {
    /** Ideas already used on this channel (this month; all time for a video). Never written again. */
    avoidIdeas: readonly string[];
    /** Assets (image or video keys) already on this channel this month (all time for a video). */
    avoidAssets: readonly string[];
    ideaWindow: 'month';
    videoAllTime: true;
    recycleMinDays: number;
    onePerChannelPerDay: true;
    timeZone: string;
};
type ChannelSpecPublish = {
    /** The brand posts to this channel. */
    allowed: boolean;
    /** A publish returns a platform id or live link, and a post is never sent twice. */
    proofRequired: true;
    noDuplicate: true;
};
type ChannelSpec = {
    brand: string;
    brandKey: string | null;
    channel: string;
    format: string;
    media: ChannelSpecMedia;
    text: ChannelSpecText;
    voice: ChannelSpecVoice;
    repetition: ChannelSpecRepetition;
    publish: ChannelSpecPublish;
    /** The brand rules the preflight checks read (the self-check runs them with this). */
    preflightBrand: SocialPreflightBrand;
};
/**
 * The spec for one brand, channel and format. `posts` (the desk's posts) fills the repetition
 * lists for `at` (the slot time): the ideas and assets already on that channel this month, plus all
 * time for a video.
 */
declare function resolveChannelSpec(brand: ChannelSpecBrand, input: {
    channel: string;
    format?: string;
    linkUrl?: string | null;
    posts?: readonly MonthFillPost[];
    at?: string | null;
    env?: Record<string, string | undefined>;
}): ChannelSpec;
/**
 * The spec as generator direction: `mustSay` lines are hard requirements, `mustAvoid` lines are the
 * banned words, sparing words, claims and the ideas already used on the channel. Brand desks pass
 * them as the run direction (references / mustAvoid), so the writer is given the rules before it
 * writes instead of preflight finding them after.
 */
declare function channelSpecPrompt(spec: ChannelSpec, opts?: {
    maxIdeas?: number;
}): {
    mustSay: string[];
    mustAvoid: string[];
};
/** PLAT-772: may the generator make an AI image for this channel? (Pavilion: never; gallery stills and screenshots only.) */
declare function specAllowsAiImages(spec: ChannelSpec): boolean;
/** Joins direction lines greedily into lines of at most maxChars (a longer single line is cut). */
declare function compactDirectionLines(lines: readonly string[], maxChars?: number): string[];
type ChannelSpecProblem = {
    checkId: string;
    field: string;
    message: string;
};
type ChannelSpecCheck = {
    ok: boolean;
    problems: ChannelSpecProblem[];
};
/**
 * The generator's self-check before it saves: the same preflight checks (run with the spec's brand
 * rules on what can be measured without a network or vision call), plus the spec's own media,
 * thumbnail, size, source, voice, sparing-word and repetition rules. A fail means "regenerate
 * differently", with the problems as the next try's must-avoid.
 */
declare function checkAgainstChannelSpec(spec: ChannelSpec, post: SocialPreflightPost, opts?: {
    imageSize?: {
        width: number;
        height: number;
    } | null;
    facts?: SocialPreflightFacts;
    siblings?: readonly SocialPreflightSibling[];
    posts?: readonly MonthFillPost[];
}): Promise<ChannelSpecCheck>;
/**
 * Copy shaped to the spec without a model call: emoji removed where the channel takes none, the
 * hashtag cap and one block, the length cap, and the channel's link mode (adaptFeedCopy). Feed
 * channels only; video copy is left to its writer.
 */
declare function shapeCopyToSpec(spec: ChannelSpec, text: string, opts?: {
    linkUrl?: string | null;
}): {
    text: string;
    changes: string[];
};
/** The self-check's problems as must-avoid lines for the next, different try. */
declare function specProblemsAsAvoid(check: ChannelSpecCheck): string[];
/**
 * Every preflight check, and the spec field that carries its rule into the generator. A check
 * missing here fails the spec coverage test: add the rule to the spec (and the generator prompt or
 * media step) first, then the check.
 */
declare const PREFLIGHT_SPEC_FIELDS: Readonly<Record<string, string>>;
/** The month filler's own holds and the spec field each one comes from. */
declare const MONTH_FILL_SPEC_FIELDS: Readonly<Record<string, string>>;
/** The spec field path exists on a resolved spec (the coverage test reads every mapped path). */
declare function channelSpecHasField(spec: ChannelSpec, path: string): boolean;
/**
 * Preflight is confirmation: a failing check on a post whose self-check passed is a spec gap (the
 * spec or the generator did not carry that rule). The month filler logs these.
 */
declare function specGaps(failedChecks: readonly string[], selfCheck: ChannelSpecCheck | null): string[];

/**
 * PLAT-836 (Rob 12/3): one idea pool per brand or client for the month fill, and the picker that
 * hands each open slot an idea its channel has not had this month.
 *
 * Why: FCW's December fill held 9 of 12 Facebook slots on month.repeat-idea. Its Fill desk picked
 * topics from the kit only (3 angles, 3 hooks, 5 pains); every one had been used by an older post
 * (cancelled ones too), so the picker cycled the same "stale" three, and the PLAT-798 fresh ideas
 * (product capabilities) are empty for a client org. Three re-drafts drew the same three again.
 *
 * Now: the pool is built from every source a brand has (kit angles, hooks and pains, its catalog of
 * products or services, its blog titles, seasonal and local angles, product capabilities), and
 * planIdeasForSlots takes the ideas already on each channel (this month, and within 90 days when
 * there is anything else) as input up front, so a fill or re-draft never draws a repeat.
 * ideaPoolCapacity reports the pool against the open slots before a fill (a shortfall goes to the
 * brand's rolling preflight card), instead of finding out as holds.
 */

type IdeaSource = 'kit' | 'catalog' | 'compare' | 'seasonal' | 'local' | 'blog' | 'capability' | 'fact';
type PoolIdea = {
    text: string;
    source: IdeaSource;
};
/** A product line or service the brand sells (FCW: laminate, LVP; CFJC: free towing). */
type IdeaCatalogItem = {
    name: string;
    kind?: 'product' | 'service';
    /** The brand's own idea lines for this item, used as written. */
    angles?: readonly string[];
};
/** The kit fields the pool reads (any brand kit shape with these fields works). */
type IdeaKitLike = {
    icp?: {
        pains?: readonly unknown[] | null;
    } | null;
    growth?: {
        smm?: {
            angles?: readonly unknown[] | null;
        } | null;
        ads?: {
            hooks?: readonly unknown[] | null;
        } | null;
    } | null;
};
type IdeaPoolSources = {
    kit?: IdeaKitLike | null;
    /** Products or services (site categories, inventory lines). */
    catalog?: readonly IdeaCatalogItem[];
    /** Published blog post titles (the brand's own site). */
    blogTitles?: readonly string[];
    /** Company brands: product capabilities (title, problem, solution). */
    capabilities?: ReadonlyArray<{
        title: string;
        problem?: string;
        solution?: string;
    }>;
    /** Extra idea lines the brand keeps (content pillars, promos). */
    facts?: readonly string[];
    /** What the brand is about in one or two words ("flooring", "junk car removal"), for seasonal and local angles. */
    noun?: string;
    /** Local angles (Calgary). */
    city?: string;
    /** YYYY-MM the fill is for (seasonal angles). */
    month?: string;
};
/**
 * An idea line as the writer should see it: no wrapping quotes, no "Simplify " prefix (a blog
 * title generator artefact), no trailing full stop. '' when it is not an idea.
 */
declare function cleanIdeaText(t: unknown): string;
/** The idea's key (the same normalisation the month repeat rule uses on a post's topic). */
declare function ideaKey(text: string): string;
/**
 * Every idea the brand has, deduped by idea key, interleaved across sources (kit, catalog,
 * seasonal, local, blog, comparisons, capabilities, facts) so the first picks are varied.
 */
declare function buildIdeaPool(src: IdeaPoolSources): PoolIdea[];
type IdeaSlot = {
    channels: readonly string[];
    scheduledAt: string | Date;
    video?: boolean;
};
/**
 * One idea per slot, in slot order. A slot never gets an idea that is
 * - in `avoid` (the re-draft's must-avoid ideas, in words),
 * - on any of its channels in the slot's month (any post that can still run: drafts count, a
 *   cancelled or failed post does not),
 * - for a video slot, any video idea that ever ran on its channels,
 * - or given to another slot on the same channel and month in this plan.
 * Ideas with no use on the channel within `recentDays` (default 90) come first; one used before
 * that window but not this month is the fallback (oldest use first). '' when nothing is left.
 */
declare function planIdeasForSlots(opts: {
    pool: ReadonlyArray<string | PoolIdea>;
    posts: readonly MonthFillPost[];
    slots: readonly IdeaSlot[];
    avoid?: readonly string[];
    timeZone?: string;
    recentDays?: number;
}): {
    ideas: string[];
    shortfall: number;
};
type IdeaCapacityRow = {
    channel: string;
    month: string;
    /** Open slots on the channel this month. */
    open: number;
    /** Pool ideas not on the channel this month (what the fill can draw on). */
    available: number;
    /** Of those, ideas not used on the channel in the last 90 days. */
    fresh: number;
    /** Open slots the pool cannot fill without a repeat. */
    shortfall: number;
};
/**
 * Before a fill: per channel and month, the open slots against the ideas the pool still has for
 * them. A row with shortfall > 0 means holds on month.repeat-idea if the fill ran as it is.
 */
declare function ideaPoolCapacity(opts: {
    pool: ReadonlyArray<string | PoolIdea>;
    posts: readonly MonthFillPost[];
    slots: readonly IdeaSlot[];
    timeZone?: string;
    recentDays?: number;
}): IdeaCapacityRow[];
/** One line per channel: "facebook 2026-12: 9 open, 41 ideas (38 not used in 90 days), short 0". */
declare function ideaCapacityLines(rows: readonly IdeaCapacityRow[]): string[];
/**
 * The rolling preflight card event (@hskrg/board-notify filePreflightCard shape) for a pool that
 * cannot fill its open slots: one item per brand and month, with how to pass.
 */
declare function ideaCapacityPreflightEvent(input: {
    brand: string;
    brandLabel?: string;
    rows: readonly IdeaCapacityRow[];
    itemUrl?: string;
}): {
    brand: string;
    brandLabel?: string;
    desk: string;
    itemId: string;
    itemTitle: string;
    itemUrl: string;
    checkIds: string[];
    body: string;
    event: 'failed';
} | null;

/**
 * PLAT-836 follow-up (Rob 12/3): "remember its a mix to use unsplash not always use it, they can use
 * gallery, unsplash and openai generated as long as its a mix".
 *
 * The image pool (image-pool.ts) rotates IMAGES. This file rotates SOURCES, so a channel's month is a
 * mix, never mostly one source:
 * - own: the brand's or client's gallery and site photos (brands: also Staff example screens of the
 *   current UI);
 * - unsplash: a credited Unsplash photo for the idea;
 * - ai: an OpenAI-generated scene (the brand's existing AI image path);
 * - recycled: a still from a past post, back on the channel only after 90 days.
 *
 * Per channel per month: count the sources of the channel's image posts so far (imageMixSourceOf over
 * ai_meta provenance), pick the next post's source from what is under-represented (no source above
 * maxShare, default half, when another source is allowed), then the best image inside that source
 * (rankImagePool: unused, least recently used, relevance, aspect fit). A source with nothing that
 * passes falls through to the next one. The channel spec wins over the mix: a forbidden source is
 * never in the order (Pavilion LinkedIn: no AI images; AuraFlux: current UI screens only).
 *
 * Every pick records `imageMixSource` on the post's ai_meta (with the existing provenance), so the mix
 * is measurable (channelImageSourceMix, imageSourceMixRows, the fill summary).
 */

type ImageMixSource = 'own' | 'unsplash' | 'ai' | 'recycled';
/** Tie-break order (own stills first when two sources are equally short). */
declare const IMAGE_MIX_SOURCES: readonly ImageMixSource[];
/** No single source above half of a channel's image posts in a month (when another is allowed). */
declare const DEFAULT_IMAGE_MIX_MAX_SHARE = 0.5;
/** Target weights: own, Unsplash and AI share evenly; recycled is a mix-in (half a share). */
declare const DEFAULT_IMAGE_MIX_WEIGHTS: Readonly<Record<ImageMixSource, number>>;
type ImageMixRule = {
    /** Highest share one source may reach on a channel's month (0 to 1). Default 0.5. */
    maxShare?: number;
    /** Relative target weights (0 drops a source from the mix). */
    weights?: Partial<Record<ImageMixSource, number>>;
    /** Only these sources (AuraFlux: own current-UI screens only). Unset: every source. */
    allowed?: readonly ImageMixSource[];
    /** Never these sources (a channel spec: Pavilion LinkedIn forbids ai). */
    forbidden?: readonly ImageMixSource[];
};
/** A brand's mix policy: a default rule plus per-channel rules (the channel rule wins field by field). */
type ImageMixPolicy = ImageMixRule & {
    channels?: Readonly<Record<string, ImageMixRule>>;
};
/** The rule for one channel (brand default merged with the channel's own; forbidden lists add up). */
declare function imageMixRuleFor(policy: ImageMixPolicy | null | undefined, channel: string): Required<Pick<ImageMixRule, 'maxShare'>> & ImageMixRule;
/** The mix source of a pool still (site, gallery and Staff screens are own stills). */
declare function mixSourceOfPool(source: PoolImageSource): ImageMixSource;
/**
 * Where a post's image came from, read from its ai_meta provenance: the explicit imageMixSource
 * first, then recycled (recycledFrom / recycledImageFrom / imagePool recycled), Unsplash (imageSource
 * or imageCredit), AI (imageSource ai or syntheticMedia), else own (gallery, screenshot, site photo).
 * null when the meta says nothing about the image.
 */
declare function imageMixSourceOf(meta: Record<string, unknown> | null | undefined): ImageMixSource | null;
/** A post's image source for the mix, or null (a video, no image, or no provenance). */
declare function postImageMixSource(post: MonthFillPost): ImageMixSource | null;
type ImageMixCounts = Record<ImageMixSource, number>;
declare function emptyMixCounts(): ImageMixCounts;
/**
 * The channel's image sources in the month of `at` (drafts, scheduled and published; not cancelled or
 * failed). `unknown` counts image posts with no provenance (left out of the balance).
 */
declare function channelImageSourceMix(posts: readonly MonthFillPost[], opts: {
    channel: string;
    at: string | Date | null | undefined;
    timeZone?: string;
    excludeIds?: readonly string[];
}): {
    month: string;
    counts: ImageMixCounts;
    total: number;
    unknown: number;
};
type ImageSourceOrder = {
    /** Sources to try, best first (forbidden and unavailable ones left out). */
    order: ImageMixSource[];
    counts: ImageMixCounts;
    total: number;
    /** Why a source is not in the order (spec-forbidden, not available here, weight 0). */
    skipped: Array<{
        source: ImageMixSource;
        reason: string;
    }>;
    maxShare: number;
};
/**
 * The order to try sources for the channel's next image post: the most under-represented against its
 * target share first; a source that would go above maxShare goes last (still a fallback, so the
 * channel never runs dry). `available`: the sources this caller can make at all (Unsplash needs a
 * key; AI needs an image maker; recycled needs past posts).
 */
declare function imageSourceOrder(input: {
    counts: ImageMixCounts;
    available: readonly ImageMixSource[];
    rule?: ImageMixRule | null;
    /** Sources the channel spec forbids here (on top of the rule's). */
    forbidden?: readonly ImageMixSource[];
}): ImageSourceOrder;
/** Spec sources for the mix: a spec that does not allow AI images forbids `ai`. */
declare function forbiddenMixSourcesForSpec(input: {
    allowAi?: boolean | null;
    allowedSources?: readonly string[] | null;
}): ImageMixSource[];
type MixCandidate = {
    source: ImageMixSource;
    image: RankedPoolImage | null;
};
type MixPickNote = {
    source: ImageMixSource;
    reason: string;
};
/**
 * The ranked candidates for one post across sources, in mix order: up to `perSource` pool stills for
 * each pool source (own, recycled, unsplash), and one `{ source: 'ai', image: null }` entry for the
 * AI maker. The caller tries them in order and falls through on a failure. Unsplash is searched
 * (lazily, once) only when the order reaches it and fewer than `need` candidates came before.
 * `notes` says why each source gave nothing (spec-forbidden, no candidates, search failed), for the
 * fill log and a flag that names the real cause.
 */
declare function imageMixCandidates(opts: RankImagePoolOpts & {
    pool: readonly PoolImage[];
    rule?: ImageMixRule | null;
    forbidden?: readonly ImageMixSource[];
    /** An AI image maker is wired for this channel. */
    ai?: boolean;
    /** Unsplash search for this post (server side); omitted = Unsplash not configured. */
    unsplash?: () => Promise<{
        ok: true;
        images: PoolImage[];
    } | {
        ok: false;
        error: string;
    }>;
    perSource?: number;
    need?: number;
}): Promise<{
    order: ImageSourceOrder;
    candidates: MixCandidate[];
    notes: MixPickNote[];
}>;
/** "own 3, unsplash 2, ai 2, recycled 1" (sources with 0 left out; "none" when empty). */
declare function mixCountsLine(counts: Partial<ImageMixCounts>): string;
type ImageSourceMixRow = {
    channel: string;
    month: string;
    counts: ImageMixCounts;
    total: number;
    unknown: number;
    /** The largest share one source has (0 to 1). */
    topShare: number;
    topSource: ImageMixSource | null;
    /** A source is above maxShare while another source is in use or allowed. */
    overShare: boolean;
};
/** Per channel per month: how the image posts split by source (the mix made measurable). */
declare function imageSourceMixRows(posts: readonly MonthFillPost[], opts?: {
    timeZone?: string;
    maxShare?: number;
    channels?: readonly string[];
    months?: readonly string[];
}): ImageSourceMixRow[];
/** "linkedin 2026-12: own 3, unsplash 2, ai 2 (top own 43%)". */
declare function imageSourceMixLines(rows: readonly ImageSourceMixRow[]): string[];

/**
 * PLAT-845 (Rob 12/3, reuse rule: "the same Short across platforms is fine, never twice on one
 * platform"): video lanes with no video maker of their own get that week's Short.
 *
 * Rob's per-channel cadence (CHANNEL_CADENCE_V2) plans video lanes no brand Fill makes:
 *   - Facebook short (Tue), LinkedIn short (Thu), Google Business short (Fri);
 *   - TikTok long video (Sat, every other week).
 * Instead of leaving them open (`no_video_maker`), each lane reuses a Short the brand already made
 * (or has queued) that week:
 *   - Facebook and LinkedIn take the video itself;
 *   - Google Business takes the Short's cover still with the Short's copy (the Business Profile API
 *     takes no video in a post);
 *   - TikTok long takes that week's long-form video (YouTube long), else a Short from this month
 *     that has never run on TikTok (TikTok's spec takes either; the week's own Short is already on
 *     the TikTok short lane, so it can never be that one).
 * A lane whose channel already ran the Short (any time) or has nothing to reuse stays open, and the
 * plan check social.cadence-lane-has-maker names it.
 *
 * PLAT-861 by-day model (Rob 12/3: "each day you post you are posting one render ... to all video
 * platforms"): a video day has ONE Short, posted the same day everywhere. The Facebook, LinkedIn
 * and Google Business Short lanes take THAT DAY's Short (no next-day or other-day reuse; a day with
 * no Short leaves the lane open unless spillDays allows a nearby one). LinkedIn posts it as NATIVE
 * video (Videos API). Google Business (2 posts a week: Mon Short cover, Thu image) takes Monday's
 * Short's cover still and copy. Separately, EVERY Short goes to the profile's photos and videos
 * once it is live (gbpProfileVideosDue / runGbpProfileVideos), whether or not a GBP post carries
 * it. Long videos are YouTube only (Rob 12/3 final); the TikTok long rule stays for old plans.
 */

type LaneSlotLike = {
    /** 'short' or 'video' (long). */
    kind: string;
    channels: readonly string[];
    scheduledAt: string | Date;
};
type LaneReuseMode = 'video' | 'cover';
/** How each no-maker lane reuses a Short. */
declare const LANE_REUSE_RULES: Readonly<Record<string, {
    kinds: readonly string[];
    mode: LaneReuseMode;
    long?: boolean;
}>>;
type LaneReusePick = {
    slot: LaneSlotLike;
    channel: string;
    mode: LaneReuseMode;
    master: MonthFillPost;
    /** videoGroupId of the master pack, or `asset:<video key>` for a made video with no group. */
    groupKey: string;
    /** Why this master (same week Short, the week's long video, a Short new to TikTok). */
    why: string;
};
type LaneReuseLeftover = {
    slot: LaneSlotLike;
    channel: string;
    reason: string;
};
/** PLAT-861: the New York calendar day (YYYY-MM-DD) of `at`. */
declare function laneDayKey(at: string | Date, timeZone?: string): string;
/** Monday (YYYY-MM-DD) of the ISO week `at` falls in, New York time. */
declare function laneWeekKey(at: string | Date, timeZone?: string): string;
/**
 * Pick a master for every open no-maker lane. Pure: the month fill creates the drafts. Masters are
 * live or drafted (a queued render counts: the lane draft gets the file when it is made).
 */
declare function planShortLaneReuse(input: {
    slots: readonly LaneSlotLike[];
    posts: readonly MonthFillPost[];
    timeZone?: string;
    /** Look this many days either side of the slot's week for a Short when the week has none (default 0). */
    spillDays?: number;
    /**
     * PLAT-861: 'day' (default, the by-day model: that day's Short only) or 'week' (PLAT-845: the
     * nearest Short that week; kept for the 11/26 cadence).
     */
    match?: 'day' | 'week';
}): {
    picks: LaneReusePick[];
    leftover: LaneReuseLeftover[];
};
/**
 * PLAT-845 fix: the format a lane post has on its channel. Facebook, LinkedIn and Google Business
 * take only feed posts (SOCIAL_CHANNEL_RULES): the Short's video goes in a feed post on FB / LI and
 * its cover still on GBP. 'short' failed post.channel-policy / spec.self-check there. TikTok: video.
 * PLAT-861: a LinkedIn feed post with a videoUrl publishes as native video (linkedinAdapter).
 */
declare function laneFormat(channel: string, mode: LaneReuseMode): 'feed' | 'video';
/** Keep lane slots inside the run's window (now, through end of day ET). */
declare function laneSlotsInWindow<S extends LaneSlotLike>(slots: readonly S[], now: Date, through: string): S[];
/** The draft a lane pick becomes (the brand's createDraft input). */
declare function laneReuseDraft(pick: LaneReusePick, opts?: {
    caption?: string;
}): {
    channel: string;
    format: 'short' | 'video' | 'feed';
    caption: string;
    title: string;
    linkUrl: string;
    imageUrls: string[];
    videoUrl: string;
    visibility: 'public';
    scheduledAt: string;
    aiMeta: Record<string, unknown>;
};
type LaneMakerProblem = {
    channel: string;
    kind: string;
    open: number;
    message: string;
};
/**
 * social.cadence-lane-has-maker: a planned lane must have a maker on the brand (its own video maker,
 * the Short reuse above, or image+text). Fails per lane that stays open, by name.
 */
declare function cadenceLaneMakerProblems(input: {
    slots: readonly LaneSlotLike[];
    hasMaker(slot: LaneSlotLike, channel: string): boolean;
    /** Lanes the Short reuse covers this run (planShortLaneReuse picks). */
    reused?: readonly {
        slot: LaneSlotLike;
        channel: string;
    }[];
}): LaneMakerProblem[];
/**
 * PLAT-845: after the render, a Google Business lane-reuse post gets its Short's cover still (the
 * master's coverUrl, thumbnailUrl or posterUrl). Returns the posts that got one.
 */
declare function attachLaneReuseCovers(store: {
    getSocialPost(workspaceId: string, id: string): Promise<MonthFillPost | null>;
    updateSocialPost?(workspaceId: string, id: string, input: Record<string, unknown>): Promise<boolean>;
}, workspaceId: string, postIds: readonly string[], coverOf?: (master: MonthFillPost) => Promise<string | null>): Promise<string[]>;
/** Recorded on the Short (the pack master) once it is on the Google Business profile, or failed. */
type GbpProfileVideoMeta = {
    videoUrl: string;
    /** Location media item name (accounts/../locations/../media/..) once uploaded. */
    mediaName?: string;
    uploadedAt?: string;
    error?: string;
    attempts?: number;
};
/** Upload attempts before a Short is left for a person (the error stays on the post). */
declare const GBP_PROFILE_VIDEO_MAX_ATTEMPTS = 3;
type GbpProfileVideoDue = {
    master: MonthFillPost;
    groupKey: string;
    videoUrl: string;
};
/**
 * PLAT-861 (Rob 12/3): every Short goes to the Google Business profile's photos and videos, with
 * or without a GBP post that day (GBP posts only 2 a week). A Short is due once it is live on its
 * home channel (published, or scheduled and its time has passed) with an https file, and no post
 * of its pack records an upload (aiMeta.gbpProfileVideo.mediaName). One per pack, YouTube first.
 * Pure; runGbpProfileVideos does the uploads.
 */
declare function gbpProfileVideosDue(input: {
    posts: readonly MonthFillPost[];
    now?: Date;
}): GbpProfileVideoDue[];
/**
 * PLAT-861: upload every due Short to the GBP profile (the brand passes the Business Profile
 * upload, uploadGoogleBusinessLocationVideo, bound to its location and token) and record the
 * result on the Short (`mark`), so a pack is uploaded once. A failure is recorded with its
 * attempt count and retried on later runs, up to GBP_PROFILE_VIDEO_MAX_ATTEMPTS.
 */
declare function runGbpProfileVideos(deps: {
    posts: readonly MonthFillPost[];
    now?: Date;
    upload(videoUrl: string): Promise<{
        name: string;
    }>;
    mark(postId: string, meta: GbpProfileVideoMeta): Promise<unknown>;
    /** Most uploads per run (default 4). */
    max?: number;
    log?(line: string): void;
}): Promise<{
    uploaded: string[];
    failed: Array<{
        id: string;
        error: string;
    }>;
}>;

type MonthFillPost = {
    id: string;
    channel: string;
    status?: string | null;
    scheduledAt?: string | Date | null;
    publishedAt?: string | Date | null;
    caption?: string | null;
    title?: string | null;
    linkUrl?: string | null;
    format?: string | null;
    videoUrl?: string | null;
    imageUrls?: readonly string[] | null;
    aiMeta?: Record<string, unknown> | null;
};
/**
 * The media a post shows: the video file, else the picked image source, else the first image. A
 * reused feed placement (ai_meta.feedPack) counts as its pack's master art, whatever size it was
 * refit or padded to, so the same image never goes on one channel twice.
 */
declare function socialAssetKey(post: MonthFillPost): string;
/**
 * PLAT-772: an image source as a match key (no protocol, www, query or case), so the same gallery
 * still matches whether it was stored on onpavilion.com or www.onpavilion.com.
 */
declare function imageSourceKey(url: unknown): string;
/** Every image source a post shows (pack master art, picked source, original, gallery pick, first image). */
declare function imageSourceKeysOf(post: MonthFillPost): string[];
type ImageSourceUse = {
    /** Image source keys a new image+text post on the channel may not use (imageSourceKey). */
    blocked: Set<string>;
    /** Per source key: when it last ran (or runs) on the channel, and how often. Any time, for rotation. */
    onChannel: Map<string, {
        lastMs: number;
        count: number;
    }>;
    /** Per source key: how many posts on any channel use it this month (spread stills across channels). */
    monthAnyChannel: Map<string, number>;
};
/**
 * PLAT-772: which image sources a new image+text post on `channel` at `at` may not use, and how the
 * rest have been used (for rotation). Blocked: any image on that channel (draft, approved, scheduled,
 * publishing or published) in the same month or within `minDays` (90, Rob 12/3: image+text comes
 * back on a platform only after 90 days), plus every source a month-fill re-draft already tried on
 * that channel that day (cancelled with ai_meta.monthFillCancel), so a retry always picks a
 * different still. Videos are not image sources. Other channels never block (cross-platform reuse).
 */
declare function imageSourcesUsedOnChannel(posts: readonly MonthFillPost[], opts: {
    channel: string;
    at: string | Date | null | undefined;
    timeZone?: string;
    minDays?: number;
    excludeIds?: readonly string[];
}): ImageSourceUse;
/**
 * PLAT-772: the stills `channel` may use at `at`, best first: never a source blocked there
 * (imageSourcesUsedOnChannel), a banned one or an `exclude`d one; then never used on the channel
 * before, else the longest ago; then the one fewest channels use this month; then catalog order.
 * The month filler and the Fill desk take the first that attaches, so the gallery rotates.
 */
declare function rankStillsForChannel<T extends {
    url: string;
    alt?: string;
}>(items: readonly T[], opts: {
    channel: string;
    at: string | Date | null | undefined;
    posts: readonly MonthFillPost[];
    timeZone?: string;
    minDays?: number;
    exclude?: readonly string[];
    banned?: (item: T) => boolean;
    excludeIds?: readonly string[];
}): T[];
/** The copy, normalized (no hashtags, links, emoji or punctuation), hashed. '' for no copy. */
declare function socialContentHash(text: string | null | undefined): string;
/** The idea: the Fill topic when there is one, else the opening line. */
declare function socialIdeaKey(post: MonthFillPost): string;
/** The idea in words (the Fill topic, else the opening line), for the generator's must-avoid list. */
declare function socialIdeaText(post: MonthFillPost): string;
/**
 * PLAT-772: the ideas a re-draft of `candidate` must not use, in words: every live idea on its own
 * channel in its month, and for a video every video idea that ever ran on that platform (a video
 * never repeats there). Newest first, deduped by idea key. The repeat rule itself is unchanged
 * (monthRepeatOnPlatform); this only tells the generator what is taken.
 */
declare function monthIdeasToAvoid(candidate: MonthFillPost, existing: readonly MonthFillPost[], opts?: {
    timeZone?: string;
    limit?: number;
}): string[];
/**
 * The first topic whose idea is not in `avoid` and not already `taken` in this run (idea keys, the
 * same normalisation as socialIdeaKey). '' when every topic is taken: the slot is left open rather
 * than drafted as a repeat.
 */
declare function pickTopicAvoiding(topics: readonly string[], avoid: readonly string[], taken?: Set<string>): string;
/**
 * PLAT-798: fresh ideas when the topic list runs out (month.redraft-none): each product feature's
 * problem and outcome, plus the brand's product facts, blog titles and peaks, as idea lines. The
 * Fill desk appends them after its own topics, so pickTopicAvoiding still skips anything used on
 * the channel; must-avoid is unchanged.
 */
declare function freshIdeaPool(sources: {
    capabilities?: ReadonlyArray<{
        title: string;
        problem?: string;
        solution?: string;
        surface?: string;
    }>;
    productFacts?: readonly string[];
    blogTitles?: readonly string[];
    peaks?: readonly string[];
    features?: readonly string[];
}): string[];
/**
 * Must-avoid lines for the generator direction (the brand-kit direction keeps at most 12 items of
 * 400 characters, and its guard matches an item literally, so the ideas go in a few long lines
 * that never appear verbatim in a post).
 */
declare function avoidIdeasDirection(avoidByChannel: Readonly<Record<string, readonly string[]>>, opts?: {
    maxLines?: number;
    maxChars?: number;
}): string[];
type MonthRepeat = {
    repeat: false;
} | {
    repeat: true;
    kind: 'asset' | 'content' | 'idea';
    otherId: string;
    reason: string;
};
/** Rob 12/3: image+text may come back on the same platform after this many days. */
declare const RECYCLE_MIN_DAYS = 90;
/** Rob 12/3: recycled image+text is a mix-in, about 1 in 4 of a channel's feed posts per month. */
declare const RECYCLE_MAX_SHARE = 0.25;
/** A Short / video post (made, or waiting for its render). Everything else is image+text. */
declare function isVideoPost(post: MonthFillPost): boolean;
/**
 * Does `candidate` repeat something already live on its own channel? Posts on other channels never
 * count (reuse across platforms is allowed). Rob 12/3: "we def cant reuse videos but image+text we
 * could mix in old posts every 90 days":
 * - a video (Short) never runs twice on one platform: the same file, copy or idea at any time;
 * - image+text: the same image or copy only once `minDays` (90) have passed since it last ran there;
 * - any post: the same image, copy or idea not twice in one month.
 */
declare function monthRepeatOnPlatform(candidate: MonthFillPost, existing: readonly MonthFillPost[], opts?: {
    timeZone?: string;
    minDays?: number;
}): MonthRepeat;
/** PLAT-905: the ideas (in words) live on other channels the same day as `candidate`, for a re-draft's must-avoid list. */
declare function dayIdeasOnOtherChannels(candidate: MonthFillPost, existing: readonly MonthFillPost[], opts?: {
    timeZone?: string;
}): string[];
/** The check id a same-day cross-channel topic hold carries (PLAT-905). */
declare const DAY_REPEAT_TOPIC_CHECK = "day.repeat-topic";
type DayTopicRepeat = {
    repeat: false;
} | {
    repeat: true;
    otherId: string;
    otherChannel: string;
    reason: string;
};
/**
 * PLAT-905 (RCG 12/4: a LinkedIn image post at 9:30 and a YouTube Short at noon, both "The Work You
 * Already Do"): is the candidate's topic already going out on ANOTHER channel the same day (brand
 * time zone) as a different asset?
 *
 * One asset a day posted to every channel of its type is the plan, not a repeat: placements of the
 * same Short pack, feed pack or lane reuse (the same file or the same pack ids) never count. What
 * is blocked is a second, separately made post on the same idea that day. The next day is free
 * (monthRepeatOnPlatform still keeps an idea off its own channel for the month).
 */
declare function dayTopicRepeatAcrossChannels(candidate: MonthFillPost, existing: readonly MonthFillPost[], opts?: {
    timeZone?: string;
}): DayTopicRepeat;
/** Engagement score of a post where the data exists (ai_meta.engagement or ai_meta.metrics), else null. */
declare function postEngagement(post: MonthFillPost): number | null;
/**
 * Every master asset is UNIQUE (newly made, fanned out the same day to every platform of its type)
 * or RECYCLED (drawn from earlier collateral instead of producing new). Stored as
 * ai_meta.assetOrigin, with ai_meta.recycledFrom = the original asset's post id when recycled.
 */
type AssetOrigin = 'unique' | 'recycled';
/** The days that must pass before collateral may be recycled (Rob 12/3: "from day 90 on"). */
declare const RECYCLE_WINDOW_DAYS = 90;
/** A post's origin: its stored label, else recycled when it points at an original, else unique. */
declare function assetOriginOf(p: Pick<MonthFillPost, 'aiMeta'>): {
    assetOrigin: AssetOrigin;
    recycledFrom?: string;
};
/**
 * PLAT-861: may `candidate` (earlier collateral) be recycled onto `channel` at `at`?
 * - Day 90 on: the brand has live posts at least RECYCLE_WINDOW_DAYS old (before then, all unique).
 * - The candidate is published and was first run at least RECYCLE_WINDOW_DAYS before `at`.
 * - Image+text: its image and copy have not run on `channel` in the last RECYCLE_WINDOW_DAYS.
 * - Video: it has NEVER run on `channel` (videos never repeat on one platform).
 */
declare function recycleEligibility(input: {
    candidate: MonthFillPost;
    channel: string;
    at: string | Date;
    posts: readonly MonthFillPost[];
    days?: number;
}): {
    ok: true;
} | {
    ok: false;
    reason: string;
};
type AssetOriginCounts = Record<'short' | 'image' | 'long', {
    unique: number;
    recycled: number;
}>;
/**
 * PLAT-861 for the calendar (PLAT-859): unique versus recycled MASTER assets by type in a month
 * (placements that reuse a master are not counted again). `month` is YYYY-MM (New York).
 */
declare function assetOriginCounts(posts: readonly MonthFillPost[], month: string, timeZone?: string): AssetOriginCounts;
/**
 * PLAT-861: unique vs recycled masters by type from planned rows (monthPlanRows): a new asset is a
 * UNIQUE master; a recycled slot is a RECYCLED one; reused placements are not masters.
 */
declare function planAssetOriginCounts(rows: readonly MonthFillRow[]): AssetOriginCounts;
/** One line for the plan output: unique vs recycled by type. */
declare function assetOriginLine(c: AssetOriginCounts): string;
type RecyclePick = {
    slot: FeedSlotLike;
    slotKey: string;
    channel: string;
    original: MonthFillPost;
    /** The root post (a recycled post points at what it was recycled from). */
    originalId: string;
    lastRunAt: string;
    daysSince: number;
    engagement: number | null;
};
type RecycleOpts = {
    minDays?: number;
    /** Share of a channel's feed posts per month (default RECYCLE_MAX_SHARE, about 1 in 4). */
    maxShare?: number;
    /** Per channel override of maxShare (a brand may set 0 to turn a channel off). */
    maxShareByChannel?: Readonly<Record<string, number>>;
    engagement?(post: MonthFillPost): number | null;
    timeZone?: string;
};
/**
 * Rob 12/3: which open image+text slots get an old published post again, on the SAME channel, as a
 * mix-in. A post qualifies once `minDays` (90) have passed since its image or copy last ran on that
 * channel; at most about `maxShare` (1 in 4) of the channel's feed posts in a month are recycled
 * (live recycled posts count). Best engagement first where the data exists, then the oldest run.
 * Videos are never recycled.
 */
declare function planRecycle(slots: readonly FeedSlotLike[], posts: readonly MonthFillPost[], opts?: RecycleOpts): RecyclePick[];
type MonthFillRow = {
    brand: string;
    channel: string;
    /** A planned slot (counted once per channel). */
    slot?: boolean;
    generated?: boolean;
    /** A new asset (image or video) is made for this placement. */
    newAsset?: boolean;
    /** The asset was made for another channel and reused here. */
    reused?: boolean;
    /** Rob 12/3: an old published image+text post (90+ days) run again on the same channel. */
    recycled?: boolean;
    /** PLAT-861: what the placement carries (planned rows): a Short, an image+text or a long video. */
    assetType?: 'short' | 'image' | 'long';
    /** PLAT-845: 'queued' = the video render is on the render queue; preflight runs when it is made. */
    outcome?: 'scheduled' | 'held' | 'error' | 'skipped' | 'planned' | 'queued';
    failedChecks?: readonly string[];
    /** PLAT-836 source mix: where the post's image came from (own, unsplash, ai, recycled). */
    imageSource?: ImageMixSource;
};
type MonthFillChannelSummary = {
    slots: number;
    generated: number;
    newAssets: number;
    reused: number;
    recycled: number;
    passed: number;
    held: number;
    errors: number;
    reasons: Array<{
        checkId: string;
        n: number;
    }>;
    /** PLAT-845: drafts waiting on the render queue (set only when there are any). */
    queued?: number;
    /** PLAT-836 source mix: image posts by source (set only when any row carries one). */
    imageSources?: Partial<Record<ImageMixSource, number>>;
};
declare function summarizeMonthFill(rows: readonly MonthFillRow[]): Record<string, Record<string, MonthFillChannelSummary>>;
declare function renderMonthFill(rows: readonly MonthFillRow[], opts: {
    applied: boolean;
    title?: string;
}): string;
/**
 * Plan rows from open cadence slots (planFillFromOpenSlots output): one row per channel per slot.
 * A pack slot (one Short for several channels) counts as reused on every channel after the first.
 * With `feedReuse`, image+text slots are grouped by planFeedPacks: the pack master is a new asset,
 * every sibling a reused placement.
 */
declare function monthPlanRows(brand: string, slots: ReadonlyArray<{
    channels: readonly string[];
    pack?: boolean;
    kind?: string;
    dayKey?: string;
    scheduledAt?: string | Date;
    week?: string;
}>, opts?: {
    feedReuse?: boolean;
    maxDaysApart?: number;
    recycledSlotKeys?: ReadonlySet<string>;
}): MonthFillRow[];
/**
 * --plan: what preflight is expected to say, per channel. Reused placements are shaped to the
 * channel's rules before preflight (see expectedFeedPreflight); vision and brand-word checks read
 * the real copy and image, so --apply decides them. Drafts already waiting in the window report
 * their stored preflight record (ai_meta.preflight).
 */
declare function renderMonthFillPreflightPlan(rows: readonly MonthFillRow[], opts?: {
    noEmojiChannels?: readonly string[];
    bannedWords?: readonly string[];
    vision?: boolean;
    waiting?: ReadonlyArray<{
        channel: string;
        aiMeta?: Record<string, unknown> | null;
    }>;
}): string;
/**
 * A word a brand allows only sparingly (AuraFlux 12/3: "viral" at most about 1 in 5 posts per
 * channel per month, never as a promise, no #viral). Counted per channel per month over live posts
 * plus what the run schedules. `prompt` and `avoid` go to the generator (the Fill desk direction).
 */
type MonthWordRule = {
    word: string;
    /** Share of a channel's posts in the month that may use the word (0.2 = 1 in 5). */
    maxShare: number;
    /** Generator guidance, for example 'Use "viral" sparingly, never as a promise.' */
    prompt: string;
    /** Phrases the generator must not write (also guarded literally by the brand writer). */
    avoid?: readonly string[];
};
declare function wordUsed(text: string | null | undefined, word: string): boolean;
/** How many posts on a channel in a month may use the word, for `total` posts there ("roughly"). */
declare function monthWordAllowance(total: number, rule: Pick<MonthWordRule, 'maxShare'>): number;
type MonthWordBudgetRow = {
    channel: string;
    month: string;
    live: number;
    planned: number;
    used: number;
    allowed: number;
    left: number;
};
/**
 * --plan: per channel and month, live posts (scheduled, publishing, published), planned slots, how
 * many live posts already use the word, and how many more may.
 */
declare function monthWordBudget(posts: readonly MonthFillPost[], planned: ReadonlyArray<{
    channel: string;
    scheduledAt?: string | Date | null;
}>, rule: MonthWordRule, opts?: {
    timeZone?: string;
}): MonthWordBudgetRow[];
declare function renderMonthWordBudget(rows: readonly MonthWordBudgetRow[], rule: MonthWordRule): string;
/** The part of a preflight record (@hskrg/preflight PreflightRecord) the month filler reads. */
type MonthFillPreflightRecord = {
    status: string;
    review?: Array<{
        checkId: string;
        title?: string;
        whyFailed?: string;
        whatItTakes?: {
            criteria?: string;
            manualFix?: string;
        };
    }>;
    howToPass?: string[];
};
/**
 * The hold note for a failed preflight: per failing check, what is wrong, then how to pass. The
 * how-to-pass line alone reads like a pass ("Render version current: The video was made with the
 * current render version."), so it never stands on its own.
 */
declare function preflightHoldReason(record: MonthFillPreflightRecord | null | undefined): string;
/** The desk store calls the month filler needs (createSocialStore shape). */
type MonthFillStore = {
    listSocialPosts(workspaceId: string, limit?: number): Promise<MonthFillPost[]>;
    getSocialPost(workspaceId: string, id: string): Promise<MonthFillPost | null>;
    runSocialPreflight(workspaceId: string, id: string, o: {
        stage: 'approve';
        hooks?: unknown;
    }): Promise<{
        record: MonthFillPreflightRecord;
    } | null>;
    approveSocialPost(workspaceId: string, id: string, by: string): Promise<boolean>;
    setSocialPostAiMeta(workspaceId: string, id: string, meta: Record<string, unknown>): Promise<unknown>;
    /** Optional: lets a word over its monthly share be dropped from the copy instead of holding the post. */
    updateSocialPost?(workspaceId: string, id: string, input: Record<string, unknown>): Promise<boolean>;
    /** Optional: frees a held repeat's slot so it can be drafted again (redraftRepeats). */
    cancelSocialPost?(workspaceId: string, id: string): Promise<boolean>;
};
type MonthFillRunDeps = {
    brand: string;
    workspaceId: string;
    /** Last day (YYYY-MM-DD, brand time zone). */
    through: string;
    store: MonthFillStore;
    /**
     * The brand's Fill desk (generation.desk 'fill'), one chunk per call. `skipSlotKeys` (feedSlotKey /
     * fillSlotKey) are open image slots it must leave alone: feed reuse fills them from a pack master.
     */
    fill(opts: {
        mediaKind: 'image' | 'video';
        sprint: true;
        through: string;
        cursor?: number;
        skipSlotKeys?: readonly string[];
        /** Generator guidance from wordRules (the brand passes it as its Fill direction). */
        guidance?: {
            prompts: string[];
            mustAvoid: string[];
        };
        /**
         * PLAT-772 re-draft of a held repeat: per channel, the ideas (in words) already used there this
         * month, plus every video idea that ever ran there for a Short. The Fill desk picks a topic that
         * is not among them (pickTopicAvoiding) and leaves the slot open when none is left.
         */
        avoidIdeas?: Record<string, string[]>;
        /**
         * PLAT-798: per channel, the channel spec as generator direction (hard requirements and
         * must-avoid lines, channelSpecPrompt). The brand passes it into the writer before it writes.
         */
        channelRules?: Record<string, {
            mustSay: string[];
            mustAvoid: string[];
        }>;
        /** PLAT-798: re-draft with no topic left: propose fresh ideas (freshIdeaPool) past the topic list. */
        freshIdeas?: boolean;
        /**
         * PLAT-836: the brand's whole idea pool (buildIdeaPool), on every pass. The Fill desk gives each
         * open slot an idea with planIdeasForSlots (its channel's ideas this month, and within 90 days
         * when anything else is left, are excluded up front), instead of cycling a short topic list.
         */
        ideaPool?: readonly string[];
        /**
         * PLAT-772: 1 on the first pass. 2 and 3 retry the open slots the desk refused (skipped) earlier
         * in this run: the brand tries them now, with no backoff from an earlier run or chunk, and with
         * different media (the next stills in its rotation, attempt - 1 sets on).
         */
        attempt?: number;
    }): Promise<{
        drafted?: number;
        skipped?: number;
        done?: boolean;
        cursor?: number;
        note?: string;
    }>;
    /** Image+text reuse across feed channels (Rob 12/3). Without it every feed slot gets its own image. */
    feedReuse?: MonthFeedReuseDeps;
    /**
     * PLAT-836: the brand's idea pool (buildIdeaPool over its kit, catalog, blog, seasonal and local
     * angles). With it the fill reports capacity per channel before it drafts (ideaPoolCapacity) and
     * passes the pool to every Fill desk call (ideaPool).
     */
    ideaPool?(): Promise<ReadonlyArray<string | PoolIdea>>;
    /** PLAT-836: the open slots the capacity check counts (default feedReuse.slots: image+text). */
    ideaSlots?(): Promise<IdeaSlot[]>;
    /** PLAT-836: a channel whose pool is short of its open slots (the brand files its rolling preflight card). */
    onIdeaShortfall?(rows: IdeaCapacityRow[]): unknown;
    /**
     * PLAT-836 follow-up: the image counterpart (imagePoolCapacity over the brand's image pool and
     * open image+text slots). Logged before drafting; a row with shortfall > 0 goes to onImageShortfall.
     */
    imageCapacity?(): Promise<ImageCapacityRow[]>;
    /** PLAT-836 follow-up: a channel whose image pool is short (the brand files month.image-capacity). */
    onImageShortfall?(rows: ImageCapacityRow[]): unknown;
    /**
     * PLAT-772: open image slots the Fill desk refused in this run (no image could be made, writer
     * refused, duplicate topic) are tried again in the same run, up to this many more times (default 2,
     * at most 2), each with `attempt` raised so the brand picks different stills and fresh ideas.
     */
    retryRefusedSlots?: number;
    /**
     * Rob 12/3: mix old published image+text posts (90+ days since they last ran there) back into
     * their own channel, about 1 in 4 feed slots a month. Off without it. Videos are never recycled.
     */
    recycle?: MonthRecycleDeps;
    /** Words the brand uses only sparingly, counted per channel per month (AuraFlux: viral). */
    wordRules?: readonly MonthWordRule[];
    /**
     * PLAT-772: size every image+text placement (pack masters, fresh drafts, waiting drafts, recycled
     * and reused posts) to its channel's exact canvas before preflight: kept when it already fits,
     * a screenshot or gallery still refit (framed on the canvas, never cover-cropped), any other image
     * padded (conformReusedFeedImage). Defaults to feedReuse.conformImage. Preflight's own vision
     * checks (image.matches-caption, image.current-ui) then read the sized file.
     */
    conformFeedImage?(id: string): Promise<{
        ok: boolean;
        error?: string;
        action?: string;
    }>;
    /**
     * PLAT-772: a draft held as a month repeat (month.repeat-idea / -asset / -content) is cancelled and
     * its slot drafted again by the Fill desk with the ideas already used as must-avoid, up to this
     * many different times (at most 3) before it is held. Needs store.cancelSocialPost. 0 / unset: off.
     */
    redraftRepeats?: number;
    /**
     * PLAT-772: a draft whose video remake fails a hard guard (Staff screens in a marketing render, a
     * voice other than Rob-HSKRG, a pre-render validation fail) or whose video is older than the
     * current render version is cancelled with that reason (ai_meta.monthFillCancel) and its slot
     * drafted fresh by the Fill desk, up to this many times (at most 3), each time avoiding the ideas
     * already tried there. Needs store.cancelSocialPost. 0 / unset: off.
     */
    redraftFailedRemakes?: number;
    /**
     * PLAT-772: feed channels whose image+text drafts must carry an image (PLAT-833 default: the spec's
     * imageRequiredChannels, else Facebook, Instagram, LinkedIn and Google Business). A
     * draft there with neither image nor video gets its feed pack master's image, else ensureImage (a
     * still generated or picked for that post), else it is held as media.required. Never sent text-only.
     */
    imageRequiredChannels?: readonly string[];
    /**
     * Give a draft on an image-required channel an image (the brand's gallery pick or image generator).
     * PLAT-772: `excludeSources` are the image sources the channel may not use at the slot
     * (imageSourcesUsedOnChannel: this month, within 90 days, and stills a re-draft already tried), so
     * the brand rotates through its gallery. `replace` swaps an image the draft already has (a month
     * repeat, or an AI image on a channel whose spec allows only gallery stills and screenshots);
     * `allowAi` is false when the channel spec does not allow AI images.
     */
    ensureImage?(post: MonthFillPost, opts?: {
        excludeSources?: readonly string[];
        replace?: boolean;
        reason?: string;
        allowAi?: boolean;
    }): Promise<{
        ok: boolean;
        error?: string;
    }>;
    /**
     * PLAT-798: the brand's channel spec rules. With it the Fill desk gets each channel's spec as
     * direction (channelRules), every draft is self-checked against its spec before preflight (a fail
     * is re-drafted differently, up to redraftRepeats times, with the problems as must-avoid), and a
     * preflight fail on a draft that passed its self-check is logged as a spec gap.
     */
    spec?: ChannelSpecBrand;
    /** PLAT-798: attach a YouTube thumbnail (16:9, 2 MB or less) when the spec needs one and the draft has none. */
    makeThumbnail?(post: MonthFillPost): Promise<{
        ok: boolean;
        error?: string;
    }>;
    /** Make video for a draft that needs one; pack siblings get the same file (the desk's Make video). */
    renderVideo?(id: string): Promise<{
        ok: boolean;
        error?: string;
    }>;
    /**
     * PLAT-845: put the render on the shared render queue instead of making it inline (renders are
     * slow; the fill moves on). Called once per pack with the master and its siblings; the drafts come
     * back `queued` and the queue worker runs their preflight when the file is made
     * (finishRenderedPosts). Wins over renderVideo when both are set.
     */
    enqueueRender?(master: MonthFillPost, siblings: readonly MonthFillPost[]): Promise<{
        ok: boolean;
        jobId?: string;
        error?: string;
    }>;
    /**
     * PLAT-845: video lanes the brand has no maker for (Facebook / LinkedIn / Google Business short,
     * TikTok long) reuse that week's Short (planShortLaneReuse): the video on Facebook and LinkedIn,
     * the cover still on Google Business, the week's long video (else a Short new to TikTok) on
     * TikTok long. Never the same video twice on one platform.
     */
    laneReuse?: {
        /** Open video slots with no maker on this brand, through the date. */
        slots(): Promise<LaneSlotLike[]>;
        /** Create the lane draft (format short / video for the video, feed for a cover still). */
        createDraft(input: Omit<Parameters<MonthFeedReuseDeps['createDraft']>[0], 'format'> & {
            format: 'feed' | 'short' | 'video';
        }): Promise<{
            id: string;
        } | null>;
        /** Optional own copy for the lane (the brand writer). '' / null keeps the Short's copy, adapted. */
        writeCopy?(input: {
            channel: string;
            master: MonthFillPost;
        }): Promise<string | null>;
        noEmojiChannels?: readonly string[];
        /** Days either side of the week to look for a Short when the week has none (default 0). */
        spillDays?: number;
        /** PLAT-861: 'day' (default: that day's Short, the by-day model) or 'week' (11/26 cadence). */
        match?: 'day' | 'week';
    };
    /**
     * PLAT-845 finish mode (the render queue worker): no Fill, no reuse, no renders; the given drafts
     * (their video now made) get the repeat check, spec check, preflight with the 3 retries and
     * approve on pass, like any fill draft. Re-drafts are off in this mode.
     */
    finishOnly?: readonly string[];
    /** The desk's preflight retry hooks (3 different retries). */
    hooks?(): unknown;
    /** Extra Approve checks the desk route runs (for example a clipped picture). '' = fine. */
    approveProblem?(post: MonthFillPost): string;
    /** Hand an approved post to Buffer when its channel is on Buffer (goes through the send gate). */
    handoff?(post: MonthFillPost): Promise<{
        sent?: boolean;
        held?: boolean;
        reason?: string;
    } | unknown>;
    approver?: string;
    timeZone?: string;
    maxChunks?: number;
    /**
     * Also take drafts already sitting in the window (made by an earlier Fill, not yet approved): they
     * hold their slots, so they get the same repeat check, preflight retries and approve-on-pass.
     */
    includeWaitingDrafts?: boolean;
    now?: Date;
    log?(line: string): void;
};
type MonthFeedReuseDeps = {
    /** Open image+text slots through the date (the Fill desk's own planner: planFillFromOpenSlots mediaKind 'image'). */
    slots(): Promise<FeedSlotLike[]>;
    /** Create the reused placement as a Draft (the desk store's createSocialPost). */
    createDraft(input: {
        channel: string;
        format: 'feed';
        caption: string;
        title: string;
        linkUrl: string;
        imageUrls: string[];
        videoUrl: string;
        visibility: 'public';
        scheduledAt: string;
        aiMeta: Record<string, unknown>;
    }): Promise<{
        id: string;
    } | null>;
    /** Give the placement its channel's exact size from the master (conformReusedFeedImage). */
    conformImage(id: string): Promise<{
        ok: boolean;
        error?: string;
        action?: string;
    }>;
    /**
     * Optional: write the channel's own copy about the master's point and image (the brand writer
     * with its guards). '' or null keeps the master copy. adaptFeedCopy always runs after it.
     */
    writeCopy?(input: {
        channel: string;
        topic: string;
        master: MonthFillPost;
        slot: FeedSlotLike;
    }): Promise<string | null>;
    noEmojiChannels?: readonly string[];
    maxDaysApart?: number;
};
type MonthRecycleDeps = RecycleOpts & {
    /** Open image+text slots (default feedReuse.slots). */
    slots?(): Promise<FeedSlotLike[]>;
    /** Create the recycled post as a Draft (default feedReuse.createDraft). */
    createDraft?: MonthFeedReuseDeps['createDraft'];
    /** Optional light copy refresh (same point, same image). '' or null keeps the original copy. */
    refreshCopy?(input: {
        channel: string;
        original: MonthFillPost;
        slot: FeedSlotLike;
    }): Promise<string | null>;
    noEmojiChannels?: readonly string[];
};
type MonthFillDetail = MonthFillRow & {
    id: string;
    scheduledAt?: string | null;
    reason?: string;
    feedPackId?: string;
    /** PLAT-772: the held repeat this draft replaced, and which re-draft (1 to 3) made it. */
    redraftOf?: string;
    redraftAttempt?: number;
    /** PLAT-798: preflight checks that failed although the self-check against the spec passed. */
    specGaps?: string[];
};
/** PLAT-772: a Make video error from a hard guard. Making the same draft again fails the same way. */
declare const HARD_REMAKE_GUARD: RegExp;
/**
 * Fill every open slot through `through` with the brand's Fill desk, then for each new draft: make
 * its video (once per pack; siblings reuse it), refuse a repeat on its own channel this month, size
 * an image+text placement to its channel, run preflight with the 3 different retries, and approve
 * only a pass. A fail stays a Draft with its record (why it failed, how to pass). With
 * `redraftRepeats`, a held repeat is drafted again (up to 3 different ideas) before it is held.
 * Returns one row per slot.
 */
declare function runMonthFill(deps: MonthFillRunDeps): Promise<MonthFillDetail[]>;
/**
 * PLAT-845: the render queue's finish step. The drafts (a pack whose video is now made, and its
 * lane-reuse placements) go through the month fill's own checks: repeat on the platform, the spec
 * self-check, preflight with the 3 different retries, approve only a pass, then the Buffer handoff.
 * Nothing is drafted or rendered.
 */
declare function finishRenderedPosts(deps: MonthFillRunDeps, postIds: readonly string[]): Promise<MonthFillDetail[]>;

declare const UNSPLASH_NOT_CONFIGURED = "Unsplash is not configured in this environment.";
type UnsplashOrientation = 'squarish' | 'portrait' | 'landscape';
type UnsplashImageSpec = {
    role: 'media' | 'cover';
    width: number;
    height: number;
    orientation: UnsplashOrientation;
    label: string;
};
/** Orientation Unsplash should favour for a target size. */
declare function unsplashOrientation(width: number, height: number): UnsplashOrientation;
type UnsplashSpecResult = {
    ok: true;
    spec: UnsplashImageSpec;
} | {
    ok: false;
    error: string;
};
/**
 * Picked-image size for a brand Staff post: the exact registry image size for the channel (for a
 * joined channel, the size every network accepts). Image posts only; brand video posts get their
 * frames from Make video.
 */
declare function unsplashImageSpec(input: {
    channel: string;
    format: string;
    linkUrl?: string | null;
}): UnsplashSpecResult;
/** Unsplash asks apps to put utm_source=<app name>&utm_medium=referral on photographer and photo links. */
declare function unsplashUtm(url: string, utmSource: string): string;
declare function unsplashSearchUrl(query: string, orientation: UnsplashOrientation, page?: number): string;
/** The photo at exactly the spec size, attention-weighted crop, as JPG. No text is added. */
declare function unsplashCropUrl(rawUrl: string, spec: Pick<UnsplashImageSpec, 'width' | 'height'>): string;
/** What the client sees for one result. No key, no API URL that needs the key. */
type UnsplashResult = {
    id: string;
    thumb: string;
    width: number;
    height: number;
    alt: string;
    photographer: string;
    profileUrl: string;
    photoUrl: string;
};
declare function mapUnsplashResults(json: unknown, utmSource: string): UnsplashResult[];
/** One photo by id, for the pick step (raw URL and download_location stay on the server). */
declare function unsplashPhotoUrl(id: string): string | null;
declare function pickedUnsplashPhoto(json: unknown, utmSource: string): {
    raw: string;
    downloadLocation: string;
    result: UnsplashResult;
} | null;
/** Plain message for an Unsplash HTTP status. Never includes the key or the request URL. */
declare function unsplashErrorMessage(status: number): string;
/** Saved with the post (PLAT-475): who took the photo and where it came from. */
type ImageCredit = {
    source: 'unsplash';
    photoId: string;
    photographer: string;
    profileUrl: string;
    photoUrl: string;
};
declare function readImageCredit(value: unknown): ImageCredit | null;
/** The caption only changes when the operator ticks Add photo credit. */
declare function withPhotoCredit(caption: string, credit: ImageCredit | null, add: boolean): string;
type Fetch = typeof fetch;
type UnsplashCallError = {
    ok: false;
    status: number;
    error: string;
};
/** Search (server only). The key goes in the Authorization header and nowhere else. */
declare function unsplashSearch(input: {
    key: string;
    query: string;
    spec: UnsplashImageSpec;
    page?: number;
    utmSource: string;
    fetchImpl?: Fetch;
}): Promise<{
    ok: true;
    results: UnsplashResult[];
} | UnsplashCallError>;
/**
 * Pick (server only): read the photo, hit its download_location once (Unsplash download tracking;
 * a failure there warns but does not block), and download it cropped to the spec. The caller
 * stores the bytes with its own media store after its strict conform.
 */
declare function unsplashPick(input: {
    key: string;
    photoId: string;
    spec: UnsplashImageSpec;
    utmSource: string;
    fetchImpl?: Fetch;
    /** Called once per pick with whether tracking succeeded. Never given the key or a URL. */
    onTracked?: (info: {
        photoId: string;
        ok: boolean;
    }) => void;
}): Promise<{
    ok: true;
    bytes: Buffer;
    credit: ImageCredit;
    warning?: string;
} | UnsplashCallError>;

type PoolImageSource = 'site' | 'gallery' | 'staff_screenshot' | 'recycled' | 'unsplash';
type PoolImage = {
    /** The source still (https). Its imageSourceKey is what the 90-day rule matches. */
    url: string;
    alt: string;
    source: PoolImageSource;
    /** Words the still is about (alt, page path, gallery keywords, the Unsplash query). */
    keywords: string[];
    width?: number;
    height?: number;
    /** The page the still was found on (site photos, screenshots). */
    page?: string;
    /** A UI screen with its own text: framed on the canvas, never cover-cropped. */
    hasOwnText?: boolean;
    /**
     * What the post's ai_meta carries when it gets this still (imageSource, imageSourceUrl, imageAlt,
     * galleryUrl, imageCredit, sitePage, recycledImageFrom, imagePool). image.gallery-confirmed
     * passes on the https imageSourceUrl.
     */
    provenance: Record<string, unknown>;
    /** Unsplash only (server side): the photo id for unsplashPick, which tracks the download. */
    unsplash?: {
        photoId: string;
        downloadLocation: string;
        raw: string;
        query: string;
    };
    /** Recycled only: the post it last ran on. */
    recycledFrom?: {
        postId: string;
        channel: string;
        at: string | null;
    };
};
/** Lower-case content words (3+ letters, simple plural folded, no stop words). */
declare function poolWords(text: unknown): string[];
/**
 * PLAT-900 / 901: words that say nothing about what a picture should show. "The Work You Already
 * Do" is all of these, which is how an unused gym photo was attached to it (RCG LinkedIn, 12/4).
 * They never count as a match between a still and a caption, and never make a stock search.
 */
declare const GENERIC_POOL_WORDS: ReadonlySet<string>;
/** The words of a text that can describe a picture (poolWords without generic words and numbers). */
declare function poolContentWords(text: unknown): string[];
/** A gallery catalog item (galleryCatalogFor) as a pool still. Staff and portal screens are screenshots. */
declare function poolImageFromGallery(item: {
    url: string;
    alt?: string;
    page?: string;
    group?: string;
    keywords?: readonly string[];
}): PoolImage | null;
/** One cached site photo (site-image-crawl) as a pool still. */
declare function poolImageFromSite(img: {
    url: string;
    alt?: string;
    page?: string;
    width?: number;
    height?: number;
    crawledAt?: string;
}): PoolImage | null;
/**
 * Stills from the workspace's own past image+text posts (Rob: "recycle past images used for previous
 * posts"). Only the source still a post was built from (imageSourceUrl, galleryUrl or
 * imageOriginalUrl), never its finished picture (that carries the old headline). Videos never.
 * Newest use first, one item per still, with the post's provenance and topic words.
 */
declare function recycledPoolImages(posts: readonly MonthFillPost[]): PoolImage[];
/**
 * The Unsplash search for a post: the brand's industry, then the content words of its title, then
 * content words from its caption BODY, then the city when not already named. "Junk car removal" +
 * Calgary gives "junk car removal calgary"; at most 8 words (Unsplash matches better short).
 *
 * PLAT-901: the query used to come from the title alone, so "The Work You Already Do" searched
 * "work already" and got a gym. Generic words (GENERIC_POOL_WORDS) are never search words. Body
 * words fill in what the title does not say: the ones used most, longer words first on a tie. When a
 * title or body was given and neither has a content word, the query is refused ('' is returned)
 * rather than sent as generic words or as the industry alone.
 */
declare function unsplashQueryForPost(input: {
    topic?: string | null;
    body?: string | null;
    industry?: string | null;
    city?: string | null;
}): string;
/** PLAT-901: true when a search string says nothing a picture could show (empty or only generic words). */
declare function isGenericImageQuery(query: unknown): boolean;
/**
 * Unsplash search results as pool stills (server side). The still's URL is the photo's hotlinkable
 * images.unsplash.com raw URL (Unsplash API guidelines: use their URLs; the pick then hits the
 * download_location once through unsplashPick). The credit (photographer, profile and photo links
 * with utm_source) is stored as provenance (imageCredit).
 */
declare function poolImagesFromUnsplash(json: unknown, input: {
    utmSource: string;
    query: string;
}): PoolImage[];
/** Search Unsplash for pool stills (server only; the key goes in the header and nowhere else). */
declare function unsplashPoolSearch(input: {
    key: string;
    query: string;
    orientation: UnsplashOrientation;
    utmSource: string;
    page?: number;
    fetchImpl?: typeof fetch;
}): Promise<{
    ok: true;
    images: PoolImage[];
} | {
    ok: false;
    error: string;
}>;
type ImagePoolKind = 'brand' | 'client';
type ImagePoolSources = {
    kind: ImagePoolKind;
    /** Brands: the gallery catalog (site, demo and Staff example screens). Clients: their client_site shots. */
    gallery?: ReadonlyArray<{
        url: string;
        alt?: string;
        page?: string;
        group?: string;
        keywords?: readonly string[];
    }>;
    /** The brand's or client's cached public site photos (site-image-crawl). */
    sitePhotos?: ReadonlyArray<{
        url: string;
        alt?: string;
        page?: string;
        width?: number;
        height?: number;
        crawledAt?: string;
    }>;
    /** The workspace's posts (clients: their past stills are recycled). */
    posts?: readonly MonthFillPost[];
    /** Stills already fetched from Unsplash for this run (poolImagesFromUnsplash). */
    unsplash?: readonly PoolImage[];
    /**
     * Matched on URL, alt and page: never in the pool (Pavilion: Staff-internal screens; AuraFlux:
     * screens older than the current UI). The channel spec's bannedSources.
     */
    bannedSources?: ReadonlyArray<{
        pattern: RegExp;
        reason?: string;
    }>;
    /** Clients recycle their own past stills (default on for clients, off for brands). */
    recycle?: boolean;
};
/** Every still a brand or client may use, deduped by imageSourceKey, own stills first. */
declare function buildImagePool(src: ImagePoolSources): PoolImage[];
/** The channel's feed canvas (spec registry), or null when it takes any size. */
declare function channelCanvas(channel: string): {
    width: number;
    height: number;
} | null;
/** 0 to 1: how well a still fits a canvas. Refit frames any still; a close aspect and no upscale read best. Unknown size: 0.5. */
declare function poolAspectFit(img: Pick<PoolImage, 'width' | 'height'>, canvas: {
    width: number;
    height: number;
} | null): number;
/** How many of the idea's words the still is about. */
declare function poolRelevance(img: Pick<PoolImage, 'keywords'>, topic: string | null | undefined): number;
/**
 * PLAT-900: a word's stem for matching a caption to a picture: "towing" and "tow", "flooring" and
 * "floors", "recorded" and "recording" are the same subject. Light on purpose (endings only), so
 * unrelated words do not collapse together.
 */
declare function poolStem(word: string): string;
/** PLAT-900: sources that are not the brand's own pictures, so they must be about the caption. */
declare const RELEVANCE_FLOOR_SOURCES: ReadonlySet<PoolImageSource>;
/**
 * PLAT-900 relevance floor. A stock or recycled still may be used only when its keywords share a
 * content word with the caption BODY (the title alone when no body was given); a stock photo is
 * judged by its own description, never by the words it was searched with. Returns null when
 * the still may be used, else why not. With no caption at all there is nothing to judge, so the
 * still is allowed (plan-time capacity counts with no ideas yet). The brand's own stills are not
 * floored: they are the brand's pictures whatever the caption says.
 */
declare function poolRelevanceProblem(img: Pick<PoolImage, 'keywords' | 'source'> & {
    alt?: string;
}, caption: {
    topic?: string | null;
    body?: string | null;
}): string | null;
type RankedPoolImage = PoolImage & {
    rank: {
        unused: boolean;
        lastUsedAt: string | null;
        relevance: number;
        fit: number;
        channelsThisMonth: number;
    };
};
type RankImagePoolOpts = {
    channel: string;
    at: string | Date | null | undefined;
    posts: readonly MonthFillPost[];
    /** The post's idea or caption (relevance). */
    topic?: string | null;
    /** PLAT-900: the caption body. Stock and recycled stills must match its content words. */
    body?: string | null;
    /** PLAT-900: false turns the relevance floor off (default on). */
    relevanceFloor?: boolean;
    /** PLAT-900: called for each still the relevance floor left out, with the reason. */
    onRelevanceSkip?: (img: PoolImage, reason: string) => void;
    timeZone?: string;
    minDays?: number;
    /** Image source URLs or keys this pick may not use (a still a retry already tried). */
    exclude?: readonly string[];
    /** false: no still whose provenance is an AI image (a channel whose spec allows only real stills). */
    allowAi?: boolean;
    /** Sources the channel may not take (bannedSources at pick time). */
    bannedSources?: ReadonlyArray<{
        pattern: RegExp;
        reason?: string;
    }>;
    /** Post ids not to count as uses (the draft being re-imaged). */
    excludeIds?: readonly string[];
};
/** The pool for one slot, best first (see the file header). Blocked stills are left out. */
declare function rankImagePool(pool: readonly PoolImage[], opts: RankImagePoolOpts): RankedPoolImage[];
/** The ai_meta a post gets with a pool still (on top of its own meta). */
declare function poolImageMeta(img: PoolImage, at?: Date): Record<string, unknown>;
type ImageSlot = {
    channel: string;
    scheduledAt: string | Date;
    topic?: string | null;
    /** PLAT-900: the caption body, when it is already written. */
    body?: string | null;
};
/**
 * `source` is set when the plan balances sources (opts.mix): 'ai' and a stock 'unsplash' pick have no
 * pool still (image null): the AI maker or an Unsplash search fills them at draft time.
 */
type ImageSlotPick = {
    slot: ImageSlot;
    image: RankedPoolImage | null;
    source?: ImageMixSource;
};
/** Source balancing for planImagesForSlots / imagePoolCapacity (PLAT-836 source mix). */
type ImagePlanMix = {
    policy?: ImageMixPolicy | null;
    /** Unsplash can be searched at draft time (a key is set on the deploy that runs the fill). */
    stock?: boolean;
    /** The channel has an AI image maker and its spec allows AI images. */
    ai?: (channel: string) => boolean;
    /** Sources the channel spec forbids (on top of the policy's). */
    forbidden?: (channel: string) => readonly ImageMixSource[];
};
/**
 * One still per slot, in slot order, each pick counted as a use for the next slots (so two slots
 * on one channel this month never get the same still, and stills spread across channels).
 */
declare function planImagesForSlots(opts: {
    pool: readonly PoolImage[];
    posts: readonly MonthFillPost[];
    slots: readonly ImageSlot[];
    timeZone?: string;
    minDays?: number;
    allowAi?: (channel: string) => boolean | undefined;
    bannedSources?: RankImagePoolOpts['bannedSources'];
    /** PLAT-836 source mix: pick each slot's source from what its channel is short of this month. */
    mix?: ImagePlanMix;
}): {
    picks: ImageSlotPick[];
    shortfall: number;
};
type ImageCapacityRow = {
    channel: string;
    month: string;
    /** Open image+text slots on the channel this month. */
    open: number;
    /** Distinct stills the channel may use at its first open slot (own stills, no stock). */
    available: number;
    /** Of those, stills never used on the channel. */
    fresh: number;
    /** Available stills by source. */
    bySource: Partial<Record<PoolImageSource, number>>;
    /** Open slots the own stills cannot fill without a repeat. */
    ownShortfall: number;
    /** Unsplash fills the rest when it is on (a fresh query per post). */
    stock: boolean;
    /** Open slots left with no still at all. */
    shortfall: number;
    /** PLAT-836 source mix (with opts.mix): the channel's image sources this month so far. */
    mix?: ImageMixCounts;
    /** PLAT-836 source mix: the sources the balanced plan gives the open slots. */
    plannedMix?: ImageMixCounts;
};
/**
 * Before a fill: per channel and month, the distinct stills available against the open image+text
 * slots (the image counterpart of ideaPoolCapacity). `stock` true when Unsplash is configured: a
 * slot the own stills cannot fill gets a fresh Unsplash photo for its idea.
 */
declare function imagePoolCapacity(opts: {
    pool: readonly PoolImage[];
    posts: readonly MonthFillPost[];
    slots: readonly ImageSlot[];
    stock?: boolean;
    timeZone?: string;
    minDays?: number;
    allowAi?: (channel: string) => boolean | undefined;
    bannedSources?: RankImagePoolOpts['bannedSources'];
    /** PLAT-836 source mix: add the month's mix so far and the balanced plan per channel. */
    mix?: ImagePlanMix;
}): ImageCapacityRow[];
/** "google_business 2026-12: 4 open, 9 stills (7 never used there; site 5, recycled 4), own short 0, Unsplash on, short 0". */
declare function imageCapacityLines(rows: readonly ImageCapacityRow[]): string[];
/** The rolling preflight card event for a pool that cannot give every open slot a still (month.image-capacity). */
declare function imageCapacityPreflightEvent(input: {
    brand: string;
    brandLabel?: string;
    rows: readonly ImageCapacityRow[];
    itemUrl?: string;
}): {
    brand: string;
    brandLabel?: string;
    desk: string;
    itemId: string;
    itemTitle: string;
    itemUrl: string;
    checkIds: string[];
    body: string;
    event: 'failed';
} | null;

export { type FeedLinkMode as $, AF_AV_SYNC_TOLERANCE_SEC as A, type AssetOriginCounts as B, type BuildPreflightChecklistInput as C, CHANNEL_SPEC_SHORT_PACE as D, CHANNEL_SPEC_VOICE_ID as E, CONTENT_PREFLIGHT_CHECKS as F, type ChannelSpec as G, type ChannelSpecBrand as H, type ChannelSpecCheck as I, type ChannelSpecImageSource as J, type ChannelSpecMedia as K, type ChannelSpecProblem as L, type ChannelSpecPublish as M, type ChannelSpecRepetition as N, type ChannelSpecText as O, type PoolImage as P, type ChannelSpecVoice as Q, type ComingSoonClaim as R, type SocialCurrentUi as S, DAY_REPEAT_TOPIC_CHECK as T, DEFAULT_IMAGE_MIX_MAX_SHARE as U, DEFAULT_IMAGE_MIX_WEIGHTS as V, DEFAULT_NO_EMOJI_CHANNELS as W, type DayTopicRepeat as X, FEED_IMAGE_REQUIRED_CHANNELS as Y, FEED_REUSE_CHANNELS as Z, FIT_PNG_KEY as _, type SocialImageVision as a, type OutreachHit as a$, type FeedPack as a0, type FeedPreflightExpectation as a1, type FeedReuseRule as a2, type FeedSlotLike as a3, GBP_PROFILE_VIDEO_MAX_ATTEMPTS as a4, GENERIC_POOL_WORDS as a5, type GbpProfileVideoDue as a6, type GbpProfileVideoMeta as a7, HARD_REMAKE_GUARD as a8, IMAGE_CAPTION_LADDER as a9, type ImageSourceOrder as aA, type ImageSourceUse as aB, LANE_REUSE_RULES as aC, type LaneMakerProblem as aD, type LaneReuseLeftover as aE, type LaneReuseMode as aF, type LaneReusePick as aG, type LaneSlotLike as aH, MONTH_FILL_SPEC_FIELDS as aI, type MixCandidate as aJ, type MixPickNote as aK, type MonthFeedReuseDeps as aL, type MonthFillChannelSummary as aM, type MonthFillDetail as aN, type MonthFillPost as aO, type MonthFillPreflightRecord as aP, type MonthFillRow as aQ, type MonthFillRunDeps as aR, type MonthFillStore as aS, type MonthRecycleDeps as aT, type MonthRepeat as aU, type MonthWordBudgetRow as aV, type MonthWordRule as aW, OUTREACH_CHECK_IDS as aX, OUTREACH_PLACEHOLDER_PHRASES as aY, OUTREACH_SUBJECT_MAX as aZ, OVERLAY_PNG_KEY as a_, IMAGE_CHECK_IDS as aa, IMAGE_DIRECTIVE as ab, IMAGE_FRAMED_LADDER as ac, IMAGE_GALLERY_LADDER as ad, IMAGE_MIX_SOURCES as ae, IMAGE_PICKER_HOSTS as af, IMAGE_SIZE_LADDER as ag, type IdeaCapacityRow as ah, type IdeaCatalogItem as ai, type IdeaKitLike as aj, type IdeaPoolSources as ak, type IdeaSlot as al, type IdeaSource as am, type ImageCapacityRow as an, type ImageCheckOptions as ao, type ImageCredit as ap, type ImageMixCounts as aq, type ImageMixPolicy as ar, type ImageMixRule as as, type ImageMixSource as at, type ImagePlanMix as au, type ImagePoolKind as av, type ImagePoolSources as aw, type ImageSlot as ax, type ImageSlotPick as ay, type ImageSourceMixRow as az, type SocialPreflightPost as b, STILL_UNVERIFIED_MESSAGE as b$, PACE_PREFLIGHT_CHECKS as b0, PREFLIGHT_BLOCKER_LABEL as b1, PREFLIGHT_GROUPS as b2, PREFLIGHT_MAX_RETRIES as b3, PREFLIGHT_OVERRIDE_REASON_MIN as b4, PREFLIGHT_SPEC_FIELDS as b5, type PoolIdea as b6, type PoolImageSource as b7, type PreflightApply as b8, type PreflightAttempt as b9, type PreflightRegistry as bA, type PreflightRequirement as bB, type PreflightRetryLine as bC, type PreflightRetryOptions as bD, type PreflightRetryResult as bE, type PreflightReviewItem as bF, type PreflightRowState as bG, type PreflightRunResult as bH, type PreflightSkippedStep as bI, type PreflightStatus as bJ, type PreflightStepApplied as bK, type PreflightStepOptions as bL, type PreflightStepResult as bM, type PreflightSummary as bN, type PreflightTarget as bO, type PreflightUnsupported as bP, RECYCLE_MAX_SHARE as bQ, RECYCLE_MIN_DAYS as bR, RECYCLE_WINDOW_DAYS as bS, RELEVANCE_FLOOR_SOURCES as bT, REVOICE_ONLY_IF_SCRIPT_OUT_OF_BAND as bU, type RankImagePoolOpts as bV, type RankedPoolImage as bW, type RecycleOpts as bX, type RecyclePick as bY, SOCIAL_PREFLIGHT_CHECKS as bZ, STILL_CROPPED_MESSAGE as b_, type PreflightBlocker as ba, type PreflightCardEvent as bb, type PreflightCardSinkFn as bc, type PreflightCatalogEntry as bd, type PreflightCheckResult as be, type PreflightChecklistRow as bf, type PreflightChecklistSummary as bg, type PreflightDirective as bh, type PreflightFailure as bi, type PreflightFixGapsOutcome as bj, type PreflightGate as bk, type PreflightGroup as bl, type PreflightImageFacts as bm, type PreflightImageSubject as bn, type PreflightItemNotify as bo, type PreflightJob as bp, type PreflightJobOptions as bq, type PreflightJobResult as br, type PreflightJobStore as bs, type PreflightKind as bt, type PreflightLadderStep as bu, type PreflightOverride as bv, type PreflightPicture as bw, type PreflightRecord as bx, type PreflightRegenerate as by, type PreflightRegenerateResult as bz, type PreflightCheck as c, channelSpecPrompt as c$, type SocialCheck as c0, type SocialPreflightBrand as c1, type SocialPreflightFacts as c2, type SocialPreflightSibling as c3, type SocialPreflightStage as c4, type SocialVideoTiming as c5, type StillFitMark as c6, UNSPLASH_NOT_CONFIGURED as c7, type UnsplashCallError as c8, type UnsplashImageSpec as c9, aiImageRecorded as cA, altTextFrom as cB, announcePreflight as cC, appendOutreachSignature as cD, applyWritingDirectives as cE, assertPreflightCheck as cF, assetOriginCounts as cG, assetOriginLine as cH, assetOriginOf as cI, attachLaneReuseCovers as cJ, avoidIdeasDirection as cK, bannedWordsCheck as cL, brandFitCheck as cM, buildIdeaPool as cN, buildImagePool as cO, buildPreflightChecklist as cP, buildPreflightRecord as cQ, cadenceLaneMakerProblems as cR, captionRequiredCheck as cS, catalogEntryApplies as cT, catalogRequirements as cU, channelAllowedCheck as cV, channelAspectCheck as cW, channelCanvas as cX, channelImageSourceMix as cY, channelPolicyCheck as cZ, channelSpecHasField as c_, type UnsplashOrientation as ca, type UnsplashResult as cb, type UnsplashSpecResult as cc, WRITING_DIRECTIVE as cd, WRITING_JOBS_SQL as ce, WRITING_JOBS_TABLE as cf, WRITING_RECIPIENT_CHECKS as cg, type WritingBanPattern as ch, type WritingBannedHit as ci, type WritingBrandRules as cj, type WritingCheckScope as ck, type WritingCompliance as cl, type WritingDraft as cm, type WritingFacts as cn, type WritingHooks as co, type WritingJobItem as cp, type WritingJobRunOptions as cq, type WritingJobsDb as cr, type WritingLinkStatus as cs, type WritingPreflightInput as ct, type WritingQueueResult as cu, type WritingRecipient as cv, type WritingRewriteRequest as cw, type WritingStage as cx, adaptFeedCopy as cy, addOutreachSignOff as cz, type SocialPreflightInput as d, imageMixCandidates as d$, checkAgainstChannelSpec as d0, checkAvSync as d1, checkCaptionsSafeZone as d2, checkCropUpscale as d3, checkFeaturesDelivered as d4, checkOutputResolution as d5, checklistReadinessProblems as d6, cleanIdeaText as d7, codeFixKeepsBodyCheck as d8, compactDirectionLines as d9, findUnresolvedMergeTags as dA, findWritingTermHits as dB, finishRenderedPosts as dC, forbiddenMixSourcesForSpec as dD, framedStillCheck as dE, freshIdeaPool as dF, galleryConfirmedCheck as dG, galleryPickConfirmed as dH, gbpHashtagReason as dI, gbpProfileVideosDue as dJ, groupPreflightRows as dK, hasOutreachSignOff as dL, hashtagDuplicates as dM, hashtagDuplicatesCheck as dN, hashtagsIn as dO, htmlPictures as dP, ideaCapacityLines as dQ, ideaCapacityPreflightEvent as dR, ideaKey as dS, ideaPoolCapacity as dT, imageCapacityLines as dU, imageCapacityPreflightEvent as dV, imageCaptionCheck as dW, imageExactSizeCheck as dX, imageFramedStillCheck as dY, imageGalleryConfirmedCheck as dZ, imageMatchesCaptionCheck as d_, createPreflightRegistry as da, currentUiCheck as db, dayIdeasOnOtherChannels as dc, dayTopicRepeatAcrossChannels as dd, dedupeHashtags as de, directivesKey as df, dropHtmlPicture as dg, dropMarkdownPicture as dh, dropSentences as di, dropSentencesWith as dj, emojiPolicyCheck as dk, emptyMixCounts as dl, evaluatePreflightChecks as dm, expectedFeedPreflight as dn, feedReuseRule as dp, feedSlotKey as dq, fillMergeTagFallbacks as dr, findBannedWords as ds, findComingSoonClaims as dt, findDoubledWords as du, findEmoji as dv, findFirstPersonPlural as dw, findPlaceholderOpener as dx, findPlaceholderValues as dy, findTrackingClaims as dz, AF_END_CARD_SEC as e, poolStem as e$, imageMixRuleFor as e0, imageMixSourceOf as e1, imagePoolCapacity as e2, imagePreflightChecks as e3, imageRequiredForFeedCheck as e4, imageSizeFromBytes as e5, imageSourceKey as e6, imageSourceKeysOf as e7, imageSourceMixLines as e8, imageSourceMixRows as e9, monthRepeatOnPlatform as eA, monthWordAllowance as eB, monthWordBudget as eC, newPreflightJob as eD, nextDirectives as eE, noEmojiChannelsOf as eF, onePerDayCheck as eG, outreachCopyChecks as eH, outreachSignerName as eI, overridePreflight as eJ, pickTopicAvoiding as eK, pickedUnsplashPhoto as eL, pictureSubject as eM, planAssetOriginCounts as eN, planFeedPacks as eO, planIdeasForSlots as eP, planImagesForSlots as eQ, planRecycle as eR, planShortLaneReuse as eS, poolAspectFit as eT, poolContentWords as eU, poolImageFromGallery as eV, poolImageFromSite as eW, poolImageMeta as eX, poolImagesFromUnsplash as eY, poolRelevance as eZ, poolRelevanceProblem as e_, imageSourceOrder as ea, imageSourceProblem as eb, imageSourcesUsedOnChannel as ec, instagramFramingCheck as ed, isGenericImageQuery as ee, isGoneLink as ef, isMediaContentType as eg, isScreenshotStill as eh, isUnapprovedVideoUrl as ei, isVideoPost as ej, laneDayKey as ek, laneFormat as el, laneReuseDraft as em, laneSlotsInWindow as en, laneWeekKey as eo, linkUtmCheck as ep, mapUnsplashResults as eq, markdownPictures as er, marketingBanCheck as es, measuredVsLimit as et, memoryWritingJobsDb as eu, minDurationCheck as ev, mixCountsLine as ew, mixSourceOfPool as ex, monthIdeasToAvoid as ey, monthPlanRows as ez, AF_EXPECTED_VERTICAL as f, shortenOutreachSubject as f$, poolWords as f0, postEngagement as f1, postImageMixSource as f2, preflightCatalog as f3, preflightChecklistSummary as f4, preflightFixGaps as f5, preflightGate as f6, preflightGroupOf as f7, preflightHash as f8, preflightHoldReason as f9, renderMonthFill as fA, renderMonthFillPreflightPlan as fB, renderMonthWordBudget as fC, renderOutreachFallbacks as fD, renderPreflightMarkdown as fE, renderVersionCheck as fF, repairDoubledWords as fG, repairPlaceholderOpener as fH, repairPlaceholderValues as fI, replaceWritingDashes as fJ, republishNoDuplicateRefusal as fK, resolveChannelSpec as fL, retiredUiMatch as fM, reviewItemLines as fN, runGbpProfileVideos as fO, runMonthFill as fP, runPreflight as fQ, runPreflightJob as fR, runPreflightWithRetries as fS, runWritingJobs as fT, safePreflightText as fU, sceneReadableCheck as fV, setHtmlPictureAlt as fW, setMarkdownPictureAlt as fX, shakeCheck as fY, shapeCopyToSpec as fZ, sharedVideoCheck as f_, preflightJobWaiting as fa, preflightNow as fb, preflightRetryHistory as fc, preflightSummary as fd, probeImage as fe, probeImages as ff, probeWritingImages as fg, probeWritingLinks as fh, productFactsCheck as fi, publicFetchCheck as fj, publicPathCheck as fk, publishNoDuplicateCheck as fl, publishPlatformIdCheck as fm, queuePreflightJob as fn, queueWritingJob as fo, rankImagePool as fp, rankStillsForChannel as fq, readImageCredit as fr, readPngText as fs, readPreflightJob as ft, readPreflightRecord as fu, readStillFit as fv, readWritingJob as fw, readableWritingText as fx, recycleEligibility as fy, recycledPoolImages as fz, AF_LOUDNORM as g, socialAssetKey as g0, socialContentHash as g1, socialDeclaredMediaKind as g2, socialIdeaKey as g3, socialIdeaText as g4, socialPostIsShort as g5, socialPreflightKind as g6, socialPreflightRegistry as g7, specAllowsAiImages as g8, specGaps as g9, whyFailedText as gA, withPhotoCredit as gB, withPngText as gC, wordUsed as gD, writingBanFromPatterns as gE, writingDirectiveSupported as gF, writingFixGaps as gG, writingImageChecks as gH, writingImageSubjects as gI, writingJobsReady as gJ, writingLinkWarnings as gK, writingLinks as gL, writingOrigin as gM, writingPictures as gN, writingPreflightChecks as gO, writingPreflightFingerprint as gP, writingPreflightRegistry as gQ, writingRewriteLines as gR, youtubeTitleCheck as gS, specProblemsAsAvoid as ga, splitOutreachFooter as gb, stampedVideoTiming as gc, stepPreflightJob as gd, stillFramingProblem as ge, stripEmoji as gf, summarizeMonthFill as gg, sweepPreflightJobs as gh, sweepWritingJobs as gi, targetMatchesPostCheck as gj, thumbnailSizeCheck as gk, toFirstPersonSingular as gl, unsplashCropUrl as gm, unsplashErrorMessage as gn, unsplashImageSpec as go, unsplashOrientation as gp, unsplashPhotoUrl as gq, unsplashPick as gr, unsplashPoolSearch as gs, unsplashQueryForPost as gt, unsplashSearch as gu, unsplashSearchUrl as gv, unsplashUtm as gw, voiceDontTerms as gx, voicePaceCheck as gy, waitingWritingJobs as gz, AF_MAX_UPSCALE_RATIO as h, AF_NAME_BAR_BOTTOM_SHARE as i, AF_NAME_BAR_MAX_SHARE as j, AF_OUTPUT_CHECK_IDS as k, AF_PIPELINE_CHECK_IDS as l, AF_PLATFORM_UI_BOTTOM_SHARE as m, AF_UPSCALE_SLACK as n, AF_VIDEO_OUTPUT_CHECKS as o, AF_VIDEO_OUTPUT_SOURCE as p, type AdaptedFeedCopy as q, type AfCaptionFacts as r, type AfCaptionPlacement as s, type AfCropPanel as t, type AfFeatureSummary as u, type AfOutputResult as v, type AfOutputSeverity as w, type AfOutputSize as x, type AfStreamDurations as y, type AssetOrigin as z };
