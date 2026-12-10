/**
 * PLAT-876 Stage 2a: why each preflight failure happened, kept on the EXISTING record (social
 * ai_meta.preflight, RCG verify.publishGate.preflight, a job's record). No new table.
 *
 * One cause per check that failed in a run: the desk, brand and workspace, the item, the generator or
 * fill step that made the item (function + version + template / prompt id when known), the inputs
 * that mattered (counts and yes/no flags only, never copy or personal data), the check with its
 * measured value against the limit (from PreflightFailure), and every retry, re-check, Fix the gaps
 * and final-QA attempt: what changed and whether the check then passed. Attempts are appended across
 * runs (mergePreflightCauses); an earlier attempt is never overwritten.
 *
 * Built by buildPreflightRecord from the attempts it already has, so every engine that writes a
 * record writes its causes. It never changes a pass/fail decision.
 */

/** Who made the item. `fn` is the generator or fill step (e.g. draftAiPost, renderSocialVideo, laneReuse). */
type PreflightGenerator = {
    fn: string;
    pkg?: string;
    version?: string;
    /** Template, preset or kit id the generator used. */
    template?: string;
    /** preflightHash of the system prompt, when the generator reports it. */
    promptHash?: string;
    model?: string;
};
/** The inputs that mattered: allow-listed counts and flags, never text. */
type PreflightCauseInputs = Record<string, string | number | boolean | null>;
/** How an attempt happened: the first check, a ladder retry, a later re-check, Fix the gaps, the final QA loop. */
type PreflightCauseVia = 'create' | 'retry' | 'recheck' | 'fix-gaps' | 'final-qa';
type PreflightCauseStep = {
    via: PreflightCauseVia;
    /** Attempt or round number within its run (0 = the first check). */
    n: number;
    at: string;
    /** What this attempt changed, in plain words ("Step 2: Rewrite the opening"). */
    changed: string;
    /** Did the check pass after it? */
    passed: boolean;
    /** Measured value after the attempt (when it still failed). */
    measured?: string | number | boolean | null;
    /** Why it still failed or why the attempt could not run (200 characters, secrets stripped). */
    reason?: string;
};
type PreflightCause = {
    checkId: string;
    version: number;
    title: string;
    desk: string;
    brand: string;
    workspace: string;
    itemId: string;
    kind: PreflightKind;
    channel?: string;
    generator: PreflightGenerator | null;
    inputs: PreflightCauseInputs;
    /** The first failure (PreflightFailure measured vs limit). */
    measured: string | number | boolean | null;
    limit: string | number | null;
    reason: string;
    blocker: PreflightBlocker;
    /** When this check first failed on this item. */
    at: string;
    /** Every attempt on this check, oldest first. Appended, never overwritten. */
    attempts: PreflightCauseStep[];
};
/** What the caller knows about the item and its maker. Every field is optional. */
type PreflightCauseContext<I = unknown> = {
    desk?: string;
    brand?: string;
    workspace?: string;
    itemId?: string;
    /** The generator for the whole item, or per failing check (text vs image vs video). */
    generator?: PreflightGenerator | null | ((checkId: string, input: I) => PreflightGenerator | null);
    /** The inputs that mattered for this check, measured on the input the check saw. */
    inputs?: (input: I, checkId: string) => PreflightCauseInputs;
};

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
    /**
     * True when the check could not measure (no ffmpeg, unreadable file, missing fact). PLAT-927 D1: on a
     * `required` check this is NOT a pass: the runner records it as a failure ("not measured"). On a
     * check that is not required it still counts as a pass (the engine's original behavior).
     */
    skipped?: boolean;
    /**
     * PLAT-927 D1: the check does not apply to this item (a video check on an image post, a publish
     * proof before publish). Always a pass, required or not. Never set it for "could not measure".
     */
    notApplicable?: boolean;
    /**
     * PLAT-932: with `skipped`, the skip is a fact that was not measured (not "does not apply"). A
     * check with requireFacts fails such a skip when the run requires facts (approve and publish).
     */
    missingFact?: boolean;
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
        /**
         * PLAT-946: the source types this check applies to (how the item was made, e.g. a brand render vs
         * a finished video the owner uploaded). Omit for every source. On an item of another source the
         * check is "Not applicable: <source>" (a scoped result, never a skip). The registry needs a
         * `sourceOf` to use it (createPreflightRegistry options).
         */
        sources?: readonly string[];
    };
    run(input: I): PreflightCheckResult | Promise<PreflightCheckResult>;
    /**
     * PLAT-927 D1: a required check must MEASURE and pass. Skipped / unmeasured / missing fact is a
     * failure (it goes down the ladder like any fail). Only `notApplicable` passes without a measure.
     * Default false (blog, outbound, newsletter keep the original skip-is-pass behavior).
     */
    required?: boolean;
    /** The exact pass criteria in plain language. */
    howToPass: string;
    /** A suggested manual fix for an operator. */
    manualFix: string;
    /** Exactly three distinct steps, tried in order on retries 1, 2 and 3. */
    ladder: readonly [PreflightLadderStep, PreflightLadderStep, PreflightLadderStep];
    /**
     * PLAT-932: a missing fact (a skip with missingFact) fails "not measured" instead of skipping when
     * the run requires facts (runPreflight opts.requireFacts: the caller sets it at approve and
     * publish, never at draft).
     */
    requireFacts?: boolean;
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
    /**
     * PLAT-927 D1: ids of the required checks that ran AND measured a pass. A gate compares it with
     * the registry's required checks for the target: any missing id = not passed. Absent on records
     * made before PLAT-927 (those never pass the social publish gate).
     */
    requiredPassed?: string[];
    /**
     * PLAT-876: why each check failed (generator, inputs, measured vs limit) and every retry, re-check,
     * Fix the gaps and final-QA attempt on it. Appended across runs; never used by a gate.
     */
    causes?: PreflightCause[];
};
type PreflightRegistry<I> = {
    register(check: PreflightCheck<I>): PreflightRegistry<I>;
    get(id: string): PreflightCheck<I> | undefined;
    all(): PreflightCheck<I>[];
    /** Checks that apply to this kind and channel, in registration order. */
    forTarget(kind: PreflightKind, channel?: string): PreflightCheck<I>[];
};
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
/** What the composer wrote into the PNG (FIT_PNG_KEY), or null when the file has no record. */
type StillFitMark = {
    fit: string;
    ratio?: string;
    screenshot: boolean;
};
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

