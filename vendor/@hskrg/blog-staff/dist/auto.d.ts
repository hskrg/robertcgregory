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
type ModelQaFetch = (url: string, init?: Record<string, unknown>) => Promise<{
    ok: boolean;
    status?: number;
    headers: {
        get(name: string): string | null;
    };
    arrayBuffer(): Promise<ArrayBuffer>;
    json(): Promise<unknown>;
}>;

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

/**
 * PLAT-1102 B1: the Blog desk's automatic path, shared by every brand and the standalone app:
 *
 *   draft -> preflight + repair ladder (preflight.ts) -> Gemini final QA on the exact version (a FAIL feeds its
 *   must-fix list into ONE bounded rewrite, then preflight and the QA again) -> approved by system:auto (or, for a
 *   client that asked to approve, waiting for the client) -> release by cron (switches) -> publish -> live verify
 *   (+10 minutes, +1 hour) -> one card per failure; a red post re-runs once the fix for its failing check ships.
 *
 * Switches (fail closed, the SEO / Social shape):
 * - BLOG_PRODUCTION_ENABLED must be exactly "true" for any blog generation, repair, QA or model spend.
 * - BLOG_PUBLISH_PAUSED must be exactly "false" for anything to go live (publish, schedule release, a ping).
 *   Missing, empty or any other value: paused. A live-verify read and an undo are always allowed.
 * The first model 401 / 429 (or any model error) stops every further model call in the run: `stopped`.
 */

type Env = Record<string, string | undefined>;
declare const BLOG_PRODUCTION_ENV = "BLOG_PRODUCTION_ENABLED";
declare const BLOG_PUBLISH_PAUSED_ENV = "BLOG_PUBLISH_PAUSED";
declare const BLOG_PRODUCTION_OFF_LOG = "blog production off: BLOG_PRODUCTION_ENABLED not true";
declare const BLOG_PUBLISH_PAUSED_LOG = "blog publish paused: BLOG_PUBLISH_PAUSED is not \"false\"";
/** True only when BLOG_PRODUCTION_ENABLED is exactly "true". */
declare function isBlogProductionEnabled(env?: Env | null): boolean;
/** True unless BLOG_PUBLISH_PAUSED is exactly "false" (fail safe: paused). */
declare function isBlogPublishPaused(env?: Env | null): boolean;
/** The gate for a generation / repair / QA entry point (one log line when off). */
declare function blogProductionGate(where: string, o?: {
    env?: Env | null;
    log?: (l: string) => void;
}): boolean;
/** The gate for anything that goes live (publish, release, ping). An undo always passes. */
declare function blogPublishGate(where: string, o?: {
    env?: Env | null;
    log?: (l: string) => void;
    undo?: boolean;
}): boolean;
declare class BlogPublishPausedError extends Error {
    readonly code = "blog_publish_paused";
    constructor(where: string);
}
/** Backstop for a deep publish function: throws unless production is on and publishing is live. */
declare function assertBlogPublishAllowed(where: string, o?: {
    env?: Env | null;
    undo?: boolean;
}): void;
/** The actor every automatic approval is recorded as. */
declare const BLOG_AUTO_ACTOR = "system:auto";
/**
 * PLAT-1102 D3 (Rob 12/10): 'auto' (default) approves a green post that passed the Gemini QA as system:auto;
 * 'client' leaves it waiting for the client's own approval. Only a client who asked gets 'client'.
 */
