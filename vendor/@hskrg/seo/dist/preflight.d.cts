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
type PreflightRunResult = {
    pass: boolean;
    /** id@version of every check that ran. */
    checks: string[];
    failures: PreflightFailure[];
    /** PLAT-927 D1: required checks that measured and passed (ids). */
    requiredPassed: string[];
};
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

/** One Search Console row with both dimensions (query and page). */
type GscQueryPageRow = {
    query: string;
    page: string;
    clicks: number;
    impressions: number;
    position: number;
};

/**
 * PLAT-1071 (PLAT-802 rule: never invent stats, quotes or offers): the claim finder behind
 * seo.facts-sourced. Ported from the Pavilion blog fact gate (onpavilion#165, frontend/lib/staff/
 * blog-fact-gate.ts, PLAT-1066) so every desk shares one copy: the same number, number-word, quote and
 * offer patterns, and the same exemptions (a bare year 1900-2099 and step or list labels such as
 * "Step 1" or "Tip #3"). Pure: the caller passes the approved kit facts.
 */
/** The brand kit facts a claim may come from: generation.proof and generation.offers (label and terms). */
type SeoKitFacts = {
    proof: readonly string[];
    offers: ReadonlyArray<{
        label?: string | null;
        terms?: string | null;
    }>;
};
/** A kit's `generation` block (brand-kit BrandGenerationProfile) as kit facts. Null in, null out. */
declare function seoKitFactsFromGeneration(gen: {
    proof?: readonly unknown[] | null;
    offers?: ReadonlyArray<{
        label?: unknown;
        terms?: unknown;
    } | null> | null;
} | null | undefined): SeoKitFacts | null;
/** The approved proof and offers, as the only text a number, quote or offer may come from. */
declare function kitApprovedFacts(kit: SeoKitFacts | null | undefined): string[];
/** The number appears verbatim (same digits, same sign and percent) in the approved facts text. */
declare function numberSourced(raw: string, factsText: string): boolean;
type SeoFactClaim = {
    kind: 'number' | 'number-word' | 'quote' | 'offer';
    text: string;
};
/** Every number, number word, quote and offer in the text (deduplicated, in order). */
declare function findClaims(text: string): SeoFactClaim[];
/** Every number, quote and offer in the text that is not verbatim in the approved facts. */
declare function unsourcedClaims(text: string, approved: readonly string[]): {
    claims: SeoFactClaim[];
    unsourced: SeoFactClaim[];
};
/**
 * The claims the change introduces: in `after` and not already in `before` (same kind and words).
 * A content refresh is judged on what it adds, never on text that was already live.
 */
declare function introducedClaims(before: string, after: string): SeoFactClaim[];

declare function sha256Hex(text: string): string;

/**
 * PLAT-1071 (SEO PR5 of PLAT-1062): the one SEO preflight registry, @hskrg/seo/preflight, on the
 * @hskrg/preflight engine (registry, runner, runPreflightWithRetries, ladders), the same way
 * @hskrg/social registers its checks.
 *
 * The unit is one SEO change on one URL (SeoChange). Its version hash binds the site, the object, the
 * field, the hash of the live value it was planned against and the payload: a change whose live
 * content moved since is a different version and re-plans.
 *
 * Every check is required and uses requireFacts: a check that could not measure (a fetch, crawl,
 * Search Console or kit fact the caller did not fill) fails "not measured", never passes. Only
 * notApplicable (the check does not apply to this kind of change) passes without a measure.
 *
 * The checks are pure. The caller fills SeoPreflightFacts (fetches, crawl, Search Console rows, the
 * brand kit's proof and offers, the post-apply render); seoChangeUrlsToFetch names every URL a fetch
 * fact is needed for.
 *
 * Ladder (every check): 1. ask the writer again with the failure note, 2. ask again, stricter,
 * 3. repair in code (seoCodeRepair). Still failing after rung 3 files a system-fix card
 * (seoSystemFixCards) and the change re-plans after the fix ships. Never "by hand".
 */