/** Live publish checks for the Staff blog editor. */

type BlogRuleInput = {
    title: string;
    excerpt: string;
    bodyMarkdown: string;
    seoDescription?: string;
    targetQuery?: string;
    /** Comma-separated secondary phrases. At least two must appear in the body. */
    secondaryKeywords?: string;
    featuredImage?: string;
    siteHosts?: string[];
    /** Offer page URLs for this brand. Their paths (plus other posts) count as internal links. */
    offerUrls?: string[];
    /** One pillar id. Required only when `requirePillar` is set (Pavilion). */
    pillar?: string;
    requirePillar?: boolean;
};
type BlogEditorCheck = {
    id: 'title' | 'h1' | 'pillar' | 'table' | 'citations' | 'phrase' | 'secondary' | 'internal' | 'snippet' | 'opening' | 'headings' | 'faq' | 'length' | 'cta' | 'picture' | 'dashes';
    label: string;
    detail: string;
    ok: boolean;
    /** What the post has now, in plain words (PLAT-615: named in the Approve 400). */
    actual?: string;
    /** What the rule needs. */
    required?: string;
};

type BlogCadencePost = {
    id: string;
    date: string;
    active?: boolean;
    scheduledAt?: string | null;
    /**
     * PLAT-656: a draft the release gate held (or that is otherwise off the schedule). It never
     * fills a slot, even if a stale scheduledAt is still on the row.
     */
    held?: boolean;
    /** Archived or removed rows never fill a slot. */
    archived?: boolean;
};
type BlogCadenceSlot = {
    /** Eastern wall-clock "YYYY-MM-DDT09:30" (what the picker and forms carry). */
    value: string;
    /** The same slot as an ISO instant (what the database stores). */
    iso: string;
    weekKey: string;
    dayKey: string;
    label: string;
};

/**
 * PLAT-656: a green blog draft always proceeds (Rob's rule: green items need no human).
 *
 * - A post the release gate held and preflight repaired green on the same Eastern day goes back
 *   onto its original slot. When the 9:30 time has passed, the desk releases it right away.
 * - Otherwise it takes the slot it was written for (when still open), else the next open Tuesday,
 *   even past the 4-week Fill window. It is never left at "Ready to approve".
 * - The sweep (the desk's blog-preflight cron) moves green drafts that are still unscheduled onto
 *   open slots, and pulls green drafts parked past the window forward when an earlier week opens.
 *   It is idempotent: a second run finds nothing to move.
 *
 * Framework-neutral: the desk passes how to list, schedule and (optionally) release a post.
 */

