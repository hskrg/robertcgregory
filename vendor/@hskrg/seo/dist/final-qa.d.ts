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
type ModelQaFetch = (url: string, init?: Record<string, unknown>) => Promise<{
    ok: boolean;
    status?: number;
    headers: {
        get(name: string): string | null;
    };
    arrayBuffer(): Promise<ArrayBuffer>;
    json(): Promise<unknown>;
}>;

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
type SeoPreflightStage = 'draft' | 'approve' | 'apply' | 'post-apply';

/**
 * PLAT-1072 (SEO PR6 of PLAT-1062): the SEO Gemini final QA, `seo-final-qa/v1`, @hskrg/seo/final-qa.
 *
 * It runs ONLY after the PR5 preflight (@hskrg/seo/preflight) is all green on the SAME version hash
 * (seoPreflightPassedFor). It judges one SEO change with:
 *   - the field-level diff (before and after),
 *   - BEFORE screenshots of the live URL and AFTER screenshots of the proposed version, at every QA
 *     viewport (1280, 1440, 1920, mobile). The after target depends on the lane: staging = the
 *     staging render, pr = the preview deploy, direct = a preview render of the post HTML in the
 *     site template (seoAfterTarget),
 *   - a SERP snippet mock (title, URL, meta),
 *   - the brand kit, and the page's Search Console queries.
 * QA codes: qa.matches-intent, qa.reads-naturally, qa.no-invented-claims, qa.correct-brand,
 * qa.no-wrong-branding, qa.renders, qa.snippet-fit. The post-apply variant judges
 * qa.live-matches-staged (the live after-screenshots against the approved after-screenshots) and
 * qa.renders on the live page.
 *
 * Nothing here fails open: a missing screenshot, a model error, a timeout, a null or unreadable
 * answer and no key are all status 'error' (qa.model), which blocks. A red or missing preflight is
 * 'not-run' and blocks; the model is never asked. Results carry the version hash they judged, so a
 * new hash (the live content moved, or the after value changed) invalidates them (seoStoredQaFor).
 * Index / sitemap pings get no Gemini step (seoChangeNeedsFinalQa): preflight alone gates them.
 *
 * The model call is the shared @hskrg/preflight model-QA caller (the same tries, timeout, fail-closed
 * parse, version binding and cacheSalt as Social's final QA). Screenshots come through the
 * injectable SeoScreenshotter (a headless browser in production, a fake in tests).
 */

declare const SEO_FINAL_QA_PROMPT_VERSION: "seo-final-qa/v1";
declare const SEO_FINAL_QA_MODEL = "gemini-2.5-flash";
declare const SEO_FINAL_QA_CHECKS: readonly ["qa.matches-intent", "qa.reads-naturally", "qa.no-invented-claims", "qa.correct-brand", "qa.no-wrong-branding", "qa.renders", "qa.snippet-fit"];
declare const SEO_POST_APPLY_QA_CHECKS: readonly ["qa.live-matches-staged", "qa.renders"];
type SeoQaCheck = (typeof SEO_FINAL_QA_CHECKS)[number] | (typeof SEO_POST_APPLY_QA_CHECKS)[number] | 'qa.model' | 'qa.preflight';
type SeoQaVariant = 'pre-apply' | 'post-apply';
type SeoQaViewport = {
    name: string;
    width: number;
    height: number;
    mobile?: boolean;
};
/** Every QA look is at these four sizes: three desktop widths and a phone. */
declare const SEO_QA_VIEWPORTS: readonly SeoQaViewport[];
/** One page screenshot (base64 PNG or JPEG) at one viewport. */
type SeoScreenshot = {
    viewport: string;
    mimeType: 'image/png' | 'image/jpeg';
    base64: string;
};
/** What to shoot: a URL (live, staging, preview deploy) or HTML rendered in the site template. */
type SeoScreenshotTarget = {
    kind: 'url';
    url: string;
} | {
    kind: 'html';
    html: string;
    baseUrl: string;
};
/** The capture interface: a headless browser in production (playwrightSeoScreenshotter), a fake in tests. */
type SeoScreenshotter = {
    capture(target: SeoScreenshotTarget, viewports: readonly SeoQaViewport[]): Promise<SeoScreenshot[]>;
};
/** How a change reaches its site, which decides what the AFTER screenshot is of. */
type SeoQaLane = 'staging' | 'pr' | 'direct';
/**
 * The AFTER target per lane: staging = the staging render of the change, pr = the preview deploy,
 * direct = the post HTML rendered in the site template (the caller's preview render). null when the
 * lane's source is missing (then the after-screenshot is missing and the QA is an error).
 */