declare const SEO_CHANGE_KINDS: readonly ["meta", "h1", "canonical", "schema", "internal_link", "content_refresh", "redirect", "code_change"];
type SeoChangeKind = (typeof SEO_CHANGE_KINDS)[number];
/** One SEO change on one URL. `before` is the live value it was planned against; `after` is what would be written. */
type SeoChange = {
    siteId: string;
    url: string;
    /** e.g. 'post', 'page', 'route' (a Next.js page), 'redirect'. */
    objectType: string;
    objectId: string;
    kind: SeoChangeKind;
    /** e.g. 'title', 'meta_description', 'h1', 'canonical', 'schema', 'content', 'redirect', 'code'. */
    field: string;
    before: string;
    after: string;
    /** sha256 of the live value when the change was planned. */
    liveBeforeHash: string;
};
declare const SEO_CHANGE_HASH_VERSION: "seo-change-v2";
/** The payload hash: what would be written (kind and after). */
declare function seoChangePayloadHash(change: Pick<SeoChange, 'kind' | 'after'>): string;
/** sha256(['seo-change-v2', siteId, objectType, objectId, field, liveBeforeHash, payloadHash]). */
declare function seoChangeVersionHash(change: SeoChange): string;
/** The hash of a live value, for liveBeforeHash. */
declare const seoLiveValueHash: (live: string) => string;
/** One URL fetched WITHOUT following redirects: the status it answered and its Location, if any. */
type SeoFetchFact = {
    status: number;
    location?: string | null;
};
/** What the live page looked like on the last crawl. */
type SeoPageFacts = {
    /** H1 elements on the live page. */
    h1Count: number;
    /** The template renders its own H1 outside the edited body (a WordPress theme printing the post title). */
    templateH1: boolean;
};
/** The live page after the change was written (post-apply). */
type SeoPostApplyFacts = {
    /** The URL's status without following redirects. */
    status: number;
    location?: string | null;
    html: string;
    /** The X-Robots-Tag response header, if any. */
    xRobotsTag?: string | null;
    /** robots.txt allows Googlebot to crawl the URL. */
    robotsAllowed: boolean;
};
/** Every fact a check reads. Callers fill it; a field left out is not measured (a fail). */
type SeoPreflightFacts = {
    /** Titles of the site's other pages (crawl), plus the titles of other changes planned in the same batch. */
    siteTitles?: ReadonlyArray<{
        url: string;
        title: string;
    }> | null;
    /** Every URL a check needs, fetched without following redirects (seoChangeUrlsToFetch lists them). */
    fetches?: Readonly<Record<string, SeoFetchFact>> | null;
    page?: SeoPageFacts | null;
    /** Search Console query + page rows for the site (last 28 days or more). */
    gsc?: {
        rows: readonly GscQueryPageRow[];
    } | null;
    /** The query this change targets (the planner's pick from the page's own Search Console queries). */
    primaryQuery?: string | null;
    /** The brand kit's approved proof and offers (generation.proof, generation.offers). */
    kit?: SeoKitFacts | null;
    /** Links the written content must contain and must never contain. */
    links?: {
        mustLinkTo?: readonly string[];
        mustNotLinkTo?: readonly string[];
    } | null;
    postApply?: SeoPostApplyFacts | null;
};
type SeoPreflightInput = {
    change: SeoChange;
    facts: SeoPreflightFacts;
};
type SeoPreflightStage = 'draft' | 'approve' | 'apply' | 'post-apply';
/** Checks on the change before it is written (draft, approve, apply). */
declare const SEO_CHANGE_TARGET: {
    readonly kind: "page";
    readonly channel: "seo-change";
};
/** Checks on the live page after the write. */
declare const SEO_POST_APPLY_TARGET: {
    readonly kind: "page";
    readonly channel: "seo-post-apply";
};
declare const seoPreflightTarget: (stage: SeoPreflightStage) => PreflightTarget;
/** The on-page limits the change checks use. */
declare const SEO_CHANGE_LIMITS: {
    readonly titleMin: 30;
    readonly titleMax: 60;
    readonly metaMin: 110;
    readonly metaMax: 160;
    readonly maxRemoval: 0.05;
    readonly maxAvgSentenceWords: 25;
    readonly maxSentenceWords: 40;
};
type SeoCheck = PreflightCheck<SeoPreflightInput>;
type SeoLink = {
    href: string;
    anchor: string;
};
/** Every link in HTML or Markdown content: href and plain anchor text. */
declare function seoContentLinks(content: string): SeoLink[];
/** Every URL the checks need a fetch fact for (canonical target, every link, the redirect target), absolute. */
declare function seoChangeUrlsToFetch(change: SeoChange): string[];
/** H1 elements in HTML or Markdown content. */
declare function countH1(content: string): number;
/** Blocks (paragraphs or lines) of `after` that are not in `before`: what the change adds. */
declare function addedText(before: string, after: string): string;
/** Ported: desk-shell seo.fix-filled and BR seo_fix.content_not_empty. */
declare const seoContentNotEmptyCheck: SeoCheck;
/** Ported: BR seo_fix.content_changed. */
declare const seoContentChangedCheck: SeoCheck;
/** Ported: BR seo_fix.no_large_removal (an SEO change never removes more than 5% of a post). */
declare const seoNoLargeRemovalCheck: SeoCheck;
/** Ported: BR seo_fix.adds_required_link. */
declare const seoRequiredLinkCheck: SeoCheck;
/** Ported: desk-shell seo.fix-dashes. */
declare const seoNoDashesCheck: SeoCheck;
/** Ported: desk-shell seo.fix-placeholder. */
declare const seoNoPlaceholderCheck: SeoCheck;
/** Ported: desk-shell seo.fix-title-length (30 to 60). */
declare const seoTitleLengthCheck: SeoCheck;
/** Ported: desk-shell seo.fix-description-length (110 to 160). */
declare const seoMetaLengthCheck: SeoCheck;
declare const seoTitleUniqueCheck: SeoCheck;
declare const seoCanonicalValidCheck: SeoCheck;
declare const seoH1SingleCheck: SeoCheck;
/** schema.org types the checks know, with the properties each one needs. */
declare const SEO_SCHEMA_REQUIRED_PROPS: Readonly<Record<string, readonly string[]>>;
/** Claims the schema makes that need a source: ratings, review counts, prices and review quotes. */
declare function schemaClaims(schema: unknown): Array<{
    path: string;
    claim: SeoFactClaim;
}>;
declare const seoSchemaValidCheck: SeoCheck;
declare const seoLinksResolveCheck: SeoCheck;
declare const seoNoCannibalizationCheck: SeoCheck;
declare const seoKeywordIntentCheck: SeoCheck;
declare const seoFactsSourcedCheck: SeoCheck;
declare const seoReadabilityCheck: SeoCheck;
declare const seoRenderOkCheck: SeoCheck;
declare const seoIndexableCheck: SeoCheck;
/** Every SEO change check, in run order. Every one is required and uses requireFacts. */
declare const SEO_PREFLIGHT_CHECKS: readonly SeoCheck[];
/** The shared SEO registry (built once). */
declare function seoPreflightRegistry(): PreflightRegistry<SeoPreflightInput>;
/** Facts are required at every stage but draft (approve, apply, post-apply). Required checks fail a skip at every stage anyway. */
declare const seoStageRequiresFacts: (stage: SeoPreflightStage) => stage is "approve" | "apply" | "post-apply";
/** One run of every check for the stage. */
declare function runSeoPreflight(input: SeoPreflightInput, stage: SeoPreflightStage): Promise<PreflightRunResult>;
type SeoCodeRepair = {
    change: SeoChange;
    applied: string[];
};
/**
 * Rung 3: the code repair for the failing checks. Deterministic, no writer: long dashes to commas,
 * placeholders dropped, a title or description cut at a word, extra H1s demoted, unsourced claims'
 * sentences dropped, failing links unlinked (text kept), unsourced schema claims removed. What it
 * cannot repair stays failing and files a system-fix card.
 */