/** How far past the Fill window a green draft looks for an open Tuesday (one year). */
declare const BLOG_OVERFLOW_WEEKS = 52;
type BlogGreenSlotPlan = {
    slot: BlogCadenceSlot;
    /** original: the slot the release gate held it from; wanted: the slot it was written for; next: the first open Tuesday. */
    via: 'original' | 'wanted' | 'next';
    /** The slot time has passed (same-day restore): the desk releases it now. */
    due: boolean;
    /** The slot is past the Fill window (the window was full). */
    beyondWindow: boolean;
};
type PlanOpts = {
    /** The slot the release gate held this post from (job.slot when job.reason is 'release'). */
    heldFrom?: string | null;
    /** The slot the draft was written for (Fill), if any. */
    wanted?: string | null;
    now?: Date;
    windowWeeks?: number;
    maxWeeks?: number;
};
/** Where a green draft goes. Pure: `posts` is the desk's rows (the draft itself is excluded). */
declare function planGreenBlogSlot(posts: readonly BlogCadencePost[], id: string, opts?: PlanOpts): BlogGreenSlotPlan | null;
/** A row the sweep looks at: the cadence fields plus "is this draft green right now". */
type BlogSlotSweepPost = BlogCadencePost & {
    green: boolean;
};
type BlogSlotMove = {
    id: string;
    /** Where it was (null: unscheduled, stuck at "Ready to approve"). */
    from: string | null;
    plan: BlogGreenSlotPlan;
    kind: 'stuck' | 'pull-forward';
};
/**
 * The sweep's moves, in order. Green drafts parked past the window move to the earliest open
 * window week before their slot (oldest slot first); green unscheduled drafts then take the next
 * open Tuesday (oldest date first). Never touches a live, archived or red row.
 */
declare function planBlogSlotSweep(posts: readonly BlogSlotSweepPost[], opts?: {
    now?: Date;
    windowWeeks?: number;
    maxWeeks?: number;
    pullForward?: boolean;
}): BlogSlotMove[];
/** How a desk lists, schedules and releases its posts for the helpers below. */
type BlogGreenSlotDesk<P extends {
    id: string;
}> = {
    list(): Promise<P[]>;
    cadence(post: P): BlogCadencePost;
    /** Passed preflight for its current content, with no job running (the sweep only). */
    green(post: P): boolean;
    /** Save the draft, still inactive, on this future slot. */
    schedule(post: P, slot: BlogCadenceSlot): Promise<void>;
    /**
     * Put the draft live now on its passed slot through the desk's own go-live path (same-day
     * restore). Without it a passed slot falls through to the next open Tuesday.
     */
    releaseNow?(post: P, slot: BlogCadenceSlot): Promise<void>;
};
/**
 * A green draft takes its slot (the desk's onPassed). Re-reads the rows right before the write,
 * so a retry or a second worker never takes a second slot. Null when it is live, already
 * scheduled, archived, or there is no open Tuesday within a year.
 */
declare function placeGreenBlogDraft<P extends {
    id: string;
}>(desk: BlogGreenSlotDesk<P>, id: string, opts?: PlanOpts): Promise<BlogGreenSlotPlan | null>;
/** The sweep: apply planBlogSlotSweep's moves. Idempotent. */
declare function sweepGreenBlogDrafts<P extends {
    id: string;
}>(desk: BlogGreenSlotDesk<P>, opts?: {
    now?: Date;
    windowWeeks?: number;
    maxWeeks?: number;
    pullForward?: boolean;
}): Promise<BlogSlotMove[]>;

/**
 * PLAT-618 P2: the blog preflight gate. Every blog desk (BR company blog, BR client workspaces,
 * Pavilion, hskrg.com, AuraFlux, RCG) runs its drafts through these checks before Approve,
 * Schedule and Publish.
 *
 * - The checks wrap the existing readiness rows (blogEditorChecks, PLAT-615) one check per row, so
 *   the Staff checklist, Approve and preflight can never disagree. Seed checks added on top:
 *   sibling and cluster links (PLAT-461), broken links, duplicate topic.
 * - Every check has a 3-step ladder, and each retry is different: deterministic code repairs first
 *   where one exists (link floor, strip the H1, replace dashes, unlink a dead link, trim the title),
 *   then the desk's existing Fix gaps repair, a targeted rewrite of the failing part, and a
 *   regenerate with stricter limits.
 * - Long work runs as a per-draft job with a lease (runBlogPreflightJob): one retry per step, saved
 *   on the same row each time, so a retry never adds a row or a slot, and no request has to hold a
 *   300-second connection.
 *
 * Framework-neutral, no Node-only imports: desks pass their store, their repair and their sink.
 */

