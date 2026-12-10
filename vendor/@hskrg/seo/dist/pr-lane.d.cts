/**
 * PLAT-1075 (SEO PR9 of PLAT-1062): the shared SEO change states, one list for every brand's
 * seo_changes table (BR's PLAT-1070 table is the reference).
 *
 * Direct and staging lanes: proposed -> approved -> applying -> applied -> verified (-> undone).
 * PR lane (Next.js sites, PLAT-1075): approved -> pr_open (PR URL and head sha stored) -> merged (the
 * merge commit sha stored; Claude QA, then Gemini PR QA, then a merge the bot never makes) -> deployed
 * (the site's deploy succeeded for the merge commit) -> verified (a live re-fetch shows the change).
 * A verify that still fails at +6h opens a revert PR, files one card and ends in failed; once that revert PR merges the
 * row is undone.
 */
declare const SEO_CHANGE_STATES: readonly ["proposed", "approved", "applying", "applied", "verified", "undone", "stale", "failed", "preflight_failed", "dismissed", "pr_open", "merged", "deployed"];
type SeoChangeState = (typeof SEO_CHANGE_STATES)[number];
/** The states only the PR lane uses (added to BR's check constraint by plat-1075-seo-changes-pr-lane.sql). */
declare const SEO_PR_LANE_STATES: readonly ["pr_open", "merged", "deployed"];
declare const isSeoChangeState: (s: unknown) => s is SeoChangeState;
/** Every move the PR lane makes (from -> to). Anything else is refused. */
declare const SEO_PR_LANE_TRANSITIONS: Readonly<Record<string, readonly SeoChangeState[]>>;
declare function seoPrLaneMayMove(from: string, to: SeoChangeState): boolean;
/** The BR migration file that widens the state check and adds the PR lane columns. */
declare const SEO_PR_LANE_MIGRATION_FILE = "web/migrations/plat-1075-seo-changes-pr-lane.sql";
/**
 * The migration SQL for a brand's seo_changes table (default BR's): the state check constraint is
 * replaced with one that allows every SEO_CHANGE_STATES value, and the PR lane columns are added.
 * Idempotent and additive (no row changes). Never run by the app.
 */
declare function seoChangesPrLaneMigrationSql(table?: string): string;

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
type ModelQaFetch = (url: string, init?: Record<string, unknown>) => Promise<{
    ok: boolean;
    status?: number;
    headers: {
        get(name: string): string | null;
    };
    arrayBuffer(): Promise<ArrayBuffer>;
    json(): Promise<unknown>;
}>;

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

/**
 * PLAT-1075 (SEO PR9 of PLAT-1062): the PR lane's file edits. An approved SeoChange on a site whose
 * pages live in one of our repos (lane 'pr') becomes ONE concrete, minimal text edit:
 *
 * - meta / canonical on a Next.js page: the string literal in the page's metadata export
 *   (`export const metadata = { title: '...' }` or `pageMetadata({ title: '...' })`), nested paths
 *   such as alternates.canonical included.
 * - a posts.json entry (BR's blog): one field of the post with that slug.
 * - JSON-LD: a JSON file the page renders as its ld+json script.
 * - a 301 redirect: one line in next.config's redirects() array, or one entry in a redirects JSON file
 *   (the brand's middleware reads it).
 * - code_change: an exact find/replace in one allowed file.
 *
 * Where each URL's value lives is the site's edit map (SeoPrEditMap). The edit applies cleanly only
 * when the file at the PR base still holds the value the change was planned on; otherwise nothing is
 * written (fail closed). Pure text: no fs, no network.
 */