type BlogApprovalMode = 'auto' | 'client';
declare const BLOG_DEFAULT_APPROVAL_MODE: BlogApprovalMode;
declare function blogApprovalMode(v: unknown): BlogApprovalMode;
declare const BLOG_FINAL_QA_PROMPT_VERSION: "blog-final-qa/v1";
type BlogQaResult = {
    status: 'passed' | 'failed' | 'error';
    mustFix: string[];
    summary: string;
    model: string;
    at: string;
    /** The exact version judged (blogPreflightFingerprint). A result is valid only for it. */
    versionHash: string;
    promptVersion: typeof BLOG_FINAL_QA_PROMPT_VERSION;
    /** Set on an error that must stop every further model call (401, 403, 429, no key). */
    vendorStop?: boolean;
};
type BlogQaBrand = {
    name: string;
    otherBrands?: string[];
    facts?: string[];
};
type BlogQaDeps = {
    apiKey?: string;
    model?: string;
    fetchImpl?: ModelQaFetch;
    timeoutMs?: number;
    now?: () => Date;
};
declare function blogFinalQaPrompt(post: BlogPreflightPost, brand: BlogQaBrand): string;
declare function parseBlogQaAnswer(text: string): {
    verdict: 'PASS' | 'FAIL';
    summary: string;
    mustFix: string[];
} | null;
/** One Gemini call (no retry), bound to the post's exact version. A model error is an error, never a pass. */
declare function runBlogFinalQa(post: BlogPreflightPost, brand: BlogQaBrand, deps?: BlogQaDeps): Promise<BlogQaResult>;
/** Is a stored QA result a PASS for exactly this version? */
declare function blogQaPassedFor(stored: unknown, post: Partial<BlogPreflightPost>): boolean;
type BlogAutoOutcome = {
    status: 'approved';
    by: typeof BLOG_AUTO_ACTOR;
    post: BlogPreflightPost;
    record: PreflightRecord;
    qa: BlogQaResult;
    rewrote: boolean;
} | {
    status: 'awaiting_client';
    post: BlogPreflightPost;
    record: PreflightRecord;
    qa: BlogQaResult;
    rewrote: boolean;
} | {
    status: 'needs_review';
    post: BlogPreflightPost;
    record: PreflightRecord | null;
    qa: BlogQaResult | null;
    reason: string;
    rewrote: boolean;
} | {
    status: 'stopped';
    post: BlogPreflightPost;
    record: PreflightRecord | null;
    qa: BlogQaResult | null;
    reason: string;
} | {
    status: 'paused';
    post: BlogPreflightPost;
    reason: string;
};
/**
 * After a green preflight: the Gemini final QA on the exact version. PASS: approved by system:auto (or waiting
 * for the client in 'client' mode). FAIL: its must-fix list goes into ONE bounded rewrite (the desk's repair hook,
 * rewrite-section mode), then preflight (with its own ladder) and the QA run again once; still not both green:
 * needs_review. Any model error: stopped (no further model call this run). Production off: paused, nothing called.
 */
declare function autoApproveBlogPost(opts: {
    post: BlogPreflightPost;
    record: PreflightRecord | null | undefined;
    brand: BlogQaBrand;
    hooks?: BlogPreflightHooks;
    context?: BlogPreflightContext;
    facts?: BlogPreflightFacts;
    qa?: BlogQaDeps;
    approvalMode?: BlogApprovalMode;
    /** The desk's registry (its extra checks); default the shared one. */
    registry?: PreflightRegistry<BlogPreflightInput>;
    env?: Env | null;
    now?: () => Date;
}): Promise<BlogAutoOutcome>;
/** Live-verify attempts after a publish: +10 minutes, then +1 hour. Still failing at the last: card (and undo). */
declare const BLOG_VERIFY_SCHEDULE_MS: readonly [number, number];
type BlogVerifyAttempt = {
    n: number;
    at: string;
    ok: boolean;
    detail: string;
};
/** When the next verify is due (null: every attempt is spent). */
declare function blogVerifyDueAt(publishedAt: string, attempts: readonly BlogVerifyAttempt[]): Date | null;
/** Is the post live at its URL: 200, its title in the page (title tag or H1), and no noindex. */
declare function verifyBlogLive(url: string, post: Pick<BlogPreflightPost, 'title'>, fetchImpl?: typeof fetch): Promise<{
    ok: boolean;
    detail: string;
}>;
/** One verify step: run when due, record the attempt; `final` when every attempt is spent and it still fails. */
declare function stepBlogLiveVerify(o: {
    url: string;
    post: Pick<BlogPreflightPost, 'title'>;
    publishedAt: string;
    attempts: readonly BlogVerifyAttempt[];
    now: Date;
    fetchImpl?: typeof fetch;
}): Promise<{
    action: 'waiting' | 'verified' | 'retry' | 'failed';
    attempts: BlogVerifyAttempt[];
    detail: string;
}>;
/** One card per brand and failing check (a repeat failure joins its card). */
declare const blogFailureCardMarker: (brand: string, checkId: string) => string;
type BlogFailureCard = {
    marker: string;
    checkId: string;
    title: string;
    body: string;
};
/**
 * The cards for a red post: one per failing check (or one for the final QA), each with the post, why and what the
 * system fix must do. Never "do it by hand": the post re-runs automatically once the fix ships.
 */
declare function blogFailureCards(o: {
    brand: string;
    post: Pick<BlogPreflightPost, 'id' | 'title' | 'slug'>;
    record?: PreflightRecord | null;
    qa?: BlogQaResult | null;
    url?: string;
}): BlogFailureCard[];
/** The link a red post keeps to its failing checks (the check version it failed on and its card). */
type BlogSystemFixLink = {
    brand: string;
    at: string;
    fingerprint: string;
    checks: Array<{
        checkId: string;
        version: number;
        marker: string;
    }>;
    reruns: string[];
    seen?: string[];
};
declare function blogSystemFixLink(o: {
    brand: string;
    post: Partial<BlogPreflightPost>;
    record: PreflightRecord;
    now?: Date;
}): BlogSystemFixLink;
/**
 * The fixes that shipped for a red post and that it has not re-run for: a check whose registry version moved past
 * the one it failed on (a deploy carrying the fix), or a done card behind its marker. A post re-runs ONCE per fix.
 */