type BlogPreflightStage = 'draft' | 'approve' | 'schedule' | 'publish';
/** The post as the checks see it: the readiness input plus its id and slug. */
type BlogPreflightPost = BlogRuleInput & {
    id: string;
    slug?: string;
    featuredImageAlt?: string;
};
/** What the desk knows about the rest of the blog. Everything is optional. */
type BlogPreflightContext = {
    /** Live posts of the same theme cluster (PLAT-461). Each must be linked from the body. */
    siblingUrls?: string[];
    /** Other own-site posts (cluster hub, related posts) the link floor may add. */
    relatedUrls?: string[];
    /**
     * PLAT-835: the titles of this workspace's last posts, newest first (the post itself left out).
     * Only the newest 5 are read, by blog.title-reads. Unset = that one rule is skipped.
     */
    recentTitles?: string[];
    /** Other posts on this blog, for the duplicate-topic check. The post itself is skipped by id. */
    otherPosts?: Array<{
        id: string;
        slug?: string;
        title: string;
        targetQuery?: string;
        removed?: boolean;
    }>;
    /**
     * The desk's voice for copy the code repairs add. 'i' = first person singular (RCG: never
     * we, our or us). Default 'we'.
     */
    voice?: 'we' | 'i';
    /**
     * P3b: hosts whose pictures count as confirmed (blogImageHosts: the site, the Staff app that
     * stores generated pictures, the gallery). Set to turn on image.gallery-confirmed; picture
     * libraries (Unsplash, Canva, R2) are always confirmed.
     */
    imageHosts?: string[];
    /** P3b: the header image aspect (default 16:9, the aspect makeBlogHero generates). null = any. */
    heroAspect?: {
        width: number;
        height: number;
    } | null;
};
/** Measured facts the desk gathered (network). A missing fact skips its check. */
type BlogPreflightFacts = {
    /** Links that did not answer, from probeBlogLinks. Undefined = not probed (check skipped). */
    brokenLinks?: Array<{
        url: string;
        status: number | string;
    }>;
    /** P3b: each picture's probe (probeBlogFacts). Undefined = not probed (size and framing skip). */
    images?: Record<string, PreflightImageFacts>;
};
type BlogPreflightInput = {
    post: BlogPreflightPost;
    stage: BlogPreflightStage;
    context?: BlogPreflightContext;
    facts?: BlogPreflightFacts;
};
/**
 * Who writes blog drafts: @hskrg/social/ai writeBlogPost with the blog-draft.v1 prompt (Write, Fill,
 * the Monday cron and the SEO brief stage all go through it). A desk whose post came from elsewhere
 * passes its own generator in `cause`.
 */
declare const BLOG_POST_GENERATOR: PreflightGenerator;
/** What a desk tells the blog preflight about the post's maker. Desk and brand default to the notify. */
type BlogPreflightCause = {
    desk?: string;
    brand?: string;
    workspace?: string;
    generator?: PreflightGenerator | null;
};
/** The post inputs that mattered, as counts and flags (never the post's words). */
declare function blogCauseInputs(i: BlogPreflightInput): PreflightCauseInputs;
/** PLAT-876: the cause context for one post (desk, brand, workspace, the generator, blogCauseInputs). */
declare function blogCauseContext(postId: string, cause?: BlogPreflightCause, notify?: Pick<BlogPreflightNotify, 'brand' | 'desk'>): PreflightCauseContext<BlogPreflightInput>;
/** The hard limits a strict regenerate is told, in one line (also the RCG voice: no we/our/us). */
declare const BLOG_STRICT_LIMITS = "Hard limits: title 60 characters or fewer with the search phrase and a clear benefit; search snippet 120 to 155 characters; opening under 150 words; 6 to 7 H2 sections of 200 to 260 words each so the body is 1300 to 1700 words; one comparison table; 2 to 3 external sources; 3 or more internal links to offer pages or other posts, every same-theme post linked; a FAQ of 4 to 5 questions; no H1 in the body; no em or en dashes; end with one direct call to action.";
/** Markdown link targets in the body, images excluded. */
declare function blogBodyLinks(markdown: string): string[];
/** PLAT-461: every live same-theme post is linked from the body. */
declare const blogSiblingLinksCheck: PreflightCheck<BlogPreflightInput>;
/** A link answer that proves the page is gone. Anything else (5xx, timeout, DNS) may be transient. */
declare function isDefiniteBrokenLink(status: number | string): boolean;
/**
 * Links in the body that did not answer but may be transient (5xx, timeout, DNS, unreachable).
 * They never fail the check; they are kept on the record as warnings and shown on the desk.
 */
declare function blogLinkWarnings(input: Pick<BlogPreflightInput, 'post' | 'facts'>): BlogLinkWarning[];
type BlogLinkWarning = {
    url: string;
    status: number | string;
};
/**
 * PLAT-618 P2 (v2, QA 12/1): only a definite 404 or 410 fails. 5xx, timeouts, DNS errors and
 * unreachable hosts pass and are recorded as warnings, so a flaky outside site can never hold a
 * scheduled post at release.
 */