/** Change fields the PR lane writes. */
type SeoPrField = 'title' | 'meta_description' | 'canonical';
/** A Next.js page's metadata export. */
type SeoPrMetadataTarget = {
    type: 'next-metadata';
    /** Repo-relative path, e.g. 'web/app/pricing/page.tsx'. */
    file: string;
    /** The exported const (default 'metadata'). Its value is an object literal or a call whose first argument is one. */
    exportName?: string;
    /** Property path per field (defaults: title, description, alternates.canonical). */
    props?: Partial<Record<SeoPrField, string>>;
    /** The rendered title is this template with %s replaced (e.g. '%s | Business Rocket'). Unset: the literal is the title. */
    titleTemplate?: string;
    /**
     * PLAT-1098: the metadata is RETURNED from `export async function generateMetadata()` (fnName) as a call
     * `call({ ... })` (e.g. cfjcPageMetadata({ title, description, path, siteUrl }) or businessLeadMetadata('/x', { cfjc: {
     * title, description } })). The first object literal among the call's arguments is the object `props` paths read.
     * The call must appear exactly once in the function body, and the edited property must be a plain string literal.
     * Set: exportName is ignored.
     */
    generateMetadata?: {
        call: string;
        fnName?: string;
    };
};
/** A JSON-LD file the page renders as its ld+json script. */
type SeoPrJsonLdTarget = {
    type: 'jsonld-file';
    file: string;
};
/** A posts.json blog store: one object per post in `listKey`, found by `slugKey`. */
type SeoPrPostsJson = {
    file: string;
    /** URL path prefix of a post (e.g. '/blog/'); the rest of the path is the slug. */
    urlPrefix: string;
    listKey?: string;
    slugKey?: string;
    /** The post field per change field (defaults: title -> metaTitle, meta_description -> metaDescription, canonical -> canonical). */
    fields?: Partial<Record<SeoPrField | 'schema', string>>;
    titleTemplate?: string;
};
/** Where the bot's 301s go. */
type SeoPrRedirectsTarget = 
/** One line inserted at the top of the array `redirects()` returns in next.config. */
{
    type: 'next-config-redirects';
    file: string; /** Add `has: [{ type: 'host', value }]` (a multi-host app). */
    host?: string;
}
/** A JSON array of { source, destination, statusCode } the brand's middleware reads. */
 | {
    type: 'redirects-json';
    file: string;
}
/** PLAT-1075: one entry at the top of the `redirects` array of a vercel.json (a static site on Vercel). */
 | {
    type: 'vercel-json-redirects';
    file: string;
};
/**
 * PLAT-1075: a static HTML page (e.g. AuraFlux's marketing/pages/*.html): its one <title>, <meta name="description">,
 * <link rel="canonical"> and <h1> are edited in place. Each must appear exactly once (a missing canonical is
 * inserted before </head>; a missing title, description or H1 is refused).
 */
type SeoPrStaticHtmlTarget = {
    type: 'static-html-head';
    file: string;
};
type SeoPrEditMap = {
    siteId: string;
    /** 'owner/name' on GitHub. */
    repo: string;
    /** The PR base branch (default 'main'). */
    baseBranch?: string;
    /** The site's live origin, e.g. 'https://robertcgregory.com'. */
    origin: string;
    /** The GitHub deployment environment whose success marks a merge deployed (default 'Production'). */
    deployEnvironment?: string;
    /** Pages by URL path ('/', '/pricing'). */
    pages?: Readonly<Record<string, {
        metadata?: SeoPrMetadataTarget;
        jsonLd?: SeoPrJsonLdTarget;
        html?: SeoPrStaticHtmlTarget;
    }>>;
    postsJson?: SeoPrPostsJson;
    redirects?: SeoPrRedirectsTarget;
    /**
     * The commit status contexts that must each be success at a PR head before the lane merges its own PR (e.g.
     * "Vercel – pavilion-op"); other statuses are ignored. Empty or unset: the combined commit status must be success.
     */
    requiredStatuses?: readonly string[];
    /** Repo path prefixes a code_change may edit. Empty or unset: code_change is refused. */
    codeChangePaths?: readonly string[];
};
/** One file as the edit leaves it. `before` is the file at the base; `after` what the PR writes. */
type SeoPrFileEdit = {
    path: string;
    before: string;
    after: string;
};
type SeoPrEditPlan = {
    ok: true;
    edits: SeoPrFileEdit[];
    summary: string; /** The redirect entries already in the file (chain check). */
    existingRedirects?: Array<{
        source: string;
        destination: string;
    }>;
} | {
    ok: false;
    reason: string;
    existingRedirects?: Array<{
        source: string;
        destination: string;
    }>;
};
/** Reads a repo file at the base ref (null = not in the repo). */
type SeoPrFileReader = (path: string) => Promise<string | null>;
/** The URL path of a change URL on the site (no query, no hash, no trailing slash except '/'). */
declare function seoPrPath(url: string, origin?: string): string | null;
/** The change field as a PR-lane field (title, meta_description, canonical) or null. */
declare function seoPrField(change: Pick<SeoChange, 'kind' | 'field'>): SeoPrField | null;
/** JSON with object keys sorted (order-free equality). */
declare function seoCanonJson(v: unknown): string;
type EditOpts = {
    revert?: boolean;
};
/** The literal { source, destination } pairs in a redirects text (spreads and computed entries are not seen). */
declare function seoLiteralRedirects(src: string): Array<{
    source: string;
    destination: string;
}>;
/**
 * The file edit for one change on a PR-lane site, read against the base. `revert` builds the edit that
 * puts the change back (after -> before; the redirect line removed) against the current base.
 */