declare function seoCodeRepair(input: SeoPreflightInput, failing: readonly string[]): SeoCodeRepair;
type SeoSystemFixCard = {
    marker: string;
    checkId: string;
    title: string;
    body: string;
};
/**
 * The terminal rung: one system-fix card per check still failing after the 3 automatic fixes. The
 * marker is stable per site and check, so a repeat failure joins its card instead of filing another.
 * The change is held (never written, never handed to a person) and re-plans after the fix ships.
 */
declare function seoSystemFixCards(change: SeoChange, failures: ReadonlyArray<Pick<PreflightFailure, 'checkId' | 'title' | 'reason'>>): SeoSystemFixCard[];
type SeoPreflightOutcome = {
    record: PreflightRecord;
    input: SeoPreflightInput;
    systemFix: SeoSystemFixCard[];
};
/**
 * Preflight one change on its exact version, with the 3-rung ladder. `regenerate` is the caller's
 * writer for rungs 1 and 2 (re-ask with the note, re-ask stricter); rung 3 (repair: 'code') is
 * seoCodeRepair unless the caller's regenerate handles it. Without regenerate it only checks.
 */
declare function preflightSeoChange(opts: {
    input: SeoPreflightInput;
    stage: SeoPreflightStage;
    regenerate?: PreflightRegenerate<SeoPreflightInput>;
    previous?: PreflightRecord | null;
    now?: () => Date;
}): Promise<SeoPreflightOutcome>;
/** Is a preflight record a pass for exactly this change version (every required check measured)? */
declare function seoPreflightPassedFor(record: PreflightRecord | null | undefined, change: SeoChange, stage: SeoPreflightStage): boolean;
/**
 * The content_refresh change for a refresh draft (refresh-plan.ts draftPageRefresh): the searched
 * question as an H2 and its answer appended to the live content. A draft with no kit fact has no
 * answer; its change still goes through preflight and seo.facts-sourced holds it (not measured).
 */