declare const blogBrokenLinksCheck: PreflightCheck<BlogPreflightInput>;
/** The other post this one duplicates, if any: same slug, title or search phrase, or near-identical title. */
declare function findDuplicateBlogTopic(post: BlogPreflightPost, others: BlogPreflightContext['otherPosts']): {
    id: string;
    title: string;
    why: string;
} | null;
declare const blogDuplicateTopicCheck: PreflightCheck<BlogPreflightInput>;
/**
 * PLAT-835: the title reads as natural English. Hard fail on a benefit verb (Simplify, Build,
 * Streamline, Migrate) stuck on a lowercase or imperative fragment ("Simplify Show before and
 * after images"), a sentence break or a trailing period, inconsistent Title Case, and the same
 * leading benefit verb in more than 1 of the workspace's last 5 titles.
 */
declare const blogTitleReadsCheck: PreflightCheck<BlogPreflightInput>;
/**
 * PLAT-618 P3 (Rob 12/1): a desk whose voice is first person singular (RCG: context.voice 'i')
 * never says we, our or us. Links are not read. Other desks pass.
 */
declare const blogFirstPersonCheck: PreflightCheck<BlogPreflightInput>;
/** The header aspect makeBlogHero generates. */
declare const BLOG_HERO_ASPECT: {
    readonly width: 16;
    readonly height: 9;
};
/** Hosts whose pictures count as confirmed for a blog desk. */
declare function blogImageHosts(opts: {
    siteHosts?: readonly string[];
    staffHosts?: readonly string[];
    galleryBaseUrl?: string | null;
    extra?: readonly string[];
}): string[];
/** The header and inline pictures of a post (header first). */
declare function blogPictures(post: Pick<BlogPreflightPost, 'featuredImage' | 'featuredImageAlt' | 'bodyMarkdown'> & {
    title?: string;
}): Array<{
    url: string;
    alt: string;
    label: string;
    hero: boolean;
}>;
/**
 * What the image checks look at. Release (stage publish) does not re-run them: posts approved
 * before P3b keep their slot, and every new draft meets them at Approve and Schedule.
 */
declare function blogImageSubjects(input: BlogPreflightInput): Array<PreflightImageSubject & {
    hero: boolean;
}>;
declare const BLOG_IMAGE_CHECKS: readonly PreflightCheck<BlogPreflightInput>[];
/** Links and pictures in one probe (the desk's facts hook). */
declare function probeBlogFacts(post: Pick<BlogPreflightPost, 'bodyMarkdown' | 'featuredImage' | 'featuredImageAlt'> & {
    title?: string;
}, opts?: {
    fetch?: typeof fetch;
    origin?: string;
    timeoutMs?: number;
}): Promise<BlogPreflightFacts>;
/** Every blog check, in the order the desk lists them. */
declare const BLOG_PREFLIGHT_CHECKS: readonly PreflightCheck<BlogPreflightInput>[];
/** The blog registry. Brands add their own checks (RCG referral copy rules) through `extra`. */
declare function blogPreflightRegistry(extra?: readonly PreflightCheck<BlogPreflightInput>[]): PreflightRegistry<BlogPreflightInput>;
/** What the content is, for "did it change since its preflight". Schedule changes do not count. */
declare function blogPreflightFingerprint(post: Partial<BlogPreflightPost>): string;
/** May this post be approved, scheduled or published on its stored record? */
declare function blogPreflightGate(post: Partial<BlogPreflightPost>, record: unknown): PreflightGate;
type BlogApproveCheck = {
    ok: true;
    via: 'passed';
    record: PreflightRecord;
} | {
    ok: false;
    record: PreflightRecord;
    /** The 400 body: names each failing check with measured vs limit and how to pass. */
    body: {
        error: string;
        problems: string[];
        failing: BlogPreflightFailingRow[];
        preflight: BlogPreflightSummary;
    };
};
type BlogPreflightFailingRow = {
    id: string;
    label: string;
    actual: string;
    required: string;
    detail: string;
};
/**
 * Hard fail at Approve, Schedule and Publish. The checks run now (no retries, no writes); a stored
 * owner override never lets a post through (Rob 12/7, no overrides).
 * The caller stores `record` on a pass.
 */