declare function seoAfterTarget(lane: SeoQaLane, src: {
    stagingUrl?: string | null;
    previewUrl?: string | null;
    templateHtml?: string | null;
    baseUrl?: string | null;
}): SeoScreenshotTarget | null;
/** The viewports a screenshot set is missing (a shot with no bytes counts as missing). */
declare function missingSeoViewports(shots: readonly SeoScreenshot[] | null | undefined, viewports?: readonly SeoQaViewport[]): string[];
/** Capture a target at every viewport; a throw is an empty set (missing screenshots, never a pass). */
declare function captureSeoScreenshots(shooter: SeoScreenshotter | null | undefined, target: SeoScreenshotTarget | null, viewports?: readonly SeoQaViewport[]): Promise<SeoScreenshot[]>;
/**
 * The production screenshotter: headless Chromium through playwright-core (the gallery-capture
 * pattern, scripts/gallery-capture/capture.mjs; CHROME_PATH for a system Chrome). Loaded only when
 * called. A page that does not load is a throw (missing screenshots, so the QA errors and blocks).
 */
declare function playwrightSeoScreenshotter(o?: {
    executablePath?: string;
    settleMs?: number;
    timeoutMs?: number;
    fullPage?: boolean;
}): SeoScreenshotter;
/** The SERP snippet mock: what Google would show for the page after the change. */
type SeoSerpSnippet = {
    title: string;
    url: string;
    meta: string;
};
/** The snippet after the change: the change's after value replaces the title or meta it edits; the rest is live. */
declare function seoSerpSnippet(change: Pick<SeoChange, 'url' | 'field' | 'after'>, live: {
    title: string;
    meta: string;
}): SeoSerpSnippet;
/** From the brand's Staff brand kit. */
type SeoQaBrand = {
    name: string;
    palette?: readonly string[];
    logo?: string;
    /** Fleet brands whose name must never appear on this brand's page. */
    otherFleetBrands?: readonly string[];
    /** The kit's approved facts (proof and offers): the only facts the copy may state. */
    facts?: readonly string[];
};
type SeoGscQuery = {
    query: string;
    clicks?: number;
    impressions?: number;
    position?: number;
};
/** Kinds that are pings or submits (IndexNow, sitemap): preflight only, never a Gemini step. */
declare const SEO_PING_KINDS: ReadonlySet<string>;
declare function seoChangeNeedsFinalQa(kind: string): boolean;
type SeoFinalQaInput = {
    change: SeoChange;
    /** The PR5 preflight record for this change. QA runs only when it is a pass on this exact version. */
    preflight: PreflightRecord | null | undefined;
    /** The preflight stage the record is for (default 'approve'; the post-apply variant uses 'post-apply'). */
    preflightStage?: SeoPreflightStage;
    lane: SeoQaLane;
    /** BEFORE: the live URL. AFTER: the lane's proposed version (pre-apply) or the live page after the write (post-apply). */
    before: readonly SeoScreenshot[] | null | undefined;
    after: readonly SeoScreenshot[] | null | undefined;
    serp: SeoSerpSnippet;
    brand: SeoQaBrand;
    gscQueries: readonly SeoGscQuery[];
    /** A fresh salt on a rerun after a fix shipped, so a cached verdict is never reused. */
    cacheSalt?: string;
};
type SeoPostApplyQaInput = {
    change: SeoChange;
    /** The post-apply preflight record (render-ok, indexable) on this version. */
    preflight: PreflightRecord | null | undefined;
    /** The after-screenshots the pre-apply QA approved. */
    approvedAfter: readonly SeoScreenshot[] | null | undefined;
    /** The live page after the write. */
    liveAfter: readonly SeoScreenshot[] | null | undefined;
    brand: SeoQaBrand;
    cacheSalt?: string;
};
type SeoQaFailure = {
    check: SeoQaCheck;
    reason: string;
};
type SeoQaResult = {
    /** passed / failed: the model looked. error: the look could not happen (blocks). not-run: preflight is not green on this version (blocks). */
    status: 'passed' | 'failed' | 'error' | 'not-run';
    failures: SeoQaFailure[];
    model: string;
    at: string;
    /** The version hash judged. A result is valid only for this hash. */
    versionHash: string;
    promptVersion: typeof SEO_FINAL_QA_PROMPT_VERSION;
    variant: SeoQaVariant;
};
/** A screenshot set as model media, in viewport order, labelled. */
type SeoQaMedia = {
    label: string;
    mimeType: string;
    data: string;
};
type SeoFinalQaDeps = {
    /** Model calls at most (default 3). The check-only rerun passes 1: a 429 is one call. */
    modelTries?: number;
    /** Default GEMINI_API_KEY. Empty and no `ask`: status 'error' (blocks). */
    apiKey?: string;
    fetchImpl?: ModelQaFetch;
    /** Tests or another model: answer the prompt for the screenshots. */
    ask?(input: {
        prompt: string;
        media: SeoQaMedia[];
    }): Promise<string | null>;
    model?: string;
    timeoutMs?: number;
    now?: () => Date;
    viewports?: readonly SeoQaViewport[];
};
declare function seoFinalQaPrompt(input: SeoFinalQaInput, media: readonly SeoQaMedia[]): string;
declare function seoPostApplyQaPrompt(input: SeoPostApplyQaInput, media: readonly SeoQaMedia[]): string;
/** Strict parse: null when any key is missing or not a boolean (an unreadable answer, a qa.model error). */
declare function parseSeoFinalQaAnswer(text: unknown, variant?: SeoQaVariant): SeoQaFailure[] | null;
/** Test seam: forget cached verdicts. */
declare function clearSeoFinalQaCache(): void;
/**
 * The pre-apply SEO final QA on one change. Never throws. Order: ping kinds are not for Gemini
 * ('not-run', and the gate passes them on preflight alone); a preflight that is not a pass on this
 * exact version is 'not-run' (the model is never asked); a missing screenshot or brand is 'error';
 * a wrong-brand name in the copy is a deterministic fail; then the model.
 */