declare function planSeoPrEdit(change: SeoChange, map: SeoPrEditMap, read: SeoPrFileReader, o?: EditOpts): Promise<SeoPrEditPlan>;
/** Problems with an edit map (empty = usable). */
declare function seoPrEditMapProblems(map: SeoPrEditMap): string[];

/**
 * PLAT-1075 (SEO PR9 of PLAT-1062): the GitHub client the PR lane opens PRs through. Injectable: tests
 * pass a fake; production uses seoGithubRestClient on the GitHub REST API with a token from Doppler
 * (SEO_PR_GITHUB_TOKEN, a fine-grained token or GitHub App installation token with contents: write and
 * pull_requests: write on the brand repos; the same pattern as @hskrg/gallery's GALLERY_DISPATCH_TOKEN).
 * The token is passed in and never returned, logged or put in an error.
 *
 * There is deliberately NO merge here. The bot opens a PR; Claude QA, then Gemini PR QA, then a merge
 * by the existing flow. The lane only reads a PR's state afterwards.
 *
 * Stop on the first vendor error: a 401, 403 or 429 throws SeoGithubStopError and the runner stops the
 * whole tick (no retry loop).
 */
declare const SEO_PR_GITHUB_TOKEN_ENV = "SEO_PR_GITHUB_TOKEN";
type SeoGithubPull = {
    number: number;
    url: string;
    state: 'open' | 'closed';
    merged: boolean;
    /** The merge commit on the base (set once merged). */
    mergeSha: string | null;
    headSha: string;
    headBranch: string;
    /** The PR body (the lane's marker lives here). */
    body?: string | null;
    /** The base commit the PR is against. */
    baseSha?: string | null;
};
/** The deploy of a commit, as the site's deployment provider reports it to GitHub. */
type SeoGithubDeployState = 'success' | 'pending' | 'failure' | 'none';
type SeoGithubClient = {
    /** The sha a branch points at (null: no branch). */
    branchSha(repo: string, branch: string): Promise<string | null>;
    /** A file's text at a ref (null: not there). */
    readFile(repo: string, path: string, ref: string): Promise<string | null>;
    createBranch(repo: string, branch: string, fromSha: string): Promise<void>;
    /** Write one file on a branch (one commit); returns the new head sha. */
    writeFile(repo: string, o: {
        branch: string;
        path: string;
        content: string;
        message: string;
    }): Promise<string>;
    openPullRequest(repo: string, o: {
        title: string;
        head: string;
        base: string;
        body: string;
    }): Promise<SeoGithubPull>;
    /** The PR whose head is this branch, any state (null: none). */
    findPullRequest(repo: string, headBranch: string): Promise<SeoGithubPull | null>;
    getPullRequest(repo: string, number: number): Promise<SeoGithubPull>;
    /** The latest deployment status for the sha in the environment. */
    deployState(repo: string, sha: string, environment: string): Promise<SeoGithubDeployState>;
};
/** A 401, 403 or 429 from GitHub: stop every call this tick and report. */
declare class SeoGithubStopError extends Error {
    readonly status: number;
    readonly vendorStop = true;
    constructor(status: number, where: string);
}
declare const isSeoGithubStopError: (e: unknown) => e is SeoGithubStopError;
type Fetch$1 = (url: string, init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
}) => Promise<{
    status: number;
    ok: boolean;
    json(): Promise<unknown>;
}>;
/**
 * The production client on the GitHub REST API. `token` comes from the server env (SEO_PR_GITHUB_TOKEN
 * in Doppler); `fetch` is injectable for tests.
 */