declare function checkBlogPreflight(opts: {
    post: BlogPreflightPost;
    stage: BlogPreflightStage;
    stored?: unknown;
    context?: BlogPreflightContext;
    facts?: BlogPreflightFacts;
    registry?: PreflightRegistry<BlogPreflightInput>;
    now?: () => Date;
    /** PLAT-876: who wrote the post (default writeBlogPost) and the desk/brand/workspace, for the causes. */
    cause?: BlogPreflightCause;
}): Promise<BlogApproveCheck>;
type BlogRepairMode = 'fix-gaps' | 'rewrite-section' | 'regenerate';
/** The fields a repair may change. */
type BlogPostPatch = Partial<Omit<BlogPreflightPost, 'id' | 'siteHosts' | 'offerUrls' | 'requirePillar'>>;
type BlogPreflightHooks = {
    /**
     * The desk's existing Fix gaps repair (repairBlogPost with the brand's kit and offer pages).
     * `problems` already says what to change for the mode; pass it as the repair's problems.
     * Return the changed fields, or null when the writer gave nothing back.
     */
    repair?: (req: {
        post: BlogPreflightPost;
        mode: BlogRepairMode;
        problems: string[];
        targets: string[];
        strict: boolean;
        newTopic: boolean;
        attempt: number;
    }) => Promise<BlogPostPatch | null>;
    /** Header and inline pictures. mode attach = top up inline pictures, hero = header, fresh = new picks. */
    pictures?: (req: {
        post: BlogPreflightPost;
        mode: 'attach' | 'hero' | 'fresh';
        attempt: number;
    }) => Promise<BlogPostPatch | null>;
    /** Re-measure facts after a retry changed the post (probeBlogLinks). */
    facts?: (post: BlogPreflightPost) => Promise<BlogPreflightFacts>;
    /**
     * PLAT-1102: a live source for a gone citation that the claim still supports (e.g. the same document at its
     * new address, or the brand's own approved source list). Return a URL or null. The fixer links it only after
     * the probe (facts) shows it answers; otherwise it drops the citation and its attribution.
     */
    liveSource?: (req: {
        url: string;
        sentence: string;
        post: BlogPreflightPost;
    }) => Promise<string | null>;
    /**
     * PLAT-1102: a title-only rewrite (one model call). Return the new title or null. Accepted only when it reads
     * naturally, fits 60 characters and keeps the search phrase the title had; every other field is untouched.
     */
    rewriteTitle?: (req: {
        post: BlogPreflightPost;
        problems: string[];
        attempt: number;
    }) => Promise<string | null>;
};
/** The problem lines a repair is given for one retry. Each mode reads differently. */
declare function blogRepairProblems(mode: BlogRepairMode, failures: readonly PreflightFailure[], opts?: {
    targets?: string[];
    newTopic?: boolean;
}): string[];
/** Replace em and en dashes with commas (between words) the way an editor would. */
declare function replaceBlogDashes(text: string): string;
/** Cut text to `max` characters at a word boundary, without a trailing comma or connector word. */
declare function truncateAtWord(text: string, max: number): string;
/** Fit a search snippet to 120 to 155 characters: trim long ones at a sentence or word, pad short ones from the excerpt. */
declare function fitBlogSnippet(snippet: string, excerpt: string): string;
/** Turn [words](url) into plain words for each url. Images stay. */
declare function unlinkBlogUrls(markdown: string, urls: readonly string[]): string;
/** Add a "Related reading" line for each missing same-theme post, at the end of the early sections. */
declare function addBlogSiblingLinks(post: BlogPreflightPost, siblingUrls: readonly string[]): {
    bodyMarkdown: string;
    added: string[];
};
/** A rewrite that dropped inline pictures gets them back (after early section paragraphs). */
declare function keepBlogPictures(before: string, after: string): string;
type ApplyResult = {
    post: BlogPreflightPost;
    unsupported: PreflightUnsupported[];
};
/**
 * Apply one retry's directives. At most one writer call per retry (regenerate beats a targeted
 * rewrite beats Fix gaps), then the code repairs, then pictures. A directive the desk has no hook
 * for is reported as a missing generator option, never silently skipped.
 */
declare function applyBlogDirectives(input: BlogPreflightInput, directives: readonly PreflightDirective[], failures: readonly PreflightFailure[], hooks?: BlogPreflightHooks, attempt?: number): Promise<ApplyResult>;
/** A preflight in progress, stored on the post (e.g. meta.preflightJob) between steps. */
type BlogPreflightJob = {
    schema: 1;
    /** Stable per run: the post id plus the time the run started. */
    key: string;
    stage: BlogPreflightStage;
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
    /** The Tuesday slot this draft was written for (Fill), if any. */
    slot?: string | null;
    /** Why the job was started (cron, write, fill, fix-all, run). */
    reason?: string;
};
declare function readBlogPreflightJob(raw: unknown): BlogPreflightJob | null;
/** A new queued job for this post. */
declare function newBlogPreflightJob(postId: string, opts?: {
    stage?: BlogPreflightStage;
    slot?: string | null;
    reason?: string;
    now?: Date;
}): BlogPreflightJob;
type BlogPreflightStepResult = {
    job: BlogPreflightJob;
    post: BlogPreflightPost;
    /** Set when the run finished (passed, or needs_review after 3 retries). */
    record: PreflightRecord | null;
};
/**
 * One step: the first check, or one retry. The caller saves `post` and `job` (or the record) on
 * the same row before the next step, so a crash resumes where it stopped and nothing repeats.
 */