declare function runSeoFinalQa(input: SeoFinalQaInput, deps?: SeoFinalQaDeps): Promise<SeoQaResult>;
/** The post-apply variant: qa.live-matches-staged (live after vs approved after) and qa.renders on the live page. */
declare function runSeoPostApplyQa(input: SeoPostApplyQaInput, deps?: SeoFinalQaDeps): Promise<SeoQaResult>;
/**
 * Fail closed on a stored or returned QA result: only a well-formed result bound to a version hash
 * is read as one (the shared coerceModelQaResult rule); anything else is a qa.model error.
 */
declare function coerceSeoQaResult(r: unknown, versionHash: string, variant?: SeoQaVariant): SeoQaResult;
/** The stored QA result for THIS version of the change, or null: a result for another hash (or prompt version) is invalid. */
declare function seoStoredQaFor(stored: unknown, change: SeoChange, variant?: SeoQaVariant): SeoQaResult | null;
/** The gate: may this change version go on? Pings: preflight alone. Everything else: a stored QA pass on this exact hash. */
declare function seoQaPassedFor(stored: unknown, change: SeoChange, variant?: SeoQaVariant): boolean;
/** One line for the stored result detail and the card. */
declare function seoFinalQaDetail(r: Pick<SeoQaResult, 'status' | 'failures'>): string;
type SeoQaFalsePositiveCard = {
    marker: string;
    qaCode: string;
    title: string;
    body: string;
};
/**
 * A Gemini fail on a change that was 100% green on preflight is a preflight false positive: one card
 * per failing QA code (qa.model never files one), marker stable per site and QA code.
 */
