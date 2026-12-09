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

/**
 * PLAT-618 P3: the generic per-item preflight job. The blog desk (P2) proved the shape; writing
 * (outbound, newsletters) and the brand kit reuse it from here instead of copying it again.
 *
 * - One step per call: the first check, or one retry. The caller saves the item and the job on the
 *   same row after each step, so a crash resumes where it stopped, nothing repeats, and no request
 *   has to hold a long connection.
 * - Each retry applies the next ladder step per failing check (never an identical directive set).
 * - After 3 failed retries: needs_review, and the desk's card sink files one PLAT-525 board card.
 */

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
type PreflightJobResult = {
    id: string;
    status: 'passed' | 'needs_review' | 'pending' | 'busy' | 'missing' | 'idle';
    retries: number;
    note: string;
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
 * The mailbox signature under a body, without saying the name twice: when the body already ends on
 * the signature's first line (the sender's name), that line of the signature is left out.
 */
declare function appendOutreachSignature(body: string, signature: string | null | undefined): string;
declare const WRITING_JOBS_SQL = "create table if not exists staff_preflight_jobs (\n  id text primary key,\n  desk text not null,\n  title text not null default '',\n  origin text not null default '',\n  draft jsonb not null,\n  job jsonb,\n  record jsonb,\n  created_at timestamptz not null default now(),\n  updated_at timestamptz not null default now()\n);\ncreate index if not exists staff_preflight_jobs_waiting on staff_preflight_jobs (desk, updated_at) where job is not null;";
/** Any pg-like client (pg Pool, a Neon wrapper): query(text, params) -> { rows }. */
type WritingJobsDb = {
    query: (text: string, params?: unknown[]) => Promise<{
        rows: Array<Record<string, unknown>>;
    }>;
};
/** True when the jobs table exists (catalog read, cached 5 minutes per client). Never runs DDL. */
declare function writingJobsReady(db: WritingJobsDb): Promise<boolean>;
type WritingQueueResult = {
    id: string;
    queued: boolean;
    why: 'queued' | 'running' | 'same-copy-reviewed' | 'same-copy-passed' | 'not-ready';
};
/** The stored result for an item (the desk shows it): passed copy, or the review. */
declare function readWritingJob(db: WritingJobsDb, id: string): Promise<{
    draft: WritingDraft;
    job: PreflightJob | null;
    record: PreflightRecord | null;
    origin: string;
} | null>;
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
    /** PLAT-946: the source types it applies to (omit = every source). */
    sources?: readonly string[];
    /** The three automatic retries, in order (what each one changes). */
    ladder: readonly string[];
};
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
/** One requirement line for the "what this will need" view (before generating). */
type PreflightRequirement = {
    group: PreflightGroup;
    text: string;
};

declare const OUTBOUND_PREFLIGHT_TARGET: {
    kind: "email";
    channel: string;
};
/**
 * The shared writing checks plus the outreach checks (PLAT-814: opener, placeholder values, tracking
 * claims, doubled words, sign-off). Every outbound gate and the desk checklist read this registry.
 */
declare function outboundPreflightRegistry(): PreflightRegistry<WritingPreflightInput>;
/** The brand's writing rules from its approved kit: banned terms, quoted voice don'ts, house phrases. */
declare function outboundBrandRules(input: {
    kit?: {
        voice?: {
            donts?: string[];
        };
        generation?: {
            bannedTerms?: string[];
        };
    } | null;
    /** Extra must-avoid terms (the run's generation input avoidTerms). */
    avoidTerms?: readonly string[];
    /** 'i' for RCG-facing copy. */
    voice?: 'i' | 'we';
    marketingBan?: ((text: string) => WritingBannedHit[]) | null;
    /**
     * PLAT-862: banned wordings as plain data (one spec for the server gate and a desk's live
     * checklist): the finder and, for patterns with a `replace`, the rewording that runs before a drop.
     */
    banPatterns?: readonly WritingBanPattern[] | null;
    /** The fewest words a body may keep after a drop-sentences repair (else it is held for a person). */
    minWordsAfterDrop?: number;
    /** PLAT-814: this brand never sends "Hi there,": with no first name a message opens "Hello,". */
    requireFirstName?: boolean;
}): WritingBrandRules;

export { OUTBOUND_PREFLIGHT_TARGET as O, type PreflightChecklistRow as P, type WritingBrandRules as W, type PreflightRequirement as a, type WritingHooks as b, type PreflightCatalogEntry as c, outboundPreflightRegistry as d, type PreflightGenerator as e, type PreflightRecord as f, type PreflightJobResult as g, type PreflightItemNotify as h, type WritingDraft as i, type PreflightCauseContext as j, type WritingPreflightInput as k, type WritingJobsDb as l, type WritingQueueResult as m, WRITING_JOBS_SQL as n, outboundBrandRules as o, announcePreflight as p, appendOutreachSignature as q, memoryWritingJobsDb as r, readWritingJob as s, writingJobsReady as w };