declare function stepBlogPreflight(opts: {
    job: BlogPreflightJob;
    post: BlogPreflightPost;
    context?: BlogPreflightContext;
    facts?: BlogPreflightFacts;
    hooks?: BlogPreflightHooks;
    registry?: PreflightRegistry<BlogPreflightInput>;
    maxRetries?: number;
    now?: () => Date;
    /** PLAT-876: who wrote the post (default writeBlogPost) and the desk/brand/workspace, for the causes. */
    cause?: BlogPreflightCause;
    /** PLAT-876: the post's stored record; its causes are kept and this run's attempts appended. */
    previous?: PreflightRecord | null;
}): Promise<BlogPreflightStepResult>;
/** Run a whole preflight in one call (tests, small desks). Long desks use runBlogPreflightJob. */
declare function preflightBlogPost(opts: {
    post: BlogPreflightPost;
    stage?: BlogPreflightStage;
    context?: BlogPreflightContext;
    facts?: BlogPreflightFacts;
    hooks?: BlogPreflightHooks;
    registry?: PreflightRegistry<BlogPreflightInput>;
    retry?: boolean;
    now?: () => Date;
    /** PLAT-876: see stepBlogPreflight. */
    cause?: BlogPreflightCause;
    previous?: PreflightRecord | null;
}): Promise<{
    record: PreflightRecord;
    post: BlogPreflightPost;
    changed: boolean;
}>;
/** Same shape as @hskrg/social's PreflightCardSink, so a desk passes socialPreflightNotify(...).sink. */
type BlogPreflightCardSink = (event: {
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
type BlogPreflightNotify = {
    brand: string;
    brandLabel?: string;
    /** "Blog" by default; client desks say "Blog (cashforjunkcarscalgary)". */
    desk?: string;
    itemUrl?: (post: BlogPreflightPost) => string;
    sink?: BlogPreflightCardSink | null;
};
/** File (or comment on) the item's board card: why it failed, why it can't pass on its own, how to pass. */
declare function announceBlogNeedsReview(record: PreflightRecord, post: BlogPreflightPost, notify?: BlogPreflightNotify): Promise<void>;
declare function announceBlogPreflightPassed(prior: PreflightRecord, post: BlogPreflightPost, notify?: BlogPreflightNotify, reason?: string): Promise<void>;
/** What the desk shows for a post: status, the three parts per failing check, and a running job. */
type BlogPreflightSummary = {
    status: 'passed' | 'needs_review' | 'running' | 'queued' | 'none';
    at?: string;
    retries: number;
    review: PreflightReviewItem[];
    howToPass: string[];
    override?: {
        by: string;
        at: string;
        reason: string;
    };
    /** True when the content changed since the record was made. */
    stale?: boolean;
    /** Links that did not answer but may be transient (5xx, timeout, DNS). Never a fail. */
    warnings?: BlogLinkWarning[];
};
declare function blogPreflightSummary(record: unknown, job: unknown, post?: Partial<BlogPreflightPost>): BlogPreflightSummary;
/** How a desk loads and saves one post's preflight state. Saves go to the same row, never a new one. */
type BlogPreflightStore = {
    load(id: string): Promise<{
        post: BlogPreflightPost;
        job: unknown;
        record: unknown;
    } | null>;
    /**
     * Save the post fields a retry changed (`patch`, may be empty), the job (null when done) and,
     * when done, the record.
     */
    save(id: string, update: {
        patch: BlogPostPatch;
        job: BlogPreflightJob | null;
        record?: PreflightRecord;
    }): Promise<void>;
    /** Siblings, related posts and other posts for this post. */
    context?(post: BlogPreflightPost): Promise<BlogPreflightContext>;
};
type BlogPreflightJobOptions = {
    store: BlogPreflightStore;
    hooks?: BlogPreflightHooks;
    registry?: PreflightRegistry<BlogPreflightInput>;
    notify?: BlogPreflightNotify;
    /** The desk's auto-proceed for a green draft (take its Tuesday slot). Runs once per pass. */
    onPassed?: (post: BlogPreflightPost, job: BlogPreflightJob, record: PreflightRecord) => Promise<void>;
    /** Stop starting new steps after this long (a step already running finishes). Default 200 s. */
    budgetMs?: number;
    /** How long one step may hold the job. Default 280 s. */
    leaseMs?: number;
    now?: () => Date;
    /** PLAT-876: who wrote the posts (default writeBlogPost) and the workspace; desk and brand default to `notify`. */
    cause?: BlogPreflightCause;
};
type BlogPreflightJobResult = {
    id: string;
    status: 'passed' | 'needs_review' | 'pending' | 'busy' | 'missing' | 'idle';
    retries: number;
    note: string;
};
/** Queue a fresh preflight on a post (Write, Fill, the cron, Fix all gaps, Run preflight). */
declare function queueBlogPreflight(store: BlogPreflightStore, id: string, opts?: {
    stage?: BlogPreflightStage;
    slot?: string | null;
    reason?: string;
    now?: Date;
}): Promise<BlogPreflightJob | null>;
/**
 * Advance one post's queued preflight: one step at a time under a lease, saving after each step,
 * until it passes, goes to needs_review, or the time budget is spent (a sweep resumes it).
 */
declare function runBlogPreflightJob(id: string, opts: BlogPreflightJobOptions): Promise<BlogPreflightJobResult>;
/** Advance every queued or stale job in `ids`, one post after another, within one time budget. */
declare function sweepBlogPreflightJobs(ids: readonly string[], opts: BlogPreflightJobOptions): Promise<BlogPreflightJobResult[]>;
/** Posts whose stored state says a job is waiting (queued, or running with an expired lease). */
declare function blogPreflightJobWaiting(job: unknown, now?: Date): boolean;
/**
 * Probe the body's links (HEAD, then GET when HEAD is refused). 404, 410, 5xx and unreachable
 * hosts are broken; 401, 403 and 429 mean the page exists behind a wall and pass.
 */
declare function probeBlogLinks(markdown: string, opts?: {
    fetch?: typeof fetch;
    origin?: string;
    timeoutMs?: number;
    max?: number;
    concurrency?: number;
}): Promise<BlogPreflightFacts>;
/**
 * PLAT-656: is this draft green right now? A passing record for its exact content and no job
 * queued or running (Rob 12/7: no overrides; a stored override is never green).
 */
declare function blogDraftGreen(post: Partial<BlogPreflightPost>, record: unknown, job: unknown): boolean;

/**
 * PLAT-862: the editor's live rule rows (blogEditorChecks) as the shared checklist rows, with each
 * row's words from the registered blog check (title, how to pass, manual fix, group), so the blog
 * editor and every other desk show one checklist. A row with no registered check keeps its own words.
 */
declare function blogChecklistRows(checks: readonly BlogEditorCheck[]): PreflightChecklistRow[];

export { BLOG_HERO_ASPECT, BLOG_IMAGE_CHECKS, BLOG_OVERFLOW_WEEKS, BLOG_POST_GENERATOR, BLOG_PREFLIGHT_CHECKS, BLOG_STRICT_LIMITS, type BlogApproveCheck, type BlogGreenSlotDesk, type BlogGreenSlotPlan, type BlogLinkWarning, type BlogPostPatch, type BlogPreflightCardSink, type BlogPreflightCause, type BlogPreflightContext, type BlogPreflightFacts, type BlogPreflightFailingRow, type BlogPreflightHooks, type BlogPreflightInput, type BlogPreflightJob, type BlogPreflightJobOptions, type BlogPreflightJobResult, type BlogPreflightNotify, type BlogPreflightPost, type BlogPreflightStage, type BlogPreflightStepResult, type BlogPreflightStore, type BlogPreflightSummary, type BlogRepairMode, type BlogSlotMove, type BlogSlotSweepPost, type PreflightCheck, type PreflightGate, type PreflightRecord, type PreflightReviewItem, addBlogSiblingLinks, announceBlogNeedsReview, announceBlogPreflightPassed, applyBlogDirectives, blogBodyLinks, blogBrokenLinksCheck, blogCauseContext, blogCauseInputs, blogChecklistRows, blogDraftGreen, blogDuplicateTopicCheck, blogFirstPersonCheck, blogImageHosts, blogImageSubjects, blogLinkWarnings, blogPictures, blogPreflightFingerprint, blogPreflightGate, blogPreflightJobWaiting, blogPreflightRegistry, blogPreflightSummary, blogRepairProblems, blogSiblingLinksCheck, blogTitleReadsCheck, checkBlogPreflight, findDuplicateBlogTopic, fitBlogSnippet, isDefiniteBrokenLink, keepBlogPictures, newBlogPreflightJob, placeGreenBlogDraft, planBlogSlotSweep, planGreenBlogSlot, preflightBlogPost, probeBlogFacts, probeBlogLinks, queueBlogPreflight, readBlogPreflightJob, readPreflightRecord, replaceBlogDashes, runBlogPreflightJob, stepBlogPreflight, sweepBlogPreflightJobs, sweepGreenBlogDrafts, truncateAtWord, unlinkBlogUrls };