declare function seoQaFalsePositiveCards(r: SeoQaResult, change: SeoChange, o: {
    brandLabel: string;
    preflightPassed: readonly string[];
    filed?: Record<string, unknown> | null;
}): SeoQaFalsePositiveCard[];

/**
 * PLAT-1072 (SEO PR6): the CHECK-ONLY rerun on stored SEO changes, by explicit change id, at any
 * status. It mirrors Social's check-only rerun (@hskrg/social/server check-only-rerun.ts, PLAT-876):
 *
 *   1. Read the change (any status) and its STORED facts through the brand's adapter. No planner,
 *      no writer, no fix: a fact the adapter cannot give stays "not measured" and fails closed.
 *   2. The PR5 preflight with no ladder (no regenerate). Save the record for the exact version.
 *   3. Only on a 100% preflight pass: the before / after screenshots, then the SEO Gemini final QA
 *      (seo-final-qa/v1) on that exact version with the caller's fresh cacheSalt and ONE model call
 *      (modelTries 1). Save the QA result bound to the version hash.
 *   4. A fail files ONE card (a preflight fail: the system-fix card; a Gemini fail: the false-positive
 *      card for its QA codes).
 *
 * It NEVER approves, applies, writes to a site, changes the status or the change itself. The adapter
 * (SeoCheckOnlyRerunIo) is the only thing that writes and it is only given result writes. A vendor
 * error (Gemini 401 / 403 / 429 / 5xx, a timeout, a null answer) stops the batch: later ids make no
 * call and no write (runSeoCheckOnlyRerunBatch, `stoppedAfter`).
 *
 * Brands supply their adapter (BR's seo_changes table, PLAT-1070; the others as they land).
 */

/** Hard cap of changes per call (the ops route refuses more with 400). */
declare const SEO_CHECK_ONLY_RERUN_MAX_IDS = 10;
/** Stop on the first vendor error, no retry loops: ONE model call per change. */
declare const SEO_CHECK_ONLY_QA_DEPS: Pick<SeoFinalQaDeps, 'modelTries'>;
/** A stored change as the rerun reads it. */
type SeoCheckOnlyRerunRow = {
    id: string;
    status: string;
    brandLabel: string;
    change: SeoChange;
    /** The stored facts for preflight (crawl, fetches, GSC, kit). Missing = not measured. */
    facts: SeoPreflightFacts;
    /** The preflight stage to check at (default 'approve'). */
    stage?: SeoPreflightStage;
    lane: SeoQaLane;
    brand: SeoQaBrand;
    gscQueries: readonly SeoGscQuery[];
    serp: SeoSerpSnippet;
    /** BEFORE: the live URL. AFTER: the lane's target (seoAfterTarget). null = missing screenshot (error). */
    targets: {
        before: SeoScreenshotTarget | null;
        after: SeoScreenshotTarget | null;
    };
    /** QA codes already filed for this change (QA code -> version hash). */
    filed?: Record<string, unknown> | null;
};
type SeoCheckOnlyCard = 'filed' | 'already-filed' | 'none' | 'failed';
type SeoCheckOnlyCardInput = {
    marker: string;
    title: string;
    body: string;
    stage: 'preflight' | 'gemini';
    checks: string[];
    versionHash: string;
};
/** The result writes the rerun may make. There is deliberately no status, approval, apply, content or site write here. */
type SeoCheckOnlyRerunIo = {
    load(id: string): Promise<SeoCheckOnlyRerunRow | null>;
    savePreflight(row: SeoCheckOnlyRerunRow, record: PreflightRecord, versionHash: string): Promise<void>;
    /** Store the QA result for its version hash (result.versionHash). */
    saveQa(row: SeoCheckOnlyRerunRow, result: SeoQaResult): Promise<void>;
    /** ONE card for this fail (the brand's own filer; it dedupes on the marker). */
    fileCard(row: SeoCheckOnlyRerunRow, card: SeoCheckOnlyCardInput): Promise<SeoCheckOnlyCard>;
    /** The screenshot capture (headless browser in production, a fake in tests). */
    screenshotter: SeoScreenshotter | null;
    /** The SEO final QA (default runSeoFinalQa with `deps`: one model call, no retry). */
    finalQa?(input: SeoFinalQaInput, deps: Pick<SeoFinalQaDeps, 'modelTries'>): Promise<SeoQaResult | null | undefined>;
};
type SeoCheckOnlyRerunOutcome = {
    id: string;
    found: boolean;
    /** The change's status as read (never changed by the rerun). */
    status?: string;
    preflight: 'passed' | 'failed' | 'not-found' | 'not-run';
    preflightFailing: string[];
    gemini: 'passed' | 'failed' | 'error' | 'not-run';
    geminiFailures: Array<{
        check: string;
        reason: string;
    }>;
    geminiModel?: string;
    /** First 12 characters of the version hash judged. */
    version?: string;
    card: SeoCheckOnlyCard;
    /** A vendor (Gemini) error on this change: the batch stops here. */
    vendorError?: boolean;
    /** Not run: the batch stopped at an earlier vendor error ('vendor error on <id>'). */
    stopped?: string;
    error?: string;
};
/** The ops route body: { ids: string[] (1..10, unique change ids), cacheSalt: string }. */
declare function parseSeoCheckOnlyRerunBody(body: unknown): {
    ok: true;
    ids: string[];
    cacheSalt: string;
} | {
    ok: false;
    error: string;
};
/** Run the check-only rerun on one change. Throws only when the adapter itself throws. */
declare function runSeoCheckOnlyRerun(io: SeoCheckOnlyRerunIo, id: string, o: {
    cacheSalt: string;
}): Promise<SeoCheckOnlyRerunOutcome>;
/**
 * The check-only rerun over a batch, one change at a time, STOPPING at the first vendor error (any
 * Gemini error: HTTP 401 / 403 / 429 / 5xx, a timeout, a throw, a null answer) or a run that threw.
 * Every later change makes no call and no write and reports not-run with `stopped`. A preflight fail
 * or a Gemini 'failed' verdict does not stop the batch.
 */