declare function refreshDraftChange(draft: {
    page: string;
    question: string;
    answer: string;
}, live: {
    siteId: string;
    objectType: string;
    objectId: string;
    content: string;
    format?: 'markdown' | 'html';
}): SeoChange;

export { SEO_CHANGE_HASH_VERSION, SEO_CHANGE_KINDS, SEO_CHANGE_LIMITS, SEO_CHANGE_TARGET, SEO_POST_APPLY_TARGET, SEO_PREFLIGHT_CHECKS, SEO_SCHEMA_REQUIRED_PROPS, type SeoChange, type SeoChangeKind, type SeoCodeRepair, type SeoFactClaim, type SeoFetchFact, type SeoKitFacts, type SeoLink, type SeoPageFacts, type SeoPostApplyFacts, type SeoPreflightFacts, type SeoPreflightInput, type SeoPreflightOutcome, type SeoPreflightStage, type SeoSystemFixCard, addedText, countH1, findClaims, introducedClaims, kitApprovedFacts, numberSourced, preflightSeoChange, refreshDraftChange, runSeoPreflight, schemaClaims, seoCanonicalValidCheck, seoChangePayloadHash, seoChangeUrlsToFetch, seoChangeVersionHash, seoCodeRepair, seoContentChangedCheck, seoContentLinks, seoContentNotEmptyCheck, seoFactsSourcedCheck, seoH1SingleCheck, seoIndexableCheck, seoKeywordIntentCheck, seoKitFactsFromGeneration, seoLinksResolveCheck, seoLiveValueHash, seoMetaLengthCheck, seoNoCannibalizationCheck, seoNoDashesCheck, seoNoLargeRemovalCheck, seoNoPlaceholderCheck, seoPreflightPassedFor, seoPreflightRegistry, seoPreflightTarget, seoReadabilityCheck, seoRenderOkCheck, seoRequiredLinkCheck, seoSchemaValidCheck, seoStageRequiresFacts, seoSystemFixCards, seoTitleLengthCheck, seoTitleUniqueCheck, sha256Hex, unsourcedClaims };