declare function seoGithubRestClient(o: {
    token: string;
    fetch?: Fetch$1;
    apiBase?: string;
}): SeoGithubClient;
/** The production client from the server env, or null when the token is not set (the lane then opens nothing). */
declare function seoGithubClientFromEnv(env: Record<string, string | undefined>, o?: {
    fetch?: Fetch$1;
}): SeoGithubClient | null;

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
declare const SEO_FINAL_QA_CHECKS: readonly ["qa.matches-intent", "qa.reads-naturally", "qa.no-invented-claims", "qa.correct-brand", "qa.no-wrong-branding", "qa.renders", "qa.snippet-fit"];
declare const SEO_POST_APPLY_QA_CHECKS: readonly ["qa.live-matches-staged", "qa.renders"];
type SeoQaCheck = (typeof SEO_FINAL_QA_CHECKS)[number] | (typeof SEO_POST_APPLY_QA_CHECKS)[number] | 'qa.model' | 'qa.preflight';
type SeoQaVariant = 'pre-apply' | 'post-apply';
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

/**
 * PLAT-1075 (SEO PR9 of PLAT-1062): automatic merge of the SEO lane's OWN pull requests. No human step, and only
 * for a PR the lane itself opened. The bot never merges anything else.
 *
 * A PR is merged only when ALL of these hold, at the PR's current head commit:
 * 1. It is the lane's PR for this row: its head branch is the row's seo-bot/ branch (seoPrBranch), its body carries
 *    the row's marker `<!-- seo-change id=<id> version=<hash> -->`, its number is the row's PR number, and the row is
 *    pr_open on that exact version hash (approval, preflight and Gemini final QA bound to it).
 * 2. Nobody else changed it: the head is the commit the bot pushed (row.pr.headSha), and every changed file at the
 *    head equals the edit planned on the PR base (planSeoPrEdit), with no other file in the diff.
 * 3. Its checks are green at the head (GET /commits/{sha}/status): every context in the edit map's requiredStatuses is
 *    success (other contexts ignored, e.g. a stray Vercel project that always fails); with none named, the combined
 *    state is success and at least one status reported (no statuses = not green). The check-runs API is never called:
 *    fine-grained tokens have no Checks permission.
 * 4. Gemini PR QA passed AT THE HEAD (seoGeminiPrQa: the PR diff against the approved change). The verdict is posted
 *    on the PR as a comment carrying `<!-- seo-pr-qa head=<sha> verdict=PASS|FAIL -->`, which is also the record a later
 *    run reads (one Gemini call per head; a FAIL files one card and is never asked again at that head). Only a comment
 *    authored by the token's own login (GET /user) is read: anyone else's verdict comment is ignored.
 * 5. Site writes are live (seoSiteWriteGate: a merge deploys).
 * Then: PUT /pulls/{n}/merge with sha = the head (the API's match-head-commit), squash. A head that moved in between
 * makes GitHub refuse the merge (409): nothing is merged.
 *
 * The merge call lives only on SeoGithubMerger, which only autoMergeSeoBotPr calls; the lane's SeoGithubClient still
 * has no merge. A GitHub 401 / 403 / 429 throws SeoGithubStopError (the tick stops); a Gemini error stops asking.
 */