declare function shippedBlogSystemFixes(link: BlogSystemFixLink, card: (marker: string) => Promise<{
    doneCardIds: string[];
} | null>, versionOf: (checkId: string) => number | null): Promise<string[]>;
type BlogRerunIo = {
    /** Red (needs_review) posts with their stored system-fix link. */
    listRed(): Promise<Array<{
        id: string;
        link: BlogSystemFixLink | null;
    }>>;
    /** The done cards behind a marker (the board), or null when unknown. */
    card(marker: string): Promise<{
        doneCardIds: string[];
    } | null>;
    /** Requeue the post's preflight and record the fix keys it re-ran for (one statement, guarded on the row). */
    requeue(id: string, keys: string[]): Promise<boolean>;
};
/**
 * The system-fix rerun (Social's PLAT-876 shape): every red post whose failing check got a fix since it went red
 * (a newer check version in this registry, or a done card) is requeued once for that fix. Production off: nothing.
 */
declare function rerunBlogPostsAfterFixes(io: BlogRerunIo, versionOf: (checkId: string) => number | null, o?: {
    env?: Env | null;
}): Promise<Array<{
    id: string;
    keys: string[];
}>>;

/** The sentence of `markdown` that holds the link to `url` (plain text, links unwrapped), or ''. */
declare function blogSentenceWithLink(markdown: string, url: string): string;
/**
 * Remove the dead link to `url` and soften the claim it backed: the link becomes its words, and an
 * attribution clause that names the dead source by its anchor ("According to X, ", "X reports that ",
 * " (X)") is dropped, so the sentence no longer cites a source the reader cannot open. Nothing is added.
 */
declare function blogDropCitation(markdown: string, url: string): string;
/** Replace the link target `from` with `to` everywhere it is linked (text kept). */
declare function blogSwapLink(markdown: string, from: string, to: string): string;
/**
 * One markdown comparison table built only from the post's own content: a labelled list (preferred),
 * else its H3 subsections, else its H2 sections (heading and first sentence each), 3 to 5 rows. Null when
 * the post has a table already or nothing to build one from. Inserted after its source, before the FAQ.
 */
declare function blogTableFromContent(markdown: string): string | null;
/**
 * A title with a sentence break ("High costs associated with fragmented solutions. Reduce Cost") keeps
 * ONE of its own clauses: the one holding the search phrase, else the first. Tidy (no trailing period).
 * Returns the title unchanged when it has no sentence break or no clause reads cleanly.
 */
declare function blogTitleWithoutBreak(title: string, searchPhrase?: string): string;
/** Is a model's title-only rewrite acceptable: reads, fits, and keeps the search phrase the title had. */
declare function blogTitleRewriteProblems(next: string, before: {
    title: string;
    searchPhrase?: string;
}, max?: number): string[];

export { BLOG_AUTO_ACTOR, BLOG_DEFAULT_APPROVAL_MODE, BLOG_FINAL_QA_PROMPT_VERSION, BLOG_PRODUCTION_ENV, BLOG_PRODUCTION_OFF_LOG, BLOG_PUBLISH_PAUSED_ENV, BLOG_PUBLISH_PAUSED_LOG, BLOG_VERIFY_SCHEDULE_MS, type BlogApprovalMode, type BlogAutoOutcome, type BlogFailureCard, BlogPublishPausedError, type BlogQaBrand, type BlogQaDeps, type BlogQaResult, type BlogRerunIo, type BlogSystemFixLink, type BlogVerifyAttempt, assertBlogPublishAllowed, autoApproveBlogPost, blogApprovalMode, blogDropCitation, blogFailureCardMarker, blogFailureCards, blogFinalQaPrompt, blogProductionGate, blogPublishGate, blogQaPassedFor, blogSentenceWithLink, blogSwapLink, blogSystemFixLink, blogTableFromContent, blogTitleRewriteProblems, blogTitleWithoutBreak, blogVerifyDueAt, isBlogProductionEnabled, isBlogPublishPaused, parseBlogQaAnswer, rerunBlogPostsAfterFixes, runBlogFinalQa, shippedBlogSystemFixes, stepBlogLiveVerify, verifyBlogLive };