declare function runSeoCheckOnlyRerunBatch(ids: readonly string[], run: (id: string) => Promise<SeoCheckOnlyRerunOutcome>, o?: {
    onThrow?: (id: string, err: unknown) => void;
}): Promise<{
    results: SeoCheckOnlyRerunOutcome[];
    stoppedAfter?: string;
}>;
/**
 * The route core, HTTP-free (every app wraps it with its own board-admin-key check): parse the body,
 * run the batch on the brand's adapter. 400 on a bad body (more than 10 ids, no cacheSalt).
 */
declare function handleSeoCheckOnlyRerun(body: unknown, io: SeoCheckOnlyRerunIo, o?: {
    onThrow?: (id: string, err: unknown) => void;
}): Promise<{
    status: number;
    body: Record<string, unknown>;
}>;

declare const SEO_PROPOSE_PROMPT_VERSION: "seo-propose/v1";
declare const SEO_PROPOSE_MODEL = "gemini-2.5-flash";
declare const SEO_PROPOSE_FIELDS: readonly ["title", "meta_description", "h1"];
type SeoProposeField = (typeof SEO_PROPOSE_FIELDS)[number];
declare const isSeoProposeField: (v: unknown) => v is SeoProposeField;
/** An H1 longer than this is not a heading. */
declare const SEO_PROPOSE_H1_MAX = 70;
type SeoProposeInput = {
    field: SeoProposeField;
    url: string;
    /** The crawl issue the ticket is for (title_too_long, meta_description_missing, ...), for the prompt. */
    issueId?: string;
    /** The value the page renders for the field now ('' when it has none). */
    currentValue: string;
    /** The page itself: only these words may be used. */
    page: {
        title: string;
        h1?: string;
        metaDescription?: string;
        excerpt?: string;
        body: string;
    };
    /** The page's own top Search Console query (measured). Null: not proposed (nothing to target). */
    primaryQuery: string | null;
    /** The brand name (a title may end " | <name>") and the brand kit's approved facts (proof and offers). */
    brand: {
        name: string;
        facts?: readonly string[];
    };
    /** The site's other page titles (a title must not repeat one). */
    otherTitles?: readonly string[];
};
type SeoProposal = {
    ok: true;
    field: SeoProposeField;
    value: string;
    query: string;
    model: string;
    promptVersion: typeof SEO_PROPOSE_PROMPT_VERSION;
    at: string;
} | {
    ok: false;
    field: SeoProposeField;
    stage: 'input' | 'model' | 'checks';
    reason: string;
    draft?: string;
    model: string;
    promptVersion: typeof SEO_PROPOSE_PROMPT_VERSION;
    at: string;
};
/** The exact prompt (versioned): the page, the query, the limits, the facts rule, and the JSON answer shape. */
declare function seoProposePrompt(input: SeoProposeInput): string;
/** Every reason a draft is not writable for the field (empty = held to the limits). Pure; the caller's facts. */
declare function seoProposalProblems(input: Pick<SeoProposeInput, 'field' | 'url' | 'currentValue' | 'brand' | 'otherTitles'>, draft: string): string[];
/** The model's {"value": "..."}; null for anything else (asked again within the one-try budget: never). */
declare function parseSeoProposeAnswer(text: unknown): string | null;
/**
 * Draft one page field. Never throws. Refusals: no query or no page text (input, no model call); the model could not
 * answer (model: one call, no retry); the draft broke a limit or the facts rule (checks).
 */