declare const SEO_BOT_BRANCH_PREFIX = "seo-bot/";
declare const SEO_PR_QA_PROMPT_VERSION: "seo-pr-qa/v1";
/** The marker the lane writes in its PR body (pr-lane.ts seoPrBody). */
declare const seoPrBodyMarker: (id: string, versionHash: string) => string;
/** The marker the lane writes in its revert PR body. */
declare const seoRevertPrBodyMarker: (id: string, versionHash: string) => string;
/** The marker on the Gemini PR QA comment. */
declare const seoPrQaMarker: (headSha: string, verdict: "PASS" | "FAIL") => string;
type SeoChecksState = 'success' | 'pending' | 'failure' | 'none';
/** The few extra GitHub calls the merge needs. Only autoMergeSeoBotPr calls mergePullRequest. */
type SeoGithubMerger = {
    /** Paths changed by the PR. */
    pullFiles(repo: string, number: number): Promise<string[]>;
    /**
     * The commit statuses at a commit (never the check-runs API). `required` set: each named context must be success
     * (others ignored; a named context not reported yet is pending). Empty: the combined state.
     */
    checksAt(repo: string, sha: string, required?: readonly string[]): Promise<SeoChecksState>;
    /** The PR's issue comments with their author logins. */
    comments(repo: string, number: number): Promise<Array<{
        author: string;
        body: string;
    }>>;
    /** The login of the token the lane posts with (GET /user, once per merger). Only its comments are trusted. */
    selfLogin(): Promise<string>;
    comment(repo: string, number: number, body: string): Promise<void>;
    /** Squash-merge only if the head is still `sha` (GitHub refuses with 409 otherwise). */
    mergePullRequest(repo: string, number: number, o: {
        sha: string;
        title: string;
    }): Promise<{
        merged: boolean;
        sha: string | null;
        message: string;
    }>;
};
type SeoPrQaInput = {
    repo: string;
    number: number;
    headSha: string;
    change: SeoChange;
    versionHash: string;
    files: SeoPrFileEdit[];
    storedQa: unknown;
};
type SeoPrQaResult = {
    status: 'passed' | 'failed' | 'error';
    headSha: string;
    model: string;
    at: string;
    summary: string;
    mustFix: string[];
};
type SeoPrQa = (input: SeoPrQaInput) => Promise<SeoPrQaResult>;
declare function seoPrQaPrompt(input: SeoPrQaInput): string;
declare function parseSeoPrQaAnswer(text: string): {
    verdict: 'PASS' | 'FAIL';
    summary: string;
    mustFix: string[];
} | null;
/** The production PR QA: one Gemini call (no retry: the first vendor error is an error result). */
declare function seoGeminiPrQa(deps?: {
    apiKey?: string;
    model?: string;
    fetchImpl?: ModelQaFetch;
    timeoutMs?: number;
    now?: () => Date;
}): SeoPrQa;
type Fetch = (url: string, init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
}) => Promise<{
    status: number;
    ok: boolean;
    json(): Promise<unknown>;
}>;
/** The REST merger, on the same token as the lane's client (SEO_PR_GITHUB_TOKEN). */
declare function seoGithubRestMerger(o: {
    token: string;
    fetch?: Fetch;
    apiBase?: string;
}): SeoGithubMerger;
declare function seoGithubMergerFromEnv(env: Record<string, string | undefined>, o?: {
    fetch?: Fetch;
}): SeoGithubMerger | null;
type SeoAutoMergeRow = {
    id: string;
    state: string;
    change: SeoChange;
    qaResult: unknown;
    pr?: {
        number: number;
        branch: string;
        headSha: string;
        baseSha: string;
    } | null;
    revertPrUrl?: string | null;
};
type SeoAutoMergeOutcome = {
    action: 'merged';
    mergeSha: string;
    qa: SeoPrQaResult;
} | {
    action: 'waiting';
    reason: string;
} | {
    action: 'refused';
    reason: string;
    card?: {
        marker: string;
        title: string;
        body: string;
    };
};
/**
 * Is this the lane's own PR, unchanged since the bot pushed it? Returns the planned edits (the exact files the PR
 * must contain) or why not. Never merges.
 * - change PR: the row is pr_open, the head is the commit the bot pushed (row.pr.headSha), and the files at the head
 *   equal the edit planned on row.pr.baseSha.
 * - revert PR: the row is failed with this PR as its revertPrUrl, and the files at the head equal the revert edit
 *   planned on the PR's own base commit (no other file, no other content).
 */
declare function seoBotPrIsOwnAndExact(row: SeoAutoMergeRow, pull: SeoGithubPull & {
    body?: string | null;
}, map: SeoPrEditMap, gh: SeoGithubClient, merger: SeoGithubMerger, expectedBranch: string, kind?: 'change' | 'revert'): Promise<{
    ok: true;
    edits: SeoPrFileEdit[];
} | {
    ok: false;
    reason: string;
}>;
/** The PR number of a github.com/<repo>/pull/<n> URL on this repo, or null. */
declare function seoPrNumberOfUrl(url: string | null | undefined, repo: string): number | null;
/**
 * Merge the lane's own PR when it is exact, green and Gemini-PR-QA'd at its head. Called by the lane for pr_open rows
 * only. Every refusal leaves the PR untouched.
 */
declare function autoMergeSeoBotPr(o: {
    row: SeoAutoMergeRow;
    pull: SeoGithubPull & {
        body?: string | null;
    };
    map: SeoPrEditMap;
    gh: SeoGithubClient;
    merger: SeoGithubMerger;
    prQa: SeoPrQa;
    expectedBranch: string;
    /** 'revert': the lane's own revert PR for a failed change (the same guards; a revert is an undo). */
    kind?: 'change' | 'revert';
    env?: Record<string, string | undefined> | null;
    log?: (line: string) => void;
}): Promise<SeoAutoMergeOutcome>;

/**
 * PLAT-1075 (SEO PR9 of PLAT-1062): the SEO PR lane. Sites whose pages live in our repos (CFJC, RCG,
 * Pavilion's Next site, AuraFlux marketing, BR's posts.json and site pages) take SEO changes as a bot PR.
 *
 *   approved --(exact-hash approval, apply preflight + Gemini QA on that hash, PR-lane preflight)--> pr_open
 *   pr_open  --(merged: by the lane itself when the PR is exactly its own edit, checks are green and Gemini PR QA passed
 *              at the head (pr-lane-merge.ts, sha-pinned); else by the existing flow)--> merged
 *   merged   --(the site's deploy succeeded for the merge commit)--> deployed
 *   deployed --(a live re-fetch shows the new title / meta / canonical / schema / 301)--> verified
 *   deployed --(still not live at +10m, +1h and +6h)--> failed, with a revert PR and ONE card
 *
 * SeoGithubClient has no merge call. The only merge is autoMergeSeoBotPr (pr-lane-merge.ts) on the lane's OWN PR, through
 * the separate SeoGithubMerger; the bot never merges anything else.
 *
 * PR-lane preflight (on top of the shared apply-stage preflight and Gemini QA, both required on the
 * exact version hash):
 * - seo.redirect-valid: the target answers 200 itself, no chain (the target is not itself redirected
 *   and no existing redirect points at the old URL), no loop, and the old URL is not in the sitemap.
 * - seo.edit-applies: the edit applies cleanly to the file at the PR base (the file still holds the
 *   value the change was planned on).
 *
 * Fail closed: production off (SEO_PRODUCTION_ENABLED) runs nothing; site writes paused
 * (SEO_SITE_WRITES_PAUSED) opens no PR (a revert PR is an undo and is allowed). The first GitHub 401,
 * 403 or 429 stops the tick.
 */