declare function proposeSeoValue(input: SeoProposeInput, deps?: SeoFinalQaDeps): Promise<SeoProposal>;
/** ONE card for a refused proposal (stable marker per site, ticket and field, so a repeat joins it). */
declare function seoProposalCard(p: Extract<SeoProposal, {
    ok: false;
}>, ctx: {
    siteId: string;
    ticketId: string;
    url: string;
}): {
    marker: string;
    title: string;
    body: string;
};

export { SEO_CHECK_ONLY_QA_DEPS, SEO_CHECK_ONLY_RERUN_MAX_IDS, SEO_FINAL_QA_CHECKS, SEO_FINAL_QA_MODEL, SEO_FINAL_QA_PROMPT_VERSION, SEO_PING_KINDS, SEO_POST_APPLY_QA_CHECKS, SEO_PROPOSE_FIELDS, SEO_PROPOSE_H1_MAX, SEO_PROPOSE_MODEL, SEO_PROPOSE_PROMPT_VERSION, SEO_QA_VIEWPORTS, type SeoCheckOnlyCard, type SeoCheckOnlyCardInput, type SeoCheckOnlyRerunIo, type SeoCheckOnlyRerunOutcome, type SeoCheckOnlyRerunRow, type SeoFinalQaDeps, type SeoFinalQaInput, type SeoGscQuery, type SeoPostApplyQaInput, type SeoProposal, type SeoProposeField, type SeoProposeInput, type SeoQaBrand, type SeoQaCheck, type SeoQaFailure, type SeoQaFalsePositiveCard, type SeoQaLane, type SeoQaMedia, type SeoQaResult, type SeoQaVariant, type SeoQaViewport, type SeoScreenshot, type SeoScreenshotTarget, type SeoScreenshotter, type SeoSerpSnippet, captureSeoScreenshots, clearSeoFinalQaCache, coerceSeoQaResult, handleSeoCheckOnlyRerun, isSeoProposeField, missingSeoViewports, parseSeoCheckOnlyRerunBody, parseSeoFinalQaAnswer, parseSeoProposeAnswer, playwrightSeoScreenshotter, proposeSeoValue, runSeoCheckOnlyRerun, runSeoCheckOnlyRerunBatch, runSeoFinalQa, runSeoPostApplyQa, seoAfterTarget, seoChangeNeedsFinalQa, seoFinalQaDetail, seoFinalQaPrompt, seoPostApplyQaPrompt, seoProposalCard, seoProposalProblems, seoProposePrompt, seoQaFalsePositiveCards, seoQaPassedFor, seoSerpSnippet, seoStoredQaFor };