type SeoPrVerifyAttempt = {
    n: number;
    at: string;
    ok: boolean;
    detail: string;
};
type SeoPrRef = {
    url: string;
    number: number;
    branch: string;
    headSha: string;
    baseSha: string;
};
/** One PR-lane change as a brand's seo_changes row holds it. */
type SeoPrLaneRow = {
    id: string;
    state: SeoChangeState | string;
    /** The site's lane from its site policy. Only 'pr' rows move here. */
    lane: string;
    change: SeoChange;
    /** The version hash the approval was given for (BR: version_hash on the approved row). */
    approvedHash: string | null;
    /** The stored apply-stage preflight record (shared registry). */
    preflightRecord: PreflightRecord | null;
    /** The stored Gemini final QA result. */
    qaResult: unknown;
    pr?: SeoPrRef | null;
    prPreflightRecord?: PreflightRecord | null;
    mergeSha?: string | null;
    mergedAt?: string | null;
    deployedAt?: string | null;
    verifyAttempts?: SeoPrVerifyAttempt[] | null;
    revertPrUrl?: string | null;
};
type SeoPrLanePatch = Partial<Pick<SeoPrLaneRow, 'pr' | 'prPreflightRecord' | 'mergeSha' | 'mergedAt' | 'deployedAt' | 'verifyAttempts' | 'revertPrUrl'>> & {
    note?: string;
};
/** One live fetch WITHOUT following redirects. */
type SeoLiveResponse = {
    status: number;
    location?: string | null;
    html?: string | null;
};
type SeoPrLaneCard = {
    marker: string;
    title: string;
    body: string;
    changeId: string;
    versionHash: string;
};
type SeoPrLaneIo = {
    /** The site's edit map (null: the site has none yet; nothing is opened). */
    editMap(siteId: string): SeoPrEditMap | null;
    /** null when SEO_PR_GITHUB_TOKEN is not set: nothing is opened. */
    github: SeoGithubClient | null;
    fetchLive(url: string): Promise<SeoLiveResponse>;
    /** Every URL the site's live sitemap lists (null: could not read it, a fail). */
    sitemapUrls(siteId: string): Promise<readonly string[] | null>;
    /**
     * The guarded write: set state `to` (may equal row.state to save fields only) and the patch WHERE id =
     * row.id AND state = row.state AND version_hash = seoChangeVersionHash(row.change). False: the row moved.
     */
    transition(row: SeoPrLaneRow, to: SeoChangeState, patch: SeoPrLanePatch): Promise<boolean>;
    /** ONE card per marker (the brand's board filer dedupes on it). */
    fileCard(card: SeoPrLaneCard): Promise<'filed' | 'already-filed' | 'failed'>;
    env?: Record<string, string | undefined> | null;
    now?: () => Date;
    log?: (line: string) => void;
    /**
     * The automatic merge of the lane's OWN PRs (pr-lane-merge.ts). Both set: a pr_open PR that is exactly the bot's
     * edit, green and Gemini-PR-QA'd at its head is merged with sha = head. Either unset: the PR waits for the existing
     * merge flow (Claude QA, Gemini PR QA, merge).
     */
    merger?: SeoGithubMerger | null;
    prQa?: SeoPrQa | null;
};
type SeoPrLaneAction = 'pr_open' | 'preflight_failed' | 'merged' | 'pr_closed' | 'deployed' | 'deploy_failed' | 'verified' | 'verify_retry' | 'reverted' | 'revert_merged' | 'waiting' | 'merge_refused' | 'skipped' | 'paused' | 'error';
type SeoPrLaneOutcome = {
    id: string;
    action: SeoPrLaneAction;
    reason?: string;
    prUrl?: string;
    revertPrUrl?: string;
    cards?: number;
};
type SeoPrLaneFacts = {
    /** The redirect target and every hop after it, fetched without following redirects. */
    fetches?: Readonly<Record<string, {
        status: number;
        location?: string | null;
    }>> | null;
    /** Every URL the live sitemap lists (redirect changes). */
    sitemapUrls?: readonly string[] | null;
    /** The edit against the file at the PR base. */
    edit?: SeoPrEditPlan | null;
};
type SeoPrLaneInput = {
    change: SeoChange;
    facts: SeoPrLaneFacts;
};
declare const SEO_PR_LANE_TARGET: {
    readonly kind: "page";
    readonly channel: "seo-pr-lane";
};
/** A URL with the hash dropped and no trailing slash (except the root), for comparisons. */
declare function seoUrlKey(url: string, base?: string): string;
/** The 301 is valid: target 200 itself, no chain, no loop, old URL not in the sitemap. */
declare const seoRedirectValidCheck: PreflightCheck<SeoPrLaneInput>;
/** The edit applies cleanly to the file at the PR base. */
declare const seoEditAppliesCheck: PreflightCheck<SeoPrLaneInput>;
declare const SEO_PR_LANE_CHECKS: readonly PreflightCheck<SeoPrLaneInput>[];
declare function seoPrLaneRegistry(): PreflightRegistry<SeoPrLaneInput>;
/** The PR-lane preflight on the exact version (check only: no regenerate, the change is held on a fail). */
declare function runSeoPrLanePreflight(input: SeoPrLaneInput, now?: () => Date): Promise<PreflightRecord>;
/** May this row open a PR? Only an approved 'pr' row whose approval, preflight and Gemini QA are all for this exact hash. */
declare function seoPrLaneMayOpen(row: SeoPrLaneRow): {
    ok: true;
    versionHash: string;
} | {
    ok: false;
    reason: string;
};
declare const seoPrBranch: (row: Pick<SeoPrLaneRow, "id">, versionHash: string, revert?: boolean) => string;
/** The PR body: change id, version hash, the preflight records and the Gemini QA result. */
declare function seoPrBody(o: {
    row: SeoPrLaneRow;
    versionHash: string;
    plan: Extract<SeoPrEditPlan, {
        ok: true;
    }>;
    prPreflight: PreflightRecord;
    qa: SeoQaResult | null;
}): string;
/** approved -> pr_open (or preflight_failed). Opens at most one PR; never merges. */
declare function openSeoChangePr(io: SeoPrLaneIo, row: SeoPrLaneRow): Promise<SeoPrLaneOutcome>;
/** What the live HTML shows for title, meta description, canonical and JSON-LD. */
declare function seoLiveHead(html: string): {
    title: string | null;
    description: string | null;
    canonical: string | null;
    jsonLd: unknown[];
};
/** Does the live site show this change? Redirect: 301 to the target, which answers 200 itself. */
declare function verifySeoChangeLive(change: SeoChange, fetchLive: SeoPrLaneIo['fetchLive']): Promise<{
    ok: boolean;
    detail: string;
}>;
/** Verify attempts after the deploy: +10 minutes, +1 hour, +6 hours. A fail at the last opens the revert. */
declare const SEO_PR_VERIFY_SCHEDULE_MS: readonly [number, number, number];
/** pr_open -> merged -> deployed -> verified (or failed with a revert PR). Reads PR and deploy state only. */
declare function advanceSeoChangePr(io: SeoPrLaneIo, row: SeoPrLaneRow): Promise<SeoPrLaneOutcome>;
type SeoPrLaneTickResult = {
    ran: boolean;
    outcomes: SeoPrLaneOutcome[];
    stopped?: string;
    /** Set when a Gemini PR QA call failed (429, 401, timeout, no key): no further model call was made this tick. */
    modelStopped?: string;
};
/**
 * The runner a brand's cron calls: every PR-lane row (approved, pr_open, merged, deployed, and failed with an open
 * revert PR) one step.
 * Production off runs nothing. The first GitHub 401/403/429 stops the tick. The first Gemini PR QA error (a 429, 401,
 * timeout or missing key) stops every further model call this tick: later rows get no QA call and wait for the next run.
 */
declare function runSeoPrLaneTick(io0: SeoPrLaneIo, rows: readonly SeoPrLaneRow[]): Promise<SeoPrLaneTickResult>;

export { SEO_BOT_BRANCH_PREFIX, SEO_CHANGE_STATES, SEO_PR_GITHUB_TOKEN_ENV, SEO_PR_LANE_CHECKS, SEO_PR_LANE_MIGRATION_FILE, SEO_PR_LANE_STATES, SEO_PR_LANE_TARGET, SEO_PR_LANE_TRANSITIONS, SEO_PR_QA_PROMPT_VERSION, SEO_PR_VERIFY_SCHEDULE_MS, type SeoAutoMergeOutcome, type SeoAutoMergeRow, type SeoChangeState, type SeoChecksState, type SeoGithubClient, type SeoGithubDeployState, type SeoGithubMerger, type SeoGithubPull, SeoGithubStopError, type SeoLiveResponse, type SeoPrEditMap, type SeoPrEditPlan, type SeoPrField, type SeoPrFileEdit, type SeoPrFileReader, type SeoPrJsonLdTarget, type SeoPrLaneAction, type SeoPrLaneCard, type SeoPrLaneFacts, type SeoPrLaneInput, type SeoPrLaneIo, type SeoPrLaneOutcome, type SeoPrLanePatch, type SeoPrLaneRow, type SeoPrLaneTickResult, type SeoPrMetadataTarget, type SeoPrPostsJson, type SeoPrQa, type SeoPrQaInput, type SeoPrQaResult, type SeoPrRedirectsTarget, type SeoPrRef, type SeoPrStaticHtmlTarget, type SeoPrVerifyAttempt, advanceSeoChangePr, autoMergeSeoBotPr, isSeoChangeState, isSeoGithubStopError, openSeoChangePr, parseSeoPrQaAnswer, planSeoPrEdit, runSeoPrLanePreflight, runSeoPrLaneTick, seoBotPrIsOwnAndExact, seoCanonJson, seoChangesPrLaneMigrationSql, seoEditAppliesCheck, seoGeminiPrQa, seoGithubClientFromEnv, seoGithubMergerFromEnv, seoGithubRestClient, seoGithubRestMerger, seoLiteralRedirects, seoLiveHead, seoPrBody, seoPrBodyMarker, seoPrBranch, seoPrEditMapProblems, seoPrField, seoPrLaneMayMove, seoPrLaneMayOpen, seoPrLaneRegistry, seoPrNumberOfUrl, seoPrPath, seoPrQaMarker, seoPrQaPrompt, seoRedirectValidCheck, seoRevertPrBodyMarker, seoUrlKey, verifySeoChangeLive };
